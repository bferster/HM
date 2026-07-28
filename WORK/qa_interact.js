const puppeteer = require('puppeteer');

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  await page.setViewport({ width: 900, height: 700 });
  await page.goto('http://localhost:5500/index.html?lesson=2', { waitUntil: 'networkidle0' });

  // GS memory game: idx 5, go to slide 3 (2 next clicks)
  await page.click('.section-btn[data-idx="5"]');
  await page.click('#btn-next');
  await page.click('#btn-next');
  await new Promise(r => setTimeout(r, 300));
  const cards = await page.$$('.match-card');
  await cards[0].click();
  await new Promise(r => setTimeout(r, 200));
  await cards[1].click();
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'interact_gs_flip.png' });

  // TS question: idx 6, slide 7 (Q1) = 6 next clicks
  await page.click('.section-btn[data-idx="6"]');
  for (let i = 0; i < 6; i++) await page.click('#btn-next');
  await new Promise(r => setTimeout(r, 300));
  await page.click('.ts-answer[data-i="0"]');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'interact_ts_answer.png' });

  // FQ quiz: idx 7, click through all questions to results
  await page.click('.section-btn[data-idx="7"]');
  await page.click('.start-btn');
  await new Promise(r => setTimeout(r, 300));
  for (let i = 0; i < 8; i++) {
    await page.click('.ts-answer[data-i="0"]');
    await new Promise(r => setTimeout(r, 1400));
  }
  await page.screenshot({ path: 'interact_fq_results.png' });

  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  await browser.close();
}

main().catch(e => { console.error(e); process.exit(1); });
