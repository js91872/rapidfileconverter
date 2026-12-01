// Presentation only: each converter owns validation, processing and output.
export function enhanceWorkspace(root){
 const corel=root.querySelector('.corel-drop');
 const input=root.querySelector('input[type=file]');
 const status=root.querySelector('[role=status]');
 const run=root.querySelector('[data-run],[data-convert],button[type=submit]');
 const save=root.querySelector('[data-save],[data-download]');
 const cad=root.querySelector('.cad-drop');
 const image=root.querySelector('.image-drop');
 if(input&&!corel&&!cad&&!image&&!root.querySelector('.dropzone')){
  const drop=input.closest('label');
  if(drop){
   drop.classList.add('shared-drop');
   const panel=document.createElement('div');panel.className='shared-selection';panel.hidden=true;
   const details=document.createElement('span'),remove=document.createElement('button');
   remove.type='button';remove.textContent='Remove file';panel.append(details,remove);drop.after(panel);
   const sync=()=>{
    const files=Array.from(input.files||[]);panel.hidden=!files.length;
    details.textContent=files.map(f=>f.name+' · '+(f.size/1024).toFixed(1)+' KB').join(', ');
    remove.disabled=input.disabled;
   };
   input.addEventListener('change',sync);
   remove.onclick=()=>{if(input.disabled)return;input.value='';input.dispatchEvent(new Event('change',{bubbles:true}));sync();};
   for(const event of ['dragenter','dragover'])drop.addEventListener(event,e=>{e.preventDefault();if(!input.disabled)drop.classList.add('is-dragging');});
   drop.addEventListener('dragleave',()=>drop.classList.remove('is-dragging'));
   drop.addEventListener('drop',e=>{
    e.preventDefault();drop.classList.remove('is-dragging');if(input.disabled)return;
    const files=Array.from(e.dataTransfer.files);if(!files.length)return;
    const accept=input.accept.toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
    if(files.length!==1||accept.length&&!accept.some(ext=>files[0].name.toLowerCase().endsWith(ext))){
     if(status)status.textContent='Choose one supported file.';return;
    }
    try{const transfer=new DataTransfer();transfer.items.add(files[0]);input.files=transfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));}catch{if(status)status.textContent='Use the file picker to select your file.';}
   });
   new MutationObserver(sync).observe(input,{attributes:true,attributeFilter:['disabled']});
   root.querySelector('[data-example]')?.addEventListener('click',sync);
   sync();
  }
 }
 if(!status)return;
 installStages(root,{input,status,run,save,cad,corel});
 if(corel)return;
 const feedback=document.createElement('div');feedback.className='shared-feedback';
 const spinner=document.createElement('span');spinner.className='conversion-spinner';spinner.hidden=true;spinner.setAttribute('aria-hidden','true');
 status.before(feedback);feedback.append(spinner,status);
 let ready;
 if(save){ready=document.createElement('p');ready.className='shared-ready';ready.textContent='Your converted file is ready';ready.hidden=true;save.before(ready);}
 const sync=()=>{
  const busy=cad?root.classList.contains('cad-busy'):!!run?.disabled;
  spinner.hidden=!busy;feedback.classList.toggle('is-processing',busy);
  feedback.hidden=!busy&&!status.textContent.trim();
  if(ready)ready.hidden=save.disabled||busy;
 };
 const observer=new MutationObserver(sync);
 observer.observe(status,{childList:true,characterData:true,subtree:true});
 if(run)observer.observe(run,{attributes:true,attributeFilter:['disabled']});
 if(save)observer.observe(save,{attributes:true,attributeFilter:['disabled']});
 if(cad)observer.observe(root,{attributes:true,attributeFilter:['class']});
 sync();
}

function installStages(root,{input,status,run,save,cad,corel}){
 const drop=input?.closest('label');
 const panel=document.createElement('section');panel.className='conversion-stages';panel.hidden=true;
 panel.innerHTML='<div class="stage-top"><span class="stage-symbol" aria-hidden="true"></span><div><strong class="stage-title"></strong><p class="stage-detail"></p></div></div><div class="stage-track" aria-hidden="true"><span></span></div>';
 (drop||status).after(panel);
 const title=panel.querySelector('.stage-title'),detail=panel.querySelector('.stage-detail');
 const result=root.querySelector('.cad-result,.corel-output,.conversion-result');
 let selected='',last='';
 function sync(){
  const message=status.textContent.trim();
  const files=Array.from(input?.files||[]);
  const cadName=cad?.querySelector('strong')?.textContent;
  const busy=cad?root.classList.contains('cad-busy'):corel?!!root.querySelector('form[aria-busy=true]'):!!run?.disabled;
  const ready=!busy&&(save?!save.disabled:!!result&&!result.hidden&&!!result.querySelector('a[download][href^="blob:"]'));
  const hasFile=files.length>0||!!(cad&&cadName&&!cadName.startsWith('Choose a '));
  const next=busy?'processing':ready?'ready':hasFile||selected?'selected':'';
  if(panel.hidden===!!next)panel.hidden=!next;
  if(!next){last='';return;}
  if(next!==last){panel.dataset.stage=next;last=next;}
  const heading=next==='processing'?'Converting your file…':next==='ready'?'Conversion complete':'File selected';
  const description=next==='selected'?(files.length?files.map(f=>f.name).join(', '):cadName||selected):message|| (next==='ready'?'Your download is ready.':'Please keep this page open.');
  if(title.textContent!==heading)title.textContent=heading;
  if(detail.textContent!==description)detail.textContent=description;
 }
 input?.addEventListener('change',()=>{selected='';sync();});
 root.addEventListener('drop',e=>{selected=e.dataTransfer?.files?.[0]?.name||'';queueMicrotask(sync);});
 root.addEventListener('click',e=>{if(e.target.closest('button')?.textContent.match(/remove file|clear selection|try sample/i)){selected='';queueMicrotask(sync);}});
 const observer=new MutationObserver(records=>{if(records.some(record=>!panel.contains(record.target)))sync();});
 observer.observe(status,{childList:true,characterData:true,subtree:true});
 for(const el of [run,save,input,result,root.querySelector('form'),cad?.querySelector('strong')].filter(Boolean))observer.observe(el,{attributes:true,attributeFilter:['disabled','hidden','aria-busy'],childList:true,subtree:true,characterData:true});
 if(cad)observer.observe(root,{attributes:true,attributeFilter:['class']});
 sync();
}
