const rows=[
 ['pdf-to-text','PDF to Text','Extract selectable text from a PDF into a plain text file.','pdf','txt','Scanned pages require OCR. Reading order is approximate; compare columns and tables against the original.'],
 ['csv-to-json','CSV to JSON','Convert a CSV table into a JSON array of records.','csv','json','The first row supplies field names. Values are kept as strings to preserve leading zeros; empty values may become null. Check headers and delimiters before importing.'],
 ['pdf-to-markdown','PDF to Markdown','Extract selectable PDF text into Markdown with page headings.','pdf','md','Text-based PDFs only. Reading order is approximate; tables, equations, columns and scanned pages require manual review. No OCR is performed.'],
 ['epub-to-markdown','EPUB to Markdown','Extract chapters from DRM-free EPUB books into Markdown.','epub','md','Chapters follow the EPUB spine. Images and complex layout are omitted; headings, lists and links are retained where possible. Encrypted books are not supported.'],
 ['epub-to-txt','EPUB to TXT','Extract readable chapter text from a DRM-free EPUB.','epub','txt','Formatting and images are omitted. Chapter order follows the EPUB spine. Encrypted books are not supported.'],
 ['parquet-to-csv','Parquet to CSV','Export Parquet records to a spreadsheet-compatible CSV file.','parquet','csv','CSV loses column types and nested structures may be represented as text. Review identifiers and dates before opening in a spreadsheet.'],
 ['parquet-to-json','Parquet to JSON','Export Parquet records as a JSON array.','parquet','json','JSON does not preserve all Parquet types. Large integers may lose precision in JavaScript consumers. Review nested values and timestamps.'],
 ['csv-to-parquet','CSV to Parquet','Convert CSV rows to a compressed Parquet dataset.','csv','parquet','Column types are inferred automatically. Review leading zeros, date formats and mixed-type columns before relying on the output.']
];
const textDecoder=new TextDecoder();
export function parsePageRange(spec,numPages){
 const clean=(spec||'').trim();
 if(!clean)return Array.from({length:numPages},(_,i)=>i+1);
 const set=new Set();
 for(const part of clean.split(',')){
  const token=part.trim();
  if(!token)continue;
  const m=token.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
  if(!m)throw Error('Enter a valid page range such as "1-3, 5".');
  const start=Number(m[1]),end=m[2]?Number(m[2]):start;
  if(start<1||end<1||start>end||end>numPages)throw Error('Page range must be between 1 and '+numPages+'.');
  for(let p=start;p<=end;p++)set.add(p);
 }
 if(!set.size)throw Error('Enter at least one valid page number.');
 return [...set].sort((a,b)=>a-b);
}
export function textStats(text){
 const trimmed=text.trim();
 return {
  chars:text.length,
  words:trimmed?trimmed.split(/\s+/).length:0,
  lines:text?text.replace(/\r?\n$/,'').split(/\r?\n/).length:0
 };
}
function extractPageLines(items){
 const lines=[];let line='',lastY=null,lastHeight=10;
 for(const item of items){
  if(!('str' in item))continue;
  const text=item.str.replace(/\u00a0/g,' ');
  const y=item.transform[5];
  const h=Math.abs(item.height||item.transform[3]||10);
  if(lastY!==null){
   const dy=Math.abs(y-lastY);
   const threshold=Math.max(3,Math.min(h,lastHeight)*0.45);
   if(dy>threshold){
    if(line.trim())lines.push(line.replace(/[ \t]{2,}/g,' ').trim());
    if(dy>Math.max(18,Math.max(h,lastHeight)*1.75)&&lines.length&&lines.at(-1)!=='')lines.push('');
    line='';
   }
  }
  if(text){
   line+=(line&&!/\s$/.test(line)&&!/^\s/.test(text)?' ':'')+text;
  }
  lastY=y;if(h>0)lastHeight=h;
  if(item.hasEOL){
   if(line.trim())lines.push(line.replace(/[ \t]{2,}/g,' ').trim());
   line='';lastY=null;
  }
 }
 if(line.trim())lines.push(line.replace(/[ \t]{2,}/g,' ').trim());
 return lines.join('\n').replace(/\n{3,}/g,'\n\n').trim();
}
async function pdfMarkdown(file,markdown=true,{pageRange='',includeHeaders=true,onProgress}={}){
 const head=textDecoder.decode(new Uint8Array(await file.slice(0,1024).arrayBuffer()));
 if(!head.includes('%PDF-'))throw Error('This file does not have a valid PDF header. Choose a real PDF file.');
 const pdfjs=await import('pdfjs-dist');
 pdfjs.GlobalWorkerOptions.workerSrc='/pdf.worker.min.mjs';
 let doc;
 try{
  doc=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise;
 }catch(e){
  if(e?.name==='PasswordException'||/password/i.test(e?.message||''))throw Error('This PDF is password-protected. Unlock it in a trusted PDF reader first — passwords are never uploaded or decrypted here.');
  throw Error('Could not open this PDF. It may be corrupted or use an unsupported structure.');
 }
 try{
  if(doc.numPages>300)throw Error('Choose a PDF with at most 300 pages.');
  const selected=parsePageRange(pageRange,doc.numPages);
  const pages=[],emptyPages=[];let count=0;
  for(let idx=0;idx<selected.length;idx++){
   const i=selected[idx];
   if(onProgress)onProgress(idx+1,selected.length,i);
   const p=await doc.getPage(i), t=await p.getTextContent();
   const body=extractPageLines(t.items);
   count+=body.replace(/\s+/g,'').length;
   if(!body)emptyPages.push(i);
   const header=includeHeaders?((markdown?'## Page ':'Page ')+i+'\n\n'):'';
   pages.push(header+(body||'[No selectable text on this page — it may be scanned or image-only]'));
   p.cleanup();
  }
  if(!count)throw Error('No selectable text found on the selected page'+(selected.length>1?'s':'')+'. This PDF appears to be scanned or image-only and requires OCR (optical character recognition).');
  return {
   text:pages.join('\n\n')+'\n',
   totalPages:doc.numPages,
   extractedPages:selected.length,
   emptyPages
  };
 }finally{await doc.destroy();}
}
function xml(raw){const d=new DOMParser().parseFromString(raw,'application/xml');if(d.querySelector('parsererror'))throw Error('Invalid EPUB XML.');return d;}
function elements(d,name){return Array.from(d.getElementsByTagNameNS('*',name));}
function resolvePath(base,href){const u=new URL(href,'https://epub.invalid/'+base);if(u.origin!=='https://epub.invalid')throw Error('External EPUB chapter is unsupported.');return decodeURIComponent(u.pathname.slice(1));}
async function epub(file,markdown){
 const {unzipSync}=await import('fflate');
 let total=0;const entries=unzipSync(new Uint8Array(await file.arrayBuffer()),{filter:f=>{total+=f.originalSize;if(total>80*1024*1024)throw Error('Expanded EPUB exceeds 80 MB.');return true;}});
 const read=p=>{if(!entries[p])throw Error('Missing EPUB entry: '+p);return textDecoder.decode(entries[p]);};
 if(entries['META-INF/encryption.xml'])throw Error('Encrypted EPUB entries are not supported.');
 const root=elements(xml(read('META-INF/container.xml')),'rootfile')[0]?.getAttribute('full-path');if(!root)throw Error('EPUB package not found.');
 const pkg=xml(read(root)),manifest=new Map(elements(pkg,'item').map(x=>[x.getAttribute('id'),x.getAttribute('href')]));
 const spine=elements(pkg,'itemref');if(!spine.length||spine.length>500)throw Error('Unsupported EPUB chapter count.');
 const {default:TurndownService}=await import('turndown');
 const td=new TurndownService({headingStyle:'atx',codeBlockStyle:'fenced'});td.remove(['script','style','img','iframe','svg']);
 const chapters=[];
 for(const ref of spine){const href=manifest.get(ref.getAttribute('idref'));if(!href)throw Error('Missing chapter reference.');
 const d=xml(read(resolvePath(root,href)));const body=elements(d,'body')[0];if(!body)continue;
 for(const tag of ['script','style','img','iframe','svg','link','object','video','audio'])for(const el of elements(body,tag))el.remove();
 if(markdown)chapters.push(td.turndown(body.innerHTML));else {for(const tag of ['p','div','h1','h2','h3','h4','li','br','section'])for(const el of elements(body,tag))el.appendChild(d.createTextNode('\n'));chapters.push(body.textContent.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim());}
 }
 const out=chapters.filter(x=>x.trim()).join('\n\n');if(!out.trim())throw Error('No readable chapter text found.');return out+'\n';
}
async function data(file,from,to){
 const duck=await import('@duckdb/duckdb-wasm');
 const bundle={mainModule:'/duckdb/duckdb-mvp.wasm',mainWorker:'/duckdb/duckdb-browser-mvp.worker.js'};
 const worker=new Worker(bundle.mainWorker),db=new duck.AsyncDuckDB(new duck.VoidLogger(),worker);
 let conn;
 try{await db.instantiate(bundle.mainModule);await db.registerFileBuffer('input.'+from,new Uint8Array(await file.arrayBuffer()));conn=await db.connect();
 const source=from==='csv'?"read_csv_auto('input.csv', header=true, all_varchar="+(to==='json'?'true':'false')+")":"read_parquet('input.parquet')";
 const format=to==='csv'?'CSV, HEADER true':to==='json'?'JSON, ARRAY true':'PARQUET, COMPRESSION ZSTD';
 await conn.query("COPY (SELECT * FROM "+source+") TO 'output."+to+"' (FORMAT "+format+")");
 const bytes=await db.copyFileToBuffer('output.'+to);if(bytes.byteLength>100*1024*1024)throw Error('Output exceeds 100 MB.');
 return bytes;
 }finally{try{if(conn)await conn.close();}finally{try{await db.terminate();}finally{worker.terminate();}}}
}
export default rows.map(([slug,title,description,from,to,note])=>({slug,title,description,guide:'<h2>What to expect from the output</h2><p>'+note+'</p><h2>Convert on your device</h2><p>Choose a file up to 25 MB, convert it, review the preview and download the result. File contents are processed locally; conversion libraries are served by this website.</p>',mount(root){
 const isPdf=from==='pdf';
 root.innerHTML='<p><strong>0 KB file data uploaded</strong> · Local processing</p>'
  +'<label class="dropzone">Choose or drop a '+from.toUpperCase()+' file <input type="file" accept=".'+from+'"></label>'
  +(isPdf?'<div class="tool-options"><label>Page range (optional)<input type="text" data-pages placeholder="All pages (e.g. 1-3, 5)" autocomplete="off"></label><label class="check-option"><input type="checkbox" data-headers checked> Include page markers</label></div>':'')
  +'<div class="tool-actions"><button type="button" data-run>Convert</button><button type="button" data-clear class="btn-secondary" disabled>Clear</button></div>'
  +(isPdf?'<progress data-progress max="100" value="0" hidden aria-label="Extraction progress"></progress>':'')
  +'<p role="status" aria-live="polite"></p>'
  +(isPdf?'<p class="text-stats" data-stats hidden></p>':'')
  +'<label>Output preview<textarea readonly rows="12" style="width:100%" placeholder="Extracted output will appear here…"></textarea></label>'
  +'<div class="tool-actions"><button type="button" data-save disabled>Download .'+to+'</button>'
  +(to==='txt'||to==='md'||to==='json'||to==='csv'?'<button type="button" data-copy class="btn-secondary" disabled>Copy text</button>':'')
  +'</div>';
 const input=root.querySelector('input[type=file]'),run=root.querySelector('[data-run]'),clear=root.querySelector('[data-clear]'),save=root.querySelector('[data-save]'),copy=root.querySelector('[data-copy]'),status=root.querySelector('[role=status]'),preview=root.querySelector('textarea');
 const drop=root.querySelector('.dropzone'),pageInput=root.querySelector('[data-pages]'),headerBox=root.querySelector('[data-headers]'),progress=root.querySelector('[data-progress]'),stats=root.querySelector('[data-stats]');
 let output=null,name='';
 function resetOutput(){
  output=null;save.disabled=true;if(copy)copy.disabled=true;preview.value='';status.textContent='';
  if(progress){progress.hidden=true;progress.value=0;}
  if(stats){stats.hidden=true;stats.textContent='';}
 }
 function syncClear(){clear.disabled=!input.files.length&&!output&&!(pageInput?.value);}
 input.onchange=()=>{resetOutput();syncClear();};
 if(pageInput)pageInput.oninput=()=>{resetOutput();syncClear();};
 if(headerBox)headerBox.onchange=resetOutput;
 clear.onclick=()=>{if(run.disabled)return;input.value='';if(pageInput)pageInput.value='';resetOutput();syncClear();};
 for(const event of ['dragenter','dragover'])drop.addEventListener(event,e=>{e.preventDefault();if(!input.disabled)drop.classList.add('is-dragging');});
 drop.addEventListener('dragleave',()=>drop.classList.remove('is-dragging'));
 drop.addEventListener('drop',e=>{
  e.preventDefault();drop.classList.remove('is-dragging');if(input.disabled)return;
  const files=Array.from(e.dataTransfer.files);if(!files.length)return;
  if(files.length!==1||!files[0].name.toLowerCase().endsWith('.'+from)){status.textContent='Drop one .'+from.toUpperCase()+' file at a time.';return;}
  try{const transfer=new DataTransfer();transfer.items.add(files[0]);input.files=transfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));}catch{status.textContent='Use the file picker to select your file.';}
 });
 run.onclick=async()=>{
  const file=input.files[0];if(!file||file.size>25*1024*1024){status.textContent='Choose a file up to 25 MB.';return;}
  run.disabled=true;input.disabled=true;clear.disabled=true;if(pageInput)pageInput.disabled=true;if(headerBox)headerBox.disabled=true;
  resetOutput();status.textContent=isPdf?'Opening PDF locally…':'Converting locally…';
  try{
   let pdfMeta=null;
   if(isPdf){
    if(progress){progress.hidden=false;progress.value=0;}
    const res=await pdfMarkdown(file,to==='md',{
     pageRange:pageInput?.value||'',
     includeHeaders:headerBox?headerBox.checked:true,
     onProgress:(idx,total,pageNum)=>{
      status.textContent='Extracting page '+pageNum+' ('+idx+' of '+total+')…';
      if(progress)progress.value=Math.round((idx/total)*100);
     }
    });
    output=res.text;pdfMeta=res;
   }else{
    output=from==='epub'?await epub(file,to==='md'):await data(file,from,to);
   }
   name=file.name.replace(/\.[^.]+$/,'')+'.'+to;
   const fullText=typeof output==='string'?output:textDecoder.decode(output.slice(0,50000));
   const previewLimit=isPdf?50000:20000;
   preview.value=to==='parquet'?'Parquet binary output: '+output.byteLength+' bytes':fullText.slice(0,previewLimit);
   save.disabled=false;
   if(copy&&to!=='parquet')copy.disabled=false;
   if(isPdf&&pdfMeta){
    const s=textStats(output);
    if(stats){
     stats.hidden=false;
     stats.textContent=pdfMeta.extractedPages+' of '+pdfMeta.totalPages+' page'+(pdfMeta.totalPages===1?'':'s')+' · '+s.words.toLocaleString()+' words · '+s.chars.toLocaleString()+' characters · '+s.lines.toLocaleString()+' lines';
    }
    const truncated=output.length>previewLimit?' Preview shows the first '+previewLimit.toLocaleString()+' characters; the download contains all extracted text.':'';
    const scannedNote=pdfMeta.emptyPages.length?' Page'+(pdfMeta.emptyPages.length>1?'s ':' ')+pdfMeta.emptyPages.join(', ')+' had no selectable text (possibly scanned/image-only).':'';
    status.textContent='Extraction complete.'+scannedNote+truncated;
   }else{
    status.textContent='Conversion complete. Preview limited to the first 20,000 characters or bytes.';
   }
  }catch(e){
   status.textContent=e.message||'Conversion failed.';
  }finally{
   run.disabled=false;input.disabled=false;if(pageInput)pageInput.disabled=false;if(headerBox)headerBox.disabled=false;syncClear();
  }
 };
 if(copy){
  copy.onclick=async()=>{
   if(output===null)return;
   const text=typeof output==='string'?output:textDecoder.decode(output);
   try{await navigator.clipboard.writeText(text);status.textContent='Copied extracted text to clipboard.';}
   catch{preview.focus();preview.select();status.textContent='Clipboard permission unavailable. Text selected — press Ctrl+C / Cmd+C to copy.';}
  };
 }
 save.onclick=()=>{if(output===null)return;const url=URL.createObjectURL(new Blob([output],{type:to==='parquet'?'application/octet-stream':'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
}}));
