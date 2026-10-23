const { spawn } = require('child_process');
const http = require('http');
const os = require('os');
const path = require('path');
const fs = require('fs');

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function getWsUrl(port) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/json/list`, (r) => {
          let data = '';
          r.on('data', chunk => data += chunk);
          r.on('end', () => {
            try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
          });
        }).on('error', reject);
      });
      if (Array.isArray(res) && res.length > 0 && res[0].webSocketDebuggerUrl) {
        return res[0].webSocketDebuggerUrl;
      }
    } catch (e) {
      await sleep(300);
    }
  }
  throw new Error('CDP connection timeout');
}

async function main() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const port = 9444;
  const tmpDir = path.join(os.tmpdir(), 'edge-stage2-' + Date.now());
  fs.mkdirSync(tmpDir, { recursive: true });

  console.log('Launching Edge headless...');
  const edge = spawn(edgePath, [
    '--headless',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${tmpDir}`,
    '--use-gl=angle',
    '--use-angle=d3d11',
    '--enable-webgl',
    '--window-size=1920,1080',
    'http://localhost:3000'
  ]);

  try {
    const wsUrl = await getWsUrl(port);
    console.log('Connected to Edge CDP:', wsUrl);

    const ws = new WebSocket(wsUrl);
    let id = 1;
    const callbacks = new Map();

    ws.onmessage = (event) => {
      const parsed = JSON.parse(event.data);
      if (parsed.id && callbacks.has(parsed.id)) {
        const { resolve, reject } = callbacks.get(parsed.id);
        callbacks.delete(parsed.id);
        if (parsed.error) reject(parsed.error);
        else resolve(parsed.result);
      }
    };

    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const reqId = id++;
        callbacks.set(reqId, { resolve, reject });
        ws.send(JSON.stringify({ id: reqId, method, params }));
      });
    }

    console.log('Waiting for initial load...');
    await sleep(3500);

    // Scroll to Stage 2: Hero container height is 220vh.
    // 220vh = 2.2 * 1080 = 2376px. Max scroll is 2376 - 1080 = 1296px.
    // Stage 2 is around 55% of 1296px = ~720px.
    console.log('Scrolling down to Stage 2 (AIRBOTS + Kurama Hero Video)...');
    await send('Runtime.evaluate', {
      expression: `
        window.scrollTo({ top: 720, behavior: 'instant' });
      `
    });

    console.log('Waiting for Framer Motion spring and video to settle...');
    await sleep(2500);

    console.log('Capturing Stage 2 screenshot...');
    await send('Page.enable');
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('stage2_webgl.png', Buffer.from(shot.data, 'base64'));
    console.log('Successfully saved stage2_webgl.png!');

    ws.close();
  } finally {
    edge.kill();
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) {}
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
