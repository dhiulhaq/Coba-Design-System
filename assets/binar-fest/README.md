# Binar Fest 2026

Aset identitas **Binar Fest**: class meeting dan pentas kelas Binar Sunnah School, 21–23 Desember 2026.

![Logo Binar Fest](logo/binar-fest-logo.png)

## Isi folder

```
binar-fest/
├── logo/
│   ├── binar-fest-logo.svg          # Logo utama: Binar navy, Fest amber, 2026 navy (transparan)
│   ├── binar-fest-logo-putih.svg    # Untuk latar gelap: Binar dan 2026 putih (transparan)
│   ├── binar-fest-logo-navy-bg.svg  # Versi putih dengan latar navy
│   └── *.png                        # Preview
├── sertifikat/                      # Sertifikat A4 landscape (PNG + PDF siap cetak)
├── instastory/                      # Frame Instagram Story 1080×1920 dengan jendela foto transparan
└── logo-animation/                  # Sumber animasi logo (Motion)
    ├── film.json                    # Judul dan skrip film
    └── modules/
        ├── scenes.json              # Pengaturan: 1920×1080, 60 fps, 6 detik, latar transparan
        ├── shared.js                # Vektor logo per huruf + partikel kilau
        ├── scene-reveal.js          # Gerakan adegan "Logo reveal"
        ├── score.js                 # Musik dan efek suara
        └── base.css                 # Warna adegan
```

## Logo

Logo digambar oleh tim, lalu dilacak menjadi vektor per huruf. Semua SVG berupa **path**, tanpa font, jadi aman dibuka di Illustrator, Figma, atau Inkscape dan dikirim ke percetakan.

| Bagian | Warna |
|---|---|
| "Binar", "2026" | Navy `#2A3B8B` (atau putih di latar gelap) |
| "Fest", bintang, sinar | Amber `#F8A012` |

Aturan pakai:
- Bintang di atas huruf i adalah bagian dari logo. Jangan dihapus atau diganti warnanya.
- Di latar navy atau foto gelap, pakai `binar-fest-logo-putih.svg`.
- Jangan memasang logo di atas latar oranye atau amber, karena "Fest" akan hilang.

## Animasi logo

Animasi 6 detik berlatar transparan:
1. Bintang amber berkelip besar di tengah, lalu melengkung ke atas huruf i.
2. Huruf "Binar" jatuh satu per satu dan memantul.
3. "Fest" meletup muncul.
4. "2026" naik masuk.
5. Tiga sinar memancar dari bintang, dengan partikel berkilau di sekitarnya.

Animasinya diiringi musik ringan (marimba, glockenspiel, dan efek "pop").

**Membuka dan mengekspor:** animasi ini dibuat dengan Claude (Motion), dan versi yang bisa diputar ada di artifact pemiliknya. Untuk mendapatkan file video, buka artifact tersebut dan tekan **panah unduh (Export)**:
- **MOV**: tetap transparan, untuk ditumpuk di atas video lain (intro atau overlay).
- **MP4 / GIF**: untuk diunggah langsung.

File di `logo-animation/` adalah sumbernya, untuk arsip dan untuk diubah lewat Claude. Folder ini tidak berisi file video.

## Sertifikat

![Sertifikat Binar Fest](sertifikat/preview.png)

Sertifikat **A4 landscape** (297×210 mm), dibangun ulang dari desain **Sertifikat Tahfidz** Binar Sunnah (dari Illustrator) dengan ukuran yang sama persis:
- **Bingkai:** bingkai navy, bintang amber di keempat sudut, panel putih bersudut membulat dengan garis amber tipis, dan badge logo Binar Sunnah di tengah bawah.
- **Logo Binar Fest** di atas judul.
- **Isi:** judul melengkung, nomor sertifikat dalam pill amber, nama santri berwarna amber miring, kalimat isi, dan dua tanda tangan.
- **Font:** Poppins, sama dengan sertifikat aslinya.

Cara pakai:
1. Buka `sertifikat/Sertifikat Binar Fest.html`, lalu ubah objek `DATA`:
   - `judul`, `nomor`, `nama`
   - `isi`: kalimat prestasi, misalnya juara berapa dan lomba apa
   - `ttdKiri` dan `ttdKanan`: jabatan dan nama penandatangan
2. Ekspor:
   ```bash
   node export.js sertifikat-nama-santri
   ```
   Hasilnya `sertifikat-nama-santri.png` dan `sertifikat-nama-santri.pdf` (A4, siap cetak).

Hasil ekspor berisi nama santri, jadi di-ignore Git dan tidak ikut ter-commit.

## Frame Instastory

| Frame (jendela transparan) | Contoh dengan placeholder |
|---|---|
| ![Frame](instastory/frame-binar-fest.png) | ![Preview](instastory/preview.png) |

Frame **1080×1920** (Instagram Story):
- **Atas:** logo Binar Fest.
- **Tengah:** jendela foto transparan bersudut membulat, dengan garis tepi amber.
- **Stiker "Aku ikut Binar Fest!"** di pojok kiri bawah foto.
- **Bawah:** tagline, tanggal dan tempat, serta pill @binarsunnahschool.

Cara pakai:
- **Paling mudah:** pakai `instastory/frame-binar-fest.png` di Canva, CapCut, atau aplikasi edit foto. Taruh foto di lapisan bawah dan frame di atasnya. Area fotonya ada di x 60–1020 dan y 400–1580 (960×1180 px).
- **Lewat skrip:** taruh foto di folder `instastory/`, lalu jalankan:
  ```bash
  node export.js foto-kamu.jpg
  ```
  Hasilnya `story-binar-fest.png`, siap diunggah ke Story.

Foto dan hasil story di-ignore Git. Untuk foto santri, utamakan foto dari belakang atau samping, dan pastikan sudah ada izin orang tua.
