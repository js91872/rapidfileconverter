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
