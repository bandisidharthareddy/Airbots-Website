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
  console.log('=== VERIFYING STEP 03: EDITORIAL PORTALHUB REBUILD ===\n');

  // 1. Verify HTTP 200 via direct fetch
  console.log('1. Checking HTTP 200 on http://localhost:3000...');
  const res = await fetch('http://localhost:3000');
  console.log(`   Response status: ${res.status} ${res.statusText}`);
  if (res.status !== 200) {
    throw new Error(`Expected HTTP 200, got ${res.status}`);
  }

  // 2. Check source file for TiltCard absence
  console.log('2. Verifying PortalHub.tsx source code...');
  const portalHubSource = fs.readFileSync(path.join(__dirname, '..', 'components', 'home', 'PortalHub.tsx'), 'utf8');
  const hasTiltCardImport = portalHubSource.includes('tilt-card') || portalHubSource.includes('TiltCard');
  console.log(`   TiltCard imported/used in PortalHub.tsx: ${hasTiltCardImport ? 'FAIL (Found)' : 'PASS (Clean)'}`);
  if (hasTiltCardImport) {
    throw new Error('TiltCard is still present in components/home/PortalHub.tsx');
  }

  // 3. Launch headless Chrome to verify real in-browser DOM and computed styles
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9247;
  const userDataDir = path.join(__dirname, '.temp-chrome-portalhub');

  console.log('\n3. Launching headless Chrome to inspect DOM, typography, and console logs...');
  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1200',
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
      if (d.method === 'Runtime.consoleAPICalled') {
        const type = d.params.type;
        const text = d.params.args.map(a => a.value || a.description || JSON.stringify(a)).join(' ');
        if (type === 'error') {
          consoleErrors.push(text);
        }
      }
      if (d.id && cbs.has(d.id)) {
        const { res, rej } = cbs.get(d.id);
        cbs.delete(d.id);
        if (d.error) rej(d.error); else res(d.result);
      }
    };

    const call = (method, params = {}) => new Promise((res, rej) => {
      const reqId = id++;
      cbs.set(reqId, { res, rej });
      ws.send(JSON.stringify({ id: reqId, method, params }));
    });

    await new Promise((resolve) => ws.onopen = resolve);
    await call('Runtime.enable');
    await call('Page.enable');
    await call('Console.enable');

    console.log('   Waiting for hydration and rendering (4s)...');
    await new Promise(r => setTimeout(r, 4000));

    // Scroll to #portals
    await call('Runtime.evaluate', {
      expression: `(() => {
        const el = document.getElementById('portals');
        if (el) el.scrollIntoView();
      })()`
    });
    await new Promise(r => setTimeout(r, 1000));

    // Inspect DOM elements in PortalHub
    const evalResult = await call('Runtime.evaluate', {
      expression: `(() => {
        const portals = document.getElementById('portals');
        if (!portals) return { found: false, error: 'Element #portals not found' };

        const portalText = portals.innerText;

        // Verify eyebrow and headline
        const hasEyebrow = portalText.includes('01 · ENGINEERING DISCIPLINES & FLEET');
        const hasHeadline = portalText.includes('The Robotics Laboratory');

        // Verify featured platform and overlay tags
        const hasTitan = portalText.includes('Titan-60 Drum Spinner');
        const hasOverlayTag1 = portalText.includes('HARDOX 500 TITANIUM CHASSIS');
        const hasOverlayTag2 = portalText.includes('60.0 KG COMBAT WEIGHT');

        // Verify featured platform unboxed spec values
        const hasWeaponRpm = portalText.includes('6,500 RPM');
        const hasKineticEnergy = portalText.includes('14.8 kJ');
        const hasHardox500 = portalText.includes('Hardox 500');
        const hasEsc = portalText.includes('Dual 24V 120A ESC');
        const hasElrs = portalText.includes('915 MHz ExpressLRS');
        const hasFleetLink = !!portals.querySelector('a[href="/arsenal"]');

        // Verify Secondary Asymmetric Spread
        const hasAero = portalText.includes('Aero-116 Fixed-Wing');
        const hasAeroWingspan = portalText.includes('116 cm');
        const hasAeroSprint = portalText.includes('88 km/h');
        const hasAeroRange = portalText.includes('25 km');
        const hasTelemetryBlock = portalText.includes('Telemetry & Control Systems');
        const hasDmaFreq = portalText.includes('400 Hz DMA');
        const hasTelemetryLink = !!portals.querySelector('a[href="/telemetry"]');

        // Verify Collegiate Championship Records Log
        const hasTechfest = portalText.includes('IIT Bombay Techfest RoboWars') && portalText.includes('1st Place National Heavyweight');
        const hasApogee = portalText.includes('BITS Pilani APOGEE Autonomous Survey') && portalText.includes('Gold Medal');
        const hasRoboArena = portalText.includes('Robo Arena 2.0 National Host');
        const hasArenaLink = !!portals.querySelector('a[href="/arena"]');

        // Verify Recruitment Callout
        const hasRecruitment = portalText.includes('Team Recruitment Intake Active');
        const hasCadreLink = !!portals.querySelector('a[href="/cadre-intake"]');

        // Verify Absence of TiltCard
        const hasTiltClass = !!portals.querySelector('.tilt-card') || !!portals.querySelector('[data-tilt]');

        // Verify Paragraph computed font-family (Inter sans-serif, not monospace)
        const paragraphs = Array.from(portals.querySelectorAll('p'));
        const pFontFamilies = paragraphs.map(p => window.getComputedStyle(p).fontFamily);
        const allParagraphsSans = pFontFamilies.every(f => !f.toLowerCase().includes('space mono') && !f.toLowerCase().includes('monospace'));

        // Verify Mono Values computed font-family (Space Mono)
        const monoValues = Array.from(portals.querySelectorAll('.font-mono'));
        const monoFontFamilies = monoValues.map(m => window.getComputedStyle(m).fontFamily);
        const hasMonoValues = monoFontFamilies.some(f => f.toLowerCase().includes('space mono') || f.toLowerCase().includes('monospace'));

        return {
          found: true,
          hasEyebrow,
          hasHeadline,
          hasTitan,
          hasOverlayTag1,
          hasOverlayTag2,
          hasWeaponRpm,
          hasKineticEnergy,
          hasHardox500,
          hasEsc,
          hasElrs,
          hasFleetLink,
          hasAero,
          hasAeroWingspan,
          hasAeroSprint,
          hasAeroRange,
          hasTelemetryBlock,
          hasDmaFreq,
          hasTelemetryLink,
          hasTechfest,
          hasApogee,
          hasRoboArena,
          hasArenaLink,
          hasRecruitment,
          hasCadreLink,
          hasTiltClass,
          paragraphCount: paragraphs.length,
          allParagraphsSans,
          pSampleFont: pFontFamilies[0] || 'none',
          hasMonoValues,
          monoSampleFont: monoFontFamilies[0] || 'none'
        };
      })()`,
      returnByValue: true
    });

    if (evalResult.exceptionDetails) {
      console.error('Evaluation Exception:', evalResult.exceptionDetails);
      throw new Error('DOM evaluation threw an error');
    }

    const report = evalResult.result.value;
    console.log('\n--- PORTAL HUB DOM VERIFICATION REPORT ---');
    console.log('Section #portals found:', report.found);
    console.log('Eyebrow ("01 · ENGINEERING DISCIPLINES & FLEET"):', report.hasEyebrow ? 'PASS' : 'FAIL');
    console.log('Headline ("The Robotics Laboratory"):', report.hasHeadline ? 'PASS' : 'FAIL');
    console.log('Featured Platform (Titan-60):', report.hasTitan ? 'PASS' : 'FAIL');
    console.log('Overlay Tags ("HARDOX 500 TITANIUM CHASSIS", "60.0 KG"):', (report.hasOverlayTag1 && report.hasOverlayTag2) ? 'PASS' : 'FAIL');
    console.log('Unboxed Specs (6,500 RPM, 14.8 kJ, Hardox 500, Dual ESC, 915 MHz):', 
      (report.hasWeaponRpm && report.hasKineticEnergy && report.hasHardox500 && report.hasEsc && report.hasElrs) ? 'PASS' : 'FAIL');
    console.log('Fleet Link to /arsenal:', report.hasFleetLink ? 'PASS' : 'FAIL');
    console.log('Secondary Spread (Aero-116, 116 cm, 88 km/h, 25 km):', 
      (report.hasAero && report.hasAeroWingspan && report.hasAeroSprint && report.hasAeroRange) ? 'PASS' : 'FAIL');
    console.log('Telemetry & Control Systems Block (400 Hz DMA, link to /telemetry):',
      (report.hasTelemetryBlock && report.hasDmaFreq && report.hasTelemetryLink) ? 'PASS' : 'FAIL');
    console.log('Collegiate Championship Records Log (Techfest, APOGEE, Robo Arena, /arena):',
      (report.hasTechfest && report.hasApogee && report.hasRoboArena && report.hasArenaLink) ? 'PASS' : 'FAIL');
    console.log('Recruitment Callout (/cadre-intake):', (report.hasRecruitment && report.hasCadreLink) ? 'PASS' : 'FAIL');
    console.log('TiltCard DOM classes present:', report.hasTiltClass ? 'FAIL (Present)' : 'PASS (None)');
    console.log('Body copy font styling (Inter sans-serif, not mono):', report.allParagraphsSans ? 'PASS' : 'FAIL', `(${report.pSampleFont})`);
    console.log('Technical data values styling (Space Mono):', report.hasMonoValues ? 'PASS' : 'FAIL', `(${report.monoSampleFont})`);
    console.log('Browser Console Errors:', consoleErrors.length, consoleErrors.length === 0 ? 'PASS' : 'FAIL');
    if (consoleErrors.length > 0) {
      console.log('   Console Error list:', consoleErrors);
    }

    const allPassed = 
      report.found &&
      report.hasEyebrow &&
      report.hasHeadline &&
      report.hasTitan &&
      report.hasOverlayTag1 &&
      report.hasOverlayTag2 &&
      report.hasWeaponRpm &&
      report.hasKineticEnergy &&
      report.hasHardox500 &&
      report.hasEsc &&
      report.hasElrs &&
      report.hasFleetLink &&
      report.hasAero &&
      report.hasAeroWingspan &&
      report.hasAeroSprint &&
      report.hasAeroRange &&
      report.hasTelemetryBlock &&
      report.hasDmaFreq &&
      report.hasTelemetryLink &&
      report.hasTechfest &&
      report.hasApogee &&
      report.hasRoboArena &&
      report.hasArenaLink &&
      report.hasRecruitment &&
      report.hasCadreLink &&
      !report.hasTiltClass &&
      report.allParagraphsSans &&
      report.hasMonoValues &&
      consoleErrors.length === 0;

    console.log('\n========================================');
    console.log('OVERALL STEP 03 VERDICT:', allPassed ? 'ALL VERIFICATIONS PASSED' : 'VERIFICATION FAILED');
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
