# Randy’s Webfolio

**Good ideas. Go live.**  
A personal webfolio for **Randy Yudesyaf**, a **NOMINA partner / collaborator**, with casual agency-style English copy focused on event management, live experiences, interfaces, and systems.

The copy describes interests and an approach to collaboration. It does not invent client projects, event credits, engineering credentials, or an ownership/employment role at NOMINA.

Referensi yang diberikan: <https://www.unbelievablycrap.com/>  
Tanggal pengamatan: **21 Oktober 2026**.

## Mulai cepat

Paket ZIP sudah menyertakan **`dist/` siap dijalankan**, sumber yang bisa diedit, semua aset yang digunakan, dan skrip rebuild. Tidak ada framework, CDN, database, atau instalasi paket npm tambahan.

**Kebutuhan untuk development / rebuild:** Node.js 18 atau lebih baru, beserta npm.

```bash
# Ekstrak ZIP, lalu masuk ke folder proyek.
cd randy-webfolio

# Tampilkan source di browser. Server menerima host preview dan bind 0.0.0.0.
npm run dev
# http://localhost:3000
```

Untuk memeriksa hasil build:

```bash
npm run build
npm run preview
# http://localhost:4173
```

> `localhost` di atas hanya alamat untuk browser pada komputer Anda sendiri. Pada lingkungan preview ter-host, gunakan URL preview yang disediakan platform. Kode halaman tidak memanggil localhost atau layanan backend.

## Yang harus Anda isi sebelum publikasi

### 1. Tautan sosial resmi

Buka **`src/site.config.js`** dan isi URL sebenarnya:

```js
primarySocial: 'linkedin',
socials: {
  linkedin: '',  // Isi URL profil LinkedIn resmi Randy.
  instagram: '', // Isi URL profil Instagram resmi Randy.
  facebook: ''   // Isi URL profil Facebook resmi Randy.
},
```

- Nama “Randy Yudesyaf” tidak digunakan untuk menebak username atau URL.
- Saat URL utama terisi, tombol **Contact Me** langsung membuka profil tersebut pada tab baru.
- Jika URL utama kosong tetapi kanal lain tersedia, CTA memakai kanal pertama yang valid.
- Jika semuanya masih kosong, CTA membuka **dialog kontak** dengan status **“Link not added yet”** untuk masing-masing kanal. Ini bukan form pengiriman pesan dan tidak mengklaim pesan telah terkirim.
- Tombol **Copy Randy’s name** tersedia sebagai tindakan lokal, dengan penanganan jika clipboard ditolak browser.
- URL harus menggunakan `https://`. Link yang tidak valid tidak dibuka.

### 2. Profil dan copy

File yang sama mengatur bahasa (`language`), nama, brand, judul dua baris, deskripsi, cerita, label panel, caption scene, dan konteks NOMINA. Bagian `journey` mengatur cerita mobile; `contact.lines` mengatur judul footer desktop/mobile; pesan status kontak juga berasal dari `contact`.

```js
hero: {
  title: ['Good ideas.', 'Go live.'],
  description: 'Tulis deskripsi singkat yang sudah Anda verifikasi di sini.',
  cta: 'Contact Me'
},
```

Status kolaborator berasal dari pilihan pengguna. **Tidak ada jabatan khusus, tahun pengalaman, proyek klien, logo klien, atau penghargaan yang dikarang.** Copy perjalanan dan prinsip kolaborasi merupakan draf editorial untuk ditinjau Randy, bukan hasil verifikasi profil LinkedIn.

### 3. Hak aset dan gambar

Baca **[ASSET-NOTICES.md](ASSET-NOTICES.md)** sebelum deployment publik, terutama untuk model figur dan font komersial yang terlihat pada sumber referensi. Aset yang dapat diunduh publik **tidak otomatis bebas lisensi**.

Figur pada halaman adalah **ilustrasi visual dari referensi, bukan foto atau representasi terverifikasi Randy**. Ganti dengan aset milik sendiri atau berlisensi bila diperlukan. Monogram R pada SVG dan mesh kecil telah dibuat khusus untuk versi ini.

### 4. Metadata domain

Edit `<head>` pada `src/index.html` setelah domain final tersedia:

- Set `og:url` ke URL produksi.
- Ganti `og:image` menjadi URL **absolut** menuju `assets/social-preview.jpg` di domain tersebut.
- Sesuaikan judul dan deskripsi jika positioning profesional berubah.

Jangan mencantumkan domain atau identitas akun yang belum Anda pastikan.

## Rebuild satu perintah

```bash
npm run rebuild
```

Atau jalankan:

```bash
# macOS / Linux
sh rebuild.sh

# Windows
rebuild.cmd
```

Urutannya:

1. `build` — menyalin seluruh `src/` ke `dist/`, tanpa minifikasi yang menyulitkan edit.
2. `verify` — memeriksa sintaks JavaScript, referensi file lokal, dan URL sosial.
3. `standalone` — menghasilkan satu HTML mandiri dengan CSS, font, gambar, library, dan model tertanam.
4. `package` — menghasilkan ZIP yang mencakup **source + dist + dokumentasi + skrip**.

Hasil tambahan berada di:

```text
releases/
├── Randy-Webfolio-preview.html
└── Randy-Webfolio.zip
```

Folder `releases/` tidak dimasukkan lagi ke dalam ZIP agar paket tidak membungkus dirinya sendiri. Tidak perlu menjalankan `npm install` untuk build ini: seluruh tooling memakai modul bawaan Node.js.

## Struktur proyek

```text
randy-webfolio/
├── README.md
├── ASSET-NOTICES.md
├── package.json
├── rebuild.sh
├── rebuild.cmd
├── src/
│   ├── index.html              # Struktur scene desktop, mobile, dan dialog
│   ├── site.config.js          # Satu tempat untuk copy dan URL sosial
│   ├── css/
│   │   ├── randy.css           # Personalisasi, hero, mobile, aksesibilitas
│   │   ├── base.css            # Font, token, reset
│   │   └── ...                 # Panel, figur, footer, loader, transisi
│   ├── js/
│   │   ├── site-content.js     # Mengisi dua layout dari konfigurasi
│   │   ├── site-interactions.js # Kontak, dialog, navigasi, keyboard
│   │   ├── boot.js             # Pemilihan mode dan lazy-load mesh desktop
│   │   └── engine/             # Modul visual homepage referensi
│   ├── assets/
│   │   ├── about/              # Mesh JS terkuantisasi dan monogram 3D
│   │   ├── grain/              # Tekstur noise lokal
│   │   ├── tscroll/            # Vektor dekoratif strip tipografi
│   │   ├── hero-figure.webp    # Poster ringan untuk ponsel/fallback
│   │   ├── logo.svg
│   │   ├── big-logo.svg
│   │   ├── favicon.svg
│   │   └── social-preview.jpg  # Kartu berbagi 1200 × 630
│   ├── fonts/                 # Font lokal; lihat pemberitahuan lisensi
│   └── vendor/                # three.js r159 + lisensi MIT
├── scripts/
│   ├── build.mjs
│   ├── serve.mjs
│   ├── verify.mjs
│   ├── standalone.mjs
│   └── archive.mjs
├── tests/
│   ├── browser-smoke.py       # UI, copy Inggris, mobile, dan kontak
│   └── standalone-smoke.py    # HTML offline, iframe sandbox, payload vendor
├── checks/                    # Hasil pemeriksaan paket ini
├── docs/REFERENCE.md
└── dist/                      # Hasil build, disertakan di ZIP
```

## Apa yang dipertahankan dan apa yang berubah?

### Desktop

Homepage referensi menggunakan scene tetap satu layar, bukan landing page dengan navbar di atas. Versi ini mempertahankan:

- renderer figur 3D, gerak pointer, serta cerita yang mengalir di kedua sisi figur;
- HUD di kiri, ticker dan panel mikro di kanan, koordinat dekoratif, indikator progres;
- navigasi bawah dan jam;
- scene hitam → putih → merah, strip tipografi, caption, dan bentuk elips pada footer;
- font, jarak, shader, dan CSS inti yang tersedia dari homepage sumber.

Personalisasi dibatasi pada konteks Randy, monogram, CTA, metadata, dan lapisan hero yang dibutuhkan brief. Penghargaan milik desainer referensi telah diganti dengan panel tentang Randy dan kolaborasi NOMINA.

**Ini bukan klaim salinan pixel-identical tanpa perubahan.** Ada penambahan hero/CTA yang diminta, isi teks berbeda, tautan kini menuju bagian homepage sendiri, dan versi mobile sengaja berbeda dari layar blokir asli. Detail perbedaan ada di [docs/REFERENCE.md](docs/REFERENCE.md).

### Mobile dan aksesibilitas

Sumber asli menampilkan layar “best viewed with a desktop” pada lebar ≤720 px. Agar memenuhi permintaan website mobile yang bisa digunakan, versi ini menggantinya dengan:

- scroll native;
- isi personal yang sama;
- palet, tipografi, figur, dan elips footer yang konsisten dengan desktop;
- poster WebP ringan, tanpa mengunduh model WebGL;
- navigasi bawah yang bisa disentuh;
- dialog kontak dengan label aksesibel, focus trap bawaan `<dialog>`, Escape, dan pengembalian fokus;
- mode ringan saat `prefers-reduced-motion: reduce`, `?lite`, atau WebGL tidak tersedia.

## Navigasi dan shortcut

| Kontrol | Tujuan |
|---|---|
| INDEX | Pembuka Randy |
| APPROACH / Meet Randy | Cerita di sekitar figur |
| NOMINA | Konteks kolaborasi pada scene putih |
| CONTACT pada nav desktop | Scene footer merah |
| Contact Me | Profil sosial utama atau dialog saat belum diisi |
| Home / End, desktop | Adegan awal / footer |
| Panah atas/bawah atau Space, desktop | Scroll rantai adegan |
| Escape dalam dialog | Tutup dan kembalikan fokus |

Parameter berguna:

```text
/?skip       Lewati pembuka desktop.
/?lite       Pakai layout scroll-native tanpa scene berat.
/#journey    Langsung ke cerita, setelah engine siap.
/#nomina     Langsung ke kolaborasi.
/#contact    Langsung ke footer.
```

## Pengujian

```bash
npm run build
npm run verify
```

Laporan otomatis ada pada `checks/static-report.json`. Pengujian browser dirangkum dalam `checks/browser-report.json`; pengujian HTML mandiri tanpa jaringan dan pada iframe sandbox ada pada `checks/preview-report.json`.

Paket ini melewati 12 skenario browser: desktop 1440×900, navigasi adegan dan kontak, empat ukuran mobile/touch (320×740, 390×844, 720×1024, 844×390), reduced motion, fallback tanpa JavaScript berbahasa Inggris, pengikatan URL sosial lewat fixture, serta preview mandiri desktop/mobile offline. Copy Inggris, heading bersama, label aksesibilitas, dan status kontak ikut diperiksa. Pada pemeriksaan tersebut tidak ada error JavaScript, file runtime yang gagal dimuat, atau permintaan HTTP eksternal. Sembilan dependency tertanam pada preview juga dibandingkan dengan sumber `dist/`. Ini bukan pengujian pixel-diff dan bukan jaminan untuk semua GPU/browser. Mode native juga digunakan untuk perangkat pointer-coarse dengan lebar hingga 1024 px.

Uji browser opsional memerlukan Python dan Playwright:

```bash
python -m pip install playwright
python -m playwright install chromium
# Pastikan npm run dev sedang berjalan pada terminal lain.
python tests/browser-smoke.py --url http://127.0.0.1:3000

# Offline/sandbox: tidak membutuhkan server, tetapi preview perlu dibuat lebih dulu.
npm run build
npm run standalone
python tests/standalone-smoke.py
```

Render WebGL pada browser headless dengan software GPU dapat jauh lebih lambat daripada browser desktop dengan hardware acceleration. Peringatan deprecation UMD three.js r159 berasal dari engine referensi; library dipatok agar kompatibel, tidak diambil dari CDN, dan lisensinya ikut disertakan.

## Deployment

1. Jalankan `npm run rebuild` setelah selesai mengedit `src/`.
2. Unggah **isi folder `dist/`** ke static hosting pilihan Anda.
3. Tidak perlu backend, variabel rahasia, atau konfigurasi API.
4. Gunakan HTTPS, isi URL sosial resmi, dan selesaikan pemeriksaan hak aset terlebih dahulu.

`dist/index.html` juga dapat dibuka langsung pada browser modern. Untuk pratinjau satu file tanpa jaringan, gunakan hasil `npm run standalone`. Pada viewer yang melarang navigasi eksternal, link sosial mungkin hanya berfungsi setelah file dibuka di browser biasa.

## Pengembangan berikutnya

- Mulai dari `site.config.js` untuk konten, dan `css/randy.css` untuk perubahan tampilan.
- Pertahankan ID `aboutRoot`, `aboutStage`, `aboutColumn`, `aboutFigure`, dan `maskBody`: engine menggunakannya sebagai kait interaksi.
- Tidak ada file proyek/galeri milik desainer referensi yang dipresentasikan sebagai karya Randy.
- Untuk menambah portofolio nyata, gunakan dokumentasi dan aset proyek yang sudah Anda verifikasi, bukan contoh dari website referensi.
- Untuk referensi URL berikutnya, inspeksi struktur/aset perlu dilakukan kembali; paket ini tidak mengirim URL ke layanan otomatis atau menyimpan akses ke akun Anda.
