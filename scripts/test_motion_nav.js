const http = require('http');
const { spawn } = require('child_process');

async function test() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const port = 9251;
  const chrome = spawn(chromePath, [
    '--remote-debugging-port=' + port,
    '--headless=new',
    '--window-size=1600,1000',
    'http://localhost:3000'
  ]);

  await new Promise(r => setTimeout(r, 2500));
  const list = await new Promise(resolve => {
    http.get('http://127.0.0.1:' + port + '/json/list', res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve(JSON.parse(d)));
    });
  });
  const ws = new globalThis.WebSocket(list[0].webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  const send = (method, params = {}) => new Promise(resolve => {
    const id = Math.floor(Math.random() * 100000);
    const handler = (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id === id) {
        ws.removeEventListener('message', handler);
        resolve(msg.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });

  await send('Runtime.enable');
  await send('Page.enable');
  await send('Page.navigate', { url: 'http://localhost:3000' });
  await new Promise(r => setTimeout(r, 3000));

  // Step 1: Initial (Top)
  const r1 = await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('[data-testid="floating-nav-desktop"]');
      if (!el) return 'nav not found';
      const b = el.getBoundingClientRect();
      return { top: b.top, left: b.left, width: b.width, height: b.height, style: el.getAttribute('style') };
    })()`,
    returnByValue: true
  });
  console.log('1. Initial (Top):', r1.result.value);

  // Step 2: Scroll down to 3800
  await send('Runtime.evaluate', {
    expression: `(() => {
      window.scrollTo(0, 3800);
      window.dispatchEvent(new Event('scroll'));
    })()`
  });
  await new Promise(r => setTimeout(r, 1000));

  const r2 = await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('[data-testid="floating-nav-desktop"]');
      if (!el) return 'nav not found';
      const b = el.getBoundingClientRect();
      return { top: b.top, left: b.left, width: b.width, height: b.height, style: el.getAttribute('style') };
    })()`,
    returnByValue: true
  });
  console.log('2. Scrolled past hero (Rail):', r2.result.value);

  // Step 3: Scroll back up to 0
  await send('Runtime.evaluate', {
    expression: `(() => {
      window.scrollTo(0, 0);
      window.dispatchEvent(new Event('scroll'));
    })()`
  });
  await new Promise(r => setTimeout(r, 1000));

  const r3 = await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.querySelector('[data-testid="floating-nav-desktop"]');
      if (!el) return 'nav not found';
      const b = el.getBoundingClientRect();
      return { top: b.top, left: b.left, width: b.width, height: b.height, style: el.getAttribute('style') };
    })()`,
    returnByValue: true
  });
  console.log('3. Scrolled back up to top (Hero):', r3.result.value);

  chrome.kill();
}
test();
