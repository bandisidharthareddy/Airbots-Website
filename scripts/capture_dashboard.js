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
  const port = 9559;
  const tmpDir = path.join(os.tmpdir(), 'edge-verify-' + Date.now());
  fs.mkdirSync(tmpDir, { recursive: true });

  console.log('Launching Edge headless...');
  const edge = spawn(edgePath, [
    '--headless',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${tmpDir}`,
    '--window-size=1920,1080',
    'http://localhost:3000/profile'
  ]);

  try {
    const wsUrl = await getWsUrl(port);
    console.log('Connected to Edge CDP:', wsUrl);

    const WebSocket = global.WebSocket || require('ws');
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

    console.log('Waiting for login screen render...');
    await sleep(3000);

    await send('Page.enable');
    const shot1 = await send('Page.captureScreenshot', { format: 'png' });
    const targetDir = 'C:\\Users\\bandi\\.gemini\\antigravity\\brain\\5cc3d0a6-3d19-4a48-96d0-9bfbe7d779fa';
    fs.writeFileSync(path.join(targetDir, 'login_gate_verified.png'), Buffer.from(shot1.data, 'base64'));
    console.log('Saved login_gate_verified.png');

    // Click submit button (prefilled with CHERRY / cherry@m06)
    console.log('Submitting login credentials...');
    await send('Runtime.evaluate', {
      expression: `document.querySelector('button[type="submit"]').click()`
    });

    await sleep(3500);

    const shot2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(targetDir, 'admin_dashboard_verified.png'), Buffer.from(shot2.data, 'base64'));
    console.log('Saved admin_dashboard_verified.png');

    // Click Role System Matrix tab
    console.log('Switching to Role System Matrix tab...');
    await send('Runtime.evaluate', {
      expression: `
        const btns = Array.from(document.querySelectorAll('button'));
        const roleBtn = btns.find(b => b.textContent && b.textContent.includes('ROLE SYSTEM MATRIX'));
        if (roleBtn) roleBtn.click();
      `
    });

    await sleep(1500);
    const shot3 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(targetDir, 'role_matrix_verified.png'), Buffer.from(shot3.data, 'base64'));
    console.log('Saved role_matrix_verified.png');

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
