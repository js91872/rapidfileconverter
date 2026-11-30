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
 root.innerHTML='<p><strong>0 KB file data uploaded</strong> · Local image processing</p><label>Choose image <input type="file" accept=".'+from+(from==='heic'?',.heif':'')+'"></label>'+(from==='jfif'?'<label>Conversion method <select data-method><option value="keep">Keep original JPEG data</option><option value="encode">Re-encode JPEG</option></select></label><p>Keep mode preserves all bytes, including metadata. Resizing and quality apply only when re-encoding.</p>':'')+'<details class="image-options"><summary>Optional output dimensions</summary><label>Maximum width (px) <input type="number" data-width min="1" max="16000000" step="1" placeholder="Original"></label><label>Maximum height (px) <input type="number" data-height min="1" max="16000000" step="1" placeholder="Original"></label><p>Aspect ratio is preserved; images are never enlarged.</p></details>'+(to==='png'?'':'<label>Quality <input type="range" min="10" max="100" value="85"><output>85%</output></label>')+(to==='jpeg'?'<label>Transparency background <input type="color" value="#ffffff"></label>':'')+'<button type="button" data-run>Convert</button><p role="status" aria-live="polite"></p><img alt="Converted image preview" hidden style="max-width:100%;max-height:420px;object-fit:contain"><button type="button" data-save disabled>Download '+to.toUpperCase()+'</button>';
 const input=root.querySelector('[type=file]'),quality=root.querySelector('[type=range]'),bg=root.querySelector('[type=color]'),run=root.querySelector('[data-run]'),save=root.querySelector('[data-save]'),status=root.querySelector('[role=status]'),preview=root.querySelector('img');let url=null,name='';
 function reset(){if(url)URL.revokeObjectURL(url);url=null;preview.removeAttribute('src');preview.hidden=true;save.disabled=true;status.textContent='';}
 const method=root.querySelector('[data-method]'),width=root.querySelector('[data-width]'),height=root.querySelector('[data-height]');
 function sync(){const keep=method?.value==='keep';for(const el of [width,height,quality,bg].filter(Boolean))el.disabled=keep;reset();}
 input.onchange=reset;width.oninput=height.oninput=reset;if(method){method.onchange=sync;sync();}if(quality)quality.oninput=()=>{root.querySelector('output').textContent=quality.value+'%';reset();};if(bg)bg.oninput=reset;
 run.onclick=async()=>{reset();const file=input.files[0];if(!file||file.size>20*1024*1024){status.textContent='Choose an image up to 20 MB.';return;}const controls=[input,quality,bg,run,method,width,height].filter(Boolean);controls.forEach(x=>x.disabled=true);status.textContent='Converting locally…';
 try{const keep=method?.value==='keep';let c=await decode(file,from);let blob;
 if(keep){const h=new Uint8Array(await file.slice(0,3).arrayBuffer());if(h[0]!==255||h[1]!==216||h[2]!==255)throw Error('This file does not have a JPEG signature. Choose Re-encode JPEG instead.');blob=file.slice(0,file.size,'image/jpeg');}
 else{if(!width.validity.valid||!height.validity.valid)throw Error('Enter valid positive whole-number dimensions.');c=resizeImage(c,Number(width.value),Number(height.value));blob=await encode(c,to,Number(quality?.value||100)/100,bg?.value||'#ffffff');}url=URL.createObjectURL(blob);name=file.name.replace(/\.[^.]+$/,'')+'.'+(to==='jpeg'?'jpg':to);preview.src=url;preview.hidden=false;save.disabled=false;status.textContent=c.width+' × '+c.height+' pixels · '+Math.ceil(blob.size/1024)+' KB';c.width=c.height=1;}catch(e){status.textContent=e.message||'Could not convert this image.';}finally{controls.forEach(x=>x.disabled=false);if(method?.value==='keep')for(const el of [width,height,quality,bg].filter(Boolean))el.disabled=true;}};
 save.onclick=()=>{if(!url)return;const a=document.createElement('a');a.href=url;a.download=name;a.click();};
}}));
