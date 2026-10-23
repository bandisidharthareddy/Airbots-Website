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
  const port = 9245;
  const userDataDir = path.join(__dirname, '.temp-chrome-smooth-verify');

  console.log('--- AIRBOTS 73-FRAME SMOOTH SCRUB VERIFICATION ---');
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

    console.log('Waiting 4s for assets & initial render...');
    await new Promise(r => setTimeout(r, 4000));

    // Evaluate total scrollable distance
    const geom = await call('Runtime.evaluate', {
      expression: `(() => {
        const c = document.getElementById('hero-scene');
        return {
          totalHeight: c ? c.offsetHeight : 0,
          windowHeight: window.innerHeight,
          scrollable: c ? c.offsetHeight - window.innerHeight : 0
        };
      })()`,
      returnByValue: true
    });
    console.log('Hero geometry:', geom.result.value);
    const scrollable = geom.result.value.scrollable;

    // Test across several scroll checkpoints: 0%, 15%, 35%, 55%, 75%, 95%
    const checkpoints = [0.0, 0.15, 0.35, 0.55, 0.75, 0.95];
    const results = [];

    for (const cp of checkpoints) {
      const targetY = Math.round(cp * scrollable);
      await call('Runtime.evaluate', {
        expression: `window.scrollTo(0, ${targetY});`
      });
      await new Promise(r => setTimeout(r, 400));

      const diag = await call('Runtime.evaluate', {
        expression: `(() => {
          const hero = document.getElementById('hero-scene');
          const canvas = document.getElementById('robot-scrub-canvas');
          const activeFrame = hero ? hero.getAttribute('data-active-frame') : null;
          const scrollProgress = hero ? hero.getAttribute('data-scroll-progress') : null;
          const canvasWidth = canvas ? canvas.width : 0;
          const canvasHeight = canvas ? canvas.height : 0;
          return {
            targetProgress: "${(cp * 100).toFixed(0)}%",
            scrollY: window.scrollY,
            activeFrame: activeFrame,
            scrollProgress: scrollProgress,
            canvasDimensions: canvasWidth + 'x' + canvasHeight
          };
        })()`,
        returnByValue: true
      });

      results.push(diag.result.value);
    }

    console.table(results);

    // Capture screenshot at 50% scroll to verify smooth visual rendering
    await call('Runtime.evaluate', {
      expression: `window.scrollTo(0, ${Math.round(0.50 * scrollable)});`
    });
    await new Promise(r => setTimeout(r, 500));

    const shot = await call('Page.captureScreenshot', { format: 'jpeg', quality: 75 });
    const screenshotDir = path.join(__dirname, 'screenshots');
    const shotPath = path.join(screenshotDir, 'smooth_scroll_50pct.jpg');
    fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
    console.log('Saved screenshot to:', shotPath);

    ws.close();
  } finally {
    chrome.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

main().catch(console.error);
