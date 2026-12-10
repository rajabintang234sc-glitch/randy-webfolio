# Pemberitahuan sumber dan hak aset

Paket ini adalah adaptasi frontend dari homepage publik yang diberikan pengguna: **https://www.unbelievablycrap.com/**, diperiksa pada **21 Oktober 2026**. Pencantuman sumber tidak sama dengan pemberian lisensi.

## 1. CSS, engine visual, tekstur, dan model referensi

Halaman sumber mengidentifikasi desainer **Liubomyr Ulytskyi**. Modul CSS/JavaScript homepage, tekstur grain, vektor strip tipografi, serta model figur/kepala/retopologi diambil dari URL publik homepage tersebut untuk mempertahankan struktur visual yang diminta pengguna.

Lokasi sumber:

- `https://www.unbelievablycrap.com/css/`
- `https://www.unbelievablycrap.com/js/`
- `https://www.unbelievablycrap.com/assets/about/`
- `https://www.unbelievablycrap.com/assets/grain/noise.png`
- `https://www.unbelievablycrap.com/assets/tscroll/`

File terkait dalam paket:

- `src/css/` selain `randy.css`;
- `src/js/engine/`;
- `src/assets/about/` selain `logo.js`;
- `src/assets/grain/` dan `src/assets/tscroll/`;
- `src/assets/hero-figure.webp`, sebagai poster hasil render figur referensi.

Tidak ada lisensi terbuka untuk keseluruhan desain/engine/model yang dapat dipastikan hanya dari halaman publik. **Hak tetap pada pemiliknya. Paket ini tidak memberikan klaim hak eksklusif atau izin distribusi komersial atas aset tersebut.** Pastikan izin penggunaan sebelum deployment publik, atau ganti aset/kode yang relevan dengan milik sendiri atau alternatif berlisensi sesuai.

Model figur dan kepala adalah **elemen ilustratif dari referensi**, bukan foto Randy Yudesyaf. Jangan menyebut atau menggunakan ilustrasi ini sebagai identitas biologis/potret terverifikasi Randy.

## 2. Font PP Supply

File `.woff` berasal dari direktori `/fonts/` pada sumber referensi:

- `PPSupplySans-Regular.woff`
- `PPSupplySans-Ultralight.woff`
- `PPSupplyMono-Regular.woff`
- `PPSupplyMono-Ultralight.woff`

Komentar CSS pada sumber menyebutnya sebagai font berlisensi. **Lisensi milik pemilik website referensi tidak diasumsikan berpindah kepada Randy atau penerima paket.** Peroleh lisensi webfont yang sesuai atau ganti deklarasi `@font-face`/`--font-main`/`--font-mono` pada `src/css/base.css` dengan font yang boleh Anda gunakan. Mengganti font dapat mengubah detail ukuran dan pembungkusan teks.

## 3. three.js r159

- Library: three.js **0.159.0** (UMD, dipatok untuk kompatibilitas dengan renderer x-ray).
- Sumber: `https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js`
- Proyek: `https://github.com/mrdoob/three.js`
- Lisensi: **MIT**.
- Teks lisensi lengkap: `src/vendor/THREE-LICENSE.txt`, juga terdapat pada `dist/vendor/`.

Library disimpan lokal dan tidak menggunakan CDN pada runtime. GSAP dan Barba dari halaman asal **tidak diperlukan/disertakan**, karena navigasi versi ini adalah antarbagian dalam satu homepage, bukan perpindahan halaman orang lain.

## 4. Bagian khusus versi Randy

Dibuat untuk adaptasi ini:

- `src/site.config.js`;
- `src/css/randy.css`;
- `src/js/site-content.js`, `site-interactions.js`, dan `boot.js`;
- monogram R pada `assets/logo.svg`, `big-logo.svg`, `favicon.svg`, dan `assets/about/logo.js`;
- struktur mobile/native, dialog kontak, dan penyesuaian konten homepage;
- tooling di `scripts/`, file rebuild, dokumentasi, dan pengujian.

`social-preview.jpg` menyusun copy Randy dengan figur/font referensi; pembatasan hak aset referensi tetap berlaku pada komponen tersebut.

Perubahan kecil pada engine: clock membaca konfigurasi WIB; callback cleanup UI yang merujuk variabel tidak ada diperbaiki; API seek ditambahkan pada cerita untuk navigasi internal; caption/hint dipersonalisasi; sumber three.js ditunjuk ke file lokal; durasi hitung loader diperpendek. Kredit/komentar provenance asli tetap dipertahankan.

## 5. Informasi personal dan karya

- Hanya nama dan relasi Randy sebagai mitra/kolaborator NOMINA yang diberikan pengguna.
- Tautan LinkedIn, Instagram, dan Facebook resmi belum diberikan dan sengaja kosong.
- Tidak ada proyek, review, statistik kinerja, pengalaman bertahun-tahun, atau penghargaan milik pihak lain yang dinyatakan sebagai prestasi Randy.
- Copy sikap/prinsip kolaborasi adalah draf editorial yang perlu disetujui pemilik profil.
- Jangan menghapus pemberitahuan sumber ini ketika mengembangkan ulang paket yang masih menggunakan aset referensi.
