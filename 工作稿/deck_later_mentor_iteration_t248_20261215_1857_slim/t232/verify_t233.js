const puppeteer = require('/tmp/node_modules/puppeteer-core');
const fs = require('fs');
(async () => {
  const b = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args:['--no-sandbox','--allow-file-access-from-files'], headless:'new'});
  const p = await b.newPage();
  await p.setViewport({width:1920,height:1080});
  await p.goto('file://' + process.cwd() + '/index.html#9', {waitUntil:'networkidle0'});
  await p.evaluate(()=>document.fonts.ready);
  const m = await p.evaluate(() => {
    const tr = document.querySelector('.pm-transcript');
    const lines = [...tr.querySelectorAll('.pm-tr-line')].map(e=>e.textContent);
    const doc = document.querySelector('.pm-doc').getBoundingClientRect();
    const clipped = [...tr.querySelectorAll('.pm-tr-line')].filter(e=>{const r=e.getBoundingClientRect(); return r.right > doc.right-2 || r.bottom > doc.bottom-2 || r.left < doc.left+2;}).length;
    const cols = getComputedStyle(tr).columnCount;
    const last = tr.querySelector('.pm-tr-line:last-of-type').getBoundingClientRect();
    return {lines, clipped, cols, scrollH: tr.scrollHeight, clientH: tr.clientHeight, scrollW: tr.scrollWidth, clientW: tr.clientWidth, lastBottom: last.bottom-doc.top, docH: doc.height, docW: doc.width, slideText: document.querySelector('.slide-mentor9m').innerText};
  });
  const src = fs.readFileSync('assets/src/腾讯会议文字记录_t233.md','utf8').split('\n').filter(l=>l.trim()!=='');
  const same = src.length === m.lines.length && src.every((l,i)=>l===m.lines[i]);
  console.log(JSON.stringify({srcLines: src.length, domLines: m.lines.length, identical: same, clipped: m.clipped, cols: m.cols, scrollH: m.scrollH, clientH: m.clientH, scrollW: m.scrollW, clientW: m.clientW, lastBottom: m.lastBottom, docH: m.docH, docW: m.docW}));
  console.log('VE in slide:', /VE-/.test(m.slideText), 'placeholder label present:', m.slideText.includes('页面收束语'));
  await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
