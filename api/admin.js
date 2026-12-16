// API admin: PIN, data pemain, catat pertandingan secara atomik via RPC.
const crypto = require('crypto');
const { sb, configured } = require('../lib/supabase');
function samaPersis(a,b) {
  const hash=v=>crypto.createHash('sha256').update(String(v)).digest();
  return crypto.timingSafeEqual(hash(a),hash(b));
}
async function semuaBaris(path) {
  const hasil=[]; let id=null;
  for (;;) {
    const bagian=await sb(path+'&order=id.asc&limit=1000'+(id==null?'':'&id=gt.'+id));
    if(!Array.isArray(bagian)) throw Error('Respons database tidak valid');
    if(!bagian.length) return hasil;
    hasil.push(...bagian);
    const berikut=bagian[bagian.length-1].id;
    if(berikut==null||berikut===id) throw Error('Pagination tidak valid');
    id=berikut;
  }
}
async function semuaData() {
  const [pemain,log]=await Promise.all([
    semuaBaris('/pemain?select=*'),
    semuaBaris('/log_pertandingan?select=id,waktu,laga,tim,nomor,nama,gol,kuning,merah,bundir')
  ]);
  pemain.sort((a,b)=>a.tim.localeCompare(b.tim)||a.nomor-b.nomor||a.id-b.id);
  return {pemain,tercatat:[...new Set(log.map(x=>x.laga).filter(Boolean))],log};
}
const bulat=v=>v===undefined||v===null||v===''?0:Number(v);
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST') return res.status(405).json({ok:false,error:'Method not allowed'});
  const gagal=error=>res.status(200).json({ok:false,error});
  if(!process.env.ADMIN_PIN||!configured()) return gagal('ADMIN_PIN / database belum diatur di Vercel.');
  let b=req.body; if(typeof b==='string'){try{b=JSON.parse(b);}catch{b={};}} b=b||{};
  if(!b.pin||!samaPersis(b.pin,process.env.ADMIN_PIN)) return gagal('PIN salah.');
  try {
    if(b.aksi==='ambil') return res.status(200).json({ok:true,...await semuaData()});
    if(b.aksi!=='catat') return gagal('Aksi tidak dikenal.');
    const laga=String(b.laga||'').trim().slice(0,80);
    const masuk=Array.isArray(b.hasil)?b.hasil:[{tim:b.tim,catatan:b.catatan,bundir:b.bundir,kosong:b.kosong}];
    if(!laga||!masuk.length||masuk.length>2) return gagal('Data hasil tidak lengkap.');
    const data=[];
    for(const h of masuk){
      const tim=String(h&&h.tim||'').trim(), catatan=Array.isArray(h&&h.catatan)?h.catatan:[];
      const bundir=bulat(h&&h.bundir), kosong=h&&h.kosong===true;
      if(!tim||!Number.isSafeInteger(bundir)) return gagal('Data tim atau gol bunuh diri tidak valid.');
      if(!catatan.length&&!bundir&&!kosong) continue;
      const bersih=[];
      for(const c of catatan){
        if(!c||c.nomor==null||c.nomor==='') return gagal('Nomor pemain belum diisi.');
        const x={nomor:Number(c.nomor),gol:bulat(c.gol),kuning:bulat(c.kuning),merah:bulat(c.merah)};
        if(c.id!==undefined&&c.id!==null&&c.id!=='') x.id=Number(c.id);
        if(!Object.values(x).every(Number.isSafeInteger)||x.nomor<0||x.nomor>99||(x.id!==undefined&&x.id<=0)) return gagal('Angka pemain tidak valid.');
        bersih.push(x);
      }
      if(bundir) bersih.push({bundir});
      if(kosong&&!bersih.length) bersih.push({kosong:true});
      data.push({tim,catatan:bersih});
    }
    if(!data.length||new Set(data.map(d=>d.tim)).size!==data.length) return gagal('Data hasil tidak lengkap atau tim ganda.');
    if(laga.startsWith('PEN|')){
      const p=/^PEN\|(?:(\d{1,2}):(\d{1,2})\|)?(?:\d{1,2} [A-Za-z]{3} )?(?:SGH|WTC) \d{2}\.\d{2} - (.+?) vs (.+)$/.exec(laga);
      const entri=data[0].catatan;
      if(!p || data.length!==1 || entri.length!==1 || ![1,-1].includes(entri[0].bundir)) return gagal('Data penalti tidak valid.');
      if(p[1]!=null && (+p[1]===+p[2] || data[0].tim!==( +p[1]>+p[2]?p[3]:p[4]))) return gagal('Cek skor dan pemenang penalti.');
    }
    await sb('/rpc/catat_pertandingan',{method:'POST',body:{p_laga:laga,p_data:data}});
    // RPC sudah berhasil; kegagalan refresh tidak berarti penyimpanan gagal.
    try { return res.status(200).json({ok:true,...await semuaData()}); }
    catch(e){ console.error('Refresh setelah simpan:',e.message); return gagal('Hasil sudah disimpan, tetapi gagal memuat ulang. Klik Muat Data sebelum mencoba lagi. Jangan simpan ulang.'); }
  } catch(err){
    const m=String(err.message); console.error('API admin:',m);
    return gagal(m.includes('check constraint')?'Koreksi membuat total jadi minus.':m.includes('catat_pertandingan')?'Periksa fungsi catat_pertandingan di Supabase.':m);
  }
};
