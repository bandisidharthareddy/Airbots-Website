const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

async function getWsUrl(port) {
  for (let i = 0; i < 20; i++) {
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
  throw new Error('CDP not found');
}

async function main() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9244;
  const userDataDir = path.join(__dirname, '.temp-chrome-cap-rebuild');
  const outDir = path.join(__dirname, 'screenshots-rebuild');
  fs.mkdirSync(outDir, { recursive: true });

  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000',
    'http://localhost:3000'
  ]);

  try {
    const wsUrl = await getWsUrl(port);
    const ws = new globalThis.WebSocket(wsUrl);
    let id = 1;
    const cbs = new Map();

    ws.onmessage = (msg) => {
      const d = JSON.parse(msg.data.toString());
      if (d.id && cbs.has(d.id)) {
        const { res, rej } = cbs.get(d.id);
        cbs.delete(d.id);
        if (d.error) rej(d.error); else res(d.result);
      }
    };
    await new Promise(r => ws.onopen = r);

    const call = (method, params = {}) => new Promise((res, rej) => {
      const reqId = id++;
      cbs.set(reqId, { res, rej });
      ws.send(JSON.stringify({ id: reqId, method, params }));
    });

    await call('Runtime.enable');
    await call('Page.enable');

    console.log('Waiting 5s for GPU frames decode...');
    await new Promise(r => setTimeout(r, 5000));

    const dims = await call('Runtime.evaluate', {
      expression: `(() => {
        const c = document.getElementById('hero-scene');
        return { scrollable: c ? c.offsetHeight - window.innerHeight : 0 };
      })()`,
      returnByValue: true
    });
    const scrollable = dims.result.value.scrollable;

    const stages = [
      { name: '01_the_veil_0pct', pct: 0 },
      { name: '02_camera_push_25pct', pct: 0.25 },
      { name: '03_sustained_headline_hold_45pct', pct: 0.45 },
      { name: '04_second_headline_68pct', pct: 0.68 },
      { name: '05_final_sequence_82pct', pct: 0.82 },
      { name: '06_portals_reveal_96pct', pct: 0.96 }
    ];

    for (const stage of stages) {
      await call('Runtime.evaluate', { expression: `window.scrollTo(0, ${Math.round(stage.pct * scrollable)});` });
      await new Promise(r => setTimeout(r, 600));

      const screenshot = await call('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
      const imgPath = path.join(outDir, `${stage.name}.jpg`);
      fs.writeFileSync(imgPath, Buffer.from(screenshot.data, 'base64'));
      console.log(`Saved screenshot: ${stage.name}.jpg`);
    }

    ws.close();
  } finally {
    chrome.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

main().catch(console.error);
