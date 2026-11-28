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

async function convertFixture(page,slug,name,buffer){
 page.on('console',msg=>{if(msg.text().startsWith('[audio engine]'))console.log(slug,msg.text());});
 await page.goto('http://127.0.0.1:8765/'+slug+'/');
 await page.locator('#workspace input[type=file]').setInputFiles({name,mimeType:'application/octet-stream',buffer});
 await page.getByRole('button',{name:'Convert',exact:true}).click();
 try{await expect(page.locator('[data-run]')).toBeEnabled({timeout:60000});}catch(e){throw Error(slug+': '+await page.locator('#workspace [role=status]').innerText()+'; '+e.message);}
 const status=await page.locator('#workspace [role=status]').innerText();
 expect(await page.locator('[data-save]').isEnabled(),slug+': '+status).toBeTruthy();
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-save]').click()]);
 return (await import('node:fs/promises')).readFile(await download.path());
}
test('WAV to Opus produces Ogg Opus audio',async({page})=>{
 test.setTimeout(90000);
 const n=8000,b=Buffer.alloc(44+n*2);
 b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(8000,24);b.writeUInt32LE(16000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);
 for(let i=0;i<n;i++)b.writeInt16LE(Math.round(5000*Math.sin(i*2*Math.PI*440/8000)),44+i*2);
 const out=await convertFixture(page,'wav-to-opus','tone.wav',b);
 expect(out.subarray(0,4).toString()).toBe('OggS');expect(out.includes(Buffer.from('OpusHead'))).toBeTruthy();
});
test('GLB triangle exports scaled binary STL',async({page})=>{
 test.setTimeout(90000);
 const bin=Buffer.alloc(36);[0,0,0,0.01,0,0,0,0.01,0].forEach((v,i)=>bin.writeFloatLE(v,i*4));
 const model={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0}}]}],buffers:[{byteLength:36}],bufferViews:[{buffer:0,byteOffset:0,byteLength:36}],accessors:[{bufferView:0,componentType:5126,count:3,type:'VEC3',min:[0,0,0],max:[0.01,0.01,0]}]};
 let json=Buffer.from(JSON.stringify(model));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);
 const head=Buffer.alloc(20);head.writeUInt32LE(0x46546c67,0);head.writeUInt32LE(2,4);head.writeUInt32LE(28+json.length+bin.length,8);head.writeUInt32LE(json.length,12);head.writeUInt32LE(0x4e4f534a,16);
 const chunk=Buffer.alloc(8);chunk.writeUInt32LE(bin.length);chunk.writeUInt32LE(0x004e4942,4);
 const out=await convertFixture(page,'glb-to-stl','triangle.glb',Buffer.concat([head,json,chunk,bin]));
 expect(out.length).toBe(134);expect(out.readUInt32LE(80)).toBe(1);expect(out.readFloatLE(108)).toBeCloseTo(10,4);
});
test('EPUB chapter extraction follows spine order',async({page})=>{
 const {zipSync,strToU8}=await import('fflate');
 const entries={'META-INF/container.xml':'<container xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="book.opf"/></rootfiles></container>','book.opf':'<package xmlns="http://www.idpf.org/2007/opf"><manifest><item id="a" href="a.xhtml"/><item id="b" href="b.xhtml"/></manifest><spine><itemref idref="b"/><itemref idref="a"/></spine></package>','a.xhtml':'<html xmlns="http://www.w3.org/1999/xhtml"><body><h1>Second chapter</h1></body></html>','b.xhtml':'<html xmlns="http://www.w3.org/1999/xhtml"><body><h1>First chapter</h1></body></html>'};
 const zip=zipSync(Object.fromEntries(Object.entries(entries).map(([k,v])=>[k,strToU8(v)])));
 const out=await convertFixture(page,'epub-to-markdown','book.epub',Buffer.from(zip));expect(out.toString()).toMatch(/First chapter[\s\S]*Second chapter/);
});

test('PDF text extraction from known sample',async({page})=>{
 test.setTimeout(90000);
 const {readFile}=await import('node:fs/promises');
 const bytes=await readFile('public/samples/clevis-bracket.pdf');
 const out=await convertFixture(page,'pdf-to-markdown','clevis.pdf',bytes);
 expect(out.toString()).toContain('## Page 1');
 expect(out.toString().replace(/## Page \d+/g,'').trim().length).toBeGreaterThan(5);
});
test('DOCX preserves paragraph order',async({page})=>{
 const {zipSync,strToU8}=await import('fflate');
 const entries={'[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>','_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>','word/document.xml':'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Calibration document</w:t></w:r></w:p><w:p><w:r><w:t>Reference length is 10 mm.</w:t></w:r></w:p></w:body></w:document>'};
 const zip=zipSync(Object.fromEntries(Object.entries(entries).map(([k,v])=>[k,strToU8(v)])));
 await page.goto('http://127.0.0.1:8765/docx-to-markdown/');
 await page.locator('#workspace input[type=file]').setInputFiles({name:'calibration.docx',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',buffer:Buffer.from(zip)});
 await page.getByRole('button',{name:'Convert',exact:true}).click();
 await expect(page.locator('[data-output]')).toHaveValue(/Calibration document[\s\S]*Reference length is 10 mm/);
});
test('Capture actual website desktop and mobile screenshots',async({page})=>{
 const {mkdir}=await import('node:fs/promises');await mkdir('test-results/screenshots',{recursive:true});
 for(const [slug,name] of [['','homepage'],['json-to-yaml/','json-yaml'],['glb-to-stl/','glb-stl'],['wav-to-opus/','audio'],['jxl-to-png/','image']]){
 for(const [width,height,device] of [[1440,1000,'desktop'],[390,844,'mobile']]){
 await page.setViewportSize({width,height});await page.goto('http://127.0.0.1:8765/'+slug);
 if(slug)await expect(page.locator('#workspace input[type=file]')).toBeVisible();
 await page.screenshot({path:'test-results/screenshots/'+name+'-'+device+'.png',fullPage:true,animations:'disabled'});
 }}
});

test('Parquet round trip preserves inventory records',async({page})=>{
 test.setTimeout(120000);
 const parquet=await convertFixture(page,'csv-to-parquet','inventory.csv',Buffer.from('name,qty\nbolt,4\nnut,8\n'));
 const csv=await convertFixture(page,'parquet-to-csv','inventory.parquet',parquet);
 expect(csv.toString().trim().split(/\r?\n/)).toEqual(['name,qty','bolt,4','nut,8']);
 const json=await convertFixture(page,'parquet-to-json','inventory.parquet',parquet);
 expect(JSON.parse(json.toString())).toEqual([{name:'bolt',qty:4},{name:'nut',qty:8}]);
});
test('AVIF to WebP preserves dimensions',async({page})=>{
 test.setTimeout(90000);
 const {execFileSync}=await import('node:child_process');
 const avif=execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-f','lavfi','-i','color=c=red:s=32x24','-frames:v','1','-c:v','libaom-av1','-f','avif','-y','/tmp/rfc-fixture.avif']);
 const {readFile}=await import('node:fs/promises');
 const out=await convertFixture(page,'avif-to-webp','red.avif',await readFile('/tmp/rfc-fixture.avif'));
 expect(out.toString('ascii',0,4)).toBe('RIFF');expect(out.toString('ascii',8,12)).toBe('WEBP');
 const dimensions=await page.evaluate(async()=>{const img=document.querySelector('#workspace img');await img.decode();return [img.naturalWidth,img.naturalHeight];});
 expect(dimensions).toEqual([32,24]);
});

test('JPEG XL exports valid PNG and JPEG',async({page})=>{
 test.setTimeout(120000);
 const {execFileSync}=await import('node:child_process');const {writeFile,readFile}=await import('node:fs/promises');
 const ppm=Buffer.concat([Buffer.from('P6\n32 24\n255\n'),Buffer.alloc(32*24*3,120)]);
 await writeFile('/tmp/rfc-image.ppm',ppm);
 execFileSync('cjxl',['/tmp/rfc-image.ppm','/tmp/rfc-image.jxl']);
 const jxl=await readFile('/tmp/rfc-image.jxl');
 const png=await convertFixture(page,'jxl-to-png','sample.jxl',jxl);expect(png.subarray(0,8).toString('hex')).toBe('89504e470d0a1a0a');expect(png.readUInt32BE(16)).toBe(32);expect(png.readUInt32BE(20)).toBe(24);
 const jpg=await convertFixture(page,'jxl-to-jpg','sample.jxl',jxl);expect(jpg.subarray(0,2).toString('hex')).toBe('ffd8');
});
test('HEIC exports decodable AVIF',async({page})=>{
 test.setTimeout(120000);
 const {execFileSync}=await import('node:child_process');const {readFile}=await import('node:fs/promises');
 execFileSync('ffmpeg',['-loglevel','error','-f','lavfi','-i','color=c=blue:s=64x48','-frames:v','1','-y','/tmp/rfc-heic.png']);
 execFileSync('heif-enc',['/tmp/rfc-heic.png','-o','/tmp/rfc-fixture.heic']);
 const out=await convertFixture(page,'heic-to-avif','sample.heic',await readFile('/tmp/rfc-fixture.heic'));
 expect(out.toString('ascii',4,8)).toBe('ftyp');expect(out.subarray(8,32).includes(Buffer.from('avif'))).toBeTruthy();
 expect(await page.evaluate(async()=>{const img=document.querySelector('#workspace img');await img.decode();return [img.naturalWidth,img.naturalHeight];})).toEqual([64,48]);
});
test('CAF and M4A audio conversions',async({page})=>{
 test.setTimeout(180000);
 const {execFileSync}=await import('node:child_process');const {readFile}=await import('node:fs/promises');
 for(const [ext,codec] of [['caf','pcm_s16le'],['m4a','aac']])execFileSync('ffmpeg',['-loglevel','error','-f','lavfi','-i','sine=frequency=440:duration=1','-c:a',codec,'-y','/tmp/rfc-tone.'+ext]);
 const caf=await readFile('/tmp/rfc-tone.caf'),m4a=await readFile('/tmp/rfc-tone.m4a');
 const wav=await convertFixture(page,'caf-to-wav','tone.caf',caf);expect(wav.toString('ascii',0,4)).toBe('RIFF');expect(wav.toString('ascii',8,12)).toBe('WAVE');
 const mp3=await convertFixture(page,'caf-to-mp3','tone.caf',caf);expect(mp3.length).toBeGreaterThan(100);expect(mp3.toString('ascii',0,3)==='ID3'||mp3[0]===255).toBeTruthy();
 const opus=await convertFixture(page,'m4a-to-opus','tone.m4a',m4a);expect(opus.includes(Buffer.from('OpusHead'))).toBeTruthy();
});
test('USDZ static mesh exports GLB',async({page})=>{
 test.setTimeout(90000);
 const {zipSync,strToU8}=await import('fflate');
 const usda='#usda 1.0\n(\n defaultPrim = "Root"\n)\ndef Xform "Root" {\n def Mesh "Triangle" {\n int[] faceVertexCounts = [3]\n int[] faceVertexIndices = [0, 1, 2]\n point3f[] points = [(0, 0, 0), (1, 0, 0), (0, 1, 0)]\n uniform token subdivisionScheme = "none"\n }\n}\n';
 const zip=zipSync({'model.usda':strToU8(usda)},{level:0});
 const out=await convertFixture(page,'usdz-to-glb','triangle.usdz',Buffer.from(zip));expect(out.toString('ascii',0,4)).toBe('glTF');expect(out.readUInt32LE(4)).toBe(2);expect(out.readUInt32LE(8)).toBe(out.length);
});
