const puppeteer = require('/tmp/node_modules/puppeteer-core');
const out = process.argv[2];
(async () => {
  const b = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args:['--no-sandbox','--allow-file-access-from-files'], headless:'new'});
  const p = await b.newPage();
  await p.setViewport({width:1920,height:1080});
  await p.goto('file://' + process.cwd() + '/index.html#9', {waitUntil:'networkidle0'});
  await p.evaluate(()=>document.fonts.ready);
  await new Promise(r=>setTimeout(r,1000));
  await p.screenshot({path: out});
  const m = await p.evaluate(() => {
    const s = document.querySelector('.slide-mentor9m');
    const sr = s.getBoundingClientRect();
    const R = sel => { const e=s.querySelector(sel); if(!e) return null; const r=e.getBoundingClientRect(); return {l:+(r.left-sr.x).toFixed(1),t:+(r.top-sr.y).toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)}; };
    const cs = sel => { const e=s.querySelector(sel); const c=getComputedStyle(e); return c.fontSize+'/'+c.fontWeight+'/'+c.color+'/'+c.borderTopWidth; };
    return {active: s.classList.contains('is-active'), scale: sr.width, title:R('.pm-title'), titleCss: cs('.pm-title'), rule:R('.pm-title-rule'), sub:R('.pm-sub'), subCss: cs('.pm-sub'),
      m1:R('[data-slot=meeting-1]'), m2:R('[data-slot=meeting-2]'), wx:R('[data-slot=wechat]'), close:R('.pm-close-t'), closeCss: cs('.pm-close-t'),
      chromeRight: JSON.stringify(s.querySelector('.chrome-right').textContent), text: s.innerText, bg: getComputedStyle(s.querySelector('.slide-bg')).backgroundImage};
  });
  console.log(JSON.stringify(m, null, 1));
  await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
