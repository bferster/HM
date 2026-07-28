const puppeteer = require('puppeteer');

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));

  await page.setViewport({ width: 900, height: 700 });
  await page.goto('http://localhost:5500/index.html?lesson=2', { waitUntil: 'networkidle0' });

  // RW section
  await page.click('.section-btn[data-idx="1"]');
  for (let i = 0; i < 6; i++) {
    await new Promise(r => setTimeout(r, 200));
    await page.screenshot({ path: `qa3_rw_${i + 1}.png` });
    await page.click('#btn-next');
  }

  // IN section — click through all 27
  await page.click('.section-btn[data-idx="3"]');
  for (let i = 0; i < 27; i++) {
    await new Promise(r => setTimeout(r, 200));
    await page.screenshot({ path: `qa3_in_${String(i + 1).padStart(2, '0')}.png` });
    if (i < 26) await page.click('#btn-next');
  }

  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  await browser.close();
}

main().catch(e => { console.error(e); process.exit(1); });
