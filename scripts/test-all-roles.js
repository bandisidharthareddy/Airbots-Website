const { spawn } = require('child_process');
const http = require('http');
const os = require('os');
const path = require('path');
const fs = require('fs');

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function getWsUrl(port) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/json/list`, (r) => {
          let data = '';
          r.on('data', chunk => data += chunk);
          r.on('end', () => {
            try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
          });
        }).on('error', reject);
      });
      if (Array.isArray(res) && res.length > 0) {
        const page = res.find(t => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch (e) {
      await sleep(300);
    }
  }
  throw new Error('CDP connection timeout');
}

async function testAllRoleLogins() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const roles = [
    { name: "HOKAGE", buttonText: "👑 HOKAGE (CHERRY)" },
    { name: "FOUNDRY_LEAD", buttonText: "⚙️ FOUNDRY LEAD" },
    { name: "ANBU", buttonText: "🛡️ ANBU (zabuza)" },
    { name: "SHINOBI", buttonText: "🥋 SHINOBI (sasuke)" }
  ];

  for (const role of roles) {
    const port = 9561 + Math.floor(Math.random() * 100);
    const tmpDir = path.join(os.tmpdir(), 'chrome-test-' + Date.now());
    fs.mkdirSync(tmpDir, { recursive: true });

    const chrome = spawn(chromePath, [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${tmpDir}`,
      '--window-size=1920,1080',
      'http://localhost:3000/profile'
    ]);

    try {
      const wsUrl = await getWsUrl(port);
      const WebSocket = global.WebSocket || require('ws');
      const ws = new WebSocket(wsUrl);
      let id = 1;
      const callbacks = new Map();

      ws.onmessage = (event) => {
        const parsed = JSON.parse(event.data);
        if (parsed.id && callbacks.has(parsed.id)) {
          const { resolve, reject } = callbacks.get(parsed.id);
          callbacks.delete(parsed.id);
          if (parsed.error) reject(parsed.error);
          else resolve(parsed.result);
        }
      };

      await new Promise((resolve, reject) => {
        ws.onopen = resolve;
        ws.onerror = reject;
      });

      function send(method, params = {}) {
        return new Promise((resolve, reject) => {
          const reqId = id++;
          callbacks.set(reqId, { resolve, reject });
          ws.send(JSON.stringify({ id: reqId, method, params }));
        });
      }

      await send('Runtime.enable');
      await send('Page.enable');
      await sleep(2500);

      // Click the demo button
      await send('Runtime.evaluate', {
        expression: `
          const btns = Array.from(document.querySelectorAll('button'));
          const btn = btns.find(b => b.innerText.includes('${role.name}') || b.innerText.includes('${role.buttonText}'));
          if (btn) btn.click();
        `
      });

      await sleep(500);

      // Click submit
      await send('Runtime.evaluate', {
        expression: `document.querySelector('button[type="submit"]').click()`
      });

      await sleep(2500);

      const status = await send('Runtime.evaluate', {
        expression: `
          ({
            authenticatedText: Array.from(document.querySelectorAll('div, span, h1, h2, h3')).map(el => el.innerText).find(t => t && t.includes('AUTHENTICATED:')) || 'NOT AUTHENTICATED',
            visibleTabs: Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()).filter(b => b.includes('CADRE') || b.includes('OPERATIVES') || b.includes('ROLE') || b.includes('DOSSIER'))
          })
        `,
        returnByValue: true
      });

      console.log(`[ROLE TEST: ${role.name}]`, JSON.stringify(status.result.value));
      ws.close();
    } finally {
      chrome.kill();
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) {}
    }
  }
}

testAllRoleLogins();
