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
  console.log('=== VERIFYING TASK 5: VECTOR CAD BLUEPRINT ENGINE IN /arsenal ===\n');

  // 1. Verify HTTP 200 via direct fetch
  console.log('1. Checking HTTP 200 on http://localhost:3000/arsenal...');
  const res = await fetch('http://localhost:3000/arsenal');
  console.log(`   Response status: ${res.status} ${res.statusText}`);
  if (res.status !== 200) {
    throw new Error(`Expected HTTP 200, got ${res.status}`);
  }

  // 2. Launch headless Chrome to verify real in-browser DOM and interactive blueprints
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9251;
  const userDataDir = path.join(__dirname, '.temp-chrome-arsenal');
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  console.log('\n2. Launching headless Chrome to inspect DOM, SVG CAD blueprints, and console logs...');
  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1200',
    'http://localhost:3000/arsenal'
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

    // 3. Verify Initial State (PHOTOGRAPH mode)
    console.log('\n3. Verifying initial PHOTOGRAPH mode...');
    const initialModeCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const photoBtn = buttons.find(b => b.textContent.includes('PHOTOGRAPH'));
        const orthoBtn = buttons.find(b => b.textContent.includes('CAD ORTHOGRAPHIC'));
        const hasSvgSchematic = !!document.querySelector('svg [id^="schematic-"]');
        const hasBgImage = !!document.querySelector('[style*="aerospace_drone.jpg"]');
        const hasInvertFilter = !!document.querySelector('.invert');
        return {
          hasPhotoBtn: !!photoBtn,
          hasOrthoBtn: !!orthoBtn,
          hasSvgSchematic,
          hasBgImage,
          hasInvertFilter
        };
      })()`,
      returnByValue: true
    });

    console.log('   Initial state check result:', initialModeCheck.result.value);
    if (!initialModeCheck.result.value.hasPhotoBtn || !initialModeCheck.result.value.hasOrthoBtn) {
      throw new Error('Toggle buttons PHOTOGRAPH / CAD ORTHOGRAPHIC not found');
    }
    if (initialModeCheck.result.value.hasInvertFilter) {
      throw new Error('Gimmicky CSS invert filter still detected in DOM!');
    }

    // Take screenshot of photograph mode
    const shot0 = await call('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'arsenal_photo_mode.png'), Buffer.from(shot0.data, 'base64'));
    console.log('   Saved screenshot: scripts/screenshots/arsenal_photo_mode.png');

    // 4. Toggle to CAD ORTHOGRAPHIC mode
    console.log('\n4. Toggling to CAD ORTHOGRAPHIC mode...');
    await call('Runtime.evaluate', {
      expression: `(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const orthoBtn = buttons.find(b => b.textContent.includes('CAD ORTHOGRAPHIC'));
        if (orthoBtn) orthoBtn.click();
      })()`
    });

    await new Promise(r => setTimeout(r, 800));

    // Verify Vessel 01 (AERO-116) SVG Schematic
    console.log('\n5. Verifying Vessel 01 (AERO-116) SVG Vector Schematic...');
    const aero116Check = await call('Runtime.evaluate', {
      expression: `(() => {
        const svg = document.querySelector('svg');
        const aeroGroup = document.querySelector('#schematic-aero-116');
        const textContent = aeroGroup ? aeroGroup.textContent : '';
        const hasWingspan = textContent.includes('1160.0 MM WINGSPAN');
        const hasAileron = textContent.includes('AILERON');
        const hasAvionics = textContent.includes('MATEK F405-WTE');
        const hasCG = textContent.includes('CG DATUM A');
        const hasCenterline = textContent.includes('CL 840.0 MM');
        const pathsCount = aeroGroup ? aeroGroup.querySelectorAll('path, line, rect, circle').length : 0;
        return {
          hasAeroGroup: !!aeroGroup,
          hasWingspan,
          hasAileron,
          hasAvionics,
          hasCG,
          hasCenterline,
          pathsCount
        };
      })()`,
      returnByValue: true
    });

    console.log('   AERO-116 schematic elements:', aero116Check.result.value);
    if (!aero116Check.result.value.hasAeroGroup || !aero116Check.result.value.hasWingspan || !aero116Check.result.value.hasAileron) {
      throw new Error('Vessel 01 AERO-116 vector blueprint missing essential CAD callouts');
    }

    const shot1 = await call('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'arsenal_schematic_aero116.png'), Buffer.from(shot1.data, 'base64'));
    console.log('   Saved screenshot: scripts/screenshots/arsenal_schematic_aero116.png');

    // 6. Test Vessel 02 (TITAN-60)
    console.log('\n6. Selecting Vessel 02 (TITAN-60)...');
    await call('Runtime.evaluate', {
      expression: `(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const titanBtn = buttons.find(b => b.textContent.includes('TITAN-60') || b.textContent.includes('Hardox 500'));
        if (titanBtn) titanBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 800));

    const titanCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        const titanGroup = document.querySelector('#schematic-titan-60');
        const textContent = titanGroup ? titanGroup.textContent : '';
        const hasDrum = textContent.includes('TUNGSTEN DRUM CYLINDER');
        const hasAngle = textContent.includes('32.0° ANGLE');
        const hasWidth = textContent.includes('440.0 MM OVERALL WIDTH');
        const hasAxles = textContent.includes('DUAL DRIVE AXLES');
        const hasDatum = textContent.includes('DATUM W-1');
        const pathsCount = titanGroup ? titanGroup.querySelectorAll('path, line, rect, circle').length : 0;
        return {
          hasTitanGroup: !!titanGroup,
          hasDrum,
          hasAngle,
          hasWidth,
          hasAxles,
          hasDatum,
          pathsCount
        };
      })()`,
      returnByValue: true
    });

    console.log('   TITAN-60 schematic elements:', titanCheck.result.value);
    if (!titanCheck.result.value.hasTitanGroup || !titanCheck.result.value.hasDrum || !titanCheck.result.value.hasAngle) {
      throw new Error('Vessel 02 TITAN-60 vector blueprint missing drum or wedge deflection callouts');
    }

    const shot2 = await call('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'arsenal_schematic_titan60.png'), Buffer.from(shot2.data, 'base64'));
    console.log('   Saved screenshot: scripts/screenshots/arsenal_schematic_titan60.png');

    // 7. Test Vessel 03 (APEX-3T)
    console.log('\n7. Selecting Vessel 03 (APEX-3T)...');
    await call('Runtime.evaluate', {
      expression: `(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const apexBtn = buttons.find(b => b.textContent.includes('APEX-3T') || b.textContent.includes('Optical Line Solver'));
        if (apexBtn) apexBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 800));

    const apexCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        const apexGroup = document.querySelector('#schematic-apex-3t');
        const textContent = apexGroup ? apexGroup.textContent : '';
        const hasOpticalArray = textContent.includes('QTR-8RC 8-CHANNEL IR ARRAY');
        const hasTrackWidth = textContent.includes('120.0 MM TRACK WIDTH');
        const hasMcu = textContent.includes('ATMEGA328P 16MHz MCU');
        const hasMagnet = textContent.includes('N52 DOWNFORCE BRACKET');
        const hasMotors = textContent.includes('DUAL CORELESS MOTORS');
        const pathsCount = apexGroup ? apexGroup.querySelectorAll('path, line, rect, circle').length : 0;
        return {
          hasApexGroup: !!apexGroup,
          hasOpticalArray,
          hasTrackWidth,
          hasMcu,
          hasMagnet,
          hasMotors,
          pathsCount
        };
      })()`,
      returnByValue: true
    });

    console.log('   APEX-3T schematic elements:', apexCheck.result.value);
    if (!apexCheck.result.value.hasApexGroup || !apexCheck.result.value.hasOpticalArray || !apexCheck.result.value.hasMagnet) {
      throw new Error('Vessel 03 APEX-3T vector blueprint missing 8-channel array or downforce magnet bracket');
    }

    const shot3 = await call('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'arsenal_schematic_apex3t.png'), Buffer.from(shot3.data, 'base64'));
    console.log('   Saved screenshot: scripts/screenshots/arsenal_schematic_apex3t.png');

    // 8. Test Vessel 04 (VANGUARD-6)
    console.log('\n8. Selecting Vessel 04 (VANGUARD-6)...');
    await call('Runtime.evaluate', {
      expression: `(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const vangBtn = buttons.find(b => b.textContent.includes('VANGUARD-6') || b.textContent.includes('Rocker-Bogie'));
        if (vangBtn) vangBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 800));

    const vangCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        const vangGroup = document.querySelector('#schematic-vanguard-6');
        const textContent = vangGroup ? vangGroup.textContent : '';
        const hasLidar = textContent.includes('360° LIDAR TURRET DOME');
        const hasArticulation = textContent.includes('±28° ARTICULATION');
        const hasClearance = textContent.includes('CLEARANCE: 145.0 MM');
        const hasJetson = textContent.includes('JETSON');
        const hasLength = textContent.includes('580.0 MM OVERALL LENGTH');
        const pathsCount = vangGroup ? vangGroup.querySelectorAll('path, line, rect, circle').length : 0;
        return {
          hasVangGroup: !!vangGroup,
          hasLidar,
          hasArticulation,
          hasClearance,
          hasJetson,
          hasLength,
          pathsCount
        };
      })()`,
      returnByValue: true
    });

    console.log('   VANGUARD-6 schematic elements:', vangCheck.result.value);
    if (!vangCheck.result.value.hasVangGroup || !vangCheck.result.value.hasLidar || !vangCheck.result.value.hasArticulation) {
      throw new Error('Vessel 04 VANGUARD-6 vector blueprint missing LiDAR turret or articulation angle');
    }

    const shot4 = await call('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'arsenal_schematic_vanguard6.png'), Buffer.from(shot4.data, 'base64'));
    console.log('   Saved screenshot: scripts/screenshots/arsenal_schematic_vanguard6.png');

    // 9. Check Typography, Absence of Decorative Brackets/Slashes/Pulses
    console.log('\n9. Verifying clean Scandinavian typography and absence of visual clutter...');
    const typoCheck = await call('Runtime.evaluate', {
      expression: `(() => {
        const bodyText = document.body.innerText;
        const hasBrackets01 = bodyText.includes('[ 01 ]') || bodyText.includes('[ 02 ]');
        const hasPulsingElements = !!document.querySelector('.animate-pulse');
        const engineeringNote = document.querySelector('p.text-sm');
        const noteFont = engineeringNote ? window.getComputedStyle(engineeringNote).fontFamily : '';
        const noteColor = engineeringNote ? window.getComputedStyle(engineeringNote).color : '';
        return {
          hasBrackets01,
          hasPulsingElements,
          noteFont,
          noteColor
        };
      })()`,
      returnByValue: true
    });

    console.log('   Typography audit result:', typoCheck.result.value);
    if (typoCheck.result.value.hasBrackets01) {
      throw new Error('Decorative bracket numbers [ 01 ] found in page text');
    }
    if (typoCheck.result.value.hasPulsingElements) {
      throw new Error('Pulsing animation elements found on page badges');
    }

    // 10. Verify Console Errors
    console.log('\n10. Checking console errors during full run...');
    console.log(`    Total console errors recorded: ${consoleErrors.length}`);
    if (consoleErrors.length > 0) {
      consoleErrors.forEach((err, i) => console.log(`    [Error ${i + 1}] ${err}`));
      throw new Error(`Expected 0 console errors, but found ${consoleErrors.length}`);
    }

    console.log('\n=== ALL VERIFICATION CHECKS PASSED SUCCESSFULLY (10/10) ===\n');

    ws.close();
  } finally {
    chrome.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

main().catch((err) => {
  console.error('\n❌ Verification Failed:', err);
  process.exit(1);
});
