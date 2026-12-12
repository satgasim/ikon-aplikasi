const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
// Sumber simbol: npm pack @material-symbols/svg-600 lalu ekstrak; sesuaikan SRC/OUT
const SRC=process.env.SRC||'./material-symbols/rounded/', OUT=process.env.OUT||'./';
const L=[['01','contact-center','Contact Center','headset_mic'],['02','publikasi','Publikasi','campaign'],['03','chat','Chat / pesan','chat'],['04','surat','Surat / email','mail'],
['05','telepon','Telepon','call'],['06','dokumen','Dokumen','description'],['07','arsip','Arsip / map','folder_open'],['08','checklist','Checklist','assignment_turned_in'],
['09','tabel','Tabel / data','table_chart'],['10','grafik-batang','Grafik batang','bar_chart'],['11','grafik-pai','Grafik pai','pie_chart'],['12','paspor','Paspor','passport'],
['13','stempel','Stempel / persetujuan','approval'],['14','globe','Globe / internasional','public'],['15','pesawat','Pesawat / perlintasan','flight'],['16','kartu-identitas','Kartu identitas','id_card'],
['17','kalender','Kalender','calendar_month'],['18','absensi','Jam / absensi','schedule'],['19','tim','Tim / SDM','groups'],['20','apel','Bendera / apel','flag'],
['21','penghargaan','Penghargaan','trophy'],['22','kantor','Gedung kantor','account_balance'],['23','pengaturan','Pengaturan','settings'],['24','pengawasan','Pengawasan / keamanan','verified_user']];
const DEFS=`<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9A2B2B"/><stop offset=".55" stop-color="#7A1F1F"/><stop offset="1" stop-color="#4A1212"/></linearGradient>
<radialGradient id="hl" cx=".18" cy=".05" r=".75"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".14"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
<linearGradient id="au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3D6"/><stop offset=".55" stop-color="#EBC070"/><stop offset="1" stop-color="#D9AE5E"/></linearGradient>
<linearGradient id="ln" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#BD934C"/><stop offset=".5" stop-color="#EBC070"/><stop offset="1" stop-color="#BD934C"/></linearGradient>
<clipPath id="kotak"><rect width="512" height="512" rx="112"/></clipPath>
</defs>`;
const BASE=`<g clip-path="url(#kotak)"><rect width="512" height="512" fill="url(#bg)"/><rect width="512" height="512" fill="url(#hl)"/><rect y="474" width="512" height="38" fill="url(#ln)"/></g>`;
function sym(n){const s=fs.readFileSync(SRC+n+'-fill.svg','utf8');return [...s.matchAll(/<path d="([^"]+)"/g)].map(m=>m[1]).join(' ');}
function icon(n,judul){return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><title>${judul}</title>${DEFS}${BASE}<g transform="translate(101 393) scale(.3229)"><path fill="url(#au)" d="${sym(n)}"/></g></svg>`;}
const TEMPLAT=`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<!-- Templat ikon aplikasi: latar marun + garis emas. Tempel simbol (viewBox 0 -960 960 960, Material Symbols Rounded fill)
     ke dalam <path d="..."> di bawah. Untuk simbol bertitik pusat lain, sesuaikan translate/scale agar simbol ±310 px dan berada di area atas garis emas. -->
${DEFS}${BASE}<g transform="translate(101 393) scale(.3229)"><path fill="url(#au)" d=""/></g></svg>`;
(async()=>{
  for(const d of ['svg','png/32','png/64','png/192','png/512'])fs.mkdirSync(OUT+d,{recursive:true});
  fs.writeFileSync(OUT+'templat-ikon.svg',TEMPLAT);
  const b=await chromium.launch();const pg=await b.newPage();
  for(const [no,slug,judul,n] of L){
    const svg=icon(n,judul);const f=`${no}-${slug}`;fs.writeFileSync(OUT+`svg/${f}.svg`,svg);
    for(const z of [32,64,192,512]){await pg.setViewportSize({width:z,height:z});
      await pg.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('width="512" height="512"',`width="${z}" height="${z}"`)}</body></html>`);
      await pg.screenshot({path:OUT+`png/${z}/${f}.png`,omitBackground:true,clip:{x:0,y:0,width:z,height:z}});}
  }
  // katalog
  const cells=L.map(([no,slug,judul,n])=>`<div class="c"><img src="data:image/svg+xml;base64,${Buffer.from(icon(n,judul)).toString('base64')}"><div class="s"><img src="data:image/svg+xml;base64,${Buffer.from(icon(n,judul)).toString('base64')}" width="32" height="32"><img src="data:image/svg+xml;base64,${Buffer.from(icon(n,judul)).toString('base64')}" width="16" height="16"></div><b>${judul}</b><span>${no}-${slug}</span></div>`).join('');
  const html=`<html><head><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet"><style>
  body{margin:0;font-family:'Open Sans',sans-serif;background:linear-gradient(160deg,#FFFFFF,#EEF3F9 60%,#FBF4E3);color:#4A607A;width:1280px}
  .h{padding:26px 40px 28px;background:linear-gradient(100deg,#FFFDF7 0%,#F8EBCF 55%,#EBC070 100%);position:relative}
  .h:after{content:"";position:absolute;left:0;right:0;bottom:0;height:5px;background:linear-gradient(90deg,#033566,#0B4A86 45%,#BD934C 80%,#EBC070)}
  h1{margin:0;font-family:Poppins;color:#033566;font-size:28px}.h p{margin:4px 0 0;color:#7A1F1F;font-family:Poppins;font-weight:600;font-size:14px}
  .g{display:grid;grid-template-columns:repeat(6,1fr);gap:16px;padding:28px 40px 36px}
  .c{background:linear-gradient(160deg,rgba(3,53,102,.06),rgba(254,254,254,.95) 45%,rgba(248,235,207,.5));border:1px solid rgba(3,53,102,.14);border-radius:16px;padding:16px 10px 12px;text-align:center}
  .c>img{width:112px;height:112px}.s{display:flex;gap:10px;justify-content:center;align-items:center;margin:8px 0 6px}
  b{display:block;font-family:Poppins;color:#033566;font-size:13.5px}span{font-size:12px}</style></head><body>
  <div class="h"><h1>Stok Ikon Aplikasi</h1><p>Simbol emas di atas marun · 24 ikon · ukuran 112, 32, dan 16 px</p></div><div class="g">${cells}</div></body></html>`;
  await pg.setViewportSize({width:1280,height:800});await pg.setContent(html);await pg.waitForTimeout(1500);
  await pg.screenshot({path:OUT+'katalog-ikon.png',fullPage:true});
  fs.writeFileSync(OUT+'katalog-ikon.html',html);
  await b.close();console.log('done');
})();
