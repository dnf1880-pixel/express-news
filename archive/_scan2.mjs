import fs from 'fs';
const st = JSON.parse(fs.readFileSync('archive/staging-2026-12-25.json','utf8'));
const old = JSON.parse(fs.readFileSync('archive/_data-before-curate.json','utf8'));
const norm = s => (s||'').replace(/[^一-龥a-zA-Z0-9]/g,'');
const urls = new Set(), titles = new Set();
for(const k of ['news','leads','safety']) for(const it of old[k]) { urls.add(it.url); titles.add(norm(it.name||it.title)); }
const CITY = /(宜昌|恩施|荆州|荆门|潜江|湖北|武汉|襄阳|黄冈|咸宁|鄂州|孝感|黄石|十堰|随州|天门|仙桃|神农架)/;
const KW = /(快递|寄递|物流|邮政|网点|电商|产业带|配送|分拣|揽收|派送|驿站|安检)/;
const all = [];
for(const k of ['news','leads','safety','lowValue']) {
  const arr = Array.isArray(st[k]) ? st[k] : (st[k]&&st[k].items)||[];
  for(const it of arr) all.push({...it,_ch:k});
}
console.log('staging keys:',Object.keys(st),'total:',all.length);
const cands = all.filter(it => {
  const t = it.title||it.name||'';
  const s = it.score||it.w||0;
  return s>=65 && (CITY.test(t) || CITY.test(it.region||'') || CITY.test(it.subRegion||'')) && KW.test(t+(it.summary||'')) && !urls.has(it.url) && !titles.has(norm(t));
});
console.log('candidates:',cands.length);
for(const c of cands) {
  console.log([c._ch,c.score||c.w,c.date,c.stage,c.region,c.subRegion,(c.domain||''),c.url,c.title].join(' | '));
}
