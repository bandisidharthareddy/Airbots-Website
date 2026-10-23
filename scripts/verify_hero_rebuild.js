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
  const port = 9234;
  const userDataDir = path.join(__dirname, '.temp-chrome-rebuild-verify');

  console.log('=== VERIFYING REFINED HERO: 10 FRAMES, TIMELINE, HEADLINE HOLD, REVERSAL ===\n');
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

    console.log('Waiting for initial page load & frame preload (4s)...');
    await new Promise(r => setTimeout(r, 4000));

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
    console.log('Hero Scene Geometry:', dims.result.value);

    // =========================================================================
    // 1. Initial State (0% progress)
    // =========================================================================
    console.log('\n--- CHECK 1: Initial state (0% scroll) ---');
    await call('Runtime.evaluate', { expression: `window.scrollTo(0, 0);` });
    await new Promise(r => setTimeout(r, 300));

    const c1 = await call('Runtime.evaluate', {
      expression: `(() => {
        const hero = document.getElementById('hero-scene');
        const robot = document.getElementById('robot-scrub-canvas')?.parentElement;
        const headline = document.getElementById('phase-c-title');
        const cloud = document.getElementById('cloud-curtain-layer');
        return {
          scrollProgress: hero ? hero.getAttribute('data-scroll-progress') : null,
          activeFrame: hero ? hero.getAttribute('data-active-frame') : null,
          robotTransform: robot ? robot.style.transform : null,
          headlineVisible: headline ? window.getComputedStyle(headline).display !== 'none' : false,
          headlineOpacity: headline ? window.getComputedStyle(headline).opacity : '0',
          cloudOpacity: cloud ? cloud.style.opacity : null
        };
      })()`,
      returnByValue: true
    });
    console.log('Initial State Result:', c1.result.value);

    // =========================================================================
    // 2. Camera Push-In and Right Third Shift (18% to 38%)
    // =========================================================================
    console.log('\n--- CHECK 2: Camera Push-In & Lateral Shift (18% to 38%) ---');
    const pushStages = [0.18, 0.25, 0.32, 0.38];
    for (const p of pushStages) {
      await call('Runtime.evaluate', { expression: `window.scrollTo(0, ${Math.round(p * scrollable)});` });
      await new Promise(r => setTimeout(r, 300));
      const stage = await call('Runtime.evaluate', {
        expression: `(() => {
          const hero = document.getElementById('hero-scene');
          const robot = document.getElementById('robot-scrub-canvas')?.parentElement;
          const cloud = document.getElementById('cloud-curtain-layer');
          return {
            target: Math.round(${p} * 100) + '%',
            actualProgress: hero ? (parseFloat(hero.getAttribute('data-scroll-progress')) * 100).toFixed(1) + '%' : null,
            activeFrame: hero ? hero.getAttribute('data-active-frame') : null,
            robotTransform: robot ? robot.style.transform : null,
            cloudOpacity: cloud ? cloud.style.opacity : null
          };
        })()`,
        returnByValue: true
      });
      console.log(`At ${Math.round(p * 100)}%:`, stage.result.value);
    }

    // =========================================================================
    // 3. Sustained Headline Readability Hold (36% to 74%)
    // =========================================================================
    console.log('\n--- CHECK 3: Sustained Headline Readability Hold (36% to 74%) ---');
    const holdSamples = [0.36, 0.45, 0.55, 0.65, 0.74];
    const holdResults = [];
    for (const p of holdSamples) {
      await call('Runtime.evaluate', { expression: `window.scrollTo(0, ${Math.round(p * scrollable)});` });
      await new Promise(r => setTimeout(r, 250));
      const res = await call('Runtime.evaluate', {
        expression: `(() => {
          const headline = document.getElementById('phase-c-title');
          const style = headline ? window.getComputedStyle(headline) : null;
          const hero = document.getElementById('hero-scene');
          const cloud = document.getElementById('cloud-curtain-layer');
          return {
            target: Math.round(${p} * 100) + '%',
            actual: hero ? (parseFloat(hero.getAttribute('data-scroll-progress')) * 100).toFixed(1) + '%' : null,
            frame: hero ? hero.getAttribute('data-active-frame') : null,
            opacity: style ? parseFloat(style.opacity).toFixed(2) : '0',
            display: style ? style.display : 'none',
            cloudOpacity: cloud ? cloud.style.opacity : null,
            isFullyReadable: style && parseFloat(style.opacity) >= 0.95
          };
        })()`,
        returnByValue: true
      });
      holdResults.push(res.result.value);
    }
    console.table(holdResults);

    // =========================================================================
    // 4. All 10 Frames Advance Progressively Across Timeline
    // =========================================================================
    console.log('\n--- CHECK 4: All 10 Frames Progression (0% to 95%) ---');
    const tenSteps = [0.03, 0.13, 0.23, 0.33, 0.43, 0.53, 0.63, 0.73, 0.83, 0.95];
    const frameResults = [];
    for (let i = 0; i < tenSteps.length; i++) {
      const p = tenSteps[i];
      await call('Runtime.evaluate', { expression: `window.scrollTo(0, ${Math.round(p * scrollable)});` });
      await new Promise(r => setTimeout(r, 250));
      const fr = await call('Runtime.evaluate', {
        expression: `(() => {
          const hero = document.getElementById('hero-scene');
          const canvas = document.getElementById('robot-scrub-canvas');
          return {
            step: ${i + 1},
            targetProgress: Math.round(${p} * 100) + '%',
            frameIndex: hero ? hero.getAttribute('data-active-frame') : null,
            canvasActiveFrame: canvas ? canvas.getAttribute('data-active-frame') : null
          };
        })()`,
        returnByValue: true
      });
      frameResults.push(fr.result.value);
    }
    console.table(frameResults);

    // =========================================================================
    // 5. Upward Scroll Reversal (95% -> 70% -> 45% -> 20% -> 0%)
    // =========================================================================
    console.log('\n--- CHECK 5: Upward Scroll Reversal ---');
    const reverseSteps = [0.95, 0.70, 0.45, 0.20, 0.00];
    const reverseResults = [];
    for (const rp of reverseSteps) {
      await call('Runtime.evaluate', { expression: `window.scrollTo(0, ${Math.round(rp * scrollable)});` });
      await new Promise(r => setTimeout(r, 250));
      const res = await call('Runtime.evaluate', {
        expression: `(() => {
          const hero = document.getElementById('hero-scene');
          const robot = document.getElementById('robot-scrub-canvas')?.parentElement;
          const headline = document.getElementById('phase-c-title');
          return {
            target: Math.round(${rp} * 100) + '%',
            frameIndex: hero ? hero.getAttribute('data-active-frame') : null,
            headlineOpacity: headline ? window.getComputedStyle(headline).opacity : '0',
            robotTransform: robot ? robot.style.transform : null
          };
        })()`,
        returnByValue: true
      });
      reverseResults.push(res.result.value);
    }
    console.table(reverseResults);

    // =========================================================================
    // 6. Final Health Check (Console Errors & Clutter Check)
    // =========================================================================
    console.log('\n--- CHECK 6: Console Errors & Hero Clutter Check ---');
    const clutterCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        const hudBar = document.getElementById('hero-hud-bar');
        const diagBox = document.getElementById('hero-diagnostics-box');
        const phaseVeil = document.getElementById('phase-a-veil');
        const phaseReveal = document.getElementById('phase-b-reveal');
        const headline = document.getElementById('phase-c-title');
        return {
          hasExtraHudBar: !!hudBar,
          hasDiagnosticsBox: !!diagBox,
          hasPhaseVeilJargon: !!phaseVeil,
          hasPhaseRevealJargon: !!phaseReveal,
          headlinePresent: !!headline,
          consoleErrorCount: ${consoleLogs.length}
        };
      })()`,
      returnByValue: true
    });
    console.log('Clutter & Error Verdict:', clutterCheck.result.value);

    ws.close();
  } finally {
    chrome.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

main().catch(console.error);
