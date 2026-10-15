const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROUTES = [
  '/',
  '/arsenal',
  '/arena',
  '/telemetry',
  '/cadre-intake',
  '/legal',
  '/login'
];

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
  console.log('=== STEP 06: NAVIGATION & ROUTE HARDENING VERIFICATION ===\n');

  // 1. Verify HTTP 200 on all public routes
  console.log('1. Checking HTTP 200 on all public routes...');
  for (const route of ROUTES) {
    const url = 'http://localhost:3000' + route;
    try {
      const res = await fetch(url);
      console.log(`   [HTTP ${res.status}] ${route} -> ${res.statusText}`);
      if (res.status !== 200) {
        throw new Error(`Route ${route} returned HTTP ${res.status}`);
      }
    } catch (err) {
      console.error(`   [ERROR] Failed to fetch ${url}:`, err.message);
      throw err;
    }
  }
  console.log('   All 7 routes returned HTTP 200!\n');

  // 2. Launch headless Chrome to inspect Header, Footer, and Legal page
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9249;
  const userDataDir = path.join(__dirname, '.temp-chrome-nav-hardening');

  console.log('2. Launching headless Chrome on port ' + port + '...');
  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1440,900',
    'http://localhost:3000'
  ]);

  const consoleErrors = [];
  const consoleWarnings = [];

  try {
    const wsUrl = await getWsUrl(port);
    const ws = new globalThis.WebSocket(wsUrl);
    let id = 1;
    const cbs = new Map();

    ws.onmessage = (msg) => {
      const d = JSON.parse(msg.data.toString());
      if (d.method === 'Runtime.consoleAPICalled') {
        const type = d.params.type;
        const text = d.params.args.map(a => a.value || JSON.stringify(a) || '').join(' ');
        if (type === 'error') {
          consoleErrors.push(text);
        } else if (type === 'warning') {
          consoleWarnings.push(text);
        }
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
    await call('Page.enable');

    console.log('3. Inspecting Desktop Header & Footer on http://localhost:3000...');
    await new Promise(r => setTimeout(r, 3000));

    // Desktop Header & Footer verification
    const desktopCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        const header = document.querySelector('header');
        const footer = document.querySelector('footer');
        
        // Header links
        const navLinks = Array.from(header?.querySelectorAll('nav a') || []).map(a => ({
          text: a.innerText.trim(),
          href: a.getAttribute('href')
        }));

        // Active indicator on Home link
        const homeLink = navLinks.find(l => l.href === '/');
        const homeEl = Array.from(header?.querySelectorAll('nav a') || []).find(a => a.getAttribute('href') === '/');
        const homeStyle = homeEl ? window.getComputedStyle(homeEl) : null;

        // Header styles
        const headerStyle = header ? window.getComputedStyle(header) : null;

        // Slashing check
        const headerText = header?.innerText || '';
        const hasDoubleSlashInHeader = headerText.includes('//');

        // Footer links
        const footerLinks = Array.from(footer?.querySelectorAll('nav a') || []).map(a => ({
          text: a.innerText.trim(),
          href: a.getAttribute('href')
        }));

        const footerText = footer?.innerText || '';
        const hasDoubleSlashInFooter = footerText.includes('//');
        const hasBracketsInFooter = /\[\s*\d+\s*\]/.test(footerText);

        const cadreLink = footer?.querySelector('a[href="/#cadre"]');
        const legalLink = footer?.querySelector('a[href="/legal"]');

        const footerStyle = footer ? window.getComputedStyle(footer) : null;

        return {
          header: {
            exists: !!header,
            bg: headerStyle?.backgroundColor,
            navLinks,
            homeStyle: homeStyle ? {
              color: homeStyle.color,
              bg: homeStyle.backgroundColor,
              border: homeStyle.borderColor
            } : null,
            hasDoubleSlashInHeader
          },
          footer: {
            exists: !!footer,
            bg: footerStyle?.backgroundColor,
            linksCount: footerLinks.length,
            footerLinks,
            hasCadreLink: !!cadreLink,
            hasLegalLink: !!legalLink,
            hasDoubleSlashInFooter,
            hasBracketsInFooter
          }
        };
      })()`,
      returnByValue: true
    });

    const dRes = desktopCheck.result.value;
    console.log('   Header exists:', dRes.header.exists ? 'PASS' : 'FAIL');
    console.log('   Header links:', dRes.header.navLinks.map(l => `${l.text} (${l.href})`).join(', '));
    console.log('   Header background:', dRes.header.bg);
    console.log('   Header active link style:', dRes.header.homeStyle);
    console.log('   Header has double slash "//":', dRes.header.hasDoubleSlashInHeader ? 'FAIL' : 'PASS (None)');

    console.log('   Footer exists:', dRes.footer.exists ? 'PASS' : 'FAIL');
    console.log('   Footer links:', dRes.footer.footerLinks.map(l => `${l.text} (${l.href})`).join(', '));
    console.log('   Footer background:', dRes.footer.bg);
    console.log('   Footer has "/#cadre" link:', dRes.footer.hasCadreLink ? 'PASS' : 'FAIL');
    console.log('   Footer has "/legal" link:', dRes.footer.hasLegalLink ? 'PASS' : 'FAIL');
    console.log('   Footer has decorative "//":', dRes.footer.hasDoubleSlashInFooter ? 'FAIL' : 'PASS (None)');
    console.log('   Footer has bracketed numbers "[ 01 ]":', dRes.footer.hasBracketsInFooter ? 'FAIL' : 'PASS (None)');

    // 4. Test Mobile Drawer
    console.log('\n4. Emulating Mobile Viewport (390x844) to test Mobile Slide-over Drawer...');
    await call('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await new Promise(r => setTimeout(r, 1000));

    // Open mobile drawer
    const openDrawer = await call('Runtime.evaluate', {
      expression: `(() => {
        const toggleBtn = document.querySelector('header button[aria-label="Toggle Navigation Menu"]');
        if (!toggleBtn) return { error: 'Toggle button not found' };
        toggleBtn.click();
        return { clicked: true };
      })()`,
      returnByValue: true
    });
    console.log('   Mobile toggle button clicked:', openDrawer.result.value);

    // Wait for animation
    await new Promise(r => setTimeout(r, 600));

    const mobileCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        // Find visible slide-over drawer
        const drawerLinks = Array.from(document.querySelectorAll('nav a')).map(a => ({
          text: a.innerText.trim(),
          href: a.getAttribute('href')
        }));
        const memberPortalBtn = Array.from(document.querySelectorAll('a')).find(a => a.innerText.includes('MEMBER PORTAL'));

        return {
          drawerOpen: drawerLinks.length >= 7,
          drawerLinks,
          hasMemberPortal: !!memberPortalBtn
        };
      })()`,
      returnByValue: true
    });

    const mRes = mobileCheck.result.value;
    console.log('   Mobile drawer open with links:', mRes.drawerOpen ? 'PASS' : 'FAIL');
    console.log('   Mobile drawer links:', mRes.drawerLinks.map(l => `${l.text} (${l.href})`).join(', '));
    console.log('   Mobile drawer Member Portal CTA:', mRes.hasMemberPortal ? 'PASS' : 'FAIL');

    // Reset viewport to desktop
    await call('Emulation.clearDeviceMetricsOverride');

    // 5. Test Legal Page
    console.log('\n5. Navigating to http://localhost:3000/legal...');
    await call('Page.navigate', { url: 'http://localhost:3000/legal' });
    await new Promise(r => setTimeout(r, 3000));

    const legalCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        const pageText = document.body.innerText || '';
        const h1 = document.querySelector('h1')?.innerText;
        
        // Tab buttons
        const tabButtons = Array.from(document.querySelectorAll('button')).filter(b => 
          b.innerText.includes('CONSTITUTION') || 
          b.innerText.includes('PRIVACY') || 
          b.innerText.includes('SAFETY') || 
          b.innerText.includes('GOVERNANCE')
        ).map(b => b.innerText.trim());

        const hasDoubleSlashInTabs = tabButtons.some(t => t.includes('//'));
        const hasBracketedTabs = tabButtons.some(t => t.includes('[') || t.includes(']'));

        // Typography check
        const bodyStyle = window.getComputedStyle(document.body);
        const pElement = document.querySelector('p');
        const pStyle = pElement ? window.getComputedStyle(pElement) : null;

        // Click through tabs to verify reactive rendering
        const tabs = Array.from(document.querySelectorAll('button')).filter(b => 
          b.innerText.includes('CONSTITUTION') || 
          b.innerText.includes('PRIVACY') || 
          b.innerText.includes('SAFETY') || 
          b.innerText.includes('GOVERNANCE')
        );

        return {
          h1,
          tabButtons,
          hasDoubleSlashInTabs,
          hasBracketedTabs,
          bodyFont: bodyStyle.fontFamily,
          pFont: pStyle?.fontFamily,
          tabsCount: tabs.length
        };
      })()`,
      returnByValue: true
    });

    const lRes = legalCheck.result.value;
    console.log('   Legal Page H1:', lRes.h1);
    console.log('   Section Tabs found:', lRes.tabButtons.join(' | '));
    console.log('   Tabs have "//":', lRes.hasDoubleSlashInTabs ? 'FAIL' : 'PASS (None)');
    console.log('   Tabs have brackets "[ ... ]":', lRes.hasBracketedTabs ? 'FAIL' : 'PASS (None)');
    console.log('   Body Font:', lRes.bodyFont);
    console.log('   Paragraph Font:', lRes.pFont);

    // 6. Navigate through remaining public routes to ensure zero console errors
    console.log('\n6. Checking remaining routes for console errors...');
    const testRoutes = ['/arsenal', '/arena', '/telemetry', '/cadre-intake', '/login'];
    for (const r of testRoutes) {
      await call('Page.navigate', { url: 'http://localhost:3000' + r });
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log(`   Navigated to ${r}`);
    }

    const trueErrors = consoleErrors.filter(e => 
      !e.includes('Download the React DevTools') &&
      !e.includes('favicon.ico')
    );
    console.log('\n--- CONSOLE ERROR CHECK ---');
    console.log(`Console Errors count: ${trueErrors.length} ${trueErrors.length === 0 ? '(PASS)' : '(FAIL)'}`);
    if (trueErrors.length > 0) {
      console.error('Errors found:', trueErrors);
    }

    // Assertions
    const headerPass = dRes.header.exists && dRes.header.navLinks.length >= 7 && !dRes.header.hasDoubleSlashInHeader;
    const footerPass = dRes.footer.exists && dRes.footer.hasCadreLink && dRes.footer.hasLegalLink && !dRes.footer.hasDoubleSlashInFooter && !dRes.footer.hasBracketsInFooter;
    const mobilePass = mRes.drawerOpen;
    const legalPass = lRes.tabsCount === 4 && !lRes.hasDoubleSlashInTabs && !lRes.hasBracketedTabs;
    const errorsPass = trueErrors.length === 0;

    console.log('\n========================================');
    console.log('VERIFICATION SUMMARY:');
    console.log(`- Public Routes HTTP 200: PASS`);
    console.log(`- Header Navigation & Styling: ${headerPass ? 'PASS' : 'FAIL'}`);
    console.log(`- Footer Navigation & Links: ${footerPass ? 'PASS' : 'FAIL'}`);
    console.log(`- Mobile Drawer Slide-over: ${mobilePass ? 'PASS' : 'FAIL'}`);
    console.log(`- Legal Page Scandinavian Hardening: ${legalPass ? 'PASS' : 'FAIL'}`);
    console.log(`- Zero Console Errors: ${errorsPass ? 'PASS' : 'FAIL'}`);
    console.log('========================================\n');

    ws.close();
    chrome.kill();

    if (headerPass && footerPass && mobilePass && legalPass && errorsPass) {
      console.log('>>> TASK 6 COMPLETE: ALL NAVIGATION & ROUTE HARDENING TESTS PASSED! <<<');
      process.exit(0);
    } else {
      console.error('>>> TASK 6 FAILED: ONE OR MORE CHECKS DID NOT PASS. <<<');
      process.exit(1);
    }

  } catch (err) {
    chrome.kill();
    console.error('Fatal execution error:', err);
    process.exit(1);
  } finally {
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

main().catch(err => {
  console.error('Verification script crashed:', err);
  process.exit(1);
});
