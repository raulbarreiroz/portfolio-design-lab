const { chromium } = require('playwright');
const axe = require('axe-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname,'..');
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const report = {commit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),html_sha256:sha(path.join(root,'index.html')),configurations:[],prototypes:[],errors:[]};
const server = http.createServer((req,res)=>{
  const pathname = new URL(req.url,'http://localhost').pathname;
  const file = path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if (!file.startsWith(root+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {res.writeHead(404).end();return;}
  const types={'.html':'text/html; charset=utf-8','.woff2':'font/woff2','.css':'text/css','.js':'text/javascript','.png':'image/png','.svg':'image/svg+xml'};
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
(async()=>{
 let browser;
 try {
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  const url=`http://127.0.0.1:${server.address().port}/`;
  browser=await chromium.launch();report.browser=browser.version();
  async function setup(options){
   const ctx=await browser.newContext(options);const errors=[],external=[],failed=[];
   await ctx.route('**/*',route=>{if(route.request().url().startsWith(url))return route.continue();external.push(route.request().url());return route.abort();});
   const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>failed.push(r.url()));page.on('response',r=>{if(r.status()>=400)failed.push(r.url());});
   return {ctx,page,errors,external,failed};
  }
  for(const width of [320,390,768,1440])for(const lang of ['en','es'])for(const mode of ['light','dark']){
   const r={width,lang,mode,pass:false};report.configurations.push(r);
   const {ctx,page,errors,external,failed}=await setup({viewport:{width,height:900},locale:lang==='en'?'en-US':'es-EC',colorScheme:mode,reducedMotion:'reduce'});
   try {
    await page.goto(url);await page.evaluate(()=>document.fonts.ready);
    const site=page.locator('#site');
    assert.equal(await site.getAttribute('data-style'),'10');assert.equal(await site.getAttribute('data-mode'),mode);assert.equal(await page.locator('html').getAttribute('lang'),lang);
    assert.equal(await page.locator('.project').count(),3);assert.equal(await page.locator('.job').count(),8);
    assert.equal(await page.locator('#lab').count(),0);assert.equal(await page.locator('#style').isVisible(),false);assert.equal(await page.locator('#lang').isVisible(),true);assert.equal(await page.locator('#bds-mode').isVisible(),true);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    for(const s of ['.engineering-approach','.knowtrai-architecture','.boip-intelligence','.eqaf-framework'])assert.equal(await page.locator(s).isVisible(),true);
    const fonts=await page.evaluate(async()=>{const out=[];for(const name of ['IBM Plex Sans','IBM Plex Mono']){const f=await document.fonts.load(`400 16px "${name}"`);out.push(f.length>0&&f.every(x=>x.status==='loaded'));}return out;});assert.deepEqual(fonts,[true,true]);
    await page.addScriptTag({content:axe.source});const a=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));r.violations=a.violations.map(x=>({id:x.id,targets:x.nodes.map(n=>n.target)}));r.incomplete=a.incomplete.map(x=>x.id);assert.equal(r.violations.length,0);
    assert.equal(await page.locator('.visual-controls #lang').count(),1);
    assert.equal(await page.locator('.visual-controls #bds-mode').count(),1);
    assert.equal(await page.locator('#contact .contact-links a').count(),5);
    for(const [key,prefix] of [['github','https://github.com/'],['linkedin','https://www.linkedin.com/'],['mail','mailto:'],['whatsapp','https://wa.me/'],['phone','tel:']]){
      const link=page.locator('#contact [data-contact="'+key+'"]');
      assert.ok((await link.getAttribute('href')).startsWith(prefix));
      assert.ok(await link.getAttribute('aria-label'));
      assert.equal(await link.locator('svg').count(),1);
      assert.equal((await link.innerText()).trim(),'');
    }
    assert.equal(await page.locator('.author-profile').count(),1);
    assert.equal(await page.locator('.project > figure').count(),3);
    const b=page.locator('#bds-project-button-0'),d=page.locator('#bds-project-detail-0');assert.equal(await d.isHidden(),true);await b.focus();await page.keyboard.press('Enter');assert.equal(await d.isVisible(),true);await b.focus();await page.keyboard.press('Space');assert.equal(await d.isHidden(),true);
    const otherLang=lang==='en'?'es':'en',otherMode=mode==='light'?'dark':'light';await page.selectOption('#lang',otherLang);assert.equal(await page.locator('html').getAttribute('lang'),otherLang);await page.selectOption('#bds-mode',otherMode);assert.equal(await site.getAttribute('data-mode'),otherMode);await page.reload();assert.equal(await site.getAttribute('data-mode'),otherMode);assert.equal(await page.locator('html').getAttribute('lang'),otherLang);
    const active = async id => {
      await page.waitForFunction(id=>location.hash==='#'+id && document.querySelector(`nav a[href="#${id}"]`).getAttribute('aria-current')==='location',id,{timeout:5000});
      assert.equal(await page.locator('nav a[aria-current="location"]').count(),1);
    };
    for(const id of ['work','experience','contact']){
      await page.locator(`nav a[href="#${id}"]`).click(); await active(id);
    }
    await page.goBack(); await active('experience');
    await page.goForward(); await active('contact');
    await page.locator('nav a[href="#experience"]').focus();
    await page.keyboard.press('Enter'); await active('experience');
    await page.mouse.wheel(0,10000);
    await page.waitForFunction(()=>document.querySelector('nav a[href="#contact"]').getAttribute('aria-current')==='location' && scrollY+innerHeight>=document.documentElement.scrollHeight-4);
    r.navigationRegression=true;
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(failed,[]);r.pass=true;
   }catch(e){r.error=e.message;}finally{Object.assign(r,{errors,external,failed});await ctx.close();}
   console.log(`${r.pass?'PASS':'FAIL'} ${width}/${lang}/${mode}`,r.error||'');
  }
  const {ctx,page,errors,external,failed}=await setup({viewport:{width:1440,height:900}});
  try{await page.goto(url+'?lab=1');for(let i=0;i<9;i++){await page.selectOption('#style',String(i));assert.equal(await page.locator('#site').getAttribute('data-style'),String(i+1));report.prototypes.push(i+1);}assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(failed,[]);}finally{await ctx.close();}
  assert.equal(report.configurations.filter(x=>x.pass).length,16);assert.equal(report.prototypes.length,9);
 }catch(e){report.errors.push(e.message);process.exitCode=1;}finally{if(browser)await browser.close();server.close();const out=process.env.CI_REPORT||path.join(root,'validation','browser-report.json');fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');console.log('Report:',out);}
})();
