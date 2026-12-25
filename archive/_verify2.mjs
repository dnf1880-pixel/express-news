const urls = [
 'https://hb.spb.gov.cn/hubsyzglj/c104905/c104908/202612/2e48188877844050b4a5c6e1dc2ec465.shtml',
 'https://hb.spb.gov.cn/hubsyzglj/c100057/c100071/202612/2d1b2502ab584fc480b406f52300c4de.shtml',
 'https://news.hubeidaily.net/pc/c_4942899.html',
 'https://news.hubeidaily.net/pc/c_3964994.html',
 'https://news.hubeidaily.net/pc/z_886348.html'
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
    const dates = (txt.match(/20[12]\d[-年./]\d{1,2}[-月./]\d{1,2}/g)||[]).slice(0,8);
    console.log('\n=== '+u+'\nTITLE:',title,'| PUB:',pub,'| LEN:',txt.length,'| DATES:',dates.join(','));
    console.log('CTX:', di>=0 ? txt.slice(di-60, di+700) : txt.slice(0,700));
  } catch(e) { console.log('\n=== '+u+' ERROR '+e.message); }
}
