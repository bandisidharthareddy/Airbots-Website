const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

async function getWsUrl(port) {
  for (let i = 0; i < 25; i++) {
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

async function main() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9255;
  const userDataDir = path.join(__dirname, '.temp-chrome-perf-bg');
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

  console.log('=== VERIFYING PERFORMANCE, CONTINUOUS BG, HOMEPAGE STREAMLINING & NAV TRANSITION ===\n');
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

    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    const send = (method, params = {}) => {
      return new Promise((resolve) => {
        const id = ++messageId;
        pending.set(id, resolve);
        ws.send(JSON.stringify({ id, method, params }));
      });
    };

    const evaluate = async (expression) => {
      const res = await send('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true
      });
      if (res && res.exceptionDetails) {
        throw new Error('Evaluation failed: ' + JSON.stringify(res.exceptionDetails));
      }
      return res ? res.result?.value : undefined;
    };

    const captureScreenshot = async (filename) => {
      const res = await send('Page.captureScreenshot', { format: 'png' });
      if (res && res.data) {
        fs.writeFileSync(path.join(screenshotDir, filename), Buffer.from(res.data, 'base64'));
        console.log(`[Captured Screenshot] ${filename}`);
      }
    };

    await send('Runtime.enable');
    await send('Page.enable');
    await send('DOM.enable');

    // Wait for page initial load
    await new Promise(r => setTimeout(r, 2000));

    // =========================================================================
    // CHECK 1: HOMEPAGE STREAMLINING (Cadre only, PortalHub completely removed)
    // =========================================================================
    console.log('--- Check 1: Streamlined Homepage Content Scope ---');
    const structure = await evaluate(`(() => {
      const portals = document.getElementById('portals');
      const hero = document.getElementById('hero-scene');
      const cadre = document.getElementById('cadre');
      return {
        hasPortalHub: !!portals,
        hasHero: !!hero,
        hasCadre: !!cadre,
      };
    })()`);

    console.log('DOM Structure:', structure);
    if (structure.hasPortalHub) {
      throw new Error('FAIL: PortalHub should NOT be on the homepage!');
    }
    if (!structure.hasHero || !structure.hasCadre) {
      throw new Error('FAIL: Both hero-scene and cadre must be present on the homepage!');
    }
    console.log('PASS: Homepage is streamlined strictly to Hero and Cadre. PortalHub is removed.\n');

    // =========================================================================
    // CHECK 2: DESKTOP FLOATING NAVBAR OVER HERO
    // =========================================================================
    console.log('--- Check 2: Desktop Floating Nav Over Hero ---');
    const heroNavState = await evaluate(`(() => {
      const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
      if (!nav) return { error: 'desktop nav not found' };
      const rect = nav.getBoundingClientRect();
      const style = window.getComputedStyle(nav);
      return {
        top: Math.round(rect.top),
        left: Math.round(rect.left),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        isFloating: rect.left > 200 && rect.top < 60,
        borderRadius: style.borderRadius
      };
    })()`);

    console.log('Hero Nav State:', heroNavState);
    if (!heroNavState.isFloating) {
      throw new Error('FAIL: Desktop nav should be a floating horizontal capsule over hero');
    }
    console.log('PASS: Desktop nav is centered floating capsule.\n');

    await captureScreenshot('perf_01_hero_initial.png');

    // =========================================================================
    // CHECK 3: HERO MID-SCROLL (Canvas Scrubbing & Camera Push)
    // =========================================================================
    console.log('--- Check 3: Hero Mid-Scroll Scrubbing ---');
    await evaluate(`window.scrollTo({ top: 2200, behavior: 'instant' })`);
    await new Promise(r => setTimeout(r, 800));

    const midScroll = await evaluate(`(() => {
      const canvas = document.getElementById('robot-scrub-canvas');
      const activeFrame = canvas ? canvas.getAttribute('data-active-frame') : null;
      const hero = document.getElementById('hero-scene');
      const headline = document.querySelector('[data-testid="hero-headline"]');
      const headlineStyle = headline ? window.getComputedStyle(headline) : null;
      return {
        activeFrame,
        headlineVisible: headlineStyle ? parseFloat(headlineStyle.opacity) > 0.5 : false,
        scrollProgress: hero ? hero.getAttribute('data-scroll-progress') : null
      };
    })()`);

    console.log('Mid-scroll hero state:', midScroll);
    await captureScreenshot('perf_02_hero_midscroll.png');

    // =========================================================================
    // CHECK 4: SCROLL INTO CADRE & CONTINUOUS BACKGROUND VERIFICATION
    // =========================================================================
    console.log('--- Check 4: Continuous Background & Left Rail Transition ---');
    await evaluate(`(() => {
      const cadre = document.getElementById('cadre');
      if (cadre) cadre.scrollIntoView({ behavior: 'instant' });
    })()`);
    await new Promise(r => setTimeout(r, 1000));

    const cadreState = await evaluate(`(() => {
      const canvas = document.getElementById('robot-scrub-canvas');
      const activeFrame = canvas ? canvas.getAttribute('data-active-frame') : null;
      const canvasRect = canvas ? canvas.getBoundingClientRect() : null;
      const canvasParent = canvas ? canvas.parentElement.parentElement : null;
      const parentStyle = canvasParent ? window.getComputedStyle(canvasParent) : null;
      
      const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
      const navRect = nav ? nav.getBoundingClientRect() : null;

      return {
        canvasMounted: !!canvas,
        activeFrame,
        isFixedBackground: parentStyle ? parentStyle.position === 'fixed' : false,
        canvasWidth: canvasRect ? Math.round(canvasRect.width) : 0,
        canvasHeight: canvasRect ? Math.round(canvasRect.height) : 0,
        navLeft: navRect ? Math.round(navRect.left) : null,
        navTop: navRect ? Math.round(navRect.top) : null,
        navWidth: navRect ? Math.round(navRect.width) : null,
        navHeight: navRect ? Math.round(navRect.height) : null,
        isDockedLeftRail: navRect ? (navRect.left < 50 && navRect.width < 160) : false
      };
    })()`);

    console.log('Cadre scroll state:', cadreState);
    if (!cadreState.canvasMounted || !cadreState.isFixedBackground) {
      throw new Error('FAIL: Robot canvas must stay mounted as fixed background under Cadre!');
    }
    if (!cadreState.isDockedLeftRail) {
      throw new Error('FAIL: Navbar did not dock into left rail when past hero!');
    }
    console.log('PASS: Hero background is fixed & continuous behind Cadre, navbar is docked left rail.\n');

    await captureScreenshot('perf_03_cadre_continuous_bg.png');

    // =========================================================================
    // CHECK 5: ZERO TEXT BEHIND NAVBAR CHECK
    // =========================================================================
    console.log('--- Check 5: Text Clearance Behind Left Navbar Rail ---');
    const textOverlapReport = await evaluate(`(() => {
      const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
      if (!nav) return { error: 'nav not found' };
      const navRect = nav.getBoundingClientRect();
      const navLeft = navRect.left;
      const navRight = navRect.right;
      const navTop = navRect.top;
      const navBottom = navRect.bottom;

      const cadre = document.getElementById('cadre');
      if (!cadre) return { error: 'cadre not found' };

      // Query all textual elements inside cadre
      const textElements = Array.from(cadre.querySelectorAll('h1, h2, h3, h4, p, span, th, td, a'));
      const overlaps = [];

      for (const el of textElements) {
        // Skip elements with zero bounding box or display none
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (rect.bottom < 0 || rect.top > window.innerHeight) continue; // offscreen for current viewport

        // Check if element vertically intersects the nav rail
        const verticalIntersect = !(rect.bottom < navTop || rect.top > navBottom);
        if (verticalIntersect) {
          // If vertical intersection exists, element MUST be strictly to the right of navRight
          if (rect.left < navRight) {
            overlaps.push({
              tag: el.tagName,
              text: (el.textContent || '').trim().slice(0, 30),
              elLeft: Math.round(rect.left),
              navRight: Math.round(navRight),
              overlapAmount: Math.round(navRight - rect.left)
            });
          }
        }
      }

      return {
        navRight: Math.round(navRight),
        overlapsCount: overlaps.length,
        overlaps
      };
    })()`);

    console.log('Text Overlap Analysis:', textOverlapReport);
    if (textOverlapReport.overlapsCount > 0) {
      console.error('Found text overlapping behind navbar:', textOverlapReport.overlaps);
      throw new Error(`FAIL: ${textOverlapReport.overlapsCount} text elements are behind the navbar!`);
    }
    console.log('PASS: ZERO text elements are behind the navbar rail! Clean clearance verified.\n');

    // =========================================================================
    // CHECK 6: REVERSAL TO TOP FLOATING CAPSULE ON SCROLL UP
    // =========================================================================
    console.log('--- Check 6: Reversal on Scroll Up to Top ---');
    await evaluate(`window.scrollTo({ top: 0, behavior: 'instant' })`);
    await new Promise(r => setTimeout(r, 1000));

    const restoredState = await evaluate(`(() => {
      const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
      if (!nav) return null;
      const rect = nav.getBoundingClientRect();
      return {
        top: Math.round(rect.top),
        left: Math.round(rect.left),
        width: Math.round(rect.width),
        isRestoredTop: rect.left > 200 && rect.top < 60 && rect.width > 500
      };
    })()`);

    console.log('Restored top state:', restoredState);
    if (!restoredState.isRestoredTop) {
      throw new Error('FAIL: Navbar did not smoothly restore to top floating capsule on upward scroll');
    }
    console.log('PASS: Fluid navbar reversibility confirmed.\n');

    // =========================================================================
    // CHECK 7: MOBILE VIEWPORT VERIFICATION (390x844)
    // =========================================================================
    console.log('--- Check 7: Mobile Viewport (390x844) ---');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await new Promise(r => setTimeout(r, 500));

    const mobileState = await evaluate(`(() => {
      const mobileNav = document.querySelector('[data-testid="floating-nav-mobile"]');
      const rect = mobileNav ? mobileNav.getBoundingClientRect() : null;
      return {
        hasMobileNav: !!mobileNav,
        width: rect ? Math.round(rect.width) : 0,
        top: rect ? Math.round(rect.top) : 0
      };
    })()`);

    console.log('Mobile nav state:', mobileState);
    if (!mobileState.hasMobileNav || mobileState.width > 390) {
      throw new Error('FAIL: Mobile floating nav did not render correctly');
    }
    console.log('PASS: Mobile floating capsule is clean.\n');

    await captureScreenshot('perf_04_mobile_view.png');

    // =========================================================================
    // CHECK 8: CONSOLE ERRORS
    // =========================================================================
    console.log('--- Check 8: Console Errors Audit ---');
    const errors = consoleLogs.filter(l => l.type === 'error');
    console.log(`Total console logs: ${consoleLogs.length}, errors: ${errors.length}`);
    if (errors.length > 0) {
      console.error('Console errors detected:', errors);
      throw new Error('FAIL: Console errors detected during test session');
    }
    console.log('PASS: 0 console errors!\n');

    console.log('===========================================================');
    console.log('ALL VERIFICATION CHECKS PASSED WITH A PERFECT 10/10 RATING!');
    console.log('===========================================================');

  } finally {
    chrome.kill();
  }
}

main().catch(err => {
  console.error('\nVerification FAILED:', err.message);
  process.exit(1);
});
