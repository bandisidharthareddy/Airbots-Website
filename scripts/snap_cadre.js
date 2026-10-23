const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

async function getWsUrl(port) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await new Promise((resolve, reject) => {
        http.get('http://127.0.0.1:' + port + '/json/list', (r) => {
          let data = '';
          r.on('data', chunk => data += chunk);
          r.on('end', () => resolve(JSON.parse(data)));
        }).on('error', reject);
      });
      if (Array.isArray(res) && res.length > 0) {
        const page = res.find(t => t.type === 'page') || res[0];
        if (page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
      }
    } catch (e) {}
    await new Promise(r => setTimeout(r, 400));
  }
  throw new Error('CDP not found on port ' + port);
}

class CDPClient {
  constructor(ws) {
    this.ws = ws;
    this.id = 1;
    this.callbacks = new Map();

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data.toString());
      if (msg.id && this.callbacks.has(msg.id)) {
        const cb = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) cb.reject(msg.error);
        else cb.resolve(msg.result);
      }
    };
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expr) {
    const res = await this.send('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error('Evaluation failed: ' + JSON.stringify(res.exceptionDetails));
    }
    return res.result.value;
  }

  async captureScreenshot(outputPath) {
    const res = await this.send('Page.captureScreenshot', { format: 'png' });
    const buf = Buffer.from(res.data, 'base64');
    fs.writeFileSync(outputPath, buf);
  }
}

async function main() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9262;
  const userDataDir = path.join(__dirname, '.temp-chrome-cadre-snap');

  if (fs.existsSync(userDataDir)) {
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (e) {}
  }

  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1200',
    'http://localhost:3000'
  ]);

  let client;
  let ws;

  try {
    const wsUrl = await getWsUrl(port);
    ws = new globalThis.WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

    client = new CDPClient(ws);
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    await new Promise(r => setTimeout(r, 2000));

    // Scroll directly to the table in Cadre and center it
    await client.eval(`(() => {
      const table = document.querySelector('#cadre table');
      if (table) {
        table.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
    })()`);

    await new Promise(r => setTimeout(r, 1200));

    const screenshotPath = path.join(__dirname, 'screenshots', 'cadre_hierarchy_and_divisions.png');
    await client.captureScreenshot(screenshotPath);
    console.log('Saved screenshot to:', screenshotPath);

    const artifactPath = 'C:\\Users\\bandi\\.gemini\\antigravity\\brain\\de992e7f-d4b2-498a-99d5-dce15fdefef8\\screenshots\\cadre_hierarchy_and_divisions.png';
    fs.copyFileSync(screenshotPath, artifactPath);
    console.log('Copied screenshot to artifact directory:', artifactPath);
  } finally {
    if (ws) ws.close();
    chrome.kill('SIGTERM');
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
