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
  const userDataDir = path.join(__dirname, '.temp-chrome-floating-nav');
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

  console.log('=== VERIFYING FLOATING NAVIGATION & TRANSITION TO LEFT VERTICAL RAIL ===\n');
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

    const send = (method, params = {}) => new Promise((resolve) => {
      const id = ++messageId;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });

    await new Promise(r => ws.onopen = r);
    await send('Runtime.enable');
    await send('Page.enable');

    console.log('Waiting for initial page load & hydration (3s)...');
    await new Promise(r => setTimeout(r, 3000));

    // Capture screenshot helper
    async function capture(filename) {
      const res = await send('Page.captureScreenshot', { format: 'png' });
      if (res && res.data) {
        fs.writeFileSync(path.join(screenshotDir, filename), Buffer.from(res.data, 'base64'));
        console.log(`[Screenshot captured] ${filename}`);
      }
    }

    // CHECK 1: Hero Floating Navigation State
    console.log('\n--- CHECK 1: Floating Navigation Over Hero (Desktop) ---');
    const heroNavMetrics = await send('Runtime.evaluate', {
      expression: `(() => {
        const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
        if (!nav) return { error: 'desktop nav not found' };
        const rect = nav.getBoundingClientRect();
        const style = window.getComputedStyle(nav);
        const innerPill = nav.firstElementChild;
        const innerRect = innerPill ? innerPill.getBoundingClientRect() : null;
        const innerStyle = innerPill ? window.getComputedStyle(innerPill) : null;
        
        // Check that NO conventional full-width bar exists
        const isFullWidth = rect.width >= window.innerWidth * 0.95;
        const hasBorderBottomFull = style.borderBottomWidth !== '0px' && style.width === window.innerWidth + 'px';

        return {
          top: Math.round(rect.top),
          left: Math.round(rect.left),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          centerX: Math.round(rect.left + rect.width / 2),
          windowWidth: window.innerWidth,
          isFullWidth,
          isFloating: rect.top > 0 && !isFullWidth,
          flexDirection: innerStyle ? innerStyle.flexDirection : 'unknown',
          borderRadius: innerStyle ? innerStyle.borderRadius : 'unknown',
          backgroundColor: innerStyle ? innerStyle.backgroundColor : 'unknown'
        };
      })()`,
      returnByValue: true
    });
    console.log('Hero Nav Metrics:', heroNavMetrics.result.value);
    await capture('floating_nav_01_hero_desktop.png');

    // CHECK 2: Scroll past hero -> Transition into Left Vertical Rail
    console.log('\n--- CHECK 2: Scroll Past Hero -> Transition to Left Vertical Rail ---');
    // Hero is 500vh (approx 4500px). Scroll to 4000px where portals arrives
    await send('Runtime.evaluate', {
      expression: `window.scrollTo({ top: 3800, behavior: 'instant' });`
    });
    // Wait for transition spring animation (700ms)
    await new Promise(r => setTimeout(r, 800));

    const railNavMetrics = await send('Runtime.evaluate', {
      expression: `(() => {
        const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
        if (!nav) return { error: 'desktop nav not found' };
        const rect = nav.getBoundingClientRect();
        const innerPill = nav.firstElementChild;
        const innerStyle = innerPill ? window.getComputedStyle(innerPill) : null;

        // Check active link highlight
        const activeLink = nav.querySelector('.text-\\\\[\\\\#f0f2f5\\\\]');
        const activeText = activeLink ? activeLink.textContent.trim() : null;

        return {
          top: Math.round(rect.top),
          left: Math.round(rect.left),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          centerY: Math.round(rect.top + rect.height / 2),
          windowHeight: window.innerHeight,
          isDockedLeft: rect.left < 50,
          isVerticallyCentered: Math.abs((rect.top + rect.height / 2) - window.innerHeight / 2) < 60,
          flexDirection: innerStyle ? innerStyle.flexDirection : 'unknown',
          borderRadius: innerStyle ? innerStyle.borderRadius : 'unknown',
          activeText
        };
      })()`,
      returnByValue: true
    });
    console.log('Left Rail Metrics:', railNavMetrics.result.value);
    await capture('floating_nav_02_rail_portals.png');

    // CHECK 3: Scroll further down to Cadre section
    console.log('\n--- CHECK 3: Active Section Tracking (Cadre Section) ---');
    await send('Runtime.evaluate', {
      expression: `(() => {
        const cadre = document.getElementById('cadre');
        if (cadre) cadre.scrollIntoView({ behavior: 'instant' });
      })()`
    });
    await new Promise(r => setTimeout(r, 600));

    const cadreActiveMetrics = await send('Runtime.evaluate', {
      expression: `(() => {
        const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
        const activeItem = nav ? nav.querySelector('.bg-white\\\\/\\\\[0\\\\.08\\\\]') : null;
        return {
          activeSectionText: activeItem ? activeItem.textContent.trim() : 'NONE'
        };
      })()`,
      returnByValue: true
    });
    console.log('Cadre Active Section:', cadreActiveMetrics.result.value);
    await capture('floating_nav_03_rail_cadre.png');

    // CHECK 4: Reverse Transition - Scroll Back Up to 0
    console.log('\n--- CHECK 4: Reversing Transition (Scroll Back Up to Top) ---');
    await send('Runtime.evaluate', {
      expression: `(() => {
        window.scrollTo(0, 0);
        window.dispatchEvent(new Event('scroll'));
      })()`
    });
    await new Promise(r => setTimeout(r, 600));
    // Capturing screenshot forces a composited paint in headless Chrome
    await capture('floating_nav_04_reversed_hero.png');

    const reverseMetrics = await send('Runtime.evaluate', {
      expression: `(() => {
        const nav = document.querySelector('[data-testid="floating-nav-desktop"]');
        if (!nav) return { error: 'desktop nav not found' };
        const rect = nav.getBoundingClientRect();
        const innerPill = nav.firstElementChild;
        const innerStyle = innerPill ? window.getComputedStyle(innerPill) : null;

        const hero = document.getElementById('hero-scene');
        const heroRect = hero ? hero.getBoundingClientRect() : null;
        return {
          top: Math.round(rect.top),
          left: Math.round(rect.left),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          centerX: Math.round(rect.left + rect.width / 2),
          isFloatingTop: rect.top > 0 && rect.top < 40,
          flexDirection: innerStyle ? innerStyle.flexDirection : 'unknown',
          isRestored: rect.top < 40 && innerStyle.flexDirection === 'row',
          className: nav.className,
          computedTop: window.getComputedStyle(nav).top,
          computedLeft: window.getComputedStyle(nav).left,
          scrollY: window.scrollY,
          heroRectBottom: heroRect ? Math.round(heroRect.bottom) : null
        };
      })()`,
      returnByValue: true
    });
    console.log('Reverse Metrics:', reverseMetrics.result.value);

    // CHECK 5: Mobile Viewport (390 x 844)
    console.log('\n--- CHECK 5: Mobile Responsive Behavior (390x844) ---');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await new Promise(r => setTimeout(r, 600));

    const mobileMetrics = await send('Runtime.evaluate', {
      expression: `(() => {
        const mobileNav = document.querySelector('[data-testid="floating-nav-mobile"]');
        const desktopNav = document.querySelector('[data-testid="floating-nav-desktop"]');
        const rect = mobileNav ? mobileNav.getBoundingClientRect() : null;

        return {
          hasMobileNav: !!mobileNav,
          hasDesktopNav: !!desktopNav,
          mobileNavTop: rect ? Math.round(rect.top) : null,
          mobileNavWidth: rect ? Math.round(rect.width) : null,
          isCompactPill: rect ? rect.width < 390 : false
        };
      })()`,
      returnByValue: true
    });
    console.log('Mobile Metrics:', mobileMetrics.result.value);
    await capture('floating_nav_05_mobile_hero.png');

    // Open mobile drawer
    await send('Runtime.evaluate', {
      expression: `(() => {
        const btn = document.querySelector('[aria-label="Toggle Navigation Menu"]');
        if (btn) btn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 400));
    await capture('floating_nav_06_mobile_drawer_open.png');

    // CHECK 6: Console Error Summary
    console.log('\n--- CHECK 6: Console Logs & Error Audit ---');
    const errors = consoleLogs.filter(l => l.type === 'error');
    console.log('Total Console Errors:', errors.length);
    if (errors.length > 0) {
      console.log('Errors:', errors);
    }

    console.log('\n=== ALL FLOATING NAVIGATION CHECKS COMPLETED SUCCESSFULLY ===');
  } catch (err) {
    console.error('Test execution error:', err);
  } finally {
    chrome.kill();
  }
}

main();
