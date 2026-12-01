# Roadmap S1 Luar Negeri

Website tracker persiapan S1 luar negeri (D3 -> S1, target Yale Physics).

## Struktur
- `index.html` : kerangka halaman
- `css/style.css` : tampilan (mendukung dark mode)
- `js/app.js` : data roadmap + logika + penyimpanan progres

## Deploy ke GitHub Pages
1. Upload semua isi folder ini ke repo (jaga struktur folder).
2. Settings -> Pages -> Branch `main`, folder `/ (root)` -> Save.

## Data progres
Tersimpan di browser (localStorage). Gunakan tab Catatan -> Ekspor JSON untuk backup,
Impor JSON untuk pindah perangkat. Mengubah file di GitHub tidak menghapus progres.

## Simpan otomatis ke GitHub (tab Backup)
1. GitHub -> Settings -> Developer settings -> Personal access tokens -> **Fine-grained tokens** -> Generate.
2. Repository access: **Only select repositories** -> pilih repo ini. Permissions -> **Contents: Read and write**.
3. Buka website -> tab **Backup** -> isi username, nama repo, branch, lokasi file, tempel token -> **Simpan & tes sambungan**.
4. Setelah itu tiap centang/catatan berubah, otomatis jadi commit ke `data/progres-roadmap.json`.
Token hanya disimpan di browser (localStorage), tidak ikut ke repo. Di HP/laptop lain: isi form yang sama, data otomatis ditarik dari GitHub.
