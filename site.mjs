import {createHash} from 'node:crypto';
const seoDescriptions = {
  "avif-to-png": "Convert AVIF to PNG online in your browser. Preserve decoded transparency, preview your image and download a PNG copy.",
  "avif-to-jpg": "Convert AVIF to JPG online with adjustable JPEG quality and background color for compatible photo uploads.",
  "heic-to-jpg": "Convert HEIC to JPG in your browser for iPhone photo sharing and compatible image uploads.",
  "jfif-to-jpg": "Convert JFIF to JPG online, preview the JPEG image and download a compatible copy.",
  "webp-to-jpg": "Convert WebP to JPG with adjustable JPEG quality and a background color for transparent images.",
  "webp-to-jxl": "Convert WebP to JPEG XL (.jxl) in your browser with lossless or lossy encoding, alpha transparency preservation and batch ZIP export.",
  "jxl-to-jpg": "Convert JXL to JPG in your browser for sharing JPEG XL images with older applications.",
  "step-to-stl": "Convert STEP to STL for 3D printing with adjustable mesh quality. Check dimensions before importing into your slicer.",
  "step-to-3d-pdf": "Convert STEP to 3D PDF with an interactive embedded model for review in compatible desktop PDF viewers.",
  "step-to-obj": "Convert STEP to OBJ meshes for visualization and rendering. Choose mesh quality and check model dimensions.",
  "glb-to-stl": "Convert GLB to STL in your browser for 3D printing. Check model scale and mesh geometry before slicing.",
  "svg-to-dxf": "Convert SVG to DXF for CAD and cutting workflows. Adjust scale and curve segmentation before exporting.",
  "dxf-to-svg": "Convert DXF to SVG for technical illustrations and web graphics. Review exported drawing geometry.",
  "3mf-to-stl": "Convert 3MF to STL for compatible 3D printing workflows. Check part placement and dimensions before slicing.",
  "pdf-to-markdown": "Convert PDF to Markdown locally for notes and AI workflows. Extract selectable text and review reading order.",
  "docx-to-markdown": "Convert DOCX to Markdown in your browser. Extract Word headings, lists and links for text-based documentation.",
  "pdf-to-text": "Extract selectable text from PDF documents in your browser. Choose page ranges, copy text, download TXT and detect scanned pages without uploads.",
  "eml-to-pdf": "Convert EML to PDF for readable email records. Review message details and keep the original email for attachments.",
  "csv-to-json": "Convert CSV to JSON in your browser. Preserve text identifiers and review records before downloading.",
  "json-to-yaml": "Convert JSON to YAML locally using pasted text or a file. Preview and download the converted configuration.",
  "yaml-to-json": "Convert YAML to JSON locally. Preview structured data and download JSON for compatible applications.",
  "parquet-to-csv": "Convert Parquet to CSV in your browser for spreadsheet analysis. Review exported data before opening in Excel.",
  "pdf-to-cdr": "Convert PDF to CDR using a native CorelDRAW workflow. Check online writer availability or use the supported Windows method.",
  "cdr-to-pdf": "Convert CDR to PDF for sharing CorelDRAW artwork. Check page dimensions, fonts and layout after export.",
  "cdr-to-svg": "Convert CDR to SVG for web artwork and vector illustrations. Select a page and inspect the exported drawing.",
  "caf-to-mp3": "Convert CAF to MP3 in your browser with adjustable bitrate for compatible audio playback."
};
import fs from 'node:fs/promises';
import path from 'node:path';
const cssVersion=createHash('sha256').update(await fs.readFile(new URL('./style.css',import.meta.url))).digest('hex').slice(0,16);
import cad from './cad.mjs';
import corel from './corel.mjs';
import color from './color.mjs';
import other from './other.mjs';
import aiData from './ai-data.mjs';
import audio from './audio.mjs';
import {info} from './trust-pages.mjs';
import {expansionGuides} from './expansion-guides.mjs';
import {fileGuides} from './files-guides.mjs';
import {hubGuides} from './hub-guides.mjs';
import {relatedTools} from './related.mjs';
import {guides,guideDetails,guidePractice,guideDepth} from './editorial-guides.mjs';
import {launchContent,evidence,converterDepth} from './launch-content.mjs';
import {guideRichSections,converterRichSections} from './rich-sections.mjs';
import { home } from './home.mjs';
import {guide as stepGuide, faqs as stepFaqs} from './step-guide.mjs';

const base = 'https://rapidfileconverter.com';
const repo = 'https://github.com/js91872/rapidfileconverter';
const allHubs = [
  { slug:'cad', module:'cad', title:'CAD & 3D', description:'Move between CAD solids, printable meshes and drawings for review.', tools:cad },
  { slug:'coreldraw', module:'corel', title:'CorelDRAW', description:'Preview artwork and export it for print, editing or the web.', tools:corel },
  { slug:'color', module:'color', title:'Images', description:'Convert HEIC, AVIF, WebP, JFIF and JPEG XL still images.', tools:color },
  { slug:'files', module:'other', title:'Email files', description:'Save email messages as readable PDF documents.', tools:other },
  { slug:'ai-data', module:'ai-data', title:'AI & data', description:'Prepare Markdown documents, structured data and analytical files for local knowledge workflows.', tools:aiData },
  { slug:'audio', module:'audio', title:'Audio & media', description:'Convert Apple recordings and prepare efficient audio files for playback.', tools:audio.filter(t=>t.slug!=='m4a-to-opus') }
];
const launch = ["avif-to-png","avif-to-jpg","heic-to-jpg","jfif-to-jpg","webp-to-jpg","webp-to-jxl","jxl-to-jpg","step-to-stl","step-to-3d-pdf","glb-to-stl","step-to-obj","svg-to-dxf","dxf-to-svg","pdf-to-markdown","docx-to-markdown","pdf-to-text","eml-to-pdf","csv-to-json","json-to-yaml","parquet-to-csv","pdf-to-cdr","cdr-to-pdf","caf-to-mp3","cdr-to-svg","3mf-to-stl","yaml-to-json"];
const available = new Set(allHubs.flatMap(h=>h.tools.map(t=>t.slug)));
for(const slug of launch)if(!available.has(slug))throw Error('Missing launch tool '+slug);
const hubs = process.env.RFC_PHASE2_PREVIEW==='1'?allHubs:allHubs.map(h=>({...h,tools:launch.map(s=>h.tools.find(t=>t.slug===s)).filter(Boolean)})).filter(h=>h.tools.length);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json = o => JSON.stringify(o).replace(/</g,'\\u003c');
const routes = new Set();
const samples = {
 "avif-to-png":["color-chart.avif","Synthetic color chart","Expected: 64 × 48 PNG."],
 "avif-to-jpg":["color-chart.avif","Synthetic color chart","Expected: 64 × 48 JPEG."],
 "heic-to-jpg":["color-chart.heic","Synthetic color chart","Expected: 64 × 48 JPEG."],
 "jfif-to-jpg":["color-chart.jfif","Synthetic color chart","Expected: 64 × 48 JPEG."],
 "webp-to-jpg":["color-chart.webp","Synthetic color chart","Expected: 64 × 48 JPEG."],
 "webp-to-jxl":["sample-badge.webp","Original transparent WebP badge (512 × 512)","Expected: genuine JPEG XL (.jxl) output preserving dimensions and alpha in lossless mode."],
 "jxl-to-jpg":["color-chart.jxl","Synthetic color chart","Expected: 64 × 48 JPEG."],
 "docx-to-markdown":["calibration.docx","Synthetic calibration document","Expected: text including Reference length is 10 mm."],
 "glb-to-stl":["triangle.glb","Single triangle model","Expected: one triangle with 10 mm sides using metre-to-mm scaling."],
 "caf-to-mp3":["tone.caf","One-second synthetic 440 Hz tone","Expected: playable MP3 with approximately one second duration."],
 'csv-to-json':['inventory.csv','Inventory with leading-zero identifiers','Expected: two JSON records with id strings 001 and 002.'],
 'json-to-yaml':['configuration.json','Nested configuration','Expected: enabled is true, items contains bolt and nut, quantity is 4.'],
 'yaml-to-json':['configuration.yaml','Nested configuration','Expected: equivalent JSON values and types.'],
 'svg-to-dxf':['calibration-square.svg','10 mm calibration square','Expected: four line segments and 10 mm sides at 1 mm per coordinate unit.'],
 'eml-to-pdf':['delivery-example.eml','Fictional delivery email','Expected: readable subject, sender and order SAMPLE-001.'],
 'pdf-to-text':['sample-text-document.pdf','Original two-page engineering specification sample with table and Unicode symbols','Expected: selectable text from both pages including RFC-SAMPLE-2026-01, ±0.15 mm, Ø12 mm and €14.50.','sample-text-document.txt','Download reference TXT'],
 'pdf-to-markdown':['clevis-bracket.pdf','Clevis review PDF','Expected: page headings and available selectable text.'],
 'pdf-to-cdr':['vector-logo-sample.pdf','Original vector PDF fixture with logo shapes, Bezier curve, color bands and editable text','Expected: test editable text vs. curves and 100 × 20 mm scale box in CorelDRAW.']
};
const verifiedSamples = {
 'avif-to-png': ['Decoded sample image','The automated browser test converted the published AVIF sample and verified the eight-byte PNG signature. This checks format recognition, not alpha fidelity or every AVIF variant.'],
 'csv-to-json': ['Inventory sample result','The automated test parsed the downloaded JSON and confirmed both records, including the string identifiers 001 and 002 and string quantities 4 and 8.'],
 'pdf-to-text': ['Sample PDF text result','Verified locally against both the original two-page sample-text-document.pdf (using pdftotext -layout) and clevis-bracket.pdf (checking Page 1 output without Markdown headings).'],
 'webp-to-jxl': ['Verified JPEG XL encoding','Tested with the bundled single-threaded libjxl WebAssembly encoder across 6 original image fixtures (including RGBA transparency) and independently decoded with djxl. Lossless mode matched source RGBA pixels bit-for-bit.'],
 'svg-to-dxf': ['Calibration square result','The automated test reported four line segments and checked a 10-unit DXF coordinate at the selected scale of 1 mm per SVG unit. Verify the complete drawing in CAD before use.']
};
function verifiedSampleHTML(slug){
 const v=verifiedSamples[slug];if(!v)return '';
 const isNew=slug==='webp-to-jxl'||slug==='pdf-to-text';
 return `<section><h2>${esc(v[0])}</h2><p>${esc(v[1])}</p>${isNew?'<p>Verification recorded on 24 December 2026 using local fixtures in this repository. See the conversion guide for benchmark methodology and limitations.</p>':'<p>Tested on 30 November 2026 using synthetic or public sample files. <a href="https://github.com/js91872/rapidfileconverter/actions/runs/46358295526">View the browser validation run</a>. Try the sample above to reproduce the conversion.</p>'}</section>`;
}
function sampleHTML(slug){const s=samples[slug];return s?`<aside class="sample-part"><h2>Try a sample file</h2><p>${esc(s[1])}. ${esc(s[2])}</p><div class="sample-links"><a download href="/samples/${esc(s[0])}">Download ${esc(s[0])}</a>${s[3]?`<a download href="/samples/${esc(s[3])}">${esc(s[4]||s[3])}</a>`:''}</div></aside>`:'';}

const serverLaunch = new Set(['step-to-stl','step-to-obj','step-to-3d-pdf','dxf-to-svg','3mf-to-stl','cdr-to-pdf','cdr-to-svg','eml-to-pdf']);
const imageBatch = new Set(['avif-to-png','avif-to-jpg','heic-to-jpg','jfif-to-jpg','webp-to-jpg','webp-to-jxl','jxl-to-jpg']);
function specsHTML(slug){
 if(!launch.includes(slug))return '';
 let limit='20 MB', files='One file at a time';
 if(imageBatch.has(slug)){limit='20 MiB per image, 50 MiB total';files='Up to 10 images';}
 else if(['glb-to-stl','svg-to-dxf','cdr-to-pdf','cdr-to-svg'].includes(slug))limit='20 MiB';
 else if(['pdf-to-markdown','pdf-to-text','csv-to-json','parquet-to-csv','caf-to-mp3'].includes(slug))limit='25 MiB';
 else if(['docx-to-markdown','json-to-yaml','yaml-to-json'].includes(slug))limit='10 MiB';
 else if(slug==='eml-to-pdf')limit='8 MiB';
 else if(slug==='pdf-to-cdr'){limit='Depends on conversion method';files='CorelDRAW required';}
 const output=slug.split('-to-')[1].replace('markdown','md').replace('text','txt').replace('3d-pdf','pdf').toUpperCase();
 return '<dl class="tool-specs"><div><dt>File limit</dt><dd>'+esc(limit)+'</dd></div><div><dt>Input</dt><dd>'+esc(files)+'</dd></div><div><dt>Output</dt><dd>.'+esc(output.toLowerCase())+'</dd></div></dl>';
}
function processingHTML(slug){
 if(!launch.includes(slug))return '';
 const mode=slug==='pdf-to-cdr'?'assisted':serverLaunch.has(slug)?'server':'local';
 const copy={local:'Your file is converted in your browser, without uploading it.',server:'Your file is uploaded to our server for conversion.',assisted:'CorelDRAW required — use the local Windows method or a configured online writer.'};
 return '<p class="processing-note" data-processing="'+mode+'">'+copy[mode]+' <a href="/privacy/">Privacy details</a></p>';
}
const headNav = hubs.map(h=>`<a href="/hubs/${h.slug}/">${h.title}</a>`).join('');
const footer = `<footer class="sitefoot"><div class="wrap"><a class="brand" href="/">Rapid<span>File</span>Converter</a><nav aria-label="Site information"><a href="/guides/">Guides</a> <a href="/about/">About</a> <a href="/contact/">Contact</a> <a href="/privacy/">Privacy</a> <a href="/terms/">Terms</a> <a href="/disclaimer/">Disclaimer</a> <a href="/editorial-policy/">Editorial policy</a> <a href="/conversion-methodology/">Methodology</a> <a href="/advertising-disclosure/">Advertising disclosure</a> <button type="button" id="measurement-settings">Analytics preferences</button></nav></div></footer>`;
// Load optional measurement only after a visitor opts in.
const measurement = `<script>
(function(){
 var key='rfc-analytics-choice', loaded=false;
 function read(){try{return localStorage.getItem(key)}catch(e){return null}}
 function load(){if(loaded)return;loaded=true;window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=GTM-TGCDW7J4';document.head.appendChild(s)}
 function choose(value){try{localStorage.setItem(key,value)}catch(e){}if(value==='yes')load();else if(loaded){location.reload();return}document.getElementById('measurement-choice').hidden=true}
 document.addEventListener('DOMContentLoaded',function(){var panel=document.getElementById('measurement-choice');var choice=read();if(choice==='yes')load();if(!choice)panel.hidden=false;document.getElementById('measurement-yes').onclick=function(){choose('yes')};document.getElementById('measurement-no').onclick=function(){choose('no')};document.getElementById('measurement-settings').onclick=function(){panel.hidden=false}});
})();
</script>`;
const measurementControls = `<section id="measurement-choice" hidden aria-label="Analytics preferences"><p>Allow optional analytics to help us improve the website? <a href="/privacy/">Privacy policy</a></p><button type="button" id="measurement-yes">Allow analytics</button> <button type="button" id="measurement-no">Decline</button></section>`;

async function page(route,title,desc,body,{schema=[],script=''}={}) {
 if(routes.has(route)) throw Error('Duplicate route '+route);
 routes.add(route);
 const ogType=route.startsWith('/guides/')&&route!=='/guides/'?'article':'website';
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta property="og:site_name" content="RapidFileConverter"><meta property="og:type" content="${ogType}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${base}${route}"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="theme-color" content="#e5322d"><link rel="canonical" href="${base}${route}"><link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32"><link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96"><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180"><link rel="stylesheet" href="/style.css?v=${cssVersion}">${[{"@context":"https://schema.org","@type":"WebSite","@id":base+"/#website",name:"RapidFileConverter",alternateName:"Rapid File Converter",url:base+"/",publisher:{"@type":"Organization","@id":base+"/#publisher",name:"RapidFileConverter",url:base+"/",}},...schema].map(s=>`<script type="application/ld+json">${json(s)}</script>`).join('')}${measurement}</head><body><a class="skip" href="#content">Skip to content</a><header class="mast"><div class="wrap"><a class="brand" aria-label="Rapid File Converter home" href="/">Rapid<span>File</span>Converter</a><nav class="nav" aria-label="Conversion hubs">${headNav}</nav></div></header><main class="wrap" id="content">${body}</main>${footer}${measurementControls}${script}</body></html>`;
 const dir=path.join('dist',route);await fs.mkdir(dir,{recursive:true});await fs.writeFile(path.join(dir,'index.html'),html);
}
function cards(tools){return '<ul class="tool-list">'+tools.map(t=>`<li><a href="/${t.slug}/"><strong>${esc(t.title)}</strong><span>${esc(t.description)}</span></a></li>`).join('')+'</ul>'}
function crumbs(h){return `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/hubs/${h.slug}/">${h.title}</a></nav>`}
function faqHTML(faqs){return '<section class="faq"><h2>Questions before you convert</h2>'+faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')+'</section>'}
await fs.rm('dist',{recursive:true,force:true});
await fs.mkdir('dist',{recursive:true});
await page('/','Free Online File Converter | RapidFileConverter','Convert PDF, images, CAD drawings, documents, audio and data files with free online file conversion tools.',home(hubs));
for(const h of hubs){
 await page('/hubs/'+h.slug+'/',h.title+' tools | RapidFileConverter',h.description,`<section class="directory"><p class="crumbs"><a href="/">Home</a> / Tools</p><h1>${h.title} tools</h1><p class="lede">${esc(h.description)}</p>${cards(h.tools)}<article class="guide">${hubGuides[h.slug]||(h.slug==='audio'?'<h2>Choose an audio format</h2><p>Use WAV for uncompressed PCM, MP3 for broad playback support, or Opus for efficient speech and music delivery. Keep the original recording before re-encoding.</p>':'<h2>Prepare data for your next workflow</h2><p>Convert configuration formats or extract Markdown from Word documents. Review the output before importing it into an application or sending it to an AI service.</p>')}</article></section>`);
 for(const t of h.tools){
  const isStep=t.slug==='step-to-3d-pdf';
  const practical=launchContent[t.slug];
  const faqs=isStep?stepFaqs:practical?.faqs||[];
  const practicalHTML=practical?`<section><h2>${esc(practical.title)}</h2><p>${esc(practical.example.replace(/[.!?]$/,""))}. ${esc(practical.check)}</p><p>${esc(practical.limit)}</p></section>`:'';
  const route='/'+t.slug+'/';
  const searchTitles={"avif-to-png":"Free AVIF to PNG Converter Online","avif-to-jpg":"Free AVIF to JPG Converter Online","heic-to-jpg":"Free HEIC to JPG Converter Online","jfif-to-jpg":"JFIF to JPG Converter – Free Online","webp-to-jpg":"Free WebP to JPG Converter Online","webp-to-jxl":"WebP to JXL Converter – Free JPEG XL Online","jxl-to-jpg":"JPEG XL (JXL) to JPG Converter Online","step-to-stl":"Free STEP to STL Converter Online","step-to-3d-pdf":"STEP to 3D PDF Converter – Interactive 3D PDF","glb-to-stl":"GLB to STL Converter for 3D Printing","step-to-obj":"Free STEP to OBJ Converter Online","svg-to-dxf":"SVG to DXF Converter Online","dxf-to-svg":"Free DXF to SVG Converter Online","pdf-to-markdown":"Free PDF to Markdown Converter Online","docx-to-markdown":"Word (DOCX) to Markdown Converter Online","pdf-to-text":"PDF to Text Converter – Extract Text Online","eml-to-pdf":"Free EML to PDF Converter Online","csv-to-json":"Free CSV to JSON Converter Online","json-to-yaml":"JSON to YAML Converter – Free Online","parquet-to-csv":"Parquet to CSV Converter – No Upload","pdf-to-cdr":"PDF to CDR Converter – Convert PDF to CorelDRAW","cdr-to-pdf":"Free CDR to PDF Converter Online","caf-to-mp3":"Free CAF to MP3 Converter Online","cdr-to-svg":"CDR to SVG Converter Online","3mf-to-stl":"Free 3MF to STL Converter Online","yaml-to-json":"YAML to JSON Converter – Free Online"};
  const title=isStep?"STEP to 3D PDF Converter":/converter$/i.test(t.title)?t.title.replace(/converter$/i,"Converter"):t.title+" Converter";
  const schema=[
   {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Home','/'],[h.title,'/hubs/'+h.slug+'/'],[t.title,route]].map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:base+p}))},
   {'@context':'https://schema.org','@type':'WebApplication',name:title,url:base+route,description:seoDescriptions[t.slug]||t.description,applicationCategory:'UtilitiesApplication',operatingSystem:t.slug==='pdf-to-cdr'?'Windows (with CorelDRAW) or web browser':'Any (web browser)',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}}
  ];
  if(faqs.length)schema.push({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  const related=relatedTools(t,h.tools);
  const guideCrossLinks={
   'avif-to-png':['avif-vs-png','avif-vs-jpg'],
   'avif-to-jpg':['avif-vs-jpg','avif-vs-png'],
   'heic-to-jpg':['heic-vs-jpg','avif-vs-jpg'],
   'webp-to-jpg':['webp-and-jpeg-xl','avif-vs-jpg'],
   'webp-to-jxl':['webp-and-jpeg-xl','avif-vs-png'],
   'jxl-to-jpg':['webp-and-jpeg-xl'],
   'pdf-to-text':['pdf-text-extraction','pdf-markdown-ai'],
   'pdf-to-markdown':['pdf-markdown-ai','pdf-text-extraction'],
   'step-to-3d-pdf':['interactive-3d-pdf','step-vs-stl'],
   'step-to-obj':['step-vs-stl','interactive-3d-pdf'],
   'pdf-to-cdr':['pdf-coreldraw-editing','cdr-print-proof'],
   'cdr-to-pdf':['cdr-print-proof','pdf-coreldraw-editing'],
   'cdr-to-svg':['pdf-coreldraw-editing','svg-dxf-cutting'],
   'svg-to-dxf':['svg-dxf-cutting']
  };
  const readingSlugs=[...new Set([...(guideCrossLinks[t.slug]||[]),...guides.filter(g=>g.tool===t.slug).map(g=>g.slug)])];
  const readingItems=readingSlugs.map(slug=>guides.find(g=>g.slug===slug)).filter(Boolean);
  const reading=readingItems.length?`<section class="related-guides"><h2>Helpful guides</h2><ul>${readingItems.map(g=>`<li><a href="/guides/${g.slug}/">${esc(g.title)}</a></li>`).join('')}</ul></section>`:'';
  const body=`${crumbs(h)}<header class="tool-heading"><h1>${esc(title)}</h1><p class="lede">${esc(t.description)}</p>${processingHTML(t.slug)}${specsHTML(t.slug)}</header><section class="workspace" data-tool="${esc(t.slug)}" id="workspace" aria-label="Conversion workspace"><p>Opening converter…</p></section><noscript>Enable JavaScript to use this converter.</noscript>${sampleHTML(t.slug)}${['step-to-stl','step-to-obj','step-to-3d-pdf'].includes(t.slug)?'<aside class="sample-part"><strong>Try the clevis bracket</strong><p>This sample is 64 × 40 × 49 mm with a 12 mm pin bore. Compare those dimensions after conversion.</p><a download href="/samples/clevis-bracket.step">Download sample STEP (30 KB)</a>'+(isStep?' &nbsp; <a download href="/samples/clevis-bracket.pdf">Download its interactive 3D PDF</a>':'')+'</aside>':''}<article class="guide">${isStep?stepGuide:t.guide||''}${fileGuides[t.slug]||''}${expansionGuides[t.slug]||''}${converterRichSections[t.slug]||''}${practicalHTML}${(converterDepth[t.slug]||[]).map(([heading,body])=>`<section><h2>${esc(heading)}</h2><p>${esc(body)}</p></section>`).join('')}${evidence[t.slug]?`<section><h2>Check your ${esc(t.slug.split('-to-').map(x=>x.replaceAll('-',' ').toUpperCase()).join(' to '))} conversion</h2><p>${esc(evidence[t.slug][0])}</p><p><strong>Sample:</strong> ${esc(evidence[t.slug][1])}</p><p><strong>What to look for:</strong> ${esc(evidence[t.slug][2])}</p></section>`:''}${verifiedSampleHTML(t.slug)}${reading}${faqs.length?faqHTML(faqs):''}</article>${related.length?'<nav aria-label="Related tools" class="related"><h2>Related tools</h2>'+related.map(x=>'<a href="/'+x.slug+'/">'+esc(x.title)+'</a>').join(' ')+'</nav>':''}<p class="hub-back"><a href="/hubs/${h.slug}/">All ${h.title} tools →</a></p>`;
  await page(route,(searchTitles[t.slug]||title)+' | RapidFileConverter',seoDescriptions[t.slug]||t.description,body,{schema,script:`<script type="module">import('/${h.module}.mjs').then(tools=>{const tool=tools.default.find(t=>t.slug===${json(t.slug)});const root=document.getElementById('workspace');return Promise.resolve(tool.mount(root)).then(()=>import('/workspace-feedback.mjs')).then(({enhanceWorkspace})=>enhanceWorkspace(root));}).catch(()=>document.getElementById('workspace').textContent='This converter could not open. Reload the page and try again.');</script>`});
 }
}
await page('/guides/','File conversion guides | RapidFileConverter','Practical guidance on choosing file formats and checking conversion results.', '<article class="guide"><h1>File conversion guides</h1><p>Choose a format for your next task and learn how to check the output.</p><ul>'+guides.map(g=>'<li><a href="/guides/'+g.slug+'/">'+esc(g.title)+'</a></li>').join('')+'</ul></article>');
function guideDetailHTML(g){const d=guideDetails[g.slug];if(!d)throw Error('Missing guide detail '+g.slug);return `<h2>Which format should you choose?</h2><p>${esc(d.choice)}</p><h2>What to check</h2><ol>${d.steps.map(s=>'<li>'+esc(s)+'</li>').join('')}</ol><h2>Troubleshooting</h2><p>${esc(d.trouble)}</p><h2>Further reading</h2><p><a href="${esc(d.url)}">${esc(d.label)}</a> · <a href="/conversion-methodology/">Our conversion methodology</a></p>`;}
const contextualGuideLinks = {
 'heic-vs-jpg':['For submissions that require JPEG, use the','heic-to-jpg','HEIC to JPG converter','to prepare a compatible copy.'],
 'avif-vs-png':['For a transparent image, use the','avif-to-png','AVIF to PNG converter','before checking the edges against different backgrounds.'],
 'avif-vs-jpg':['Use the','avif-to-jpg','AVIF to JPG converter','to compare JPEG quality settings.'],
 'jfif-vs-jpeg':['If the recipient requires a JPG extension, use the','jfif-to-jpg','JFIF to JPG converter','with its keep-original-data option.'],
 'webp-and-jpeg-xl':['To create a JPEG XL file from WebP, use the','webp-to-jxl','WebP to JXL converter','with lossless or lossy encoding, or export a compatibility copy using the WebP to JPG converter below.'],
 'step-vs-stl':['Use the','step-to-stl','STEP to STL converter','to create a mesh for the dimensional checks described here.'],
 'interactive-3d-pdf':['Create a review copy with the','step-to-3d-pdf','STEP to 3D PDF converter','and check it in a compatible desktop viewer.'],
 'glb-for-3d-printing':['Use the','glb-to-stl','GLB to STL converter','and verify the scale in your slicer.'],
 'svg-dxf-cutting':['Run the calibration square through the','svg-to-dxf','SVG to DXF converter','before converting a production drawing.'],
 '3mf-vs-stl':['Use the','3mf-to-stl','3MF to STL converter','when the receiving slicer requires a triangle mesh.'],
 'pdf-markdown-ai':['For a selectable-text report, use the','pdf-to-markdown','PDF to Markdown converter','and compare the extracted text with the original.'],
 'word-markdown':['Try the','docx-to-markdown','DOCX to Markdown converter','on a copy of the procedure before replacing the original.'],
 'pdf-text-extraction':['Use the','pdf-to-text','PDF to Text converter','to obtain a plain-text copy for this comparison.'],
 'email-pdf-records':['Create the reading copy with the','eml-to-pdf','EML to PDF converter','while retaining the original message.'],
 'csv-json-identifiers':['Test the sample row with the','csv-to-json','CSV to JSON converter','and inspect the identifier in the resulting JSON.'],
 'json-vs-yaml':['Use the','json-to-yaml','JSON to YAML converter','to compare the same configuration in both formats.'],
 'parquet-vs-csv':['Export a small test file with the','parquet-to-csv','Parquet to CSV converter','before processing a larger dataset.'],
 'pdf-coreldraw-editing':['Follow the CorelDRAW-assisted method on the','pdf-to-cdr','PDF to CDR page','to prepare an editable drawing where the source permits it.'],
 'cdr-print-proof':['Prepare a review copy with the','cdr-to-pdf','CDR to PDF converter','and compare it against the approved artwork.'],
 'caf-mp3-recordings':['Use the','caf-to-mp3','CAF to MP3 converter','to create a playback copy while retaining the CAF recording.']
};
function contextualExample(g){
 const [before,slug,anchor,after]=contextualGuideLinks[g.slug];
 if(!launch.includes(slug))throw Error('Unpublished contextual link '+slug);
 return esc(g.example)+' '+esc(before)+' <a href="/'+esc(slug)+'/">'+esc(anchor)+'</a> '+esc(after);
}
for(const g of guides) await page('/guides/'+g.slug+'/',g.title+' | RapidFileConverter',g.intro,`<article class="guide"><p class="crumbs"><a href="/guides/">Guides</a></p><h1>${esc(g.title)}</h1><p class="lede">${esc(g.intro)}</p><p>Published by <a href="/about/">Rapid File Converter</a> · <a href="/editorial-policy/">Editorial policy</a></p><h2>${esc(g.title.split(/[:?]/)[0])}: practical example</h2><p>${contextualExample(g)}</p>${sampleHTML(g.tool)}${guideRichSections[g.slug]||''}${(guideDepth[g.slug]||[]).map(([heading,body])=>`<h2>${esc(heading)}</h2><p>${esc(body)}</p>`).join('')}${guideDetailHTML(g)}<h2>Try it with an example</h2><p>${esc(guidePractice[g.slug][0])}</p><p>Related converters: ${[...new Set(guidePractice[g.slug].slice(1))].map(slug=>`<a href="/${esc(slug)}/">${esc(allHubs.flatMap(h=>h.tools).find(t=>t.slug===slug).title)}</a>`).join(' · ')}</p><h2>What to keep in mind</h2><p>${esc(g.limit)}</p><p><a href="/${g.tool}/">${esc(allHubs.flatMap(h=>h.tools).find(t=>t.slug===g.tool).title)}</a></p></article>`,{schema:[{"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.intro,mainEntityOfPage:base+"/guides/"+g.slug+"/",author:{"@type":"Organization","@id":base+"/#publisher",name:"RapidFileConverter",url:base+"/about/"},publisher:{"@id":base+"/#publisher"}}]});
for(const [slug,[title,desc,body]] of Object.entries(info)) await page('/'+slug+'/',title+' | RapidFileConverter',desc,`<article class="guide trust"><h1>${title}</h1><p class="lede">${desc}</p>${body}</article>`);
await fs.writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...routes].map(r=>'<url><loc>'+base+r+'</loc></url>').join('')+'</urlset>');
await fs.writeFile('dist/robots.txt','User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: '+base+'/sitemap.xml\n');
console.log('Built '+routes.size+' pages');
