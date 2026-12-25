import fs from 'fs';
const cur = JSON.parse(fs.readFileSync('data.json','utf8'));
const urls = [
 'https://hb.spb.gov.cn/hubsyzglj/c100057/c100061/202612/2a751cbef99f46d092378991cff93d75.shtml',
 'https://hb.spb.gov.cn/hubsyzglj/c100057/c100061/202612/546a7c974e454e6482113a3684e88682.shtml',
 'https://www.spb.gov.cn/gjyzj/c100015/c100016/202612/04c0bf0224fc4d7ca5832e9aa650e5e8.shtml',
 'https://www.spb.gov.cn/gjyzj/c100015/c100016/202612/6c2880adbb7140b4b36555b26a36ea98.shtml',
 'https://www.spb.gov.cn/gjyzj/c100015/c100017/202612/52d1f04149f44b43b6692dc41531f837.shtml'
];
for (const u of urls) {
  try {
    const r = await fetch(u, {headers:{'User-Agent':'Mozilla/5.0','Accept-Encoding':'identity'}});
    const buf = Buffer.from(await r.arrayBuffer());
    let html = buf.toString('utf8');
    if (/charset=gb/i.test(html.slice(0,2000))) html = buf.toString('gb18030');
    const title = (html.match(/<title>([^<]*)<\/title>/i)||[])[1]||'';
    const pub = (html.match(/PubDate"\s*content="([^"]*)"/i)||[])[1]||'';
    const txt = html.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
    const di = txt.indexOf('日期：');
    console.log('\n=== '+u);
    console.log('TITLE:',title,'| PUB:',pub,'| LEN:',txt.length);
    console.log('DATE-CTX:', di>=0 ? txt.slice(di-80, di+120) : 'NONE');
    console.log('BODY:', txt.slice(Math.max(0,di-120), Math.max(0,di-120)+1500));
  } catch(e) { console.log('\n=== '+u+' ERROR '+e.message); }
}
