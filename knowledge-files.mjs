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
async function pdfMarkdown(file,markdown=true){
 const pdfjs=await import('pdfjs-dist');
 pdfjs.GlobalWorkerOptions.workerSrc='/pdf.worker.min.mjs';
 const doc=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise;
 try{
 if(doc.numPages>300)throw Error('Choose a PDF with at most 300 pages.');
 const pages=[];let count=0;
 for(let i=1;i<=doc.numPages;i++){
 const p=await doc.getPage(i), t=await p.getTextContent();
 let lines=[],line='',lastY=null;
 for(const item of t.items){if(!('str' in item))continue;const y=item.transform[5];if(lastY!==null&&Math.abs(y-lastY)>3&&line){lines.push(line.trim());line='';}line+=(line?' ':'')+item.str;count+=item.str.trim().length;lastY=y;if(item.hasEOL){lines.push(line.trim());line='';lastY=null;}}
 if(line)lines.push(line.trim());pages.push((markdown?'## Page ':'Page ')+i+'\n\n'+(lines.filter(Boolean).join('\n')||'[No selectable text on this page]'));p.cleanup();
 }
 if(!count)throw Error('No selectable text found. This PDF may require OCR.');
 return pages.join('\n\n')+'\n';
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
 root.innerHTML='<p><strong>0 KB file data uploaded</strong> · Local processing</p><label>Choose '+from.toUpperCase()+' file <input type="file" accept=".'+from+'"></label><button type="button" data-run>Convert</button><p role="status" aria-live="polite"></p><label>Output preview<textarea readonly rows="12" style="width:100%"></textarea></label><button type="button" data-save disabled>Download .'+to+'</button>';
 const input=root.querySelector('input'),run=root.querySelector('[data-run]'),save=root.querySelector('[data-save]'),status=root.querySelector('[role=status]'),preview=root.querySelector('textarea');let output=null,name='';
 input.onchange=()=>{output=null;save.disabled=true;preview.value='';status.textContent='';};
 run.onclick=async()=>{const file=input.files[0];if(!file||file.size>25*1024*1024){status.textContent='Choose a file up to 25 MB.';return;}run.disabled=true;input.disabled=true;save.disabled=true;output=null;preview.value='';status.textContent='Converting locally…';
 try{output=from==='pdf'?await pdfMarkdown(file,to==='md'):from==='epub'?await epub(file,to==='md'):await data(file,from,to);name=file.name.replace(/\.[^.]+$/,'')+'.'+to;preview.value=to==='parquet'?'Parquet binary output: '+output.byteLength+' bytes':(typeof output==='string'?output.slice(0,20000):textDecoder.decode(output.slice(0,20000)));save.disabled=false;status.textContent='Conversion complete. Preview limited to the first 20,000 characters or bytes.';}catch(e){status.textContent=e.message||'Conversion failed.';}finally{run.disabled=false;input.disabled=false;}};
 save.onclick=()=>{if(output===null)return;const url=URL.createObjectURL(new Blob([output],{type:to==='parquet'?'application/octet-stream':'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
}}));
