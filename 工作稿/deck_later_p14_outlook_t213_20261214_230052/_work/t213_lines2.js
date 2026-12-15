const puppeteer = require('/tmp/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args:['--no-sandbox','--allow-file-access-from-files'], headless:'new'});
  const p = await b.newPage();
  await p.setViewport({width:1920,height:1080});
  await p.goto('file://' + process.cwd() + '/index.html#14', {waitUntil:'networkidle0'});
  await p.evaluate(()=>document.fonts.ready);
  for (const [fs,pad,ls] of [[26,26,'0.02em'],[26,18,'0.02em'],[26,14,'0.02em'],[26,10,'0.02em'],[26,14,'0'],[26,26,'0'],[25,18,'0.02em'],[25,14,'0.02em']]) {
    const r = await p.evaluate((fs,pad,ls) => {
      const s=document.querySelector('.slide-outlook14.is-active');
      s.querySelectorAll('.p14-station').forEach(t=>{t.style.paddingLeft=pad+'px';t.style.paddingRight=pad+'px';});
      s.querySelectorAll('.p14-text').forEach(t=>{t.style.fontSize=fs+'px';t.style.letterSpacing=ls;});
      return 'w='+Math.round(s.querySelector('.p14-text').getBoundingClientRect().width)+' '+[...s.querySelectorAll('.p14-text')].map(t=>{
        const lh=parseFloat(getComputedStyle(t).lineHeight);
        const rg=document.createRange(); rg.selectNodeContents(t);
        const rects=[...rg.getClientRects()];
        return Math.round(t.getBoundingClientRect().height/lh)+'行/末'+Math.round(rects[rects.length-1].width);
      }).join(' | ');
    }, fs,pad,ls);
    console.log(fs,pad,ls, r);
  }
  await b.close();
})();
