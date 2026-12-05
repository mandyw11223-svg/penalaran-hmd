# Website Divisi Penalaran — HMD Teknologi Pendidikan

Website profil Divisi Penalaran HMD Teknologi Pendidikan (PSDM Akademik, Learning & Development, dan Quality Control internal). Tampilan, warna, dan komponen mengikuti template sebelumnya, dengan palet Ocean, Midnight, Sky, Sun, dan Sand.

## Struktur Folder
```text
web-divisi-penalaran-hmd-tp/
├── index.html          # Semua halaman (Beranda, Tentang, Profil, Program Kerja, Agenda, Layanan)
├── css/style.css       # Warna (variabel di :root), layout, dan komponen
├── js/main.js          # Perpindahan halaman, tab Profil, popup proker, menu mobile
├── assets/img/         # Gambar hero dan kartu proker (placeholder SVG)
└── README.md
```

## Cara Menjalankan di VS Code
1. Ekstrak file `.zip`, lalu buka folder `web-divisi-penalaran-hmd-tp` di Visual Studio Code.
2. Pasang ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html`, pilih **Open with Live Server**.
4. Perlu internet saat dibuka, karena font dan ikon dimuat dari CDN.

## Yang Perlu Kamu Isi
- **Profil (Demisioner dan Anggota Aktif):** cari `id="tab-demisioner"` dan `id="tab-aktif"` di `index.html`, lalu ganti kotak `.tab-empty` dengan kartu pengurus.
- **Foto hero dan proker:** ganti file di `assets/img/` (tetap pakai nama yang sama, atau ubah `src` di `index.html`).
- **Kontak di footer:** email dan Instagram di `index.html` masih tertulis seperti template (`hmjtepfip@u,.ac.id` dan `@hmdtep um`), tolong dikoreksi.

## Mengubah Warna
Semua warna utama ada di bagian `:root` pada `css/style.css`:
`--primary` (Ocean `#003087`), `--primary-dark` (Midnight `#00205B`), `--primary-light` (Sky `#307FE2`), `--accent` (Sun `#F2A900`).
