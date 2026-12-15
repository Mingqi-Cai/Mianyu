const puppeteer = require('/tmp/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.launch({executablePath: process.env.CHROME || '/usr/bin/google-chrome', args:['--no-sandbox','--allow-file-access-from-files'], headless:'new'});
  const p = await b.newPage();
  await p.setViewport({width:1920,height:1080});
  await p.goto('file://' + process.cwd() + '/index.html#14', {waitUntil:'networkidle0'});
  await new Promise(r=>setTimeout(r,800));
  const out = await p.evaluate(() => {
    const s = document.querySelector('.slide-outlook14.is-active') || document.querySelector('.slide-outlook14');
    const res = {active: s.classList.contains('is-active'), colors: {}, boxes: {}};
    const add = (k) => { res.colors[k] = (res.colors[k]||0)+1; };
    s.querySelectorAll('*').forEach(el => {
      const cs = getComputedStyle(el);
      ['color','backgroundColor','fill','stroke','borderTopColor','stopColor'].forEach(prop => {
        const v = cs[prop]; if (v && v !== 'none' && v !== 'rgba(0, 0, 0, 0)') add(el.tagName + '.' + (el.getAttribute('class')||'') + ' ' + prop + '=' + v);
      });
    });
    const sr = s.getBoundingClientRect();
    const box = (sel, i) => { const e = s.querySelectorAll(sel)[i||0]; if(!e) return null; const r = e.getBoundingClientRect(); return {x:+(r.x-sr.x).toFixed(1), y:+(r.y-sr.y).toFixed(1), w:+r.width.toFixed(1), h:+r.height.toFixed(1), b:+(r.bottom-sr.y).toFixed(1), fs:getComputedStyle(e).fontSize}; };
    ['.p14-body','.p14-stations','.p14-journey','.p14-close','.p14-title'].forEach(k => res.boxes[k]=box(k));
    for (let i=0;i<3;i++){ res.boxes['station'+i]=box('.p14-station',i); res.boxes['h'+i]=box('.p14-h',i); res.boxes['text'+i]=box('.p14-text',i);}
    res.scale = getComputedStyle(document.querySelector('#slide-canvas')||s).transform;
    return res;
  });
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
