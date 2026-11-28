const definitions = [
  ['step-to-stl','STEP to STL','.step,.stp','stl','Turn a solid model into a triangle mesh for your slicer. Check the dimensions before printing.','The STEP file describes curved faces. The STL stores flat triangles. Fine quality smooths a fillet but increases the number of facets and the download size. Output coordinates are in millimetres. Select millimetres in your slicer and compare a known dimension.'],
  ['step-to-obj','STEP to OBJ','.step,.stp','obj','Export the visible shape of a STEP or STP part as an OBJ mesh.','Choose draft for layout work or fine for a close-up rendering. The OBJ contains vertices and polygon faces in millimetres. Appearance materials, parametric features and the assembly tree are omitted. Use the original STEP file if a supplier needs machined surfaces.'],
  ['step-to-3d-pdf','STEP to 3D PDF','.step,.stp','pdf','Turn a STEP model into a PDF with an interactive 3D view for a design or quotation review.','Open the PDF in a desktop reader with 3D support and activate the model to rotate it. Keep the original STEP model and dimensioned drawing available to the supplier for manufacturing decisions.'],
  ['3mf-to-stl','3MF to STL','.3mf','stl','Export a 3MF build as one STL with its parts in their assembled positions.','Start with a core 3MF model exported from your slicer. The converter reads the build items, component placements and source units, then writes binary STL coordinates in millimetres. STL cannot carry filament colours, supports, slicer settings or multiple build plates. Projects that reference external model parts need a single-model export first.'],
  ['dxf-to-svg','DXF to SVG','.dxf','svg','Open a 2D CAD exchange drawing as scalable vector artwork.','Export ASCII DXF with ordinary lines, arcs and polylines. Explode intricate blocks in your CAD editor if they import incompletely. For a cutting job, compare a calibration line against its known length before sending the SVG to the machine. Text can change when its original font is missing.'],
  ['dxf-to-pdf','DXF to PDF','.dxf','pdf','Make a printable vector proof from a 2D DXF drawing.','The PDF fits the imported drawing bounds. Review linework and labels in a desktop PDF viewer. A title block or a plotted dimension makes a useful reference for checking print scale. Paper-space layouts, external references and custom CAD fonts may need an export from the original drawing application.'],
  ['iges-to-step','IGES to STEP','.iges,.igs','step','Translate IGES faces and solids into a STEP exchange file.','Open the result in the receiving CAD system and compare the bounding box and number of solids. An IGES surface model may remain a set of surfaces in STEP. Conversion does not close gaps, restore a feature tree or turn an open shell into a watertight solid.'],
  ['obj-to-skp','OBJ to SKP','.obj','skp','Make a SketchUp model from OBJ polygon geometry and set the scale used for its vertices.','OBJ coordinates have no compulsory unit. Choose the unit used by the exporting program. A one-unit edge becomes one millimetre, inch or metre according to your selection. This single-file workflow exports geometry. External MTL and image texture files are outside the upload.'],
  ['prt-to-step','PRT to STEP','.prt','step','Prepare a native PRT part for exchange with another CAD system.','PRT is used by multiple CAD systems, including Creo and NX. The source application and release determine which native reader is required. If the service cannot read this file, ask its author to export STEP directly; preserve the native PRT as the editable master.'],
  ['plt-to-pdf','PLT to PDF','.plt,.hpgl,.hpg','pdf','Convert an HP-GL plot into a PDF you can review before printing.','A PLT extension can refer to several plotter languages. This reader handles HP-GL drawing commands. A printer spool stream or raster job needs its original driver. Compare the sheet orientation, pen paths and plotting dimensions with a known reference.'],
];

function showWireframe(canvas, triangles) {
  if (!triangles?.length) return;
  canvas.hidden = false;
  const ctx = canvas.getContext('2d');
  const points = triangles.flat();
  const min = [Infinity,Infinity,Infinity], max = [-Infinity,-Infinity,-Infinity];
  for (const p of points) p.forEach((v,i) => { min[i]=Math.min(min[i],v); max[i]=Math.max(max[i],v); });
  const mid = min.map((n,i)=>(n+max[i])/2);
  const scale = 0.78 * Math.min(canvas.width,canvas.height) / (Math.hypot(...max.map((v,i)=>v-min[i])) || 1);
  let yaw=0.65, pitch=0.44, prev;
  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle='#524746';ctx.lineWidth=0.7;
    ctx.beginPath();
    for (const face of triangles) {
      face.forEach((v,i)=>{
        const [x,y,z]=v.map((n,j)=>n-mid[j]);
        const u=x*Math.cos(yaw)-y*Math.sin(yaw), depth=x*Math.sin(yaw)+y*Math.cos(yaw);
        const sx=canvas.width/2+scale*u,sy=canvas.height/2-scale*(z*Math.cos(pitch)-depth*Math.sin(pitch));
        if(i===0) ctx.moveTo(sx,sy); else ctx.lineTo(sx,sy);
      });ctx.closePath();
    }
    ctx.stroke();
  }
  canvas.onpointerdown=e=>{prev=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);};
  canvas.onpointerup=canvas.onpointercancel=()=>{prev=null;};
  canvas.onpointermove=e=>{if(prev){yaw+=(e.clientX-prev[0])*0.012;pitch+=(e.clientY-prev[1])*0.012;prev=[e.clientX,e.clientY];draw();}};
  canvas.onkeydown=e=>{
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();yaw+=({'ArrowLeft':-.12,'ArrowRight':.12}[e.key]||0);pitch+=({'ArrowUp':.12,'ArrowDown':-.12}[e.key]||0);draw();
  };
  draw();
}

async function readJob(response, progress) {
  if (!response.ok) {
    const err=await response.json().catch(()=>({}));
    throw Error(err.error || 'The CAD worker could not start. Try again shortly.');
  }
  if (!response.headers.get('content-type')?.includes('application/octet-stream')) throw Error('The CAD worker is unavailable on this host.');
  const reader=response.body.getReader(), decoder=new TextDecoder();
  const files=[]; let meta, pending=new Uint8Array(),size=0;
  try {
    for (;;) {
      const {done,value}=await reader.read();if(done) break;
      if(meta){files.push(value);size+=value.length;continue;}
      const joined=new Uint8Array(pending.length+value.length);joined.set(pending);joined.set(value,pending.length);pending=joined;
      let i;
      while((i=pending.indexOf(10))>=0 && !meta){
        const ev=JSON.parse(decoder.decode(pending.subarray(0,i)));pending=pending.subarray(i+1);
        if(ev.error)throw Error(ev.error);
        if(ev.stage)progress(ev.stage+'…');
        if(ev.ready){meta=ev;files.push(pending);size+=pending.length;pending=new Uint8Array();}
      }
      if(pending.length>2_000_000)throw Error('The worker returned an unreadable progress message.');
    }
  } finally {reader.releaseLock();}
  if(!meta || size!==meta.size || !size)throw Error('The transfer was interrupted before the download finished.');
  return {blob:new Blob(files),info:meta.metadata};
}

function mountCad(root, entry) {
  const [slug,title,accept,extension]=entry;
  const isStep=slug.startsWith('step-to-'), isObj=slug==='obj-to-skp';
  const hasDimensions=isStep||slug==='3mf-to-stl'||slug==='iges-to-step';
  root.innerHTML=`<form class="cad-form"><label class="cad-drop"><strong>Choose a ${accept.split(',')[0].slice(1).toUpperCase()} file</strong><span>or drop it here · 20 MB maximum</span><input required type="file" accept="${accept}"></label><div class="cad-options">${isStep?'<label>Mesh quality<select name="quality"><option value="draft">Draft · 0.5 mm</option><option selected value="standard">Standard · 0.12 mm</option><option value="fine">Fine · 0.035 mm</option></select></label>':''}${hasDimensions||isObj?`<label>${isObj?'OBJ source units':'Dimensions shown in'}<select name="units">${isObj?'':'<option value="auto">Auto · read file units, show mm</option>'}<option value="mm">Millimetres</option><option value="inch">Inches</option>${isObj?'<option value="metre">Metres</option>':''}</select></label>`:''}</div><p>Processed on our CAD server. Temporary files are removed when the request finishes.</p><button type="submit">Convert to ${extension.toUpperCase()}</button></form><p aria-live="polite" class="cad-status"></p><div class="cad-result" hidden><p class="cad-measure"></p><canvas width="620" height="320" hidden tabindex="0" aria-label="Sampled wireframe. Drag or use the arrow keys to rotate." style="touch-action:none;max-width:100%;height:auto"></canvas><p class="cad-caption"></p><a class="download">Download ${extension.toUpperCase()}</a></div>`;
  const form=root.querySelector('form'),input=form.querySelector('input'),button=form.querySelector('button'),status=root.querySelector('.cad-status'),result=root.querySelector('.cad-result'), link=result.querySelector('a'), canvas=result.querySelector('canvas');
  let file, url, busy=false,enabled=false, info;
  const state=t=>{status.textContent=t;};
  function measure(){
    if(!info)return;
    const inch=form.elements.units?.value==='inch',d=info.dimensions;
    result.querySelector('.cad-measure').textContent=[d?d.map(v=>Number((v/(inch?25.4:1)).toFixed(3))).join(' × ')+(inch?' in':' mm'):null,info.triangles?info.triangles.toLocaleString()+' triangles':null].filter(Boolean).join(' · ');
  }
  function clear(){if(url)URL.revokeObjectURL(url);url=null;info=null;result.hidden=true;canvas.hidden=true;link.removeAttribute('href');}
  function select(f){if(busy||!f)return;clear();file=f;form.querySelector('.cad-drop strong').textContent=f.name;state('');}
  input.onchange=()=>select(input.files[0]);
  const drop=form.querySelector('.cad-drop');
  drop.ondragover=e=>e.preventDefault();
  drop.ondrop=e=>{e.preventDefault();if(!busy&&e.dataTransfer.files.length){input.files=e.dataTransfer.files;select(input.files[0]);}};
  form.elements.units?.addEventListener('change',measure);
  button.disabled=true;
  fetch('/api/cad/status',{cache:'no-store'}).then(r=>r.json()).then(s=>{
    enabled=s[slug]===true;button.disabled=!enabled;
    if(!enabled) state(slug==='prt-to-step'?'Native PRT conversion is unavailable on this installation. Ask the part author for a STEP export.':'The '+title+' engine is unavailable on this installation.');
  }).catch(()=>state('The CAD conversion server is unavailable. Please try again later.'));
  form.onsubmit=async e=>{
    e.preventDefault();
    if(!enabled||busy||!file)return;
    if(!accept.split(',').some(s=>file.name.toLowerCase().endsWith(s)))return state('Choose a supported file: '+accept+'.');
    if(!file.size||file.size>20_000_000)return state('Choose a nonempty file smaller than 20 MB.');
    clear();busy=true;button.disabled=true;input.disabled=true;state('Uploading '+file.name+'…');
    try {
      const q=new URLSearchParams({quality:form.elements.quality?.value||'standard',units:form.elements.units?.value||'mm'});
      const r=await fetch('/api/cad/'+slug+'?'+q,{method:'POST',body:file,headers:{'Content-Type':'application/octet-stream'},cache:'no-store'});
      const job=await readJob(r,state);
      info=job.info;measure();showWireframe(canvas,info.preview);
      result.querySelector('.cad-caption').textContent=info.preview?'Sampled wireframe · drag to rotate. The download uses the full mesh.':'';
      url=URL.createObjectURL(job.blob);link.href=url;link.download=file.name.replace(/\.[^.]+$/,'')+'.'+extension;
      result.hidden=false;state('Ready · '+(job.blob.size/1024).toFixed(1)+' KB');
    } catch(err){state(err.message||'Conversion was interrupted.');}
    finally{busy=false;button.disabled=!enabled;input.disabled=false;}
  };
}
export default definitions.map(entry=>({slug:entry[0],title:entry[1],description:entry[4],guide:'<h2>Working with this output</h2><p>'+entry[5]+'</p>',mount:root=>mountCad(root,entry)}));
