const http = require('http');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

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
}

async function run() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9299;
  const userDataDir = path.join(__dirname, '.temp-chrome-test-tab');
  if (fs.existsSync(userDataDir)) {
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (e) {}
  }

  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1100',
    'http://localhost:3000/login'
  ]);

  try {
    const wsUrl = await getWsUrl(port);
    const ws = new globalThis.WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    const client = new CDPClient(ws);

    // Login directly
    const loginRes = await new Promise((resolve, reject) => {
      const req = http.request({
        host: 'localhost',
        port: 3000,
        path: '/api/auth/login',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      }, (res) => {
        let d = '';
        res.on('data', c => d += c);
        res.on('end', () => resolve({ headers: res.headers, body: d }));
      });
      req.on('error', reject);
      req.write(JSON.stringify({ identifier: 'cadre_member', password: 'Airbots@2026' }));
      req.end();
    });

    const cookiePair = loginRes.headers['set-cookie'][0].split(';')[0].split('=');
    await client.send('Network.enable');
    await client.send('Network.setCookie', {
      name: cookiePair[0],
      value: cookiePair[1],
      url: 'http://localhost:3000',
      httpOnly: true
    });

    await client.send('Page.navigate', { url: 'http://localhost:3000/portal' });
    await new Promise(r => setTimeout(r, 2000));

    // Check DOM state
    const info = await client.eval(`(() => {
      return {
        url: window.location.href,
        hasUser: typeof window.__setActiveTab === 'function',
        h2: document.querySelector('h2')?.innerText,
        mainHtml: document.querySelector('main')?.innerHTML?.substring(0, 400),
        asideHtml: document.querySelector('aside')?.innerHTML?.substring(0, 400),
      };
    })()`);
    console.log('DOM INFO ON LOAD:', info);

    // Switch to documents
    await client.eval(`window.__setActiveTab && window.__setActiveTab('documents')`);
    await new Promise(r => setTimeout(r, 1000));

    const infoDocs = await client.eval(`(() => {
      return {
        h2: document.querySelector('h2')?.innerText,
        tableRows: document.querySelectorAll('tbody tr').length,
        mainHtml: document.querySelector('main')?.innerHTML?.substring(0, 400)
      };
    })()`);
    console.log('DOM INFO ON DOCUMENTS TAB:', infoDocs);

    // Capture screenshot of documents tab
    const snap = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(__dirname, 'screenshots', 'test_docs_tab.png'), Buffer.from(snap.data, 'base64'));
    console.log('Saved test_docs_tab.png');

    ws.close();
  } finally {
    chrome.kill('SIGTERM');
  }
}

run().catch(console.error);
