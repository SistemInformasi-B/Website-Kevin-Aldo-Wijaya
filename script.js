/* ════════════════════════════════════════════════════════
   script.js
   Scientific Notation Scanner
   Kevin Wijaya  |  NIM: 241011060052
   Teori Bahasa & Automata  |  Universitas Pamulang
════════════════════════════════════════════════════════ */

'use strict';

/* ════════════════════════════════════════════════════════
   CORE LOGIC — Pengecekan Notasi Ilmiah
════════════════════════════════════════════════════════ */

/**
 * Mengecek apakah string adalah notasi ilmiah yang valid.
 * Format yang didukung:
 *   1. e/E notation  : 3.5e4, -5.3E-4
 *   2. x10^ notation : 3.5x10^4, -5.3X10^-4
 *
 * Aturan:
 *   - Digit pertama harus 1–9 (tidak boleh 0)
 *   - Boleh ada desimal
 *   - Eksponen boleh negatif atau positif
 *
 * @param  {string}  s  Input dari user
 * @returns {boolean}
 */
function isScientific(s) {
  s = s.trim().replace(/\s/g, '');

  // Format x10^ (misal: 3.5x10^4)
  if (/^-?[1-9](\.\d+)?[xX]10\^[+-]?\d+$/.test(s)) return true;

  // Format e/E (misal: 3.5e4 atau 3.5E-4)
  return /^-?[1-9](\.\d+)?[eE][+-]?\d+$/.test(s);
}

/* ════════════════════════════════════════════════════════
   MAIN FUNCTION — run()
════════════════════════════════════════════════════════ */

/**
 * Baca input, jalankan validasi, render hasil ke DOM.
 */
function run() {
  var raw    = document.getElementById('inp').value.trim();
  var echo   = document.getElementById('echo');
  var rright = document.getElementById('rright');
  var schip  = document.getElementById('schip');
  var vword  = document.getElementById('vword');
  var vsub   = document.getElementById('vsub');

  // Jika input kosong → reset ke state awal
  if (!raw) {
    echo.style.color  = 'var(--ink-faint)';
    echo.textContent  = '—';
    rright.className  = 'result-right';
    schip.className   = 'status-chip';
    vword.className   = 'verdict-word';
    vword.textContent = '—';
    vsub.textContent  = '';
    return;
  }

  var ok = isScientific(raw);

  // Tampilkan input di kolom kiri
  echo.style.color = 'var(--ink)';
  echo.textContent = raw;

  // Update warna background kolom kanan
  rright.className = 'result-right ' + (ok ? 'is-yes' : 'is-no');

  // Update status chip
  schip.className   = 'status-chip show ' + (ok ? 'yes-chip' : 'no-chip');
  schip.textContent = ok ? 'Scientific Notation' : 'Bukan Notasi Ilmiah';

  // Update verdict word + animasi pop
  vword.className   = 'verdict-word ' + (ok ? 'is-yes' : 'is-no');
  vword.textContent = ok ? 'YES' : 'NO';

  // Restart animasi
  void vword.offsetWidth;
  vword.classList.add('animate');
  setTimeout(function () { vword.classList.remove('animate'); }, 300);

  // Update sub-info
  if (ok) {
    var n = parseFloat(raw.replace(/[xX]10\^/, 'e'));
    vsub.textContent = '= ' + n.toLocaleString('id-ID');
  } else {
    var n2 = parseFloat(raw);
    vsub.textContent = isNaN(n2)
      ? 'Input tidak valid'
      : 'Saran: ' + n2.toExponential().replace('e+', 'e');
  }
}

/* ════════════════════════════════════════════════════════
   HELPER — tryEx()
════════════════════════════════════════════════════════ */

/**
 * Isi input dengan contoh lalu langsung jalankan scanner.
 * Dipanggil dari onclick chip di HTML.
 *
 * @param {string} v  Nilai contoh
 */
function tryEx(v) {
  document.getElementById('inp').value = v;
  run();
}

/* ════════════════════════════════════════════════════════
   EVENT LISTENERS
════════════════════════════════════════════════════════ */

// Tekan Enter dari keyboard → jalankan scanner
document.getElementById('inp').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') run();
});