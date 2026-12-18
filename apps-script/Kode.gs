// Tempel seluruh kode ini di Google Sheets: Extensions > Apps Script
const NAMA_SHEET = 'Ucapan';
const MAKS_TAMPIL = 50;

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let s = ss.getSheetByName(NAMA_SHEET);
  if (!s) { s = ss.insertSheet(NAMA_SHEET); s.appendRow(['Waktu', 'Nama', 'Ucapan', 'Tampil']); }
  return s;
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
// Cegah rumus berbahaya (=, +, -, @) dan batasi panjang teks
function bersih_(v, maks) {
  v = String(v || '').replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, maks);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

// Mengambil ucapan. Ucapan dengan kolom Tampil = "tidak" disembunyikan.
function doGet() {
  const s = sheet_(), n = s.getLastRow();
  if (n < 2) return json_({ ok: true, data: [] });
  const data = s.getRange(2, 1, n - 1, 4).getValues()
    .filter(r => String(r[3]).toLowerCase() !== 'tidak')
    .slice(-MAKS_TAMPIL).reverse()
    .map(r => ({ n: r[1], u: r[2], t: new Date(r[0]).getTime() }));
  return json_({ ok: true, data: data });
}

// Menyimpan ucapan baru
function doPost(e) {
  const kunci = LockService.getScriptLock();
  try {
    kunci.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    if (d.web) return json_({ ok: true });            // jebakan bot
    const nama = bersih_(d.nama, 60), ucapan = bersih_(d.ucapan, 300);
    if (!nama || !ucapan) return json_({ ok: false });
    const s = sheet_(), n = s.getLastRow();
    if (n > 1) {                                       // tolak kiriman ganda
      const jml = Math.min(10, n - 1);
      const akhir = s.getRange(n - jml + 1, 2, jml, 2).getValues();
      if (akhir.some(r => r[0] === nama && r[1] === ucapan)) return json_({ ok: true });
    }
    s.appendRow([new Date(), nama, ucapan, 'ya']);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false });
  } finally {
    kunci.releaseLock();
  }
}
