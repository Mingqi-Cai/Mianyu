const puppeteer = require('/tmp/node_modules/puppeteer-core');
const out = process.argv[2];
(async () => {
  const b = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args:['--no-sandbox','--allow-file-access-from-files'], headless:'new'});
  const p = await b.newPage();
  await p.setViewport({width:1920,height:1080});
  await p.goto('file://' + process.cwd() + '/index.html#14', {waitUntil:'networkidle0'});
  await p.evaluate(()=>document.fonts.ready);
  await new Promise(r=>setTimeout(r,1000));
  await p.screenshot({path: out});
  const m = await p.evaluate(() => {
    const s = document.querySelector('.slide-outlook14.is-active');
    const sr = s.getBoundingClientRect();
    const R = e => { const r=e.getBoundingClientRect(); return {l:+(r.left-sr.x).toFixed(1),t:+(r.top-sr.y).toFixed(1),r:+(r.right-sr.x).toFixed(1),b:+(r.bottom-sr.y).toFixed(1)}; };
    const res={stations:[], journey:R(s.querySelector('.p14-journey')), close:R(s.querySelector('.p14-close')), closeFs:getComputedStyle(s.querySelector('.p14-close')).fontSize};
    s.querySelectorAll('.p14-station').forEach((st,i)=>{
      const h=st.querySelector('.p14-h'), t=st.querySelector('.p14-text');
      res.stations.push({card:R(st), h:R(h), text:R(t), hFs:getComputedStyle(h).fontSize, tFs:getComputedStyle(t).fontSize, textLines: Math.round(t.getBoundingClientRect().height/parseFloat(getComputedStyle(t).lineHeight)), overflowX: t.scrollWidth>t.clientWidth+1});
    });
    res.slideBottom = sr.bottom-sr.y;
    return res;
  });
  console.log(JSON.stringify(m));
  await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
