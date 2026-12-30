// Penghalang kecurangan di sisi browser. Ini mempersulit, bukan mengunci total.
const isField = el => el && el.closest && el.closest('input,textarea,select');

['copy','cut','contextmenu','dragstart','selectstart'].forEach(type =>
  document.addEventListener(type, e => { if (!isField(e.target)) e.preventDefault(); }));

document.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  const mod = e.ctrlKey || e.metaKey;
  const blocked = k === 'f12'
    || (mod && ['s','p','u'].includes(k))
    || (mod && e.shiftKey && ['i','j','c'].includes(k))
    || (mod && ['a','c','x'].includes(k) && !isField(e.target));
  if (blocked) e.preventDefault();
});

// Saat tryout: hitung berapa kali peserta meninggalkan halaman.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && quiz && quiz.timed) { quiz.leaves = (quiz.leaves || 0) + 1; keep(); }
});

// Saat tryout: soal diburamkan ketika jendela tidak aktif.
window.addEventListener('blur', () => {
  if (quiz && quiz.timed) document.body.classList.add('away');
});
window.addEventListener('focus', () => document.body.classList.remove('away'));
