const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// Port configuration
const PORT = 9260;
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const USER_DATA_DIR = path.join(__dirname, '.temp-chrome-visual-qa');
const SCREENSHOT_DIR = path.join(__dirname, 'screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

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
    this.consoleWarnings = [];

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data.toString());
      if (msg.id && this.callbacks.has(msg.id)) {
        const cb = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) cb.reject(msg.error);
        else cb.resolve(msg.result);
      } else if (msg.method) {
        if (msg.method === 'Console.messageAdded' && msg.params.message.level === 'error') {
          this.consoleErrors.push({ url: msg.params.message.url, text: msg.params.message.text });
        }
        if (msg.method === 'Runtime.consoleAPICalled') {
          const txt = msg.params.args.map(a => a.value || a.description || JSON.stringify(a)).join(' ');
          if (msg.params.type === 'error') {
            this.consoleErrors.push({ text: txt });
          } else if (msg.params.type === 'warning') {
            this.consoleWarnings.push({ text: txt });
          }
        }
        if (msg.method === 'Runtime.exceptionThrown') {
          const detail = msg.params.exceptionDetails;
          this.consoleErrors.push({ text: detail.text + ' ' + (detail.exception?.description || '') });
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

  async navigate(url) {
    await this.send('Page.navigate', { url });
    await new Promise(r => setTimeout(r, 1200));
  }

  async setViewport(width, height, isMobile = false, deviceScaleFactor = 1) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor,
      mobile: isMobile,
    });
    await this.send('Emulation.setVisibleSize', { width, height });
    await new Promise(r => setTimeout(r, 400));
  }

  async captureScreenshot(filename, fullPage = false) {
    let params = { format: 'png' };
    if (fullPage) {
      const metrics = await this.send('Page.getLayoutMetrics');
      const contentSize = metrics.contentSize;
      params.clip = {
        x: 0,
        y: 0,
        width: contentSize.width,
        height: contentSize.height,
        scale: 1,
      };
      params.captureBeyondViewport = true;
    }
    const res = await this.send('Page.captureScreenshot', params);
    const filePath = path.join(SCREENSHOT_DIR, filename);
    fs.writeFileSync(filePath, Buffer.from(res.data, 'base64'));
    console.log(`  [Screenshot] Saved: ${filename}`);
    return filePath;
  }
}

async function runVisualQAAudit() {
  console.log('================================================================');
  console.log('  SUBAGENT E: INDEPENDENT VISUAL QA AUDIT (MAXIMALIST EDITORIAL) ');
  console.log('================================================================\n');

  const auditReport = {
    timestamp: new Date().toISOString(),
    routesChecked: {},
    criteriaResults: {},
    screenshots: [],
    consoleErrorsCount: 0,
    consoleErrors: [],
    overallVerdict: 'PENDING'
  };

  // STEP 1: Verify HTTP 200 on all 7 public routes
  console.log('--- CRITERION 10: ROUTE & CONTROL RELIABILITY CHECK ---');
  const targetRoutes = [
    '/',
    '/arsenal',
    '/arena',
    '/telemetry',
    '/cadre-intake',
    '/legal',
    '/login'
  ];

  for (const r of targetRoutes) {
    const url = 'http://localhost:3000' + r;
    const res = await fetch(url);
    auditReport.routesChecked[r] = { status: res.status, statusText: res.statusText };
    console.log(`  Route: ${r.padEnd(16)} -> ${res.status} ${res.statusText}`);
    if (res.status !== 200) {
      throw new Error(`Route ${r} returned non-200: ${res.status}`);
    }
  }

  // Launch Chrome
  if (fs.existsSync(USER_DATA_DIR)) {
    try { fs.rmSync(USER_DATA_DIR, { recursive: true, force: true }); } catch (e) {}
  }

  console.log('\n--- LAUNCHING HEADLESS CHROME (PORT ' + PORT + ') ---');
  const chrome = spawn(CHROME_PATH, [
    '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + USER_DATA_DIR,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000',
    'http://localhost:3000'
  ]);

  let client;
  let ws;

  try {
    const wsUrl = await getWsUrl(PORT);
    ws = new globalThis.WebSocket(wsUrl);
    await new Promise((res, rej) => {
      ws.onopen = res;
      ws.onerror = rej;
    });

    client = new CDPClient(ws);
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Console.enable');

    // =========================================================================
    // SECTION A: DESKTOP AUDIT (1600x1000)
    // =========================================================================
    console.log('\n================================================================');
    console.log('  DESKTOP VIEWPORT AUDIT (1600 x 1000)                          ');
    console.log('================================================================\n');

    await client.setViewport(1600, 1000, false);
    await client.navigate('http://localhost:3000');
    await new Promise(r => setTimeout(r, 2000));

    // Screenshot: Desktop Home Initial (Hero top)
    auditReport.screenshots.push(await client.captureScreenshot('desktop_01_hero_initial.png'));

    // Scroll Hero to 45% (where main headline "WE BUILD WHAT MOVES US" holds)
    await client.eval(`(() => {
      const c = document.getElementById('hero-scene');
      const maxScroll = c ? c.offsetHeight - window.innerHeight : 2500;
      window.scrollTo(0, Math.round(maxScroll * 0.45));
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('desktop_02_hero_headline_hold.png'));

    // Check Criterion 1: Typography Personality
    console.log('\n[CRITERION 1: TYPOGRAPHY PERSONALITY]');
    const typographyEvaluation = await client.eval(`(() => {
      const getStyles = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const cs = window.getComputedStyle(el);
        return {
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          letterSpacing: cs.letterSpacing,
          lineHeight: cs.lineHeight,
          textTransform: cs.textTransform
        };
      };

      const headline = getStyles('h1') || getStyles('.font-heading');
      const monoEyebrow = getStyles('.font-mono') || getStyles('[class*="tracking-"]');
      const bodyText = getStyles('p');

      // Check document fonts loaded
      const fontFaces = Array.from(document.fonts).map(f => ({
        family: f.family,
        status: f.status,
        weight: f.weight
      }));

      return {
        headline,
        monoEyebrow,
        bodyText,
        loadedFonts: fontFaces.slice(0, 10)
      };
    })()`);
    console.log('  Headline Computed Typography:', JSON.stringify(typographyEvaluation.headline));
    console.log('  Mono Eyebrow Typography:', JSON.stringify(typographyEvaluation.monoEyebrow));
    console.log('  Body Text Typography:', JSON.stringify(typographyEvaluation.bodyText));
    auditReport.criteriaResults.typography = typographyEvaluation;

    // Check Criterion 2: Main Headlines Presence, Impact & Scaling
    console.log('\n[CRITERION 2: MAIN HEADLINES EVALUATION]');
    const headlinesCheck = await client.eval(`(() => {
      const checkHeadline = (textQuery) => {
        const els = Array.from(document.querySelectorAll('h1, h2, h3, div, span'));
        const match = els.find(e => (e.innerText || '').toLowerCase().includes(textQuery.toLowerCase()));
        if (!match) return null;
        const cs = window.getComputedStyle(match);
        return {
          foundText: match.innerText.trim().slice(0, 60),
          tagName: match.tagName,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          fontFamily: cs.fontFamily,
          letterSpacing: cs.letterSpacing,
          visible: cs.display !== 'none' && cs.visibility !== 'hidden'
        };
      };

      return {
        heroHeadline: checkHeadline('WHAT MOVES US'),
        fleetArchitecture: checkHeadline('Fleet Architecture'),
        controlLoopTelemetry: checkHeadline('Discrete State Estimation') || checkHeadline('Control Loop Telemetry'),
        tournamentChronicle: checkHeadline('Championship Chronicle') || checkHeadline('Tournament Chronicle'),
        theCadre: checkHeadline('The Cadre')
      };
    })()`);
    console.log('  Headlines Found & Measured:', JSON.stringify(headlinesCheck, null, 2));
    auditReport.criteriaResults.headlines = headlinesCheck;

    // Scroll to Portals: Fleet Architecture
    await client.eval(`(() => {
      const el = document.getElementById('portals');
      if (el) el.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('desktop_03_fleet_architecture_titan60.png'));

    // Check Criterion 5: Project Layouts Asymmetry (Titan-60 vs Aero-116)
    console.log('\n[CRITERION 5: PROJECT LAYOUTS ASYMMETRY]');
    const asymmetryEvaluation = await client.eval(`(() => {
      const titanSection = Array.from(document.querySelectorAll('h3, h2')).find(el => (el.innerText || '').includes('Titan-60'));
      const aeroSection = Array.from(document.querySelectorAll('h3, h2')).find(el => (el.innerText || '').includes('Aero-116'));

      const kjMetricEl = Array.from(document.querySelectorAll('*')).find(el => (el.innerText || '').trim() === '14.8');
      let kjMetricStyle = null;
      if (kjMetricEl) {
        const cs = window.getComputedStyle(kjMetricEl);
        kjMetricStyle = {
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          fontFamily: cs.fontFamily,
          color: cs.color
        };
      }

      // Check vector leaders
      const vectorLeaders = Array.from(document.querySelectorAll('*')).filter(el => {
        const t = (el.innerText || '');
        return t.includes('HARDOX 500 ARMOR PLATE') || t.includes('6,500 RPM TUNGSTEN DRUM');
      }).map(el => el.innerText.trim());

      // Check Aero flight envelope specs
      const aeroSpecs = Array.from(document.querySelectorAll('*')).filter(el => {
        const t = (el.innerText || '');
        return t.includes('25 km') || t.includes('350 m') || t.includes('88 km/h') || t.includes('Pixhawk 6C');
      }).map(el => el.innerText.trim());

      return {
        hasTitan60: !!titanSection,
        hasAero116: !!aeroSection,
        kjMetricStyle,
        vectorLeadersCount: vectorLeaders.length,
        vectorLeadersSample: vectorLeaders.slice(0, 3),
        aeroSpecsFound: aeroSpecs.length > 0,
        aeroSpecsSample: aeroSpecs.slice(0, 4)
      };
    })()`);
    console.log('  Asymmetry Evaluation:', JSON.stringify(asymmetryEvaluation, null, 2));
    auditReport.criteriaResults.projectAsymmetry = asymmetryEvaluation;

    // Scroll further down to Aero-116 Flight Dossier
    await client.eval(`(() => {
      const aero = Array.from(document.querySelectorAll('h3')).find(el => (el.innerText || '').includes('Aero-116'));
      if (aero) aero.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('desktop_04_fleet_aero116_panoramic.png'));

    // Scroll to Telemetry Core (Section 2 - Warm Ivory Paper Spread)
    await client.eval(`(() => {
      const text = Array.from(document.querySelectorAll('div')).find(el => (el.innerText || '').includes('IEEE TRANSACTIONS ON REAL-TIME CONTROL SYSTEMS'));
      if (text) text.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('desktop_05_telemetry_warm_ivory_spread.png'));

    // Check Criterion 3: Dual-Tone Rhythmic Palette
    console.log('\n[CRITERION 3: DUAL-TONE RHYTHMIC PALETTE]');
    const paletteRhythm = await client.eval(`(() => {
      const sections = [];
      
      // Hero
      const hero = document.getElementById('hero-scene');
      if (hero) {
        sections.push({ name: 'Hero', bg: window.getComputedStyle(hero).backgroundColor });
      }

      // Fleet Architecture (Portals Section 1)
      const portals = document.getElementById('portals');
      if (portals) {
        const darkFleet = portals.children[0];
        if (darkFleet) {
          sections.push({
            name: 'Fleet Architecture',
            bg: window.getComputedStyle(darkFleet).backgroundColor,
            color: window.getComputedStyle(darkFleet).color
          });
        }
        
        // Telemetry Core (Warm Ivory Paper)
        const warmPaper = portals.children[1];
        if (warmPaper) {
          sections.push({
            name: 'Telemetry Core (Warm Paper)',
            bg: window.getComputedStyle(warmPaper).backgroundColor,
            color: window.getComputedStyle(warmPaper).color,
            borderColor: window.getComputedStyle(warmPaper).borderColor
          });
        }

        // Championship Chronicle (Dark Architectural)
        const darkArena = portals.children[2];
        if (darkArena) {
          sections.push({
            name: 'Championship Chronicle',
            bg: window.getComputedStyle(darkArena).backgroundColor,
            color: window.getComputedStyle(darkArena).color
          });
        }
      }

      // Cadre Sections
      const cadre = document.getElementById('cadre');
      if (cadre) {
        const cadrePart1 = cadre.children[0];
        const cadrePart2 = cadre.children[1];
        if (cadrePart1) {
          sections.push({
            name: 'Cadre Directorate (Dark)',
            bg: window.getComputedStyle(cadrePart1).backgroundColor,
            color: window.getComputedStyle(cadrePart1).color
          });
        }
        if (cadrePart2) {
          sections.push({
            name: 'Cadre Recruitment (Warm Paper)',
            bg: window.getComputedStyle(cadrePart2).backgroundColor,
            color: window.getComputedStyle(cadrePart2).color
          });
        }
      }

      const footer = document.querySelector('footer');
      if (footer) {
        sections.push({
          name: 'Footer',
          bg: window.getComputedStyle(footer).backgroundColor,
          color: window.getComputedStyle(footer).color
        });
      }

      return sections;
    })()`);
    console.log('  Rhythmic Palette Progression:', JSON.stringify(paletteRhythm, null, 2));
    auditReport.criteriaResults.dualTonePalette = paletteRhythm;

    // Scroll to Championship Chronicle
    await client.eval(`(() => {
      const chronicle = Array.from(document.querySelectorAll('h2')).find(el => (el.innerText || '').includes('Championship Chronicle'));
      if (chronicle) chronicle.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('desktop_06_championship_chronicle.png'));

    // Scroll to Cadre: Swiss Tabular Directorate
    await client.eval(`(() => {
      const cadre = document.getElementById('cadre');
      if (cadre) cadre.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('desktop_07_cadre_directorate_table.png'));

    // Scroll to Cadre: Recruitment Warm Paper Banner
    await client.eval(`(() => {
      const banner = Array.from(document.querySelectorAll('h3')).find(el => (el.innerText || '').includes('JOIN THE FOUNDRY'));
      if (banner) banner.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('desktop_08_cadre_recruitment_banner.png'));

    // Scroll to Colophon Footer
    await client.eval(`window.scrollTo(0, document.body.scrollHeight);`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('desktop_09_institutional_colophon_footer.png'));

    // Check Criterion 4: Button Objects Inspection (.btn-actuator, .btn-stamp, .btn-toggle, .btn-folio)
    console.log('\n[CRITERION 4: BUTTON OBJECTS TACTILITY EVALUATION]');
    const buttonObjectsEvaluation = await client.eval(`(() => {
      const getBtnInfo = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const cs = window.getComputedStyle(el);
        return {
          selector: sel,
          text: el.innerText.trim(),
          backgroundColor: cs.backgroundColor,
          color: cs.color,
          border: cs.border,
          boxShadow: cs.boxShadow,
          borderRadius: cs.borderRadius,
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
          textTransform: cs.textTransform,
          cursor: cs.cursor
        };
      };

      return {
        btnActuator: getBtnInfo('.btn-actuator'),
        btnStamp: getBtnInfo('.btn-stamp'),
        btnToggle: getBtnInfo('.btn-toggle'),
        btnFolio: getBtnInfo('.btn-folio')
      };
    })()`);
    console.log('  Button Objects Computed Properties:', JSON.stringify(buttonObjectsEvaluation, null, 2));
    auditReport.criteriaResults.buttonObjects = buttonObjectsEvaluation;

    // Check Criterion 6 & 7: Maximalism vs Clutter & Technical Integrity
    console.log('\n[CRITERION 6 & 7: TECHNICAL INTEGRITY & MAXIMALISM EVALUATION]');
    const technicalIntegrity = await client.eval(`(() => {
      const bodyText = document.body.innerText;
      
      const realSIUnits = [
        'kJ', 'RPM', 'kg', 'mm', 'MHz', 'µs', 'Hz', 'km/h', 'rad/s', 'V', 'A', 'MPa'
      ].map(u => ({ unit: u, present: bodyText.includes(u) }));

      const technicalKeywords = [
        'Hardox 500', 'ATmega328P', 'Timer1 CTC', 'VESC', 'ArduPilot', 'Room B-321', 'VNRVJIET',
        'ExpressLRS', 'Q8.8', 'SolidWorks FEA', 'Pixhawk 6C'
      ].map(k => ({ keyword: k, present: bodyText.includes(k) }));

      // Check absence of fake slashes / random fake HUD boxes / lorem ipsum
      const hasLorem = bodyText.toLowerCase().includes('lorem ipsum');
      const hasFakeDumps = bodyText.includes('ERR_NULL_POINTER_EXCEPTION') || bodyText.includes('0xDEADBEEF');

      return {
        realSIUnits,
        technicalKeywords,
        hasLorem,
        hasFakeDumps
      };
    })()`);
    console.log('  Technical Integrity Metrics:', JSON.stringify(technicalIntegrity, null, 2));
    auditReport.criteriaResults.technicalIntegrity = technicalIntegrity;

    // Check Criterion 8: Hero Integration
    console.log('\n[CRITERION 8: HERO INTEGRATION EVALUATION]');
    const heroIntegration = await client.eval(`(() => {
      const hero = document.getElementById('hero-scene');
      const canvas = document.getElementById('robot-scrub-canvas');
      const headline = document.getElementById('phase-c-title');
      const portals = document.getElementById('portals');

      return {
        hasHero: !!hero,
        hasCanvas: !!canvas,
        hasHeadline: !!headline,
        hasPortals: !!portals,
        heroHeight: hero ? hero.offsetHeight : 0,
        canvasActiveFrame: canvas ? canvas.getAttribute('data-active-frame') : null
      };
    })()`);
    console.log('  Hero Integration Stats:', JSON.stringify(heroIntegration, null, 2));
    auditReport.criteriaResults.heroIntegration = heroIntegration;

    // Navigate to other pages for full screenshot capture
    console.log('\n--- CAPTURING SECONDARY ROUTES ON DESKTOP ---');
    const secondaryPages = [
      { route: '/arsenal', file: 'desktop_10_arsenal.png' },
      { route: '/telemetry', file: 'desktop_11_telemetry.png' },
      { route: '/arena', file: 'desktop_12_arena.png' },
      { route: '/cadre-intake', file: 'desktop_13_cadre_intake.png' },
      { route: '/legal', file: 'desktop_14_legal.png' },
      { route: '/login', file: 'desktop_15_login.png' },
      { route: '/interaction-test', file: 'desktop_16_interaction_test.png' }
    ];

    for (const page of secondaryPages) {
      await client.navigate('http://localhost:3000' + page.route);
      await new Promise(r => setTimeout(r, 1000));
      auditReport.screenshots.push(await client.captureScreenshot(page.file));
    }

    // =========================================================================
    // SECTION B: CRITERION 9 — INTERACTIVE TILT & SPOTLIGHT VERIFICATION
    // =========================================================================
    console.log('\n================================================================');
    console.log('  CRITERION 9: INTERACTIVE TILT & SPOTLIGHT DYNAMICS            ');
    console.log('================================================================\n');

    await client.navigate('http://localhost:3000/interaction-test');
    await new Promise(r => setTimeout(r, 1000));

    // Measure resting transform
    const tiltCardBefore = await client.eval(`(() => {
      const el = document.getElementById('wrapper-tilt-card-link')?.querySelector('[data-tilt-container="true"]');
      if (!el) return null;
      return {
        transform: el.style.transform || window.getComputedStyle(el).transform,
        willChange: el.style.willChange
      };
    })()`);
    console.log('  Tilt Card Resting State:', tiltCardBefore);

    // Simulate pointer move into card (hover at 80% X, 80% Y)
    const pointerMoveResult = await client.eval(`(() => {
      const container = document.getElementById('wrapper-tilt-card-link')?.querySelector('[data-tilt-container="true"]');
      if (!container) return { success: false, reason: 'Container not found' };

      const rect = container.getBoundingClientRect();
      const clientX = rect.left + rect.width * 0.85;
      const clientY = rect.top + rect.height * 0.85;

      container.dispatchEvent(new PointerEvent('pointerenter', { clientX, clientY, bubbles: true }));
      container.dispatchEvent(new PointerEvent('pointermove', { clientX, clientY, bubbles: true }));

      return { success: true, rect: { width: rect.width, height: rect.height } };
    })()`);
    await new Promise(r => setTimeout(r, 350));

    const tiltCardHovered = await client.eval(`(() => {
      const el = document.getElementById('wrapper-tilt-card-link')?.querySelector('[data-tilt-container="true"]');
      const spotlight = document.getElementById('wrapper-tilt-card-link')?.querySelector('[data-clipped-circle-spotlight="true"]');
      if (!el) return null;
      return {
        transform: el.style.transform,
        spotlightVisible: spotlight ? spotlight.style.transform : null,
        spotlightOpacity: spotlight ? window.getComputedStyle(spotlight).opacity : null
      };
    })()`);
    console.log('  Tilt Card Active Hover State:', tiltCardHovered);

    // Simulate pointer leave (glide back to baseline)
    await client.eval(`(() => {
      const container = document.getElementById('wrapper-tilt-card-link')?.querySelector('[data-tilt-container="true"]');
      if (container) {
        container.dispatchEvent(new PointerEvent('pointerleave', { bubbles: true }));
      }
    })()`);
    await new Promise(r => setTimeout(r, 500));

    const tiltCardReset = await client.eval(`(() => {
      const el = document.getElementById('wrapper-tilt-card-link')?.querySelector('[data-tilt-container="true"]');
      if (!el) return null;
      return {
        transform: el.style.transform,
      };
    })()`);
    console.log('  Tilt Card Reset State (Post-Leave):', tiltCardReset);

    auditReport.criteriaResults.tiltAndSpotlight = {
      resting: tiltCardBefore,
      hovered: tiltCardHovered,
      reset: tiltCardReset
    };

    // Inspect All 4 Button Objects on /interaction-test
    const fullButtonsAudit = await client.eval(`(() => {
      const getBtnInfo = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const cs = window.getComputedStyle(el);
        return {
          selector: sel,
          text: el.innerText.trim(),
          backgroundColor: cs.backgroundColor,
          color: cs.color,
          border: cs.border,
          boxShadow: cs.boxShadow,
          borderRadius: cs.borderRadius,
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
          letterSpacing: cs.letterSpacing,
          textTransform: cs.textTransform,
          cursor: cs.cursor
        };
      };

      return {
        btnActuator: getBtnInfo('#test-btn-actuator') || getBtnInfo('.btn-actuator'),
        btnStamp: getBtnInfo('#test-btn-stamp') || getBtnInfo('.btn-stamp'),
        btnToggle: getBtnInfo('#test-btn-toggle') || getBtnInfo('.btn-toggle'),
        btnFolio: getBtnInfo('#test-btn-folio') || getBtnInfo('.btn-folio')
      };
    })()`);
    auditReport.criteriaResults.buttonObjects = fullButtonsAudit;
    console.log('  All 4 Tactile Button Objects Evaluated:', JSON.stringify(fullButtonsAudit, null, 2));

    // =========================================================================
    // SECTION C: MOBILE VIEWPORT AUDIT (390 x 844 — iPhone 14 / Modern Standard)
    // =========================================================================
    console.log('\n================================================================');
    console.log('  MOBILE VIEWPORT AUDIT (390 x 844)                             ');
    console.log('================================================================\n');

    await client.setViewport(390, 844, true, 2);
    await client.navigate('http://localhost:3000');
    await new Promise(r => setTimeout(r, 2000));

    // Capture Mobile Home Top
    auditReport.screenshots.push(await client.captureScreenshot('mobile_01_home_top.png'));

    // Check for Horizontal Scroll / Overflow on Mobile
    const mobileOverflowCheck = await client.eval(`(() => {
      const docWidth = document.documentElement.offsetWidth;
      const scrollWidth = document.documentElement.scrollWidth;
      const bodyWidth = document.body.offsetWidth;
      const bodyScrollWidth = document.body.scrollWidth;

      const overflowingElements = [];
      document.querySelectorAll('*').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.right > window.innerWidth + 1) {
          overflowingElements.push({
            tagName: el.tagName,
            className: (el.className || '').toString().slice(0, 60),
            right: rect.right,
            windowWidth: window.innerWidth
          });
        }
      });

      return {
        docWidth,
        scrollWidth,
        bodyWidth,
        bodyScrollWidth,
        hasHorizontalOverflow: scrollWidth > window.innerWidth || bodyScrollWidth > window.innerWidth,
        overflowingElementsCount: overflowingElements.length,
        overflowingSample: overflowingElements.slice(0, 5)
      };
    })()`);
    console.log('  Mobile Horizontal Overflow Check:', JSON.stringify(mobileOverflowCheck, null, 2));
    auditReport.criteriaResults.mobileOverflow = mobileOverflowCheck;

    // Scroll to Portals on Mobile
    await client.eval(`(() => {
      const portals = document.getElementById('portals');
      if (portals) portals.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('mobile_02_portals_fleet.png'));

    // Scroll to Telemetry Core on Mobile
    await client.eval(`(() => {
      const warmPaper = document.getElementById('portals')?.children[1];
      if (warmPaper) warmPaper.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('mobile_03_telemetry_paper.png'));

    // Scroll to Cadre on Mobile
    await client.eval(`(() => {
      const cadre = document.getElementById('cadre');
      if (cadre) cadre.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('mobile_04_cadre_mobile.png'));

    // Open Mobile Drawer Menu and capture screenshot
    const mobileDrawer = await client.eval(`(() => {
      const menuBtn = document.querySelector('button[aria-label*="Navigation Menu" i]');
      if (menuBtn) {
        menuBtn.click();
        return true;
      }
      return false;
    })()`);
    await new Promise(r => setTimeout(r, 600));
    auditReport.screenshots.push(await client.captureScreenshot('mobile_05_navigation_drawer.png'));

    // Close Mobile Drawer
    await client.eval(`(() => {
      const closeBtn = document.querySelector('button[aria-label*="Close" i]') || document.querySelector('button[aria-label*="Navigation Menu" i]');
      if (closeBtn) closeBtn.click();
    })()`);
    await new Promise(r => setTimeout(r, 300));

    // Capture Mobile Secondary Pages
    const mobilePages = [
      { route: '/arsenal', file: 'mobile_06_arsenal.png' },
      { route: '/telemetry', file: 'mobile_07_telemetry.png' },
      { route: '/arena', file: 'mobile_08_arena.png' },
      { route: '/cadre-intake', file: 'mobile_09_cadre_intake.png' }
    ];

    for (const mp of mobilePages) {
      await client.navigate('http://localhost:3000' + mp.route);
      await new Promise(r => setTimeout(r, 800));
      auditReport.screenshots.push(await client.captureScreenshot(mp.file));
    }

    // =========================================================================
    // SECTION D: CONSOLE LOGS & SUMMARY EVALUATION
    // =========================================================================
    console.log('\n================================================================');
    console.log('  CONSOLE LOGS & FINAL RUNTIME DIAGNOSTICS                      ');
    console.log('================================================================\n');

    auditReport.consoleErrorsCount = client.consoleErrors.length;
    auditReport.consoleErrors = client.consoleErrors;
    auditReport.consoleWarningsCount = client.consoleWarnings.length;
    auditReport.consoleWarnings = client.consoleWarnings;

    console.log(`  Total Console Errors Captured: ${client.consoleErrors.length}`);
    if (client.consoleErrors.length > 0) {
      console.error('  Console Errors:', client.consoleErrors);
    } else {
      console.log('  ✓ ZERO console errors detected during entire audit workflow!');
    }

    // Determine Final Verdict
    const allRoutesOk = Object.values(auditReport.routesChecked).every(r => r.status === 200);
    const zeroErrors = client.consoleErrors.length === 0;
    const noMobileOverflow = !mobileOverflowCheck.hasHorizontalOverflow;
    const headlinesOk = !!headlinesCheck.heroHeadline && !!headlinesCheck.fleetArchitecture && !!headlinesCheck.theCadre;
    const asymmetryOk = asymmetryEvaluation.hasTitan60 && asymmetryEvaluation.hasAero116 && !!asymmetryEvaluation.kjMetricStyle;

    if (allRoutesOk && zeroErrors && noMobileOverflow && headlinesOk && asymmetryOk) {
      auditReport.overallVerdict = 'PASS';
    } else {
      auditReport.overallVerdict = 'FAIL';
    }

    console.log(`\nOVERALL AUDIT VERDICT: [${auditReport.overallVerdict}]`);

    // Write audit summary to disk
    const reportPath = path.join(__dirname, 'visual_qa_report.json');
    fs.writeFileSync(reportPath, JSON.stringify(auditReport, null, 2));
    console.log(`Saved comprehensive JSON audit report to: ${reportPath}`);

  } finally {
    if (ws) ws.close();
    chrome.kill('SIGTERM');
  }
}

runVisualQAAudit().catch(err => {
  console.error('\n❌ AUDIT SCRIPT FAILED:', err);
  process.exit(1);
});
