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
        http.get(`http://127.0.0.1:${port}/json/list`, (r) => {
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
      if (Array.isArray(res) && res.length > 0) {
        const page = res.find(t => t.type === 'page') || res[0];
        if (page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
      }
    } catch (e) {
      await sleep(400);
    }
  }
  throw new Error('Could not connect to Chrome CDP');
}

async function main() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9225;
  const userDataDir = path.join(__dirname, '.temp-chrome-profile-verify');

  console.log('Launching Chrome for 4-phase scroll validation...');
  const chrome = spawn(chromePath, [
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1600,1000',
    'http://localhost:3000'
  ], { detached: true });

  try {
    const wsUrl = await getWsUrl(port);
    console.log('Connected to CDP at:', wsUrl);
    const WebSocket = global.WebSocket || require('ws');
    const ws = new WebSocket(wsUrl);
    let id = 1;
    const callbacks = new Map();

    ws.onmessage = (msg) => {
      const parsed = JSON.parse(msg.data.toString());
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

    // Wait for page initial load and frame 001 draw
    console.log('Waiting for initial frame preload (4s)...');
    await sleep(4000);

    // Capture Phase 1: Arrival (scroll: 0)
    console.log('Capturing Phase 1: Arrival (scrollY: 0)...');
    const shot1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('verify_phase1_arrival.png', Buffer.from(shot1.data, 'base64'));
    console.log('Saved verify_phase1_arrival.png');

    // Total hero height is 500vh (5 * 1000 = 5000px). Total scroll distance is 4000px.
    // Phase 2: Title Reveal (scroll ~ 1200px / 30%)
    console.log('Scrolling to Phase 2: Title Reveal (scrollY: 1200)...');
    await send('Runtime.evaluate', {
      expression: 'window.scrollTo({ top: 1200, behavior: "instant" })'
    });
    await sleep(1500);
    const shot2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('verify_phase2_titlereveal.png', Buffer.from(shot2.data, 'base64'));
    console.log('Saved verify_phase2_titlereveal.png');

    // Phase 3: Club Identity (scroll ~ 2300px / 58%)
    console.log('Scrolling to Phase 3: Club Identity (scrollY: 2300)...');
    await send('Runtime.evaluate', {
      expression: 'window.scrollTo({ top: 2300, behavior: "instant" })'
    });
    await sleep(1500);
    const shot3 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('verify_phase3_clubidentity.png', Buffer.from(shot3.data, 'base64'));
    console.log('Saved verify_phase3_clubidentity.png');

    // Phase 4: Website Reveal / Releasing Sticky (scroll ~ 3500px / 88%)
    console.log('Scrolling to Phase 4: Website Reveal (scrollY: 3500)...');
    await send('Runtime.evaluate', {
      expression: 'window.scrollTo({ top: 3500, behavior: "instant" })'
    });
    await sleep(1500);
    const shot4 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('verify_phase4_websitereveal.png', Buffer.from(shot4.data, 'base64'));
    console.log('Saved verify_phase4_websitereveal.png');

    // Phase 4+ : PortalHub Section fully in view
    console.log('Scrolling past hero to PortalHub (scrollY: 4200)...');
    await send('Runtime.evaluate', {
      expression: 'window.scrollTo({ top: 4200, behavior: "instant" })'
    });
    await sleep(1500);
    const shot5 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('verify_portals_section.png', Buffer.from(shot5.data, 'base64'));
    console.log('Saved verify_portals_section.png');

    ws.close();
  } finally {
    try {
      process.kill(-chrome.pid);
    } catch (e) {
      chrome.kill();
    }
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
