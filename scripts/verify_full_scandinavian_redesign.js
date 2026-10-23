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
  const port = 9240;
  const userDataDir = path.join(__dirname, '.temp-chrome-full-scandinavian-verify');

  console.log('=== RUNNING COMPREHENSIVE SCANDINAVIAN INDUSTRIAL REDESIGN VERIFICATION ===\n');

  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000',
    'http://localhost:3000'
  ]);

  const consoleLogs = [];

  try {
    const wsUrl = await getWsUrl(port);
    const ws = new globalThis.WebSocket(wsUrl);
    let id = 1;
    const cbs = new Map();

    ws.onmessage = (msg) => {
      const d = JSON.parse(msg.data.toString());
      if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') {
        consoleLogs.push(d.params.args.map(a => a.value).join(' '));
      }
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
    await call('Console.enable');

    console.log('Waiting for initial hydration (3.5s)...');
    await new Promise(r => setTimeout(r, 3500));

    // 1. Audit Home Page
    const homeAudit = await call('Runtime.evaluate', {
      expression: `(() => {
        const bodyFont = window.getComputedStyle(document.body).fontFamily;
        const bodyBg = window.getComputedStyle(document.body).backgroundColor;
        const bodyColor = window.getComputedStyle(document.body).color;
        const hasTicker = !!document.querySelector('.animate-marquee');
        const pulsing = document.querySelectorAll('.animate-pulse, .animate-ping').length;
        const tiltCards = document.querySelectorAll('[data-tilt]').length;
        const heroCanvas = !!document.getElementById('robot-scrub-canvas');
        const portalsSection = !!document.getElementById('portals');
        const cadreSection = !!document.getElementById('cadre');
        const footer = !!document.querySelector('footer');

        return {
          bodyFontInter: bodyFont.includes('Inter'),
          bodyBgVoid: bodyBg === 'rgb(11, 13, 14)',
          bodyColorLight: bodyColor === 'rgb(240, 242, 245)',
          hasTicker,
          pulsingCount: pulsing,
          tiltCardCount: tiltCards,
          heroCanvasPresent: heroCanvas,
          portalsPresent: portalsSection,
          cadrePresent: cadreSection,
          footerPresent: footer
        };
      })()`,
      returnByValue: true
    });
    console.log('Home Page Audit Results:', homeAudit.result.value);

    // 2. Audit Arsenal Route
    await call('Page.navigate', { url: 'http://localhost:3000/arsenal' });
    await new Promise(r => setTimeout(r, 3000));

    const arsenalAudit = await call('Runtime.evaluate', {
      expression: `(() => {
        // click on CAD ORTHOGRAPHIC button
        const orthoBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('CAD ORTHOGRAPHIC'));
        if (orthoBtn) orthoBtn.click();
        
        const hasSvgSchematic = !!document.querySelector('svg[aria-label*="Orthographic Blueprint"]');
        const hasInvert = !!document.querySelector('.filter.invert');
        
        return {
          hasOrthoBtn: !!orthoBtn,
          hasSvgSchematic,
          hasInvertFilter: hasInvert
        };
      })()`,
      returnByValue: true
    });
    console.log('Arsenal CAD Audit Results:', arsenalAudit.result.value);

    // 3. Final Health Check
    console.log('\nTotal Console Errors across navigation:', consoleLogs.length);
    if (consoleLogs.length > 0) {
      console.log('Errors:', consoleLogs);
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
