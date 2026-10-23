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

async function debugBrowser() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9560;
  const tmpDir = path.join(os.tmpdir(), 'chrome-diag-' + Date.now());
  fs.mkdirSync(tmpDir, { recursive: true });

  console.log('Launching Chrome for diagnostic inspection...');
  const chrome = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${tmpDir}`,
    '--window-size=1920,1080',
    'http://localhost:3000/profile'
  ]);

  try {
    const wsUrl = await getWsUrl(port);
    console.log('Connected to Chrome CDP:', wsUrl);

    const WebSocket = global.WebSocket || require('ws');
    const ws = new WebSocket(wsUrl);
    let id = 1;
    const callbacks = new Map();

    ws.onmessage = (event) => {
      const parsed = JSON.parse(event.data);
      if (parsed.method === 'Runtime.consoleAPICalled') {
        console.log('[BROWSER CONSOLE]', parsed.params.type, parsed.params.args.map(a => a.value || a.description));
      }
      if (parsed.method === 'Runtime.exceptionThrown') {
        console.error('[BROWSER EXCEPTION]', parsed.params.exceptionDetails);
      }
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

    console.log('Waiting 3s for client hydration...');
    await sleep(3000);

    // Inspect DOM on /profile
    const evalResult = await send('Runtime.evaluate', {
      expression: `
        ({
          title: document.title,
          url: window.location.href,
          bodyText: document.body.innerText.substring(0, 300),
          hasInputs: document.querySelectorAll('input').length,
          buttons: Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()).filter(Boolean)
        })
      `,
      returnByValue: true
    });

    console.log('EVAL RESULT:', JSON.stringify(evalResult.result.value, null, 2));

    // Try clicking submit
    console.log('Attempting login submission via DOM click...');
    const submitResult = await send('Runtime.evaluate', {
      expression: `
        const btn = document.querySelector('button[type="submit"]');
        if (btn) {
          btn.click();
          'Clicked submit button: ' + btn.innerText;
        } else {
          'Submit button NOT found!';
        }
      `,
      returnByValue: true
    });
    console.log('SUBMIT ATTEMPT:', submitResult.result.value);

    await sleep(2500);

    const postSubmitEval = await send('Runtime.evaluate', {
      expression: `
        ({
          bodyText: document.body.innerText.substring(0, 400),
          cookies: document.cookie,
          buttons: Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()).filter(Boolean)
        })
      `,
      returnByValue: true
    });

    console.log('POST SUBMIT EVAL:', JSON.stringify(postSubmitEval.result.value, null, 2));

    ws.close();
  } catch (e) {
    console.error('Error during browser diagnostic:', e);
  } finally {
    chrome.kill();
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) {}
  }
}

debugBrowser();
