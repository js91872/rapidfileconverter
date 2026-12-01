// Presentation only: each converter owns validation, processing and output.
export function enhanceWorkspace(root){
 if(root.querySelector('.corel-drop'))return;
 const input=root.querySelector('input[type=file]');
 const status=root.querySelector('[role=status]');
 const run=root.querySelector('[data-run],[data-convert]');
 const save=root.querySelector('[data-save],[data-download]');
 const cad=root.querySelector('.cad-drop');
 const image=root.querySelector('.image-drop');
 if(input&&!cad&&!image&&!root.querySelector('.dropzone')){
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
