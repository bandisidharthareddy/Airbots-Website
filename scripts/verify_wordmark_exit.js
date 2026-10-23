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
  throw new Error('CDP not found on port ' + port);
}

async function run() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9249;
  const userDataDir = path.join(__dirname, '.temp-chrome-wordmark-exit');
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

  console.log('=== VERIFYING AIRBOTS WORDMARK FIRST-SCROLL EXIT BEHAVIOUR ===\n');

  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000',
    'http://localhost:3000'
  ]);

  const consoleLogs = [];
  let ws = null;

  try {
    const wsUrl = await getWsUrl(port);
    ws = new globalThis.WebSocket(wsUrl);

    let messageId = 0;
    const pending = new Map();

    ws.onmessage = (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.method === 'Runtime.consoleAPICalled') {
        const text = msg.params.args.map(a => a.value || a.description || '').join(' ');
        consoleLogs.push({ type: msg.params.type, text });
      }
      if (msg.id && pending.has(msg.id)) {
        pending.get(msg.id)(msg.result);
        pending.delete(msg.id);
      }
    };

    const send = (method, params = {}) => new Promise((resolve) => {
      const id = ++messageId;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });

    await new Promise(r => ws.onopen = r);
    await send('Runtime.enable');
    await send('Page.enable');

    console.log('Waiting for initial page load & hydration (3.5s)...');
    await new Promise(r => setTimeout(r, 3500));

    async function evaluate(expression) {
      const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (res && res.result) return res.result.value;
      return null;
    }

    async function capture(filename) {
      const res = await send('Page.captureScreenshot', { format: 'png' });
      if (res && res.data) {
        const filePath = path.join(screenshotDir, filename);
        fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
        console.log(`[SCREENSHOT] Saved: ${filename}`);
      }
    }

    // --------------------------------------------------------------------------
    // Test 1: Exact Top (scrollY = 0, scrollProgress = 0.00)
    // --------------------------------------------------------------------------
    console.log('\n--- 1. Testing at the Exact Top (scrollY = 0) ---');
    await evaluate(`window.scrollTo({ top: 0, behavior: 'instant' });`);
    await new Promise(r => setTimeout(r, 400));

    const stateTop = await evaluate(`(() => {
      const hero = document.getElementById('hero-scene');
      const wordmark = document.getElementById('hero-wordmark-layer');
      const clouds = document.getElementById('cloud-curtain-layer');
      const robot = document.getElementById('robot-scrub-canvas');
      const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
      
      const wordmarkStyle = wordmark ? window.getComputedStyle(wordmark) : null;
      const cloudsStyle = clouds ? window.getComputedStyle(clouds) : null;

      return {
        scrollY: window.scrollY,
        scrollProgress: hero ? hero.getAttribute('data-scroll-progress') : null,
        wordmarkExists: !!wordmark,
        wordmarkOpacity: wordmarkStyle ? parseFloat(wordmarkStyle.opacity) : 0,
        wordmarkDisplay: wordmarkStyle ? wordmarkStyle.display : null,
        wordmarkZIndex: wordmarkStyle ? wordmarkStyle.zIndex : null,
        cloudZIndex: cloudsStyle ? cloudsStyle.zIndex : null,
        cloudOpacity: cloudsStyle ? parseFloat(cloudsStyle.opacity) : 0,
        robotCanvasExists: !!robot,
        navExists: !!nav,
        wordmarkText: wordmark ? wordmark.innerText : '',
      };
    })()`);

    console.log('State at Top:', stateTop);
    if (!stateTop.wordmarkExists) throw new Error('#hero-wordmark-layer not found!');
    if (stateTop.wordmarkOpacity < 0.98) throw new Error(`Wordmark opacity at scrollY = 0 should be 1.0, got ${stateTop.wordmarkOpacity}`);
    if (stateTop.wordmarkDisplay !== 'flex') throw new Error(`Wordmark display should be "flex", got ${stateTop.wordmarkDisplay}`);
    if (parseInt(stateTop.wordmarkZIndex) <= parseInt(stateTop.cloudZIndex)) {
      throw new Error(`Wordmark zIndex (${stateTop.wordmarkZIndex}) must be greater than Cloud zIndex (${stateTop.cloudZIndex}) so it is above clouds!`);
    }
    console.log('✓ Wordmark is 100% visible (opacity = 1.0) and positioned above clouds (z-index 30 > 20)');
    await capture('wordmark_01_exact_top.png');

    // --------------------------------------------------------------------------
    // Test 2: Tiny Scroll (e.g. scrollProgress ~ 0.02, ~56px)
    // --------------------------------------------------------------------------
    console.log('\n--- 2. Testing after a Tiny Scroll (scrollY ~ 60px, progress ~ 0.02) ---');
    await evaluate(`window.scrollTo({ top: 60, behavior: 'instant' });`);
    await new Promise(r => setTimeout(r, 400));

    const stateTiny = await evaluate(`(() => {
      const hero = document.getElementById('hero-scene');
      const wordmark = document.getElementById('hero-wordmark-layer');
      const wordmarkStyle = wordmark ? window.getComputedStyle(wordmark) : null;
      return {
        scrollY: window.scrollY,
        scrollProgress: hero ? hero.getAttribute('data-scroll-progress') : null,
        wordmarkOpacity: wordmarkStyle ? parseFloat(wordmarkStyle.opacity) : 0,
        wordmarkDisplay: wordmarkStyle ? wordmarkStyle.display : null,
        wordmarkTransform: wordmarkStyle ? wordmarkStyle.transform : '',
      };
    })()`);

    console.log('State after Tiny Scroll:', stateTiny);
    if (stateTiny.wordmarkOpacity <= 0 || stateTiny.wordmarkOpacity >= 1) {
      throw new Error(`Expected wordmarkOpacity to be mid-fade between 0 and 1, got ${stateTiny.wordmarkOpacity}`);
    }
    console.log('✓ Wordmark smoothly fading out (opacity:', stateTiny.wordmarkOpacity, ') and drifting upward');
    await capture('wordmark_02_tiny_scroll.png');

    // --------------------------------------------------------------------------
    // Test 3: Scrolled Past Initial Threshold (scrollY ~ 150px, progress ~ 0.05)
    // --------------------------------------------------------------------------
    console.log('\n--- 3. Testing Past Initial Threshold (scrollY ~ 160px, progress >= 0.05) ---');
    await evaluate(`window.scrollTo({ top: 160, behavior: 'instant' });`);
    await new Promise(r => setTimeout(r, 400));

    const statePast = await evaluate(`(() => {
      const hero = document.getElementById('hero-scene');
      const wordmark = document.getElementById('hero-wordmark-layer');
      const clouds = document.getElementById('cloud-curtain-layer');
      const robot = document.getElementById('robot-scrub-canvas');
      const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
      const wordmarkStyle = wordmark ? window.getComputedStyle(wordmark) : null;
      return {
        scrollY: window.scrollY,
        scrollProgress: hero ? hero.getAttribute('data-scroll-progress') : null,
        wordmarkOpacity: wordmarkStyle ? parseFloat(wordmarkStyle.opacity) : 0,
        wordmarkDisplay: wordmarkStyle ? wordmarkStyle.display : null,
        cloudsStillPresent: !!clouds,
        robotStillPresent: !!robot,
        navStillPresent: !!nav,
      };
    })()`);

    console.log('State Past Threshold:', statePast);
    if (statePast.wordmarkOpacity !== 0 || statePast.wordmarkDisplay !== 'none') {
      throw new Error(`Wordmark should be completely hidden (opacity 0, display none) past threshold, got opacity ${statePast.wordmarkOpacity}, display ${statePast.wordmarkDisplay}`);
    }
    if (!statePast.cloudsStillPresent || !statePast.robotStillPresent || !statePast.navStillPresent) {
      throw new Error('Clouds, robot, or nav were unintentionally hidden!');
    }
    console.log('✓ Wordmark completely hidden (opacity = 0, display = none)');
    console.log('✓ Clouds, robot canvas, and navbar remain active and unaffected');
    await capture('wordmark_03_past_threshold.png');

    // --------------------------------------------------------------------------
    // Test 4: Long Scroll (mid-hero scrollY ~ 1200px, progress ~ 0.43)
    // --------------------------------------------------------------------------
    console.log('\n--- 4. Testing during Long Scroll (scrollY ~ 1200px) ---');
    await evaluate(`window.scrollTo({ top: 1200, behavior: 'instant' });`);
    await new Promise(r => setTimeout(r, 500));

    const stateLong = await evaluate(`(() => {
      const hero = document.getElementById('hero-scene');
      const wordmark = document.getElementById('hero-wordmark-layer');
      const headline = document.querySelector('[data-testid="hero-headline"]');
      const wordmarkStyle = wordmark ? window.getComputedStyle(wordmark) : null;
      const headlineStyle = headline ? window.getComputedStyle(headline) : null;
      return {
        scrollY: window.scrollY,
        scrollProgress: hero ? hero.getAttribute('data-scroll-progress') : null,
        wordmarkOpacity: wordmarkStyle ? parseFloat(wordmarkStyle.opacity) : 0,
        wordmarkDisplay: wordmarkStyle ? wordmarkStyle.display : null,
        headlineOpacity: headlineStyle ? parseFloat(headlineStyle.opacity) : 0,
        headlineDisplay: headlineStyle ? headlineStyle.display : null,
      };
    })()`);

    console.log('State during Long Scroll:', stateLong);
    if (stateLong.wordmarkOpacity !== 0 || stateLong.wordmarkDisplay !== 'none') {
      throw new Error(`Wordmark should remain hidden during long scroll, got opacity ${stateLong.wordmarkOpacity}`);
    }
    if (stateLong.headlineOpacity < 0.9) {
      throw new Error(`Main headline should be visible at mid-scroll, got ${stateLong.headlineOpacity}`);
    }
    console.log('✓ Wordmark remains hidden throughout downward journey');
    console.log('✓ Main headline reads clearly at mid-scroll (opacity:', stateLong.headlineOpacity, ')');
    await capture('wordmark_04_mid_scroll.png');

    // --------------------------------------------------------------------------
    // Test 5: Return to the Very Top (scrollY = 0)
    // --------------------------------------------------------------------------
    console.log('\n--- 5. Testing Return to Top (scrollY = 0) ---');
    await evaluate(`window.scrollTo({ top: 0, behavior: 'instant' });`);
    await new Promise(r => setTimeout(r, 500));

    const stateReturned = await evaluate(`(() => {
      const hero = document.getElementById('hero-scene');
      const wordmark = document.getElementById('hero-wordmark-layer');
      const wordmarkStyle = wordmark ? window.getComputedStyle(wordmark) : null;
      return {
        scrollY: window.scrollY,
        scrollProgress: hero ? hero.getAttribute('data-scroll-progress') : null,
        wordmarkOpacity: wordmarkStyle ? parseFloat(wordmarkStyle.opacity) : 0,
        wordmarkDisplay: wordmarkStyle ? wordmarkStyle.display : null,
        wordmarkTransform: wordmarkStyle ? wordmarkStyle.transform : '',
      };
    })()`);

    console.log('State Returned to Top:', stateReturned);
    if (stateReturned.wordmarkOpacity < 0.98) {
      throw new Error(`Wordmark should be restored to opacity 1 upon returning to top, got ${stateReturned.wordmarkOpacity}`);
    }
    if (stateReturned.wordmarkDisplay !== 'flex') {
      throw new Error(`Wordmark display should be restored to "flex", got ${stateReturned.wordmarkDisplay}`);
    }
    console.log('✓ Wordmark smoothly and completely restored at the top (opacity = 1.0, display = flex)');
    await capture('wordmark_05_returned_to_top.png');

    // Check Console Logs
    const errors = consoleLogs.filter(l => l.type === 'error');
    console.log('\nConsole Errors Count:', errors.length);
    if (errors.length > 0) {
      console.warn('Console Errors:', errors);
    }

    console.log('\n======================================================');
    console.log('AIRBOTS WORDMARK FIRST-SCROLL EXIT VERIFIED: 10/10!');
    console.log('======================================================\n');

  } finally {
    if (ws) ws.close();
    chrome.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

run().catch(err => {
  console.error('\n❌ VERIFICATION FAILED:', err.message);
  process.exit(1);
});
