const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');
const http = require('http');
const mime = { '.html': 'text/html', '.js': 'application/javascript', '.wasm': 'application/wasm', '.swf': 'application/x-shockwave-flash' };
const ROOT = path.resolve(__dirname, '..');

function startServer() {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    const filePath = path.join(ROOT, urlPath);
    fs.readFile(filePath, (err, data) => {
      if (err) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': mime[path.extname(filePath)] || 'application/octet-stream' });
      res.end(data);
    });
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function main() {
  const swfName = process.argv[2] || 'L2RW02';
  fs.copyFileSync(path.join(ROOT, 'Flash/Lesson/RW', swfName + '.swf'), path.join(ROOT, 'Flash/Lesson/IR/L2IR01.swf'));

  const server = await startServer();
  const port = server.address().port;
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  page.on('console', m => console.log('PAGE:', m.text()));
  await page.setViewport({ width: 800, height: 600 });
  await page.goto(`http://127.0.0.1:${port}/WORK/_capture_tmp2.html`, { waitUntil: 'load' }).catch(() => {});

  const html = `<!doctype html><html><body style="margin:0">
    <script src="/WORK/node_modules/@ruffle-rs/ruffle/ruffle.js"></script>
    <div id="c" style="width:800px;height:600px;"></div>
    <script>
      const ruffle = window.RufflePlayer.newest();
      const player = ruffle.createPlayer();
      player.style.width="800px"; player.style.height="600px";
      document.getElementById("c").appendChild(player);
      player.load("/Flash/Lesson/index_local.swf");
    </script></body></html>`;
  fs.writeFileSync(path.join(ROOT, 'WORK/_capture_tmp2.html'), html);
  await page.goto(`http://127.0.0.1:${port}/WORK/_capture_tmp2.html`, { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 2500));
  for (let i = 0; i < 4; i++) {
    await page.evaluate(() => {
      const el = document.querySelector('#c');
      const r = el.getBoundingClientRect();
      const child = el.firstElementChild;
      if (child) child.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }));
    });
    await page.mouse.click(400, 300);
    await new Promise(r => setTimeout(r, 700));
  }

  const outDir = path.join(ROOT, 'WORK/anim_frames');
  fs.mkdirSync(outDir, { recursive: true });
  for (let i = 0; i < 15; i++) {
    await page.screenshot({ path: path.join(outDir, `f${String(i).padStart(2, '0')}.png`) });
    await new Promise(r => setTimeout(r, 500));
  }

  await browser.close();
  server.close();
  fs.unlinkSync(path.join(ROOT, 'Flash/Lesson/IR/L2IR01.swf'));
  console.log('done, frames in', outDir);
}
main().catch(e => { console.error(e); process.exit(1); });
