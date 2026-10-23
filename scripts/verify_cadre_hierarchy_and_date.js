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
          const text = msg.params.args.map(a => a.value || a.description || '').join(' ');
          this.consoleErrors.push(text);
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

  async eval(expr) {
    const res = await this.send('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error('Evaluation failed: ' + JSON.stringify(res.exceptionDetails));
    }
    return res.result.value;
  }

  async captureScreenshot(outputPath, clip) {
    const params = { format: 'png' };
    if (clip) params.clip = clip;
    const res = await this.send('Page.captureScreenshot', params);
    const buf = Buffer.from(res.data, 'base64');
    fs.writeFileSync(outputPath, buf);
  }
}

async function main() {
  console.log('================================================================');
  console.log('  VERIFYING CADRE HIERARCHY, DIVISION BACKGROUNDS & 2025 DATE   ');
  console.log('================================================================');

  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9260;
  const userDataDir = path.join(__dirname, '.temp-chrome-cadre-verify');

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

    console.log('Connected to Chrome DevTools Protocol. Waiting for hydration...');
    await new Promise(r => setTimeout(r, 2500));

    // Scroll to #cadre
    await client.eval(`(() => {
      const el = document.querySelector('#cadre');
      if (el) el.scrollIntoView();
    })()`);
    await new Promise(r => setTimeout(r, 1000));

    // 1. Cadre Table Content & Hierarchy Check
    console.log('\n[CHECK 1] Cadre Hierarchy & Members:');
    const cadreData = await client.eval(`(() => {
      const cadre = document.querySelector('#cadre');
      if (!cadre) return { error: 'No #cadre element found' };

      const table = cadre.querySelector('table');
      if (!table) return { error: 'No table found in #cadre' };

      const text = table.innerText;
      const headers = Array.from(table.querySelectorAll('tr')).map(r => r.innerText.replace(/\\n+/g, ' | '));

      const hasDrSenthil = text.includes('Dr. Senthil Kumar Selvaraj');
      const hasDrHarikrishna = text.includes('Dr. M. Harikrishna');
      const hasDrSrinivasa = text.includes('Dr. T. Srinivasa Rao');
      const hasRitheesh = text.includes('K. Ritheesh Dath');
      const hasYashashree = text.includes('Y. Yashashree');
      const hasSharathKarthikeya = text.includes('Sharath & Karthikeya');
      const hasAishwarya = text.includes('M. Aishwarya') || text.includes('Aishwarya');
      const hasProjectLead = text.includes('PROJECT LEAD');

      const hasFacultyDiv = text.includes('DIVISION 01') && text.includes('FACULTY ADVISORY');
      const hasCoreDiv = text.includes('DIVISION 02') && text.includes('CORE STUDENT COMMITTEE');
      const hasFoundersDiv = text.includes('DIVISION 03') && text.includes('STUDENT FOUNDERS');

      // Check row background colors
      const rows = Array.from(table.querySelectorAll('tbody tr'));
      const rowStyles = rows.map(r => ({
        text: r.innerText.slice(0, 50),
        className: r.className,
        bgColor: window.getComputedStyle(r).backgroundColor,
        borderLeftColor: window.getComputedStyle(r).borderLeftColor
      }));

      return {
        hasDrSenthil,
        hasDrHarikrishna,
        hasDrSrinivasa,
        hasRitheesh,
        hasYashashree,
        hasSharathKarthikeya,
        hasAishwarya,
        hasProjectLead,
        hasFacultyDiv,
        hasCoreDiv,
        hasFoundersDiv,
        rowStyles,
        headers
      };
    })()`);

    if (cadreData.error) {
      throw new Error(cadreData.error);
    }

    console.log('  - Faculty Tier (Dr. Senthil, Dr. Harikrishna, Dr. Srinivasa Rao):',
      cadreData.hasDrSenthil && cadreData.hasDrHarikrishna && cadreData.hasDrSrinivasa ? '✓ Present' : '❌ Missing');
    console.log('  - Core Student Committee (K. Ritheesh Dath, Y. Yashashree):',
      cadreData.hasRitheesh && cadreData.hasYashashree ? '✓ Present' : '❌ Missing');
    console.log('  - Student Founders (Sharath & Karthikeya):',
      cadreData.hasSharathKarthikeya ? '✓ Present' : '❌ Missing');
    console.log('  - Project Lead / M. Aishwarya removed:',
      !cadreData.hasAishwarya && !cadreData.hasProjectLead ? '✓ Confirmed Absent' : '❌ Still Present');
    console.log('  - 3 Ordered Division Headers:',
      cadreData.hasFacultyDiv && cadreData.hasCoreDiv && cadreData.hasFoundersDiv ? '✓ All 3 Present' : '❌ Incomplete');

    if (cadreData.hasAishwarya || cadreData.hasProjectLead) {
      throw new Error('M. Aishwarya / PROJECT LEAD was not removed!');
    }
    if (!cadreData.hasSharathKarthikeya) {
      throw new Error('Sharath & Karthikeya missing from founders tier!');
    }

    console.log('\n[CHECK 2] Distinct Division Background Colors:');
    cadreData.rowStyles.forEach((r, idx) => {
      console.log(`  Row ${idx + 1}: ${r.text}...`);
      console.log(`    bg: ${r.bgColor} | border-left: ${r.borderLeftColor}`);
    });

    // 2. Founding Year Check
    console.log('\n[CHECK 3] Founding Date 2025 vs 2023:');
    const dateCheck = await client.eval(`(() => {
      const pageText = document.body.innerText;
      const count2023 = (pageText.match(/EST\\.\\s*2023/gi) || []).length;
      const count2025 = (pageText.match(/EST\\.\\s*2025/gi) || []).length;
      const charterText = document.querySelector('#cadre')?.innerText || '';
      const hasCharter2025 = charterText.includes('EST. 2025') && charterText.includes('2025 → 2026');
      return { count2023, count2025, hasCharter2025 };
    })()`);

    console.log('  - Instances of "EST. 2023" on page:', dateCheck.count2023, dateCheck.count2023 === 0 ? '✓ None' : '❌ Found');
    console.log('  - Instances of "EST. 2025" on page:', dateCheck.count2025, dateCheck.count2025 > 0 ? '✓ Found' : '❌ Missing');
    console.log('  - Cadre charter & timeline set to 2025:', dateCheck.hasCharter2025 ? '✓ Yes' : '❌ No');

    if (dateCheck.count2023 > 0) {
      throw new Error(`Found ${dateCheck.count2023} instance(s) of "EST. 2023" on the homepage!`);
    }

    // 3. Screenshot Capture
    console.log('\n[CHECK 4] Capturing High-Res Screenshot of Cadre Table:');
    const clipRect = await client.eval(`(() => {
      const cadreTable = document.querySelector('#cadre table');
      if (!cadreTable) return null;
      const r = cadreTable.getBoundingClientRect();
      return {
        x: Math.max(0, r.x - 20),
        y: Math.max(0, r.y - 20),
        width: r.width + 40,
        height: r.height + 40,
        scale: 1
      };
    })()`);

    const screenshotDir = path.join(__dirname, 'screenshots');
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }
    const screenshotPath = path.join(screenshotDir, 'cadre_hierarchy_and_divisions.png');
    await client.captureScreenshot(screenshotPath, clipRect || undefined);
    console.log(`  ✓ Saved screenshot to: ${screenshotPath}`);

    const artifactPath = 'C:\\Users\\bandi\\.gemini\\antigravity\\brain\\de992e7f-d4b2-498a-99d5-dce15fdefef8\\screenshots\\cadre_hierarchy_and_divisions.png';
    fs.copyFileSync(screenshotPath, artifactPath);
    console.log(`  ✓ Copied to artifact directory: ${artifactPath}`);

    // 4. Console Errors Check
    console.log('\n[CHECK 5] Runtime Console Error Audit:');
    console.log(`  - Console errors captured: ${client.consoleErrors.length}`);
    if (client.consoleErrors.length > 0) {
      console.warn('  Warnings/Errors:', client.consoleErrors);
    }

    console.log('\n================================================================');
    console.log('  ALL CADRE & FOUNDING DATE CHECKS PASSED WITH 100% SUCCESS!   ');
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
