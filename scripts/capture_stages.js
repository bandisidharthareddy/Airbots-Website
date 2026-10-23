const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function getWsUrl(port) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/json/version`, (r) => {
          let data = '';
          r.on('data', chunk => data += chunk);
          r.on('end', () => {
            try {
              resolve(JSON.parse(data));
            } catch (err) {
              reject(err);
            }
          });
        }).on('error', reject);
      });
      if (res && res.webSocketDebuggerUrl) return res.webSocketDebuggerUrl;
    } catch (e) {
      await sleep(400);
    }
  }
  throw new Error('Could not connect to Chrome CDP');
}

async function main() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9222;
  const userDataDir = path.join(__dirname, '.temp-chrome-profile');

  console.log('Launching Chrome...');
  const chrome = spawn(chromePath, [
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1440,900',
    'http://localhost:3000'
  ], { detached: true });

  try {
    const wsUrl = await getWsUrl(port);
    console.log('Connected to CDP at:', wsUrl);

    // WebSocket client
    const WebSocket = global.WebSocket || require('ws');
    const ws = new WebSocket(wsUrl);

    let id = 1;
    const callbacks = new Map();

    ws.on('message', (msg) => {
      const parsed = JSON.parse(msg.toString());
      if (parsed.id && callbacks.has(parsed.id)) {
        const { resolve, reject } = callbacks.get(parsed.id);
        callbacks.delete(parsed.id);
        if (parsed.error) reject(parsed.error);
        else resolve(parsed.result);
      }
    });

    await new Promise(r => ws.on('open', r));

    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const reqId = id++;
        callbacks.set(reqId, { resolve, reject });
        ws.send(JSON.stringify({ id: reqId, method, params }));
      });
    }

    // Wait for page to load
    console.log('Waiting for page render...');
    await sleep(4000);

    // Capture Stage 1 screenshot (at scroll 0)
    console.log('Capturing Stage 1...');
    const shot1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('stage1_preview.png', Buffer.from(shot1.data, 'base64'));
    console.log('Saved stage1_preview.png');

    // Scroll down to Stage 2 (approx 650px)
    console.log('Scrolling to Stage 2...');
    await send('Runtime.evaluate', {
      expression: 'window.scrollTo({ top: 700, behavior: "instant" })'
    });
    await sleep(2500);

    // Capture Stage 2 screenshot
    console.log('Capturing Stage 2...');
    const shot2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('stage2_preview.png', Buffer.from(shot2.data, 'base64'));
    console.log('Saved stage2_preview.png');

    ws.close();
  } finally {
    try {
      process.kill(-chrome.pid);
    } catch (e) {
      chrome.kill();
    }
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
