import fs from 'fs';
const old = JSON.parse(fs.readFileSync('archive/_data-before-curate.json','utf8'));
const cur = JSON.parse(fs.readFileSync('data.json','utf8'));
const urls = new Set();
for(const k of ['news','leads','safety']) for(const it of old[k]) urls.add(it.url);
for(const k of ['news','leads','safety']) {
  for(const it of cur[k]) {
    if(!urls.has(it.url)) console.log('NEW ['+k+']', JSON.stringify(it,null,2));
  }
}
