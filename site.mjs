import fs from 'node:fs/promises';
import path from 'node:path';
import cad from './cad.mjs';
import corel from './corel.mjs';
import color from './color.mjs';
import other from './other.mjs';
import {hubGuides} from './hub-guides.mjs';
import {relatedTools} from './related.mjs';
import { home } from './home.mjs';
import {guide as stepGuide, faqs as stepFaqs} from './step-guide.mjs';

const base = 'https://rapidfileconverter.com';
const repo = 'https://github.com/js91872/rapidfileconverter';
const hubs = [
  { slug:'cad', module:'cad', title:'CAD & 3D', description:'Move between CAD solids, printable meshes and drawings for review.', tools:cad },
  { slug:'coreldraw', module:'corel', title:'CorelDRAW', description:'Preview artwork and export it for print, editing or the web.', tools:corel },
  { slug:'color', module:'color', title:'Image & color', description:'Pick a pixel, translate color values or prepare an image for print.', tools:color },
  { slug:'files', module:'other', title:'Other files', description:'Work with calendar events, email, subtitles, transactions and tracks.', tools:other }
];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json = o => JSON.stringify(o).replace(/</g,'\\u003c');
const routes = new Set();
const headNav = hubs.map(h=>`<a href="/hubs/${h.slug}/">${h.title}</a>`).join('');
const footer = `<footer class="sitefoot"><div class="wrap"><a class="brand" href="/">Rapid<span>File</span>Converter</a><nav aria-label="Site information"><a href="/about/">About</a> <a href="/contact/">Contact</a> <a href="/privacy/">Privacy</a> <a href="/terms/">Terms</a></nav></div></footer>`;
async function page(route,title,desc,body,{schema=[],script=''}={}) {
 if(routes.has(route)) throw Error('Duplicate route '+route);
 routes.add(route);
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#e5322d"><link rel="canonical" href="${base}${route}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/style.css">${schema.map(s=>`<script type="application/ld+json">${json(s)}</script>`).join('')}</head><body><a class="skip" href="#content">Skip to content</a><header class="mast"><div class="wrap"><a class="brand" aria-label="Rapid File Converter home" href="/">Rapid<span>File</span>Converter</a><nav class="nav" aria-label="Conversion hubs">${headNav}</nav></div></header><main class="wrap" id="content">${body}</main>${footer}${script}</body></html>`;
 const dir=path.join('dist',route);await fs.mkdir(dir,{recursive:true});await fs.writeFile(path.join(dir,'index.html'),html);
}
function cards(tools){return '<ul class="tool-list">'+tools.map(t=>`<li><a href="/${t.slug}/"><strong>${esc(t.title)}</strong><span>${esc(t.description)}</span></a></li>`).join('')+'</ul>'}
function crumbs(h){return `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/hubs/${h.slug}/">${h.title}</a></nav>`}
function faqHTML(faqs){return '<section class="faq"><h2>Questions before you convert</h2>'+faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')+'</section>'}
await fs.mkdir('dist',{recursive:true});
await page('/','Rapid File Converter | CAD, CorelDRAW, image and file tools','Choose a converter for CAD models, CorelDRAW artwork, color values, calendar files and more.',home(hubs));
for(const h of hubs){
 await page('/hubs/'+h.slug+'/',h.title+' tools | Rapid File Converter',h.description,`<section class="directory"><p class="crumbs"><a href="/">Home</a> / Tools</p><h1>${h.title} tools</h1><p class="lede">${esc(h.description)}</p>${cards(h.tools)}<article class="guide">${hubGuides[h.slug]}</article></section>`);
 for(const t of h.tools){
  const isStep=t.slug==='step-to-3d-pdf';
  const faqs=isStep?stepFaqs:[];
  const route='/'+t.slug+'/';
  const title=isStep?"STEP to 3D PDF converter":t.title;
  const schema=[{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Home','/'],[h.title,'/hubs/'+h.slug+'/'],[t.title,route]].map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:base+p}))}];
  if(faqs.length)schema.push({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  const related=relatedTools(t,h.tools);
  const body=`${crumbs(h)}<header class="tool-heading"><h1>${esc(title)}</h1><p class="lede">${esc(t.description)}</p></header><section class="workspace" id="workspace" aria-label="Conversion workspace"><p>Opening converter…</p></section><noscript>Enable JavaScript to use this converter.</noscript>${['step-to-stl','step-to-obj','step-to-3d-pdf'].includes(t.slug)?'<aside class="sample-part"><strong>Try the clevis bracket</strong><p>This sample is 64 × 40 × 49 mm with a 12 mm pin bore. Compare those dimensions after conversion.</p><a download href="/samples/clevis-bracket.step">Download sample STEP (30 KB)</a>'+(isStep?' &nbsp; <a download href="/samples/clevis-bracket.pdf">Download its interactive 3D PDF</a>':'')+'</aside>':''}<article class="guide">${isStep?stepGuide:t.guide||''}${faqs.length?faqHTML(faqs):''}</article>${related.length?'<nav aria-label="Related tools" class="related"><h2>Related tools</h2>'+related.map(x=>'<a href="/'+x.slug+'/">'+esc(x.title)+'</a>').join(' ')+'</nav>':''}<p class="hub-back"><a href="/hubs/${h.slug}/">All ${h.title} tools →</a></p>`;
  await page(route,title+' | Rapid File Converter',t.description,body,{schema,script:`<script type="module">import tools from '/${h.module}.mjs';const tool=tools.find(t=>t.slug===${json(t.slug)});Promise.resolve().then(()=>tool.mount(document.getElementById('workspace'))).catch(()=>document.getElementById('workspace').textContent='This converter could not open. Reload the page and try again.');</script>`});
 }
}
const info = {
 about:['About Rapid File Converter','Rapid File Converter brings together tools for engineering drawings, print artwork and everyday files.','<h2>How to choose a format</h2><p>Start with what the recipient needs to do. A supplier quoting a machined part may need a STEP solid. Someone checking its shape may only need a 3D PDF. Each tool explains what its output keeps and where detail can be lost.</p><p>The project source and issue history are public on <a href="'+repo+'">GitHub</a>.</p>'],
 contact:['Contact','Report an unreadable file, a conversion error or an incorrect explanation.','<p>Open a <a href="'+repo+'/issues/new">GitHub issue</a> with the tool name, browser, source application and the error you saw. Issues are public. Remove customer details and use a small, non-confidential sample if you share a file.</p>'],
 privacy:['Privacy policy','What happens to a file depends on the converter you choose.','<h2>Browser tools</h2><p>Color values and files processed locally stay in the browser tab. Downloaded outputs are stored wherever your browser saves files.</p><h2>Server tools</h2><p>Tools that require a conversion engine send the selected input to the service when you start the job. CAD and CorelDRAW jobs use temporary working folders. The worker clears each folder when the request finishes or a handled error occurs. An interrupted worker can leave files on its temporary volume until the service recycles it. The service supplies the result in the response and does not create a public download link. Avoid sending confidential drawings unless your organization permits processing on the service. A locally generated download remains on your device until you delete it.</p><h2>Cookies, advertising and requests</h2><p>This release includes no advertising or analytics scripts and sets no advertising cookies. The host can receive normal connection details such as IP address, request time and page path. External links, including GitHub, have their own privacy policies.</p>'],
 terms:['Terms of use','Only convert files that you have permission to process.','<h2>Review your output</h2><p>Keep the source file. Before using a conversion for manufacturing or print, check scale, units, fonts, colors and geometry in the receiving application. Verify spreadsheet dates and amounts before using them in records.</p><h2>Service limits</h2><p>Supported input types, size limits and required software vary by tool. A conversion can omit features the destination format cannot represent. Some tools depend on a separately installed or licensed engine.</p>']
};
for(const [slug,[title,desc,body]] of Object.entries(info)) await page('/'+slug+'/',title+' | Rapid File Converter',desc,`<article class="guide trust"><h1>${title}</h1><p class="lede">${desc}</p>${body}</article>`);
await fs.writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...routes].map(r=>'<url><loc>'+base+r+'</loc></url>').join('')+'</urlset>');
await fs.writeFile('dist/robots.txt','User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: '+base+'/sitemap.xml\n');
console.log('Built '+routes.size+' pages');
