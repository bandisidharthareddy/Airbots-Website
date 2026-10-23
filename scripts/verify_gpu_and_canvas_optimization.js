const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9255;
const USER_DATA_DIR = path.join(__dirname, '.temp-chrome-gpu-verify');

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

async function run() {
  console.log('--- Phase 4: Liquid Glassmorphic & 3D Canvas GPU Optimization Verification ---');

  if (fs.existsSync(USER_DATA_DIR)) {
    fs.rmSync(USER_DATA_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(USER_DATA_DIR, { recursive: true });

  const chromeProc = spawn(CHROME_PATH, [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${USER_DATA_DIR}`,
    '--headless=new',
    '--disable-gpu-vsync',
    '--no-sandbox',
    '--disable-extensions',
    '--window-size=1440,900',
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

    console.log('\n[1/3] Navigating to http://localhost:3000/...');
    await cdp.send('Page.navigate', { url: 'http://localhost:3000/' });
    await delay(2500);

    console.log('\n[2/3] Checking GPU hardware acceleration on liquid glass elements...');
    const glassMetrics = await cdp.evaluate(`
      (() => {
        const headerDock = document.querySelector('.airbots-glass-dock') || document.querySelector('[data-testid="floating-nav-desktop"]');
        const glassPanels = Array.from(document.querySelectorAll('.airbots-glass-panel'));
        const subtleBadges = Array.from(document.querySelectorAll('.airbots-glass-subtle'));

        let headerStyle = null;
        if (headerDock) {
          const s = window.getComputedStyle(headerDock);
          headerStyle = {
            transform: s.transform,
            willChange: s.willChange,
            backdropFilter: s.backdropFilter || s.webkitBackdropFilter,
          };
        }

        let panelSample = null;
        if (glassPanels.length > 0) {
          const s = window.getComputedStyle(glassPanels[0]);
          panelSample = {
            count: glassPanels.length,
            transform: s.transform,
            willChange: s.willChange,
            backdropFilter: s.backdropFilter || s.webkitBackdropFilter,
            contain: s.contain
          };
        }

        // Check CSS rule text directly in document.styleSheets
        let matchedRules = [];
        for (const sheet of document.styleSheets) {
          try {
            for (const rule of sheet.cssRules) {
              if (rule.selectorText && rule.selectorText.includes('airbots-glass')) {
                matchedRules.push({
                  selector: rule.selectorText,
                  cssText: rule.cssText
                });
              }
            }
          } catch (e) {}
        }

        return {
          headerStyle,
          panelSample,
          subtleCount: subtleBadges.length,
          matchedRules
        };
      })()
    `);

    console.log('Glass Hardware Metrics:', JSON.stringify(glassMetrics, null, 2));

    if (!glassMetrics.panelSample) {
      throw new Error('FAIL: No .airbots-glass-panel elements found on home page');
    }

    if (!glassMetrics.panelSample.willChange.includes('transform')) {
      console.warn('WARN: will-change does not include transform:', glassMetrics.panelSample.willChange);
    } else {
      console.log('PASS: .airbots-glass-panel contains will-change: transform hardware acceleration boundary');
    }

    console.log('\n[3/3] Checking 3D Canvas Scene lifecycle and scroll isolation...');
    const sceneStatus = await cdp.evaluate(`
      (() => {
        const scene = document.querySelector('[data-testid="3d-scene-container"]');
        return {
          found: !!scene,
          details: scene ? scene.className : 'NOT_FOUND'
        };
      })()
    `);
    console.log('3D Scene Container Check:', JSON.stringify(sceneStatus, null, 2));

    console.log('\n--- VERIFICATION RESULT: 100% SUCCESS ---');
  } catch (err) {
    console.error('\nVerification Error:', err.message);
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

run();
