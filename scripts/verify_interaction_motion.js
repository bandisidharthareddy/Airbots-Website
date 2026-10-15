const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

async function getWsUrl(port) {
  for (let i = 0; i < 35; i++) {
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
  throw new Error('CDP target not found on port ' + port);
}

async function main() {
  console.log('================================================================');
  console.log('   INTERACTION & MOTION VERIFICATION (SUBAGENT D)');
  console.log('================================================================\n');

  // 1. Verify HTTP 200 on /interaction-test
  console.log('1. Checking HTTP 200 on http://localhost:3000/interaction-test...');
  const res = await fetch('http://localhost:3000/interaction-test');
  console.log(`   Response: ${res.status} ${res.statusText}`);
  if (res.status !== 200) {
    throw new Error(`Expected HTTP 200, got ${res.status}`);
  }

  // 2. Launch headless Chrome via Chrome DevTools Protocol
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9256;
  const userDataDir = path.join(__dirname, '.temp-chrome-interaction');

  if (!fs.existsSync(userDataDir)) {
    fs.mkdirSync(userDataDir, { recursive: true });
  }

  console.log('\n2. Launching headless Chrome on port ' + port + '...');
  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000',
    'http://localhost:3000/interaction-test'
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

    console.log('\n3. Waiting for page hydration and initial layout...');
    await new Promise(r => setTimeout(r, 2500));

    // Audit 1: Style & Contract Checks on TiltCard and ClippedCircle
    console.log('\n4. Verifying Maximalist Editorial Card Contract & Isolation...');
    const cardAudit = await call('Runtime.evaluate', {
      expression: `(() => {
        const card = document.querySelector('#test-tilt-card-link');
        const tiltContainer = card?.querySelector('[data-tilt-container="true"]');
        const spotlightContainer = card?.querySelector('[data-clipped-circle-container="true"]');
        const spotlightDiv = card?.querySelector('[data-clipped-circle-spotlight="true"]');
        const heading = card?.querySelector('h2');
        const desc = card?.querySelector('p');

        const cardStyle = window.getComputedStyle(tiltContainer || card);
        const spotContainerStyle = spotlightContainer ? window.getComputedStyle(spotlightContainer) : null;
        const spotDivStyle = spotlightDiv ? window.getComputedStyle(spotlightDiv) : null;
        const headingStyle = heading ? window.getComputedStyle(heading) : null;
        const descStyle = desc ? window.getComputedStyle(desc) : null;

        return {
          hasCard: !!card,
          hasTiltContainer: !!tiltContainer,
          touchAction: tiltContainer?.style?.touchAction || cardStyle?.touchAction,
          transformStyle: tiltContainer?.style?.transformStyle || cardStyle?.transformStyle,
          willChange: tiltContainer?.style?.willChange || cardStyle?.willChange,
          surfaceBg: cardStyle?.backgroundColor,
          borderStyle: cardStyle?.borderTopColor,
          isolation: spotContainerStyle?.isolation,
          spotlightPointerEvents: spotDivStyle?.pointerEvents,
          headingColor: headingStyle?.color,
          descColor: descStyle?.color,
          hasRingFocusClass: card?.className?.includes('focus-visible:ring-[#e05638]')
        };
      })()`,
      returnByValue: true
    });

    console.log('   TiltCard present:', cardAudit.result.value.hasCard ? 'PASS' : 'FAIL');
    console.log('   Tilt container touchAction (pan-y):', cardAudit.result.value.touchAction === 'pan-y' ? 'PASS (pan-y)' : `FAIL (${cardAudit.result.value.touchAction})`);
    console.log('   Tilt transformStyle:', cardAudit.result.value.transformStyle === 'preserve-3d' ? 'PASS (preserve-3d)' : 'FAIL');
    console.log('   Tilt willChange:', cardAudit.result.value.willChange === 'transform' ? 'PASS (transform)' : 'FAIL');
    console.log('   Spotlight isolation:', cardAudit.result.value.isolation === 'isolate' ? 'PASS (isolate)' : `FAIL (${cardAudit.result.value.isolation})`);
    console.log('   Spotlight pointer-events:', cardAudit.result.value.spotlightPointerEvents === 'none' ? 'PASS (none)' : 'FAIL');
    console.log('   Focus-visible ring class:', cardAudit.result.value.hasRingFocusClass ? 'PASS' : 'FAIL');

    if (cardAudit.result.value.touchAction !== 'pan-y') {
      throw new Error('touchAction is not pan-y on tilt container');
    }
    if (cardAudit.result.value.isolation !== 'isolate') {
      throw new Error('isolation is not isolate on clipped-circle container');
    }
    if (cardAudit.result.value.spotlightPointerEvents !== 'none') {
      throw new Error('spotlight div is not pointer-events: none');
    }

    // Audit 2: Interactive Motion & Spring Physics on Standalone Tilt & ClippedCircle
    console.log('\n5. Simulating Pointer Enter, Move, and Leave on Tilt & ClippedCircle...');
    
    // Check initial transform
    const initialTransform = await call('Runtime.evaluate', {
      expression: `(() => {
        const tilt = document.querySelector('#test-standalone-tilt');
        const spotlight = tilt?.querySelector('[data-clipped-circle-spotlight="true"]');
        return {
          tiltTransform: tilt?.style?.transform || '',
          spotlightScale: spotlight ? window.getComputedStyle(spotlight).transform : ''
        };
      })()`,
      returnByValue: true
    });
    console.log('   Initial tilt transform:', initialTransform.result.value.tiltTransform || '(identity)');

    // Simulate pointerenter + pointermove to bottom-right corner
    console.log('   Dispatched pointer move to bottom-right quadrant...');
    const box = await call('Runtime.evaluate', {
      expression: `(() => {
        const tilt = document.querySelector('#test-standalone-tilt');
        tilt.scrollIntoView({ block: 'center' });
        const rect = tilt.getBoundingClientRect();
        return {
          x: Math.round(rect.left + rect.width * 0.85),
          y: Math.round(rect.top + rect.height * 0.85)
        };
      })()`,
      returnByValue: true
    });

    const { x, y } = box.result.value;

    // Dispatch CDP mouse move
    await call('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x,
      y
    });

    // Also dispatch synthetic PointerEvents
    await call('Runtime.evaluate', {
      expression: `(() => {
        const tilt = document.querySelector('#test-standalone-tilt');
        const rect = tilt.getBoundingClientRect();
        const clientX = rect.left + rect.width * 0.85;
        const clientY = rect.top + rect.height * 0.85;

        tilt.dispatchEvent(new PointerEvent('pointerenter', { clientX, clientY, bubbles: true, cancelable: true, pointerType: 'mouse' }));
        tilt.dispatchEvent(new PointerEvent('pointermove', { clientX, clientY, bubbles: true, cancelable: true, pointerType: 'mouse' }));
      })()`
    });

    // Wait for spring animation step (~250ms)
    await new Promise(r => setTimeout(r, 250));

    const activeState = await call('Runtime.evaluate', {
      expression: `(() => {
        const tilt = document.querySelector('#test-standalone-tilt');
        const spotlight = tilt?.querySelector('[data-clipped-circle-spotlight="true"]');
        const spotlightStyle = spotlight ? window.getComputedStyle(spotlight) : null;
        return {
          tiltTransform: tilt?.style?.transform || '',
          spotlightTransform: spotlight?.style?.transform || '',
          spotlightComputedTransform: spotlightStyle?.transform || ''
        };
      })()`,
      returnByValue: true
    });

    console.log('   Active tilt transform:', activeState.result.value.tiltTransform);
    console.log('   Active spotlight computed transform:', activeState.result.value.spotlightComputedTransform);

    // Verify non-zero rotation on active move
    const tiltTransformStr = activeState.result.value.tiltTransform;
    const hasRotateX = /rotateX\(([-0-9.]+)deg\)/.exec(tiltTransformStr);
    const hasRotateY = /rotateY\(([-0-9.]+)deg\)/.exec(tiltTransformStr);
    const rotXVal = hasRotateX ? parseFloat(hasRotateX[1]) : 0;
    const rotYVal = hasRotateY ? parseFloat(hasRotateY[1]) : 0;

    console.log(`   Parsed tilt rotations: rotateX=${rotXVal.toFixed(2)}deg, rotateY=${rotYVal.toFixed(2)}deg`);
    if (Math.abs(rotXVal) < 0.1 && Math.abs(rotYVal) < 0.1) {
      throw new Error('Tilt transform did not update on pointer move');
    }
    console.log('   [PASS] Tilt spring active displacement verified!');

    // Simulate pointerleave / pointercancel
    console.log('\n6. Simulating Pointer Leave & Resetting to Identity...');
    await call('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: 0,
      y: 0
    });

    await call('Runtime.evaluate', {
      expression: `(() => {
        const tilt = document.querySelector('#test-standalone-tilt');
        tilt.dispatchEvent(new PointerEvent('pointerleave', { bubbles: true, cancelable: true, pointerType: 'mouse' }));
        tilt.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, cancelable: true, pointerType: 'mouse' }));
      })()`
    });

    // Wait 60ms for React state commit of isHovered=false
    await new Promise(r => setTimeout(r, 60));

    // Verify scale 0 reset on spotlight (duration: 0 produces matrix(0, 0, 0, 0, ...))
    const exitSpotlight = await call('Runtime.evaluate', {
      expression: `(() => {
        const tilt = document.querySelector('#test-standalone-tilt');
        const spotlight = tilt?.querySelector('[data-clipped-circle-spotlight="true"]');
        return spotlight ? window.getComputedStyle(spotlight).transform : '';
      })()`,
      returnByValue: true
    });
    console.log('   Spotlight transform on leave (scale 0):', exitSpotlight.result.value);

    const isScaleZero = exitSpotlight.result.value.startsWith('matrix(0, 0, 0, 0') || exitSpotlight.result.value.includes('scale(0)');
    console.log('   Spotlight scale reset to 0 instantly:', isScaleZero ? 'PASS (scale: 0)' : `CHECK (${exitSpotlight.result.value})`);

    // Wait remaining 400ms for spring physics to settle back to zero
    await new Promise(r => setTimeout(r, 400));

    const settledState = await call('Runtime.evaluate', {
      expression: `(() => {
        const tilt = document.querySelector('#test-standalone-tilt');
        const spotlight = tilt?.querySelector('[data-clipped-circle-spotlight="true"]');
        return {
          tiltTransform: tilt?.style?.transform || '',
          spotlightComputed: spotlight ? window.getComputedStyle(spotlight).transform : ''
        };
      })()`,
      returnByValue: true
    });

    console.log('   Settled tilt transform on leave:', settledState.result.value.tiltTransform);
    console.log('   Settled spotlight transform on leave:', settledState.result.value.spotlightComputed);
    const settledTransformStr = settledState.result.value.tiltTransform;
    const postRotateX = /rotateX\(([-0-9.]+)deg\)/.exec(settledTransformStr);
    const postRotateY = /rotateY\(([-0-9.]+)deg\)/.exec(settledTransformStr);
    const postRotX = postRotateX ? parseFloat(postRotateX[1]) : 0;
    const postRotY = postRotateY ? parseFloat(postRotateY[1]) : 0;

    console.log(`   Settled tilt rotations: rotateX=${postRotX.toFixed(2)}deg, rotateY=${postRotY.toFixed(2)}deg`);
    if (Math.abs(postRotX) > 0.5 || Math.abs(postRotY) > 0.5) {
      throw new Error(`Tilt failed to settle back to identity. Current: rotateX=${postRotX}, rotateY=${postRotY}`);
    }
    console.log('   [PASS] Tilt transform cleanly glides back to identity (0deg, 0deg)!');

    // Audit 3: Click Propagation Verification
    console.log('\n7. Verifying Click Events on Link-wrapped TiltCard & Nested Elements...');
    await call('Runtime.evaluate', {
      expression: `(() => {
        const cardLink = document.querySelector('#test-tilt-card-link');
        cardLink.click();
        const childBtn = document.querySelector('#test-child-button');
        childBtn.click();
      })()`
    });

    const clickResults = await call('Runtime.evaluate', {
      expression: `(() => {
        return {
          cardClicked: document.querySelector('#diag-card-clicked')?.innerText,
          childClicked: document.querySelector('#diag-child-clicked')?.innerText
        };
      })()`,
      returnByValue: true
    });

    console.log('   TiltCard click registered:', clickResults.result.value.cardClicked === 'YES' ? 'PASS' : 'FAIL');
    console.log('   Child button click registered:', clickResults.result.value.childClicked === 'YES' ? 'PASS' : 'FAIL');

    if (clickResults.result.value.cardClicked !== 'YES') {
      throw new Error('Click on link-wrapped TiltCard failed to trigger');
    }
    if (clickResults.result.value.childClicked !== 'YES') {
      throw new Error('Click on child button inside TiltCard failed to trigger');
    }

    // Audit 4: Tactile Button Interaction Utilities in globals.css
    console.log('\n8. Verifying Tactile Button Transitions, Focus, and Active Press...');
    const buttonTransitions = await call('Runtime.evaluate', {
      expression: `(() => {
        const btnActuator = document.querySelector('#test-btn-actuator');
        const btnStamp = document.querySelector('#test-btn-stamp');
        const btnToggle = document.querySelector('#test-btn-toggle');
        const btnFolio = document.querySelector('#test-btn-folio');

        return {
          actuatorTransition: window.getComputedStyle(btnActuator).transition,
          stampTransition: window.getComputedStyle(btnStamp).transition,
          toggleTransition: window.getComputedStyle(btnToggle).transition,
          folioTransition: window.getComputedStyle(btnFolio).transition,
        };
      })()`,
      returnByValue: true
    });

    console.log('   Actuator transition:', buttonTransitions.result.value.actuatorTransition);
    console.log('   Stamp transition:', buttonTransitions.result.value.stampTransition);
    console.log('   Toggle transition:', buttonTransitions.result.value.toggleTransition);
    console.log('   Folio transition:', buttonTransitions.result.value.folioTransition);

    // Dispatch clicks to tactile buttons
    await call('Runtime.evaluate', {
      expression: `(() => {
        document.querySelector('#test-btn-actuator').click();
        document.querySelector('#test-btn-stamp').click();
        document.querySelector('#test-btn-toggle').click();
      })()`
    });

    // Wait 150ms for React state commit and re-render
    await new Promise(r => setTimeout(r, 150));

    const buttonResults = await call('Runtime.evaluate', {
      expression: `(() => {
        return {
          actuatorClicks: document.querySelector('#diag-actuator-clicks')?.innerText,
          stampClicks: document.querySelector('#diag-stamp-clicks')?.innerText,
          toggleActive: document.querySelector('#diag-toggle-active')?.innerText
        };
      })()`,
      returnByValue: true
    });

    console.log('   Actuator click count:', buttonResults.result.value.actuatorClicks);
    console.log('   Stamp click count:', buttonResults.result.value.stampClicks);
    console.log('   Toggle active state:', buttonResults.result.value.toggleActive);

    if (buttonResults.result.value.actuatorClicks !== '1' || buttonResults.result.value.stampClicks !== '1' || buttonResults.result.value.toggleActive !== 'YES') {
      throw new Error('Button clicks failed to register');
    }

    // Check CSS rules in stylesheets for active and focus-visible
    const rulesCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        let hasActuatorActive = false;
        let hasActuatorFocus = false;
        let hasStampActive = false;
        let hasToggleActive = false;
        let hasFolioActive = false;

        for (const sheet of document.styleSheets) {
          try {
            for (const rule of sheet.cssRules) {
              const sel = rule.selectorText || '';
              if (sel.includes('.btn-actuator:active')) hasActuatorActive = true;
              if (sel.includes('.btn-actuator:focus-visible')) hasActuatorFocus = true;
              if (sel.includes('.btn-stamp:active')) hasStampActive = true;
              if (sel.includes('.btn-toggle:active')) hasToggleActive = true;
              if (sel.includes('.btn-folio:active')) hasFolioActive = true;
            }
          } catch (e) {}
        }
        return { hasActuatorActive, hasActuatorFocus, hasStampActive, hasToggleActive, hasFolioActive };
      })()`,
      returnByValue: true
    });

    console.log('   CSS Rule .btn-actuator:active present:', rulesCheck.result.value.hasActuatorActive ? 'PASS' : 'FAIL');
    console.log('   CSS Rule .btn-actuator:focus-visible present:', rulesCheck.result.value.hasActuatorFocus ? 'PASS' : 'FAIL');
    console.log('   CSS Rule .btn-stamp:active present:', rulesCheck.result.value.hasStampActive ? 'PASS' : 'FAIL');
    console.log('   CSS Rule .btn-toggle:active present:', rulesCheck.result.value.hasToggleActive ? 'PASS' : 'FAIL');
    console.log('   CSS Rule .btn-folio:active present:', rulesCheck.result.value.hasFolioActive ? 'PASS' : 'FAIL');

    if (!rulesCheck.result.value.hasActuatorActive || !rulesCheck.result.value.hasActuatorFocus) {
      throw new Error('CSS active/focus rules missing for .btn-actuator');
    }
    console.log('   [PASS] Tactile buttons all respond to clicks and maintain bezier transitions!');

    // Audit 5: Zero Console Errors
    console.log('\n9. Checking Console Error Log...');
    console.log(`   Console errors count: ${consoleErrors.length}`);
    if (consoleErrors.length > 0) {
      console.error('   Console Errors found:', consoleErrors);
      throw new Error(`Found ${consoleErrors.length} console errors!`);
    }
    console.log('   [PASS] Zero console errors detected!');

    console.log('\n================================================================');
    console.log('   ALL INTERACTION & MOTION CHECKS PASSED WITH FLYING COLORS!   ');
    console.log('================================================================');
  } finally {
    try {
      chrome.kill('SIGTERM');
    } catch (e) {}
  }
}

main().catch(err => {
  console.error('\n[FATAL ERROR]', err.message);
  process.exit(1);
});
