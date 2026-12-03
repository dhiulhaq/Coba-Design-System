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
