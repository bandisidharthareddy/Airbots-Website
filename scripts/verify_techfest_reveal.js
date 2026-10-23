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
  const port = 9232;
  const userDataDir = path.join(__dirname, '.temp-chrome-techfest');

  console.log('=== VERIFYING TECHFEST-STYLE CLOUD CURTAIN REVEAL & 2.5D PARALLAX ===\n');
  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000',
    'http://localhost:3000'
  ]);

  const consoleLogs = [];
  const networkErrors = [];

  try {
    const wsUrl = await getWsUrl(port);
    const ws = new globalThis.WebSocket(wsUrl);
    let id = 1;
    const cbs = new Map();

    ws.onmessage = (msg) => {
      const d = JSON.parse(msg.data.toString());
      if (d.method === 'Runtime.consoleAPICalled') {
        const text = d.params.args.map(a => a.value).join(' ');
        if (d.params.type === 'error') {
          consoleLogs.push({ type: 'error', text });
        }
      }
      if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') {
        consoleLogs.push({ type: 'error', text: d.params.entry.text });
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

    console.log('Waiting 5s for full scene initialization...');
    await new Promise(r => setTimeout(r, 5000));

    // Get total scrollable distance
    const dims = await call('Runtime.evaluate', {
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
    const scrollable = dims.result.value.scrollable;
    console.log('Hero Container Geometry:', dims.result.value);

    // =========================================================================
    // CHECKPOINT 1: Top of Page (The Veil)
    // =========================================================================
    console.log('\n--- CHECKPOINT 1: Testing Initial Top State (The Veil 0%) ---');
    await call('Runtime.evaluate', { expression: `window.scrollTo(0, 0);` });
    await new Promise(r => setTimeout(r, 400));

    const cp1 = await call('Runtime.evaluate', {
      expression: `(() => {
        const cloudLayer = document.getElementById('cloud-curtain-layer');
        const phaseVeil = document.getElementById('phase-a-veil');
        const phaseTitle = document.getElementById('phase-c-title');
        const diagDensity = document.getElementById('diag-cloud-density')?.innerText;
        const diagAperture = document.getElementById('diag-cloud-aperture')?.innerText;
        const diagPhase = document.getElementById('diag-phase')?.innerText;
        return {
          cloudOpacity: cloudLayer ? window.getComputedStyle(cloudLayer).opacity : null,
          veilVisible: phaseVeil ? window.getComputedStyle(phaseVeil).display !== 'none' : false,
          titleHidden: phaseTitle ? (window.getComputedStyle(phaseTitle).display === 'none' || window.getComputedStyle(phaseTitle).opacity === '0') : true,
          densityText: diagDensity,
          apertureText: diagAperture,
          phaseText: diagPhase
        };
      })()`,
      returnByValue: true
    });
    console.log('Checkpoint 1 Result (The Veil):', cp1.result.value);

    // =========================================================================
    // CHECKPOINT 2 & 3: Forward Progression across 10 Frames + Cloud Parting
    // =========================================================================
    console.log('\n--- CHECKPOINTS 2, 3, 4: Forward Progression (0% to 95%) ---');
    const steps = [
      { step: 1, progress: 0.02, desc: 'Phase A: Deep Veil' },
      { step: 2, progress: 0.12, desc: 'Phase A: Silhouette Peek' },
      { step: 3, progress: 0.22, desc: 'Phase B: Cloud Breach' },
      { step: 4, progress: 0.32, desc: 'Phase B: Center Parting' },
      { step: 5, progress: 0.42, desc: 'Phase B -> C: Opening Clear' },
      { step: 6, progress: 0.52, desc: 'Phase C: Title Full Focus' },
      { step: 7, progress: 0.62, desc: 'Phase C -> D: Transition' },
      { step: 8, progress: 0.72, desc: 'Phase D: Identity & Annotations' },
      { step: 9, progress: 0.82, desc: 'Phase D -> E: Dispersal' },
      { step: 10, progress: 0.95, desc: 'Phase E: Complete Website Reveal' }
    ];

    const results = [];
    for (const s of steps) {
      const scrollY = Math.round(s.progress * scrollable);
      await call('Runtime.evaluate', { expression: `window.scrollTo(0, ${scrollY});` });
      await new Promise(r => setTimeout(r, 350));

      const diag = await call('Runtime.evaluate', {
        expression: `(() => {
          const canvas = document.getElementById('robot-scrub-canvas');
          const dataUrl = canvas ? canvas.toDataURL('image/jpeg', 0.5) : '';
          return {
            scrollY: window.scrollY,
            phase: document.getElementById('diag-phase')?.innerText,
            frameNum: document.getElementById('hero-frame-number')?.innerText,
            file: document.getElementById('diag-filename')?.innerText,
            progress: document.getElementById('diag-scroll-progress')?.innerText,
            cloudDensity: document.getElementById('diag-cloud-density')?.innerText,
            aperture: document.getElementById('diag-cloud-aperture')?.innerText,
            titleVisible: document.getElementById('phase-c-title') ? window.getComputedStyle(document.getElementById('phase-c-title')).display !== 'none' : false,
            identityVisible: document.getElementById('phase-d-identity') ? window.getComputedStyle(document.getElementById('phase-d-identity')).display !== 'none' : false,
            canvasHash: dataUrl.length > 0 ? dataUrl.substring(dataUrl.length - 20) : 'none'
          };
        })()`,
        returnByValue: true
      });

      const r = diag.result.value;
      results.push({
        step: s.step,
        target: (s.progress * 100).toFixed(0) + '%',
        phase: r.phase,
        frame: r.frameNum,
        file: r.file,
        cloudDensity: r.cloudDensity,
        aperture: r.aperture,
        titleActive: r.titleVisible ? 'YES' : 'no',
        identityActive: r.identityVisible ? 'YES' : 'no',
        canvasHash: r.canvasHash
      });
    }
    console.table(results);

    // =========================================================================
    // CHECKPOINT 5: 2.5D Multi-Layer Parallax Verification
    // =========================================================================
    console.log('\n--- CHECKPOINT 5: Testing 2.5D Layer Parallax Transforms at 50% ---');
    const midScroll = Math.round(0.50 * scrollable);
    await call('Runtime.evaluate', { expression: `window.scrollTo(0, ${midScroll});` });
    await new Promise(r => setTimeout(r, 350));

    const cp5 = await call('Runtime.evaluate', {
      expression: `(() => {
        const bgLayer = document.querySelector('#hero-scene > div:first-child > div:first-child');
        const robotWrapper = document.getElementById('robot-scrub-canvas')?.parentElement;
        const fgMachinery = document.querySelector('#hero-scene > div:first-child > div.z-25');
        return {
          bgTransform: bgLayer ? bgLayer.style.transform : 'none',
          robotTransform: robotWrapper ? robotWrapper.style.transform : 'none',
          fgTransform: fgMachinery ? fgMachinery.style.transform : 'none'
        };
      })()`,
      returnByValue: true
    });
    console.log('Checkpoint 5 (Parallax Layer Transforms):', cp5.result.value);

    // =========================================================================
    // CHECKPOINT 6: Reversibility (Scroll Up from 95% to 5%)
    // =========================================================================
    console.log('\n--- CHECKPOINT 6: Testing Reversible Scrubbing (Upward Scroll) ---');
    const reverseChecks = [
      { targetProgress: 0.95, label: 'Bottom (Frame 10)' },
      { targetProgress: 0.70, label: 'Up to Identity (Frame 7)' },
      { targetProgress: 0.45, label: 'Up to Title (Frame 5)' },
      { targetProgress: 0.10, label: 'Up to Cloud Veil (Frame 1)' }
    ];
    const reverseResults = [];
    for (const rc of reverseChecks) {
      const scrollY = Math.round(rc.targetProgress * scrollable);
      await call('Runtime.evaluate', { expression: `window.scrollTo(0, ${scrollY});` });
      await new Promise(r => setTimeout(r, 350));

      const diag = await call('Runtime.evaluate', {
        expression: `(() => {
          return {
            frameNum: document.getElementById('hero-frame-number')?.innerText,
            file: document.getElementById('diag-filename')?.innerText,
            phase: document.getElementById('diag-phase')?.innerText,
            cloudDensity: document.getElementById('diag-cloud-density')?.innerText,
            aperture: document.getElementById('diag-cloud-aperture')?.innerText
          };
        })()`,
        returnByValue: true
      });
      reverseResults.push({
        action: rc.label,
        frame: diag.result.value.frameNum,
        file: diag.result.value.file,
        phase: diag.result.value.phase,
        cloudDensity: diag.result.value.cloudDensity,
        aperture: diag.result.value.aperture
      });
    }
    console.table(reverseResults);

    // =========================================================================
    // CHECKPOINT 7 & 8: Website Reveal & Clean Error Log Check
    // =========================================================================
    console.log('\n--- CHECKPOINT 7: Website Content Integration ---');
    const cp7 = await call('Runtime.evaluate', {
      expression: `(() => {
        const portals = document.getElementById('portals');
        const cadre = document.getElementById('cadre');
        return {
          portalsPresent: !!portals,
          cadrePresent: !!cadre
        };
      })()`,
      returnByValue: true
    });
    console.log('Existing Sections Present:', cp7.result.value);

    console.log('\n--- CHECKPOINT 8: Console Errors Check ---');
    console.log('Errors caught in browser:', consoleLogs.length);
    if (consoleLogs.length > 0) {
      console.log('Error logs:', consoleLogs);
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
