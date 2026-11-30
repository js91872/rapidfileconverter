const rows=[
["avif-to-png","AVIF to PNG","Convert AVIF still images to PNG.","avif","png","PNG preserves decoded transparency; HDR and metadata are not retained."],
["avif-to-jpg","AVIF to JPG","Convert AVIF still images to JPEG.","avif","jpeg","JPEG flattens transparency and uses lossy compression."],
["heic-to-jpg","HEIC to JPG","Convert an iPhone HEIC still photo to JPEG.","heic","jpeg","Live Photo video, HDR and metadata are not retained."],
["jfif-to-jpg","JFIF to JPG","Save a JFIF image as a JPEG file.","jfif","jpeg","Keep original JPEG bytes by default, or re-encode to adjust quality. Keep mode retains metadata."],
["webp-to-jpg","WebP to JPG","Convert a still WebP image to JPEG.","webp","jpeg","Animation is not preserved; transparent areas use the selected background."],
 ['jxl-to-jpg','JXL to JPG','Convert a JPEG XL image into a widely supported JPEG.','jxl','jpeg','JPEG does not support transparency. Transparent pixels are flattened on the selected background. This export is lossy.'],
 ['jxl-to-png','JXL to PNG','Decode a JPEG XL image and save its pixels as PNG.','jxl','png','PNG preserves the decoded 8-bit pixels and alpha channel, but does not restore information lost in the source. HDR and original metadata are not preserved.'],
 ['avif-to-webp','AVIF to WebP','Convert an AVIF image to WebP for use on the web.','avif','webp','WebP quality affects size and detail. Transparency is retained where supported. This tool exports a single still image, not an animation.'],
 ['heic-to-avif','HEIC to AVIF','Convert a HEIC photograph to an AVIF still image.','heic','avif','Only single still images are supported. Live Photo video, depth maps, HDR, EXIF and original color profiles are not retained.']
];
const limit=16000000;
function canvasFor(w,h){if(!w||!h||w*h>limit)throw Error('Choose an image of at most 16 megapixels.');const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
async function decode(file,from){
 if(from==='jxl'){
 const jxl=await import('@jsquash/jxl/decode.js');
 await jxl.init(await WebAssembly.compileStreaming(fetch('/image-codecs/jxl_dec.wasm')));
 const pixels=await jxl.default(await file.arrayBuffer());const c=canvasFor(pixels.width,pixels.height);c.getContext('2d').putImageData(pixels,0,0);return c;
 }
 let blob=file;
 if(from==='heic'){
 const {default:heic2any}=await import('heic2any');
 blob=await heic2any({blob:file,toType:'image/png'});if(Array.isArray(blob)){if(blob.length!==1)throw Error('Multi-image HEIC files are not supported.');blob=blob[0];}
 }
 const bitmap=await createImageBitmap(blob);
 try{const c=canvasFor(bitmap.width,bitmap.height);c.getContext('2d').drawImage(bitmap,0,0);return c;}finally{bitmap.close();}
}
function resizeImage(c,maxWidth,maxHeight){
 const scale=Math.min(1,maxWidth?maxWidth/c.width:1,maxHeight?maxHeight/c.height:1);
 if(scale===1)return c;
 const resized=canvasFor(Math.max(1,Math.round(c.width*scale)),Math.max(1,Math.round(c.height*scale)));
 resized.getContext('2d').drawImage(c,0,0,resized.width,resized.height);c.width=c.height=1;return resized;
}
async function encode(c,to,quality,bg){
 if(to==='jpeg'){const ctx=c.getContext('2d');ctx.globalCompositeOperation='destination-over';ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height);ctx.globalCompositeOperation='source-over';}
 if(to==='avif'){
 const avif=await import('@jsquash/avif/encode.js');
 await avif.init(await WebAssembly.compileStreaming(fetch('/image-codecs/avif_enc.wasm')));
 const bytes=await avif.default(c.getContext('2d').getImageData(0,0,c.width,c.height),{quality:Math.round(quality*100),speed:6});
 return new Blob([bytes],{type:'image/avif'});
 }
 const mime='image/'+to;
 const blob=await new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('Image encoding failed.')),mime,quality));
 if(blob.type!==mime)throw Error('Your browser cannot encode '+to.toUpperCase()+'.');
 return blob;
}
export default rows.map(([slug,title,description,from,to,note])=>({slug,title,description,guide:'<h2>Before converting</h2><p>'+note+'</p>',mount(root){
 root.innerHTML='<p><strong>0 KB file data uploaded</strong> · Local image processing</p><label class="dropzone image-drop">Choose or drop images (up to 10) <input multiple type="file" accept=".'+from+(from==='heic'?',.heif':'')+'"></label><p data-selection aria-live="polite">No images selected.</p><button type="button" data-clear disabled>Clear selection</button>'+(from==='jfif'?'<label>Conversion method <select data-method><option value="keep">Keep original JPEG data</option><option value="encode">Re-encode JPEG</option></select></label><p>Keep mode preserves all bytes, including metadata. Resizing and quality apply only when re-encoding.</p>':'')+'<details class="image-options"><summary>Optional output dimensions</summary><label>Maximum width (px) <input type="number" data-width min="1" max="16000000" step="1" placeholder="Original"></label><label>Maximum height (px) <input type="number" data-height min="1" max="16000000" step="1" placeholder="Original"></label><p>Aspect ratio is preserved; images are never enlarged.</p></details>'+(to==='png'?'':'<label>Quality <input type="range" min="10" max="100" value="85"><output>85%</output></label>')+(to==='jpeg'?'<label>Transparency background <input type="color" value="#ffffff"></label>':'')+'<button type="button" data-run>Convert</button><p role="status" aria-live="polite"></p><img alt="Converted image preview" hidden style="max-width:100%;max-height:420px;object-fit:contain"><button type="button" data-save disabled>Download '+to.toUpperCase()+'</button><div data-results></div><button type="button" data-zip disabled>Download all as ZIP</button><p>Up to 20 MiB per file, 50 MiB total input and 80 MiB total output per batch.</p>';
 const input=root.querySelector('[type=file]'),quality=root.querySelector('[type=range]'),bg=root.querySelector('[type=color]'),run=root.querySelector('[data-run]'),save=root.querySelector('[data-save]'),status=root.querySelector('[role=status]'),preview=root.querySelector('img');let results=[],busy=false;
 const list=root.querySelector('[data-results]'),zip=root.querySelector('[data-zip]'),method=root.querySelector('[data-method]'),width=root.querySelector('[data-width]'),height=root.querySelector('[data-height]');
 function reset(){for(const r of results)URL.revokeObjectURL(r.url);results=[];list.replaceChildren();preview.removeAttribute('src');preview.hidden=true;save.disabled=true;zip.disabled=true;status.textContent='';}
 function sync(){const keep=method?.value==='keep';for(const el of [width,height,quality,bg].filter(Boolean))el.disabled=busy||keep;}
 function download(url,name){const a=document.createElement('a');a.href=url;a.download=name;a.click();}
 const drop=root.querySelector('.image-drop'),selection=root.querySelector('[data-selection]'),clear=root.querySelector('[data-clear]');
 function selected(){reset();const files=Array.from(input.files);selection.textContent=files.length?files.length+' selected · '+(files.reduce((n,f)=>n+f.size,0)/1048576).toFixed(2)+' MiB':'No images selected.';clear.disabled=!files.length;}
 input.onchange=selected;clear.onclick=()=>{if(!busy){input.value='';selected();}};
 for(const event of ['dragenter','dragover'])drop.addEventListener(event,e=>{e.preventDefault();if(!busy)drop.classList.add('drag-active');});
 drop.addEventListener('dragleave',()=>drop.classList.remove('drag-active'));
 drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('drag-active');if(busy)return;const files=Array.from(e.dataTransfer.files);if(!files.length)return;const allowed=from==='heic'?['heic','heif']:[from];if(files.some(f=>!allowed.includes(f.name.split('.').pop().toLowerCase()))){status.textContent='Drop only supported '+from.toUpperCase()+' files.';return;}if(files.length>10||files.some(f=>f.size>20*1048576)||files.reduce((n,f)=>n+f.size,0)>50*1048576){status.textContent='Choose 1–10 images, up to 20 MiB each and 50 MiB combined.';return;}const transfer=new DataTransfer();files.forEach(f=>transfer.items.add(f));input.files=transfer.files;selected();});
 width.oninput=height.oninput=reset;if(method){method.onchange=()=>{reset();sync();};sync();}if(quality)quality.oninput=()=>{root.querySelector('output').textContent=quality.value+'%';reset();};if(bg)bg.oninput=reset;
 run.onclick=async()=>{if(busy)return;reset();const files=Array.from(input.files);if(!files.length||files.length>10||files.some(f=>f.size>20*1024*1024)||files.reduce((n,f)=>n+f.size,0)>50*1024*1024){status.textContent='Choose 1–10 images, up to 20 MiB each and 50 MiB combined.';return;}
 const keep=method?.value==='keep';if(!keep&&(!width.validity.valid||!height.validity.valid)){status.textContent='Enter valid positive whole-number dimensions.';return;}
 busy=true;const controls=[input,quality,bg,run,method,width,height,clear].filter(Boolean);controls.forEach(x=>x.disabled=true);let total=0,failed=0;const names=new Set();
 try{for(const [i,file] of files.entries()){status.textContent='Converting locally… '+(i+1)+' of '+files.length;let c;const row=document.createElement('p');list.append(row);
 try{c=await decode(file,from);let blob;if(keep){const h=new Uint8Array(await file.slice(0,3).arrayBuffer());if(h[0]!==255||h[1]!==216||h[2]!==255)throw Error('Not a JPEG signature.');blob=file.slice(0,file.size,'image/jpeg');}else{c=resizeImage(c,Number(width.value),Number(height.value));blob=await encode(c,to,Number(quality?.value||100)/100,bg?.value||'#ffffff');}
 if(total+blob.size>80*1024*1024)throw Error('Batch output limit reached.');
 const base=file.name.replace(/\.[^.]+$/,'').replace(/[^a-zA-Z0-9._-]/g,'_').slice(0,120)||'image',ext=to==='jpeg'?'jpg':to;let name=base+'.'+ext,n=2;while(names.has(name.toLowerCase()))name=base+'-'+(n++)+'.'+ext;names.add(name.toLowerCase());
 const url=URL.createObjectURL(blob);results.push({url,name,blob});total+=blob.size;
 row.textContent=file.name+' · '+c.width+' × '+c.height+' pixels · '+Math.ceil(file.size/1024)+' → '+Math.ceil(blob.size/1024)+' KB · ';const a=document.createElement('a');a.href=url;a.download=name;a.textContent='Download';row.append(a);
 if(results.length===1){preview.src=url;preview.hidden=false;}
 }catch(e){failed++;row.textContent=file.name+' — '+(e.message||'Conversion failed.');}finally{if(c)c.width=c.height=1;}
 }
 status.textContent=results.length+' converted, '+failed+' failed.';if(results.length===1)status.textContent+=' '+list.querySelector('p').textContent;save.textContent=results.length>1?'Download first image':'Download '+to.toUpperCase();
 }finally{busy=false;controls.forEach(x=>x.disabled=false);sync();save.disabled=!results.length;zip.disabled=results.length<2;}}
 save.onclick=()=>{if(results.length)download(results[0].url,results[0].name);};
 zip.onclick=async()=>{if(busy||results.length<2)return;busy=true;zip.disabled=true;const locked=[run,input,clear,method,width,height,quality,bg,save].filter(Boolean);locked.forEach(el=>el.disabled=true);try{const {zipSync}=await import('fflate');const entries=Object.create(null);for(const r of results)entries[r.name]=new Uint8Array(await r.blob.arrayBuffer());const url=URL.createObjectURL(new Blob([zipSync(entries,{level:0})],{type:'application/zip'}));download(url,'converted-images.zip');setTimeout(()=>URL.revokeObjectURL(url),30000);}catch(e){status.textContent='ZIP creation failed: '+e.message;}finally{busy=false;zip.disabled=results.length<2;locked.forEach(el=>el.disabled=false);sync();clear.disabled=!input.files.length;save.disabled=!results.length;}};

}}));
