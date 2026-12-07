# Kontribusi

Terima kasih sudah membantu meningkatkan CyberSec Interactive Academy. Kontribusi
diarahkan untuk pendidikan keamanan defensif, akurasi, aksesibilitas, dan
kemudahan pemeliharaan.

## Persiapan

```bash
npm ci
npx playwright install chromium
npm run dev
```

Pada sistem yang belum memiliki dependency OS Playwright, jalankan
`npx playwright install-deps chromium` bila memiliki izin administrator. Untuk
menggunakan browser Edge/Chrome lokal, set `PW_EXECUTABLE_PATH`.

## Pemeriksaan

```bash
npm test
npm run test:e2e
npm run build
npm audit --audit-level=high
```

Sebelum membuka pull request:

- Jalankan test baru untuk perubahan; test harus benar-benar gagal jika perilaku rusak.
- Gunakan sumber resmi untuk klaim teknis dan periksa versi serta tanggal rujukan.
- Pastikan contoh serangan hanya diarahkan ke lab sendiri atau sistem berizin.
- Gunakan data karangan; jangan commit secrets, progress pengguna, log insiden, atau PDF sumber pribadi.
- Pertahankan bahasa Indonesia, framing defensif, keyboard accessibility, contrast, dan responsif.
- Jangan mengurangi syarat kuis, kontrol keamanan, atau test untuk membuat check lulus.

## Konten modul

1. Update metadata dan empat soal + pembahasan di `src/lib/modules.ts`.
2. Edit MDX di `content/modules/` dengan slug yang sama.
3. Update `src/lib/module-resources.ts` untuk checkpoint praktik + referensi terkait.
4. Pastikan checklist praktik aman, reversible, dan tidak mengajak scan target pihak lain.

## Deploy

Deployment GitHub Pages dilakukan otomatis oleh
`.github/workflows/deploy-pages.yml` pada push ke `main`. Pipeline menjalankan
unit test, production build, Playwright + axe, security audit, static export,
dan deploy. Repository Pages memakai **GitHub Actions**; deployment source
`gh-pages` tidak dipakai lagi. Deployment manual hanya tersedia melalui
`npm run deploy:pages` bila repository diset ke source `gh-pages`.
