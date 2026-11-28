const rows=[
 ['glb-to-stl','GLB to STL','Export the static mesh geometry of a binary glTF model as STL.','glb','stl','GLB uses metres; choose millimetres for a typical slicer. STL does not retain textures, materials, animations or units. Skinned and morphed models are rejected rather than silently exporting the wrong pose.'],
 ['usdz-to-glb','USDZ to GLB','Convert supported static USDZ meshes to binary glTF.','usdz','glb','This converter supports the subset of USDZ handled by its browser loader. Binary USDC stages are not supported. Complex USD composition, animation, materials and textures may not transfer faithfully. Inspect the result in a glTF viewer.'],
 ['svg-to-dxf','SVG to DXF','Convert supported SVG outlines to millimetre-based DXF linework.','svg','dxf','Paths, circles, ellipses, rectangles and polylines are sampled into line segments. Text, embedded images, CSS styling, clipping, masks and reusable symbols are not supported. Check scale and closed outlines before cutting.']
];
async function mesh(file,from,to,scale){
 const THREE=await import('three');
 let scene;
 if(from==='glb'){
 const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
 const bytes=await file.arrayBuffer(),v=new DataView(bytes);
 if(v.byteLength<20||v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2||v.getUint32(8,true)!==v.byteLength||v.getUint32(16,true)!==0x4e4f534a||v.getUint32(12,true)>v.byteLength-20)throw Error('Invalid GLB header.');
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,v.getUint32(12,true))));
 if([...(doc.buffers||[]),...(doc.images||[])].some(x=>x.uri&&!x.uri.startsWith('data:')))throw Error('External model resources are not supported.');
 scene=(await new GLTFLoader().parseAsync(bytes,'')).scene;
 }else{
 const {USDZLoader}=await import('three/addons/loaders/USDZLoader.js');
 const {unzipSync,zipSync,strFromU8,strToU8}=await import('fflate');let total=0;
 const bytes=await file.arrayBuffer();unzipSync(new Uint8Array(bytes),{filter:f=>{total+=f.originalSize;if(total>100*1024*1024)throw Error('Expanded USDZ exceeds 100 MB.');return false;}});
 const entries=unzipSync(new Uint8Array(bytes));
 for(const name of Object.keys(entries))if(/\.(usda|usd)$/i.test(name)&&strFromU8(entries[name].subarray(0,7))!=='PXR-USDC'){
  const source=strFromU8(entries[name]);
  entries[name]=strToU8(source.replace(/^(\s*(?:def|over|class)\s+[^\r\n{}]+?)\s*\{\s*$/gm,'$1\n{'));
 }
 const normalized=zipSync(entries,{level:0});
 scene=new USDZLoader().parse(normalized.buffer);
 }
 let triangles=0;
 scene.traverse(o=>{if(o.isSkinnedMesh||o.morphTargetInfluences?.length||o.isInstancedMesh)throw Error('Skinned, instanced or morph-target meshes are not supported.');if(o.isMesh){const g=o.geometry;triangles+=(g.index?.count||g.attributes.position?.count||0)/3;}});
 if(!triangles||triangles>1000000)throw Error('Model must contain between 1 and 1,000,000 triangles.');
 scene.scale.multiplyScalar(scale);scene.updateMatrixWorld(true);
 const box=new THREE.Box3().setFromObject(scene),size=box.getSize(new THREE.Vector3());
 if(![size.x,size.y,size.z].every(Number.isFinite))throw Error('Invalid model dimensions.');
 let output;
 if(to==='stl'){const {STLExporter}=await import('three/addons/exporters/STLExporter.js');output=new STLExporter().parse(scene,{binary:true});}
 else{const {GLTFExporter}=await import('three/addons/exporters/GLTFExporter.js');output=await new GLTFExporter().parseAsync(scene,{binary:true,onlyVisible:true});}
 return {output,summary:Math.round(triangles)+' triangles · bounds '+[size.x,size.y,size.z].map(n=>n.toFixed(3)).join(' × ')+' '+(to==='stl'?(scale===1000?'mm':'m'):'model units')};
}
async function svgDxf(file,mm,tolerance){
 const {SVGLoader}=await import('three/addons/loaders/SVGLoader.js');
 const raw=await file.text(),doc=new DOMParser().parseFromString(raw,'image/svg+xml');
 if(doc.querySelector('parsererror')||doc.documentElement.localName!=='svg')throw Error('Invalid SVG document.');
 if(doc.querySelector('text,image,use,clipPath,mask,pattern,filter,foreignObject,style,script,symbol')||Array.from(doc.querySelectorAll('*')).some(e=>e.hasAttribute('clip-path')||e.hasAttribute('mask')||e.hasAttribute('filter')||e.hasAttribute('class')))throw Error('Convert text and unsupported SVG features to plain paths before exporting.');
 const paths=new SVGLoader().parse(raw).paths;let count=0;
 const entities=[];
 function line(a,b){if(a.distanceTo(b)<1e-9)return;if(++count>200000)throw Error('Too many line segments. Simplify the SVG.');const x=n=>{if(!Number.isFinite(n))throw Error('Invalid coordinates.');return String(Math.round(n*1e6)/1e6);};entities.push('0','LINE','8','0','10',x(a.x*mm),'20',x(-a.y*mm),'30','0','11',x(b.x*mm),'21',x(-b.y*mm),'31','0');}
 for(const p of paths)for(const sub of p.subPaths){for(const curve of sub.curves){const n=curve.isLineCurve?1:Math.max(8,Math.ceil(curve.getLength()*mm/tolerance));if(n>20000)throw Error('Curve too large for selected segment length.');const points=curve.getPoints(n);for(let i=1;i<points.length;i++)line(points[i-1],points[i]);}if(sub.autoClose&&sub.curves.length)line(sub.curves.at(-1).getPoint(1),sub.curves[0].getPoint(0));}
 if(!count)throw Error('No supported SVG outlines found.');
 return {output:['0','SECTION','2','HEADER','9','$ACADVER','1','AC1015','9','$INSUNITS','70','4','0','ENDSEC','0','SECTION','2','ENTITIES',...entities,'0','ENDSEC','0','EOF',''].join('\r\n'),summary:count+' line segments · millimetres'};
}
export default rows.map(([slug,title,description,from,to,note])=>({slug,title,description,guide:'<h2>Geometry and scale</h2><p>'+note+'</p><p>Choose a file up to 20 MB. The converter processes geometry locally. Always compare a known dimension with the source before manufacturing.</p>',mount(root){
 root.innerHTML='<p><strong>0 KB file data uploaded</strong> · Local geometry processing</p><label>Choose model <input type="file" accept=".'+from+'"></label>'+(from==='svg'?'<label>Millimetres per SVG coordinate unit <input data-mm type="number" min="0.000001" max="10000" step="any" value="0.2645833333"></label><label>Approximate curve segment length (mm) <input data-tol type="number" min="0.01" max="10" step="any" value="0.25"></label>':to==='stl'?'<label>Output coordinate scale <select><option value="1000">Metres to millimetres</option><option value="1">Keep metre coordinates</option></select></label>':'')+'<button type="button" data-run>Convert</button><p role="status" aria-live="polite"></p><button type="button" data-save disabled>Download '+to.toUpperCase()+'</button>';
 const input=root.querySelector('[type=file]'),run=root.querySelector('[data-run]'),save=root.querySelector('[data-save]'),status=root.querySelector('[role=status]');let url=null,name='';
 function reset(){if(url)URL.revokeObjectURL(url);url=null;save.disabled=true;status.textContent='';}
 for(const el of root.querySelectorAll('input,select'))el.onchange=reset;
 run.onclick=async()=>{reset();const file=input.files[0];if(!file||file.size>20*1024*1024){status.textContent='Choose a file up to 20 MB.';return;}const controls=[run,...root.querySelectorAll('input,select')];if(controls.some(x=>!x.checkValidity())){status.textContent='Check scale and segment length.';return;}controls.forEach(x=>x.disabled=true);status.textContent='Converting geometry…';
 try{const result=from==='svg'?await svgDxf(file,Number(root.querySelector('[data-mm]').value),Number(root.querySelector('[data-tol]').value)):await mesh(file,from,to,Number(root.querySelector('select')?.value||1));const blob=new Blob([result.output],{type:to==='dxf'?'application/dxf':to==='glb'?'model/gltf-binary':'model/stl'});url=URL.createObjectURL(blob);name=file.name.replace(/\.[^.]+$/,'')+'.'+to;save.disabled=false;status.textContent=result.summary+' · '+Math.ceil(blob.size/1024)+' KB';}catch(e){status.textContent=e.message||'Geometry conversion failed.';}finally{controls.forEach(x=>x.disabled=false);}};
 save.onclick=()=>{if(!url)return;const a=document.createElement('a');a.href=url;a.download=name;a.click();};
}}));
