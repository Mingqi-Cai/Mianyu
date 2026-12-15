const puppeteer = require('/tmp/node_modules/puppeteer-core');
(async () => {
  const br = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--allow-file-access-from-files','--user-data-dir=/tmp/chrome-p14-chk-'+process.pid]});
  const p = await br.newPage(); await p.setViewport({width:1920,height:1080});
  await p.goto('file:///workspace/眠语HTML全生命周期展示-20261208/slides_v2/phase1/deck_later_p14_outlook_t188/index.html#14',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,2000));
  const o = await p.evaluate(()=>{
    const s=document.querySelector('.slide-outlook14'); const cs=e=>getComputedStyle(e);
    const st=s.querySelector('.p14-station'); const j=s.querySelector('.p14-journey').getBoundingClientRect(); const c=s.querySelector('.p14-close'); const cr=c.getBoundingClientRect();
    const cols=[...s.querySelectorAll('svg *')].flatMap(e=>['fill','stroke'].map(a=>e.getAttribute(a))).filter(Boolean);
    const cnt={}; cols.forEach(x=>cnt[x]=(cnt[x]||0)+1);
    return {title:cs(s.querySelector('.p14-title')).fontSize, h:[...s.querySelectorAll('.p14-h')].map(e=>cs(e).fontSize), text:[...s.querySelectorAll('.p14-text')].map(e=>cs(e).fontSize), close:cs(c).fontSize, pad:[cs(st).paddingLeft,cs(st).paddingRight],
      journeyBottom:j.bottom, closeTop:cr.top, closeBottom:cr.bottom, closeText:c.textContent,
      imgs:[...s.querySelectorAll('img')].map(i=>i.getAttribute('src')), colors:cnt, html:s.innerHTML.match(/页面收束语|VE-\d|霁霁|守绒|影盏|泊泊|阑岚/g), bg:cs(s).backgroundColor};
  });
  console.log(JSON.stringify(o,null,1)); await br.close();
})();
