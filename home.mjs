const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

// Orthographic projection of a 64 × 40 mm clevis with two pierced ears.
function clevisDrawing() {
  const project = ([x, y, z]) => [190 + 3.45*x - 2.25*y, 150 + 1.42*x + 1.16*y - 3.1*z];
  const pos = p => project(p).map(v => v.toFixed(2)).join(',');
  const path = pts => 'M' + pts.map(pos).join('L') + 'Z';
  const face = (pts, fill) => '<path d="'+path(pts)+'" fill="'+fill+'"/>';
  const top = '#ffcfcd', side = '#ef827d', front = '#f7a29e', line = '#c32621';
  const base = [[0,0],[64,0],[64,40],[0,40]];
  const atZ = z => base.map(([x,y])=>[x,y,z]);
  const circle = (cx,cy,cz,r,plane) => Array.from({length:64},(_,i)=>{
    const t = i*2*Math.PI/64;
    return plane==='xy' ? [cx+r*Math.cos(t),cy+r*Math.sin(t),cz] : [cx+r*Math.cos(t),cy,cz+r*Math.sin(t)];
  });
  const ear = y => {
    const outline = [[14,6],[50,6],[50,31]];
    for (let i=1; i<=48; i++) {
      const a=i*Math.PI/48;
      outline.push([32+18*Math.cos(a),31+18*Math.sin(a)]);
    }
    const contour = a => outline.map(([x,z])=>[x,a,z]);
    const wall = (ax,az,bx,bz) => [[ax,y,az],[bx,y,bz],[bx,y+6,bz],[ax,y+6,az]];
    const arc = outline.slice(2,29);
    const curvedWall = [...arc.map(([x,z])=>[x,y,z]),...arc.slice().reverse().map(([x,z])=>[x,y+6,z])];
    const outer = path(contour(y+6)), bore = path(circle(32,y+6,31,6,'xz'));
    const rearBore = path(circle(32,y,31,6,'xz'));
    const maskID = 'ear-opening-'+y;
    return '<defs><mask id="'+maskID+'"><rect width="100%" height="100%" fill="white"/><g clip-path="url(#bore-'+y+')"><path d="'+rearBore+'" fill="black"/></g></mask><clipPath id="bore-'+y+'"><path d="'+bore+'"/></clipPath></defs>'+
      '<g mask="url(#'+maskID+')">'+face(contour(y),top)+face(wall(50,6,50,31),side)+face(curvedWall,front)+
      '<path fill-rule="evenodd" d="'+outer+bore+'" fill="'+top+'"/><path d="'+bore+'" fill="'+side+'"/></g>';
  };
  return '<svg class="clevis" viewBox="45 0 485 320" role="img" aria-labelledby="clevis-title clevis-desc"><title id="clevis-title">Clevis bracket, isometric drawing</title><desc id="clevis-desc">A bracket with two upright ears on a 64 by 40 millimetre base. The ears have a 12 millimetre pin bore.</desc>'+
    '<defs><pattern id="drawing-grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="#bcb9b2"/></pattern></defs><rect x="45" width="485" height="320" fill="url(#drawing-grid)"/>'+
    '<g stroke="'+line+'" stroke-width="1.45" stroke-linejoin="round">'+
    face(atZ(6),top)+face([[64,0,6],[64,40,6],[64,40,0],[64,0,0]],side)+face([[0,40,6],[64,40,6],[64,40,0],[0,40,0]],front)+
    [[7,7],[57,7],[7,33],[57,33]].map(([x,y])=>face(circle(x,y,6,2.5,'xy'),side)).join('')+
    ear(7)+ear(27)+'</g>'+
    '<g stroke="#62605a" stroke-width=".9" fill="none"><path d="M246 141 L349 65 H408"/><path d="M98 202 L89 219 M319 293 L310 310 M89 214 L310 305"/><path d="M87 209 L92 219 M307 300 L312 310"/></g>'+
    '<g fill="#393833" font-family="monospace" font-size="11"><text x="351" y="59">Ø12 BORE</text><text x="162" y="252" transform="rotate(22 162 252)" stroke="#f7f6f2" stroke-width="5" paint-order="stroke">64 mm</text></g></svg>';
}

const hubNotes = {
  cad: ['CAD & 3D','Drawings, parts and printable meshes.'],
  coreldraw: ['CorelDRAW','Artwork for editing, proofing and print.'],
  color: ['Images','Convert photos and web images.'],
  files: ['Email','Save email messages as PDF documents.']
};

export function home(hubs) {
  const entries = hubs.flatMap(h=>h.tools.map(t=>({...t,hub:h.title})));
  const tool = slug => entries.find(t=>t.slug===slug);
  const links = ['avif-to-png','heic-to-jpg','step-to-stl'].map(tool).filter(Boolean);
  const cards = hubs.map(h=>{
    const [title,desc] = hubNotes[h.slug] || [h.title,h.description];
    return '<article id="hub-'+escape(h.slug)+'" class="hub-card"><header><h3><a href="/hubs/'+escape(h.slug)+'/">'+escape(title)+'</a></h3><span class="count">'+h.tools.length+' tools</span></header><p>'+escape(desc)+'</p><ul>'+h.tools.map(t=>'<li><a href="/'+escape(t.slug)+'/">'+escape(t.title)+'</a></li>').join('')+'</ul><a class="hub-more" href="/hubs/'+escape(h.slug)+'/">Browse category <span aria-hidden="true">→</span></a></article>';
  }).join('');
  const results = '<section id="tool-search-results" aria-labelledby="result-title" hidden><div class="section-title"><h2 id="result-title" tabindex="-1">Matching tools</h2><button type="button" id="clear-query">Clear search</button></div><p id="result-count" role="status" aria-atomic="true"></p><ul class="search-list">'+entries.map(t=>'<li hidden data-slug="'+escape(t.slug)+'" data-hub="'+escape(t.hub)+'"><a href="/'+escape(t.slug)+'/"><strong>'+escape(t.title)+'</strong><span>'+escape(t.hub)+'</span></a></li>').join('')+'</ul></section>';
  return '<div class="home-lead"><div class="home-intro"><h1>Free Online <span class="convert-word">File Converter</span></h1><p class="lede">Change the format of a photo, PDF, CAD drawing, audio recording or data file. Find the converter you need below.</p><p class="home-trust">Free to use · No registration · <a href="/privacy/">Many tools work in your browser</a></p><form id="converter-search" role="search"><label for="tool-query">Search by file type or tool</label><div class="query-row"><input id="tool-query" name="q" type="search" placeholder="Type a format, e.g. AVIF, STEP or PDF" aria-controls="tool-search-results" enterkeyhint="search" autocomplete="off" spellcheck="false"><button type="submit">Search</button></div></form>'+results+
    (links.length?'<div class="popular"><span>Quick links</span>'+links.map(t=>'<a href="/'+escape(t.slug)+'/">'+escape(t.title.replace(/ converter$/i,''))+'</a>').join('')+'</div>':'')+
    '</div><figure class="part-figure">'+clevisDrawing()+'<figcaption><span>Clevis bracket <small>· 64 × 40 × 49 mm</small></span><a href="/step-to-3d-pdf/">Try a sample →</a></figcaption></figure></div>'+
    '<section class="home-directory" id="tool-index"><div class="section-title"><h2>Online file conversion tools</h2><span>'+entries.length+' converters</span></div><div class="hub-grid">'+cards+'</div></section>'+
    '<script>('+initSearch.toString()+')();</script>';
}

function initSearch() {
  const form=document.getElementById('converter-search');
  if (!form) return;
  const input=document.getElementById('tool-query');
  const results=document.getElementById('tool-search-results');
  const items=Array.from(results.querySelectorAll('li'));
  const normalize = value => value.toLowerCase()
    .replace(/\bstp\b/g, 'step')
    .replace(/\bigs\b/g, 'iges')
    .replace(/\bsketchup\b/g, 'skp')
    .replace(/\bicalendar\b/g, 'ics')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  const count = document.getElementById('result-count');
  const list = results.querySelector('ul');
  const cleanWords = text => normalize(text).split(' ').filter(word => word && !['convert','converter','file','files','a','an','to','into','online'].includes(word));
  const indexed = items.map(item => ({
    item,
    name:cleanWords(item.dataset.slug).join(' '),
    terms:cleanWords(item.dataset.slug+' '+item.dataset.hub)
  }));
  function filter() {
    const query = normalize(input.value);
    const words = cleanWords(query);
    results.hidden = !query;
    const matches = [];
    for (const entry of indexed) {
      const match = query && words.every(word => entry.terms.some(term => term.startsWith(word)));
      entry.item.hidden = !match;
      if (match) {
        const phrase = words.join(' ');
        const score = entry.name === phrase ? 0 : entry.name.startsWith(phrase+' ') ? 1 : entry.name.includes(phrase) ? 2 : 3;
        matches.push({...entry,score});
      }
    }
    matches.sort((a,b) => a.score-b.score);
    for (const entry of matches) list.append(entry.item);
    count.textContent = !query ? '' : matches.length
      ? matches.length+' matching '+(matches.length===1?'tool':'tools')
      : 'No matching tools. Try a file extension such as DXF or CDR.';
    return matches;
  }
  function clear() {
    input.value='';
    filter();
    input.focus();
  }
  input.addEventListener('input',filter);
  input.addEventListener('keydown',event=>{
    if(event.key==='ArrowDown') {
      const [first]=filter();
      if(first) {event.preventDefault();first.item.querySelector('a').focus();}
    }
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const [first]=filter();
    if(first) first.item.querySelector('a').focus();
    else if(input.value.trim()) document.getElementById('result-title').focus();
    else input.focus();
  });
  results.addEventListener('keydown',event=>{
    if(event.key==='Escape') {event.preventDefault();clear();return;}
    const links=Array.from(results.querySelectorAll('li:not([hidden]) a'));
    const index=links.indexOf(event.target);
    if(index<0 || !['ArrowUp','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if(index===0 && event.key==='ArrowUp') input.focus();
    else links[Math.min(links.length-1,index+(event.key==='ArrowDown'?1:-1))].focus();
  });
  document.getElementById('clear-query').addEventListener('click',clear);
  const initial = new URLSearchParams(window.location.search).get('q');
  if(initial) {input.value=initial;filter();}
}
