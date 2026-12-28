# IT Support Akademi Garuda — Functional Hi-Fi Prototype (Customer Service CS01–CS09)

Functional Hi-Fi Prototype berbasis **HTML, CSS, dan JavaScript murni** (tanpa database/backend) untuk pengujian **UCP 3 Prototyping & UX Testing** — Peran **Customer Service (UX Designer 1 — Sukma Hawa Iza Ghazali / 20240140148)**.

## Struktur Project (Sesuai Buku Tutorial Praktikum)
```text
it-support-cs-prototype/
├── index.html          # Struktur antarmuka utama (siap integrasi Microsoft Clarity)
├── style.css           # Design system tokens (Blue 50–900, Grey 50–900, Inter, Semantic colors)
├── script.js           # Logika interaktif penuh CS01–CS09 + data dummy + localStorage
├── README.md           # Dokumentasi tujuan prototype & panduan menjalankan
├── .gitignore          # Mengabaikan file sistem (.DS_Store, Thumbs.db)
└── assets/
    └── foto_wifi_perpustakaan.jpg
```

## Cakupan Fitur Sesuai SRS (CS01–CS09)
- **CS01–CS02 (`Complaint Messages`)**: Melihat pesan keluhan (`Unread`/`Read`), preview & unduh lampiran foto, membalas pesan secara kronologis (status `Unread` otomatis menjadi `Read` hanya setelah dibalas).
- **CS03**: Mengkategorikan keluhan (`Network & Infrastructure`, `Information Systems & Applications`, `Hardware`, `Account & Access`, `Technical Services & Support`, `Guidance`).
- **CS04**: Menandai keluhan selesai (`Mark as Done` terkunci sampai kategori dipilih, pesan dibalas, dan solusi diisi/disalin dari `Previous Solutions`); keluhan & solusi tersimpan permanen di riwayat.
- **CS05**: Membuat tiket eskalasi langsung dari halaman Pesan Keluhan (`+ Create Ticket`), mengirim kartu kode tiket (`NI-12`) ke percakapan, dan memperbarui catatan (`Update Ticket Details`).
- **CS06 (`Complaint Tickets`)**: Melihat tiket `Unassigned` dan menugaskan ke Staff IT berdasarkan label `Recommended` (keahlian) dan warna beban kerja (*Active Tickets*).
- **CS07 (`Monitor Progress`)**: Memantau daftar tiket yang sudah di-assign lengkap dengan umur tiket (hari kerja: `New`, `Normal`, `Aged`), progres kronologis terbaru di atas, serta fitur **`Remind IT Staff`** & **`Reminder History`** (expand/collapse).
- **CS08**: Menghubungi pelapor (`Contact Reporter`) pada tiket `Resolved`, menerima konfirmasi pelapor, dan menyelesaikan tiket menjadi `Done` (*Selesai by client*).
- **CS09 (`Previous Solutions`)**: Pencarian cepat solusi keluhan terdahulu berdasarkan kata kunci & kategori, tombol `Copy Solution`, serta referensi Staff IT penyelesai.

## Cara Menjalankan & Reset Data Uji
1. Buka `index.html` langsung di browser (Chrome/Edge/Firefox) atau akses URL live (GitHub Pages / Vercel).
2. Untuk mengulang sesi antar-tester (Tester 1, 2, 3), klik profil **`CS Iza`** di pojok kanan atas → **`Reset Data Demo (Uji Ulang Tester)`**.

## Integrasi UX Testing (Microsoft Clarity / Maze)
- **Microsoft Clarity (untuk web HTML/CSS/JS)**: buka `index.html`, hapus tanda komentar pada blok `<!-- Microsoft Clarity -->` di dalam `<head>`, lalu ganti `YOUR_CLARITY_PROJECT_ID` dengan Project ID dari dashboard Clarity.
- **Maze (untuk Figma Prototype)**: gunakan link *Figma Prototype* dengan *Flow Starting Point* sesuai `Panduan Menggunakan Maze.pdf`.
