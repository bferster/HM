const puppeteer = require('puppeteer');

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  await page.setViewport({ width: 900, height: 700 });
  await page.goto('http://localhost:5500/index.html?lesson=2', { waitUntil: 'networkidle0' });

  await page.click('.section-btn[data-idx="1"]');
  for (let i = 0; i < 5; i++) {
    await page.click('#btn-next');
    await new Promise(r => setTimeout(r, 1200));
    const state = await page.evaluate(() => {
      const v = document.querySelector('.rw-video');
      return v ? { readyState: v.readyState, currentTime: v.currentTime, paused: v.paused, error: v.error && v.error.message } : null;
    });
    console.log(`slide ${i + 2}:`, JSON.stringify(state));
    await page.screenshot({ path: `qa_rw_video_${i + 2}.png` });
  }

  // test narration button toggles
  await page.click('.rw-narration-btn');
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: 'qa_rw_narration_playing.png' });

  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  await browser.close();
}
main().catch(e => { console.error(e); process.exit(1); });
