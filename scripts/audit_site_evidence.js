const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

async function getWsUrl(port) {
  for (let i = 0; i < 20; i++) {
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

async function auditPage(ws, call, urlPath) {
  console.log(`Auditing path: ${urlPath}...`);
  await call('Page.navigate', { url: 'http://localhost:3000' + urlPath });
  await new Promise(r => setTimeout(r, 2500));

  const pageData = await call('Runtime.evaluate', {
    expression: `(() => {
      const docText = document.body.innerText;
      
      // 1. Useless labels & faux tech slashes count
      const slashMatches = (docText.match(/\\/\\//g) || []).length;
      const bracketMatches = (docText.match(/\\[[^\\]]+\\]/g) || []).length;
      const uppercaseWords = (docText.match(/\\b[A-Z0-9_-]{4,}\\b/g) || []).length;

      // 2. All fonts and weights
      const allElements = Array.from(document.querySelectorAll('*'));
      const fontFamilies = new Set();
      const fontSizes = new Set();
      const colors = new Set();
      const bgColors = new Set();
      const borderColors = new Set();

      let cardCount = 0;
      let pulseCount = 0;
      let pingCount = 0;

      allElements.forEach(el => {
        const cs = window.getComputedStyle(el);
        if (cs.fontFamily) fontFamilies.add(cs.fontFamily.split(',')[0].replace(/['"]/g, '').trim());
        if (cs.fontSize) fontSizes.add(cs.fontSize);
        if (cs.color) colors.add(cs.color);
        if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') bgColors.add(cs.backgroundColor);
        if (cs.borderColor && cs.borderWidth !== '0px') borderColors.add(cs.borderColor);

        const className = el.className || '';
        if (typeof className === 'string') {
          if (className.includes('clean-card') || className.includes('clean-panel') || className.includes('border-[#8bd7d2]')) {
            cardCount++;
          }
          if (className.includes('animate-pulse')) pulseCount++;
          if (className.includes('animate-ping')) pingCount++;
        }
      });

      // 3. Image sources
      const images = Array.from(document.querySelectorAll('img')).map(img => img.src);

      // 4. Buttons and links
      const links = Array.from(document.querySelectorAll('a')).map(a => ({
        text: a.innerText.trim(),
        href: a.getAttribute('href')
      }));

      // 5. Sample text elements with //
      const techLabels = Array.from(document.querySelectorAll('*'))
        .filter(el => el.children.length === 0 && (el.innerText.includes('//') || el.innerText.includes('ROOM B-321') || el.innerText.includes('SECTOR')))
        .map(el => el.innerText.trim())
        .slice(0, 15);

      return {
        urlPath: window.location.pathname,
        title: document.title,
        slashCount: slashMatches,
        bracketCount: bracketMatches,
        uppercaseWordCount: uppercaseWords,
        uniqueFonts: Array.from(fontFamilies),
        uniqueFontSizes: Array.from(fontSizes).sort((a,b) => parseFloat(a) - parseFloat(b)),
        cardCount,
        pulseCount,
        pingCount,
        images,
        techLabels,
        linksCount: links.length
      };
    })()`,
    returnByValue: true
  });

  return pageData.result.value;
}

async function main() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9255;
  const userDataDir = path.join(__dirname, '.temp-chrome-audit-evidence');

  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + userDataDir,
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1000'
  ]);

  try {
    const wsUrl = await getWsUrl(port);
    const ws = new globalThis.WebSocket(wsUrl);
    let id = 1;
    const cbs = new Map();

    ws.onmessage = (msg) => {
      const d = JSON.parse(msg.data.toString());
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

    const routes = ['/', '/arsenal', '/arena', '/telemetry', '/cadre-intake', '/login'];
    const auditResults = {};

    for (const r of routes) {
      auditResults[r] = await auditPage(ws, call, r);
    }

    fs.writeFileSync(path.join(__dirname, 'audit_evidence_summary.json'), JSON.stringify(auditResults, null, 2));
    console.log('Saved audit_evidence_summary.json successfully!');

    ws.close();
  } finally {
    chrome.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

main().catch(console.error);
