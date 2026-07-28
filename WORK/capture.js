// One-off Ruffle capture harness: renders an AS2 SWF via Ruffle in headless
// Chrome (served over http to satisfy WASM CORS) and screenshots it after a
// settle delay, for use as a visual reference while porting Flash content to
// HTML5. Not part of the shipped app.
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');
const http = require('http');
const mime = { '.html': 'text/html', '.js': 'application/javascript', '.wasm': 'application/wasm', '.swf': 'application/x-shockwave-flash', '.map': 'application/json' };

const ROOT = path.resolve(__dirname, '..'); // HM/

function startServer() {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    const filePath = path.join(ROOT, urlPath);
    if (!filePath.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
    fs.readFile(filePath, (err, data) => {
      if (err) { res.writeHead(404); res.end('not found: ' + filePath); return; }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      res.end(data);
    });
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function capture(swfPath, outPng, { width = 800, height = 600, waitMs = 2500, clicks = [] } = {}) {
  const swfAbs = path.resolve(swfPath);
  const swfRel = '/' + path.relative(ROOT, swfAbs).replace(/\\/g, '/');
  const rufflePathRel = '/WORK/node_modules/@ruffle-rs/ruffle/ruffle.js';

  const html = `<!doctype html><html><head><meta charset="utf-8">
    <script src="${rufflePathRel}"></script>
    <style>html,body{margin:0;background:#fff;}#c{width:${width}px;height:${height}px;}</style>
    </head><body>
    <div id="c"></div>
    <script>
      window.RufflePlayer = window.RufflePlayer || {};
      const ruffle = window.RufflePlayer.newest();
      const player = ruffle.createPlayer();
      player.style.width = "${width}px";
      player.style.height = "${height}px";
      document.getElementById("c").appendChild(player);
      player.load("${swfRel}");
    </script>
    </body></html>`;
  const tmpHtml = path.join(__dirname, '_capture_tmp.html');
  fs.writeFileSync(tmpHtml, html);

  const server = await startServer();
  const port = server.address().port;

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  page.on('console', m => console.log('PAGE:', m.text()));
  await page.setViewport({ width, height });
  await page.goto(`http://127.0.0.1:${port}/WORK/_capture_tmp.html`, { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 2500));
  // dismiss Ruffle's click-to-activate overlay by clicking the player element directly
  for (let i = 0; i < 4; i++) {
    await page.evaluate(() => {
      const el = document.querySelector('#c');
      const r = el.getBoundingClientRect();
      const ev = new MouseEvent('click', { bubbles: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 });
      el.dispatchEvent(ev);
      const child = el.firstElementChild;
      if (child) child.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }));
    });
    await page.mouse.click(width / 2, height / 2);
    await new Promise(r => setTimeout(r, 800));
  }
  await new Promise(r => setTimeout(r, waitMs));
  for (const [x, y] of clicks) {
    await page.mouse.click(x, y);
    await new Promise(r => setTimeout(r, 1200));
  }

  if (process.env.BURST_COUNT) {
    const count = parseInt(process.env.BURST_COUNT, 10);
    const interval = parseInt(process.env.BURST_INTERVAL || '400', 10);
    const outDir = outPng;
    fs.mkdirSync(outDir, { recursive: true });
    for (let i = 0; i < count; i++) {
      await page.screenshot({ path: path.join(outDir, `f${String(i).padStart(3, '0')}.png`) });
      await new Promise(r => setTimeout(r, interval));
    }
  } else {
    await page.screenshot({ path: outPng });
  }
  await browser.close();
  server.close();
  fs.unlinkSync(tmpHtml);
  console.log('Saved', outPng);
}

const [,, swfPath, outPng, waitMs] = process.argv;
if (!swfPath || !outPng) {
  console.error('Usage: node capture.js <swf> <out.png|out_dir> [waitMs]');
  process.exit(1);
}
capture(swfPath, outPng, { waitMs: waitMs ? parseInt(waitMs) : 2500 }).catch(e => {
  console.error(e);
  process.exit(1);
});
