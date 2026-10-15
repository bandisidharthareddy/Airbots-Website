const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

async function getWsUrl(port) {
  for (let i = 0; i < 30; i++) {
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
  throw new Error('CDP target not found');
}

async function main() {
  console.log('================================================================');
  console.log('   VERIFY TYPOGRAPHY & DESIGN SYSTEM FOUNDATION (SUBAGENT B)');
  console.log('================================================================\n');

  // 1. Verify HTTP 200 on dev server
  console.log('1. Checking HTTP 200 on http://localhost:3000...');
  const res = await fetch('http://localhost:3000');
  console.log(`   Response status: ${res.status} ${res.statusText}`);
  if (res.status !== 200) {
    throw new Error(`Expected HTTP 200, got ${res.status}`);
  }

  // 2. Launch headless Chrome to verify in-browser typography, tokens & components
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9255;
  const userDataDir = path.join(__dirname, '.temp-chrome-typography');

  if (!fs.existsSync(userDataDir)) {
    fs.mkdirSync(userDataDir, { recursive: true });
  }

  console.log('\n2. Launching headless Chrome via Chrome DevTools Protocol...');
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

    // Evaluate in-browser tests
    const evalResult = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const rootStyle = window.getComputedStyle(document.documentElement);
          const htmlClass = document.documentElement.className;

          // 1. Check Space Grotesk variable presence
          // Next.js injects font variable class names onto <html>
          const hasSpaceGroteskVar = htmlClass.includes('--font-space-grotesk') || 
                                     Boolean(rootStyle.getPropertyValue('--font-space-grotesk'));

          // 2. Check :root CSS variables
          const rootTokens = {
            paperIvory: rootStyle.getPropertyValue('--paper-ivory').trim(),
            paperCard: rootStyle.getPropertyValue('--paper-card').trim(),
            paperBorder: rootStyle.getPropertyValue('--paper-border').trim(),
            inkBlack: rootStyle.getPropertyValue('--ink-black').trim(),
            inkSlate: rootStyle.getPropertyValue('--ink-slate').trim(),
            bgCharcoal: rootStyle.getPropertyValue('--bg-charcoal').trim(),
            surfacePlate: rootStyle.getPropertyValue('--surface-plate').trim(),
            steelHairline: rootStyle.getPropertyValue('--steel-hairline').trim(),
            steelBorder: rootStyle.getPropertyValue('--steel-border').trim(),
            accentSafety: rootStyle.getPropertyValue('--accent-safety').trim(),
            accentKineticOrange: rootStyle.getPropertyValue('--accent-kinetic-orange').trim(),
            accentSignalGreen: rootStyle.getPropertyValue('--accent-signal-green').trim(),
          };

          // 3. Test Tactile Button Classes & Surface Helpers by creating ephemeral test nodes
          const container = document.createElement('div');
          container.style.position = 'fixed';
          container.style.bottom = '-9999px';
          container.style.left = '-9999px';
          document.body.appendChild(container);

          // Actuator
          const btnActuator = document.createElement('button');
          btnActuator.className = 'btn-actuator';
          btnActuator.textContent = 'ACTUATOR TEST';
          container.appendChild(btnActuator);
          const actStyle = window.getComputedStyle(btnActuator);

          // Stamp
          const btnStamp = document.createElement('button');
          btnStamp.className = 'btn-stamp';
          btnStamp.textContent = 'STAMP TEST';
          container.appendChild(btnStamp);
          const stampStyle = window.getComputedStyle(btnStamp);

          // Toggle
          const btnToggle = document.createElement('button');
          btnToggle.className = 'btn-toggle';
          btnToggle.textContent = 'TOGGLE TEST';
          container.appendChild(btnToggle);
          const toggleStyle = window.getComputedStyle(btnToggle);
          const togglePip = window.getComputedStyle(btnToggle, '::before');

          // Folio
          const btnFolio = document.createElement('a');
          btnFolio.className = 'btn-folio';
          btnFolio.textContent = 'FOLIO TEST';
          container.appendChild(btnFolio);
          const folioStyle = window.getComputedStyle(btnFolio);

          // Surface Paper
          const surfacePaper = document.createElement('div');
          surfacePaper.className = 'surface-paper';
          surfacePaper.textContent = 'PAPER TEST';
          container.appendChild(surfacePaper);
          const paperStyle = window.getComputedStyle(surfacePaper);

          // Surface Paper Card
          const surfaceCard = document.createElement('div');
          surfaceCard.className = 'surface-paper-card';
          surfaceCard.textContent = 'CARD TEST';
          container.appendChild(surfaceCard);
          const cardStyle = window.getComputedStyle(surfaceCard);

          // Text Ink Slate
          const textSlate = document.createElement('span');
          textSlate.className = 'text-ink-slate';
          textSlate.textContent = 'SLATE TEST';
          container.appendChild(textSlate);
          const slateStyle = window.getComputedStyle(textSlate);

          const result = {
            htmlClass,
            hasSpaceGroteskVar,
            rootTokens,
            actuator: {
              backgroundColor: actStyle.backgroundColor,
              borderColor: actStyle.borderColor,
              boxShadow: actStyle.boxShadow,
              textTransform: actStyle.textTransform,
            },
            stamp: {
              backgroundColor: stampStyle.backgroundColor,
              color: stampStyle.color,
              textTransform: stampStyle.textTransform,
              letterSpacing: stampStyle.letterSpacing,
            },
            toggle: {
              backgroundColor: toggleStyle.backgroundColor,
              display: toggleStyle.display,
              pipBackground: togglePip.backgroundColor,
            },
            folio: {
              display: folioStyle.display,
              textTransform: folioStyle.textTransform,
            },
            surfacePaper: {
              backgroundColor: paperStyle.backgroundColor,
              color: paperStyle.color,
            },
            surfaceCard: {
              backgroundColor: cardStyle.backgroundColor,
              borderColor: cardStyle.borderColor,
            },
            textSlate: {
              color: slateStyle.color,
            }
          };

          document.body.removeChild(container);
          return result;
        })()
      `,
      returnByValue: true
    });

    const val = evalResult.result?.result?.value || evalResult.result?.value;
    console.log('\n--- BROWSER EVALUATION RESULTS ---');
    console.log('HTML classes:', val?.htmlClass);
    console.log('Root tokens:', val?.rootTokens);
    console.log('Btn Actuator styles:', val?.actuator);
    console.log('Btn Stamp styles:', val?.stamp);
    console.log('Btn Toggle styles:', val?.toggle);
    console.log('Btn Folio styles:', val?.folio);
    console.log('Surface Paper styles:', val?.surfacePaper);
    console.log('Surface Paper Card styles:', val?.surfaceCard);
    console.log('Text Ink Slate styles:', val?.textSlate);

    // Assertions
    console.log('\n--- VERIFICATION ASSERTIONS ---');
    
    // 1. Space Grotesk font variable loaded
    const fontVarPass = val?.htmlClass.includes('font-space-grotesk') || val?.hasSpaceGroteskVar;
    console.log(`[${fontVarPass ? 'PASS' : 'FAIL'}] Space Grotesk font variable on <html>: ${fontVarPass}`);

    // 2. Root variables check
    const paperIvoryPass = val?.rootTokens?.paperIvory === '#f4f3ef';
    const paperCardPass = val?.rootTokens?.paperCard === '#ebe8e1';
    const paperBorderPass = val?.rootTokens?.paperBorder === '#dfdad0';
    const inkBlackPass = val?.rootTokens?.inkBlack === '#111315';
    const inkSlatePass = val?.rootTokens?.inkSlate === '#5a5852';
    console.log(`[${paperIvoryPass ? 'PASS' : 'FAIL'}] --paper-ivory (#f4f3ef): ${val?.rootTokens?.paperIvory}`);
    console.log(`[${paperCardPass ? 'PASS' : 'FAIL'}] --paper-card (#ebe8e1): ${val?.rootTokens?.paperCard}`);
    console.log(`[${paperBorderPass ? 'PASS' : 'FAIL'}] --paper-border (#dfdad0): ${val?.rootTokens?.paperBorder}`);
    console.log(`[${inkBlackPass ? 'PASS' : 'FAIL'}] --ink-black (#111315): ${val?.rootTokens?.inkBlack}`);
    console.log(`[${inkSlatePass ? 'PASS' : 'FAIL'}] --ink-slate (#5a5852): ${val?.rootTokens?.inkSlate}`);

    // 3. Button classes check
    // Actuator: bg rgb(24, 28, 32)
    const actuatorPass = val?.actuator?.backgroundColor === 'rgb(24, 28, 32)';
    console.log(`[${actuatorPass ? 'PASS' : 'FAIL'}] .btn-actuator background is rgb(24, 28, 32) [#181c20]: ${val?.actuator?.backgroundColor}`);

    // Stamp: bg rgb(17, 19, 21), color rgb(244, 243, 239)
    const stampPass = val?.stamp?.backgroundColor === 'rgb(17, 19, 21)' && 
                      val?.stamp?.color === 'rgb(244, 243, 239)' &&
                      val?.stamp?.textTransform === 'uppercase';
    console.log(`[${stampPass ? 'PASS' : 'FAIL'}] .btn-stamp background & color & uppercase: ${stampPass} (bg: ${val?.stamp?.backgroundColor}, color: ${val?.stamp?.color})`);

    // Toggle: display inline-flex, pip background rgb(16, 185, 129) [#10b981]
    const togglePass = val?.toggle?.display === 'inline-flex' && val?.toggle?.pipBackground === 'rgb(16, 185, 129)';
    console.log(`[${togglePass ? 'PASS' : 'FAIL'}] .btn-toggle inline-flex & LED pip #10b981: ${togglePass} (pip bg: ${val?.toggle?.pipBackground})`);

    // Folio: inline-flex & uppercase
    const folioPass = val?.folio?.display === 'inline-flex' && val?.folio?.textTransform === 'uppercase';
    console.log(`[${folioPass ? 'PASS' : 'FAIL'}] .btn-folio display & text-transform: ${folioPass}`);

    // Surface paper: bg rgb(244, 243, 239), color rgb(17, 19, 21)
    const paperPass = val?.surfacePaper?.backgroundColor === 'rgb(244, 243, 239)' &&
                      val?.surfacePaper?.color === 'rgb(17, 19, 21)';
    console.log(`[${paperPass ? 'PASS' : 'FAIL'}] .surface-paper #f4f3ef / #111315: ${paperPass}`);

    // Surface paper card: bg rgb(235, 232, 225), border rgb(223, 218, 208)
    const cardPass = val?.surfaceCard?.backgroundColor === 'rgb(235, 232, 225)' &&
                     val?.surfaceCard?.borderColor === 'rgb(223, 218, 208)';
    console.log(`[${cardPass ? 'PASS' : 'FAIL'}] .surface-paper-card #ebe8e1 / #dfdad0: ${cardPass}`);

    // Text slate: rgb(90, 88, 82) [#5a5852]
    const slatePass = val?.textSlate?.color === 'rgb(90, 88, 82)';
    console.log(`[${slatePass ? 'PASS' : 'FAIL'}] .text-ink-slate rgb(90, 88, 82): ${slatePass}`);

    // Console errors
    const trueErrors = consoleErrors.filter(e => !e.includes('Download the React DevTools'));
    const noErrorsPass = trueErrors.length === 0;
    console.log(`[${noErrorsPass ? 'PASS' : 'FAIL'}] 0 console errors: ${noErrorsPass} (found: ${trueErrors.length})`);
    if (trueErrors.length > 0) {
      console.log('Console errors:', trueErrors);
    }

    ws.close();
    chrome.kill();

    const allPassed = fontVarPass &&
                      paperIvoryPass &&
                      paperCardPass &&
                      paperBorderPass &&
                      inkBlackPass &&
                      inkSlatePass &&
                      actuatorPass &&
                      stampPass &&
                      togglePass &&
                      folioPass &&
                      paperPass &&
                      cardPass &&
                      slatePass &&
                      noErrorsPass;

    if (allPassed) {
      console.log('\n>>> SUCCESS: ALL TYPOGRAPHY & DESIGN SYSTEM VERIFICATIONS PASSED! <<<\n');
      process.exit(0);
    } else {
      console.error('\n>>> ERROR: ONE OR MORE VERIFICATION ASSERTIONS FAILED! <<<\n');
      process.exit(1);
    }

  } catch (err) {
    chrome.kill();
    console.error('Fatal execution error:', err);
    process.exit(1);
  }
}

main();
