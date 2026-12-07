# Security Policy

## Melaporkan kerentanan

Jangan membuka public issue untuk kerentanan keamanan. Gunakan **GitHub Security
Advisories** pada repositori ini:

<https://github.com/tahta-id/cybersec-interactive-academy/security/advisories/new>

Sertakan versi/commit, komponen, kondisi reproduksi, impact, langkah perbaikan
yang disarankan jika ada, dan apakah ada mitigation. Jangan mengirim secret,
data pengguna, log production, atau bukti yang lebih luas dari yang dibutuhkan.

Bila kerentanan menyangkut layanan yang dihosting, sebutkan URL persis yang
terdampak. Bila menyangkut Docker lab, laporkan konfigurasi dan versi container;
jangan menguji sistem lain.

## Scope

- Laporkan kerentanan pada website, komponen, CI, konfigurasi deployment, atau Docker lab.
- **Docker SQLi lab berisi kerentanan yang disengaja.** Kerentanan pada endpoint
  `/api/vulnerable/login` hanya bisa dilaporkan jika terdapat keluaran lebih
  dari skenario pembelajaran lokal, mis. container escape, exposed port,
  privilege escalation dari konfigurasi compose, atau bug di endpoint aman.
- Jangan gunakan laporan keamanan untuk mengizinkan test terhadap sistem pihak lain.
- Jangan laporkan temuan yang hanya berasal dari browser extension, domain pihak
  lain, atau konfigurasi lokal yang sudah diubah tanpa bukti bahwa proyek ini
  memerlukan perbaikan.

## Supported version

Versi pendukung adalah commit/rilis terbaru di branch `main`. Laporan untuk
versi kustom atau lama akan diperiksa terhadap versi terkini terlebih dahulu.
