const puppeteer = require('puppeteer');

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const failed404s = [];
  page.on('response', r => { if (r.status() === 404) failed404s.push(r.url()); });
  const errors = [];
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  await page.setViewport({ width: 900, height: 700 });
  await page.goto('http://localhost:5500/index.html?lesson=2', { waitUntil: 'networkidle0' });

  await page.click('.section-btn[data-idx="3"]');
  for (let i = 0; i < 4; i++) { await page.click('#btn-next'); await new Promise(r => setTimeout(r, 150)); }
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: 'qa_deep_in05_movie.png' });
  await page.click('.in-skip-btn');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_deep_in05_activity.png' });
  await page.click('.choice-btn[data-i="0"]');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_deep_in05_answered.png' });

  // check last IN slide (27, longest at 109s) loads correctly
  await page.click('.section-btn[data-idx="3"]');
  for (let i = 0; i < 26; i++) { await page.click('#btn-next'); }
  await new Promise(r => setTimeout(r, 800));
  const info = await page.evaluate(() => {
    const v = document.querySelector('.in-movie-video');
    return v ? { duration: v.duration, error: v.error && v.error.message } : null;
  });
  console.log('IN27 (longest) movie state:', JSON.stringify(info));
  await page.screenshot({ path: 'qa_deep_in27.png' });

  console.log('404s:', JSON.stringify(failed404s));
  console.log('ERRORS:', JSON.stringify(errors));
  await browser.close();
}
main().catch(e => { console.error(e); process.exit(1); });
