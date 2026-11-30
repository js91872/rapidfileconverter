import fs from 'node:fs';
const dir='lighthouse-reports';
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.json'));
if(files.length!==18)throw Error('Expected 18 Lighthouse reports, found '+files.length);
let failures=0;
for(const file of files){
 const r=JSON.parse(fs.readFileSync(dir+'/'+file,'utf8'));
 const limits={performance:file.startsWith('desktop')?.95:.90,accessibility:.95,'best-practices':.95,seo:.95};
 for(const [key,min] of Object.entries(limits)){
  const score=r.categories?.[key]?.score;
  console.log(file,key,score,'target',min);
  if(typeof score!=='number'||score<min)failures++;
 }
 for(const [key,max] of [['largest-contentful-paint',2500],['cumulative-layout-shift',.1]]){
  const value=r.audits?.[key]?.numericValue;
  console.log(file,key,value,'target',max);
  if(typeof value!=='number'||value>max)failures++;
 }
}
if(failures)throw Error(failures+' quality thresholds missed; inspect reports before release');
