import fs from 'fs';
const d = JSON.parse(fs.readFileSync('data.json','utf8'));
const today = '2026-12-25';
let future=0, noUrl=0, badW=0, badOrder=0, dupUrl=0;
const seen=new Set();
const w=s=>Math.round(20*(0.28*s.G+0.26*s.B+0.20*s.P+0.14*s.C+0.12*s.T));
for(const k of ['news','leads','safety']) {
  let prev='9999-99-99';
  for(const it of d[k]) {
    const m=(it.date||'').match(/(\d{1,2})月(\d{1,2})日/);
    const iso=m ? (it.sort||'').slice(0,4)+'-'+m[1].padStart(2,'0')+'-'+m[2].padStart(2,'0') : '';
    if(iso && iso>today) {future++; console.log('FUTURE',k,it.title,iso);}
    if(!it.url && !it.warn) {noUrl++; console.log('NOURL',k,it.title);}
    if(seen.has(it.url)) dupUrl++; else seen.add(it.url);
    if(it.s) {const c=w(it.s); const lv=c>=75?'red':c>=55?'orange':'green'; if(it.w!==undefined&&it.w!==c || it.level!==lv) {badW++; console.log('W/LEVEL',k,it.title,c,it.w,it.level,lv);}}
    if(k==='news' && it.sort && it.sort>prev) {badOrder++; /* console.log('ORDER',it.title,it.sort,prev); */}
    if(it.sort) prev=it.sort;
  }
}
console.log({future,noUrl,badW,badOrder,dupUrl,counts:[d.news.length,d.leads.length,d.safety.length]});
