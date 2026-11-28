import modernImages from './modern-images.mjs';
// All numeric conversions use sRGB on the screen side. CMYK percentages here are a
// simple unprofiled estimate; image separation is handled by the print tool.
const clip = (n, max) => Math.max(0, Math.min(max, n));
const rounded = n => Number(n.toFixed(2));
const hexByte = n => Math.round(clip(n, 255)).toString(16).padStart(2, '0').toUpperCase();
const labels = {hex:'HEX', rgb:'RGB', rgba:'RGBA', hsl:'HSL', cmyk:'CMYK'};
const samples = {hex:'#BB382F',rgb:'187, 56, 47',rgba:'187, 56, 47, 0.5',hsl:'4, 60%, 46%',cmyk:'0, 70, 75, 27'};
const formats = {
  hex:'Use 3, 4, 6 or 8 hex digits. A final alpha channel sets opacity.',
  rgb:'Enter red, green and blue from 0 to 255, or use CSS percentages.',
  rgba:'Enter red, green and blue from 0 to 255, followed by opacity from 0 to 1 or 0% to 100%.',
  hsl:'Enter hue in degrees and saturation and lightness as percentages.',
  cmyk:'Enter cyan, magenta, yellow and black as percentages from 0 to 100.'
};
function numeric(token, max, allowPercent=true) {
  const percent=token?.endsWith('%');
  if (!token || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)%?$/.test(token) || (percent && !allowPercent)) throw Error('Check the numbers and separators.');
  const n=Number.parseFloat(token), limit=percent?100:max;
  if (n<0 || n>limit) throw Error('A channel is outside its allowed range.');
  return percent?n*max/100:n;
}
function hueDegrees(value) {
  const match=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(deg|turn|rad|grad)?$/i.exec(value);
  if (!match) throw Error('Enter a hue in degrees, turns, radians or gradians.');
  const deg=Number(match[1])*({deg:1,turn:360,rad:180/Math.PI,grad:0.9}[match[2]?.toLowerCase()||'deg']);
  return ((deg%360)+360)%360;
}
export function parseColor(text, type) {
  let s=text.trim();
  if(type==='hex'){
    if(!/^#?(?:[a-f\d]{3,4}|[a-f\d]{6}|[a-f\d]{8})$/i.test(s)) throw Error('Enter 3, 4, 6 or 8 hex digits.');
    s=s.replace(/^#/,''); if(s.length<5)s=Array.from(s,c=>c+c).join('');
    const v=s.match(/../g).map(v=>parseInt(v,16)); return [...v.slice(0,3), (v[3]??255)/255];
  }
  const wrapper=/^([a-z-]+)\((.*)\)$/i.exec(s);
  if (wrapper) {
    const accepted={rgb:['rgb','rgba'],rgba:['rgb','rgba'],hsl:['hsl','hsla'],cmyk:['cmyk','device-cmyk']};
    if(!accepted[type].includes(wrapper[1].toLowerCase())) throw Error('Use the input format shown above.');
    s=wrapper[2];
  }
  const parts=s.trim().split(/\s*(?:,|\/)\s*|\s+/);
  if(type==='cmyk'){
    if(parts.length!==4) throw Error('Enter all four CMYK percentages.');
    const [c,m,y,k]=parts.map(v=>numeric(v,100)/100); return [c,m,y].map(n=>255*(1-n)*(1-k)).concat(1);
  }
  if(parts.length<3 || parts.length>4 || (type==='rgba'&&parts.length!==4)) throw Error('Check the number of color channels.');
  const a=parts.length===4?numeric(parts[3],1):1;
  if(type==='rgb'||type==='rgba') return [...parts.slice(0,3).map(n=>numeric(n,255)),a];
  const h=hueDegrees(parts[0]), sat=numeric(parts[1],100)/100,l=numeric(parts[2],100)/100;
  const c=(1-Math.abs(2*l-1))*sat,x=c*(1-Math.abs((h/60)%2-1));
  const components=[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][Math.floor(h/60)];
  return components.map(v=>255*(v+l-c/2)).concat(a);
}
export function formatColor(color,type) {
  const [r,g,b,a]=color;
  if(type==='hex')return '#'+[r,g,b].map(hexByte).join('')+(a<1?hexByte(a*255):'');
  if(type==='rgb'||type==='rgba')return (type==='rgba'||a<1?'rgba':'rgb')+'('+[r,g,b].map(Math.round).concat(type==='rgba'||a<1?[Number(a.toFixed(5))]:[]).join(', ')+')';
  const [R,G,B]=[r,g,b].map(x=>x/255),max=Math.max(R,G,B),min=Math.min(R,G,B),d=max-min;
  if(type==='cmyk')return [R,G,B].map(v=>max===0?0:1-v/max).concat(1-max).map(n=>rounded(n*100)+'%').join(', ');
  const l=(max+min)/2,s=d===0?0:d/(1-Math.abs(2*l-1));
  let h=d===0?0:max===R?((G-B)/d)%6:max===G?(B-R)/d+2:(R-G)/d+4;
  return 'hsl('+rounded((h*60+360)%360)+' '+rounded(s*100)+'% '+rounded(l*100)+'%'+(a<1?' / '+Number(a.toFixed(5)):'')+')';
}
const entries=[
 ['rgb','hex','Get the six-digit web color from red, green and blue values.','CSS, SVG artwork and design tokens often store the same color in different forms. Each channel becomes two hexadecimal digits: 255, 128, 0 becomes FF, 80, 00.'],
 ['hex','rgb','Read the red, green and blue values in a hex code.','A three-digit color repeats each digit. For example, #369 expands to #336699 and gives rgb(51, 102, 153). A fourth or eighth digit group includes opacity.'],
 ['rgba','hex','Turn a CSS color and its opacity into a hex code.','CSS writes the alpha byte last. At 50% opacity, the nearest byte is 128 (80 in hexadecimal). A half-transparent red is #FF000080.'],
 ['hex','rgba','Read opacity as well as the RGB channels in a hex color.','A six-digit code is fully opaque. An eight-digit code stores opacity in the last two digits; 00 is transparent and FF is opaque.'],
 ['hsl','hex','Get a web hex code from hue, saturation and lightness.','Hue wraps around the color wheel. A full turn and zero degrees describe the same hue. A saturation of zero produces a gray at the chosen lightness.'],
 ['hex','hsl','Read hue, saturation and lightness from a hex color.','HSL lightness is halfway between the brightest and darkest RGB channels. A neutral gray has no meaningful hue; this tool reports zero degrees.'],
 ['rgb','hsl','Translate RGB channels into CSS hue, saturation and lightness.','Use HSL when editing a palette by hand. Adjusting the hue while keeping lightness fixed does not guarantee equal perceived brightness.'],
 ['hsl','rgb','Get RGB channel values from an HSL color.','CSS HSL works in sRGB. Results here are rounded to whole RGB bytes when copied. Keep the original HSL if you plan to make repeated edits.'],
 ['cmyk','hex','Estimate a screen hex color from four ink percentages.','Without the source printing profile, these four percentages have no single screen appearance. The estimate reduces each color channel by its corresponding ink coverage and then by black coverage.'],
 ['hex','cmyk','Get an approximate four-ink mix for a screen color.','A web hex code specifies light from a display. This calculation extracts shared black from the RGB channels. For a press-ready image, use the RGB image converter with the printer’s actual output profile.'],
 ['rgb','cmyk','Estimate cyan, magenta, yellow and black from an RGB value.','For pure RGB black the estimate is 0%, 0%, 0%, 100%. A printer may require a different ink recipe for a large black panel. Ask for the printing condition before separating artwork.'],
 ['cmyk','rgb','Estimate an RGB preview of a four-ink color.','Ink, paper and black generation affect the result. Use these values for a quick screen mock-up. A color-managed proof requires the original CMYK profile and the intended viewing condition.']
];
function attachStyle(root){
 if(document.getElementById('rfc-color-css'))return;
 const css=document.createElement('style'); css.id='rfc-color-css';
 css.textContent='.color-work{max-width:52rem;display:grid;gap:1rem}.color-work label{display:grid;gap:.4rem;font-weight:650}.color-work input,.color-work select{font:inherit;min-height:2.75rem;max-width:100%;box-sizing:border-box}.color-work p{margin:0}.color-result{display:flex;align-items:center;flex-wrap:wrap;gap:.85rem;padding:1rem;border:1px solid #d8d4d2}.color-result output{overflow-wrap:anywhere;font-family:monospace;font-size:1.15rem}.color-work .swatch{display:block;width:3.2rem;height:3.2rem;border:1px solid #aaa}.color-work canvas{max-width:100%;height:auto;display:block;cursor:crosshair;border:1px solid #aaa;touch-action:manipulation}.color-work [hidden]{display:none!important}.color-work .error{color:#9b1f19}.color-work .controls{display:flex;gap:.8rem;flex-wrap:wrap}.color-work a[download]{font-weight:700;text-decoration:underline}'; css.textContent += '.color-result output,.color-result small{display:block}.color-result small{font-weight:650;color:#595962;margin-bottom:.25rem}.color-work .controls{align-items:center}.color-work .controls a{font-size:.94rem}.color-work .color-secondary{background:#fff;color:#702322;border:1px solid #bba7a7}.color-work [aria-invalid="true"]{border-color:#9b1f19}.color-work dd{margin:0 0 .75em;overflow-wrap:anywhere}.color-work dt{font-weight:700}.color-work [data-panel]>*+*{margin-top:1rem}.color-work [data-panel] input{max-width:10rem}.color-work input[type=color]{width:5rem;padding:.2rem}.color-work .error:empty{display:none}';document.head.append(css);
}
async function copyValue(value,button){
 try{await navigator.clipboard.writeText(value);button.textContent='Copied';}catch{button.textContent='Select the result to copy';}
}
const lessons = {
 'rgb-to-hex': ['Read a decimal color in pairs', '255, 128, 0', 'Orange', 'The red byte is FF, green is 80 and blue is 00. Keep the zeroes for the blue channel when you paste the result into a stylesheet.'],
 'hex-to-rgb': ['Expand a shorthand web color', '#369', 'Shorthand blue', 'Repeat each hex digit before reading the bytes: 3 becomes 33 (51), 6 becomes 66 (102) and 9 becomes 99 (153).'],
 'rgba-to-hex': ['Convert a translucent overlay', 'rgba(18, 52, 86, 0.5)', 'Half-opacity overlay', 'Opacity uses the same byte range as the color channels. Halfway falls between 127 and 128, so the final pair rounds to 80.'],
 'hex-to-rgba': ['Read the opacity byte', '#336699CC', '80% opacity', 'The last pair CC is 204 in decimal. Dividing 204 by 255 gives exactly 0.8. Choose this form when you want to adjust opacity separately in CSS.'],
 'hsl-to-hex': ['Locate a hue on the wheel', 'hsl(0.5turn 100% 50%)', 'Half-turn cyan', 'A half turn is 180 degrees. At full saturation and halfway lightness it produces cyan, whose green and blue channels are both fully on.'],
 'hex-to-hsl': ['Inspect a neutral gray', '#808080', 'Neutral gray', 'All three channels are equal. Saturation becomes zero and hue has no visible effect. Lightness is slightly above 50% because 128 is above the midpoint of an 8-bit channel.'],
 'rgb-to-hsl': ['Find a hue you can adjust', '51, 153, 102', 'Sea green', 'This green has a hue of 150 degrees. Adjusting the hue a few degrees can shift the palette toward blue while preserving the numeric lightness. Check how it looks against its real background.'],
 'hsl-to-rgb': ['Unwrap negative hue angles', 'hsl(-60deg 100% 50%)', 'Negative hue', 'Minus 60 degrees lands on the same part of the wheel as 300 degrees. Magenta has equal red and blue channels and no green.'],
 'cmyk-to-hex': ['Mock up one ink on screen', '100, 0, 0, 0', 'Cyan ink', 'In the simple screen model, full cyan removes red and leaves green and blue. The luminous cyan swatch is a screen estimate. Compare a printer proof when the shade matters.'],
 'hex-to-cmyk': ['Estimate black ink for a neutral gray', '#808080', 'Gray ink estimate', 'Because the three light channels are equal, the simple formula puts this neutral shade on the black channel. A press profile can choose a different combination of inks.'],
 'rgb-to-cmyk': ['Inspect the darkest screen color', '0, 0, 0', 'Black text', 'This pure black example is useful when checking the numeric conversion of a type color. For a finished PDF, inspect the text object itself to see how it is actually separated.'],
 'cmyk-to-rgb': ['Preview a black tint', '0, 0, 0, 40', '40% black', 'The estimate leaves 60% of each light channel, or 153 in each RGB byte. Screens and paper reproduce intermediate tones differently.']
};
function mountPair(root,src,dst){
 attachStyle(root);
 const key=src+'-to-'+dst;
 const [,example,exampleLabel]=lessons[key];
 root.innerHTML=`<div class="color-work color-studio"><label for="color-input">${labels[src]} value</label>
 <input id="color-input" spellcheck="false" autocomplete="off" aria-describedby="format-guide color-input-message">
 ${src==='rgb'?'<div class="rgb-channels">'+['Red','Green','Blue'].map(name=>'<label>'+name+'<input data-channel type="number" min="0" max="255" step="1"></label>').join('')+'</div>':''}
 <p id="format-guide">${formats[src]}</p><div class="controls"><button class="color-secondary" type="button" data-example>Try ${exampleLabel.toLowerCase()}</button>
 <a data-reverse href="/${dst}-to-${src}/">Reverse to ${labels[dst]} → ${labels[src]}</a></div>
 <div class="color-result"><span class="swatch" aria-hidden="true"></span><div><small>${labels[dst]} result</small><output for="color-input" aria-live="polite"></output></div><button type="button" data-copy>Copy ${labels[dst]}</button></div>
 <p class="error" id="color-input-message" role="status"></p></div>`;
 const input=root.querySelector('input'),result=root.querySelector('output'),swatch=root.querySelector('.swatch'),copy=root.querySelector('[data-copy]'),msg=root.querySelector('.error'),reverse=root.querySelector('[data-reverse]');
 const channels=Array.from(root.querySelectorAll('[data-channel]'));
 for(const field of channels)field.oninput=()=>{
   input.value=channels.map(el=>el.value).join(', ');
   update();
 };
 function update(){
  try{
   const color=parseColor(input.value,src);
   channels.forEach((field,i)=>{field.value=color[i];});
   const value=formatColor(color,dst);
   result.value=value;
   swatch.style.backgroundColor=formatColor(color,'rgba');
   copy.disabled=false;
   copy.textContent='Copy '+labels[dst];
   reverse.href='/'+dst+'-to-'+src+'/#'+encodeURIComponent(value);
   msg.textContent=dst==='cmyk'&&color[3]<1?'These ink percentages describe the solid color. Opacity is separate.':'';
   input.removeAttribute('aria-invalid');
  }catch(e){
   result.value='';swatch.style.backgroundColor='transparent';copy.disabled=true;
   reverse.href='/'+dst+'-to-'+src+'/';
   msg.textContent=input.value.trim()?e.message:'Enter a '+labels[src]+' value to see the result.';
   input.setAttribute('aria-invalid','true');
  }
 }
 input.value=samples[src];
 if(location.hash.length>1 && location.hash.length<220){
  try{const shared=decodeURIComponent(location.hash.slice(1));parseColor(shared,src);input.value=shared;}catch{/* A plain section anchor is not a color. */}
 }
 input.addEventListener('input',update);
 root.querySelector('[data-example]').onclick=()=>{input.value=example;update();input.focus();input.select();};
 copy.onclick=()=>copyValue(result.value,copy);update();
}
const tools=entries.map(([src,dst,description,detail])=>{
 const slug=src+'-to-'+dst;
 const [heading,example,,work]=lessons[slug];
 return {slug,title:labels[src]+' to '+labels[dst],description,guide:`<h2>${heading}</h2><p>${detail}</p><p><code>${example}</code> gives <code>${formatColor(parseColor(example,src),dst)}</code>. ${work}</p>`,mount:root=>mountPair(root,src,dst)};
});
// Read raster dimensions before the browser allocates a decoded surface.
export function rasterSize(buffer) {
 const bytes=new Uint8Array(buffer),v=new DataView(buffer);
 const ascii=(offset,length)=>String.fromCharCode(...bytes.subarray(offset, offset+length));
 if(bytes.length>=24 && v.getUint32(0)===0x89504e47 && v.getUint32(4)===0x0d0a1a0a && ascii(12,4)==='IHDR'){
  return [v.getUint32(16),v.getUint32(20)];
 }
 if(bytes.length>=12 && ascii(0,4)==='RIFF' && ascii(8,4)==='WEBP'){
  for(let i=12;i+8<=bytes.length;){
   const marker=ascii(i,4),length=v.getUint32(i+4,true),pos=i+8;
   if(pos+length>bytes.length)break;
   if(marker==='VP8X' && length>=10){const le24=p=>bytes[p]+256*bytes[p+1]+65536*bytes[p+2]; return [le24(pos+4)+1,le24(pos+7)+1];}
   if(marker==='VP8L' && length>=5 && bytes[pos]===0x2f){const bits=v.getUint32(pos+1,true);return [(bits&0x3fff)+1,((bits>>>14)&0x3fff)+1];}
   if(marker==='VP8 ' && length>=10 && bytes[pos+3]===0x9d && bytes[pos+4]===1 && bytes[pos+5]===0x2a){return [v.getUint16(pos+6,true)&0x3fff,v.getUint16(pos+8,true)&0x3fff];}
   i=pos+length+(length%2);
  }
 }
 if(bytes[0]===0xff && bytes[1]===0xd8){
  for(let i=2;i+3<bytes.length;){
   if(bytes[i++]!==0xff)break;
   while(bytes[i]===0xff)i++;
   const marker=bytes[i++];
   if(marker===0xda||marker===0xd9||i+2>bytes.length)break;
   if(marker===1 || (marker>=0xd0&&marker<=0xd7))continue;
   const length=v.getUint16(i);
   if(length<2||i+length>bytes.length)break;
   if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker) && length>=7)return [v.getUint16(i+5),v.getUint16(i+3)];
   i+=length;
  }
 }
 throw Error('Choose a valid PNG, JPEG or WebP image.');
}
function mountPicker(root) {
 attachStyle(root);
 root.innerHTML='<div class="color-work"><label>Choose an image<input type="file" accept="image/png,image/jpeg,image/webp"></label><p>PNG, JPEG or WebP, up to 16 MiB. This image stays in your browser.</p><p role="status"></p><div data-panel hidden><canvas tabindex="0" aria-label="Image sample area. Click or use arrow keys to move one pixel."></canvas><div class="controls"><label>Pixel X<input data-x type="number" step="1" min="0"></label><label>Pixel Y<input data-y type="number" step="1" min="0"></label></div><div class="color-result"><span class="swatch"></span><output aria-live="polite"></output><button type="button">Copy HEX</button></div></div></div>';
 const file=root.querySelector('input[type=file]'),panel=root.querySelector('[data-panel]'),status=root.querySelector('[role=status]'),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true}),x=root.querySelector('[data-x]'),y=root.querySelector('[data-y]'),out=root.querySelector('output'),copy=root.querySelector('button');
 let token=0,hex='';
 function sample(X,Y){X=Math.round(clip(Number(X)||0,canvas.width-1));Y=Math.round(clip(Number(Y)||0,canvas.height-1));x.value=X;y.value=Y;const bytes=ctx.getImageData(X,Y,1,1).data;const rgba=[...bytes.slice(0,3),bytes[3]/255];hex=formatColor(rgba,'hex');out.value=[hex,formatColor(rgba,'rgb'),formatColor(rgba,'hsl')].join(' · ');root.querySelector('.swatch').style.backgroundColor=formatColor(rgba,'rgba');copy.textContent='Copy HEX';}
 async function open(f){const current=++token; panel.hidden=true;status.textContent='';if(!f)return;status.textContent='Opening '+f.name+'…';
 if(f.size>16*1024*1024){status.textContent='Choose an image under 16 MiB.';return;}
 let url;try{
  const [width,height]=rasterSize(await f.arrayBuffer());if(current!==token)return;
  if(!width||!height||width*height>20000000)throw Error('Choose an image with valid dimensions under the 20-megapixel limit.');
  url=URL.createObjectURL(f);const img=new Image();img.src=url;await img.decode();if(current!==token)return;
  if(img.naturalWidth*img.naturalHeight>20000000)throw Error('This image exceeds the 20-megapixel limit.');
  canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;ctx.drawImage(img,0,0);
  x.max=canvas.width-1;y.max=canvas.height-1;panel.hidden=false;status.textContent=canvas.width+' × '+canvas.height+' pixels. Click the image or enter pixel coordinates below.';sample(0,0);
 }catch(e){if(current===token)status.textContent=e.message.includes('megapixel')?e.message:'This image could not be decoded. Try a PNG, JPEG or WebP file.';}finally{if(url)URL.revokeObjectURL(url);}}
 file.onchange=()=>open(file.files[0]);root.ondragover=e=>e.preventDefault();root.ondrop=e=>{e.preventDefault();open(e.dataTransfer.files[0]);};
 canvas.onclick=e=>{const bounds=canvas.getBoundingClientRect();sample(Math.floor((e.clientX-bounds.left)*canvas.width/bounds.width),Math.floor((e.clientY-bounds.top)*canvas.height/bounds.height));};
 canvas.onkeydown=e=>{const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(delta){e.preventDefault();sample(Number(x.value)+delta[0],Number(y.value)+delta[1]);}};
 x.onchange=y.onchange=()=>sample(x.value,y.value);copy.onclick=()=>copyValue(hex,copy);
}
tools.push({slug:'image-color-picker',title:'Image color picker',description:'Choose a pixel in a photo or logo and copy its HEX, RGB or HSL value.',guide:'<h2>Sample the source pixel</h2><p>The canvas may shrink to fit the screen. The X and Y controls still address the original decoded pixels, starting at the top-left corner. Use the arrow keys on the image to step one pixel at a time.</p><h3>Choosing a useful sample</h3><p>Sample inside a solid letter or logo shape. For example, a red mark on a white background may have pale pink pixels along the edge. Those pixels make the curve look smooth at its original size. Pixels along a curved edge often include the background color. A JPEG may contain slightly different values across an area that looks flat. The result describes the browser’s decoded screen color.</p>',mount:mountPicker});
function mountImageService(root,slug){
 attachStyle(root);const pdf=slug==='pdf-cmyk-checker',check=pdf||slug==='cmyk-checker';
 root.innerHTML='<form class="color-work"><label>'+(pdf?'PDF file':'Image file')+'<input name="file" type="file" required accept="'+(pdf?'.pdf':'.png,.jpg,.jpeg,.tif,.tiff')+'"></label>'+
 (check?'':'<label>CMYK output profile<select name="source"><option value="default">Server default CMYK profile</option><option value="custom">Choose a printer ICC profile</option></select></label><label data-profile hidden>Printer profile (.icc or .icm)<input name="profile" type="file" accept=".icc,.icm"></label>')+
 '<p>'+(pdf?'PDF, up to 16 MiB and 100 pages.':'JPEG, PNG or TIFF. Up to 16 MiB and 20 megapixels.')+' Your file is uploaded when you start. The service discards the input after the request.</p><button type="submit">'+(pdf?'Inspect PDF':check?'Inspect image':'Convert to CMYK TIFF')+'</button><p role="status"></p><div data-result aria-live="polite"></div></form>';
 const form=root.querySelector('form'),status=form.querySelector('[role=status]'),result=form.querySelector('[data-result]'),button=form.querySelector('button');
 let linkUrl;
 const select=form.elements.source;
 if(select)select.onchange=()=>{const custom=select.value==='custom';form.querySelector('[data-profile]').hidden=!custom;form.elements.profile.required=custom;};
 form.onsubmit=async e=>{e.preventDefault();if(linkUrl){URL.revokeObjectURL(linkUrl);linkUrl=null;}result.replaceChildren();const file=form.elements.file.files[0];if(!file)return;
 if(file.size>16*1024*1024){status.textContent='Choose a file under 16 MiB.';return;}const body=new FormData();body.set('file',file);if(select?.value==='custom'){const profile=form.elements.profile.files[0];if(!profile)return;if(profile.size>4*1024*1024){status.textContent='Choose an ICC profile under 4 MiB.';return;}body.set('profile',profile);}
 button.disabled=true;for(const control of form.querySelectorAll('input,select'))control.disabled=true;status.textContent=pdf?'Inspecting page drawing instructions…':check?'Reading image and color profile…':'Separating the image into four ink channels…';
 try{const resp=await fetch('/api/color/'+slug,{method:'POST',body});if(!resp.ok){const detail=(await resp.json().catch(()=>({}))).error;throw Error(detail||'The image service is unavailable. Try again later.');}
 if(check){if(!resp.headers.get('Content-Type')?.includes('application/json'))throw Error('The inspection service is unavailable. Your browser received a page instead of a report.');const info=await resp.json();const dl=document.createElement('dl');for(const [name,value] of Object.entries(info)){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=name;dd.textContent=value;dl.append(dt,dd);}result.append(dl);status.textContent='Inspection complete.';}
 else{if(!resp.headers.get('Content-Type')?.includes('image/tiff'))throw Error('The TIFF service is unavailable.');const blob=await resp.blob();linkUrl=URL.createObjectURL(blob);const a=document.createElement('a');a.href=linkUrl;a.download=(file.name.replace(/\.[^.]+$/,'')||'image')+'-cmyk.tif';a.textContent='Download CMYK TIFF';result.append(a);status.textContent='Ready. The destination ICC profile is embedded in the TIFF.';}
 }catch(err){status.textContent=err instanceof TypeError?'The conversion server could not be reached. Check your connection and try again.':err.message;}finally{button.disabled=false;for(const control of form.querySelectorAll('input,select'))control.disabled=false;}};
 form.addEventListener('change',()=>{if(linkUrl){URL.revokeObjectURL(linkUrl);linkUrl=null;}result.replaceChildren();status.textContent='';});}
tools.push({slug:'rgb-to-cmyk-image-converter',title:'RGB to CMYK image converter',description:'Separate an RGB image into four ink channels and download a TIFF with its print profile embedded.',guide:'<h2>Choose the profile for the press</h2><p>Ask the printer which CMYK profile to use for this stock and process. Choosing their ICC file sets the destination printing condition. Tagged RGB inputs use their embedded profile; untagged RGB inputs are treated as sRGB. This tool uses relative colorimetric rendering.</p><h3>Before sending the TIFF</h3><p>Open the download in a color-managed editor. Check the embedded profile, dimensions, and saturated colors. Transparent pixels are flattened on white. Only single-image inputs are supported to avoid losing pages.</p><h3>Check a delivery before archiving it</h3><p>For a job supplied as a tagged RGB TIFF, keep that source as your master. Save the press TIFF as a separate file, then open it in the <a href="/cmyk-checker/">CMYK image checker</a> and compare the profile label against the printer’s instructions.</p>',mount:root=>mountImageService(root,'rgb-to-cmyk-image-converter')});
tools.push({slug:'cmyk-checker',title:'CMYK image checker',description:'Check whether a TIFF, JPEG or PNG contains four ink channels and read its embedded ICC profile.',guide:'<h2>Color mode and profile answer different questions</h2><p>Four CMYK channels describe how the image stores its ink values. The embedded ICC profile identifies the printing condition those values refer to. A file can have CMYK channels without a profile. For that file, ask the creator about the original printing condition before assigning one.</p><h3>What gets inspected</h3><p>The report reads the first image’s native color mode, dimensions, format, frame count and profile label. It does not infer a printing condition from appearance or the filename.</p><p>If the report says “CMYK” with “No embedded profile”, the image has four ink channels but the press condition is unknown. If it says “RGB” with an embedded sRGB profile, you have a tagged screen image. Use the <a href="/rgb-to-cmyk-image-converter/">RGB to CMYK image converter</a> only after choosing the destination profile.</p>',mount:root=>mountImageService(root,'cmyk-checker')});
function mountHexPicker(root) {
 attachStyle(root);
 root.innerHTML='<div class="color-work"><label>Choose a screen color<input type="color" value="#bb382f"></label><label>Opacity (%)<input type="number" min="0" max="100" step="1" value="100"></label><div class="color-result"><span class="swatch"></span><output aria-live="polite"></output><button type="button">Copy HEX</button></div></div>';
 const picker=root.querySelector('[type=color]'),opacity=root.querySelector('[type=number]'),out=root.querySelector('output'),copy=root.querySelector('button');
 let hex;
 function refresh(){if(opacity.value==='' || !opacity.checkValidity()){out.value='Enter a whole opacity percentage from 0 to 100.';copy.disabled=true;root.querySelector('.swatch').style.backgroundColor='transparent';return;}copy.disabled=false;const rgba=parseColor(picker.value,'hex');rgba[3]=Number(opacity.value)/100;hex=formatColor(rgba,'hex');out.value=[hex,formatColor(rgba,'rgb'),formatColor(rgba,'hsl')].join(' · ');root.querySelector('.swatch').style.backgroundColor=formatColor(rgba,'rgba');copy.textContent='Copy HEX';}
 picker.oninput=opacity.oninput=refresh;copy.onclick=()=>copyValue(hex,copy);refresh();
}
tools.push({slug:'hex-color-picker',title:'HEX color picker',description:'Choose a color and opacity, then copy its CSS hex code.',guide:'<h2>Opacity in a CSS color</h2><p>A solid color takes six hex digits. Reducing opacity adds a final pair of digits, rounded to the nearest of 256 possible alpha values. The color swatch shows how that transparency looks against the page. Choosing solid red and 25% opacity gives #FF000040. Changing opacity leaves the first six digits untouched.</p><p>To match a logo or a photograph, use the <a href="/image-color-picker/">image color picker</a> to sample one of its pixels.</p>',mount:mountHexPicker});
tools.push({slug:'pdf-cmyk-checker',title:'PDF CMYK checker',description:'Inspect a PDF for RGB, CMYK, gray and named inks in its page drawing instructions.',guide:'<h2>A PDF can use several color spaces on one page</h2><p>A CMYK photograph and an RGB logo can appear in the same document. The inspector follows page drawing commands, including text, painted lines and fills, placed images, and nested form objects. It reports color spaces used by those commands, including objects hidden by clipping. An output intent is listed separately: it describes an intended printing condition and does not show that every object has been converted.</p><h3>Before sending artwork to press</h3><p>Annotations, patterns, Type 3 glyph artwork, soft masks, transparency blending and overprint can affect the final result. This inspection does not rasterize the page or certify PDF/X compliance. Use your printer’s preflight settings to review final separations.</p><p>For example, a brochure may declare a coated CMYK output intent and still contain an RGB product photograph. In that case the report lists both the intent and the detected RGB drawing operations. Check the photograph in the original layout before re-exporting.</p>',mount:root=>mountImageService(root,'pdf-cmyk-checker')});
export default [...tools,...modernImages];
