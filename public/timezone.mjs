import { zones, aliases } from './timezone-data.mjs';

const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu, '')
  .toLowerCase().replace(/[^\p{L}\p{N}+-]+/gu, ' ').trim();
const extras = {
  UTC:['UTC','GMT','Universal time','Coordinated Universal Time'],
  'Asia/Kolkata':['India Standard Time','Indian Standard Time','IST'],
  'Europe/Dublin':['Irish Standard Time','IST'],
  'Asia/Jerusalem':['Israel Standard Time','IST'],
  'America/New_York':['US Eastern Time','ET','EST','EDT'],
  'America/Chicago':['US Central Time','CT','CST','CDT'],
  'America/Denver':['US Mountain Time','MT','MST','MDT'],
  'America/Los_Angeles':['US Pacific Time','PT','PST','PDT'],
  'America/Toronto':['Canada Eastern Time'], 'America/Vancouver':['Canada Pacific Time'],
  'Europe/London':['UK','United Kingdom','British Summer Time','BST'],
  'Europe/Paris':['Central European Time','CET','CEST'],
  'Asia/Shanghai':['China Standard Time','CST'],
  'Australia/Sydney':['Australian Eastern Time','AEST','AEDT'],
  'Asia/Dubai':['United Arab Emirates','UAE','Gulf Standard Time'],
};
const byId = new Map();
const byAlias = new Map(Object.entries(aliases).map(([alias,id])=>[alias.toLowerCase(),id]));
const sorted = zones.map(([id,country,cities]) => {
  const city=id.split('/').at(-1).replaceAll('_',' ');
  const label=id==='UTC'?'UTC — Coordinated Universal Time':country ? city+' — '+country+' ('+id+')' : id;
  const row={id,country,label,keys:[]};
  for (const term of new Set([id, city, country, ...cities, ...(extras[id]||[])])) {
    if(term) row.keys.push([normalize(term),term]);
  }
  byId.set(id,row);
  return row;
}).sort((a,b) => a.id==='UTC'?-1 : b.id==='UTC'?1 : a.label.localeCompare(b.label,'en'));
for (const [alias,id] of Object.entries(aliases)) byId.get(id)?.keys.push([normalize(alias),alias]);

export function knownZone(value) {
  if(byId.has(value)) return value;
  return byAlias.get(String(value).toLowerCase()) || 'UTC';
}

export function findZones(value) {
  const q=normalize(value);
  if(!q)return sorted.map(row=>({id:row.id,label:row.label,rank:0}));
  const found=[];
  for(const row of sorted){
    let best=Infinity, term='';
    for(const [key,source] of row.keys){
      const keyWithCountry=key+' '+normalize(row.country);
      let rank=Infinity;
      if(key===q) rank=0;
      else if(key.startsWith(q)) rank=1;
      else if(key.includes(q)) rank=2;
      else if(keyWithCountry.startsWith(q)) rank=3;
      if(rank<best){best=rank;term=source;if(rank===0)break;}
    }
    if(best!==Infinity){
      const prefix=normalize(row.label).includes(normalize(term))?'':term+' · ';
      found.push({id:row.id,label:prefix+row.label,rank:best});
    }
  }
  return found.sort((a,b)=>a.rank-b.rank || a.label.localeCompare(b.label,'en'));
}

export function mountZonePicker(host,initialZone){
  const search=host.querySelector('[type=search]'), select=host.querySelector('select');
  const hint=host.querySelector('[data-zone-hint]'); let chosen=knownZone(initialZone);
  function show(){
    const hits=findZones(search.value.trim());
    const options=document.createDocumentFragment();
    if(search.value.trim() && hits.length!==1)options.append(new Option(hits.length?'Choose a matching time zone':'No time zones found',''));
    hits.forEach(hit=>options.append(new Option(hit.label,hit.id)));
    select.replaceChildren(options);
    if(!search.value.trim()) select.value=chosen;
    else if(hits.length===1) select.value=hits[0].id;
    else select.value='';
    if(!search.value.trim()) hint.textContent='Browse all time zones or search by city, country or zone name.';
    else if(!hits.length) hint.textContent='No match. Try the nearest major city or clear your search to browse all time zones.';
    else if(hits.length===1) hint.textContent='Selected '+hits[0].id+'.';
    else hint.textContent=hits.length+' matching time zones. Choose one from the list.';
  }
  search.addEventListener('input',show);
  search.addEventListener('keydown',event=>{
    if(event.key==='ArrowDown'||event.key==='Enter'){event.preventDefault();select.focus();}
    if(event.key==='Escape'){event.preventDefault();search.value='';show();}
  });
  select.addEventListener('change',()=>{
    if(select.value){chosen=select.value;hint.textContent='Selected '+chosen+'.';}
  });
  search.disabled=false;
  show();
}
