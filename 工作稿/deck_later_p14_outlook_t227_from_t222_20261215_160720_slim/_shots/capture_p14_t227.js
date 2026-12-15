const puppeteer = require('/tmp/node_modules/puppeteer-core');
const fs = require('fs');
const path = require('path');

const URL = 'file:///workspace/眠语HTML全生命周期展示-20261208/slides_v2/phase1/deck_later_p14_outlook_t188/index.html#14';
const OUTDIR = '/workspace/眠语HTML全生命周期展示-20261208/slides_v2/phase1/deck_later_p14_outlook_t188/_shots/p14_outlook_t188';
const OUT = path.join(OUTDIR, 'p14_outlook_t227_1920.png');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  fs.mkdirSync(OUTDIR, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-gpu',
      '--allow-file-access-from-files',
      '--hide-scrollbars',
      '--font-render-hinting=none',
      '--user-data-dir=/tmp/chrome-p14-t227-' + process.pid,
    ],
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
    await page.goto(URL, { waitUntil: 'networkidle0', timeout: 90000 });
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    });
    // ensure hash page active
    await page.evaluate(() => {
      if (location.hash !== '#14') location.hash = '#14';
    });
    await wait(2500);
    const info = await page.evaluate(() => {
      const s = document.querySelector('.slide-outlook14');
      const active = document.querySelector('.slide.is-active');
      const canvas = document.getElementById('slide-canvas');
      return {
        title: document.title,
        activePage: active ? active.getAttribute('data-page') : null,
        hasP14: !!s,
        p14Active: !!(s && s.classList.contains('is-active')),
        chrome: s ? (s.querySelector('.chrome-right') || {}).textContent : null,
        pagerCur: (document.getElementById('pager-cur') || {}).textContent,
        pagerTotal: (document.getElementById('pager-total') || {}).textContent,
        text: s ? s.innerText : null,
        fonts: {close: getComputedStyle(s.querySelector('.p14-close')).fontSize, h: [...s.querySelectorAll('.p14-card-title, .p14-step-title, h3')].map(e=>e.className+':'+getComputedStyle(e).fontSize), body: [...s.querySelectorAll('.p14-body, .p14-card-body, p')].map(e=>e.className+':'+getComputedStyle(e).fontSize), bg: getComputedStyle(s).backgroundColor, imgs: s.querySelectorAll('img').length}, canvasSize: canvas ? { w: canvas.clientWidth, h: canvas.clientHeight, transform: getComputedStyle(canvas).transform } : null,
      };
    });
    console.log('INFO', JSON.stringify(info, null, 2));
    // Prefer screenshot of slide-canvas if present at 1920x1080
    const canvas = await page.$('#slide-canvas');
    if (canvas) {
      await canvas.screenshot({ path: OUT, type: 'png' });
    } else {
      await page.screenshot({ path: OUT, type: 'png', clip: { x: 0, y: 0, width: 1920, height: 1080 } });
    }
    const st = fs.statSync(OUT);
    console.log('SAVED', OUT, st.size);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error('FAIL', e);
  process.exit(1);
});
