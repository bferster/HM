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
    await new Promise(r => setTimeout(r, 400));
    const info = await page.evaluate(() => {
      const v = document.querySelector('.rw-video');
      return v ? { duration: v.duration, muted: v.muted, hasControls: v.controls, error: v.error && v.error.message } : null;
    });
    console.log(`slide ${i + 2}:`, JSON.stringify(info));
    await page.screenshot({ path: `qa_final_rw_${i + 2}.png` });
  }

  // play page 1's video for real and check playback advances with audio unmuted
  await page.click('.section-btn[data-idx="1"]');
  await page.click('#btn-next');
  await new Promise(r => setTimeout(r, 300));
  await page.evaluate(() => document.querySelector('.rw-video').play());
  await new Promise(r => setTimeout(r, 2000));
  const playState = await page.evaluate(() => {
    const v = document.querySelector('.rw-video');
    return { currentTime: v.currentTime, paused: v.paused, muted: v.muted };
  });
  console.log('play state after 2s:', JSON.stringify(playState));
  await page.screenshot({ path: 'qa_final_playing.png' });

  // test ES toggle
  await page.click('.rw-lang-btn[data-lang="es"]');
  await new Promise(r => setTimeout(r, 500));
  const esState = await page.evaluate(() => {
    const v = document.querySelector('.rw-video');
    return { muted: v.muted };
  });
  console.log('after ES click:', JSON.stringify(esState));
  await page.screenshot({ path: 'qa_final_es.png' });

  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  await browser.close();
}
main().catch(e => { console.error(e); process.exit(1); });
