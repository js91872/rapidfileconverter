import knowledge from './knowledge-files.mjs';
import {parse, stringify} from 'yaml';
import {encode, decode} from '@toon-format/toon';


const sample='{"items":[{"name":"bolt","qty":4},{"name":"nut","qty":8}]}';
function jsonValue(raw){return JSON.parse(raw);}
function jsonOutput(value){const result=JSON.stringify(value,null,2);if(result===undefined)throw Error('No JSON-compatible value found.');return result;}
export const conversions={
 'json-to-yaml':raw=>stringify(jsonValue(raw)),
 'yaml-to-json':raw=>jsonOutput(parse(raw,{schema:'core',uniqueKeys:true,maxAliasCount:50})),
 'json-to-toon':raw=>encode(jsonValue(raw)),
 'toon-to-json':raw=>jsonOutput(decode(raw))
};
const rows=[
 ['json-to-yaml','JSON to YAML','Convert JSON objects and arrays into readable YAML configuration files.','json','yaml',sample,'YAML uses indentation instead of braces. Review quoted strings, nulls and numeric values before replacing a production configuration. Comments cannot be recovered from JSON.'],
 ['yaml-to-json','YAML to JSON','Convert a single YAML document to formatted JSON.','yaml','json','items:\n  - name: bolt\n    qty: 4','JSON does not retain YAML comments, anchors or formatting. Duplicate keys and excessive aliases are rejected. Review the result before using it in an API.'],
 ['json-to-toon','JSON to TOON','Encode JSON as Token-Oriented Object Notation for structured LLM context.','json','toon',sample,'TOON can represent uniform arrays compactly. Token savings depend on the structure and tokenizer; nested or irregular data may not be smaller. Check the decoded data before sending it to a model.'],
 ['toon-to-json','TOON to JSON','Decode Token-Oriented Object Notation into readable JSON.','toon','json','items[2]{name,qty}:\n  bolt,4\n  nut,8','Decode TOON before passing data to a JSON-only API. Invalid input is rejected by the decoder. Formatting is normalized to two-space JSON indentation.'],
 ['docx-to-markdown','DOCX to Markdown','Extract editable Markdown from a Word document on your device.','docx','md','','Headings, paragraphs, links and lists are extracted from document structure. Tables, images, complex layouts, comments and tracked changes may not be preserved. This is not a visual replica of the original Word document.']
];
export default [...rows.map(([slug,title,description,from,to,example,note])=>({
 slug,title,description,guide:'<h2>What the conversion preserves</h2><p>'+note+'</p>',
 mount(root){
 root.innerHTML='<p><strong>0 KB file data uploaded</strong> · Processing on this device</p><label>Choose '+from.toUpperCase()+' file <input type="file" accept=".'+from+'"></label>'+(from==='docx'?'':'<label>Source text<textarea rows="10" style="width:100%"></textarea></label><button type="button" data-example>Try sample</button>')+'<button type="button" data-convert>Convert</button><p role="status" aria-live="polite"></p><label>Output<textarea data-output rows="12" readonly style="width:100%"></textarea></label><button type="button" data-download disabled>Download .'+to+'</button>';
 const file=root.querySelector('input'), source=root.querySelector('textarea:not([data-output])'), output=root.querySelector('[data-output]'), status=root.querySelector('[role=status]'), download=root.querySelector('[data-download]'), convert=root.querySelector('[data-convert]');
 let selected=null, name='converted';
 function reset(){output.value='';download.disabled=true;status.textContent='';}
 file.onchange=async()=>{reset();selected=file.files[0]||null;if(!selected){name='converted';if(source)source.value='';return;}name=selected.name.replace(/\.[^.]+$/,'');if(selected.size>10*1024*1024){selected=null;file.value='';status.textContent='Choose a file no larger than 10 MB.';return;}if(source){try{source.value=await selected.text();}catch(e){status.textContent=e.message;}}};
 if(source){source.oninput=reset;root.querySelector('[data-example]').onclick=()=>{file.value='';selected=null;name='converted';source.value=example;reset();};}
 convert.onclick=async()=>{reset();convert.disabled=true;file.disabled=true;if(source)source.disabled=true;const sample=root.querySelector('[data-example]');if(sample)sample.disabled=true;status.textContent='Converting locally…';try{
 if(from==='docx'){if(!selected)throw Error('Choose a DOCX file first.');const {default:mammoth}=await import('mammoth/mammoth.browser.js');const {default:TurndownService}=await import('turndown');const result=await mammoth.convertToHtml({arrayBuffer:await selected.arrayBuffer()});const td=new TurndownService({headingStyle:'atx',codeBlockStyle:'fenced'});td.remove(['script','style','iframe','img']);output.value=td.turndown(result.value);status.textContent=result.messages.length?'Converted with '+result.messages.length+' document warnings. Review output.':'Converted. Review output before downloading.';}
 else {if(!source.value.trim())throw Error('Enter source text first.');if(source.value.length>10*1024*1024)throw Error('Input exceeds the 10 MB limit.');output.value=conversions[slug](source.value);status.textContent='Converted. Review output before downloading.';}
 download.disabled=false;
 }catch(e){status.textContent=e.message||'Conversion failed.';}finally{convert.disabled=false;file.disabled=false;if(source)source.disabled=false;if(sample)sample.disabled=false;}};
 download.onclick=()=>{const url=URL.createObjectURL(new Blob([output.value],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name+'.'+to;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 }
})), ...knowledge];
