const puppeteer = require('/tmp/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args:['--no-sandbox','--allow-file-access-from-files'], headless:'new'});
  const p = await b.newPage();
  await p.setViewport({width:1920,height:1080});
  await p.goto('file://' + process.cwd() + '/index.html#9', {waitUntil:'networkidle0'});
  await p.evaluate(()=>document.fonts.ready);
  const m = await p.evaluate(() => {
    const doc = document.querySelector('.pm-doc').getBoundingClientRect();
    const ls = [...document.querySelectorAll('.pm-tr-line')];
    const out = ls.filter(e=>e.getBoundingClientRect().right > doc.right-18).map(e=>e.textContent.slice(0,20));
    const rights = ls.map(e=>Math.round(e.getBoundingClientRect().right-doc.left));
    return {docRight: doc.right-doc.left, outside: out.length, sample: out.slice(0,6), maxRight: Math.max(...rights), uniqRights: [...new Set(rights)].sort((a,b)=>a-b)};
  });
  console.log(JSON.stringify(m));
  await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
