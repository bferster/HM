const puppeteer = require('puppeteer');

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));

  await page.setViewport({ width: 900, height: 700 });
  await page.goto('http://localhost:5500/index.html?lesson=2', { waitUntil: 'networkidle0' });
  await page.click('.start-btn');
  await page.click('.section-btn[data-idx="2"]');
  // go to VB08 (index 7 within VB slides -> 7 next clicks from slide0)
  for (let i = 0; i < 7; i++) { await page.click('#btn-next'); await new Promise(r => setTimeout(r, 150)); }
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa2_01_vb08_before.png' });

  // drag first wedge piece into target
  const piece = await page.$('.wedge-piece[data-idx="0"]');
  const target = await page.$('.wedge-target');
  const pieceBox = await piece.boundingBox();
  const targetBox = await target.boundingBox();
  await page.mouse.move(pieceBox.x + pieceBox.width / 2, pieceBox.y + pieceBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2, { steps: 10 });
  await page.mouse.up();
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa2_02_vb08_after_drag1.png' });

  // drag two more pieces to trigger success (3/6)
  for (const idx of [1, 2]) {
    const p = await page.$(`.wedge-piece[data-idx="${idx}"]`);
    if (!p) continue;
    const pb = await p.boundingBox();
    if (!pb) continue;
    await page.mouse.move(pb.x + pb.width / 2, pb.y + pb.height / 2);
    await page.mouse.down();
    await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2, { steps: 10 });
    await page.mouse.up();
    await new Promise(r => setTimeout(r, 600));
  }
  await page.screenshot({ path: 'qa2_03_vb08_success.png' });

  // move to VB11 (2 more next clicks from VB08=index7 -> VB09(8), VB10(9), VB11(10): need 3 clicks)
  for (let i = 0; i < 3; i++) { await page.click('#btn-next'); await new Promise(r => setTimeout(r, 150)); }
  await page.screenshot({ path: 'qa2_04_vb11_before.png' });

  const handle = await page.$('.ui-slider-handle');
  const track = await page.$('#vb11-slider');
  const hbox = await handle.boundingBox();
  const tbox = await track.boundingBox();
  await page.mouse.move(hbox.x + hbox.width / 2, hbox.y + hbox.height / 2);
  await page.mouse.down();
  await page.mouse.move(tbox.x + tbox.width * 0.35, hbox.y + hbox.height / 2, { steps: 10 });
  await page.mouse.up();
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa2_05_vb11_slid.png' });
  await page.click('#vb11-done');
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: 'qa2_06_vb11_done.png' });

  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  await browser.close();
}

main().catch(e => { console.error(e); process.exit(1); });
