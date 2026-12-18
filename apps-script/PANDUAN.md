# Menyambungkan ucapan ke Google Sheets

1. Buka sheets.new, beri nama "Ucapan Undangan".
2. Menu Extensions > Apps Script. Hapus isi editor, tempel seluruh isi Kode.gs, klik Save.
3. Klik Deploy > New deployment > ikon roda gigi > Web app.
   - Execute as: Me
   - Who has access: Anyone
4. Klik Deploy, lalu Authorize access (pilih akun, Advanced > Go to project > Allow).
5. Salin Web app URL (berakhiran /exec).
6. Di index.html (dan 404.html), isi sheet:"URL-TADI" pada bagian UBAH DATA DI SINI.

Moderasi: ucapan masuk ke sheet "Ucapan". Untuk menyembunyikan ucapan, ubah kolom Tampil dari "ya" menjadi "tidak".
Jika kode Apps Script diubah, buat versi baru: Deploy > Manage deployments > Edit > New version.
