// Tes minat bakat singkat, mengacu pada enam tipe minat Holland (RIASEC). Bukan tes psikologi resmi.
const tipeMinat = [
  ['Realistis', 'suka kerja praktik, alat, dan lapangan', 'Teknik Mesin, Teknik Sipil, Teknik Elektro, Pertanian, Perikanan',
    ['Memperbaiki atau merakit barang', 'Praktik langsung di lapangan atau bengkel', 'Memakai alat dan mesin']],
  ['Investigatif', 'suka menyelidiki dan memecahkan masalah', 'Kedokteran, Farmasi, Informatika, Statistika, MIPA',
    ['Mencari tahu penyebab suatu kejadian', 'Mengerjakan soal logika atau eksperimen', 'Membaca hasil penelitian']],
  ['Artistik', 'suka berkarya dan berekspresi', 'Desain, Arsitektur, Seni, Sastra, Ilmu Komunikasi',
    ['Menggambar atau mendesain', 'Menulis cerita atau membuat konten', 'Mencoba ide yang tidak biasa']],
  ['Sosial', 'suka membantu dan mengajar orang', 'Keguruan, Psikologi, Keperawatan, Kesehatan Masyarakat, Sosiologi',
    ['Menjelaskan pelajaran kepada teman', 'Mendengarkan masalah orang lain', 'Ikut kegiatan relawan']],
  ['Wirausaha', 'suka memimpin dan meyakinkan orang', 'Manajemen, Bisnis, Hukum, Hubungan Internasional, Ilmu Politik',
    ['Memimpin kelompok atau organisasi', 'Menjual atau mempromosikan sesuatu', 'Berdebat dan bernegosiasi']],
  ['Teratur', 'suka data yang rapi dan prosedur jelas', 'Akuntansi, Administrasi, Ilmu Perpustakaan, Sistem Informasi, Perpajakan',
    ['Menyusun jadwal atau catatan keuangan', 'Memeriksa data dengan teliti', 'Mengikuti langkah kerja yang jelas']]
];

function minat() {
  const soal = tipeMinat.flatMap((t, i) => t[3].map((s, j) => [j, i, s])).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  main.innerHTML = `<h2>Tes Minat Bakat</h2><p>18 kegiatan, sekitar 3 menit. Pilih seberapa kamu menyukainya. Hasilnya gambaran minat, bukan penentu jurusan.</p>
  <form class="panel" id="tes">${soal.map(([, i, s], n) => `<fieldset><legend>${n + 1}. ${s}</legend><div class="skala">${[1, 2, 3, 4, 5].map(v => `<label><input type="radio" name="q${n}" value="${v}" data-t="${i}" required><span>${v}</span></label>`).join('')}</div></fieldset>`).join('')}
  <p class="muted">1 = sangat tidak suka, 5 = sangat suka.</p><button>Lihat hasil</button></form><div id="hasil" aria-live="polite"></div>`;
  const tampil = skor => {
    const urut = skor.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0]);
    $('hasil').innerHTML = `<div class="panel"><h3>Minat terkuatmu</h3>${urut.slice(0, 3).map(([s, i]) => `<p><strong>${tipeMinat[i][0]}</strong> (${s} dari 15): ${tipeMinat[i][1]}.<br>Prodi yang bisa dilihat: ${tipeMinat[i][2]}.</p>`).join('')}
    <ul class="rekap">${urut.map(([s, i]) => `<li><span>${tipeMinat[i][0]}</span><span>${s}/15</span><div class="bar"><i style="width:${s / 15 * 100}%"></i></div></li>`).join('')}</ul></div>`;
  };
  $('tes').onsubmit = e => {
    e.preventDefault();
    const skor = [0, 0, 0, 0, 0, 0];
    main.querySelectorAll('#tes input:checked').forEach(x => skor[x.dataset.t] += Number(x.value));
    save('minat', skor);
    tampil(skor);
    $('hasil').scrollIntoView();
  };
  if (read('minat', null)) tampil(read('minat', null));
}
