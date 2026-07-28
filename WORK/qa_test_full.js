const puppeteer = require('puppeteer');

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));

  await page.setViewport({ width: 900, height: 700 });
  await page.goto('http://localhost:5500/index.html?lesson=2', { waitUntil: 'networkidle0' });

  const sectionCounts = { IR: 1, RW: 6, VB: 11, IN: 27, TI: 12, GS: 3, TS: 9, FQ: 3 };
  const keys = Object.keys(sectionCounts);

  for (let s = 0; s < keys.length; s++) {
    const key = keys[s];
    await page.click(`.section-btn[data-idx="${s}"]`);
    await new Promise(r => setTimeout(r, 250));
    for (let i = 0; i < sectionCounts[key]; i++) {
      await new Promise(r => setTimeout(r, 150));
      await page.screenshot({ path: `qafull_${key}_${String(i + 1).padStart(2, '0')}.png` });
      if (i < sectionCounts[key] - 1) await page.click('#btn-next');
    }
  }

  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  await browser.close();
}

main().catch(e => { console.error(e); process.exit(1); });
