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
for (const name of ['corel.mjs','other.mjs','style.css','favicon.svg']) {
  await fs.copyFile(name, 'dist/'+name);
}
for (const folder of ['public']) {
  try { await fs.access(folder); } catch { continue; }
  await fs.cp(folder,'dist',{recursive:true});
}
