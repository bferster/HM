const puppeteer = require('puppeteer');

async function main() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));

  await page.setViewport({ width: 900, height: 700 });
  await page.goto('http://localhost:5500/index.html?lesson=2', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 500));

  await page.screenshot({ path: 'qa_01_intro.png' });

  // click Start
  await page.click('.start-btn');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_02_after_start.png' });

  // navigate sidebar to Vocabulary section (data-idx=2)
  await page.click('.section-btn[data-idx="2"]');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_03_vb_intro.png' });

  // click next several times through VB slides
  for (let i = 0; i < 10; i++) {
    await page.click('#btn-next');
    await new Promise(r => setTimeout(r, 250));
    await page.screenshot({ path: `qa_04_vb_slide_${i + 2}.png` });
  }

  // test glossary
  await page.click('#btn-glossary');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_05_glossary.png' });
  await page.click('#btn-glossary');

  // test calculator
  await page.click('#btn-calculator');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_06_calculator.png' });
  await page.click('.calc-btn[data-key="7"]');
  await page.click('.calc-btn[data-key="+"]');
  await page.click('.calc-btn[data-key="3"]');
  await page.click('.calc-btn[data-key="="]');
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: 'qa_07_calc_result.png' });

  // jump to a placeholder section (IN)
  await page.click('.section-btn[data-idx="3"]');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: 'qa_08_placeholder_in.png' });

  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  await browser.close();
}

main().catch(e => { console.error(e); process.exit(1); });
