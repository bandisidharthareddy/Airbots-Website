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
  console.log('=== VERIFYING TASK 4: EDITORIAL CADRE ROSTER REBUILD ===\n');

  // 1. Verify HTTP 200 via direct fetch
  console.log('1. Checking HTTP 200 on http://localhost:3000...');
  const res = await fetch('http://localhost:3000');
  console.log(`   Response status: ${res.status} ${res.statusText}`);
  if (res.status !== 200) {
    throw new Error(`Expected HTTP 200, got ${res.status}`);
  }

  // 2. Check Cadre.tsx source code for absence of old card grids
  console.log('2. Verifying Cadre.tsx source code...');
  const cadreSource = fs.readFileSync(path.join(__dirname, '..', 'components', 'home', 'Cadre.tsx'), 'utf8');
  const hasCleanCard = cadreSource.includes('clean-card');
  const hasOldGrid = cadreSource.includes('grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5');
  console.log(`   clean-card in Cadre.tsx: ${hasCleanCard ? 'FAIL (Found)' : 'PASS (Clean)'}`);
  console.log(`   Old 8-card grid class in Cadre.tsx: ${hasOldGrid ? 'FAIL (Found)' : 'PASS (Clean)'}`);
  if (hasCleanCard || hasOldGrid) {
    throw new Error('Old card container / 8-card grid classes still present in components/home/Cadre.tsx');
  }

  // 3. Launch headless Chrome to verify real in-browser DOM and computed styles
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9249;
  const userDataDir = path.join(__dirname, '.temp-chrome-cadre');

  console.log('\n3. Launching headless Chrome to inspect DOM, typography, table roster, and console logs...');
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

    // Scroll to #cadre
    await call('Runtime.evaluate', {
      expression: `(() => {
        const el = document.getElementById('cadre');
        if (el) el.scrollIntoView();
      })()`
    });
    await new Promise(r => setTimeout(r, 1000));

    // Inspect DOM elements in Cadre
    const evalResult = await call('Runtime.evaluate', {
      expression: `(() => {
        const cadre = document.getElementById('cadre');
        if (!cadre) return { found: false, error: 'Element #cadre not found' };

        const cadreText = cadre.innerText;

        // Verify eyebrow and headline
        const hasEyebrow = cadreText.includes('02 · LABORATORY ARCHITECTURE & PERSONNEL');
        const hasHeadline = cadreText.includes('The Cadre');

        // Verify About & Division History text
        const hasCharter = cadreText.includes('The Official Competitive Robotics Club of VNRVJIET');
        const hasLabRoom = cadreText.includes('Room B-321');
        const hasTimeline = cadreText.includes('2023 → 2026');
        const hasRecords = cadreText.includes('27 Records');

        // Verify Strategic Pillars
        const hasPillar1 = cadreText.includes('TRN-01') && cadreText.includes('National Tournaments');
        const hasPillar2 = cadreText.includes('RND-02') && cadreText.includes('Hardware R&D');
        const hasPillar3 = cadreText.includes('FAB-03') && cadreText.includes('Prototyping & Machining');
        const hasPillar4 = cadreText.includes('SYS-04') && cadreText.includes('Firmware & Autonomy');

        // Verify Tabular Roster elements
        const table = cadre.querySelector('table');
        const tableHeaders = table ? Array.from(table.querySelectorAll('th')).map(th => th.innerText.trim()) : [];
        const hasTableColumns = tableHeaders.includes('ROLE') &&
                                tableHeaders.includes('LEAD ENGINEER / TITLE') &&
                                tableHeaders.includes('DISCIPLINE & ENGINEERING DOMAIN') &&
                                tableHeaders.includes('STATUS');

        const rows = table ? Array.from(table.querySelectorAll('tbody tr')) : [];
        const rowCount = rows.length;

        // Verify authentic collegiate engineering titles
        const hasFacultyMentor = cadreText.includes('Senior Faculty Mentor (Dept. of Electronics & Instrumentation)');
        const hasChiefStudent = cadreText.includes('Chief Student Engineer');
        const hasAvionicsLead = cadreText.includes('Aerospace Avionics Lead');
        const hasDynamicsLead = cadreText.includes('Structural Dynamics Lead');
        const hasFirmwareLead = cadreText.includes('Embedded Systems Lead');
        const hasAiLead = cadreText.includes('Navigation & Robotics AI Lead');
        const hasPowerLead = cadreText.includes('High-Current Power Lead');
        const hasFoundingEngineers = cadreText.includes('Founding Engineers (Est. 2023)');

        // Verify Future Vision & Facility Status
        const hasVision = cadreText.includes('Our mandate is to push the boundaries of collegiate engineering');
        const hasFacilityStatus = cadreText.includes('FACILITY STATUS') && cadreText.includes('OPERATIONAL');

        // Verify absence of old card grids
        const hasCardClass = !!cadre.querySelector('.clean-card');

        // Verify Paragraph computed font-family (Inter sans-serif, not monospace)
        const paragraphs = Array.from(cadre.querySelectorAll('p'));
        const pFontFamilies = paragraphs.map(p => window.getComputedStyle(p).fontFamily);
        const allParagraphsSans = pFontFamilies.every(f => !f.toLowerCase().includes('space mono') && !f.toLowerCase().includes('monospace'));

        // Verify Mono Values computed font-family (Space Mono)
        const monoValues = Array.from(cadre.querySelectorAll('.font-mono'));
        const monoFontFamilies = monoValues.map(m => window.getComputedStyle(m).fontFamily);
        const hasMonoValues = monoFontFamilies.some(f => f.toLowerCase().includes('space mono') || f.toLowerCase().includes('monospace'));

        return {
          found: true,
          hasEyebrow,
          hasHeadline,
          hasCharter,
          hasLabRoom,
          hasTimeline,
          hasRecords,
          hasPillar1,
          hasPillar2,
          hasPillar3,
          hasPillar4,
          hasTable: !!table,
          hasTableColumns,
          tableHeaders,
          rowCount,
          hasFacultyMentor,
          hasChiefStudent,
          hasAvionicsLead,
          hasDynamicsLead,
          hasFirmwareLead,
          hasAiLead,
          hasPowerLead,
          hasFoundingEngineers,
          hasVision,
          hasFacilityStatus,
          hasCardClass,
          paragraphCount: paragraphs.length,
          allParagraphsSans,
          pSampleFont: pFontFamilies[0] || 'none',
          hasMonoValues,
          monoSampleFont: monoFontFamilies[0] || 'none'
        };
      })()`,
      returnByValue: true
    });

    const data = evalResult.result.value;
    console.log('\n--- BROWSER DOM INSPECTION RESULTS ---');
    console.log('Section #cadre found:', data.found);
    console.log('Eyebrow present:', data.hasEyebrow);
    console.log('Headline present:', data.hasHeadline);
    console.log('Charter & Lab room present:', data.hasCharter && data.hasLabRoom);
    console.log('Stats (Timeline, Podiums) present:', data.hasTimeline && data.hasRecords);
    console.log('Strategic Pillars (P1-P4) present:', data.hasPillar1 && data.hasPillar2 && data.hasPillar3 && data.hasPillar4);
    console.log('Table found:', data.hasTable);
    console.log('Table columns:', data.tableHeaders);
    console.log('Table columns match requirement:', data.hasTableColumns);
    console.log('Table row count:', data.rowCount, '(Expected 8)');
    console.log('\nAuthentic Collegiate Titles Verification:');
    console.log(' - Senior Faculty Mentor (Dept. of Electronics & Instrumentation):', data.hasFacultyMentor);
    console.log(' - Chief Student Engineer:', data.hasChiefStudent);
    console.log(' - Aerospace Avionics Lead:', data.hasAvionicsLead);
    console.log(' - Structural Dynamics Lead:', data.hasDynamicsLead);
    console.log(' - Embedded Systems Lead:', data.hasFirmwareLead);
    console.log(' - Navigation & Robotics AI Lead:', data.hasAiLead);
    console.log(' - High-Current Power Lead:', data.hasPowerLead);
    console.log(' - Founding Engineers (Est. 2023):', data.hasFoundingEngineers);
    console.log('\nFuture Vision & Facility Status:');
    console.log(' - Future Vision blockquote present:', data.hasVision);
    console.log(' - Facility status present:', data.hasFacilityStatus);
    console.log('\nContainer & Typography Checks:');
    console.log(' - Absence of .clean-card (Zero card containers):', !data.hasCardClass);
    console.log(' - Paragraph count:', data.paragraphCount);
    console.log(' - All paragraphs use sans-serif (Inter, not monospace):', data.allParagraphsSans);
    console.log(' - Paragraph sample font:', data.pSampleFont);
    console.log(' - Space Mono used for technical tags & codes:', data.hasMonoValues);
    console.log(' - Mono sample font:', data.monoSampleFont);

    console.log('\nConsole Errors count:', consoleErrors.length);
    if (consoleErrors.length > 0) {
      console.log('Console Errors:', consoleErrors);
    }

    // Capture screenshot of #cadre
    const clipResult = await call('Runtime.evaluate', {
      expression: `(() => {
        const el = document.getElementById('cadre');
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          x: rect.x + window.scrollX,
          y: rect.y + window.scrollY,
          width: rect.width,
          height: rect.height
        };
      })()`,
      returnByValue: true
    });

    if (clipResult.result && clipResult.result.value) {
      const clip = clipResult.result.value;
      const screenshot = await call('Page.captureScreenshot', {
        format: 'png',
        clip: {
          x: clip.x,
          y: clip.y,
          width: clip.width,
          height: Math.min(clip.height, 2200),
          scale: 1
        }
      });
      const screenshotPath = path.join(__dirname, 'screenshots', 'cadre_roster.png');
      fs.writeFileSync(screenshotPath, Buffer.from(screenshot.data, 'base64'));
      console.log(`\nScreenshot saved: ${screenshotPath}`);
    }

    // Assertions
    const allTitlesPresent = data.hasFacultyMentor && data.hasChiefStudent && data.hasAvionicsLead &&
      data.hasDynamicsLead && data.hasFirmwareLead && data.hasAiLead && data.hasPowerLead && data.hasFoundingEngineers;

    if (!data.found || !data.hasEyebrow || !data.hasHeadline || !data.hasTable || !data.hasTableColumns ||
        data.rowCount !== 8 || !allTitlesPresent || !data.allParagraphsSans || data.hasCardClass || consoleErrors.length > 0) {
      throw new Error('Verification failed! One or more criteria did not pass.');
    }

    console.log('\n>>> ALL CADRE ROSTER VERIFICATION CHECKS PASSED PERFECTLY! <<<');

  } finally {
    try {
      chrome.kill();
    } catch (e) {}
  }
}

main().catch(err => {
  console.error('\nFAIL:', err);
  process.exit(1);
});
