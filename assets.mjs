import fs from 'node:fs/promises';
import {build} from 'esbuild';
await build({entryPoints:['ai-data.mjs'],bundle:true,platform:'browser',format:'esm',minify:true,splitting:true,outdir:'dist',entryNames:'[name]',chunkNames:'chunks/[name]-[hash]',outExtension:{'.js':'.mjs'}});
await build({entryPoints:['color.mjs'],bundle:true,platform:'browser',format:'esm',minify:true,splitting:true,outdir:'dist',entryNames:'[name]',chunkNames:'chunks/[name]-[hash]',outExtension:{'.js':'.mjs'}});
await fs.mkdir('dist/image-codecs',{recursive:true});
async function copyCodecAssets(dir){
 for(const entry of await fs.readdir(dir,{withFileTypes:true})){
  const source=dir+'/'+entry.name;
  if(entry.isDirectory())await copyCodecAssets(source);
  else if(/\.wasm$|\.worker\.js$/.test(entry.name)){
   await fs.copyFile(source,'dist/image-codecs/'+entry.name);
   await fs.copyFile(source,'dist/'+entry.name);
  }
 }
}
for(const pkg of ['jxl','avif'])await copyCodecAssets('node_modules/@jsquash/'+pkg+'/codec');
await build({entryPoints:['audio.mjs'],bundle:true,platform:'browser',format:'esm',minify:true,splitting:true,outdir:'dist',entryNames:'[name]',chunkNames:'chunks/[name]-[hash]',outExtension:{'.js':'.mjs'}});
await fs.mkdir('dist/ffmpeg',{recursive:true});
await fs.cp('node_modules/@ffmpeg/ffmpeg/dist/esm','dist/ffmpeg',{recursive:true});
for(const name of ['ffmpeg-core.js','ffmpeg-core.wasm'])await fs.copyFile('node_modules/@ffmpeg/core/dist/esm/'+name,'dist/ffmpeg/'+name);
await build({entryPoints:['cad.mjs'],bundle:true,platform:'browser',format:'esm',minify:true,splitting:true,outdir:'dist',entryNames:'[name]',chunkNames:'chunks/[name]-[hash]',outExtension:{'.js':'.mjs'}});
// Only browser modules and their public assets belong in the web root.
await fs.copyFile('node_modules/pdfjs-dist/build/pdf.worker.min.mjs','dist/pdf.worker.min.mjs');
await fs.mkdir('dist/duckdb',{recursive:true});
for(const name of ['duckdb-mvp.wasm','duckdb-browser-mvp.worker.js']) await fs.copyFile('node_modules/@duckdb/duckdb-wasm/dist/'+name,'dist/duckdb/'+name);
for (const name of ['corel.mjs','other.mjs','style.css','favicon.svg','workspace-feedback.mjs']) {
  await fs.copyFile(name, 'dist/'+name);
}
for (const folder of ['public']) {
  try { await fs.access(folder); } catch { continue; }
  await fs.cp(folder,'dist',{recursive:true});
}

 // Rasterize the approved SVG using the existing FFmpeg build dependency.
 const {execFileSync}=await import('node:child_process');
 const icons=new Map();
 for(const size of [16,32,48,96,180]){
  const png=execFileSync('ffmpeg',['-v','error','-c:v','librsvg','-width',String(size),'-height',String(size),'-i','favicon.svg','-frames:v','1','-c:v','png','-threads','1','-f','image2pipe','pipe:1']);
  icons.set(size,png);
 }
 for(const size of [32,96,180])await fs.writeFile('dist/'+(size===180?'apple-touch-icon.png':'favicon-'+size+'x'+size+'.png'),icons.get(size));
 const sizes=[16,32,48], header=Buffer.alloc(6+16*sizes.length);
 header.writeUInt16LE(1,2);header.writeUInt16LE(sizes.length,4);
 let offset=header.length;
 for(const [i,size] of sizes.entries()){
  const p=6+i*16,png=icons.get(size);
  header[p]=size;header[p+1]=size;
  header.writeUInt16LE(1,p+4);header.writeUInt16LE(32,p+6);
  header.writeUInt32LE(png.length,p+8);header.writeUInt32LE(offset,p+12);offset+=png.length;
 }
 await fs.writeFile('dist/favicon.ico',Buffer.concat([header,...sizes.map(size=>icons.get(size))]));
