// ============================================================
//  Menentukan sekolah mana yang dibuka. TIDAK PERLU DIUBAH.
//  Menambah sekolah: buat file baru di folder "sekolah".
//  Alamat sekolah:  https://alamat-website/?s=kode-sekolah
// ============================================================
(function () {
  var dasar = document.currentScript.src.replace(/konfig\.js.*$/, '');
  var q = (location.search.match(/[?&]s=([^&]*)/) || [])[1];
  var kode = (q === undefined ? '' : decodeURIComponent(q)).toLowerCase();
  if (!kode) { try { kode = localStorage.getItem('sekolah_terakhir') || ''; } catch (e) {} }
  if (!/^[a-z0-9-]{2,30}$/.test(kode)) kode = '';
  window.SEKOLAH = { kode: kode, api: '', awalan: kode + ':' };
  window.daftarkanSekolah = function (x) {
    window.SEKOLAH.api = x.api || ''; window.SEKOLAH.nama = x.nama || '';
    try { localStorage.setItem('sekolah_terakhir', kode); } catch (e) {}
  };
  if (kode) document.write('<script src="' + dasar + 'sekolah/' + kode + '.js"><\/script>');
  if (kode === 'demo') document.write('<script src="' + dasar + 'demo/demo.js"><\/script>');
})();
