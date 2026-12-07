# SQL Injection Lab (lokal)

Lab Flask + SQLite yang sengaja menyediakan dua endpoint berdampingan:

| Method | Endpoint | Perilaku |
| --- | --- | --- |
| `GET` | `/health` | Status container dan jumlah user |
| `GET` | `/` | Antarmuka lab di peramban |
| `POST` | `/api/vulnerable/login` | Input digabung langsung ke string SQL (rentan) |
| `POST` | `/api/secure/login` | Nilai diikat sebagai parameter (aman) |

> **Peringatan:** endpoint vulnerable hanya untuk pembelajaran di mesin lokal.
> Jangan pernah mengekspos container ini ke jaringan publik, dan jangan memakai
> payload yang sama terhadap sistem tanpa izin tertulis.

## Prasyarat

- Docker Engine atau Docker Desktop yang aktif
- Docker Compose v2 (`docker compose version`)
- Python 3.10+ (opsional, untuk `demo.py`)

## Menjalankan

```bash
cd docker-labs/sqli-lab
docker compose up -d --build
docker compose ps
```

Port dipublikasikan sebagai `127.0.0.1:5000` saja. Verifikasi:

```bash
curl -s http://127.0.0.1:5000/health
# {"exposure":"127.0.0.1:5000","lab":"sqli-local","status":"ok","users":2}
```

Buka <http://127.0.0.1:5000> untuk formulir interaktif, atau jalankan skrip
perbandingan:

```bash
python demo.py
```

Contoh keluaran:

```text
Lab SQL injection: http://127.0.0.1:5000

[health] 200 {'status': 'ok', ...}

[vulnerable] endpoint sengaja rentan
  kredensial valid             -> 200  role=administrator user=admin
  password salah               -> 401  Username atau password salah.
  payload bypass               -> 200  role=administrator user=admin

[secure] endpoint memakai parameterized query
  kredensial valid             -> 200  role=administrator user=admin
  payload bypass               -> 401  Username atau password salah.
```

## Akun fiktif

| Username | Password | Role |
| --- | --- | --- |
| `admin` | `S3cr3tAdmin#2026` | `administrator` |
| `mahasiswa` | `belajar123` | `student` |

Kata sandi disimpan sebagai teks biasa **hanya** agar perbandingan terjadi di
dalam kueri SQL dan perilaku injeksi mudah diamati. Ini bukan pola produksi.
Aplikasi nyata wajib memakai Argon2id, session yang aman, rate limiting, dan
least privilege pada akun basis data.

## Skenario

### 1. Kredensial valid

```bash
curl -s -X POST http://127.0.0.1:5000/api/vulnerable/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"S3cr3tAdmin#2026"}'
```

### 2. Bypass pada endpoint rentan

```bash
curl -s -X POST http://127.0.0.1:5000/api/vulnerable/login \
  -H "Content-Type: application/json" \
  -d '{"username":"'\'' OR '\''1'\''='\''1'\'' --","password":"x"}'
```

Kueri yang terbentuk:

```sql
SELECT id, username, role FROM users
WHERE username = '' OR '1'='1' --' AND password = 'x'
```

`--` mengomentari sisa kueri, sehingga validasi kata sandi tidak dievaluasi.

### 3. Payload yang sama ke endpoint aman

```bash
curl -s -X POST http://127.0.0.1:5000/api/secure/login \
  -H "Content-Type: application/json" \
  -d '{"username":"'\'' OR '\''1'\''='\''1'\'' --","password":"x"}'
```

Endpoint aman memakai placeholder `?`, sehingga seluruh payload diperlakukan
sebagai nilai string. Responsnya `401 Unauthorized`.

> Kutip tunggal di dalam JSON dan shell mudah membingungkan. `demo.py` sudah
> menangani encoding JSON dengan benar; gunakan skrip itu bila ragu.

## Pembatasan runtime

`docker-compose.yml` menerapkan:

- publish port hanya ke `127.0.0.1`
- user non-root `10001:10001`
- `read_only: true`
- `/tmp` sebagai tmpfs kecil dengan `noexec,nosuid,nodev`
- `cap_drop: ALL`
- `no-new-privileges:true`
- healthcheck bawaan

Database ditulis ke `/tmp/lab.db`, sehingga hilang saat container dihentikan.

## Membersihkan

```bash
docker compose down
# hapus juga image hasil build lokal:
docker compose down --rmi local
```

## Troubleshooting

| Gejala | Solusi |
| --- | --- |
| Port 5000 dipakai | Ubah mapping menjadi `127.0.0.1:5001:5000` lalu akses port 5001 |
| `docker compose` tidak dikenal | Pasang Docker Compose v2 atau pakai `docker-compose` |
| Container berhenti | Periksa `docker compose logs sqli-lab` |
| Bypass mengembalikan 401 | Pastikan memanggil `/api/vulnerable/login`, bukan `/api/secure/login` |
| Healthcheck gagal | Tunggu beberapa detik; gunicorn butuh waktu start |

## Etika

Lab ini hanya boleh dijalankan di perangkat sendiri. Menguji sistem milik orang
lain tanpa otorisasi tertulis dapat melanggar hukum. Materi academy berorientasi
defensif: tujuan akhirnya adalah mengenali, memperbaiki, dan mencegah injeksi.
