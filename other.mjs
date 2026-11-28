/* Browser-only text converters and file workspaces for the specialist workers. */
function clock(value) {
  const match = /^(?:(\d{2,}):)?(\d{2}):(\d{2})\.(\d{3})$/.exec(value);
  if (!match || +match[2] > 59 || +match[3] > 59) throw Error('Check the timestamp: ' + value);
  return (match[1] || '00') + ':' + match[2] + ':' + match[3] + ',' + match[4];
}

export function vttToSrt(raw) {
  const lines = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  if (!/^WEBVTT(?:[ \t][^\n]*)?(?:\n|$)/.test(lines)) throw Error('This file is missing its WEBVTT header.');
  const blocks = lines.trim().split(/\n[ \t]*\n+/).slice(1);
  const cues = [];
  for (const block of blocks) {
    const rows = block.split('\n');
    if (/^(NOTE(?:\s|$)|STYLE$|REGION$)/.test(rows[0])) continue;
    if (!rows[0].includes('-->')) rows.shift();
    const match = /^(\S+)\s+-->\s+(\S+)(?:\s+.*)?$/.exec(rows.shift() || '');
    if (!match) throw Error('A cue is missing its start or end time.');
    const start = clock(match[1]), end = clock(match[2]);
    const seconds = stamp => stamp.split(/[:,]/).reduce((s, n, i) => i === 3 ? s * 1000 + +n : s * 60 + +n, 0);
    if (seconds(end) <= seconds(start)) throw Error('A cue ends before or at its start time.');
    const body = rows.join('\n').replace(/<\d{2}(?::\d{2})?:\d{2}\.\d{3}>/g, '').replace(/<\/?(?:c|v|lang|ruby|rt)(?:[.\s][^>]*)?>/gi, '');
    cues.push([String(cues.length + 1), start + ' --> ' + end, body].join('\r\n'));
  }
  if (!cues.length) throw Error('No subtitle cues were found.');
  return cues.join('\r\n\r\n') + '\r\n';
}

const decodeEntities = text => text.replace(/&(amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);/gi, (raw, e) => {
  const named = {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"};
  if (e in named) return named[e];
  const code = e.startsWith('#x') ? parseInt(e.slice(2), 16) : +e.slice(1);
  return code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : raw;
});
function cell(value, numeric = false) {
  const safe = /^\s*[=@+\-\t\r]/.test(value) && !(numeric && /^[-+]?\d+(?:\.\d+)?$/.test(value)) ? "'" + value : value;
  return '"' + safe.replaceAll('"','""') + '"';
}
export function ofxToCsv(raw) {
  if (!/<OFX[>\s]/i.test(raw)) throw Error('This file has no OFX statement header.');
  const field = (input, name) => decodeEntities((new RegExp('<' + name + '(?:\\s[^>]*)?>([^<]*)','i').exec(input)?.[1] || '').trim());
  const rows = [['Account','Currency','Posted date','Amount','Type','Payee','Memo','Transaction ID','Check number']];
  const statements = [...raw.matchAll(/<(STMTRS|CCSTMTRS)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)];
  if (!statements.length) throw Error('No supported bank or credit-card statement was found. Investment and loan statements require a different export.');
  for (const [, , statement] of statements) {
    const account = field(statement, 'ACCTID'), currency = field(statement,'CURDEF');
    for (const [, transaction] of statement.matchAll(/<STMTTRN>([\s\S]*?)<\/STMTTRN>/gi)) {
      const date = field(transaction,'DTPOSTED').replace(/^(\d{4})(\d{2})(\d{2}).*$/, '$1-$2-$3');
      rows.push([account,currency,date,field(transaction,'TRNAMT'),field(transaction,'TRNTYPE'),field(transaction,'NAME'),field(transaction,'MEMO'),field(transaction,'FITID'),field(transaction,'CHECKNUM')]);
    }
  }
  if (rows.length === 1) throw Error('No posted transactions were found in this statement.');
  return '\uFEFF' + rows.map((row,i) => row.map((v,j) => cell(v, i>0 && j===3)).join(',')).join('\r\n') + '\r\n';
}

const catalog = [
  ['ics-to-csv','ICS to CSV','Export calendar events to a spreadsheet, with a choice of series or individual occurrences.','.ics','csv','text/csv',
   '<h2>Choose the right row for a recurring meeting</h2><p>Choose “Series” for a compact list of calendar entries. “Occurrences” expands a repeating event inside your date range, including moved instances and exclusions. An all-day event stays a date. Its end date is exclusive: a one-day event on April 5 ends on April 6.</p><p>Times with an embedded zone are converted to your chosen zone. Floating times use that zone as their local time. Review the first rows before importing the CSV into your schedule.</p>'],
  ['vtt-to-srt','VTT to SRT','Turn a WebVTT subtitle track into numbered SRT cues, keeping line breaks and timing.','.vtt','srt','application/x-subrip',
   '<h2>What happens to caption timing?</h2><p>SRT uses a comma before milliseconds. A cue at 01:23.450 becomes 00:01:23,450 without shifting the audio. Cue identifiers are replaced with consecutive numbers. WebVTT regions, voice labels, positioning, styles and comments are omitted. Check speaker changes when a track originally distinguished speakers by color.</p>'],
  ...['ofx','qfx'].map(ext=>[ext+'-to-csv',ext.toUpperCase()+' to CSV','Read posted bank or card transactions into a spreadsheet without uploading your statement.','.ofx,.qfx','csv','text/csv',
   '<h2>Reconciling a statement</h2><p>The signed amount comes from the statement. A credit card payment and a purchase can have different signs, depending on the account. Reconcile each account and currency separately. Use the transaction ID to check overlapping exports before summing them.</p><p>Only posted bank and card transactions are included. Securities trades, balances and pending transactions are outside this export. Formula-like text is escaped for spreadsheet use.</p>']),
  ['fit-to-gpx','FIT to GPX','Extract recorded GPS points, times and elevations from an activity file.','.fit','gpx','application/gpx+xml',
   '<h2>Taking a recorded activity into a mapping app</h2><p>Points with both latitude and longitude become a GPX track. Elevation and time are included when recorded. A treadmill ride or indoor run may have sensor data but no GPS points. Heart rate, power, laps and workouts are outside this export. Retain the FIT original for training analysis.</p>'],
  ['msg-to-eml','MSG to EML','Create an email you can open in another mail client from an Outlook message.','.msg','eml','message/rfc822',
   '<h2>Moving a message between mail clients</h2><p>The output is a MIME message with its body, address fields and supported attachments. Check the attachment names and recipients in your mail reader before archiving. Outlook tasks and calendar entries are separate item types. Signed or encrypted messages should be kept in their original container for verification.</p>'],
  ['eml-to-pdf','EML to PDF','Save the readable message text, sender, subject and attachment names as a printable PDF.','.eml','pdf','application/pdf',
   '<h2>Making a printable email record</h2><p>The PDF includes the message headers and a readable body. Plain text takes priority. An HTML-only email is reduced to its text, so remote images, tracking pixels and layout tables are never fetched. Attachments are listed by name. Keep the EML to retain the original files, headers and message signatures.</p>'],
  ['pes-to-svg','PES to SVG','Turn the stitches in a Brother PES embroidery design into a viewable vector drawing.','.pes','svg','image/svg+xml',
   '<h2>Stitch paths and finished artwork</h2><p>The SVG follows the needle paths and thread changes stored in the PES. It is useful for reviewing the direction and density of a design. It does not reconstruct original lettering, filled shapes or digitizer objects. Keep the PES for the embroidery machine.</p>']
];
const localTools = new Set(['vtt-to-srt','qfx-to-csv','ofx-to-csv']);

function workspace(root, tool) {
  const {slug, accept, ext, mime} = tool;
  const local = localTools.has(slug), calendar = slug === 'ics-to-csv', subtitles = slug === 'vtt-to-srt';
  root.innerHTML = '<form class="file-workspace"><label class="dropzone">Choose a file or drop it here<input type="file" required></label><p class="file-note"></p></form>';
  const form = root.querySelector('form'), input=form.querySelector('input');
  input.accept = accept;
  form.querySelector('.file-note').textContent = local ? 'Stays in this browser · 8 MB maximum' : 'Uploads only when you select Convert · 8 MB maximum · processed for this request';
  if (calendar) form.insertAdjacentHTML('beforeend','<label>Export rows<select name="mode"><option value="series">Series</option><option value="occurrences">Occurrences in a date range</option></select></label><fieldset hidden><legend>Occurrence dates (inclusive)</legend><label>From<input type="date" name="start"></label><label>Through<input type="date" name="end"></label></fieldset><label>Time zone<input type="text" name="zone" value="UTC" placeholder="Asia/Kolkata"></label>');
  if (calendar) {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if(zone) form.elements.zone.value=zone;
    const range = form.querySelector('fieldset');
    range.disabled = true;
    const dateValue = d => [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
    const today = new Date(), end = new Date(today); end.setDate(end.getDate()+30);
    form.elements.start.value=dateValue(today); form.elements.end.value=dateValue(end);
    form.elements.mode.onchange=()=>{ range.hidden = range.disabled = form.elements.mode.value !== 'occurrences'; };
  }
  if(subtitles) form.insertAdjacentHTML('beforeend','<details><summary>Or paste WebVTT captions</summary><label>Subtitle text<textarea name="captions" rows="5" placeholder="WEBVTT"></textarea></label></details>');
  form.insertAdjacentHTML('beforeend','<button type="submit">Convert</button><p role="status" aria-live="polite"></p><div class="conversion-result"></div>');
  if(subtitles) input.required=false;
  const status=form.querySelector('[role=status]'), button=form.querySelector('button'), result=form.querySelector('.conversion-result');
  let url, dropped, generation=0;
  function reset(){ generation++; if(url) URL.revokeObjectURL(url); url=null; result.replaceChildren(); status.textContent=''; button.disabled=false; }
  form.addEventListener('input',e=>{ if(e.target===input)dropped=null; reset(); });
  const drop=form.querySelector('.dropzone');
  drop.ondragover=e=>e.preventDefault();
  drop.ondrop=e=>{e.preventDefault();reset();dropped=e.dataTransfer.files[0]; if(dropped){input.required=false;status.textContent=dropped.name;}};
  form.onsubmit=async e=>{
    e.preventDefault(); const ticket=++generation; const file=dropped || input.files[0];const pasted=subtitles ? form.elements.captions.value.trim() : '';
    result.replaceChildren(); if(url) URL.revokeObjectURL(url);url=null;
    if(!pasted && !file){status.textContent='Choose a file first.';return;}
    if((pasted ? new Blob([pasted]).size : file.size)>8388608){status.textContent='Choose a file smaller than 8 MB.';return;}
    button.disabled=true;
    try {
      let blob,preview='';
      if(local){
        status.textContent='Reading the file…';
        let text = pasted || await file.text();
        if (!subtitles && !pasted && /[\uFFFD]/.test(text) && /(?:CHARSET:1252|ENCODING:USASCII)/i.test(text)) text = new TextDecoder('windows-1252').decode(await file.arrayBuffer());
        const converted=subtitles?vttToSrt(text):ofxToCsv(text);
        blob=new Blob([converted],{type:mime});preview=converted.slice(0,2000);
      } else {
        status.textContent='Sending file for conversion…';
        const data=new FormData(form);data.set('file',file);
        const response=await fetch('/api/files/'+slug,{method:'POST',body:data});
        if(!response.ok){const error=await response.json().catch(()=>null);throw Error(error?.error || 'The conversion service could not finish this file.');}
        if(!(response.headers.get('content-type')||'').toLowerCase().includes(mime)) throw Error('This site is not connected to the file conversion service.');
        blob=await response.blob();
        if(calendar)preview=await blob.slice(0,2000).text();
      }
      if(ticket!==generation)return;
      const link=document.createElement('a');url=URL.createObjectURL(blob);link.href=url;link.download=(file?.name.replace(/\.[^.]*$/,'') || 'captions')+'.'+ext;link.textContent='Download '+ext.toUpperCase();link.className='download';
      result.append(link);
      if(preview){const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('pre');s.textContent='Preview output'; p.style.whiteSpace='pre-wrap';p.style.overflowWrap='anywhere';p.textContent=preview;d.append(s,p);result.append(d);}
      status.textContent='Ready to download.';
    }catch(err){if(ticket===generation)status.textContent=err.message || 'Unable to convert this file.';}finally{if(ticket===generation)button.disabled=false;}
  };
}
export default catalog.map(([slug,title,description,accept,ext,mime,guide])=>({slug,title,description,guide,accept,ext,mime,mount(root){workspace(root,{slug,accept,ext,mime});}}));
