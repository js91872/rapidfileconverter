import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

async function walk(dir) {
 const files=[];
 for(const f of await fs.readdir(dir,{withFileTypes:true})) {
  const p=path.join(dir,f.name);
  if(f.isDirectory())files.push(...await walk(p));else files.push(p);
 }
 return files;
}
const paths=new Set(await walk('dist'));
const pages=[...paths].filter(p=>p.endsWith('/index.html'));
const sitemap=await fs.readFile('dist/sitemap.xml','utf8');
for(const p of pages){
 const html=await fs.readFile(p,'utf8');
 assert.equal((html.match(/<h1\b/g)||[]).length,1,p+' should have one h1');
 const canonical='https://rapidfileconverter.com/'+p.slice(5,-10);
 assert.ok(html.includes('href="'+canonical+'"'),p+' canonical');
 assert.ok(sitemap.includes('<loc>'+canonical+'</loc>'),p+' sitemap entry');
 for(const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)"/g)){
  const url=m[1];
  if(url.startsWith('/api/'))continue;
  assert.ok(paths.has('dist'+url+(url.endsWith('/')?'index.html':'')),p+' broken URL '+url);
 }
 for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
}
console.log('Validated headings, canonicals, sitemap, links and structured data on '+pages.length+' pages.');

const origin='https://rapidfileconverter.com';
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(urls).size,urls.length,'Duplicate sitemap URLs');
assert.equal(urls.length,pages.length,'Sitemap must match generated HTML inventory');
const titles=new Set(),descriptions=new Set(),incoming=new Map(pages.map(p=>['/'+p.slice(5,-10),0]));
for(const p of pages){
 const html=await fs.readFile(p,'utf8');
 const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
 const desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
 assert.ok(title&&desc,p+' missing metadata');
 assert.ok(!titles.has(title),p+' duplicate title');titles.add(title);
 assert.ok(!descriptions.has(desc),p+' duplicate description');descriptions.add(desc);
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1,p+' canonical count');
 assert.ok(!/<meta[^>]+name=["'](?:robots|googlebot)["'][^>]+content=["'][^"']*noindex/i.test(html),p+' unexpected noindex');
 for(const m of html.matchAll(/href="(\/[^"#?]*)"/g))if(incoming.has(m[1])&&m[1]!=='/'+p.slice(5,-10))incoming.set(m[1],incoming.get(m[1])+1);
}
for(const [route,count] of incoming)assert.ok(count>0||route==='/',route+' orphan page');
const robots=await fs.readFile('dist/robots.txt','utf8');
assert.ok(robots.includes('Sitemap: '+origin+'/sitemap.xml'));
assert.ok(!/^Disallow:\s*\/\s*$/m.test(robots),'Global crawl block');
if(process.env.RFC_PHASE2_PREVIEW!=='1'&&pages.some(p=>p==='dist/editorial-policy/index.html')){
 assert.equal(pages.length,61,'Unexpected launch inventory');
 for(const slug of ['m4a-to-opus','json-to-toon','heic-to-avif','usdz-to-glb','rgb-to-hex'])assert.ok(!urls.includes(origin+'/'+slug+'/'),'Backup exposed: '+slug);
}
console.log('Validated unique metadata, sitemap parity, indexability and internal discovery.');

/* Report actual rendered editorial depth; word counts are diagnostics, not search ranking rules. */
const audit=[];
const paragraphs=new Map();
for(const p of pages){
 const html=await fs.readFile(p,'utf8');
 const article=html.match(/<article class="guide[^"]*">([\s\S]*?)<\/article>/)?.[1];
 if(!article)continue;
 const plain=s=>s.replace(/<[^>]*>/g,' ').replace(/&(?:#\d+|#x[\da-f]+|\w+);/gi,' ').replace(/\s+/g,' ').trim();
 const words=plain(article).split(/\s+/).filter(Boolean).length;
 const route='/'+p.slice(5,-10);
 audit.push({route,words});
 for(const match of article.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)){
  const value=plain(match[1]).toLowerCase();
  if(value.split(/\s+/).length<30)continue;
  if(!paragraphs.has(value))paragraphs.set(value,new Set());
  paragraphs.get(value).add(route);
 }
}
audit.sort((a,b)=>a.words-b.words);
const duplicates=[...paragraphs.values()].filter(routes=>routes.size>1).map(routes=>[...routes]);
console.log('Rendered content audit:',JSON.stringify({pages:audit,duplicateParagraphRoutes:duplicates}));

/* Search intent diagnostics: exact phrase occurrences per 100 visible editorial words.
   No density threshold is a ranking requirement or a build failure. */
if(process.env.RFC_PHASE2_PREVIEW!=='1'){
 const {launchContent}=await import('./launch-content.mjs');
 const {guides}=await import('./editorial-guides.mjs');
 const normalize=s=>s.replace(/<[^>]*>/g,' ').replace(/&(?:#\d+|#x[\da-f]+|\w+);/gi,' ').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const count=(s,q)=>(' '+normalize(s)+' ').split(' '+normalize(q)+' ').length-1;
 const guideKeywords=['heic vs jpg','avif vs png','avif vs jpg','jfif vs jpg','webp','step vs stl','3d pdf','glb','svg vs dxf','3mf vs stl','pdf to markdown','word to markdown','extract text','eml','csv to json','json vs yaml','parquet vs csv','pdf to cdr','cdr to pdf','caf to mp3'];
 const targets=[...Object.keys(launchContent).map(slug=>({route:'/'+slug+'/',keyword:slug.replaceAll('-',' ')})),...guides.map((g,i)=>({route:'/guides/'+g.slug+'/',keyword:guideKeywords[i]}))];
 const report=[];
 for(const {route,keyword} of targets){
  const html=await fs.readFile('dist'+route+'index.html','utf8');
  const article=html.match(/<article class="guide[^"]*">([\s\S]*?)<\/article>/)?.[1]||'';
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1]||'';
  const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1]||'';
  const h1=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]||'';
  const headings=[...article.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(m=>m[1]).join(' ');
  const words=normalize(article).split(' ').filter(Boolean).length;
  const occurrences=count(article,keyword);
  report.push({route,keyword,words,occurrences,phraseFrequencyPer100Words:words?+(100*occurrences/words).toFixed(2):0,title:count(title,keyword)>0,description:count(description,keyword)>0,h1:count(h1,keyword)>0,h2:count(headings,keyword)>0,incomingLinks:incoming.get(route)||0});
 }
 assert.equal(report.length,45,'SEO audit launch coverage');
 console.log('Search intent audit:',JSON.stringify(report));
}

for(const [name,size] of [['favicon-32x32.png',32],['favicon-96x96.png',96],['apple-touch-icon.png',180]]){
 const png=await fs.readFile('dist/'+name);
 assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a',name+' PNG signature');
 assert.equal(png.readUInt32BE(16),size,name+' width');
 assert.equal(png.readUInt32BE(20),size,name+' height');
}
const ico=await fs.readFile('dist/favicon.ico');
assert.equal(ico.readUInt16LE(2),1,'ICO type');
assert.equal(ico.readUInt16LE(4),3,'ICO image count');
for(const [i,size] of [16,32,48].entries()){
 const p=6+i*16,offset=ico.readUInt32LE(p+12),length=ico.readUInt32LE(p+8);
 assert.equal(ico[p],size);assert.equal(ico[p+1],size);
 assert.ok(offset+length<=ico.length);
 assert.equal(ico.subarray(offset,offset+8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(ico.readUInt32BE(offset+16),size);assert.equal(ico.readUInt32BE(offset+20),size);
}
for(const p of pages){
 const html=await fs.readFile(p,'utf8');
 for(const name of ['favicon.svg','favicon.ico','favicon-32x32.png','favicon-96x96.png','apple-touch-icon.png'])assert.ok(html.includes('href="/'+name+'"'),p+' missing '+name);
}
console.log('Validated favicon files, dimensions and page declarations.');
