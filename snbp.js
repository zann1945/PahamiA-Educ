// Simulasi buatan PahamiA+, BUKAN peluang resmi SNPMB. Ubah angka di sini bila perlu.
const NASIONAL = 20.09;   // % diterima SNBP 2026, PTN akademik (155.543 dari 774.263)
const BOBOT_NILAI = 0.35; // pengaruh tiap 1 poin di atas/di bawah nilai pembanding
const BOBOT_TREN = 0.4;   // pengaruh tiap 1 poin penurunan per semester

const rerata = v => v.reduce((a, b) => a + b, 0) / v.length;
// Kemiringan garis tren: poin per semester (negatif = turun)
const tren = v => v.reduce((a, y, x) => a + (x - 2) * y, 0) / 10;

function persen(dasar, avg, patokan, slope) {
  const odds = dasar / (100 - dasar)
    * Math.exp(BOBOT_NILAI * (avg - patokan) + BOBOT_TREN * Math.min(0, slope));
  return Math.round(Math.min(95, Math.max(1, 100 * odds / (1 + odds))));
}

function grafik(v) {
  const min = Math.floor(Math.min(...v)) - 2, max = Math.min(100, Math.ceil(Math.max(...v)) + 2);
  const x = i => 30 + i * 65, y = n => 130 - (n - min) / (max - min || 1) * 100;
  return `<svg class="grafik" viewBox="0 0 320 160" role="img" aria-label="Grafik nilai semester 1 sampai 5">
    <polyline points="${v.map((n, i) => `${x(i)},${y(n)}`).join(' ')}" fill="none" stroke="#10439a" stroke-width="3"/>
    ${v.map((n, i) => `<circle cx="${x(i)}" cy="${y(n)}" r="4" fill="#f9a719"/><text x="${x(i)}" y="${y(n) - 10}">${n}</text><text x="${x(i)}" y="153">Smt ${i + 1}</text>`).join('')}</svg>`;
}

function snbp() {
  const d = read('rapor', {});
  const isi = (id, label, extra) => `<label>${label}<input type="number" inputmode="decimal" id="${id}" value="${esc(d[id] ?? '')}" ${extra}></label>`;
  main.innerHTML = `<h2>Rasionalisasi SNBP</h2>
  <p>Isi rata-rata rapor tiap semester. Hasilnya perkiraan untuk bahan pertimbangan, bukan jaminan lulus.</p>
  <form class="panel" id="rapor">
    <div class="semester">${[1, 2, 3, 4, 5].map(i => isi('s' + i, 'Semester ' + i, 'min="0" max="100" step="0.01" required')).join('')}</div>
    ${isi('patokan', 'Nilai pembanding prodi tujuan', 'min="60" max="100" step="0.01" placeholder="89"')}
    <p class="muted">Kosongkan untuk memakai 89. Angka ini bukan batas resmi; ganti dengan data alumni sekolahmu atau prodi tujuan.</p>
    ${isi('tampung', 'Daya tampung SNBP prodi (opsional)', 'min="1" step="1"')}
    ${isi('peminat', 'Peminat tahun lalu (opsional)', 'min="1" step="1"')}
    <p class="muted">Cek di <a href="https://snpmb.id" target="_blank" rel="noopener">snpmb.id</a>. Bila kosong, dipakai angka nasional ${NASIONAL}%.</p>
    <button>Hitung</button>
  </form><div id="hasil" aria-live="polite"></div>`;
  $('rapor').onsubmit = e => {
    e.preventDefault();
    const data = {};
    main.querySelectorAll('#rapor input').forEach(i => data[i.id] = i.value);
    save('rapor', data);
    const v = [1, 2, 3, 4, 5].map(i => Number(data['s' + i]));
    const avg = rerata(v), slope = tren(v), patokan = Number(data.patokan) || 89;
    const t = Number(data.tampung), p = Number(data.peminat);
    const dasar = t && p ? Math.min(95, 100 * t / p) : NASIONAL;
    const hasil = persen(dasar, avg, patokan, slope), stabil = persen(dasar, avg, patokan, 0);
    const arah = slope < -0.05 ? 'Turun' : slope > 0.05 ? 'Naik' : 'Stabil';
    $('hasil').innerHTML = `<div class="panel"><p>Perkiraan peluang</p><p class="angka">${hasil}%</p><div class="bar"><i style="width:${hasil}%"></i></div>
      <p>Rata-rata rapor <strong>${avg.toFixed(2)}</strong>, pembanding ${patokan}. Tren: <strong>${arah}</strong>.</p>
      ${hasil < stabil ? `<p>Karena nilaimu cenderung turun, perkiraan berkurang dari ${stabil}% menjadi ${hasil}%.</p>` : ''}
      ${grafik(v)}
      <p class="muted">Dasar hitungan: keketatan ${dasar.toFixed(2)}% ${t && p ? 'dari data yang kamu isi' : 'nasional'}, disesuaikan dengan selisih nilai dan tren. Prestasi, peringkat sekolah, mapel pendukung, dan portofolio belum dihitung.</p></div>`;
  };
}
