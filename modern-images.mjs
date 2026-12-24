const rows=[
 ["avif-to-png","AVIF to PNG","Convert AVIF still images to PNG.","avif","png","PNG preserves decoded transparency; HDR and metadata are not retained."],
 ["avif-to-jpg","AVIF to JPG","Convert AVIF still images to JPEG.","avif","jpeg","JPEG flattens transparency and uses lossy compression."],
 ["heic-to-jpg","HEIC to JPG","Convert an iPhone HEIC still photo to JPEG.","heic","jpeg","Live Photo video, HDR and EXIF metadata are not retained. Decoded orientation follows browser image decoding."],
 ["jfif-to-jpg","JFIF to JPG","Save a JFIF image as a JPEG file.","jfif","jpeg","Keep original JPEG bytes by default, or re-encode to adjust quality. Keep mode retains metadata."],
 ["webp-to-jpg","WebP to JPG","Convert a still WebP image to JPEG.","webp","jpeg","Animation is not preserved; transparent areas use the selected background."],
 ["webp-to-jxl","WebP to JXL","Convert a still WebP image to JPEG XL (.jxl) in your browser.","webp","jxl","Encodes genuine JPEG XL using libjxl WebAssembly. Lossless mode preserves decoded RGBA pixels and alpha exactly; animation and original metadata are not preserved."],
 ['jxl-to-jpg','JXL to JPG','Convert a JPEG XL image into a widely supported JPEG.','jxl','jpeg','JPEG does not support transparency. Transparent pixels are flattened on the selected background. This export is lossy.'],
 ['jxl-to-png','JXL to PNG','Decode a JPEG XL image and save its pixels as PNG.','jxl','png','PNG preserves the decoded 8-bit pixels and alpha channel, but does not restore information lost in the source. HDR and original metadata are not preserved.'],
 ['avif-to-webp','AVIF to WebP','Convert an AVIF image to WebP for use on the web.','avif','webp','WebP quality affects size and detail. Transparency is retained where supported. This tool exports a single still image, not an animation.'],
 ['heic-to-avif','HEIC to AVIF','Convert a HEIC photograph to an AVIF still image.','heic','avif','Only single still images are supported. Live Photo video, depth maps, HDR, EXIF and original color profiles are not retained.']
];
const limit=16000000;
let jxlEncoderPromise=null;
function canvasFor(w,h){if(!w||!h||w*h>limit)throw Error('Choose an image of at most 16 megapixels.');const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
export function formatSizeDelta(inputBytes,outputBytes){
 if(!inputBytes||inputBytes<=0)return '';
 const pct=Math.round(((outputBytes-inputBytes)/inputBytes)*100);
 if(pct===0)return '0%';
 return (pct>0?'+':'')+pct+'%';
}
export function checkImageSignature(bytes,from){
 if(!bytes||bytes.length<12)throw Error('File is too small or empty to be a valid '+from.toUpperCase()+' image.');
 const ascii=(start,len)=>Array.from(bytes.subarray(start,start+len)).map(b=>String.fromCharCode(b)).join('');
 if(from==='webp'&&(ascii(0,4)!=='RIFF'||ascii(8,4)!=='WEBP'))throw Error('This file does not start with a valid WebP RIFF header.');
 if(from==='jfif'&&(bytes[0]!==0xff||bytes[1]!==0xd8||bytes[2]!==0xff))throw Error('This file does not start with a valid JPEG/JFIF signature.');
 if(from==='jxl'){
  const isRaw=bytes[0]===0xff&&bytes[1]===0x0a;
  const isBox=bytes[0]===0x00&&bytes[1]===0x00&&bytes[2]===0x00&&bytes[3]===0x0c&&ascii(4,4)==='JXL ';
  if(!isRaw&&!isBox)throw Error('This file does not start with a valid JPEG XL signature.');
 }
 if((from==='avif'||from==='heic')&&ascii(4,4)!=='ftyp')throw Error('This file does not start with a valid ISO BMFF ('+from.toUpperCase()+') header.');
}
async function getJxlEncoder(){
 if(!jxlEncoderPromise){
  jxlEncoderPromise=(async()=>{
   const [{default:factory},{initEmscriptenModule}]=await Promise.all([
    import('@jsquash/jxl/codec/enc/jxl_enc.js'),
    import('@jsquash/jxl/utils.js')
   ]);
   const mod=await WebAssembly.compileStreaming(fetch('/image-codecs/jxl_enc.wasm'));
   return initEmscriptenModule(factory,mod);
  })().catch(e=>{jxlEncoderPromise=null;throw e;});
 }
 return jxlEncoderPromise;
}
async function decode(file,from){
 const head=new Uint8Array(await file.slice(0,16).arrayBuffer());
 checkImageSignature(head,from);
 if(from==='jxl'){
  const jxl=await import('@jsquash/jxl/decode.js');
  await jxl.init(await WebAssembly.compileStreaming(fetch('/image-codecs/jxl_dec.wasm')));
  const pixels=await jxl.default(await file.arrayBuffer());const c=canvasFor(pixels.width,pixels.height);c.getContext('2d').putImageData(pixels,0,0);return {canvas:c,origW:pixels.width,origH:pixels.height};
 }
 let blob=file;
 if(from==='heic'){
  const {default:heic2any}=await import('heic2any');
  try{
   blob=await heic2any({blob:file,toType:'image/png'});
  }catch(e){
   const msg=e?.message||'';
   if(/already browser readable/i.test(msg))blob=file;
   else throw Error('Could not decode this HEIC/HEIF file. It may be corrupted or use an unsupported variant (e.g. burst or 10-bit HDR).');
  }
  if(Array.isArray(blob)){if(blob.length!==1)throw Error('Multi-image HEIC files are not supported.');blob=blob[0];}
 }
 let bitmap;
 try{bitmap=await createImageBitmap(blob,{imageOrientation:'from-image'});}
 catch{bitmap=await createImageBitmap(blob);}
 try{const c=canvasFor(bitmap.width,bitmap.height);c.getContext('2d').drawImage(bitmap,0,0);return {canvas:c,origW:bitmap.width,origH:bitmap.height};}finally{bitmap.close();}
}
function resizeImage(c,maxWidth,maxHeight){
 const scale=Math.min(1,maxWidth?maxWidth/c.width:1,maxHeight?maxHeight/c.height:1);
 if(scale===1)return c;
 const resized=canvasFor(Math.max(1,Math.round(c.width*scale)),Math.max(1,Math.round(c.height*scale)));
 resized.getContext('2d').drawImage(c,0,0,resized.width,resized.height);c.width=c.height=1;return resized;
}
async function encode(c,to,quality,bg,{lossless=false,effort=5}={}){
 if(to==='jpeg'){const ctx=c.getContext('2d');ctx.globalCompositeOperation='destination-over';ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height);ctx.globalCompositeOperation='source-over';}
 if(to==='avif'){
  const avif=await import('@jsquash/avif/encode.js');
  await avif.init(await WebAssembly.compileStreaming(fetch('/image-codecs/avif_enc.wasm')));
  const bytes=await avif.default(c.getContext('2d').getImageData(0,0,c.width,c.height),{quality:Math.round(quality*100),speed:6});
  return new Blob([bytes],{type:'image/avif'});
 }
 if(to==='jxl'){
  const [{defaultOptions},enc]=await Promise.all([import('@jsquash/jxl/meta.js'),getJxlEncoder()]);
  const imageData=c.getContext('2d').getImageData(0,0,c.width,c.height);
  const opts={...defaultOptions,effort:Number(effort)||5,quality:lossless?100:Math.round(quality*100),lossless:!!lossless,lossyModular:false,lossyPalette:false};
  const resultView=enc.encode(imageData.data,imageData.width,imageData.height,opts);
  if(!resultView)throw Error('JPEG XL encoding failed.');
  return new Blob([resultView],{type:'image/jxl'});
 }
 const mime='image/'+to;
 const blob=await new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('Image encoding failed.')),mime,quality));
 if(blob.type!==mime)throw Error('Your browser cannot encode '+to.toUpperCase()+'.');
 return blob;
}
function fmtKB(bytes){
 return bytes<1024?bytes+' B':bytes<1048576?(bytes/1024).toFixed(1)+' KB':(bytes/1048576).toFixed(2)+' MB';
}
export default rows.map(([slug,title,description,from,to,note])=>({slug,title,description,guide:'<h2>Before converting</h2><p>'+note+'</p>',mount(root){
 const isJxlOut=to==='jxl';
 root.innerHTML='<p><strong>0 KB file data uploaded</strong> · Local image processing</p>'
  +'<label class="dropzone image-drop">Choose or drop images (up to 10) <input multiple type="file" accept=".'+from+(from==='heic'?',.heif':'')+'"></label>'
  +'<p data-selection aria-live="polite">No images selected.</p>'
  +'<ul class="file-queue" data-queue hidden></ul>'
  +'<div class="tool-actions"><button type="button" data-clear class="btn-secondary" disabled>Clear selection</button></div>'
  +(from==='jfif'?'<label>Conversion method <select data-method><option value="keep">Keep original JPEG data</option><option value="encode">Re-encode JPEG</option></select></label><p>Keep mode preserves all bytes, including metadata. Resizing and quality apply only when re-encoding.</p>':'')
  +'<details class="image-options"><summary>Optional output dimensions</summary><label>Maximum width (px) <input type="number" data-width min="1" max="16000000" step="1" placeholder="Original"></label><label>Maximum height (px) <input type="number" data-height min="1" max="16000000" step="1" placeholder="Original"></label><p>Aspect ratio is preserved; images are never enlarged.</p></details>'
  +(isJxlOut?'<div class="tool-options"><label class="check-option"><input type="checkbox" data-lossless> Lossless JXL (exact decoded pixels &amp; alpha)</label><label>Encoding effort <select data-effort><option value="3">Fast (effort 3)</option><option value="5" selected>Balanced (effort 5)</option><option value="7">High compression (effort 7)</option></select></label></div>':'')
  +(to==='png'?'':'<label>Quality <input type="range" min="10" max="100" value="85"><output>85%</output></label>')
  +(to==='jpeg'?'<label>Transparency background <input type="color" value="#ffffff"></label>':'')
  +'<div class="tool-actions"><button type="button" data-run>Convert</button></div>'
  +'<progress data-progress max="100" value="0" hidden aria-label="Batch conversion progress"></progress>'
  +'<p role="status" aria-live="polite"></p>'
  +'<img alt="Converted image preview" hidden style="max-width:100%;max-height:420px;object-fit:contain">'
  +'<div class="tool-actions"><button type="button" data-save disabled>Download '+to.toUpperCase()+'</button><button type="button" data-zip class="btn-secondary" disabled>Download all as ZIP</button></div>'
  +'<div class="image-results" data-results></div>'
  +(isJxlOut?'<p class="compat-note"><strong>Browser support note:</strong> JPEG XL preview relies on browser decoding; Safari 17+ supports JXL natively, while some desktop browsers still require flags or an external viewer (such as <code>djxl</code> or XnView MP).</p>':'')
  +'<p>Up to 20 MiB per file, 50 MiB total input and 80 MiB total output per batch.</p>';
 const input=root.querySelector('[type=file]'),quality=root.querySelector('[type=range]'),bg=root.querySelector('[type=color]'),run=root.querySelector('[data-run]'),save=root.querySelector('[data-save]'),status=root.querySelector('[role=status]'),preview=root.querySelector('img');
 const list=root.querySelector('[data-results]'),zip=root.querySelector('[data-zip]'),method=root.querySelector('[data-method]'),width=root.querySelector('[data-width]'),height=root.querySelector('[data-height]');
 const queueEl=root.querySelector('[data-queue]'),progress=root.querySelector('[data-progress]'),losslessBox=root.querySelector('[data-lossless]'),effortSel=root.querySelector('[data-effort]');
 const drop=root.querySelector('.image-drop'),selection=root.querySelector('[data-selection]'),clear=root.querySelector('[data-clear]');
 let results=[],selectedFiles=[],thumbUrls=[],busy=false;
 function revokeThumbs(){for(const u of thumbUrls)URL.revokeObjectURL(u);thumbUrls=[];}
 function reset(){for(const r of results)URL.revokeObjectURL(r.url);results=[];revokeThumbs();list.replaceChildren();preview.removeAttribute('src');preview.hidden=true;save.disabled=true;zip.disabled=true;progress.hidden=true;progress.value=0;status.textContent='';}
 function sync(){const keep=method?.value==='keep',ll=losslessBox?.checked===true;for(const el of [width,height,bg].filter(Boolean))el.disabled=busy||keep;if(quality)quality.disabled=busy||keep||ll;if(losslessBox)losslessBox.disabled=busy;if(effortSel)effortSel.disabled=busy;}
 function download(url,name){const a=document.createElement('a');a.href=url;a.download=name;a.click();}
 function renderQueue(){
  queueEl.replaceChildren();
  queueEl.hidden=!selectedFiles.length;
  selectedFiles.forEach((f,idx)=>{
   const li=document.createElement('li');
   const label=document.createElement('span');label.textContent=f.name+' · '+fmtKB(f.size);
   const rm=document.createElement('button');rm.type='button';rm.className='queue-remove';rm.textContent='Remove';rm.disabled=busy;rm.setAttribute('aria-label','Remove '+f.name);
   rm.onclick=()=>{if(busy)return;selectedFiles.splice(idx,1);const dt=new DataTransfer();selectedFiles.forEach(x=>dt.items.add(x));input.files=dt.files;renderQueue();reset();updateSelectionText();};
   li.append(label,rm);queueEl.append(li);
  });
 }
 function updateSelectionText(){
  selection.textContent=selectedFiles.length?selectedFiles.length+' selected · '+(selectedFiles.reduce((n,f)=>n+f.size,0)/1048576).toFixed(2)+' MiB':'No images selected.';
  clear.disabled=!selectedFiles.length;
 }
 function selected(){reset();selectedFiles=Array.from(input.files);renderQueue();updateSelectionText();}
 input.onchange=selected;clear.onclick=()=>{if(!busy){input.value='';selected();}};
 for(const event of ['dragenter','dragover'])drop.addEventListener(event,e=>{e.preventDefault();if(!busy)drop.classList.add('drag-active');});
 drop.addEventListener('dragleave',()=>drop.classList.remove('drag-active'));
 drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('drag-active');if(busy)return;const files=Array.from(e.dataTransfer.files);if(!files.length)return;const allowed=from==='heic'?['heic','heif']:[from];if(files.some(f=>!allowed.includes(f.name.split('.').pop().toLowerCase()))){status.textContent='Drop only supported '+allowed.map(x=>'.'+x.toUpperCase()).join(' or ')+' files.';return;}if(files.length>10||files.some(f=>f.size>20*1048576)||files.reduce((n,f)=>n+f.size,0)>50*1048576){status.textContent='Choose 1–10 images, up to 20 MiB each and 50 MiB combined.';return;}const transfer=new DataTransfer();files.forEach(f=>transfer.items.add(f));input.files=transfer.files;selected();});
 width.oninput=height.oninput=reset;
 if(method){method.onchange=()=>{reset();sync();};sync();}
 if(quality)quality.oninput=()=>{root.querySelector('output').textContent=quality.value+'%';reset();};
 if(bg)bg.oninput=reset;
 if(losslessBox)losslessBox.onchange=()=>{reset();sync();};
 if(effortSel)effortSel.onchange=reset;
 run.onclick=async()=>{if(busy)return;reset();const files=selectedFiles.length?selectedFiles:Array.from(input.files);if(!files.length||files.length>10||files.some(f=>f.size>20*1024*1024)||files.reduce((n,f)=>n+f.size,0)>50*1024*1024){status.textContent='Choose 1–10 images, up to 20 MiB each and 50 MiB combined.';return;}
 const keep=method?.value==='keep';if(!keep&&(!width.validity.valid||!height.validity.valid)){status.textContent='Enter valid positive whole-number dimensions.';return;}
 busy=true;const controls=[input,quality,bg,run,method,width,height,clear,losslessBox,effortSel].filter(Boolean);controls.forEach(x=>x.disabled=true);
 queueEl.querySelectorAll('button').forEach(b=>b.disabled=true);
 progress.hidden=false;progress.value=0;
 let total=0,failed=0;const names=new Set();
 try{for(const [i,file] of files.entries()){
  status.textContent='Converting locally… '+(i+1)+' of '+files.length+' ('+file.name+')';
  progress.value=Math.round((i/files.length)*100);
  let c;const row=document.createElement('div');row.className='image-result-row';list.append(row);
  try{
   const decoded=await decode(file,from);c=decoded.canvas;
   const origW=decoded.origW,origH=decoded.origH;
   let blob;
   if(keep){
    const h=new Uint8Array(await file.slice(0,3).arrayBuffer());
    if(h[0]!==255||h[1]!==216||h[2]!==255)throw Error('Not a JPEG signature.');
    blob=file.slice(0,file.size,'image/jpeg');
   }else{
    c=resizeImage(c,Number(width.value),Number(height.value));
    blob=await encode(c,to,Number(quality?.value||100)/100,bg?.value||'#ffffff',{lossless:losslessBox?.checked===true,effort:Number(effortSel?.value||5)});
   }
   if(total+blob.size>80*1024*1024)throw Error('Batch output limit reached.');
   const base=file.name.replace(/\.[^.]+$/,'').replace(/[^a-zA-Z0-9._-]/g,'_').slice(0,120)||'image',ext=to==='jpeg'?'jpg':to;let name=base+'.'+ext,n=2;while(names.has(name.toLowerCase()))name=base+'-'+(n++)+'.'+ext;names.add(name.toLowerCase());
   const url=URL.createObjectURL(blob);results.push({url,name,blob});total+=blob.size;
   const thumb=document.createElement('img');thumb.className='result-thumb';thumb.alt=file.name+' thumbnail';thumb.width=56;thumb.height=56;
   if(to==='jxl'){
    // Many browsers cannot decode JXL in <img>; render the decoded source canvas preview instead.
    const tBlob=await new Promise(res=>c.toBlob(res,'image/png'));
    if(tBlob){const tUrl=URL.createObjectURL(tBlob);thumbUrls.push(tUrl);thumb.src=tUrl;}
   }else{thumb.src=url;}
   const info=document.createElement('div');info.className='result-meta';
   const delta=formatSizeDelta(file.size,blob.size);
   const dimText=(origW===c.width&&origH===c.height)?(c.width+' × '+c.height+' px'):(origW+' × '+origH+' → '+c.width+' × '+c.height+' px');
   info.textContent=file.name+' · '+dimText+' · '+fmtKB(file.size)+' → '+fmtKB(blob.size)+(delta?' ('+delta+')':'');
   const a=document.createElement('a');a.href=url;a.download=name;a.className='result-download';a.textContent='Download '+ext.toUpperCase();
   row.append(thumb,info,a);
   if(results.length===1&&to!=='jxl'){preview.src=url;preview.hidden=false;}
  }catch(e){failed++;row.classList.add('is-error');row.textContent=file.name+' — '+(e.message||'Conversion failed.');}
  finally{if(c)c.width=c.height=1;}
 }
 progress.value=100;
 status.textContent=results.length+' converted, '+failed+' failed.';
 if(results.length===1){const firstMeta=list.querySelector('.result-meta');if(firstMeta)status.textContent+=' '+firstMeta.textContent;}
 save.textContent=results.length>1?'Download first image':'Download '+to.toUpperCase();
 }finally{busy=false;controls.forEach(x=>x.disabled=false);queueEl.querySelectorAll('button').forEach(b=>b.disabled=false);sync();save.disabled=!results.length;zip.disabled=results.length<2;}}
 save.onclick=()=>{if(results.length)download(results[0].url,results[0].name);};
 zip.onclick=async()=>{if(busy||results.length<2)return;busy=true;zip.disabled=true;const locked=[run,input,clear,method,width,height,quality,bg,save,losslessBox,effortSel].filter(Boolean);locked.forEach(el=>el.disabled=true);try{const {zipSync}=await import('fflate');const entries=Object.create(null);for(const r of results)entries[r.name]=new Uint8Array(await r.blob.arrayBuffer());const url=URL.createObjectURL(new Blob([zipSync(entries,{level:0})],{type:'application/zip'}));download(url,'converted-images.zip');setTimeout(()=>URL.revokeObjectURL(url),30000);}catch(e){status.textContent='ZIP creation failed: '+e.message;}finally{busy=false;zip.disabled=results.length<2;locked.forEach(el=>el.disabled=false);sync();clear.disabled=!selectedFiles.length;save.disabled=!results.length;}};
}}));
