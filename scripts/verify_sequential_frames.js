const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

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
  const port = 9231;
  const userDataDir = path.join(__dirname, '.temp-chrome-full-verify');

  console.log('--- AIRBOTS 10-FRAME SEQUENTIAL SCRUB VERIFICATION ---');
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

    console.log('Waiting 5s for full asset preload & GPU decode...');
    await new Promise(r => setTimeout(r, 5000));

    // Inspect container dimensions
    const dims = await call('Runtime.evaluate', {
      expression: `(() => {
        const c = document.getElementById('hero-scene');
        const rect = c ? c.getBoundingClientRect() : null;
        return {
          totalHeight: c ? c.offsetHeight : 0,
          windowHeight: window.innerHeight,
          scrollable: c ? c.offsetHeight - window.innerHeight : 0
        };
      })()`,
      returnByValue: true
    });
    console.log('Container geometry:', dims.result.value);
    const scrollable = dims.result.value.scrollable;

    // 10 Steps Forward: Target each of the 10 frames:
    // progress: 0.05 (frame 0), 0.15 (frame 1), 0.25 (frame 2), 0.35 (frame 3), 0.45 (frame 4),
    //           0.55 (frame 5), 0.65 (frame 6), 0.75 (frame 7), 0.85 (frame 8), 0.95 (frame 9)
    const forwardTargets = [
      { step: 1, expectedFrame: 0, progress: 0.02 },
      { step: 2, expectedFrame: 1, progress: 0.12 },
      { step: 3, expectedFrame: 2, progress: 0.22 },
      { step: 4, expectedFrame: 3, progress: 0.32 },
      { step: 5, expectedFrame: 4, progress: 0.42 },
      { step: 6, expectedFrame: 5, progress: 0.52 },
      { step: 7, expectedFrame: 6, progress: 0.62 },
      { step: 8, expectedFrame: 7, progress: 0.72 },
      { step: 9, expectedFrame: 8, progress: 0.82 },
      { step: 10, expectedFrame: 9, progress: 0.95 }
    ];

    const forwardResults = [];
    const screenshotDir = path.join(__dirname, 'screenshots');
    if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

    console.log('\n>>> TESTING FORWARD SCROLL PROGRESSION (FRAME 1 -> FRAME 10)...');

    for (const item of forwardTargets) {
      const scrollY = Math.round(item.progress * scrollable);
      await call('Runtime.evaluate', {
        expression: `window.scrollTo(0, ${scrollY});`
      });
      await new Promise(r => setTimeout(r, 350));

      const diag = await call('Runtime.evaluate', {
        expression: `(() => {
          const hero = document.getElementById('hero-scene');
          const canvas = document.getElementById('robot-scrub-canvas');
          const frameNum = document.getElementById('hero-frame-number')?.innerText;
          const diagIdx = document.getElementById('diag-frame-index')?.innerText;
          const diagFile = document.getElementById('diag-filename')?.innerText;
          const diagProg = document.getElementById('diag-scroll-progress')?.innerText;
          const dataUrl = canvas ? canvas.toDataURL('image/jpeg', 0.5) : '';
          return {
            scrollY: window.scrollY,
            heroAttrFrame: hero ? hero.getAttribute('data-active-frame') : null,
            canvasAttrFrame: canvas ? canvas.getAttribute('data-active-frame') : null,
            frameNumText: frameNum,
            diagIdx: diagIdx,
            diagFile: diagFile,
            diagProg: diagProg,
            dataUrlLen: dataUrl.length,
            hash: dataUrl.length > 0 ? dataUrl.substring(dataUrl.length - 30) : 'none'
          };
        })()`,
        returnByValue: true
      });

      const shot = await call('Page.captureScreenshot', { format: 'jpeg', quality: 70 });
      const shotFile = path.join(screenshotDir, `forward_frame_${String(item.step).padStart(2, '0')}.jpg`);
      fs.writeFileSync(shotFile, Buffer.from(shot.data, 'base64'));

      const r = diag.result.value;
      forwardResults.push({
        step: item.step,
        targetProgress: (item.progress * 100).toFixed(0) + '%',
        scrollY: scrollY,
        displayedFrame: r.frameNumText,
        frameIndex: r.diagIdx,
        frameFile: r.diagFile,
        progress: r.diagProg,
        canvasHashSig: r.hash
      });
    }

    console.table(forwardResults);

    console.log('\n>>> TESTING REVERSE SCROLL (FRAME 10 -> FRAME 1)...');
    const reverseTargets = [
      { step: 'R1', progress: 0.95, desc: 'Top of Frame 10' },
      { step: 'R2', progress: 0.65, desc: 'Scrub up to Frame 7' },
      { step: 'R3', progress: 0.35, desc: 'Scrub up to Frame 4' },
      { step: 'R4', progress: 0.05, desc: 'Scrub up to Frame 1' }
    ];

    const reverseResults = [];
    for (const item of reverseTargets) {
      const scrollY = Math.round(item.progress * scrollable);
      await call('Runtime.evaluate', {
        expression: `window.scrollTo(0, ${scrollY});`
      });
      await new Promise(r => setTimeout(r, 350));

      const diag = await call('Runtime.evaluate', {
        expression: `(() => {
          const frameNum = document.getElementById('hero-frame-number')?.innerText;
          const diagIdx = document.getElementById('diag-frame-index')?.innerText;
          const diagFile = document.getElementById('diag-filename')?.innerText;
          const diagProg = document.getElementById('diag-scroll-progress')?.innerText;
          return {
            scrollY: window.scrollY,
            frameNumText: frameNum,
            diagIdx: diagIdx,
            diagFile: diagFile,
            diagProg: diagProg
          };
        })()`,
        returnByValue: true
      });

      const r = diag.result.value;
      reverseResults.push({
        step: item.step,
        action: item.desc,
        scrollY: scrollY,
        displayedFrame: r.frameNumText,
        frameIndex: r.diagIdx,
        frameFile: r.diagFile,
        progress: r.diagProg
      });
    }

    console.table(reverseResults);

    // Verify uniqueness of frame files rendered across steps 1-10
    const renderedFiles = new Set(forwardResults.map(f => f.frameFile));
    console.log('\nUnique Frame Files Rendered during 10-step scrub:', renderedFiles.size, 'of 10:');
    console.log(Array.from(renderedFiles));

    ws.close();
  } finally {
    chrome.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

main().catch(console.error);
