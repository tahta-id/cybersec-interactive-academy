# CyberSec Interactive Academy

Platform pembelajaran keamanan siber berbahasa Indonesia dengan kurikulum tiga
tingkat, 12 modul, simulasi interaktif di peramban, perbandingan kode rentan vs
aman, kuis dengan pembahasan, pelacak progres lokal, dan lab SQL injection
Docker yang terisolasi.

Proyek ini dibangun mengikuti blueprint **CyberSec Interactive Academy — Modul
Lengkap** dengan Next.js App Router, Tailwind CSS, dan MDX.

## Fitur

- **12 modul terstruktur** dalam 3 level: Pemula, Menengah, Mahir.
- **48 soal evaluasi** — empat soal per modul, pembahasan tiap jawaban, syarat
  lulus 100%.
- **Lab SQL injection di peramban** yang membandingkan string interpolation
  dengan parameterized query, sepenuhnya lokal dan memakai data fiktif.
- **CodeDiffViewer** untuk membaca kode rentan dan perbaikannya berdampingan.
- **Checkpoint praktik terkendali per modul** + **referensi resmi dan lanjutan**.
- **Progres lokal** tanpa akun: modul selesai, skor kuis, soal lemah, level
  tuntas, pencapaian, rekomendasi modul berikutnya, dan ekspor progres JSON.
- **Peta jalan kurikulum** tiga tingkat yang terhubung ke dasbor progres.
- **Lab Docker opsional** dengan container non-root, read-only filesystem,
  `cap_drop: ALL`, `no-new-privileges`, dan publish port hanya ke `127.0.0.1`.
- **Pendidikan defensif**: setiap modul menekankan etika, otorisasi, dan scope.

## Tumpukan teknologi

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS 3 |
| Konten | MDX (`@next/mdx`) + `remark-gfm` |
| Ikon | `lucide-react` |
| Font | Fontsource variable: Inter, Space Grotesk, JetBrains Mono |
| Progres | `localStorage` + custom events |
| Lab | Flask 3, SQLite, Gunicorn, Docker Compose |
| Test | Vitest, Playwright, axe-core |

> `package.json` menyatukan PostCSS ke 8.5.x melalui `overrides` agar tidak
> memakai 8.4.31 bawaan Next 15 yang memiliki advisory build-time. Tinjau ulang
> override ini saat menaikkan versi Next.

## Menjalankan proyek

Prasyarat: Node.js 20+ dan npm.

```bash
npm install
npm run dev
```

Buka <http://localhost:3000>.

Build produksi:

```bash
npm run build
npm start
```

## Pengujian

```bash
npm test                 # unit + integration test
npm run test:e2e         # seluruh rute, SEO, kuis, progres, mobile, axe
npm run build            # type checking + production build
npm audit --audit-level=high
```

Install browser Playwright bila perlu:

```bash
npx playwright install chromium
```

Di mesin Windows, `PW_EXECUTABLE_PATH` dapat diarahkan ke Microsoft Edge atau
Chrome yang sudah terpasang. `npm run test:e2e` menjalankan production server
sendiri pada port 3000 atau menggunakan server lokal yang sudah berjalan.

## Struktur proyek

```text
.
├── content/
│   └── modules/              # 12 berkas MDX kurikulum
├── docker-labs/
│   └── sqli-lab/             # Flask + SQLite, Dockerfile, Compose, demo
├── src/
│   ├── app/                  # layout, homepage, /modules, /lab, /progres
│   ├── components/
│   │   ├── home/             # hero, fitur, roadmap, progres
│   │   ├── mdx/              # Callout, CommandBlock, CodeDiffViewer, LabSimulator
│   │   ├── modules/          # browser, kuis, sidebar, dasbor
│   │   ├── site/             # header, footer, brand
│   │   └── ui/               # progress ring, badge, section heading
│   ├── hooks/useProgress.ts
│   ├── lib/
│   │   ├── modules.ts        # metadata 12 modul + 48 soal
│   │   ├── module-resources.ts # praktik + sumber resmi per modul
│   │   ├── progress.ts       # baca/tulis localStorage
│   │   └── utils.ts
│   └── mdx-components.tsx    # registri komponen MDX
├── scripts/
│   └── build-pages.mjs       # build static export untuk GitHub Pages
└── next.config.mjs
```

## Kurikulum

### Level 1 — Pemula

1. CIA Triad, Threat Modeling & Etika Legal
2. Jaringan & Protokol Web: TCP/IP, DNS, TLS
3. Linux Hardening & Manajemen Akses
4. Kriptografi Terapan: Hash, Enkripsi & Kata Sandi

### Level 2 — Menengah

5. Reconnaissance & Vulnerability Scanning
6. Injection Flaws: SQLi & Command Injection
7. Client-Side Security: XSS, CSRF & CORS
8. Broken Access Control & API Security

### Level 3 — Mahir

9. Privilege Escalation & Container Security
10. Threat Hunting & SIEM Detection dengan Sigma
11. Incident Response & Digital Forensics
12. DevSecOps & Keamanan AI/LLM

## Lab Docker

Lab SQL injection berada di [`docker-labs/sqli-lab`](docker-labs/sqli-lab).
Panduan lengkap tersedia di halaman `/lab` dan README folder tersebut.

```bash
cd docker-labs/sqli-lab
docker compose up -d --build
python demo.py
docker compose down
```

Antarmuka lab: <http://127.0.0.1:5000>. Container hanya mendengarkan loopback,
berjalan sebagai UID 10001, memakai filesystem read-only, dan membuang seluruh
Linux capability. Database disimpan di tmpfs sehingga hilang saat container
dihentikan.

> Lab ini berisi endpoint yang sengaja rentan. Jangan pernah mengeksposnya ke
> jaringan publik atau memakai polanya di aplikasi nyata.

## Menulis modul baru

1. Tambahkan metadata modul dan soal pada `src/lib/modules.ts`.
2. Buat berkas MDX di `content/modules/` dengan slug yang sama.
3. Daftarkan komponen MDX pada `src/app/modules/[slug]/page.tsx` di
   `MODULE_CONTENT`.
4. Update checkpoint praktik + referensi pada `src/lib/module-resources.ts`.
5. Gunakan komponen yang sudah tersedia:

```mdx
<Callout type="warning" title="Etika">
  Uji hanya sistem milik sendiri atau yang memiliki izin tertulis.
</Callout>

<CommandBlock title="terminal" code={`$ docker compose up -d`} />

<CodeDiffViewer
  title="Perbandingan"
  vulnerable={{ filename: "app.py", language: "python", code: `...` }}
  secure={{ filename: "app.py", language: "python", code: `...` }}
/>
```

## Progres & privasi

Progres disimpan di `localStorage` dengan kunci
`cybersec-academy:progress:v1`. Tidak ada backend, akun, cookie pelacak, atau
pengiriman data ke server. Membersihkan data situs atau memakai mode privat akan
mengulang progres dari awal.

Progres mencakup modul selesai, skor, percobaan kuis, hitungan soal yang pernah
salah, pencapaian, dan rekomendasi. Format v1 membaca data lama dengan field
baru kosong. **Ekspor progres JSON** membuat salinan lokal; tidak ada sinkronisasi
cloud otomatis atau sertifikat terverifikasi eksternal.

## Deployment

Situs live: **<https://tahta-id.github.io/cybersec-interactive-academy/>**

### GitHub Pages

Repositori memakai static export Next.js dengan `basePath`
`/cybersec-interactive-academy` dan branch publikasi `gh-pages`.

```bash
npm run deploy:pages
```

Perintah tersebut membangun situs ke folder `out`, menambahkan `.nojekyll`, lalu
mendorong hasilnya ke branch `gh-pages`. Skrip juga mengisi
`NEXT_PUBLIC_SITE_URL` dan `GITHUB_REPOSITORY` secara otomatis dari remote Git.

### Server Next.js

Untuk menjalankan versi server biasa:

```bash
npm run build
npm start
```

Setel `NEXT_PUBLIC_SITE_URL` (lihat `.env.example`) ke URL publik agar canonical,
Open Graph, dan `sitemap.xml` memakai alamat yang benar. Tanpa variabel itu,
nilai fallback adalah `http://localhost:3000`.

### Security headers

- Meta CSP + `Referrer-Policy` di layout melindungi baseline, termasuk GitHub Pages.
- **Vercel**: `vercel.json`
- **Netlify**: `netlify.toml`
- **Cloudflare Pages / Netlify `_headers`**: `public/_headers`
- Konfigurasi tersebut menambahkan CSP HTTP, `frame-ancestors`, `X-Frame-Options`,
  `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`,
  `Cross-Origin-*`, dan HSTS. Periksa ulang CSP sebelum menambah embed/script eksternal.
- **GitHub Pages tidak menerima custom HTTP header.** Situs live di GitHub Pages
  memiliki proteksi baseline, tetapi header HTTP tambahan memerlukan Vercel,
  Netlify, Cloudflare, CDN, atau reverse proxy. Jangan menganggap `_headers`
  diterapkan oleh GitHub Pages.

Lab Docker sebaiknya **tidak** di-deploy bersama situs publik. Jalankan hanya di
mesin lokal untuk pembelajaran.

## Kontribusi, keamanan, dan lisensi

- Panduan kontribusi: [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md)
- Pelaporan kerentanan: [`.github/SECURITY.md`](.github/SECURITY.md); jangan
  membuka public issue untuk kerentanan. Kerentanan SQLi pada endpoint yang
  disengaja rentan hanya untuk skenario pembelajaran lokal.
- **Lisensi:** kode dan konten orisinal proyek dirilis di bawah
  [MIT License](LICENSE). Sumber eksternal dan blueprint pihak ketiga tetap
  mengikuti lisensi pemiliknya dan tidak dipublikasikan ulang di repo.

## Etika & hukum

Seluruh materi ditujukan untuk pertahanan siber. Menguji sistem tanpa otorisasi
tertulis dapat melanggar hukum, termasuk ketentuan akses tanpa hak dalam UU ITE
di Indonesia. Jika menemukan kerentanan pada sistem pihak lain, ikuti kebijakan
responsible disclosure dan jangan mengakses data melebihi yang diperlukan untuk
membuktikan temuan.
