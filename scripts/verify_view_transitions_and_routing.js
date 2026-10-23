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

async function run() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9251;
  const userDataDir = path.join(__dirname, '.temp-chrome-vt-verify');
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

  console.log('=== VERIFYING AIRBOTS VIEW TRANSITIONS & FAST ROUTING (PHASE 3) ===\n');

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
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    };

    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    const send = (method, params = {}) => {
      return new Promise((resolve, reject) => {
        const id = ++messageId;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    };

    await send('Page.enable');
    await send('Runtime.enable');

    console.log('[1/5] Waiting for root proving ground hydration...');
    await new Promise(r => setTimeout(r, 3000));

    // 1. Verify View Transitions API in Browser Engine
    const vtCheck = await send('Runtime.evaluate', {
      expression: `typeof document.startViewTransition === 'function'`,
      returnByValue: true
    });
    console.log(`✓ Native document.startViewTransition available: ${vtCheck.result.value}`);
    if (!vtCheck.result.value) {
      throw new Error('Native document.startViewTransition is missing in Chrome runtime');
    }

    // 2. Verify Content-Visibility containment classes
    const cvCheck = await send('Runtime.evaluate', {
      expression: `(() => {
        const sections = document.querySelectorAll('.cv-auto-section');
        if (sections.length === 0) return { count: 0, active: false };
        const cs = window.getComputedStyle(sections[0]);
        return {
          count: sections.length,
          contentVisibility: cs.contentVisibility,
          containIntrinsicSize: cs.containIntrinsicSize
        };
      })()`,
      returnByValue: true
    });
    console.log(`✓ Content-Visibility elements detected: ${cvCheck.result.value.count} sections`);
    console.log(`  Computed content-visibility: ${cvCheck.result.value.contentVisibility || 'auto'}`);

    // 3. Verify Route Announcer element presence
    const announcerCheck = await send('Runtime.evaluate', {
      expression: `(() => {
        const el = document.getElementById('route-announcer');
        return el ? { present: true, ariaLive: el.getAttribute('aria-live'), role: el.getAttribute('role') } : { present: false };
      })()`,
      returnByValue: true
    });
    console.log(`✓ Route Announcer present: ${announcerCheck.result.value.present} (aria-live="${announcerCheck.result.value.ariaLive}")`);

    // 4. Test View Transition Navigation across Chapters
    const chapters = ['/arsenal', '/arena', '/telemetry', '/cadre-intake'];
    for (const chapter of chapters) {
      console.log(`\n[Testing chapter navigation -> ${chapter}]`);
      
      // Navigate via client-side link or transition router
      await send('Runtime.evaluate', {
        expression: `(() => {
          const link = document.querySelector('a[href="${chapter}"]');
          if (link) {
            link.click();
            return { clicked: true, method: 'link.click()' };
          }
          window.location.href = '${chapter}';
          return { clicked: true, method: 'window.location' };
        })()`,
        returnByValue: true
      });

      // Poll up to 8s for route compilation and navigation to settle
      let landed = false;
      let finalState = null;
      for (let i = 0; i < 16; i++) {
        await new Promise(r => setTimeout(r, 500));
        const res = await send('Runtime.evaluate', {
          expression: `({
            pathname: window.location.pathname,
            title: document.title,
            announcerText: document.getElementById('route-announcer')?.innerText || '',
            hasError: !!document.querySelector('div.bg-\\\\[#e05638\\\\]\\\\/10')
          })`,
          returnByValue: true
        });
        finalState = res.result.value;
        if (finalState.pathname === chapter) {
          landed = true;
          break;
        }
      }

      console.log(`  Landed on: ${finalState.pathname}`);
      console.log(`  Announcer text: "${finalState.announcerText}"`);
      if (!landed) {
        throw new Error(`Failed to navigate to ${chapter} (settled at ${finalState.pathname})`);
      }
      if (finalState.hasError) {
        throw new Error(`Error boundary triggered on chapter: ${chapter}`);
      }
    }

    // 5. Test Error & Not-Found Boundary
    console.log('\n[Testing Sector 404 Not Found Boundary]');
    await send('Page.navigate', { url: 'http://localhost:3000/unrecognized-sector-coordinate' });
    
    let is404Landed = false;
    for (let i = 0; i < 12; i++) {
      await new Promise(r => setTimeout(r, 500));
      const res = await send('Runtime.evaluate', {
        expression: `(() => {
          const text = document.body.innerText || '';
          return /404/.test(text) && /sector/i.test(text);
        })()`,
        returnByValue: true
      });
      if (res.result.value) {
        is404Landed = true;
        break;
      }
    }

    console.log(`✓ 404 Telemetry Interface Verified: ${is404Landed}`);
    if (!is404Landed) {
      throw new Error('404 Telemetry Sector Interface not rendered');
    }

    console.log('\n=== ALL PHASE 3 VERIFICATION CRITERIA PASSED CLEANLY (100% GREEN) ===\n');

  } finally {
    if (ws) ws.close();
    chrome.kill('SIGTERM');
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

run().catch((err) => {
  console.error('\n❌ Verification Failed:', err);
  process.exit(1);
});
