const http = require('http');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

async function getWsUrl(port) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await new Promise((resolve, reject) => {
        http.get('http://127.0.0.1:' + port + '/json/list', (r) => {
          let data = ''; r.on('data', chunk => data += chunk);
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
}

async function run() {
  const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--remote-debugging-port=9311',
    '--user-data-dir=' + path.join(__dirname, '.temp-test-coord'),
    '--headless=new',
    '--disable-gpu',
    '--window-size=1600,1100',
    'http://localhost:3000/login'
  ]);

  try {
    const wsUrl = await getWsUrl(9311);
    const ws = new globalThis.WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    
    let id = 1;
    function send(method, params = {}) {
      return new Promise((res) => {
        const reqId = id++;
        const handler = (msg) => {
          const parsed = JSON.parse(msg.data.toString());
          if (parsed.id === reqId) {
            ws.removeEventListener('message', handler);
            res(parsed.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    const loginRes = await new Promise((res) => {
      const req = http.request({
        host: 'localhost', port: 3000, path: '/api/auth/login', method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      }, r => {
        let d = ''; r.on('data', c => d += c);
        r.on('end', () => res({ headers: r.headers }));
      });
      req.write(JSON.stringify({ identifier: 'cadre_member', password: 'Airbots@2026' }));
      req.end();
    });

    const cookiePair = loginRes.headers['set-cookie'][0].split(';')[0].split('=');
    await send('Network.enable');
    await send('Network.setCookie', {
      name: cookiePair[0], value: cookiePair[1], url: 'http://localhost:3000', httpOnly: true
    });

    await send('Page.navigate', { url: 'http://localhost:3000/portal' });
    await new Promise(r => setTimeout(r, 2000));

    await send('Runtime.evaluate', { expression: "window.__setActiveTab('documents')" });
    await new Promise(r => setTimeout(r, 1000));

    const check = await send('Runtime.evaluate', {
      expression: `(() => {
        const h2 = document.querySelector('main h2');
        const main = document.querySelector('main');
        const aside = document.querySelector('aside');
        const table = document.querySelector('table');
        const bodyChildren = Array.from(document.body.children).map(c => ({
          tag: c.tagName,
          id: c.id,
          class: c.className.substring(0, 50),
          rect: c.getBoundingClientRect(),
          zIndex: getComputedStyle(c).zIndex,
          position: getComputedStyle(c).position
        }));
        return {
          h2Text: h2?.innerText,
          h2Rect: h2 ? h2.getBoundingClientRect() : null,
          h2Style: h2 ? { color: getComputedStyle(h2).color, opacity: getComputedStyle(h2).opacity, display: getComputedStyle(h2).display, visibility: getComputedStyle(h2).visibility } : null,
          mainRect: main ? main.getBoundingClientRect() : null,
          asideRect: aside ? aside.getBoundingClientRect() : null,
          tableRect: table ? table.getBoundingClientRect() : null,
          bodyChildren
        };
      })()`,
      returnByValue: true
    });

    console.log('COORDINATE CHECK:', JSON.stringify(check.result.value, null, 2));
    ws.close();
  } finally {
    chrome.kill('SIGTERM');
  }
}
run().catch(console.error);
