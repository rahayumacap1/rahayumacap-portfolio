# Portofolio Rahayu Macap

React + Vite + Tailwind CSS, Motion (animasi), Lenis (smooth scroll), Lucide (ikon). Animasi mengikuti pengaturan "kurangi gerak" di perangkat dan bisa diubah lewat tombol di pojok kanan bawah. Butuh Node.js 20.19+ atau 22.12+.

    npm install
    npm run dev       # pengembangan
    npm run build     # hasil siap hosting di folder dist/

## Mengubah konten
| Berkas | Isi |
|---|---|
| src/data/profile.js | nama, judul, profil, foto, kontak (GitHub masih kosong) |
| src/data/experience.js | pendidikan, kerja, organisasi |
| src/data/skills.js | hard/soft skills, tools, fokus |
| src/data/projects.js | proyek, gambar, tautan |
| src/data/certificates.js | sertifikat (masih placeholder) |

Gambar ada di `public/images/`. Untuk proyek tanpa gambar, taruh file di sana lalu isi
`cover: 'images/nama.webp'` dan `galleries` pada proyek tersebut.
