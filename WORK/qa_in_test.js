const puppeteer = require('puppeteer');

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  await page.setViewport({ width: 900, height: 700 });
  await page.goto('http://localhost:5500/index.html?lesson=2', { waitUntil: 'networkidle0' });

  await page.click('.section-btn[data-idx="3"]');
  await new Promise(r => setTimeout(r, 800));
  let info = await page.evaluate(() => {
    const v = document.querySelector('.in-movie-video');
    return v ? { duration: v.duration, paused: v.paused, muted: v.muted, currentTime: v.currentTime } : null;
  });
  console.log('IN01 movie state:', JSON.stringify(info));
  await page.screenshot({ path: 'qa_in01_movie.png' });

  // click skip button to jump to activity
  await page.click('.in-skip-btn').catch(() => console.log('no skip button on intro slide'));
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_in01_activity.png' });

  // go to slide 4 (Naming Fractions, has real interactive checkAnswerExercise)
  for (let i = 0; i < 3; i++) { await page.click('#btn-next'); await new Promise(r => setTimeout(r, 200)); }
  await new Promise(r => setTimeout(r, 800));
  info = await page.evaluate(() => {
    const v = document.querySelector('.in-movie-video');
    return v ? { duration: v.duration, paused: v.paused, src: v.src } : null;
  });
  console.log('IN04 movie state:', JSON.stringify(info));
  await page.screenshot({ path: 'qa_in04_movie.png' });
  await page.click('.in-skip-btn');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_in04_activity.png' });
  // verify the interactive exercise still works after skip
  await page.click('.choice-btn[data-i="0"]').catch(() => console.log('no choice-btn found'));
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_in04_answered.png' });

  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  await browser.close();
}
main().catch(e => { console.error(e); process.exit(1); });
