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
