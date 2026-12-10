# Catatan referensi dan cakupan adaptasi

**URL:** https://www.unbelievablycrap.com/  
**Diakses:** 21 Oktober 2026  
**Cakupan:** homepage, bukan seluruh situs multipage.

## Hasil inspeksi

Homepage publik adalah pengalaman fullscreen dengan virtual scroll. Pada desktop, struktur utamanya:

1. Intro hitam dengan label-label mikro, indikator persentase, dan sapuan merah.
2. Figur 3D di tengah; cerita naik dan membentuk dua sisi mengikuti siluet.
3. HUD/peta pointer di kiri atas, panel kecil dan progress di kiri bawah, ticker dan daftar konteks di kanan atas, navigasi pada dasar viewport.
4. Peralihan ke scene putih: kepala abstrak besar, monogram, strip tipografi bolak-balik, daftar kata, dan caption.
5. Scene footer merah, judul tiga baris, bentuk elips hitam, navigasi, dan kanal kontak.

Source homepage tersedia sebagai HTML/CSS/JavaScript biasa, ditambah mesh terkuantisasi dalam file JS dan font lokal. Renderer figur utamanya menggunakan WebGL; lapisan x-ray memakai three.js.

**Mobile asli ≤720 px diblokir dengan layar merah bertuliskan “the crap experience is best viewed with a desktop”.** Karena brief meminta halaman mobile yang tetap dapat digunakan, blokir ini tidak dipertahankan.

## Matriks implementasi

| Bagian | Perlakuan |
|---|---|
| CSS inti dan posisi figur desktop | Dipertahankan dari homepage publik |
| HUD, ticker, progres, navigasi bawah | Struktur dan gaya inti dipertahankan |
| Shader dan interaksi figur | Engine yang sama, bukan gambar tiruan statis pada desktop |
| Scene hitam/putih/merah | Dipertahankan, termasuk transisi sobek dan elips footer |
| Nama/cerita/CTA | Randy / NOMINA / Contact Me; copy Inggris bergaya agensi santai, dengan fokus event management dan minat pada interface/system technology |
| Daftar penghargaan referensi | Diganti panel konteks, tidak diklaim sebagai prestasi Randy |
| Hero copy di samping figur | Ditambahkan sebagai lapisan konten untuk memenuhi brief |
| Logo | Monogram R baru pada slot logo yang sama |
| Link /work, /gallery, /404 | Menjadi navigasi adegan homepage Randy, bukan salinan halaman lain |
| Email dan profil desainer asli | Dihapus dari UI dan tujuan kontak |
| Mobile | Layout native responsif, tanpa gate atau mesh berat |
| Reduced motion / WebGL ditolak | Layout native, tidak meninggalkan canvas kosong |
| Font/aset runtime | Lokal, dengan catatan hak pada ASSET-NOTICES.md |
| Library | three.js dipatok dan lokal; GSAP/Barba tidak diperlukan |

## Perbedaan yang disengaja

Permintaan “tidak ada perbedaan UI/UX sama sekali” tidak dapat sekaligus diterapkan pada blokir mobile asli dan permintaan halaman mobile yang dapat digunakan. Karena itu:

- Desktop mempertahankan engine dan struktur visual sumber, tetapi copy/brand/hero/CTA disesuaikan.
- Mobile mempertahankan bahasa visual, bukan layar penolakan perangkat.
- Link kontak belum menuju akun tertentu karena URL resmi belum tersedia.
- Penghargaan dan karya orang lain tidak ditampilkan sebagai milik Randy.
- Panjang cerita dan teks mengubah jumlah scroll/pembungkusan; ini konsekuensi personalisasi konten.
- Tidak ada klaim pengujian pixel-diff otomatis atau kesamaan 100% pada setiap frame animasi/perangkat. Screenshot animasi dapat berbeda karena pose, waktu, dan pointer.

## Lokasi personalisasi

- Isi: `src/site.config.js`
- Struktur HTML: `src/index.html`
- Gaya tambahan: `src/css/randy.css`
- Navigasi/contact: `src/js/site-interactions.js`
- Pilihan mode, lazy load: `src/js/boot.js`

ID dan urutan dependency engine dijaga agar modul figur/scroll tetap kompatibel. Sebaiknya tambahkan perubahan baru pada lapisan personalisasi alih-alih mengubah seluruh engine sekaligus.
