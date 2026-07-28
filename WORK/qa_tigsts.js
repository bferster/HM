const puppeteer = require('puppeteer');

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  await page.setViewport({ width: 900, height: 700 });
  await page.goto('http://localhost:5500/index.html?lesson=2', { waitUntil: 'networkidle0' });

  // TI section, slide 2 (Question 1 - term matching)
  await page.click('.section-btn[data-idx="4"]');
  await page.click('#btn-next');
  await new Promise(r => setTimeout(r, 600));
  let info = await page.evaluate(() => {
    const v = document.querySelector('.in-movie-video');
    return v ? { duration: v.duration, paused: v.paused } : null;
  });
  console.log('TI02 movie:', JSON.stringify(info));
  await page.screenshot({ path: 'qa_ti02_movie.png' });
  await page.click('.in-skip-btn');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_ti02_activity.png' });
  await page.click('.match-btn[data-side="left"]').catch(() => console.log('no match-btn'));
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: 'qa_ti02_selected.png' });

  // GS section, slide 3 (Game 2 - memory match)
  await page.click('.section-btn[data-idx="5"]');
  await page.click('#btn-next');
  await page.click('#btn-next');
  await new Promise(r => setTimeout(r, 600));
  info = await page.evaluate(() => {
    const v = document.querySelector('.in-movie-video');
    return v ? { duration: v.duration, paused: v.paused } : null;
  });
  console.log('GS03 movie:', JSON.stringify(info));
  await page.click('.in-skip-btn');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_gs03_activity.png' });
  const cards = await page.$$('.match-card');
  console.log('GS03 match-card count:', cards.length);

  // TS section, slide 7 (Question 1)
  await page.click('.section-btn[data-idx="6"]');
  for (let i = 0; i < 6; i++) { await page.click('#btn-next'); await new Promise(r => setTimeout(r, 100)); }
  await new Promise(r => setTimeout(r, 600));
  info = await page.evaluate(() => {
    const v = document.querySelector('.in-movie-video');
    return v ? { duration: v.duration, paused: v.paused } : null;
  });
  console.log('TS07 movie:', JSON.stringify(info));
  await page.click('.in-skip-btn');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_ts07_activity.png' });
  await page.click('.ts-answer[data-i="0"]').catch(() => console.log('no ts-answer'));
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: 'qa_ts07_answered.png' });

  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  await browser.close();
}
main().catch(e => { console.error(e); process.exit(1); });
