const PHASES=[
{id:"p0",t:"Mulai Sekarang (minggu ini)",d:"Hal pertama yang dikerjakan",items:[
"Tentukan target masuk: 2028 atau 2029 (lihat peringatan di Dashboard)","Cek halaman admissions resmi Yale (jalur First-Year vs Transfer) dan kampus Plan B","Kumpulkan transkrip D3 dan rapor SMA (scan rapi)","Buat repo GitHub untuk simpan proyek dan laporan","Instal Python + Jupyter, mulai latihan scientific computing","Buat jadwal belajar mingguan (tab Jadwal)"]},
{id:"p1",t:"Des 2026 – Jun 2027: Bangun Fondasi",d:"IPK, matematika, Python, Inggris",items:[
"Fokus naikkan IPK D3 (target 3,80–4,00)","Belajar Calculus (I–III) dan Classical Mechanics","Belajar Python untuk scientific computing","Selesaikan simulasi Double Pendulum","Mulai membaca buku fisika universitas","Mulai persiapan SAT (Math dulu)","Perkuat bahasa Inggris tiap hari","Mulai satu proyek teknologi"]},
{id:"p2",t:"Jul – Des 2027: Mulai Riset",d:"Riset, kompetisi, mulai tes",items:[
"Belajar Differential Equations dan Linear Algebra","Kerjakan proyek penelitian pertama","Cari dosen atau peneliti pembimbing","Ikuti kompetisi ilmiah / hackathon (1–3)","Mulai kegiatan sosial atau mengajar (1 yang berdampak nyata)","Mulai latihan IELTS intensif","Jika target masuk 2028: kirim aplikasi UK/Kanada/AS sesuai deadline resmi"]},
{id:"p3",t:"Jan – Jun 2028: Hasilkan Pencapaian",d:"Paper, tes resmi, proyek kedua",items:[
"Selesaikan research paper (bahasa Inggris)","Presentasikan penelitian di seminar","Kembangkan proyek kedua","Ikuti kompetisi lanjutan","Ambil SAT resmi","Ambil IELTS resmi","Perkuat rekomendasi akademik (2 dosen)","Kumpulkan dokumentasi prestasi"]},
{id:"p4",t:"Jul – Des 2028: Persiapan Aplikasi",d:"Esai, dokumen, kelayakan jalur",items:[
"Tulis personal statement / esai aplikasi","Siapkan transkrip SMA dan D3","Siapkan hasil tes (IELTS/SAT)","Periksa kelayakan jalur Yale (transfer kredit maks. setara 18 kredit Yale)","Cantumkan ijazah D3 dengan jujur di semua aplikasi","Urus LoA lalu visa setelah diterima"]}];
const SYL=[
{t:"Matematika",i:["Calculus I","Calculus II","Calculus III","Linear Algebra","Differential Equations","Statistika"]},
{t:"Fisika",i:["Classical Mechanics","Electricity and Magnetism","Waves and Optics","Thermodynamics","Quantum Mechanics (pengantar)","Modern Physics"]},
{t:"Komputasi",i:["Python scientific computing","Simulasi numerik (ODE)","Data analysis (NumPy/Pandas)","Git dan dokumentasi proyek"]},
{t:"Mata kuliah D3 (jaga nilai A)",i:["Programming","Database Management","Data Structures and Algorithms","Software Engineering","Mathematics and Statistics","Information Systems"]},
{t:"Bahasa dan tes",i:["Academic writing (esai argumentatif)","Academic reading (jurnal)","Speaking akademik","SAT Math 780–800","IELTS Listening","IELTS Reading","IELTS Writing","IELTS Speaking"]}];
const PROJ=["Double Pendulum Simulation","Orbital Mechanics Simulation","Light and Wave Experiments","Exoplanet Transit Analysis","Quantum Computational Study (Schrödinger 1D)","Research paper 1 selesai","Paper dipresentasikan"];
const CAMP=[["University of Glasgow","UK (#80 QS)","Langsung Tahun 1 tanpa Foundation via penilaian transkrip D3","3,30–3,50+","IELTS 6,5 / TOEFL ~90"],
["University of Edinburgh","UK (#30-an)","Sangat kompetitif; D3 dinilai pengganti Foundation","3,50–3,70+","IELTS 7,0 (min 6,5) / TOEFL 100+"],
["University of Leeds","UK (#80-an)","Tahun 1 dengan D3; 3 tahun, 4 tahun jika Year in Industry","3,20–3,40+","IELTS 6,5 (min 6,0) / TOEFL 88"],
["UBC","Kanada (#40-an)","Post-secondary applicant; Tahun 1 penuh jika lintas jurusan","3,40–3,60+","IELTS 6,5 / TOEFL ~90"],
["University of Toronto","Kanada (#25-an)","Terima diploma; tetap 4 tahun jika mata kuliah tidak relevan","3,50–3,70+","IELTS 6,5 / TOEFL ~95"],
["Melbourne / UNSW","Australia","Program 4 tahun (Engineering Hons / Double Degree) terima D3 ke tahun pertama","Cek situs resmi","Cek situs resmi"],
["Yale","AS","First-Year atau Transfer; SAT/ACT wajib; transfer maks. setara 18 kredit","Target 3,80–4,00 (strategi, bukan syarat)","Latihan IELTS 7,5–8,0; SAT 1500+"]];
const WEEK=[["Senin","Calculus / matematika (2 jam) + Inggris 30 menit"],["Selasa","Fisika (Mechanics) 2 jam + Inggris 30 menit"],["Rabu","Proyek Python / simulasi 2 jam + Inggris 30 menit"],["Kamis","Calculus latihan soal 2 jam + IELTS Writing/Reading"],["Jumat","Fisika latihan soal 1,5 jam + SAT Math 1 jam"],["Sabtu","Proyek / riset 3 jam + baca jurnal 1 jam"],["Minggu","Review mingguan, catat progres, istirahat"]];
const TABS=[["dash","Dashboard"],["todo","Checklist"],["mat","Materi"],["tes","Skor"],["cam","Kampus"],["wk","Jadwal"],["note","Catatan"],["bak","Backup"]];
const KEY="roadmap-s1-v1";
let S={done:{},scores:{},notes:"",tab:"dash"};
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}sched()}
const $=q=>document.querySelector(q);

/* ===== Simpan otomatis ke GitHub ===== */
const GK="roadmap-s1-gh";
let G={owner:"ylnda78",repo:"",branch:"main",path:"data/progres-roadmap.json",token:"",ok:false};
try{Object.assign(G,JSON.parse(localStorage.getItem(GK)||"{}"))}catch(e){}
function gsave(){try{localStorage.setItem(GK,JSON.stringify(G))}catch(e){}}
let gMsg=G.ok?"Tersambung ke "+G.owner+"/"+G.repo:"Belum tersambung ke GitHub.",gSha=null,gLast="",gTimer=null,gBusy=false,gAgain=false;
function setMsg(m){gMsg=m;const el=$("#gmsg");if(el)el.textContent=m}
const b64=s=>btoa(unescape(encodeURIComponent(s)));
const unb64=s=>decodeURIComponent(escape(atob(s.replace(/\s/g,""))));
function payload(){return JSON.stringify({done:S.done,scores:S.scores,notes:S.notes},null,2)}
function isEmpty(){return !Object.values(S.done).some(Boolean)&&!S.notes&&!Object.values(S.scores).some(v=>v!==""&&v!=null)}
const base=()=>`https://api.github.com/repos/${encodeURIComponent(G.owner)}/${encodeURIComponent(G.repo)}`;
function gh(url,method,body){return fetch(url,{method:method||"GET",headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+G.token,"X-GitHub-Api-Version":"2022-11-28"},body})}
const fileUrl=()=>base()+"/contents/"+G.path.split("/").map(encodeURIComponent).join("/");
function errMsg(r){if(r.status===401)return"Token salah atau sudah kedaluwarsa.";if(r.status===403)return"Token tidak punya izin Contents: Read and write (atau kena batas akses).";if(r.status===404)return"Repo tidak ditemukan, atau token tidak punya akses ke repo ini.";return"Error "+r.status}
async function getRemote(){
const r=await gh(fileUrl()+"?ref="+encodeURIComponent(G.branch));
if(r.status===404)return{sha:null,text:null};
if(!r.ok)throw new Error(errMsg(r));
const j=await r.json();return{sha:j.sha,text:unb64(j.content||"")}}
async function push(force){
if(!G.ok)return;
if(gBusy){gAgain=true;return}
const body=payload();if(!force&&body===gLast)return;
gBusy=true;setMsg("Menyimpan ke GitHub...");
try{
for(let t=0;t<2;t++){
if(gSha===null||t>0)gSha=(await getRemote()).sha;
const res=await gh(fileUrl(),"PUT",JSON.stringify(Object.assign({message:"Update progres "+new Date().toISOString().slice(0,16).replace("T"," "),content:b64(body),branch:G.branch},gSha?{sha:gSha}:{})));
if(res.ok){const j=await res.json();gSha=j.content.sha;gLast=body;setMsg("Tersimpan ke GitHub ("+new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})+")");break}
if(res.status!==409&&res.status!==422)throw new Error(errMsg(res));
if(t===1)throw new Error("Versi file bentrok, coba lagi.")}
}catch(e){setMsg("Gagal menyimpan: "+e.message)}
gBusy=false;if(gAgain){gAgain=false;push()}}
function sched(){if(!G.ok)return;clearTimeout(gTimer);gTimer=setTimeout(()=>push(),1500)}
function applyRemote(text){const d=JSON.parse(text);S=Object.assign(S,{done:{},scores:{},notes:""},d);gLast=payload();save();render()}
async function connect(){
G.owner=$("#g-owner").value.trim();G.repo=$("#g-repo").value.trim();G.branch=$("#g-branch").value.trim()||"main";G.path=$("#g-path").value.trim()||"data/progres-roadmap.json";G.token=$("#g-token").value.trim();
if(!G.owner||!G.repo||!G.token){setMsg("Isi username, nama repo, dan token dulu.");return}
setMsg("Mengetes sambungan...");
try{
const rr=await gh(base());if(!rr.ok)throw new Error(errMsg(rr));
const rm=await getRemote();gSha=rm.sha;G.ok=true;gsave();
if(rm.text===null){await push(true)}
else if(rm.text.trim()===payload().trim()){gLast=payload();setMsg("Tersambung ke "+G.owner+"/"+G.repo)}
else if(isEmpty()||confirm("File progres sudah ada di GitHub dan isinya beda.\n\nOK = muat data dari GitHub (menimpa data di browser ini)\nBatal = pakai data browser ini (menimpa file di GitHub)")){applyRemote(rm.text);setMsg("Tersambung. Data dimuat dari GitHub.")}
else{await push(true)}
}catch(e){G.ok=false;gsave();setMsg("Gagal: "+e.message)}}
async function loadRemote(){
if(!G.ok){setMsg("Sambungkan dulu.");return}
try{const r=await getRemote();gSha=r.sha;
if(r.text===null){setMsg("Belum ada file di GitHub.");return}
if(confirm("Timpa data di browser ini dengan data dari GitHub?")){applyRemote(r.text);setMsg("Data dimuat dari GitHub.")}}
catch(e){setMsg("Gagal: "+e.message)}}
function disconnect(){if(!confirm("Putuskan sambungan dan hapus token dari browser ini?"))return;G.ok=false;G.token="";gsave();gSha=null;gLast="";gMsg="Belum tersambung ke GitHub.";render()}
/* di perangkat baru: kalau data lokal kosong, tarik otomatis dari GitHub */
(async()=>{if(!G.ok||!isEmpty())return;try{const r=await getRemote();gSha=r.sha;if(r.text){applyRemote(r.text);setMsg("Data dimuat dari GitHub.")}}catch(e){setMsg("Gagal: "+e.message)}})();
function allItems(){const a=[];PHASES.forEach(p=>p.items.forEach((x,i)=>a.push(p.id+i)));SYL.forEach((g,gi)=>g.i.forEach((x,i)=>a.push("s"+gi+"_"+i)));PROJ.forEach((x,i)=>a.push("j"+i));return a}
function pct(keys){return keys.length?Math.round(keys.filter(k=>S.done[k]).length/keys.length*100):0}
function chk(k,txt){return `<label class="t ${S.done[k]?'d':''}"><input type="checkbox" data-k="${k}" ${S.done[k]?'checked':''}><span>${txt}</span></label>`}
function bar(p){return `<div class="bar"><i style="width:${p}%"></i></div>`}
const V={
dash(){const all=pct(allItems());
return `<div class="card"><h2>Progres total: ${all}%</h2>${bar(all)}<p class="mu">Centang tugas di tab Checklist dan Materi. Semua tersimpan otomatis.</p></div>
<div class="warn"><b>⚠️ Putuskan dulu target masuk.</b> Kalender dokumen: daftar 2027 untuk masuk 2028. Tapi roadmap mengambil SAT/IELTS di Jan–Jun 2028 dan aplikasi di Jul–Des 2028, berarti masuk 2029. Pilih salah satu, lalu geser jadwal.</div>
<div class="grid">${PHASES.map(p=>{const k=p.items.map((x,i)=>p.id+i),v=pct(k);return `<div class="card"><h3>${p.t}</h3>${bar(v)}<p class="mu">${v}% selesai</p></div>`}).join("")}</div>
<div class="card"><h2>Urutan prioritas</h2><ol><li>IPK dan fondasi matematika</li><li>Tes bahasa dan SAT (ada tenggat)</li><li>Proyek dan riset (2 proyek mendalam)</li><li>Dosen pembimbing dan rekomendasi</li><li>Kompetisi dan kegiatan sosial</li><li>Esai / personal statement</li></ol></div>
<div class="card"><h2>Aturan penting</h2><ul><li>Wajib cantumkan ijazah dan transkrip D3. Menyembunyikannya bisa membatalkan LoA atau visa ditolak.</li><li>Yale transfer: tidak semua mata kuliah D3 diakui. Siapkan <b>Plan B</b> (Glasgow, Leeds, UBC).</li><li>Angka IPK/skor berasal dari ringkasan AI. Cek ulang di situs resmi kampus.</li><li>Jangan mengejar publikasi predator.</li></ul></div>`},
todo(){return PHASES.map(p=>{const k=p.items.map((x,i)=>p.id+i);return `<div class="card"><h2>${p.t} <span class="pill">${pct(k)}%</span></h2><p class="mu">${p.d}</p>${p.items.map((x,i)=>chk(p.id+i,x)).join("")}</div>`}).join("")},
mat(){return SYL.map((g,gi)=>{const k=g.i.map((x,i)=>"s"+gi+"_"+i);return `<div class="card"><h2>${g.t} <span class="pill">${pct(k)}%</span></h2>${g.i.map((x,i)=>chk("s"+gi+"_"+i,x)).join("")}</div>`}).join("")+`<div class="card"><h2>Proyek dan riset <span class="pill">${pct(PROJ.map((x,i)=>"j"+i))}%</span></h2><p class="mu">Pilih 2 proyek yang benar-benar kamu pahami.</p>${PROJ.map((x,i)=>chk("j"+i,x)).join("")}</div>`},
tes(){const F=[["ipk","IPK D3","3,80"],["ielts","IELTS overall","7,5"],["l","IELTS Listening","6,0+"],["r","IELTS Reading","6,0+"],["w","IELTS Writing","6,0+"],["s","IELTS Speaking","6,0+"],["sat","SAT total","1500"],["satm","SAT Math","780"]];
return `<div class="card"><h2>Tracker skor</h2><p class="mu">Isi skor terbaru. Target = target latihan dokumen (bukan syarat resmi).</p><div class="scroll"><table><tr><th>Tes</th><th>Skor</th><th>Target</th></tr>${F.map(f=>`<tr><td>${f[1]}</td><td><input type="number" step="0.01" data-s="${f[0]}" value="${S.scores[f[0]]??''}"></td><td>${f[2]}</td></tr>`).join("")}</table></div></div>
<div class="card"><h3>Batas minimal umum</h3><ul><li>IELTS 6,5 overall, tidak ada komponen di bawah 6,0</li><li>TOEFL iBT 88–95 (min 20–22 per bagian)</li><li>PTE 60–65</li><li>Hukum/Kedokteran/Sastra: IELTS 7,0</li><li>Yale: SAT atau ACT wajib</li></ul></div>`},
cam(){return `<div class="card"><h2>Kampus target</h2><div class="scroll"><table><tr><th>Kampus</th><th>Negara</th><th>Status lulusan D3</th><th>IPK aman</th><th>Bahasa</th></tr>${CAMP.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div><p class="mu">Ringkasan dari dokumen, belum diverifikasi ke situs resmi.</p></div>
<div class="card"><h2>Kalender perencanaan (bukan jadwal resmi)</h2><ul><li><b>Mei–Jun 2027:</b> UCAS (Inggris) mulai dibuka</li><li><b>Agu–Sep 2027:</b> aplikasi Inggris dan Australia bisa dikirim</li><li><b>Sep–Nov 2027:</b> AS Early Action/Early Decision; Kanada mulai dibuka</li><li><b>Okt 2027–Jan 2028:</b> periode penting UK, AS, Kanada, Singapura, Hong Kong</li><li><b>Feb–Mei 2028:</b> sebagian Australia dan Eropa</li><li><b>Agu–Okt 2028:</b> kuliah dimulai</li></ul></div>`},
wk(){return `<div class="card"><h2>Contoh jadwal mingguan</h2><div class="scroll"><table>${WEEK.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join("")}</table></div><p class="mu">Sesuaikan dengan jadwal kuliah D3-mu.</p></div>`},
bak(){const v=x=>String(x).replace(/"/g,"&quot;");
return `<div class="card"><h2>Simpan otomatis ke GitHub</h2>
<p class="mu">Tiap ada perubahan, progresmu dikirim ke repo GitHub-mu sebagai file JSON (jadi satu commit). Butuh <b>Personal Access Token</b> (fine-grained, hanya untuk repo ini, izin <i>Contents: Read and write</i>). Token hanya disimpan di browser ini, jangan pernah diupload ke repo.</p>
<input class="gin" id="g-owner" placeholder="Username GitHub" value="${v(G.owner)}">
<input class="gin" id="g-repo" placeholder="Nama repo" value="${v(G.repo)}">
<input class="gin" id="g-branch" placeholder="Branch" value="${v(G.branch)}">
<input class="gin" id="g-path" placeholder="Lokasi file" value="${v(G.path)}">
<input class="gin" id="g-token" type="password" autocomplete="off" placeholder="Personal Access Token" value="${v(G.token)}">
<button class="btn" id="g-save">Simpan &amp; tes sambungan</button><button class="btn g" id="g-load">Muat dari GitHub</button><button class="btn g" id="g-off">Putuskan</button>
<p id="gmsg" class="mu">${gMsg}</p></div>
<div class="card"><h3>Cadangan manual juga tetap bisa</h3><button class="btn" id="exp">Ekspor backup (.json)</button><button class="btn g" id="imp">Impor backup</button><button class="btn g" id="rst">Hapus semua data</button><input type="file" id="file" accept=".json" hidden></div>`},
note(){return `<div class="card"><h2>Catatan</h2><textarea id="notes" placeholder="Deadline, kontak dosen, link penting...">${S.notes.replace(/</g,"&lt;")}</textarea>
<h3>Backup data</h3><p class="mu">Data tersimpan di browser (localStorage). Di GitHub Pages ia tetap ada selama kamu memakai browser yang sama. Ekspor JSON untuk cadangan atau pindah perangkat.</p>
<button class="btn" id="exp">Ekspor JSON</button><button class="btn g" id="imp">Impor JSON</button><button class="btn g" id="rst">Reset</button><input type="file" id="file" accept=".json" hidden></div>`}};
function render(){
$("#nav").innerHTML=TABS.map(t=>`<button class="${S.tab===t[0]?'on':''}" data-t="${t[0]}">${t[1]}</button>`).join("");
$("#app").innerHTML=V[S.tab]();
if(S.tab==="bak"){$("#g-save").onclick=connect;$("#g-load").onclick=loadRemote;$("#g-off").onclick=disconnect}
if(S.tab==="note"||S.tab==="bak"){
if(S.tab==="note")
$("#notes").oninput=e=>{S.notes=e.target.value;save()};
$("#exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/json"}));a.download="progres-roadmap.json";a.click()};
$("#imp").onclick=()=>$("#file").click();
$("#file").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{S=Object.assign({done:{},scores:{},notes:"",tab:"note"},JSON.parse(t));save();render()}catch(x){alert("File tidak valid")}})};
$("#rst").onclick=()=>{if(confirm("Hapus semua progres?")){S={done:{},scores:{},notes:"",tab:"dash"};save();render()}}}}
document.addEventListener("click",e=>{const t=e.target.closest("[data-t]");if(t){S.tab=t.dataset.t;save();render();scrollTo(0,0)}});
document.addEventListener("change",e=>{const k=e.target.dataset.k;if(k){S.done[k]=e.target.checked;save();const y=scrollY;render();scrollTo(0,y)}
const s=e.target.dataset.s;if(s){S.scores[s]=e.target.value;save()}});
render();
