import {test,expect} from '@playwright/test';
import {spawn,execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
let server;
test.beforeAll(async()=>{server=spawn('python3',['-m','http.server','8766','--bind','127.0.0.1','--directory','dist'],{stdio:'ignore'});for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:8766/')).ok)return;}catch{}await new Promise(r=>setTimeout(r,200));}throw Error('Server failed');});
test.afterAll(()=>server?.kill());
const base='http://127.0.0.1:8766/';
const launch=['avif-to-png','avif-to-jpg','heic-to-jpg','jfif-to-jpg','webp-to-jpg','webp-to-jxl','jxl-to-jpg','step-to-stl','step-to-3d-pdf','glb-to-stl','step-to-obj','svg-to-dxf','dxf-to-svg','pdf-to-markdown','docx-to-markdown','pdf-to-text','eml-to-pdf','csv-to-json','json-to-yaml','parquet-to-csv','pdf-to-cdr','cdr-to-pdf','caf-to-mp3','cdr-to-svg','3mf-to-stl','yaml-to-json'];
test('Launch inventory and sitemap exclude backups',async({page})=>{await page.goto(base);const sitemap=await (await fetch(base+'sitemap.xml')).text();for(const slug of launch)expect(sitemap).toContain('/'+slug+'/</loc>');for(const slug of ['m4a-to-opus','json-to-toon','heic-to-avif','usdz-to-glb','rgb-to-hex']){expect(sitemap).not.toContain('/'+slug+'/</loc>');expect((await fetch(base+slug+'/')).status).toBe(404);}expect(await page.locator('#tool-index .section-title').innerText()).toContain('26 converters');});
async function convert(page,slug,name,buffer){await page.goto(base+slug+'/');await page.locator('#workspace input[type=file]').setInputFiles({name,mimeType:'application/octet-stream',buffer});await page.locator('[data-run]').click();await expect(page.locator('[data-save]')).toBeEnabled({timeout:60000});const [d]=await Promise.all([page.waitForEvent('download'),page.locator('[data-save]').click()]);return readFile(await d.path());}
test('New image conversions produce correct signatures',async({page})=>{test.setTimeout(180000);for(const [ext,codec] of [['avif','libaom-av1'],['jpg','mjpeg'],['webp','libwebp'],['png','png']])execFileSync('ffmpeg',['-loglevel','error','-f','lavfi','-i','color=c=blue:s=64x48','-frames:v','1','-c:v',codec,'-threads','1','-y','/tmp/launch-image.'+ext]);execFileSync('heif-enc',['/tmp/launch-image.png','-o','/tmp/launch-image.heic']);for(const [slug,ext] of [['avif-to-png','avif'],['avif-to-jpg','avif'],['heic-to-jpg','heic'],['jfif-to-jpg','jpg'],['webp-to-jpg','webp']]){const out=await convert(page,slug,'image.'+(slug==='jfif-to-jpg'?'jfif':ext),await readFile('/tmp/launch-image.'+ext));expect(out.subarray(0,slug.endsWith('png')?8:2).toString('hex')).toBe(slug.endsWith('png')?'89504e470d0a1a0a':'ffd8');}});
test('CSV identifiers retain leading zeros',async({page})=>{const out=await convert(page,'csv-to-json','records.csv',Buffer.from('id,name\n001,bolt\n'));expect(JSON.parse(out.toString())).toEqual([{id:'001',name:'bolt'}]);});
test('PDF to text does not insert Markdown page headings',async({page})=>{const out=await convert(page,'pdf-to-text','sample.pdf',await readFile('public/samples/clevis-bracket.pdf'));expect(out.toString()).toContain('Page 1');expect(out.toString()).not.toContain('## Page');});

test('Published sample files are downloadable and linked',async({page})=>{
 for(const [slug,name] of [['csv-to-json','inventory.csv'],['json-to-yaml','configuration.json'],['yaml-to-json','configuration.yaml'],['svg-to-dxf','calibration-square.svg'],['eml-to-pdf','delivery-example.eml'],['pdf-to-text','sample-text-document.pdf'],['pdf-to-markdown','clevis-bracket.pdf'],['webp-to-jxl','sample-badge.webp'],['pdf-to-cdr','vector-logo-sample.pdf']]){
 await page.goto(base+slug+'/');await expect(page.locator('a[download][href="/samples/'+name+'"]').first()).toBeVisible();expect((await fetch(base+'samples/'+name)).ok).toBeTruthy();
 }
});
test('Published CSV fixture produces expected records',async({page})=>{
 const out=await convert(page,'csv-to-json','inventory.csv',await readFile('public/samples/inventory.csv'));
 expect(JSON.parse(out.toString())).toEqual([{id:'001',name:'bolt',qty:'4'},{id:'002',name:'nut',qty:'8'}]);
});
test('Published SVG fixture produces calibrated DXF',async({page})=>{
 await page.goto(base+'svg-to-dxf/');await page.locator('#workspace input[type=file]').setInputFiles('public/samples/calibration-square.svg');await page.locator('[data-mm]').fill('1');await page.getByRole('button',{name:'Convert',exact:true}).click();await expect(page.locator('[role=status]')).toContainText('4 line segments');
 const [d]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download DXF'}).click()]);const out=await readFile(await d.path(),'utf8');expect(out).toContain('11\r\n10\r\n');expect(out).toContain('21\r\n-10\r\n');
});

test('Launch pages remain within mobile and desktop viewports',async({page})=>{
 test.setTimeout(180000);
 for(const width of [360,390,1440]){
 await page.setViewportSize({width,height:900});
 for(const route of ['',...launch.map(s=>s+'/'),'guides/','privacy/','editorial-policy/',...['cad','coreldraw','color','files','ai-data','audio'].map(s=>'hubs/'+s+'/')]){
 await page.goto(base+route);await expect(page.locator('h1')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' at '+width).toBeTruthy();
 }
 }
});
test('Capture focused launch desktop and mobile screenshots',async({page})=>{
 test.setTimeout(90000);
 for(const [name,width,height] of [['desktop',1440,1000],['mobile',390,844]]){
 await page.setViewportSize({width,height});
 for(const route of ['', 'heic-to-jpg/','step-to-stl/','csv-to-json/','guides/','editorial-policy/']){
 await page.goto(base+route);await page.screenshot({path:'test-results/launch/'+(route.replaceAll('/','')||'home')+'-'+name+'.png',fullPage:true});
 }
 }
});

test('Capture genuine completed conversion evidence',async({page},testInfo)=>{
 test.setTimeout(180000);
 await page.setViewportSize({width:1280,height:1000});
 for(const [slug,name,signature] of [
  ['avif-to-png','sample.avif','89504e470d0a1a0a'],
  ['csv-to-json','inventory.csv',null],
  ['pdf-to-text','clevis-bracket.pdf',null]
 ]){
  const sample=await page.request.get(base+slug+'/');
  expect(sample.ok()).toBeTruthy();
  await page.goto(base+slug+'/');
  let file=name;
  if(slug==='avif-to-png'){
   const href=await page.locator('a[download][href$=".avif"]').first().getAttribute('href');
   file=href.split('/').pop();
  }
  const output=await convert(page,slug,file,await readFile('public/samples/'+file));
  if(signature)expect(output.subarray(0,8).toString('hex')).toBe(signature);
  if(slug==='csv-to-json')expect(JSON.parse(output.toString())).toEqual([{id:'001',name:'bolt',qty:'4'},{id:'002',name:'nut',qty:'8'}]);
  if(slug==='pdf-to-text')expect(output.toString()).toContain('Page 1');
  await expect(page.locator('[data-save]')).toBeEnabled();
  await page.locator('#workspace').screenshot({path:'test-results/evidence/'+slug+'.png',animations:'disabled'});
  await testInfo.attach(slug+'-output',{body:output,contentType:slug==='avif-to-png'?'image/png':slug==='csv-to-json'?'application/json':'text/plain'});
 }
 await page.goto(base+'svg-to-dxf/');
 await page.locator('#workspace input[type=file]').setInputFiles('public/samples/calibration-square.svg');
 await page.locator('[data-mm]').fill('1');
 await page.getByRole('button',{name:'Convert',exact:true}).click();
 await expect(page.locator('[role=status]')).toContainText('4 line segments');
 const [d]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download DXF'}).click()]);
 const output=await readFile(await d.path());
 expect(output.toString()).toContain('11\r\n10\r\n');
 await page.locator('#workspace').screenshot({path:'test-results/evidence/svg-to-dxf.png',animations:'disabled'});
 await testInfo.attach('svg-to-dxf-output',{body:output,contentType:'application/octet-stream'});
});

test('Converter headings render at intended sizes and stylesheet is versioned',async({page})=>{for(const [width,size] of [[1440,'36px'],[800,'32px'],[390,'28px']]){await page.setViewportSize({width,height:900});await page.goto(base+'step-to-stl/');await expect(page.locator('.tool-heading h1')).toHaveText('STEP to STL Converter');await expect(page.locator('.tool-heading h1')).toHaveCSS('font-size',size);await expect(page.locator('link[rel=stylesheet]')).toHaveAttribute('href',/style[.]css[?]v=[a-f0-9]{16}$/);await expect(page).toHaveTitle('Free STEP to STL Converter Online | RapidFileConverter');}});
