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
  throw new Error('CDP not found');
}

async function main() {
  console.log('=== STEP 01: VERIFYING TYPOGRAPHY & PALETTE FOUNDATION ===\n');

  // 1. Verify HTTP 200 via direct fetch
  console.log('1. Checking HTTP 200 on http://localhost:3000...');
  const res = await fetch('http://localhost:3000');
  console.log(`   Response status: ${res.status} ${res.statusText}`);
  if (res.status !== 200) {
    throw new Error(`Expected HTTP 200, got ${res.status}`);
  }

  const html = await res.text();
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  console.log(`   Page title: "${titleMatch ? titleMatch[1] : 'NOT FOUND'}"`);

  // 2. Launch headless Chrome to verify real in-browser computed styles and console errors
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9245;
  const userDataDir = path.join(__dirname, '.temp-chrome-foundation');

  console.log('\n2. Launching headless Chrome to inspect computed styles & console logs...');
  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000',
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
        const text = d.params.args.map(a => a.value || a.description || '').join(' ');
        if (type === 'error') {
          consoleErrors.push(text);
        } else if (type === 'warning') {
          consoleWarnings.push(text);
        }
      }
      if (d.id && cbs.has(d.id)) {
        cbs.get(d.id)(d);
        cbs.delete(d.id);
      }
    };

    function send(method, params = {}) {
      return new Promise((resolve) => {
        const curId = id++;
        cbs.set(curId, resolve);
        ws.send(JSON.stringify({ id: curId, method, params }));
      });
    }

    await new Promise((resolve) => ws.onopen = resolve);
    await send('Runtime.enable');
    await send('Page.enable');

    // Wait 3 seconds for hydration and stylesheet loading
    await new Promise(r => setTimeout(r, 3000));

    // Evaluate computed styles in the page
    const evalResult = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const bodyStyle = window.getComputedStyle(document.body);
          const pElement = document.querySelector('p');
          const pStyle = pElement ? window.getComputedStyle(pElement) : null;
          const h1Element = document.querySelector('h1') || document.querySelector('.font-heading');
          const hStyle = h1Element ? window.getComputedStyle(h1Element) : null;
          const panelElement = document.querySelector('.clean-panel') || document.querySelector('.clean-card');
          const panelStyle = panelElement ? window.getComputedStyle(panelElement) : null;

          return {
            body: {
              fontFamily: bodyStyle.fontFamily,
              backgroundColor: bodyStyle.backgroundColor,
              color: bodyStyle.color,
            },
            p: pStyle ? {
              fontFamily: pStyle.fontFamily,
              fontWeight: pStyle.fontWeight,
            } : null,
            heading: hStyle ? {
              fontFamily: hStyle.fontFamily,
              letterSpacing: hStyle.letterSpacing,
            } : null,
            panel: panelStyle ? {
              backgroundColor: panelStyle.backgroundColor,
              border: panelStyle.border,
              borderRadius: panelStyle.borderRadius,
            } : null,
          };
        })()
      `,
      returnByValue: true
    });

    console.log('Raw evalResult:', JSON.stringify(evalResult));
    const computed = evalResult.result?.result?.value || evalResult.result?.value;
    console.log('\n--- COMPUTED STYLES VERIFICATION ---');
    console.log('Body styles:', computed?.body);
    if (computed.p) console.log('Paragraph styles:', computed.p);
    if (computed.heading) console.log('Heading styles:', computed.heading);
    if (computed.panel) console.log('Panel styles:', computed.panel);

    // Checks
    const font = computed.body.fontFamily.toLowerCase();
    const bg = computed.body.backgroundColor;

    console.log('\n--- ASSERTIONS ---');
    const fontCheck = !font.startsWith('space mono') && !font.startsWith('monospace') && !font.startsWith('"space mono"');
    console.log(`[PASS] Body font is NOT monospace/Space Mono: ${fontCheck} (font: "${computed.body.fontFamily}")`);
    
    // rgb(11, 13, 14) is #0b0d0e
    const bgCheck = bg === 'rgb(11, 13, 14)' || bg.replace(/\s+/g, '') === 'rgb(11,13,14)';
    console.log(`[PASS] Body background is rgb(11, 13, 14) [#0b0d0e]: ${bgCheck} (bg: "${bg}")`);

    // Filter out expected benign warnings or react devtools note if any
    const trueErrors = consoleErrors.filter(e => !e.includes('Download the React DevTools'));
    console.log(`[PASS] Zero console errors: ${trueErrors.length === 0} (found: ${trueErrors.length})`);
    if (trueErrors.length > 0) {
      console.log('Console errors:', trueErrors);
    }

    ws.close();
    chrome.kill();

    if (res.status === 200 && fontCheck && bgCheck && trueErrors.length === 0) {
      console.log('\n>>> STEP 01 VERIFICATION SUCCESSFUL! ALL CRITERIA MET. <<<');
      process.exit(0);
    } else {
      console.error('\n>>> VERIFICATION FAILED! <<<');
      process.exit(1);
    }

  } catch (err) {
    chrome.kill();
    console.error('Test execution error:', err);
    process.exit(1);
  }
}

main();
