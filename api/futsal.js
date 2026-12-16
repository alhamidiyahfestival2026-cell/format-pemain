// API publik: hanya membaca database. Kartu dihitung per pertandingan.
const { sb, configured } = require('../lib/supabase');
const LAGA = /^(?:(\d{1,2} [A-Za-z]{3}) )?(SGH|WTC) (\d{2}\.\d{2}) - (.+?) vs (.+)$/;
const norm = s => String(s || '').trim().toLowerCase();
const angka = v => Number(v) || 0;
async function semuaBaris(path) {
  const hasil = [];
  let id = null;
  for (;;) {
    const bagian = await sb(path + '&order=id.asc&limit=1000' + (id == null ? '' : '&id=gt.' + id));
    if (!Array.isArray(bagian)) throw Error('Respons database tidak valid');
    if (!bagian.length) return hasil;
    hasil.push(...bagian);
    const berikut = bagian[bagian.length - 1].id;
    if (berikut == null || berikut === id) throw Error('Pagination tidak valid');
    id = berikut;
  }
}
function susunHasil(log, pemain = []) {
  const peta = new Map();
  const tim = [...new Set([...pemain.map(p=>p.tim), ...log.map(l=>l.tim)].filter(Boolean))];
  const kosong = () => ({gol:0,bundir:0,kuning:0,merah:0,pemain:new Map()});
  for (const l of log) {
    const mentah = String(l.laga || '').trim();
    const jenis = mentah.startsWith('WO|') ? 'wo' : mentah.startsWith('PEN|') ? 'pen' : 'normal';
    const kode = mentah.match(/^PEN\|(\d{1,2}):(\d{1,2})\|/);
    const nama = mentah.replace(/^(?:WO\||PEN\|(?:\d{1,2}:\d{1,2}\|)?)/,'').trim();
    const p = LAGA.exec(nama);
    if (!p) continue;
    const hari = p[1] || '12 Des', lapangan = p[2], jam = p[3];
    const a = p[4].trim();
    let b = p[5].trim();
    // Format admin lama memotong nama laga pada 80 karakter. Pulihkan nama tim hanya bila unik.
    if (!tim.some(t=>norm(t)===norm(b))) {
      const cocok = tim.filter(t=>norm(t).startsWith(norm(b)));
      if (cocok.length===1) b=cocok[0];
    }
    const k = JSON.stringify([hari,lapangan,jam,norm(a),norm(b)]);
    let e = peta.get(k);
    if (!e) { e={laga:nama,hari,lapangan,jam,a,b,wo:new Map(),pen:new Map(),t:new Map()}; peta.set(k,e); }
    const sisi = norm(l.tim)===norm(e.a) ? 'a' : norm(l.tim)===norm(e.b) ? 'b' : null;
    if (!sisi) continue;
    if (jenis==='pen') {
      const key=JSON.stringify([sisi,kode?[+kode[1],+kode[2]]:null]);
      e.pen.set(key,(e.pen.get(key)||0)+angka(l.bundir));
      continue;
    }
    if (jenis!=='normal') { const map=e[jenis]; map.set(sisi,(map.get(sisi)||0)+angka(l.bundir)); continue; }
    const t=e.t.get(sisi)||kosong(); e.t.set(sisi,t);
    for (const k of ['gol','bundir','kuning','merah']) t[k]+=angka(l[k]);
    if (l.nomor!=null && l.nama) {
      const k=l.nomor+'|'+norm(l.nama);
      const x=t.pemain.get(k)||{nama:l.nama,nomor:l.nomor,gol:0};
      x.gol+=angka(l.gol); t.pemain.set(k,x);
    }
  }
  const daftar=t=>[...t.pemain.values()].filter(x=>x.gol>0).sort((x,y)=>y.gol-x.gol||x.nama.localeCompare(y.nama)).map(x=>[x.nama,x.gol,x.nomor]);
  const hasil=[];
  for (const e of peta.values()) {
    const wo=[...e.wo].filter(([,n])=>n>0).map(([s])=>s);
    const pen=[...e.pen].filter(([,n])=>n>0).map(([s])=>s);
    // Jangan menebak hasil jika dua tim sekaligus ditandai WO.
    if (wo.length>1 || (!wo.length&&!e.t.size)) continue;
    const [side,shootout]=pen.length===1?JSON.parse(pen[0]):[null,null];
    const A=e.t.get('a')||kosong(), B=e.t.get('b')||kosong();
    const w=wo[0];
    hasil.push({laga:e.laga,hari:e.hari,jam:e.jam,lapangan:e.lapangan,a:e.a,b:e.b,
      sa:w?(w==='a'?0:3):Math.max(0,A.gol)+Math.max(0,B.bundir),
      sb:w?(w==='b'?0:3):Math.max(0,B.gol)+Math.max(0,A.bundir),
      wo:w?e[w]:null,pen:side?e[side]:null,penSkor:shootout,
      ga:w?[]:daftar(A),gb:w?[]:daftar(B),oga:w?0:Math.max(0,B.bundir),ogb:w?0:Math.max(0,A.bundir),
      kuningA:Math.max(0,A.kuning),kuningB:Math.max(0,B.kuning),merahA:Math.max(0,A.merah),merahB:Math.max(0,B.merah)});
  }
  for(const h of hasil) {
    if(h.wo || h.sa!==h.sb || (h.penSkor && (h.penSkor[0]===h.penSkor[1] || h.pen!==(h.penSkor[0]>h.penSkor[1]?h.a:h.b)))) {
      h.pen=null; h.penSkor=null;
    }
  }
  return hasil;
}
module.exports = async (req,res) => {
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET, OPTIONS');
  if(req.method==='OPTIONS') return res.status(204).end();
  if(req.method!=='GET') return res.status(405).json({ok:false,error:'Method not allowed'});
  if(!configured()) return res.status(200).json({ok:false,error:'Database belum disambungkan.'});
  try {
    const [log,pemain]=await Promise.all([
      semuaBaris('/log_pertandingan?select=id,laga,tim,nomor,nama,gol,bundir,kuning,merah'),
      semuaBaris('/pemain?select=id,tim,nama,nomor,gol,kuning,merah')
    ]);
    const data=pemain.map(({id,...p})=>p).sort((a,b)=>a.tim.localeCompare(b.tim)||a.nomor-b.nomor);
    res.setHeader('Cache-Control','public, s-maxage=5, stale-while-revalidate=10');
    return res.status(200).json({ok:true,diperbarui:new Date().toISOString(),hasil:susunHasil(log,pemain),pemain:data});
  } catch(err) { console.error('API futsal:',err.message); return res.status(500).json({ok:false,error:'Gagal membaca database.'}); }
};
