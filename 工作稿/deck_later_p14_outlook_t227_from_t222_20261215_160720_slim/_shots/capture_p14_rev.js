const puppeteer = require('/tmp/node_modules/puppeteer-core');
const fs = require('fs');
const path = require('path');
const URL = 'file:///workspace/眠语HTML全生命周期展示-20261208/slides_v2/phase1/deck_later_p14_outlook_t188/index.html#14';
const OUTDIR = '/workspace/眠语HTML全生命周期展示-20261208/slides_v2/phase1/deck_later_p14_outlook_t188/_shots/p14_outlook_t188';
const OUT = path.join(OUTDIR, 'p14_outlook_t191_rev_1920.png');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(OUTDIR, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: ['--no-sandbox','--disable-gpu','--allow-file-access-from-files','--hide-scrollbars','--font-render-hinting=none','--user-data-dir=/tmp/chrome-p14-rev-'+process.pid],
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
    await page.goto(URL, { waitUntil: 'networkidle0', timeout: 90000 });
    await page.evaluate(async () => { if (document.fonts && document.fonts.ready) await document.fonts.ready; });
    await page.evaluate(() => { if (location.hash !== '#14') location.hash = '#14'; });
    await wait(2500);
    const info = await page.evaluate(() => {
      const s = document.querySelector('.slide-outlook14');
      const stations = [...document.querySelectorAll('.p14-station')].map(el => {
        const r = el.getBoundingClientRect();
        return { h: Math.round(r.height), top: Math.round(r.top), bottom: Math.round(r.bottom) };
      });
      const body = document.querySelector('.p14-body');
      const br = body ? body.getBoundingClientRect() : null;
      return {
        title: document.title,
        active: document.querySelector('.slide.is-active')?.getAttribute('data-page'),
        chrome: s?.querySelector('.chrome-right')?.textContent,
        pagerCur: document.getElementById('pager-cur')?.textContent,
        pagerTotal: document.getElementById('pager-total')?.textContent,
        text: s?.innerText,
        stations,
        bodyH: br ? Math.round(br.height) : null,
        hasPath: !!document.querySelector('.p14-pathband'),
        hasArrows: document.querySelectorAll('.p14-arrow').length,
        bad: { label: (s?.innerText||'').includes('页面收束语'), ve: /VE-/.test(s?.innerText||'') }
      };
    });
    console.log('INFO', JSON.stringify(info, null, 2));
    const canvas = await page.$('#slide-canvas');
    if (canvas) await canvas.screenshot({ path: OUT, type: 'png' });
    else await page.screenshot({ path: OUT, type: 'png', clip: { x:0,y:0,width:1920,height:1080 } });
    console.log('SAVED', OUT, fs.statSync(OUT).size);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
