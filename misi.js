// Perjalanan belajar: satu misi per hari sampai UTBK. Soal: 3 dari latihan.js + 2 tambahan per subtes.
const tambahan = [
[['Jika hari hujan, jalan basah. Jalan tidak basah. Simpulannya ....',['Hari hujan','Hari tidak hujan','Jalan licin','Mungkin hujan','Tidak ada simpulan'],1,'Modus tollens: akibat tidak terjadi, maka sebab tidak terjadi.'],['A, C, F, J, ... Huruf berikutnya ....',['M','N','O','P','Q'],2,'Lompatan +2, +3, +4, lalu +5: O.']],
[['Arti kata "signifikan" adalah ....',['sepele','berarti','sementara','samar','serupa'],1,'Signifikan berarti penting atau berarti.'],['Penulisan yang benar adalah ....',['di rumah','dirumah','di tulis','ke sukaan','di makan'],0,'Kata depan ditulis terpisah, imbuhan ditulis serangkai.']],
[['Konjungsi yang menyatakan sebab adalah ....',['tetapi','karena','atau','lalu','meskipun'],1,'"Karena" mengawali alasan.'],['Kalimat utama paragraf deduktif berada di ....',['akhir','tengah','awal','judul','luar paragraf'],2,'Deduktif: umum dulu, lalu penjelasan.']],
[['Nilai 2³ + 3² adalah ....',['12','15','17','18','25'],2,'8 + 9 = 17.'],['Perbandingan laki-laki dan perempuan 2 : 3 dari 30 siswa. Banyak perempuan ....',['10','12','15','18','20'],3,'3/5 × 30 = 18.']],
[['Proses tumbuhan membuat makanan dengan cahaya disebut ....',['respirasi','fotosintesis','fermentasi','evaporasi','osmosis'],1,'Fotosintesis mengubah CO₂ dan air menjadi glukosa.'],['Inflasi adalah ....',['kenaikan harga umum secara terus-menerus','turunnya semua harga','naiknya satu harga saja','bertambahnya ekspor','turunnya penduduk'],0,'Inflasi menyangkut harga secara umum dan berlanjut.']],
[['They ... football yesterday.',['play','plays','played','playing','are play'],2,'"Yesterday" takes the simple past.'],['The opposite of "increase" is ....',['rise','grow','decrease','add','expand'],2,'"Decrease" means become smaller.']],
[['Uang Rp200.000 ditabung dengan bunga tunggal 10% per tahun. Setelah 2 tahun menjadi ....',['Rp220.000','Rp240.000','Rp242.000','Rp260.000','Rp400.000'],1,'Bunga 2 × 20.000 = 40.000.'],['Sebuah tangki berisi 60 liter, terpakai 3/4. Sisanya ....',['10 liter','15 liter','20 liter','30 liter','45 liter'],1,'1/4 × 60 = 15.']]
];
const misiSoal = n => [...latihan[n], ...tambahan[n]];

const hari = (geser = 0) => { const d = new Date(); d.setDate(d.getDate() + geser); return d.toLocaleDateString('sv'); };
const streak = () => { const s = read('streak', null); return s && (s.last === hari() || s.last === hari(-1)) ? s.n : 0; };
function catatHari() {
  const s = read('streak', null);
  if (s?.last !== hari()) save('streak', { n: streak() + 1, last: hari() });
}
const api = n => `<svg class="api ${n ? 'nyala' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2c1 5 7 7 7 13a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1 4 2 4 2-2 3-5 3-9z"/></svg>`;

// Jadwal UTBK-SNBT 2027: 20-29 April. Ubah di sini bila jadwal berubah.
const UTBK = '2027-04-20';
const YOUTUBE = 'https://youtube.com/@pahamiautbk?si=uIBXcnWI4BqbrBWQ';
const INSTAGRAM = 'https://www.instagram.com/pahamiaplus.utbk?jplx=MTMwM2hqeWp5Mzkzdg==';

// Tugas penting yang menggantikan misi harian pada tanggal tertentu
const agenda = {
  '2027-01-13': 'Registrasi akun SNPMB mulai dibuka. Buat atau cek akunmu di portal.snpmb.id',
  '2027-03-29': 'Pendaftaran UTBK dibuka (29 Maret - 5 April). Daftar dan bayar biayanya',
  '2027-04-11': 'Unduh kartu peserta UTBK (11 - 14 April)',
  '2027-04-18': 'Cek lokasi ujian dan rute, siapkan kartu peserta serta identitas',
  '2027-04-19': 'Istirahat cukup. Jangan belajar sampai larut'
};

const ms = d => Date.parse(d + 'T00:00:00Z');
const selisih = (a, b) => Math.round((ms(b) - ms(a)) / 864e5);
const tambahHari = (d, n) => new Date(ms(d) + n * 864e5).toISOString().slice(0, 10);

function misiHari(tgl) {
  if (agenda[tgl]) return { jenis: 'Agenda', judul: agenda[tgl] };
  const h = new Date(ms(tgl)).getUTCDay(), minggu = Math.floor(selisih('2026-12-28', tgl) / 7);
  const slot = { 1: 0, 4: 1, 6: 2 }[h];
  if (slot !== undefined) {
    const n = (minggu * 3 + slot) % 7;
    return { jenis: 'Latihan', judul: '5 soal ' + subjects[n].name, n };
  }
  if (h === 2 || h === 5) {
    const n = (minggu * 2 + (h === 5)) % 7;
    return { jenis: 'Materi', judul: `Baca materi ${subjects[n].name}, lalu tulis 3 poin di bukumu` };
  }
  if (h === 3) return minggu % 4 === 3
    ? { jenis: 'Instagram', judul: 'Cek info UTBK terbaru di Instagram PahamiA+', url: INSTAGRAM }
    : { jenis: 'YouTube', judul: 'Tonton satu video belajar UTBK di YouTube PahamiA+', url: YOUTUBE };
  return minggu % 2
    ? { jenis: 'Evaluasi', judul: 'Buka lagi soal yang salah minggu ini dan catat penyebabnya' }
    : { jenis: 'Tryout', judul: 'Kerjakan TO penuh (195 menit)' };
}

function selesaiHari(tgl) {
  const d = read('harian', {});
  d[tgl] = true;
  save('harian', d);
  catatHari();
}

function mulaiMisi(n, tgl) {
  if (!ganti()) return;
  start(misiSoal(n), subjects[n].id, false);
  quiz.misi = n;
  quiz.tgl = tgl;
  keep();
}

let dipilih = null, semua = false;

function belajar() {
  if (!read('mulai', null)) save('mulai', hari());
  const kini = hari(), mulai = read('mulai', kini), beres = read('harian', {}), s = streak();
  const sisa = selisih(kini, UTBK);
  if (sisa <= 0) {
    main.innerHTML = '<h2>Perjalanan belajar</h2><p>Masa misi sudah selesai. Semoga lancar UTBK-nya.</p>';
    return;
  }
  const tgl = dipilih || kini, m = misiHari(tgl);
  const label = d => new Date(ms(d)).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const awal = semua || selisih(mulai, kini) < 3 ? mulai : tambahHari(kini, -3);
  const akhir = semua ? tambahHari(UTBK, -1) : tambahHari(kini, Math.min(7, sisa - 1));
  const daftar = Array.from({ length: selisih(awal, akhir) + 1 }, (_, i) => tambahHari(awal, i));

  let aksi = '<button id="tandai">Tandai selesai</button>';
  if (beres[tgl]) aksi = '<p><strong>Misi ini sudah selesai.</strong></p>';
  else if (m.jenis === 'Latihan') aksi = '<button id="kerjakan">Kerjakan</button>';
  else if (m.jenis === 'Tryout') aksi = '<a class="btn" href="#tryout">Buka tryout</a>';
  else if (m.jenis === 'Materi') aksi = '<a class="btn secondary" href="#materi">Buka materi</a>' + aksi;
  else if (m.url) aksi = `<a class="btn" id="buka" href="${m.url}" target="_blank" rel="noopener">Buka ${m.jenis}</a><button id="tandai" class="secondary" disabled>Tandai selesai</button>`;

  main.innerHTML = `<div class="hitung"><p><b>${sisa}</b> hari menuju UTBK</p><div class="streak">${api(s)}<span><strong>${s}</strong> hari beruntun</span></div></div>
  <section class="hari-ini"><small>${tgl === kini ? 'Misi hari ini' : 'Susulan ' + label(tgl)} · ${m.jenis}</small><h3>${m.judul}</h3><div class="actions">${aksi}</div></section>
  <ol class="rute">${daftar.map(d => {
    const x = misiHari(d), kelas = beres[d] ? 'lulus' : d === kini ? 'kini' : d < kini ? 'lewat' : 'kunci';
    return `<li class="${kelas}"><button data-tgl="${d}" ${d > kini ? 'disabled' : ''}><b>${beres[d] ? '✓' : ''}</b><span><small>${label(d)} · ${x.jenis}</small>${x.judul}</span></button></li>`;
  }).join('')}</ol>
  <div class="actions"><button id="semua" class="secondary">${semua ? 'Ringkas' : 'Lihat sampai UTBK'}</button></div>
  <p class="muted">UTBK 2027 berlangsung 20-29 April. Cek tanggal ujianmu di kartu peserta.</p>`;

  const tandai = () => { selesaiHari(tgl); belajar(); };
  if ($('tandai')) $('tandai').onclick = tandai;
  if ($('buka')) $('buka').onclick = () => { $('tandai').disabled = false; };
  if ($('kerjakan')) $('kerjakan').onclick = () => mulaiMisi(m.n, tgl);
  $('semua').onclick = () => { semua = !semua; belajar(); };
  main.querySelectorAll('[data-tgl]').forEach(b => b.onclick = () => { dipilih = b.dataset.tgl; belajar(); window.scrollTo(0, 0); });
}
