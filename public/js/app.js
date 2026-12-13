const $ = id => document.getElementById(id);
const esc = v => String(v ?? '—').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rupiah = v => Number(v ?? 0).toLocaleString('id-ID', {style:'currency',currency:'IDR',maximumFractionDigits:0});
const tanggal = v => v ? new Date(v).toLocaleDateString('id-ID',{timeZone:'Asia/Jakarta'}) : '—';
const label = v => String(v ?? '—').replaceAll('_',' ');
const tag = v => `<span class="tag ${['aktif','selesai','terverifikasi','hadir'].includes(v)?'good':''}">${esc(label(v))}</span>`;
const menus = ['Ringkasan','Pelanggan','Template','Pesanan','Pembayaran','Undangan','Tamu','Agregasi'];
let data = {}, menu = 'Ringkasan', editing = null;
const find = (list, key, val) => (list || []).find(x => String(x[key]) === String(val));
async function api(url, opts) {
  const res = await fetch(url, opts); const out = await res.json();
  if (!res.ok) throw new Error(out.message || `HTTP ${res.status}`);
  return out;
}
function pesan(text) { $('pesan').textContent = text; $('pesan').hidden = !text; }
function tabel(head, rows) {
  if (!rows.length) return '<p class="empty">Belum ada data.</p>';
  return `<div class="scroll"><table><thead><tr>${head.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function panel(title, html) { return `<div class="panel"><h2>${esc(title)}</h2>${html}</div>`; }
function imagePath(v) { const s=String(v||'').replace(/^\//,''); return s && !s.includes('..') && /^[\w./ -]+\.(png|jpe?g|webp|gif)$/i.test(s) ? '/' + s.split('/').map(encodeURIComponent).join('/') : ''; }
function previewLink(u) { return `<a href="/preview.html?slug=${encodeURIComponent(u.slug_url)}" target="_blank" rel="noopener">Lihat undangan ↗</a>`; }
function orders() { return tabel(['No. pesanan','Pelanggan','Template','Tanggal','Harga','Status'], (data.pesanan||[]).map(p=>[esc(p.id_pesanan),esc(find(data.pelanggan,'id_pelanggan',p.id_pelanggan)?.nama_lengkap),esc(find(data.template,'id_template',p.id_template)?.nama_template),esc(tanggal(p.tanggal_pesan)),esc(rupiah(p.harga_pesanan)),tag(p.status_pesanan)])); }
function invitations() { return tabel(['Undangan','Template','Status','Aksi'], (data.undangan||[]).map(u=>{const p=find(data.pesanan,'id_pesanan',u.id_pesanan);return [esc(u.slug_url),esc(find(data.template,'id_template',p?.id_template)?.nama_template),tag(u.status_publikasi),previewLink(u)];})); }
function templates() {
  const rows=data.template||[]; const seen=new Set(); const dup=rows.some(t=>{const id=t.id_template;const yes=seen.has(id);seen.add(id);return yes;});
  return `${dup?'<p class="muted">Ada ID template ganda di database. Semua dokumen ditampilkan; periksa di MongoDB.</p>':''}<div class="grid">${rows.map(t=>{
    const theme=/royal/i.test(t.nama_template)?'royal':/modern/i.test(t.nama_template)?'modern':'';
    const path=imagePath(t.preview_url); const fallback=`<div class="sheet"><small>WEDDING INVITATION</small><strong>A &amp; B</strong><span>Ilustrasi desain</span></div>`;
    return `<article class="card"><div class="mini ${theme}">${path?`<img src="${esc(path)}" alt="Preview template" data-preview-image hidden>${fallback}`:fallback}</div><div class="card-text"><div class="row"><h3>${esc(t.nama_template)}</h3>${tag(t.status_aktif?'aktif':'nonaktif')}</div><p class="muted">${esc(find(data.paket,'id_paket',t.id_paket)?.nama_paket)} · ${esc(t.kategori)}</p><strong>${esc(rupiah(t.harga))}</strong><p class="muted">ID template ${esc(t.id_template)}</p></div></article>`;
  }).join('')}</div>`;
}
function render() {
  $('judul').textContent=menu;
  $('nav').innerHTML=menus.map(m=>`<button class="${m===menu?'active':''}" data-menu="${m}">${m}</button>`).join('');
  let html='';
  if(menu==='Ringkasan') {
    const total=(data.pembayaran||[]).filter(p=>p.status_verifikasi==='terverifikasi').reduce((a,p)=>a+Number(p.nominal||0),0);
    html=`<div class="stats">${[['Pelanggan',data.pelanggan?.length||0],['Pesanan',data.pesanan?.length||0],['Undangan',data.undangan?.length||0],['Pembayaran terverifikasi',rupiah(total)]].map(([n,v])=>`<div class="stat"><span>${n}</span><strong>${esc(v)}</strong></div>`).join('')}</div>`+panel('Undangan tersedia',invitations())+panel('Daftar pesanan',orders())+panel('Katalog template',templates());
  } else if(menu==='Template') html=panel('Katalog template undangan',templates());
  else if(menu==='Pesanan') html=panel('Daftar pesanan',orders());
  else if(menu==='Undangan') html=panel('Undangan digital',invitations());
  else if(menu==='Pembayaran') html=panel('Riwayat pembayaran',tabel(['ID','Pesanan','Metode','Nominal','Status'],(data.pembayaran||[]).map(p=>[esc(p.id_pembayaran),esc(p.id_pesanan),esc(p.metode_pembayaran),esc(rupiah(p.nominal)),tag(p.status_verifikasi)])));
  else if(menu==='Tamu') html=panel('Daftar tamu',tabel(['Nama','Undangan','RSVP','Jumlah hadir'],(data.tamu||[]).map(t=>[esc(t.nama_tamu),esc(find(data.undangan,'id_undangan',t.id_undangan)?.slug_url),tag(t.status_rsvp),esc(t.jumlah_hadir)])));
  else if(menu==='Pelanggan') {html=panel('Data pelanggan',`<form id="form"><input name="id_pelanggan" type="number" min="1" required placeholder="ID pelanggan" aria-label="ID pelanggan"><input name="nama_lengkap" required placeholder="Nama lengkap" aria-label="Nama lengkap"><input name="email" type="email" required placeholder="Email" aria-label="Email"><input name="no_telepon" required placeholder="No. telepon" aria-label="No. telepon"><button>Simpan</button></form><div class="row"><input id="cari" placeholder="Cari pelanggan" aria-label="Cari pelanggan"><button class="secondary" id="batal">Batal edit</button></div><div id="pelangganTable"></div>`);}
  else html=panel('Agregasi data',`<div class="agg-tabs">${[['templateTerlaris','Template terlaris'],['tamuPerUndangan','Tamu per undangan'],['statusRsvp','Status RSVP'],['totalPerRekening','Total per rekening']].map(([k,n])=>`<button class="secondary" data-agg="${k}">${n}</button>`).join('')}</div><div id="agghasil">Pilih jenis agregasi.</div>`);
  $('isi').innerHTML=html;
  document.querySelectorAll('[data-preview-image]').forEach(img=>{const show=()=>{if(img.naturalWidth){img.hidden=false;img.nextElementSibling.hidden=true;}};img.addEventListener('load',show);if(img.complete)show();});
  if(menu==='Pelanggan') setupPelanggan();
}
async function load() {try{data=await api('/api/undangan/data');$('koneksi').textContent='MongoDB terhubung';render();}catch(e){$('koneksi').textContent='Koneksi bermasalah';pesan(e.message);}}
async function setupPelanggan(){
  try{const r=await api('/pelanggan'); if(menu!=='Pelanggan')return; const list=Array.isArray(r)?r:r.pelanggan;
    function draw(){const q=$('cari').value.toLowerCase();$('pelangganTable').innerHTML=tabel(['ID','Nama','Email','Telepon','Aksi'],list.filter(p=>[p.nama_lengkap,p.email,p.id_pelanggan].some(v=>String(v).toLowerCase().includes(q))).map(p=>[esc(p.id_pelanggan),esc(p.nama_lengkap),esc(p.email),esc(p.no_telepon),`<button class="secondary" data-edit="${esc(p.id_pelanggan)}">Edit</button><button class="danger" data-delete="${esc(p.id_pelanggan)}">Hapus</button>`]));}
    $('cari').oninput=draw;draw();$('batal').onclick=()=>{editing=null;$('form').reset();$('form').id_pelanggan.readOnly=false;};
    $('pelangganTable').onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.edit){const p=find(list,'id_pelanggan',b.dataset.edit);editing=p.id_pelanggan;for(const k of ['id_pelanggan','nama_lengkap','email','no_telepon'])$('form').elements[k].value=p[k];$('form').elements.id_pelanggan.readOnly=true;}else if(b.dataset.delete && confirm('Hapus pelanggan ini?')){try{await api('/pelanggan/'+encodeURIComponent(b.dataset.delete),{method:'DELETE'});pesan('Pelanggan dihapus.');await load();}catch(err){pesan(err.message);}}};
    $('form').onsubmit=async e=>{e.preventDefault();const obj=Object.fromEntries(new FormData(e.target));obj.id_pelanggan=Number(obj.id_pelanggan);try{await api('/pelanggan'+(editing===null?'':'/'+editing),{method:editing===null?'POST':'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(obj)});editing=null;pesan('Data pelanggan disimpan.');await load();}catch(err){pesan(err.message);}};
  }catch(e){pesan(e.message);}
}
async function agg(k){try{const r=await api('/api/aggregations/'+k);if(menu!=='Agregasi')return;const cfg={templateTerlaris:[['Template','Jumlah pesanan','Dokumen template'],['nama_template','jumlah_pesanan','jumlah_dokumen_template']],tamuPerUndangan:[['Undangan','Jumlah tamu'],['slug_url','jumlah_tamu']],statusRsvp:[['Status','Jumlah'],['_id','jumlah']],totalPerRekening:[['Bank','Total masuk'],['nama_bank','total_masuk']]}[k];$('agghasil').innerHTML=(k==='templateTerlaris'&&r.some(v=>v.jumlah_dokumen_template!==1)?'<p class="muted">Periksa ID template ganda/hilang. Jumlah pesanan dihitung sekali per ID; kolom terakhir menunjukkan jumlah dokumen yang cocok.</p>':'')+tabel(cfg[0],r.map(v=>cfg[1].map(key=>esc(key==='total_masuk'?rupiah(v[key]):key==='_id'?label(v[key]):v[key]))));}catch(e){pesan(e.message);}}
$('nav').onclick=e=>{const b=e.target.closest('[data-menu]');if(b){menu=b.dataset.menu;editing=null;pesan('');render();}};
$('isi').addEventListener('click',e=>{const b=e.target.closest('[data-agg]');if(b)agg(b.dataset.agg);});$('refresh').onclick=()=>{pesan('');load();};load();
