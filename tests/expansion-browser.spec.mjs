import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
let server;
test.beforeAll(async()=>{
 server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1','--directory','dist'],{stdio:'ignore'});
 for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:8765/')).ok)return;}catch{}await new Promise(r=>setTimeout(r,200));}
 throw Error('Static server did not start');
});
test.afterAll(()=>server?.kill());
const slugs=['json-to-yaml','yaml-to-json','json-to-toon','toon-to-json','docx-to-markdown','pdf-to-markdown','parquet-to-csv','parquet-to-json','csv-to-parquet','epub-to-markdown','epub-to-txt','jxl-to-jpg','jxl-to-png','avif-to-webp','heic-to-avif','caf-to-mp3','caf-to-wav','m4a-to-opus','wav-to-opus','glb-to-stl','usdz-to-glb','svg-to-dxf'];
for(const slug of slugs)test(slug+' opens on mobile',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:8765/'+slug+'/');
 await expect(page.locator('#workspace input[type=file]')).toBeVisible();
 await expect(page.locator('#workspace')).toContainText('0 KB');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});
test('JSON to YAML conversion without network writes',async({page})=>{
 const writes=[];page.on('request',r=>{if(!['GET','HEAD'].includes(r.method()))writes.push(r.url());});
 await page.goto('http://127.0.0.1:8765/json-to-yaml/');
 await page.locator('#workspace textarea').first().fill('{"name":"bolt","qty":4}');
 await page.getByRole('button',{name:'Convert',exact:true}).click();
 await expect(page.locator('[data-output]')).toHaveValue(/name: bolt/);
 await expect(page.locator('[data-download]')).toBeEnabled();
 expect(writes).toEqual([]);
});

test('SVG calibration square exports 10 mm DXF lines',async({page})=>{
 await page.goto('http://127.0.0.1:8765/svg-to-dxf/');
 await page.locator('#workspace input[type=file]').setInputFiles({name:'square.svg',mimeType:'image/svg+xml',buffer:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0 L10 0 L10 10 L0 10 Z"/></svg>')});
 await page.locator('[data-mm]').fill('1');
 await page.getByRole('button',{name:'Convert',exact:true}).click();
 await expect(page.locator('[role=status]')).toContainText('4 line segments');
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download DXF'}).click()]);
 const {readFile}=await import('node:fs/promises');const dxf=await readFile(await download.path(),'utf8');
 expect(dxf).toContain('$INSUNITS');expect(dxf).toContain('11\r\n10\r\n');expect(dxf).toContain('21\r\n-10\r\n');
});
test('CSV to Parquet produces valid file signature',async({page})=>{
 test.setTimeout(90000);
 await page.goto('http://127.0.0.1:8765/csv-to-parquet/');
 await page.locator('#workspace input[type=file]').setInputFiles({name:'inventory.csv',mimeType:'text/csv',buffer:Buffer.from('name,qty\nbolt,4\nnut,8\n')});
 await page.getByRole('button',{name:'Convert',exact:true}).click();
 await expect(page.locator('[data-save]')).toBeEnabled({timeout:60000});
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-save]').click()]);
 const {readFile}=await import('node:fs/promises');const bytes=await readFile(await download.path());
 expect(bytes.subarray(0,4).toString()).toBe('PAR1');expect(bytes.subarray(-4).toString()).toBe('PAR1');
});
test('Malformed JSON does not enable download',async({page})=>{
 await page.goto('http://127.0.0.1:8765/json-to-yaml/');
 await page.locator('#workspace textarea').first().fill('{bad');
 await page.getByRole('button',{name:'Convert',exact:true}).click();
 await expect(page.locator('[data-download]')).toBeDisabled();
 await expect(page.locator('#workspace [role=status]')).not.toBeEmpty();
});
