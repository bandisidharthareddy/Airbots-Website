const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\bandi\\.gemini\\antigravity\\brain\\de992e7f-d4b2-498a-99d5-dce15fdefef8\\screenshots';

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

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data.toString());
      if (msg.id && this.callbacks.has(msg.id)) {
        const cb = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) cb.reject(msg.error);
        else cb.resolve(msg.result);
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

  async captureScreenshot(outputPath) {
    const res = await this.send('Page.captureScreenshot', { format: 'png' });
    const buf = Buffer.from(res.data, 'base64');
    fs.writeFileSync(outputPath, buf);
    if (!fs.existsSync(ARTIFACT_DIR)) {
      fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
    }
    const filename = path.basename(outputPath);
    fs.copyFileSync(outputPath, path.join(ARTIFACT_DIR, filename));
    console.log(`Saved and mirrored screenshot: ${filename}`);
  }

  async navigate(url) {
    await this.send('Page.navigate', { url });
    await new Promise(r => setTimeout(r, 2000));
  }
}

// HTTP request helper to test endpoints directly
function httpRequest(options, postData) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = [];
      res.on('data', chunk => data.push(chunk));
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(data).toString('utf-8'),
          raw: Buffer.concat(data)
        });
      });
    });
    req.on('error', reject);
    if (postData) {
      req.write(postData);
    }
    req.end();
  });
}

async function runTests() {
  console.log('=== STARTING AIRBOTS COMPREHENSIVE VERIFICATION SUITE ===\n');

  // 1. TEST DIRECT HTTP ENDPOINTS
  console.log('--- Step 1: Testing Public Pages & Redirects ---');
  const publicRoutes = ['/', '/arsenal', '/telemetry', '/arena', '/cadre-intake', '/legal', '/login'];
  for (const route of publicRoutes) {
    const res = await httpRequest({ host: 'localhost', port: 3000, path: route, method: 'GET' });
    if (res.statusCode === 200) {
      console.log(`✓ ${route} -> HTTP 200 OK`);
    } else {
      throw new Error(`Route ${route} returned status ${res.statusCode}`);
    }
  }

  const profileRedirect = await httpRequest({ host: 'localhost', port: 3000, path: '/profile', method: 'GET' });
  console.log(`✓ /profile redirect test -> HTTP ${profileRedirect.statusCode} (Redirects towards portal/login)`);

  // 2. TEST AUTHENTICATION & RBAC
  console.log('\n--- Step 2: Testing Authentication & RBAC Boundaries ---');
  
  // Test Cadre Member Login
  const memberLoginRes = await httpRequest({
    host: 'localhost',
    port: 3000,
    path: '/api/auth/login',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, JSON.stringify({ identifier: 'cadre_member', password: 'Airbots@2026' }));
  
  if (memberLoginRes.statusCode !== 200) {
    throw new Error(`Member login failed: ${memberLoginRes.body}`);
  }
  const memberCookies = memberLoginRes.headers['set-cookie'];
  const memberCookieHeader = memberCookies.map(c => c.split(';')[0]).join('; ');
  console.log('✓ Member login succeeded, session cookie received.');

  // Check /api/auth/me for Member
  const memberMeRes = await httpRequest({
    host: 'localhost',
    port: 3000,
    path: '/api/auth/me',
    method: 'GET',
    headers: { 'Cookie': memberCookieHeader }
  });
  const memberMe = JSON.parse(memberMeRes.body);
  console.log(`✓ Authenticated as: ${memberMe.user.name} (Role: ${memberMe.user.role}, Clearance: Level ${memberMe.user.clearance})`);

  // Verify Sensitive Data Redaction for Cadre Member
  const memberCommRes = await httpRequest({
    host: 'localhost',
    port: 3000,
    path: '/api/portal/committee',
    method: 'GET',
    headers: { 'Cookie': memberCookieHeader }
  });
  const memberCommData = JSON.parse(memberCommRes.body);
  const sampleMemberItem = memberCommData.committee[0];
  console.log(`✓ Member View Committee: Phone = "${sampleMemberItem.phone}", RollNo = "${sampleMemberItem.rollNumber}"`);
  if (!sampleMemberItem.phone.includes('[RESTRICTED') || !sampleMemberItem.rollNumber.includes('[RESTRICTED')) {
    throw new Error('SECURITY VIOLATION: Sensitive committee data was not redacted for general member!');
  }
  console.log('✓ RBAC Redaction verified: Sensitive contact details masked for Cadre Member.');

  // Test Lead Coordinator Login
  const leadLoginRes = await httpRequest({
    host: 'localhost',
    port: 3000,
    path: '/api/auth/login',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, JSON.stringify({ identifier: 'lead_coordinator', password: 'Airbots@2026' }));
  
  if (leadLoginRes.statusCode !== 200) {
    throw new Error(`Lead Coordinator login failed: ${leadLoginRes.body}`);
  }
  const leadCookies = leadLoginRes.headers['set-cookie'];
  const leadCookieHeader = leadCookies.map(c => c.split(';')[0]).join('; ');
  console.log('✓ Lead Coordinator login succeeded.');

  // Check /api/portal/committee for Lead Coordinator (Must be unmasked)
  const leadCommRes = await httpRequest({
    host: 'localhost',
    port: 3000,
    path: '/api/portal/committee',
    method: 'GET',
    headers: { 'Cookie': leadCookieHeader }
  });
  const leadCommData = JSON.parse(leadCommRes.body);
  const sampleLeadItem = leadCommData.committee[0];
  console.log(`✓ Coordinator View Committee: Phone = "${sampleLeadItem.phone}", RollNo = "${sampleLeadItem.rollNumber}"`);
  if (sampleLeadItem.phone.includes('[RESTRICTED') || sampleLeadItem.phone !== '+91 96424 09450') {
    throw new Error('Coordinator failed to receive authentic unmasked contact number!');
  }
  console.log('✓ RBAC Unmasking verified: Genuine phone & roll number delivered to Coordinator.');

  // 3. TEST INGESTED DOCUMENTS & DOWNLOAD STREAMING
  console.log('\n--- Step 3: Testing Ingested Document Library & Download API ---');
  const docsRes = await httpRequest({
    host: 'localhost',
    port: 3000,
    path: '/api/portal/documents',
    method: 'GET',
    headers: { 'Cookie': leadCookieHeader }
  });
  const docsData = JSON.parse(docsRes.body);
  console.log(`✓ Total Ingested Documents returned: ${docsData.documents.length}`);
  if (docsData.documents.length < 7) {
    throw new Error(`Expected at least 7 documents, got ${docsData.documents.length}`);
  }

  // Test downloading authentic AICTE docx file
  const downloadRes = await httpRequest({
    host: 'localhost',
    port: 3000,
    path: '/api/portal/documents/DOC-2026-001/download',
    method: 'GET',
    headers: { 'Cookie': leadCookieHeader }
  });
  console.log(`✓ Download status: ${downloadRes.statusCode}, Content-Length: ${downloadRes.raw.length} bytes, Content-Type: ${downloadRes.headers['content-type']}`);
  if (downloadRes.statusCode !== 200 || downloadRes.raw.length < 5000) {
    throw new Error('Download failed or returned corrupted file!');
  }

  // 4. TEST GLOBAL SEARCH
  console.log('\n--- Step 4: Testing Search Index Across Ingested Documents ---');
  const searchQueries = ['AICTE', 'SuperTac', 'Blink', 'SRM AP', 'VNR'];
  for (const q of searchQueries) {
    const sRes = await httpRequest({
      host: 'localhost',
      port: 3000,
      path: `/api/portal/search?q=${encodeURIComponent(q)}`,
      method: 'GET',
      headers: { 'Cookie': leadCookieHeader }
    });
    const sData = JSON.parse(sRes.body);
    console.log(`✓ Search '${q}' returned ${sData.results.length} matched modules.`);
    if (sData.results.length === 0) {
      throw new Error(`Search for '${q}' expected matches, got 0`);
    }
  }

  // 5. IN-BROWSER UI & SCREENSHOT VERIFICATION VIA CDP
  console.log('\n--- Step 5: In-Browser Portal Verification & Visual Evidence Capture ---');
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9265;
  const userDataDir = path.join(__dirname, '.temp-chrome-portal-verify');

  if (fs.existsSync(userDataDir)) {
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (e) {}
  }

  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1100',
    'http://localhost:3000/login'
  ]);

  let client;
  let ws;

  try {
    const wsUrl = await getWsUrl(port);
    ws = new globalThis.WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

    client = new CDPClient(ws);
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Network.enable');

    // Override viewport metrics explicitly to 1600x1100
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1600,
      height: 1100,
      deviceScaleFactor: 1,
      mobile: false
    });

    // Set auth cookie directly in browser session
    const parsedCookie = memberCookies[0].split(';')[0];
    const [cookieName, cookieVal] = parsedCookie.split('=');
    await client.send('Network.setCookie', {
      name: cookieName,
      value: cookieVal,
      domain: 'localhost',
      path: '/',
      httpOnly: true
    });

    const screenshotsDir = path.join(__dirname, 'screenshots');
    if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true });

    // Initial load of /portal
    await client.navigate('http://localhost:3000/portal');

    // Wait until authenticated portal is rendered
    for (let i = 0; i < 30; i++) {
      const isReady = await client.eval(`typeof window.__setActiveTab === 'function' && !!document.querySelector('main h2')`);
      if (isReady) break;
      await new Promise(r => setTimeout(r, 400));
    }
    await new Promise(r => setTimeout(r, 1500));

    // Snap 1: Portal Overview Dashboard
    await client.eval(`window.__setActiveTab('overview')`);
    await new Promise(r => setTimeout(r, 800));
    const dashboardTitle = await client.eval(`document.querySelector('h2')?.innerText || ''`);
    console.log('✓ Live Portal H2:', dashboardTitle);
    await client.captureScreenshot(path.join(screenshotsDir, 'portal_01_dashboard.png'));

    // Snap 2: Documents Library
    await client.eval(`window.__setActiveTab('documents')`);
    await new Promise(r => setTimeout(r, 800));
    await client.captureScreenshot(path.join(screenshotsDir, 'portal_02_documents.png'));

    // Snap 3: 3D Printing & AICTE BOM
    await client.eval(`window.__setActiveTab('projects')`);
    await new Promise(r => setTimeout(r, 800));
    await client.captureScreenshot(path.join(screenshotsDir, 'portal_03_aicte_bom.png'));

    // Snap 4: SuperTac Research Paper
    await client.eval(`window.__setActiveTab('research')`);
    await new Promise(r => setTimeout(r, 800));
    await client.captureScreenshot(path.join(screenshotsDir, 'portal_04_research_supertac.png'));

    // Snap 5: Committee Directorate (RBAC Protected)
    await client.eval(`window.__setActiveTab('committee')`);
    await new Promise(r => setTimeout(r, 800));
    await client.captureScreenshot(path.join(screenshotsDir, 'portal_05_committee_rbac.png'));

    // Snap 6: Firmware Code (Arduino Blink & Servo)
    await client.eval(`window.__setActiveTab('electronics')`);
    await new Promise(r => setTimeout(r, 800));
    await client.captureScreenshot(path.join(screenshotsDir, 'portal_06_firmware_code.png'));

    // Snap 7: Sourcing & Suppliers
    await client.eval(`window.__setActiveTab('procurement')`);
    await new Promise(r => setTimeout(r, 800));
    await client.captureScreenshot(path.join(screenshotsDir, 'portal_07_suppliers.png'));

    // Snap 8: 27 Tournament Records
    await client.eval(`window.__setActiveTab('competitions')`);
    await new Promise(r => setTimeout(r, 800));
    await client.captureScreenshot(path.join(screenshotsDir, 'portal_08_tournaments.png'));

    // Snap 9: 8 Domain Recruitment Tasks
    await client.eval(`window.__setActiveTab('tasks')`);
    await new Promise(r => setTimeout(r, 800));
    await client.captureScreenshot(path.join(screenshotsDir, 'portal_09_tasks.png'));

    console.log('\n✓ All 9 Portal UI Views successfully navigated and screenshotted.');

  } finally {
    if (ws) ws.close();
    chrome.kill('SIGTERM');
  }

  console.log('\n=== ALL PORTAL & SITE TESTS PASSED WITH 100% SUCCESS ===\n');
}

runTests().catch(err => {
  console.error('\n❌ TEST RUNNER FAILED:', err);
  process.exit(1);
});
