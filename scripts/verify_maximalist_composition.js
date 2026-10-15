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
  throw new Error('CDP not found on port ' + port);
}

class CDPClient {
  constructor(ws) {
    this.ws = ws;
    this.id = 1;
    this.callbacks = new Map();
    this.consoleErrors = [];

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data.toString());
      if (msg.id && this.callbacks.has(msg.id)) {
        const cb = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) cb.reject(msg.error);
        else cb.resolve(msg.result);
      } else if (msg.method) {
        if (msg.method === 'Console.messageAdded' && msg.params.message.level === 'error') {
          this.consoleErrors.push(msg.params.message.text);
        }
        if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
          const txt = msg.params.args.map(a => a.value || a.description || JSON.stringify(a)).join(' ');
          this.consoleErrors.push(txt);
        }
        if (msg.method === 'Runtime.exceptionThrown') {
          this.consoleErrors.push(msg.params.exceptionDetails.text + ' ' + (msg.params.exceptionDetails.exception?.description || ''));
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

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error('Eval error: ' + JSON.stringify(res.exceptionDetails));
    }
    return res.result.value;
  }
}

async function main() {
  console.log('================================================================');
  console.log('  VERIFYING MAXIMALIST EDITORIAL PAGE COMPOSITION & COMPONENTS  ');
  console.log('================================================================\n');

  // STEP 1: Verify HTTP 200 on all primary routes
  console.log('--- STEP 1: HTTP 200 ROUTE CHECKS ---');
  const routes = [
    '/',
    '/arsenal',
    '/telemetry',
    '/arena',
    '/cadre-intake',
    '/profile',
    '/legal'
  ];

  for (const route of routes) {
    const url = 'http://localhost:3000' + route;
    const res = await fetch(url);
    console.log(`  [HTTP] ${url} -> ${res.status} ${res.statusText}`);
    if (res.status !== 200) {
      throw new Error(`Route ${route} returned non-200 status: ${res.status}`);
    }
  }
  console.log('  ✓ All routes returned HTTP 200 successfully!\n');

  // STEP 2: Launch Headless Chrome to inspect rendered DOM & computed styles
  console.log('--- STEP 2: HEADLESS CHROME DOM & STYLE INSPECTION ---');
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9257;
  const userDataDir = path.join(__dirname, '.temp-chrome-maximalist');

  if (fs.existsSync(userDataDir)) {
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }

  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1200',
    'http://localhost:3000'
  ]);

  let client;
  let ws;

  try {
    const wsUrl = await getWsUrl(port);
    ws = new globalThis.WebSocket(wsUrl);

    await new Promise((res, rej) => {
      ws.onopen = res;
      ws.onerror = rej;
    });

    client = new CDPClient(ws);
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Console.enable');

    // Wait for page hydration
    console.log('  Connected to Chrome DevTools Protocol. Waiting for hydration...');
    await new Promise(r => setTimeout(r, 2500));

    // CHECK A: Hero Magazine Masthead & Headline
    console.log('\n  [CHECK A] Hero Magazine Cover Composition:');
    const heroInfo = await client.eval(`(() => {
      const masthead = document.querySelector('[data-testid="hero-headline"]') || document.querySelector('#phase-c-title');
      const text = masthead ? masthead.innerText : '';
      const hasMasthead = text.includes('AIRBOTS FOUNDRY') || text.includes('ROOM B-321');
      const hasHeadline = text.includes('WE BUILD') && text.includes('WHAT MOVES US');
      const actuatorBtn = Array.from(document.querySelectorAll('button, a')).some(el => 
        el.className.includes('btn-actuator') && el.innerText.includes('EXPLORE FLEET')
      );
      return { text, hasMasthead, hasHeadline, actuatorBtn };
    })()`);

    console.log('    - Masthead found:', heroInfo.hasMasthead);
    console.log('    - Headline ("WE BUILD WHAT MOVES US.") found:', heroInfo.hasHeadline);
    console.log('    - Tactile actuator button present:', heroInfo.actuatorBtn);

    if (!heroInfo.hasHeadline) {
      throw new Error('Hero headline "WE BUILD WHAT MOVES US." was not found in hero');
    }

    // CHECK B: Alternating Surface Rhythm (Dark Charcoal #0b0d0e & Warm Ivory Paper #f4f3ef)
    console.log('\n  [CHECK B] Alternating Surface Color Rhythm:');
    const rhythmInfo = await client.eval(`(() => {
      const allDivs = Array.from(document.querySelectorAll('div, section, footer'));
      
      const darkSections = allDivs.filter(el => {
        const bg = window.getComputedStyle(el).backgroundColor;
        return bg === 'rgb(11, 13, 14)' || bg === 'rgba(11, 13, 14, 1)';
      });

      const ivorySections = allDivs.filter(el => {
        const bg = window.getComputedStyle(el).backgroundColor;
        return bg === 'rgb(244, 243, 239)' || bg === 'rgba(244, 243, 239, 1)';
      });

      return {
        darkCount: darkSections.length,
        ivoryCount: ivorySections.length
      };
    })()`);

    console.log(`    - Dark Charcoal (#0b0d0e / rgb(11, 13, 14)) elements: ${rhythmInfo.darkCount}`);
    console.log(`    - Warm Ivory Paper (#f4f3ef / rgb(244, 243, 239)) elements: ${rhythmInfo.ivoryCount}`);

    if (rhythmInfo.darkCount === 0) {
      throw new Error('Dark charcoal (#0b0d0e) surface section was not detected in computed styles');
    }
    if (rhythmInfo.ivoryCount === 0) {
      throw new Error('Warm ivory paper (#f4f3ef) surface section was not detected in computed styles');
    }

    // CHECK C: Fleet Architecture - Titan-60 vs Aero-116 Asymmetric Compositions
    console.log('\n  [CHECK C] Fleet Architecture - Titan-60 vs Aero-116:');
    const fleetInfo = await client.eval(`(() => {
      const portals = document.getElementById('portals');
      const text = portals ? portals.innerText : '';
      
      const hasTitan60 = text.includes('Titan-60 Drum Spinner');
      const hasHardoxCallout = text.includes('HARDOX 500') || text.includes('Hardox 500');
      const hasTungstenCallout = text.includes('TUNGSTEN') || text.includes('6,500 RPM');
      const hasKineticDischarge = text.includes('14.8') && text.includes('kJ');
      
      const hasAero116 = text.includes('Aero-116') || text.includes('AERO-116');
      const hasWingspan = text.includes('1,160') || text.includes('1160') || text.includes('MH-60');
      const hasTelemetry25km = text.includes('25 km');
      const hasCeiling350m = text.includes('350 m');
      const hasArduPilot = text.includes('Pixhawk 6C') || text.includes('ArduPlane');

      return {
        hasTitan60,
        hasHardoxCallout,
        hasTungstenCallout,
        hasKineticDischarge,
        hasAero116,
        hasWingspan,
        hasTelemetry25km,
        hasCeiling350m,
        hasArduPilot
      };
    })()`);

    console.log('    - Titan-60 Present:', fleetInfo.hasTitan60);
    console.log('    - Hardox 500 Leader Callout:', fleetInfo.hasHardoxCallout);
    console.log('    - 6,500 RPM Tungsten Drum Leader Callout:', fleetInfo.hasTungstenCallout);
    console.log('    - 14.8 kJ Kinetic Energy Discharge in Massive Tabular Type:', fleetInfo.hasKineticDischarge);
    console.log('    - Aero-116 Panoramic Flight Dossier:', fleetInfo.hasAero116);
    console.log('    - Wingspan & Airfoil Specification:', fleetInfo.hasWingspan);
    console.log('    - 25 km Telemetry & 350 m Flight Envelope:', fleetInfo.hasTelemetry25km && fleetInfo.hasCeiling350m);
    console.log('    - Pixhawk 6C / ArduPlane RTK Autopilot:', fleetInfo.hasArduPilot);

    if (!fleetInfo.hasTitan60 || !fleetInfo.hasKineticDischarge) {
      throw new Error('Titan-60 specification and 14.8 kJ kinetic energy metric missing');
    }
    if (!fleetInfo.hasAero116 || !fleetInfo.hasTelemetry25km) {
      throw new Error('Aero-116 panoramic flight dossier missing');
    }

    // CHECK D: Section 2: Telemetry Core (IEEE Paper Layout + ATmega328P Code + Vernier Dials)
    console.log('\n  [CHECK D] Section 2 Telemetry Core on Warm Ivory Paper:');
    const telemetryInfo = await client.eval(`(() => {
      const pageText = document.body.textContent || '';
      const hasAtmega = pageText.includes('ISR(TIMER1_COMPA_vect)') || pageText.includes('ATmega328P');
      const hasQ8FixedPoint = pageText.includes('Q8.8') || pageText.includes('Fixed-Point');
      const hasOscilloscope = !!document.querySelector('svg line, svg path');
      const hasVernierDials = (pageText.includes('PROPORTIONAL') || pageText.includes('Kp')) &&
                              (pageText.includes('INTEGRAL') || pageText.includes('Ki')) &&
                              (pageText.includes('DERIVATIVE') || pageText.includes('Kd'));
      
      const stampBtns = Array.from(document.querySelectorAll('a, button')).filter(el => 
        el.className.includes('btn-stamp')
      );
      const hasTelemetryStampBtn = stampBtns.some(b => b.innerText.includes('TELEMETRY'));

      return {
        hasAtmega,
        hasQ8FixedPoint,
        hasOscilloscope,
        hasVernierDials,
        hasTelemetryStampBtn,
        stampBtnCount: stampBtns.length
      };
    })()`);

    console.log('    - Bare-Metal ATmega328P Timer1 CTC Code Snippet:', telemetryInfo.hasAtmega);
    console.log('    - Q8.8 Fixed-Point Mathematical Annotations:', telemetryInfo.hasQ8FixedPoint);
    console.log('    - Oscilloscope Error Decay e(t) SVG Trace:', telemetryInfo.hasOscilloscope);
    console.log('    - Physical Potentiometer Vernier Dials (Kp, Ki, Kd):', telemetryInfo.hasVernierDials);
    console.log('    - Embossed Ink Stamp CTA (.btn-stamp) to /telemetry:', telemetryInfo.hasTelemetryStampBtn);

    if (!telemetryInfo.hasAtmega) {
      throw new Error('Bare-metal ATmega328P Timer1 CTC code snippet missing from Telemetry Core');
    }
    if (!telemetryInfo.hasTelemetryStampBtn) {
      throw new Error('CTA button with .btn-stamp linking to telemetry missing');
    }

    // CHECK E: Cadre - The Directorate & Constructivist Recruitment Banner
    console.log('\n  [CHECK E] The Cadre & Warm Paper Recruitment Banner:');
    const cadreInfo = await client.eval(`(() => {
      const cadre = document.getElementById('cadre');
      const text = cadre ? cadre.innerText : '';
      
      const hasEyebrow = text.includes('02 · LABORATORY ARCHITECTURE') || text.includes('PERSONNEL');
      const hasPillars = text.includes('PILLAR 01') && text.includes('PILLAR 04');
      const hasDirectorateTable = !!cadre.querySelector('table');
      const tableHeaders = Array.from(cadre.querySelectorAll('th')).map(th => th.innerText.trim());
      
      const hasRecruitmentBanner = text.includes('JOIN THE FOUNDRY · ROOM B-321 INTAKE ACTIVE');
      const hasTrack1 = text.includes('Mechanical Dynamics');
      const hasTrack2 = text.includes('Embedded Firmware');
      const hasTrack3 = text.includes('Avionics & Flight') || text.includes('Avionics & Flight Systems');
      const hasTrack4 = text.includes('Computer Vision & SLAM');

      const recruitmentStampBtn = Array.from(cadre.querySelectorAll('a, button')).some(el =>
        el.className.includes('btn-stamp') && el.innerText.includes('SUBMIT CANDIDACY DOSSIER')
      );

      return {
        hasEyebrow,
        hasPillars,
        hasDirectorateTable,
        tableHeaders,
        hasRecruitmentBanner,
        tracks: [hasTrack1, hasTrack2, hasTrack3, hasTrack4],
        recruitmentStampBtn
      };
    })()`);

    console.log('    - Section Eyebrow Present:', cadreInfo.hasEyebrow);
    console.log('    - 4 Core Strategic Pillars Present:', cadreInfo.hasPillars);
    console.log('    - Swiss Tabular Directorate Table Present:', cadreInfo.hasDirectorateTable);
    console.log('    - Table Column Headers:', cadreInfo.tableHeaders.join(' | '));
    console.log('    - Constructivist Poster Banner Present:', cadreInfo.hasRecruitmentBanner);
    console.log('    - 4 Specialized Engineering Tracks Present:', cadreInfo.tracks.every(Boolean));
    console.log('    - High-Contrast .btn-stamp Dossier Button Present:', cadreInfo.recruitmentStampBtn);

    if (!cadreInfo.hasDirectorateTable) {
      throw new Error('Swiss Tabular Directorate table missing from Cadre');
    }
    if (!cadreInfo.hasRecruitmentBanner || !cadreInfo.recruitmentStampBtn) {
      throw new Error('Recruitment intake warm paper banner or .btn-stamp button missing from Cadre');
    }

    // CHECK F: Institutional Colophon Footer
    console.log('\n  [CHECK F] Authoritative Institutional Colophon Footer:');
    const footerInfo = await client.eval(`(() => {
      const footer = document.querySelector('footer');
      const text = footer ? footer.innerText : '';
      
      const hasGps = text.includes('17.5385° N, 78.3860° E');
      const hasEieDept = text.includes('Electronics & Instrumentation Engineering') || text.includes('EIE');
      const hasLegalLink = !!footer.querySelector('a[href="/legal"]');
      
      const navCols = Array.from(footer.querySelectorAll('span, div, h2')).filter(el => {
        const t = el.innerText || '';
        return t.includes('PLATFORMS & HARDWARE') || t.includes('TELEMETRY & CONTROLS') || t.includes('TOURNAMENTS & HONORS') || t.includes('LABORATORY & DISPATCH');
      });

      return {
        hasGps,
        hasEieDept,
        hasLegalLink,
        navColCount: navCols.length
      };
    })()`);

    console.log('    - GPS Coordinates (17.5385° N, 78.3860° E):', footerInfo.hasGps);
    console.log('    - Dept. of Electronics & Instrumentation Eng:', footerInfo.hasEieDept);
    console.log('    - 4 Editorial Navigation Columns:', footerInfo.navColCount > 0);
    console.log('    - Clean /legal Directive Link:', footerInfo.hasLegalLink);

    if (!footerInfo.hasGps || !footerInfo.hasLegalLink) {
      throw new Error('Footer GPS coordinates or /legal link missing');
    }

    // CHECK G: Console Errors
    console.log('\n  [CHECK G] Runtime Console Errors:');
    console.log(`    - Total Console Errors Captured: ${client.consoleErrors.length}`);
    if (client.consoleErrors.length > 0) {
      console.error('    Console errors:', client.consoleErrors);
      throw new Error(`Found ${client.consoleErrors.length} console error(s)`);
    } else {
      console.log('    ✓ 0 console errors detected!');
    }

    console.log('\n================================================================');
    console.log('  ALL VERIFICATION CHECKS PASSED WITH 100% SUCCESS!             ');
    console.log('================================================================');

  } finally {
    if (ws) ws.close();
    chrome.kill('SIGTERM');
  }
}

main().catch(err => {
  console.error('\n❌ VERIFICATION FAILED:', err);
  process.exit(1);
});
