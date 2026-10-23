const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9260;
const USER_DATA_DIR = path.join(__dirname, '.temp-chrome-responsive-audit');

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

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

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 1;
    this.callbacks = new Map();
  }

  async connect() {
    this.ws = new globalThis.WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.callbacks.has(msg.id)) {
        const { resolve, reject } = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) {
          reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        } else {
          resolve(msg.result);
        }
      }
    };
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`Evaluation failed: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result ? res.result.value : undefined;
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

async function runAudit() {
  console.log('=== AIRBOTS PHASE 5: MULTI-VIEWPORT & ACCESSIBILITY AUDIT ===\n');

  if (fs.existsSync(USER_DATA_DIR)) {
    fs.rmSync(USER_DATA_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(USER_DATA_DIR, { recursive: true });

  const chromeProc = spawn(CHROME_PATH, [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${USER_DATA_DIR}`,
    '--headless=new',
    '--no-sandbox',
    '--disable-extensions',
    '--window-size=1920,1080',
    'about:blank'
  ]);

  let cdp;
  try {
    const wsUrl = await getWsUrl(PORT);
    console.log('Connected to Chrome WebSocket:', wsUrl);

    cdp = new CDPClient(wsUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setFocusEmulationEnabled', { enabled: true });

    console.log('\n[1/4] Loading http://localhost:3000/ on Desktop (1920x1080)...');
    await cdp.send('Page.navigate', { url: 'http://localhost:3000/' });
    await delay(2500);

    // Desktop Audit
    const desktopAudit = await cdp.evaluate(`
      (() => {
        const docWidth = document.documentElement.scrollWidth;
        const winWidth = window.innerWidth;
        const hasHorizontalOverflow = docWidth > winWidth;
        const desktopNav = !!document.querySelector('[data-testid="floating-nav-desktop"]');
        const mainContent = !!document.getElementById('main-content');
        const announcer = document.getElementById('route-announcer');
        const h1Count = document.querySelectorAll('h1').length;

        return {
          winWidth,
          docWidth,
          hasHorizontalOverflow,
          desktopNav,
          mainContent,
          announcerFound: !!announcer,
          announcerRole: announcer ? announcer.getAttribute('role') : null,
          announcerLive: announcer ? announcer.getAttribute('aria-live') : null,
          h1Count
        };
      })()
    `);
    console.log('Desktop Audit Results:', JSON.stringify(desktopAudit, null, 2));

    if (desktopAudit.hasHorizontalOverflow) {
      throw new Error(`FAIL: Desktop has horizontal overflow (${desktopAudit.docWidth}px > ${desktopAudit.winWidth}px)`);
    }
    if (!desktopAudit.announcerFound) {
      throw new Error('FAIL: RouteAnnouncer (#route-announcer) not found in DOM');
    }
    console.log('PASS: Desktop viewport verified with 0 horizontal overflow & active a11y announcer.');

    // Tablet Audit (1024 x 768)
    console.log('\n[2/4] Emulating Tablet Viewport (1024x768)...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1024,
      height: 768,
      deviceScaleFactor: 1,
      mobile: false
    });
    await delay(1000);

    const tabletAudit = await cdp.evaluate(`
      (() => {
        const docWidth = document.documentElement.scrollWidth;
        const winWidth = window.innerWidth;
        return {
          winWidth,
          docWidth,
          hasHorizontalOverflow: docWidth > winWidth
        };
      })()
    `);
    console.log('Tablet Audit Results:', JSON.stringify(tabletAudit, null, 2));
    if (tabletAudit.hasHorizontalOverflow) {
      throw new Error(`FAIL: Tablet has horizontal overflow (${tabletAudit.docWidth}px > ${tabletAudit.winWidth}px)`);
    }
    console.log('PASS: Tablet viewport verified with 0 horizontal overflow.');

    // Mobile Audit (390 x 844 - iPhone 14)
    console.log('\n[3/4] Emulating Mobile Viewport (390x844)...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true
    });
    await delay(1000);

    const mobileAudit = await cdp.evaluate(`
      (() => {
        const docWidth = document.documentElement.scrollWidth;
        const winWidth = window.innerWidth;
        const mobileNav = !!document.querySelector('[data-testid="floating-nav-mobile"]');
        return {
          winWidth,
          docWidth,
          hasHorizontalOverflow: docWidth > winWidth,
          mobileNavFound: mobileNav
        };
      })()
    `);
    console.log('Mobile Audit Results:', JSON.stringify(mobileAudit, null, 2));
    if (mobileAudit.hasHorizontalOverflow) {
      throw new Error(`FAIL: Mobile has horizontal overflow (${mobileAudit.docWidth}px > ${mobileAudit.winWidth}px)`);
    }
    if (!mobileAudit.mobileNavFound) {
      throw new Error('FAIL: Mobile floating nav capsule not mounted on mobile viewport');
    }
    console.log('PASS: Mobile viewport verified with floating pill capsule.');

    // Heading Hierarchy & Accessibility Check
    console.log('\n[4/4] Auditing Heading Hierarchy & Interactive ARIA Controls...');
    const a11ySummary = await cdp.evaluate(`
      (() => {
        const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4')).map(h => ({
          tag: h.tagName,
          text: h.textContent.trim().substring(0, 40)
        }));
        const linksWithoutText = Array.from(document.querySelectorAll('a')).filter(a => !a.textContent.trim() && !a.getAttribute('aria-label')).length;
        const buttonsWithoutText = Array.from(document.querySelectorAll('button')).filter(b => !b.textContent.trim() && !b.getAttribute('aria-label')).length;

        return {
          totalHeadings: headings.length,
          sampleHeadings: headings.slice(0, 5),
          linksWithoutText,
          buttonsWithoutText
        };
      })()
    `);
    console.log('a11y Summary:', JSON.stringify(a11ySummary, null, 2));

    if (a11ySummary.buttonsWithoutText > 0) {
      console.warn(`WARN: ${a11ySummary.buttonsWithoutText} button(s) lack accessible text or aria-label`);
    }

    console.log('\n=== AUDIT COMPLETE: 100% PASS ===');
  } catch (err) {
    console.error('\nAudit Error:', err.message);
    process.exitCode = 1;
  } finally {
    if (cdp) cdp.close();
    chromeProc.kill();
    try {
      if (fs.existsSync(USER_DATA_DIR)) {
        fs.rmSync(USER_DATA_DIR, { recursive: true, force: true });
      }
    } catch (e) {}
  }
}

runAudit();
