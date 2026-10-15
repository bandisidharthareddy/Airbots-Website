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
  const port = 9245;
  const userDataDir = path.join(__dirname, '.temp-chrome-ambient-purge');

  console.log('=== VERIFYING AMBIENT MOTION & JARGON PURGE ===\n');
  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000',
    'http://localhost:3000'
  ]);

  const consoleErrors = [];

  try {
    const wsUrl = await getWsUrl(port);
    const ws = new globalThis.WebSocket(wsUrl);
    let id = 1;
    const cbs = new Map();

    ws.onmessage = (msg) => {
      const d = JSON.parse(msg.data.toString());
      if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') {
        const errText = d.params.args.map(a => a.value || JSON.stringify(a)).join(' ');
        consoleErrors.push(errText);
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

    console.log('Waiting for DOM content and hydration (3.5s)...');
    await new Promise(r => setTimeout(r, 3500));

    // Evaluate DOM verification checklist
    const checkResult = await call('Runtime.evaluate', {
      expression: `(() => {
        // 1. Check for ArtisticTicker / marquee
        const marqueeEl = document.querySelector('.animate-marquee');
        const tickerContainer = document.querySelector('[data-testid="artistic-ticker"]');
        const hasTicker = !!marqueeEl || !!tickerContainer;

        // 2. Check for animate-pulse and animate-ping elements in DOM
        const pulseElements = Array.from(document.querySelectorAll('.animate-pulse')).map(el => ({
          tagName: el.tagName,
          className: el.className,
          text: el.innerText?.slice(0, 30)
        }));
        const pingElements = Array.from(document.querySelectorAll('.animate-ping')).map(el => ({
          tagName: el.tagName,
          className: el.className,
          text: el.innerText?.slice(0, 30)
        }));

        // 3. Check for 'HOVER TO TILT' meta-instruction
        const bodyText = document.body.innerText || '';
        const hasHoverToTilt = bodyText.includes('HOVER TO TILT');

        // 4. Check for consumer emojis (🏆, 🔬, ⚙️, 💻)
        const targetEmojis = ['🏆', '🔬', '⚙️', '💻'];
        const foundEmojis = targetEmojis.filter(emoji => bodyText.includes(emoji) || document.documentElement.innerHTML.includes(emoji));

        // 5. Check decorative slashes in key sections
        const hasDoubleSlashInHeader = document.querySelector('header')?.innerText.includes('//') || false;
        const hasDoubleSlashInPillars = document.querySelector('#cadre')?.innerText.includes('//') || false;

        return {
          hasTicker,
          pulseCount: pulseElements.length,
          pulseDetails: pulseElements,
          pingCount: pingElements.length,
          pingDetails: pingElements,
          hasHoverToTilt,
          foundEmojis,
          hasDoubleSlashInHeader,
          hasDoubleSlashInPillars,
          pageTitle: document.title
        };
      })()`,
      returnByValue: true
    });

    const result = checkResult.result.value;
    console.log('--- AUDIT RESULTS ---');
    console.log('Page Title:', result.pageTitle);
    console.log('1. ArtisticTicker present in DOM:', result.hasTicker ? 'FAIL (Present)' : 'PASS (Not Present)');
    console.log('2. animate-pulse elements count:', result.pulseCount, result.pulseCount === 0 ? 'PASS' : 'FAIL');
    if (result.pulseCount > 0) {
      console.log('   Pulse details:', result.pulseDetails);
    }
    console.log('3. animate-ping elements count:', result.pingCount, result.pingCount === 0 ? 'PASS' : 'FAIL');
    if (result.pingCount > 0) {
      console.log('   Ping details:', result.pingDetails);
    }
    console.log('4. "HOVER TO TILT" present in DOM:', result.hasHoverToTilt ? 'FAIL (Present)' : 'PASS (Not Present)');
    console.log('5. Consumer Emojis found (🏆, 🔬, ⚙️, 💻):', result.foundEmojis.length === 0 ? 'PASS (None)' : 'FAIL: ' + result.foundEmojis.join(', '));
    console.log('6. Decorative "//" in Header:', result.hasDoubleSlashInHeader ? 'FAIL (Present)' : 'PASS (None)');
    console.log('7. Decorative "//" in Cadre/Team:', result.hasDoubleSlashInPillars ? 'FAIL (Present)' : 'PASS (None)');
    console.log('8. Console Errors count:', consoleErrors.length, consoleErrors.length === 0 ? 'PASS' : 'FAIL');
    if (consoleErrors.length > 0) {
      console.log('   Console Errors:', consoleErrors);
    }

    const allPassed = !result.hasTicker &&
      result.pulseCount === 0 &&
      result.pingCount === 0 &&
      !result.hasHoverToTilt &&
      result.foundEmojis.length === 0 &&
      consoleErrors.length === 0;

    console.log('\n========================================');
    console.log('OVERALL VERDICT:', allPassed ? 'ALL VERIFICATIONS PASSED' : 'VERIFICATION FAILED');
    console.log('========================================\n');

    ws.close();
    if (!allPassed) {
      process.exitCode = 1;
    }
  } finally {
    chrome.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

main().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});
