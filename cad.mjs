import meshTools from './mesh-tools.mjs';
const definitions = [
  ['step-to-stl','STEP to STL','.step,.stp','stl','Turn a solid model into a triangle mesh for your slicer. Check the dimensions before printing.'],
  ['step-to-obj','STEP to OBJ','.step,.stp','obj','Export the visible shape of a STEP or STP part as an OBJ mesh.'],
  ['step-to-3d-pdf','STEP to 3D PDF','.step,.stp','pdf','Turn a STEP model into a PDF with an interactive 3D view for a design or quotation review.'],
  ['3mf-to-stl','3MF to STL','.3mf','stl','Export a 3MF build as one STL with its parts in their assembled positions.'],
  ['dxf-to-svg','DXF to SVG','.dxf','svg','Open a 2D CAD exchange drawing as scalable vector artwork.'],
  ['dxf-to-pdf','DXF to PDF','.dxf','pdf','Make a printable vector proof from a 2D DXF drawing.'],
  ['iges-to-step','IGES to STEP','.iges,.igs','step','Translate IGES faces and solids into a STEP exchange file.'],
  ['obj-to-skp','OBJ to SKP','.obj','skp','Make a SketchUp model from OBJ polygon geometry and set the scale used for its vertices.'],
  ['prt-to-step','PRT to STEP','.prt','step','Prepare a native PRT part for exchange with another CAD system.'],
  ['plt-to-pdf','PLT to PDF','.plt,.hpgl,.hpg','pdf','Convert an HP-GL plot into a PDF you can review before printing.'],
];

const guides = {
  'step-to-stl': [
    'Choose a mesh for the part you are printing',
    'For a square mounting plate, draft quality is a useful first pass because most faces are flat. On a pulley or a small circular bore, move to standard or fine and inspect the outline in the slicer. A coarse circle becomes a polygon; increasing the scale in the slicer makes those flat segments more visible.',
    'Check a feature you can measure',
    'For a plate drawn 64 mm long, the slicer should report 64 mm after import. A reading near 2.52 usually points to an inch/mm interpretation. Check the original file and slicer settings before resizing. Model dimensions and tessellation quality serve different purposes.',
  ],
  'step-to-obj': [
    'Move a CAD part into a rendering scene',
    'Use this route for a product rendering, assembly illustration or lighting study. A STEP solid becomes an OBJ surface mesh; the exporting CAD system’s sketch constraints and named machining features stay behind. Assign a material after import into the rendering application.',
    'Set the scale in the receiving application',
    'An OBJ vertex can have a coordinate of 100 without specifying a physical unit. This exporter writes millimetre coordinates, so a millimetre-based 100 mm bracket spans 100 coordinate units. If the receiving application uses metres, apply its millimetre import preset or a scale factor of 0.001.',
  ],
  'step-to-3d-pdf': [
    'Send the model for review', 'Open the downloaded PDF in a desktop reader with 3D support and activate the model to rotate it. The shaded illustration is available in a standard PDF viewer.',
    'Keep the engineering master', 'For a manufacturing quote, supply the STEP file and controlled drawing alongside the PDF. Reviewers can identify the part visually in the PDF and use the original geometry and drawing for measurements and tolerances.',
  ],
  '3mf-to-stl': [
    'Keep the assembly layout from your slicer',
    'The build section tells the converter which objects belong on the bed and where each belongs. The converter applies those placements when it writes the combined STL. A 3MF measured in inches is converted to millimetres. Check the three overall dimensions shown after export.',
    'What happens to print settings?',
    'Keep the 3MF project for later edits. The STL carries triangles. Colour assignments, filament settings, painted supports and per-object slicing profiles have no place in this output. For a multicolour job or a file with external model references, use your slicer to export the intended object first.',
  ],
  'dxf-to-svg': [
    'Prepare a drawing for cutting or illustration',
    'Start with the 2D outlines in model space. Remove stray construction geometry and duplicated paths in CAD; a distant point can enlarge the artboard and make the main drawing appear tiny. Open the SVG and check that any holes, closed profiles and labels are present.',
    'Check scale before cutting',
    'Export a known reference beside the part, for example a 50 mm calibration square. Measure it in the receiving application. Physical scaling follows the DXF drawing unit; unitless drawings use one millimetre per drawing unit. This export renders linework in black, so a process that uses different colours for cutting and engraving needs separate setup.',
  ],
  'dxf-to-pdf': [
    'Make a drawing proof for a supplier',
    'The converter uses the model-space entities to create a page around the drawing. Check the title, orientation, nonstandard fonts and whether a dimension label overlaps its extension lines. If you need an existing A3 layout, its paper-space viewports or a specific plot-style table, use the CAD application’s plot command.',
    'Print at the intended size',
    'A print dialog can quietly apply “fit to page”. Compare the PDF page dimensions with the paper, choose the intended scaling, and measure a known reference after printing. A cropped or missing entity is a reason to return to the drawing before issuing the PDF.',
  ],
  'iges-to-step': [
    'Exchange a legacy IGES surface model',
    'Use the STEP output when the next CAD system accepts STEP more readily than IGES. A supplier may send trimmed faces, curves or disconnected sheets in the original IGES. The translated STEP can still contain these same boundaries.',
    'Verify before machining or volume calculations',
    'Compare one overall length with the source model. In the receiving CAD system, check the solid count and inspect seams around blends, cavities and trimmed faces. When downstream work requires a solid, use the CAD system’s repair or sew tools and confirm that the result encloses a volume.',
  ],
  'obj-to-skp': [
    'Choose the OBJ unit from the modelling application',
    'A 2-unit edge becomes 2 mm, 2 inches or 2 metres according to your selection. Pick the source unit before converting, then measure a known edge in SketchUp. The selected unit changes the geometry written into the SKP.',
    'When a textured object arrives without colour',
    'An OBJ may refer to a separate MTL file, which in turn points to image textures. This workspace accepts a single OBJ and writes polygon geometry. Keep the original companions together if you intend to reconstruct the materials afterwards. For a file that contains only curves or points, ask for a polygon mesh export.',
  ],
  'prt-to-step': [
    'Identify the program that created the part',
    'Ask for the CAD product, release and whether the file is a standalone part or depends on an assembly. A native part reader has to understand that particular vendor format and revision. The filename alone cannot establish compatibility.',
    'If a native reader is unavailable',
    'Open the original in Creo, NX or the authoring application, find its STEP exchange export, select the intended solid bodies and reopen the exported file in another viewer. For a drawing review, that STEP file can then be converted into an interactive PDF. Renaming the extension does not translate the geometry.',
  ],
  'plt-to-pdf': [
    'Read an archived plot without the plotter',
    'This tool reads HP-GL pen moves and makes a PDF of the plotted paths. Keep the original PLT as a reference. Some printer drivers use PLT for other spool languages, so check the driver or exporting software if the service finds no geometry.',
    'Check the plotted sheet',
    'Look for a known title-block length, check whether the drawing is mirrored and inspect close parallel lines at high zoom. Legacy plotting jobs may rely on the pen widths and colours configured on a particular machine. A digital rendering can differ from the historical paper print.',
  ],
};

const prtExport = `<h2 id="prt-export">Export STEP in the original CAD system</h2>
  <h3>Creo Parametric</h3><p>Open the part. Choose <strong>File → Save As → Save a Copy</strong>, select STEP as the file type and set the destination. Review the export profile for the protocol requested by the recipient. <a href="https://support.ptc.com/help/creo/creo_pma/r2027/usascii/data_exchange/interface/To_Export_a_Part_or_Assembly_to_STEP.html">PTC’s STEP export instructions</a></p>
  <h3>Siemens NX</h3><p>With the part displayed, choose <strong>File → Export → STEP File</strong>. Select the displayed part, pick the agreed protocol, set the output path and export. The “Data to Export” tab controls the entities transferred. Menu labels vary by NX release. <a href="https://workshop.jig.space/hubfs/2024%20Getting%20Started/JigSpace%20Guide%20to%20Exporting%20Siemens%20NX%20%28Standard%29.pdf">Illustrated NX export example, page 17</a></p>
  <p>Reopen the exported STEP and compare a known dimension with the source. Use the verified STEP for a <a href="/step-to-3d-pdf/">3D PDF review copy</a> or an <a href="/step-to-stl/">STL for your slicer</a>.</p>`;

const hints = {
  'step-to-stl':'Output coordinates use millimetres. The dimensions selector changes the readout.',
  'step-to-obj':'The OBJ uses millimetre coordinates. Materials can be assigned in the receiving application.',
  'step-to-3d-pdf':'The PDF contains rotatable PRC geometry and a shaded illustration for ordinary viewers.',
  '3mf-to-stl':'Core 3MF build items are combined in one STL. Slicer settings stay in the source project.',
  'dxf-to-svg':'Black vector artwork from model space. Unitless DXF drawings use 1 mm per drawing unit.',
  'dxf-to-pdf':'The PDF page fits the model-space drawing. Check the print scale before issuing a copy.',
  'iges-to-step':'Open the STEP in your CAD editor to check whether the transferred faces form a solid.',
  'obj-to-skp':'Choose the unit used when the OBJ was exported. This single-file workflow keeps geometry only.',
  'prt-to-step':'Reader support depends on the originating CAD application and release.',
  'plt-to-pdf':'Accepts HP-GL plotter paths. Printer spool files in other languages need their original driver.',
};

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
  return name=>{
    const views={iso:[0.65,0.44],front:[0,0],top:[0,Math.PI/2],side:[Math.PI/2,0]};
    [yaw,pitch]=views[name]||views.iso;draw();
  };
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

function formatBytes(size) {
  return size < 1000 ? size+' bytes' : size < 1_000_000 ? (size/1000).toFixed(1)+' kB' : (size/1_000_000).toFixed(2)+' MB';
}

function mountCad(root, entry) {
  const [slug,title,accept,extension]=entry;
  const isStep=slug.startsWith('step-to-'), isObj=slug==='obj-to-skp';
  const hasDimensions=isStep||slug==='3mf-to-stl'||slug==='iges-to-step';
  const readable=accept.split(',').join(', ');
  const qualityOptions=isStep?`<label>Mesh quality<select name="quality">
      <option value="draft">Draft · 0.5 mm</option><option selected value="standard">Standard · 0.12 mm</option>
      <option value="fine">Fine · 0.035 mm</option></select></label>`:'';
  const unitOptions=hasDimensions||isObj?`<label>${isObj?'OBJ source unit':'Dimensions shown in'}
      <select name="units">${isObj?'':'<option value="auto">Read source units · show mm</option>'}
      <option value="mm">Millimetres</option><option value="inch">Inches</option>
      ${isObj?'<option value="metre">Metres</option>':''}</select></label>`:'';
  root.innerHTML=`${slug==='prt-to-step'?'<p>Native PRT import needs a licensed server reader for the source CAD system. <a href="#prt-export">Export STEP from Creo or NX</a>.</p>':''}<form class="cad-form">
    <label class="cad-drop"><strong>Choose a ${accept.split(',')[0].slice(1).toUpperCase()} file</strong>
      <span>${isStep?'Drop a file to preview it on our CAD server':'Drop one file here'} · ${readable} · up to 20 MB</span><input type="file" accept="${accept}"></label>
    ${isStep?'<button type="button" class="cad-sample">Use the 64 mm clevis sample</button>':''}
    <div class="cad-settings"><div class="cad-options">${qualityOptions}${unitOptions}</div>
    <p>${hints[slug]}</p><p>Processed on our CAD server. Temporary files are removed when the request finishes.</p>${['step-to-stl','step-to-obj','step-to-3d-pdf'].includes(slug)?'<p><strong>Before selecting a STEP file:</strong> selection uploads the file to our CAD server to generate a draft preview. Only select files you are authorized to send.</p>':''}
    <button type="submit" disabled>${slug==='step-to-3d-pdf'?'Create 3D PDF':'Convert to '+extension.toUpperCase()}</button></div></form>
    <section class="cad-stage" hidden aria-label="Model preview"><canvas width="720" height="380" tabindex="0" aria-label="Model preview. Drag or use arrow keys to rotate."></canvas><label hidden>View <select><option value="iso">Isometric</option><option value="front">Front</option><option value="side">Side</option><option value="top">Top</option></select></label><span class="preview-dim"></span></section><p aria-live="polite" role="status" class="cad-status"></p>
    <div class="cad-result" hidden><h2>Conversion result</h2><p class="cad-measure"></p>
    <canvas width="620" height="320" hidden tabindex="0" aria-label="Sampled wireframe. Drag or use the arrow keys to rotate." style="touch-action:none;max-width:100%;height:auto"></canvas>
    <label class="cad-views" hidden>Wireframe view <select><option value="iso">Isometric</option><option value="front">Front</option><option value="side">Side</option><option value="top">Top</option></select></label>
    <p class="cad-caption"></p><img class="cad-artwork" alt="Converted vector drawing" hidden style="max-height:380px;object-fit:contain">
    <a class="download" href="#workspace">Download ${extension.toUpperCase()}</a>
    ${extension==='pdf'?'<p><a class="cad-open" href="#workspace" target="_blank" rel="noopener">Open PDF in a new tab</a></p>':''}</div>`;

  const form=root.querySelector('form'),input=form.querySelector('input'),button=form.querySelector('[type=submit]');
  const status=root.querySelector('.cad-status'),result=root.querySelector('.cad-result'),link=result.querySelector('.download');
  const canvas=result.querySelector('canvas'),views=result.querySelector('.cad-views'),art=result.querySelector('.cad-artwork');
  const sample=form.querySelector('.cad-sample'),openPdf=result.querySelector('.cad-open'),drop=form.querySelector('.cad-drop');
  const stage=root.querySelector('.cad-stage'), previewCanvas=stage.querySelector('canvas');
  let previewDimensions;
  function previewMeasure(){
    const inch=form.elements.units?.value==='inch';
    stage.querySelector('.preview-dim').textContent=(previewDimensions||[]).map((v,i)=>'XYZ'[i]+' '+Number((v/(inch?25.4:1)).toFixed(2))).join(' · ')+(previewDimensions?(inch?' in':' mm'):'');
  }
  function resetPreview(){
    stage.hidden=true;previewDimensions=null;previewMeasure();stage.querySelector('label').hidden=true;
  }
  const titleEl=drop.querySelector('strong'), originalTitle=titleEl.textContent;
  const remove=document.createElement('button');remove.type='button';remove.textContent='Remove file';remove.hidden=true;drop.after(remove);
  let file, url, busy=false,enabled=false,info,fileVersion=0,sampleVersion=0;
  const state=message=>{status.textContent=message;};
  const refresh=()=>{
    button.disabled=busy||!enabled||!file;
    remove.hidden=!file;remove.disabled=busy;root.classList.toggle('cad-busy',busy);
    input.disabled=busy||!enabled;
    if(sample)sample.disabled=busy||!enabled;
    for(const select of form.querySelectorAll('select'))select.disabled=busy;
  };
  function measure(){
    if(!info)return;
    const inch=form.elements.units?.value==='inch',d=info.dimensions,unit=inch?'in':'mm';
    const dimensions=d?.map((v,i)=>'XYZ'[i]+' '+Number((v/(inch?25.4:1)).toFixed(3))+' '+unit).join(' · ');
    result.querySelector('.cad-measure').textContent=[dimensions,info.triangles?info.triangles.toLocaleString()+' triangles':null].filter(Boolean).join(' · ');
  }
  function clearResult(){
    if(url)URL.revokeObjectURL(url);url=null;info=null;
    result.hidden=true;canvas.hidden=true;views.hidden=true;art.hidden=true;
    art.removeAttribute('src');link.setAttribute("href","#workspace");openPdf?.setAttribute("href","#workspace");
  }
  function reject(reason){
    resetPreview();fileVersion++;sampleVersion++;file=null;input.value='';clearResult();
    titleEl.textContent=originalTitle;state(reason);refresh();
  }
  async function select(f){
    if(busy||!enabled||!f)return;
    resetPreview();const version=++fileVersion;sampleVersion++;clearResult();file=null;
    if(!accept.split(',').some(ext=>f.name.toLowerCase().endsWith(ext))){
      reject('Choose one of these file types: '+readable+'.');return;
    }
    if(!f.size||f.size>20_000_000){reject('Choose a nonempty file of 20 MB or less.');return;}
    titleEl.textContent=f.name;state('Checking file…');refresh();
    let extra='';
    try{
      if(isStep){
        const header=await f.slice(0,65536).text();
        if(version!==fileVersion)return;
        if(!/^\s*ISO-10303-21\s*;/i.test(header)){
          reject('The file does not begin with a STEP exchange header. Export an uncompressed STEP file from the CAD application.');return;
        }
        const schema=header.match(/FILE_SCHEMA\s*\(\s*\(\s*'([A-Za-z0-9_ -]+)/i)?.[1]?.trim();
        if(schema)extra=' · '+schema;
      }else if(slug==='3mf-to-stl'){
        const sig=new Uint8Array(await f.slice(0,4).arrayBuffer());
        if(version!==fileVersion)return;
        if(sig[0]!==80||sig[1]!==75){reject('This file is not a 3MF package. Export a 3MF model from your slicer.');return;}
      }
    }catch{if(version===fileVersion)reject('The file could not be read. Select it again.');return;}
    if(version!==fileVersion)return;
    file=f;state('Selected · '+formatBytes(f.size)+extra);refresh();
    if(isStep){
      busy=true;refresh();state('Preparing model preview…');
      try{
        const response=await fetch('/api/cad/step-to-preview?quality=draft',{method:'POST',body:f});
        const job=await readJob(response,state);
        stage.hidden=false;
        const setView=showWireframe(previewCanvas,job.info.preview);
        const chooser=stage.querySelector('select');chooser.value='iso';chooser.onchange=()=>setView(chooser.value);
        stage.querySelector('label').hidden=!setView;previewDimensions=job.info.dimensions;previewMeasure();
        state('Preview ready · '+formatBytes(f.size)+extra);
      }catch{resetPreview();state('Preview unavailable. You can still convert this file.');}
      finally{busy=false;refresh();}
    }
  }
  remove.onclick=()=>{if(!busy)reject('Choose a file to continue.');};
  input.onchange=()=>{if(input.files.length)select(input.files[0]);};
  for(const event of ['dragenter','dragover'])drop.addEventListener(event,()=>{if(!busy&&enabled)drop.classList.add('is-dragging');});
  for(const event of ['dragleave','drop'])drop.addEventListener(event,()=>drop.classList.remove('is-dragging'));
  drop.ondragover=e=>e.preventDefault();
  drop.ondrop=e=>{
    e.preventDefault();if(busy||!enabled)return;
    if(e.dataTransfer.files.length!==1){reject('Drop one model at a time.');return;}
    input.value='';select(e.dataTransfer.files[0]);
  };
  if(sample)sample.onclick=async()=>{
    const version=++sampleVersion;fileVersion++;file=null;clearResult();refresh();
    state('Opening the clevis sample…');
    try{
      const response=await fetch('/samples/clevis-bracket.step');
      if(!response.ok)throw Error();
      const blob=await response.blob();
      if(version!==sampleVersion)return;
      input.value='';await select(new File([blob],'clevis-bracket.step'));
    }catch{if(version===sampleVersion)reject('The sample could not be opened. Choose a STEP file from your device.');}
  };
  form.elements.units?.addEventListener('change',()=>{previewMeasure();if(isObj&&info){clearResult();state('Unit changed. Convert again to apply it.');}else measure();});
  form.elements.quality?.addEventListener('change',()=>{if(info){clearResult();state('Quality changed. Convert again to build this mesh.');}});
  refresh();
  fetch('/api/cad/status',{cache:'no-store'}).then(r=>r.json()).then(s=>{
    enabled=s[slug]===true;refresh();
    if(!enabled)state(slug==='prt-to-step'?'Native PRT conversion is unavailable on this installation. Ask the part author for a STEP export.':'The '+title+' engine is unavailable on this installation.');
  }).catch(()=>state('The CAD conversion server is unavailable. Please try again later.'));
  form.onsubmit=async e=>{
    e.preventDefault();if(!enabled||busy||!file)return;
    clearResult();busy=true;refresh();state('Uploading '+file.name+'…');
    try{
      const q=new URLSearchParams({quality:form.elements.quality?.value||'standard',units:form.elements.units?.value||'mm'});
      const r=await fetch('/api/cad/'+slug+'?'+q,{method:'POST',body:file,headers:{'Content-Type':'application/octet-stream'},cache:'no-store'});
      const job=await readJob(r,state);info=job.info;measure();
      const view=stage.hidden&&showWireframe(canvas,info.preview);
      if(view){
        views.hidden=false;const chooser=views.querySelector('select');chooser.value='iso';chooser.onchange=()=>view(chooser.value);
      }
      result.querySelector('.cad-caption').textContent=stage.hidden&&info.preview?'Sampled wireframe · drag to rotate or choose a view. The download uses the full mesh.':'';
      const mime={pdf:'application/pdf',svg:'image/svg+xml',stl:'model/stl',obj:'text/plain'}[extension]||'application/octet-stream';
      url=URL.createObjectURL(job.blob.slice(0,job.blob.size,mime));link.href=url;
      link.download=file.name.replace(/\.[^.]+$/,'')+'.'+extension;
      if(extension==='svg'){art.src=url;art.hidden=false;}
      if(openPdf)openPdf.href=url;
      result.hidden=false;state('Ready · '+formatBytes(job.blob.size));
    }catch(err){state(err.message||'Conversion was interrupted.');}
    finally{busy=false;refresh();}
  };
}

export default [...definitions.map(entry=>{
  const [a,first,b,second]=guides[entry[0]];
  return {slug:entry[0],title:entry[1],description:entry[4],
    guide:`<h2>${a}</h2><p>${first}</p><h3>${b}</h3><p>${second}</p>`+(entry[0]==='prt-to-step'?prtExport:''),
    mount:root=>mountCad(root,entry)};
}), ...meshTools];
