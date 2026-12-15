const puppeteer = require('/tmp/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args:['--no-sandbox','--allow-file-access-from-files'], headless:'new'});
  const p = await b.newPage();
  await p.setViewport({width:1920,height:1080});
  await p.goto('file://' + process.cwd() + '/index.html#14', {waitUntil:'networkidle0'});
  await p.evaluate(()=>document.fonts.ready);
  for (const fs of [23,24,25,26]) {
    const r = await p.evaluate((fs) => {
      const s=document.querySelector('.slide-outlook14.is-active');
      s.querySelectorAll('.p14-text').forEach(t=>t.style.fontSize=fs+'px');
      return [...s.querySelectorAll('.p14-text')].map(t=>{
        const lh=parseFloat(getComputedStyle(t).lineHeight);
        const rg=document.createRange(); rg.selectNodeContents(t);
        const rects=[...rg.getClientRects()];
        const last=rects[rects.length-1];
        return Math.round(t.getBoundingClientRect().height/lh)+'行 末行宽'+Math.round(last.width);
      }).join(' | ') + '  cardBottom=' + Math.round(s.querySelector('.p14-station').getBoundingClientRect().bottom) + ' journeyTop=' + Math.round(s.querySelector('.p14-journey').getBoundingClientRect().top);
    }, fs);
    console.log(fs, r);
  }
  await b.close();
})();
