const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const os = require('os');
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
    } catch(e) { await new Promise(r => setTimeout(r, 300)); }
  }
}

async function main() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9229;
  const tmpDir = path.join(os.tmpdir(), 'chrome-probe-' + Date.now());
  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + tmpDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000',
    'http://localhost:3000'
  ], { detached: true });

  const wsUrl = await getWsUrl(port);
  const WebSocket = global.WebSocket || require('ws');
  const ws = new WebSocket(wsUrl);
  let id = 1;
  const callbacks = new Map();
  ws.onmessage = (msg) => {
    const p = JSON.parse(msg.data.toString());
    if (p.id && callbacks.has(p.id)) {
      callbacks.get(p.id)(p.result);
      callbacks.delete(p.id);
    }
  };
  await new Promise(r => ws.onopen = r);
  function send(method, params = {}) {
    return new Promise(resolve => {
      const reqId = id++;
      callbacks.set(reqId, resolve);
      ws.send(JSON.stringify({ id: reqId, method, params }));
    });
  }

  await new Promise(r => setTimeout(r, 3000));

  // Try window.scrollTo
  await send('Runtime.evaluate', { expression: "window.scrollTo(0, 1200)" });
  await new Promise(r => setTimeout(r, 600));

  const probe = await send('Runtime.evaluate', {
    expression: `JSON.stringify({
      scrollY: window.scrollY,
      scrollTop: document.documentElement.scrollTop,
      bodyScrollTop: document.body.scrollTop,
      overflowHtml: window.getComputedStyle(document.documentElement).overflow,
      overflowBody: window.getComputedStyle(document.body).overflow,
      overflowMain: document.querySelector('main') ? window.getComputedStyle(document.querySelector('main')).overflow : 'none',
      scrollHeight: document.documentElement.scrollHeight
    })`,
    returnByValue: true
  });
  console.log('Scroll probe result:', JSON.parse(probe.result.value));

  ws.close();
  chrome.kill();
  try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) {}
}

main().catch(console.error);
