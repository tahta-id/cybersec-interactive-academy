export type LevelName = "Pemula" | "Menengah" | "Mahir";
export type LevelAccent = "emerald" | "amber" | "rose";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyModule {
  slug: string;
  order: number;
  level: LevelName;
  levelIndex: 1 | 2 | 3;
  title: string;
  shortTitle: string;
  duration: string;
  minutes: number;
  summary: string;
  topics: string[];
  objectives: string[];
  lab?: string;
  quiz: QuizQuestion[];
}

export interface LevelInfo {
  name: LevelName;
  levelIndex: 1 | 2 | 3;
  kicker: string;
  tagline: string;
  description: string;
  outcomes: string[];
  accent: LevelAccent;
}

export const LEVELS: LevelInfo[] = [
  {
    name: "Pemula",
    levelIndex: 1,
    kicker: "Level 01",
    tagline: "Fondasi yang tidak bisa dilewati.",
    description:
      "Kuasai cara sistem bekerja sebelum belajar menyerangnya. Jaringan, Linux, kriptografi, dan pola pikir defender dibangun di sini.",
    outcomes: [
      "Membaca lalu lintas jaringan dan memahami protokol web",
      "Melakukan hardening dasar pada server Linux",
      "Membedakan hashing, encoding, dan enkripsi dengan tepat",
    ],
    accent: "emerald",
  },
  {
    name: "Menengah",
    levelIndex: 2,
    kicker: "Level 02",
    tagline: "Dari teori ke permukaan serangan.",
    description:
      "Pelajari cara penyerang memetakan aplikasi, lalu latih keterampilan menambal celah pada kode dan konfigurasi nyata di lab terisolasi.",
    outcomes: [
      "Memetakan attack surface secara etis dan terukur",
      "Menguji serta memperbaiki SQLi, XSS, CSRF, dan IDOR",
      "Menerapkan kontrol akses dan keamanan API yang benar",
    ],
    accent: "amber",
  },
  {
    name: "Mahir",
    levelIndex: 3,
    kicker: "Level 03",
    tagline: "Bertahan, mendeteksi, merespons.",
    description:
      "Naik ke tingkat arsitektur: keamanan kontainer, threat hunting, forensik insiden, DevSecOps, serta risiko baru pada aplikasi AI.",
    outcomes: [
      "Merancang pertahanan berlapis untuk beban kerja kontainer",
      "Menulis aturan deteksi Sigma dan mengorelasikan log",
      "Menjalankan siklus respons insiden berbasis bukti",
    ],
    accent: "rose",
  },
];

export const MODULES: AcademyModule[] = [
  {
    slug: "01-cia-triad-threat-modeling",
    order: 1,
    level: "Pemula",
    levelIndex: 1,
    title: "CIA Triad, Threat Modeling & Etika Legal",
    shortTitle: "CIA Triad & Threat Modeling",
    duration: "40 Menit",
    minutes: 40,
    summary:
      "Pahami aset yang dilindungi, cara berpikir seperti penyerang, dan batas hukum yang tidak boleh dilewati.",
    topics: ["CIA Triad", "Pemetaan Aset", "STRIDE", "Rules of Engagement"],
    objectives: [
      "Menjelaskan confidentiality, integrity, dan availability pada skenario nyata.",
      "Memetakan aset kritis dan dependensi sistem sederhana.",
      "Menggunakan STRIDE untuk menemukan ancaman pada desain aplikasi.",
      "Menyusun Rules of Engagement sebelum pengujian apa pun dimulai.",
    ],
    quiz: [
      {
        question:
          "Ransomware berhasil mengenkripsi seluruh berkas di server produksi sehingga layanan tidak dapat diakses. Pilar CIA yang paling langsung terganggu adalah...",
        options: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
        correctIndex: 2,
        explanation:
          "Dampak utama ransomware adalah hilangnya ketersediaan layanan dan data. Integrity juga dapat terdampak, tetapi ketidakmampuan pengguna mengakses sistem adalah gangguan availability yang paling langsung.",
      },
      {
        question: "Dalam metodologi STRIDE, huruf \"T\" merujuk pada...",
        options: ["Tampering", "Tracing", "Tunneling", "Throttling"],
        correctIndex: 0,
        explanation:
          "STRIDE adalah akronim Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, dan Elevation of Privilege. Tampering berarti perubahan data secara tidak sah.",
      },
      {
        question:
          "Langkah pertama yang wajib dilakukan sebelum menguji keamanan aplikasi milik pihak lain adalah...",
        options: [
          "Menjalankan pemindaian port secara agresif",
          "Meminta izin tertulis dan menyepakati scope pengujian",
          "Mengunduh seluruh data aplikasi untuk analisis",
          "Menyebarkan hasil temuan di media sosial",
        ],
        correctIndex: 1,
        explanation:
          "Tanpa otorisasi tertulis dan scope yang jelas, pengujian keamanan dapat termasuk tindak pidana. Dokumen Rules of Engagement melindungi penguji sekaligus pemilik sistem.",
      },
      {
        question: "Prinsip least privilege berarti...",
        options: [
          "Setiap identitas hanya menerima akses minimum yang dibutuhkan",
          "Semua administrator memakai satu akun bersama",
          "Pengguna boleh mengakses semua data selama dia login",
          "Hak akses diberikan permanen agar tidak repot",
        ],
        correctIndex: 0,
        explanation:
          "Least privilege membatasi hak akses sesuai kebutuhan peran dan waktu. Jika satu akun disusupi, dampaknya tetap terbatas.",
      },
    ],
  },
  {
    slug: "02-jaringan-protokol-web",
    order: 2,
    level: "Pemula",
    levelIndex: 1,
    title: "Jaringan & Protokol Web: TCP/IP, DNS, TLS",
    shortTitle: "Jaringan & Protokol Web",
    duration: "50 Menit",
    minutes: 50,
    summary:
      "Lacak perjalanan satu permintaan HTTP dari browser ke server, lalu baca buktinya di lalu lintas jaringan.",
    topics: ["TCP/IP", "DNS", "HTTP/HTTPS", "TLS Handshake", "tcpdump"],
    objectives: [
      "Menjelaskan alur koneksi TCP dan resolusi DNS secara berurutan.",
      "Membedakan komponen request dan response HTTP.",
      "Menguraikan fungsi TLS handshake dalam koneksi HTTPS.",
      "Membaca tangkapan paket lokal dengan tcpdump secara aman.",
    ],
    quiz: [
      {
        question: "DNS umumnya melayani kueri resolusi nama domain pada port...",
        options: ["22", "53", "80", "443"],
        correctIndex: 1,
        explanation:
          "DNS menggunakan port 53 melalui UDP untuk kueri umum dan TCP untuk transfer zona atau respons besar. Port 22 adalah SSH, 80 HTTP, dan 443 HTTPS.",
      },
      {
        question: "Tujuan utama TLS handshake pada koneksi HTTPS adalah...",
        options: [
          "Mengompresi gambar agar halaman lebih cepat",
          "Menyepakati kunci sesi dan memverifikasi identitas server",
          "Menyimpan password pengguna di browser",
          "Menggantikan kebutuhan autentikasi aplikasi",
        ],
        correctIndex: 1,
        explanation:
          "TLS menegosiasikan algoritma, memverifikasi sertifikat server, dan menurunkan kunci sesi. Hasilnya: konfidensialitas, integritas, serta autentikasi server.",
      },
      {
        question:
          "Perintah tcpdump untuk menangkap lalu lintas HTTPS pada interface loopback tanpa resolusi nama adalah...",
        options: [
          "tcpdump -i lo -n port 443",
          "tcpdump -i eth0 -A port 22",
          "tcpdump --delete port 443",
          "tcpdump -w lo --allow 443",
        ],
        correctIndex: 0,
        explanation:
          "Opsi -i lo memilih interface loopback, -n mencegah resolusi DNS, dan port 443 memfilter lalu lintas HTTPS. Tangkap hanya lalu lintas milikmu sendiri.",
      },
      {
        question:
          "Header HTTP yang meminta browser selalu memakai HTTPS pada kunjungan berikutnya adalah...",
        options: [
          "Content-Security-Policy",
          "Strict-Transport-Security",
          "X-Content-Type-Options",
          "Referrer-Policy",
        ],
        correctIndex: 1,
        explanation:
          "Strict-Transport-Security (HSTS) memberi tahu browser untuk hanya menggunakan HTTPS ke host tersebut selama periode yang ditentukan.",
      },
    ],
  },
  {
    slug: "03-linux-hardening-manajemen-akses",
    order: 3,
    level: "Pemula",
    levelIndex: 1,
    title: "Linux Hardening & Manajemen Akses",
    shortTitle: "Linux Hardening",
    duration: "55 Menit",
    minutes: 55,
    summary:
      "Kunci permukaan akses Linux: izin berkas, SUID, SSH berbasis kunci, dan firewall default-deny.",
    topics: ["chmod & chown", "SUID", "SSH Keys", "ufw", "systemd"],
    objectives: [
      "Membaca dan mengubah izin berkas dengan notasi oktal.",
      "Mengaudit biner SUID yang berpotensi berbahaya.",
      "Mengonfigurasi SSH dengan autentikasi kunci dan root login nonaktif.",
      "Menerapkan kebijakan firewall default-deny menggunakan ufw.",
    ],
    quiz: [
      {
        question: "Izin berkas chmod 600 memberikan akses...",
        options: [
          "Read dan write untuk owner, tanpa akses untuk group dan others",
          "Read dan write untuk semua pengguna",
          "Execute untuk owner dan read untuk semua",
          "Full access untuk owner, group, dan others",
        ],
        correctIndex: 0,
        explanation:
          "Angka 6 berarti read (4) + write (2) untuk owner. Dua digit nol berikutnya berarti group dan others tidak memiliki izin apa pun.",
      },
      {
        question: "Mengapa bit SUID pada biner bisa menjadi risiko keamanan?",
        options: [
          "Karena biner berjalan dengan hak pemilik berkas, yang sering kali root",
          "Karena biner otomatis terhapus setelah dijalankan",
          "Karena SUID mematikan firewall",
          "Karena SUID mengenkripsi seluruh direktori",
        ],
        correctIndex: 0,
        explanation:
          "SUID membuat program dieksekusi dengan privilege pemiliknya. Biner SUID yang rentan dapat menjadi jalur eskalasi hak akses sehingga harus diaudit dan diminimalkan.",
      },
      {
        question: "Konfigurasi SSH yang paling tepat untuk memblokir login langsung root adalah...",
        options: [
          "PermitRootLogin yes",
          "PermitRootLogin no",
          "PasswordAuthentication yes",
          "PermitEmptyPasswords yes",
        ],
        correctIndex: 1,
        explanation:
          "PermitRootLogin no memaksa administrator login sebagai pengguna biasa lalu naik hak akses secara terkontrol. Ini mengurangi dampak pencurian kredensial root.",
      },
      {
        question: "Kebijakan dasar ufw yang direkomendasikan untuk server adalah...",
        options: [
          "Allow semua port masuk agar tidak ada gangguan",
          "Deny incoming dan allow outgoing, lalu buka port yang benar-benar perlu",
          "Aktifkan hanya port 22 untuk semua orang",
          "Matikan firewall agar performa meningkat",
        ],
        correctIndex: 1,
        explanation:
          "Default-deny pada trafik masuk adalah fondasi hardening. Layanan yang dibutuhkan dibuka secara eksplisit dan dibatasi sumbernya bila memungkinkan.",
      },
    ],
  },
  {
    slug: "04-kriptografi-terapan",
    order: 4,
    level: "Pemula",
    levelIndex: 1,
    title: "Kriptografi Terapan: Hash, Enkripsi & Kata Sandi",
    shortTitle: "Kriptografi Terapan",
    duration: "50 Menit",
    minutes: 50,
    summary:
      "Bedakan encoding, hashing, dan enkripsi, lalu terapkan Argon2id serta AES-GCM dengan benar.",
    topics: ["Encoding vs Hashing", "Argon2id", "AES-GCM", "RSA/ECDSA", "Salt"],
    objectives: [
      "Membedakan encoding, hashing, dan enkripsi berdasarkan tujuannya.",
      "Memilih algoritma hash kata sandi yang tahan brute force.",
      "Menjelaskan kapan memakai enkripsi simetris dan asimetris.",
      "Menerapkan salt serta manajemen secret yang aman.",
    ],
    quiz: [
      {
        question: "Pernyataan yang benar tentang fungsi hash kriptografis adalah...",
        options: [
          "Hash bersifat satu arah dan seharusnya tidak dapat dikembalikan menjadi plaintext",
          "Hash adalah bentuk enkripsi yang bisa didekripsi dengan kunci",
          "Hash selalu menghasilkan ciphertext sepanjang data asli",
          "Hash dirancang agar dua input berbeda menghasilkan output sama",
        ],
        correctIndex: 0,
        explanation:
          "Fungsi hash memetakan input ke digest berukuran tetap dan bersifat satu arah. Hash bukan enkripsi karena tidak dirancang untuk dekripsi.",
      },
      {
        question:
          "Algoritma yang direkomendasikan untuk menyimpan kata sandi pengguna saat ini adalah...",
        options: ["MD5", "Base64", "Argon2id", "AES-256-GCM"],
        correctIndex: 2,
        explanation:
          "Argon2id adalah password hashing function modern yang lambat secara sengaja dan memakai memori. MD5 sudah usang, Base64 bukan pengaman, dan AES adalah enkripsi, bukan hashing.",
      },
      {
        question: "AES-GCM termasuk algoritma yang memberikan...",
        options: [
          "Enkripsi simetris sekaligus autentikasi (AEAD)",
          "Enkripsi asimetris dengan pasangan kunci publik-privat",
          "Fungsi hash tanpa kunci",
          "Kompresi data lossless",
        ],
        correctIndex: 0,
        explanation:
          "AES-GCM adalah mode AEAD: menyediakan kerahasiaan dan integritas terautentikasi dalam satu operasi. Enkripsi asimetris contohnya RSA atau ECDSA.",
      },
      {
        question: "Mengapa salt unik diperlukan saat melakukan hashing kata sandi?",
        options: [
          "Agar hash berbeda meski kata sandi sama, sehingga rainbow table tidak efektif",
          "Agar kata sandi dapat dikirim tanpa TLS",
          "Agar pengguna tidak perlu mengingat kata sandi",
          "Agar hash lebih pendek dan cepat dihitung",
        ],
        correctIndex: 0,
        explanation:
          "Salt ditambahkan sebelum hashing sehingga pengguna dengan kata sandi identik tetap memiliki hash berbeda. Ini mematikan serangan rainbow table dan memperlambat cracking massal.",
      },
    ],
  },
  {
    slug: "05-recon-vulnerability-scanning",
    order: 5,
    level: "Menengah",
    levelIndex: 2,
    title: "Reconnaissance & Vulnerability Scanning",
    shortTitle: "Recon & Scanning",
    duration: "45 Menit",
    minutes: 45,
    summary:
      "Petakan attack surface secara terukur: enumerasi, pemindaian port, dan validasi temuan tanpa merusak layanan.",
    topics: ["OSINT", "Subdomain Enumeration", "Nmap", "Attack Surface", "Scope"],
    objectives: [
      "Membedakan reconnaissance pasif dan aktif beserta risikonya.",
      "Menjalankan enumerasi dan pemindaian pada target yang diizinkan.",
      "Membaca hasil nmap dan memvalidasi temuan secara manual.",
      "Menyusun laporan temuan yang dapat ditindaklanjuti.",
    ],
    quiz: [
      {
        question: "Sebelum pemindaian port dilakukan, langkah paling kritis adalah...",
        options: [
          "Menetapkan scope, otorisasi, dan batas laju pemindaian",
          "Mengaktifkan opsi agresif agar hasil cepat",
          "Menyebarkan IP target ke publik",
          "Menonaktifkan logging di target",
        ],
        correctIndex: 0,
        explanation:
          "Scope dan otorisasi menentukan legalitas sekaligus mencegah dampak layanan. Pemindaian agresif dapat memicu gangguan, terutama pada sistem produksi.",
      },
      {
        question: "Opsi nmap -sV digunakan untuk...",
        options: [
          "Mendeteksi versi layanan pada port yang terbuka",
          "Menjalankan eksploitasi otomatis",
          "Mengubah alamat MAC target",
          "Mengunduh basis data target",
        ],
        correctIndex: 0,
        explanation:
          "Service version detection membantu memahami teknologi di balik port terbuka. Hasilnya tetap perlu diverifikasi karena banner dapat dimanipulasi.",
      },
      {
        question: "Perbedaan mendasar vulnerability scanning dan eksploitasi adalah...",
        options: [
          "Scanning mengidentifikasi indikasi kerentanan; eksploitasi membuktikan dampaknya dan hanya boleh dilakukan dengan izin",
          "Scanning selalu ilegal, eksploitasi selalu legal",
          "Keduanya tidak membutuhkan scope",
          "Scanning hanya untuk jaringan, eksploitasi hanya untuk web",
        ],
        correctIndex: 0,
        explanation:
          "Scanner memberi sinyal awal yang harus divalidasi. Membuktikan dampak lewat eksploitasi hanya boleh dilakukan dalam scope dan otorisasi yang jelas.",
      },
      {
        question: "Temuan scanner sebaiknya...",
        options: [
          "Langsung dilaporkan sebagai kritis tanpa verifikasi",
          "Diverifikasi manual dan diprioritaskan berdasarkan konteks risiko",
          "Diabaikan jika target memakai HTTPS",
          "Dihapus agar laporan terlihat bersih",
        ],
        correctIndex: 1,
        explanation:
          "False positive lazim terjadi. Validasi manual, konteks aset, dan bukti yang dapat direproduksi membuat prioritas perbaikan lebih akurat.",
      },
    ],
  },
  {
    slug: "06-sql-injection",
    order: 6,
    level: "Menengah",
    levelIndex: 2,
    title: "Injection Flaws: SQLi & Command Injection",
    shortTitle: "SQL Injection",
    duration: "60 Menit",
    minutes: 60,
    summary:
      "Bedah anatomi injeksi, praktikkan di lab lokal terisolasi, dan tambal dengan parameterized query.",
    topics: ["SQL Injection", "Command Injection", "Prepared Statement", "Docker Lab"],
    objectives: [
      "Menjelaskan bagaimana input berubah menjadi sintaks yang dieksekusi.",
      "Menguji endpoint rentan di dalam lab Docker lokal.",
      "Memperbaiki celah dengan parameterized query.",
      "Menerapkan pertahanan berlapis terhadap command injection.",
    ],
    quiz: [
      {
        question: "Parameterized query mencegah SQL injection karena...",
        options: [
          "Input dikirim terpisah dan diperlakukan sebagai data, bukan sintaks SQL",
          "Input dienkripsi dengan Base64 sebelum dikirim",
          "Semua karakter berbahaya dihapus dengan regex",
          "Database menolak semua kueri SELECT",
        ],
        correctIndex: 0,
        explanation:
          "Placeholder seperti ? atau $1 memastikan driver basis data mengikat nilai sebagai data. Struktur kueri sudah ditentukan sebelum input pengguna masuk.",
      },
      {
        question: "Dalam payload admin' --, karakter -- berfungsi untuk...",
        options: [
          "Mengomentari sisa kueri sehingga validasi berikutnya diabaikan",
          "Mengenkripsi kolom password",
          "Membuat koneksi baru ke database",
          "Menghapus tabel users",
        ],
        correctIndex: 0,
        explanation:
          "Pada banyak dialek SQL, -- memulai komentar. Jika input digabung langsung ke kueri, bagian validasi password dapat diabaikan.",
      },
      {
        question: "Cara paling aman menjalankan perintah sistem yang melibatkan input pengguna adalah...",
        options: [
          "Menggunakan API dengan argumen terpisah dan allowlist, tanpa shell",
          "Menggabungkan input ke string shell dengan tanda kutip",
          "Memberi hak root pada aplikasi agar perintah selalu berhasil",
          "Menonaktifkan logging agar payload tidak tercatat",
        ],
        correctIndex: 0,
        explanation:
          "Hindari shell jika memungkinkan. Gunakan API seperti subprocess dengan daftar argumen, validasi allowlist, dan jalankan dengan privilege minimum.",
      },
      {
        question: "Lab SQL injection pada platform ini boleh dijalankan...",
        options: [
          "Hanya di container lokal 127.0.0.1 milik sendiri",
          "Pada situs publik mana pun yang memiliki form login",
          "Pada sistem kampus tanpa izin selama untuk belajar",
          "Pada server produksi agar hasilnya realistis",
        ],
        correctIndex: 0,
        explanation:
          "Lab dirancang untuk sandbox lokal yang terisolasi. Menguji sistem tanpa izin tertulis tetap merupakan pelanggaran hukum, apa pun tujuannya.",
      },
    ],
  },
  {
    slug: "07-client-side-security",
    order: 7,
    level: "Menengah",
    levelIndex: 2,
    title: "Client-Side Security: XSS, CSRF & CORS",
    shortTitle: "XSS, CSRF & CORS",
    duration: "55 Menit",
    minutes: 55,
    summary:
      "Kendalikan input yang dipercaya browser: escaping, CSP, cookie flags, dan kebijakan origin yang ketat.",
    topics: ["Stored XSS", "Reflected XSS", "CSP", "CSRF Token", "Cookie Flags"],
    objectives: [
      "Membedakan Stored, Reflected, dan DOM-based XSS.",
      "Menerapkan output encoding serta Content Security Policy.",
      "Mengamankan cookie sesi dengan atribut yang tepat.",
      "Memahami batas CORS dan peran CSRF token.",
    ],
    quiz: [
      {
        question: "Pertahanan paling mendasar terhadap XSS adalah...",
        options: [
          "Output encoding sesuai konteks saat data ditampilkan",
          "Menyembunyikan kode JavaScript di komentar HTML",
          "Mengganti nama parameter input",
          "Menonaktifkan HTTPS",
        ],
        correctIndex: 0,
        explanation:
          "Encoding memastikan data diperlakukan sebagai teks, bukan markup atau skrip. Validasi input membantu, tetapi pertahanan utama tetap output encoding.",
      },
      {
        question: "Atribut cookie HttpOnly mencegah...",
        options: [
          "JavaScript di halaman membaca cookie tersebut",
          "Cookie dikirim melalui HTTPS",
          "Cookie kedaluwarsa",
          "Server membaca cookie",
        ],
        correctIndex: 0,
        explanation:
          "HttpOnly membuat cookie tidak dapat diakses melalui document.cookie. Ini mengurangi dampak XSS yang mencoba mencuri token sesi.",
      },
      {
        question: "Tujuan utama CSRF token adalah...",
        options: [
          "Memastikan permintaan berasal dari sesi dan origin yang sah",
          "Mempercepat loading halaman",
          "Mengenkripsi seluruh body request",
          "Menggantikan autentikasi pengguna",
        ],
        correctIndex: 0,
        explanation:
          "Token unik yang tidak dapat ditebak penyerang memverifikasi bahwa aksi berasal dari aplikasi yang sah, bukan dari situs pihak ketiga.",
      },
      {
        question: "Konfigurasi CORS Access-Control-Allow-Origin: * sebaiknya dipahami sebagai...",
        options: [
          "Bukan mekanisme autentikasi dan tidak menggantikan otorisasi di server",
          "Pengganti password dan token sesi",
          "Cara otomatis memblokir semua serangan XSS",
          "Bukti bahwa API aman",
        ],
        correctIndex: 0,
        explanation:
          "CORS mengatur akses lintas origin di browser. API tetap harus memverifikasi identitas dan hak akses di server; CORS permisif justru memperluas risiko.",
      },
    ],
  },
  {
    slug: "08-broken-access-control-jwt",
    order: 8,
    level: "Menengah",
    levelIndex: 2,
    title: "Broken Access Control & API Security",
    shortTitle: "Access Control & JWT",
    duration: "55 Menit",
    minutes: 55,
    summary:
      "Hentikan IDOR, JWT yang lemah, dan otorisasi yang hanya dicek di UI — bukan di server.",
    topics: ["IDOR", "RBAC", "JWT", "Object-Level Authorization", "API Hardening"],
    objectives: [
      "Mengenali pola broken access control dan IDOR.",
      "Memverifikasi otorisasi objek di sisi server.",
      "Menerapkan validasi JWT yang aman.",
      "Merancang RBAC dan pembatasan akses API yang efektif.",
    ],
    quiz: [
      {
        question: "IDOR terjadi ketika...",
        options: [
          "Server tidak memverifikasi apakah pengguna berhak atas objek yang diminta",
          "Pengguna lupa logout dari aplikasi",
          "Cookie disimpan terlalu lama",
          "Server memakai HTTPS",
        ],
        correctIndex: 0,
        explanation:
          "Mengubah ID pada URL atau API tidak boleh otomatis memberi akses. Server wajib memeriksa kepemilikan atau izin objek pada setiap permintaan.",
      },
      {
        question: "JWT dengan alg \"none\" harus...",
        options: [
          "Ditolak; server hanya menerima algoritma yang secara eksplisit diizinkan",
          "Diterima karena lebih cepat",
          "Diperlakukan sebagai token tanpa kedaluwarsa",
          "Diberikan akses administrator",
        ],
        correctIndex: 0,
        explanation:
          "Algoritma none dapat memalsukan token jika dipercaya. Verifikasi harus mengunci algoritma yang diizinkan dan memvalidasi signature, issuer, audience, serta expiry.",
      },
      {
        question: "Data sensitif seperti password sebaiknya...",
        options: [
          "Tidak disimpan di payload JWT karena hanya di-encode, bukan dienkripsi",
          "Disimpan di JWT agar server tidak perlu database",
          "Ditulis di URL agar mudah di-debug",
          "Dikirim lewat header tanpa TLS",
        ],
        correctIndex: 0,
        explanation:
          "Payload JWT umumnya hanya Base64URL, dapat dibaca siapa pun yang memegang token. Jangan menaruh rahasia di dalamnya; gunakan klaim minimum.",
      },
      {
        question:
          "Status code yang tepat ketika pengguna sudah terautentikasi tetapi tidak berhak mengakses sumber daya adalah...",
        options: ["200 OK", "401 Unauthorized", "403 Forbidden", "302 Found"],
        correctIndex: 2,
        explanation:
          "401 berarti identitas belum terverifikasi. 403 berarti identitas valid tetapi tidak memiliki izin. Membedakannya membantu debugging dan logging.",
      },
    ],
  },
  {
    slug: "09-privilege-escalation-container-security",
    order: 9,
    level: "Mahir",
    levelIndex: 3,
    title: "Privilege Escalation & Container Security",
    shortTitle: "Privesc & Containers",
    duration: "60 Menit",
    minutes: 60,
    summary:
      "Pahami jalur eskalasi umum dan bangun pertahanan berlapis untuk beban kerja kontainer.",
    topics: ["Linux Privesc", "SUID & sudo", "Docker Hardening", "Non-root", "Capabilities"],
    objectives: [
      "Memetakan miskonfigurasi yang membuka jalur privesc.",
      "Mengaudit sudo, SUID, cron, dan permission secara defensif.",
      "Mengeraskan Dockerfile dan runtime kontainer.",
      "Menerapkan prinsip least privilege pada beban kerja kontainer.",
    ],
    quiz: [
      {
        question: "Praktik terbaik menjalankan container produksi adalah...",
        options: [
          "Menggunakan non-root user, image minimal, dan read-only filesystem bila memungkinkan",
          "Menjalankan sebagai root agar mudah melakukan debugging",
          "Memberi akses --privileged agar semua fitur berjalan",
          "Memasang Docker socket ke setiap container",
        ],
        correctIndex: 0,
        explanation:
          "Pertahanan kontainer berlapis mencakup non-root, image kecil, filesystem read-only, pembatasan capability, dan tidak memasang socket host.",
      },
      {
        question: "Me-mount /var/run/docker.sock ke dalam container...",
        options: [
          "Memberi akses setara kendali root pada host dan sangat berisiko",
          "Aman karena hanya untuk monitoring",
          "Otomatis membatasi hak akses container",
          "Meningkatkan isolasi jaringan",
        ],
        correctIndex: 0,
        explanation:
          "Docker socket memungkinkan pembuatan container privileged atau akses filesystem host. Mount ini praktis membatalkan batas isolasi.",
      },
      {
        question: "Flag Docker untuk membuang seluruh Linux capabilities adalah...",
        options: ["--privileged", "--cap-add=ALL", "--cap-drop=ALL", "--read-only"],
        correctIndex: 2,
        explanation:
          "--cap-drop=ALL menghapus capability default. Tambahkan kembali hanya yang dibutuhkan dengan --cap-add. Ini menerapkan least privilege pada kernel.",
      },
      {
        question: "Langkah awal triage privilege escalation pada Linux adalah...",
        options: [
          "Mengenumerasi sudo, SUID, cron, service, dan permission yang tidak lazim",
          "Menghapus semua log sistem",
          "Mematikan SELinux",
          "Membuat akun root baru",
        ],
        correctIndex: 0,
        explanation:
          "Eskalasi biasanya berawal dari miskonfigurasi. Enumerasi terukur membantu menemukan jalur seperti sudo NOPASSWD, SUID biner, atau cron yang dapat ditulis.",
      },
    ],
  },
  {
    slug: "10-threat-hunting-siem",
    order: 10,
    level: "Mahir",
    levelIndex: 3,
    title: "Threat Hunting & SIEM Detection dengan Sigma",
    shortTitle: "Threat Hunting & Sigma",
    duration: "50 Menit",
    minutes: 50,
    summary:
      "Ubah hipotesis serangan menjadi aturan deteksi yang dapat diuji dan dipelihara.",
    topics: ["Threat Hunting", "Sigma Rules", "Log Correlation", "False Positives", "ATT&CK"],
    objectives: [
      "Menyusun hipotesis hunting berbasis threat model dan ATT&CK.",
      "Menulis aturan Sigma yang jelas dan dapat diuji.",
      "Mengorelasikan log web, autentikasi, dan endpoint.",
      "Mengurangi false positive melalui tuning yang terukur.",
    ],
    quiz: [
      {
        question: "Sigma rule adalah...",
        options: [
          "Format aturan deteksi yang dapat dikonversi ke berbagai SIEM",
          "Bahasa pemrograman untuk eksploitasi",
          "Alat enkripsi disk",
          "Protokol pengganti syslog",
        ],
        correctIndex: 0,
        explanation:
          "Sigma menyediakan cara vendor-agnostic untuk mendeskripsikan log deteksi. Aturan dapat dikonversi ke query SIEM seperti Splunk, Elastic, atau Sentinel.",
      },
      {
        question: "Threat hunting sebaiknya dimulai dari...",
        options: [
          "Hipotesis yang jelas berdasarkan threat model, intelijen, atau ATT&CK",
          "Membeli alat baru tanpa tujuan",
          "Menyalakan semua alert agar tidak ada yang terlewat",
          "Menghapus data log lama",
        ],
        correctIndex: 0,
        explanation:
          "Hunting adalah proses terarah untuk menguji hipotesis, bukan sekadar menunggu alert. Hasilnya harus terdokumentasi dan dapat diubah menjadi deteksi permanen.",
      },
      {
        question: "Cara yang tepat mengurangi false positive aturan deteksi adalah...",
        options: [
          "Tuning kondisi, menambah konteks aset, dan menguji terhadap baseline",
          "Mematikan aturan saat ada satu alert palsu",
          "Menaikkan semua severity menjadi kritis",
          "Menghapus field penting dari log",
        ],
        correctIndex: 0,
        explanation:
          "Tuning harus berbasis data: uji aturan pada log historis, persempit kondisi, dan tambahkan konteks yang relevan. Aturan juga perlu ditinjau berkala.",
      },
      {
        question:
          "Korelasi lonjakan 401/403 pada log web dengan kegagalan login berulang dari IP yang sama membantu mendeteksi...",
        options: [
          "Credential stuffing atau brute force",
          "Kompresi gambar yang buruk",
          "Kesalahan sintaks CSS",
          "Peningkatan performa database",
        ],
        correctIndex: 0,
        explanation:
          "Pola banyak percobaan gagal diikuti perubahan status mengindikasikan usaha menebak kredensial. Korelasi lintas sumber log meningkatkan keyakinan deteksi.",
      },
    ],
  },
  {
    slug: "11-incident-response-forensics",
    order: 11,
    level: "Mahir",
    levelIndex: 3,
    title: "Incident Response & Digital Forensics",
    shortTitle: "Incident Response",
    duration: "55 Menit",
    minutes: 55,
    summary:
      "Jalankan siklus PICERL, jaga bukti tetap utuh, dan ubah insiden menjadi perbaikan permanen.",
    topics: ["PICERL", "Volatile Memory", "Chain of Custody", "Timeline Analysis", "Lessons Learned"],
    objectives: [
      "Menerapkan enam fase PICERL pada skenario insiden.",
      "Mengumpulkan bukti sesuai urutan volatilitas.",
      "Menjaga chain of custody dan integritas bukti.",
      "Menyusun laporan serta rekomendasi pasca-insiden.",
    ],
    quiz: [
      {
        question: "Urutan fase PICERL yang benar adalah...",
        options: [
          "Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned",
          "Identification, Preparation, Recovery, Containment, Eradication, Lessons Learned",
          "Preparation, Recovery, Containment, Identification, Eradication, Lessons Learned",
          "Containment, Preparation, Identification, Recovery, Eradication, Lessons Learned",
        ],
        correctIndex: 0,
        explanation:
          "PICERL dimulai dari kesiapan, lalu identifikasi insiden, pembatasan dampak, pemusnahan akar masalah, pemulihan layanan, dan pelajaran untuk perbaikan.",
      },
      {
        question: "Tindakan containment pertama pada host yang terinfeksi adalah...",
        options: [
          "Isolasi jaringan terkontrol sambil menjaga bukti dan layanan kritis",
          "Format ulang disk segera tanpa dokumentasi",
          "Mematikan seluruh jaringan organisasi",
          "Mengumumkan detail insiden ke publik",
        ],
        correctIndex: 0,
        explanation:
          "Containment harus menghentikan penyebaran tanpa menghancurkan bukti. Isolasi dapat berupa pemutusan jaringan terkelola atau karantina endpoint.",
      },
      {
        question: "Urutan volatilitas bukti yang umum diprioritaskan adalah...",
        options: [
          "RAM dan cache, koneksi jaringan, disk, kemudian arsip atau backup",
          "Backup, disk, RAM, koneksi jaringan",
          "Disk, cache, backup, RAM",
          "Semua memiliki volatilitas yang sama",
        ],
        correctIndex: 0,
        explanation:
          "Semakin volatil, semakin cepat hilang. Kumpulkan memori dan status jaringan lebih dulu, lalu media penyimpanan, baru arsip jangka panjang.",
      },
      {
        question: "Fungsi chain of custody dalam forensik digital adalah...",
        options: [
          "Mendokumentasikan siapa memegang bukti dan menjaga integritasnya",
          "Mengenkripsi seluruh komunikasi tim",
          "Menghapus metadata dari log",
          "Mempercepat proses pemulihan server",
        ],
        correctIndex: 0,
        explanation:
          "Chain of custody mencatat perpindahan bukti, akses, dan hash-nya. Dokumentasi ini menjaga validitas bukti dan mendukung proses hukum atau audit.",
      },
    ],
  },
  {
    slug: "12-devsecops-ai-llm-security",
    order: 12,
    level: "Mahir",
    levelIndex: 3,
    title: "DevSecOps & Keamanan AI/LLM",
    shortTitle: "DevSecOps & AI Security",
    duration: "50 Menit",
    minutes: 50,
    summary:
      "Geser pertahanan ke kiri di pipeline CI/CD, lalu amankan aplikasi LLM dari prompt injection dan kebocoran data.",
    topics: ["SAST/DAST", "CI/CD Gating", "Secret Scanning", "Prompt Injection", "LLM Guardrails"],
    objectives: [
      "Mengintegrasikan pemeriksaan keamanan ke pipeline CI/CD.",
      "Membedakan SAST, DAST, dan secret scanning.",
      "Mengenali prompt injection serta kebocoran data pada LLM.",
      "Membatasi tool dan data yang dapat diakses model AI.",
    ],
    quiz: [
      {
        question: "Shift-left security berarti...",
        options: [
          "Mengintegrasikan keamanan sejak desain dan tahap awal pipeline",
          "Memindahkan server ke kiri rak data center",
          "Menunda perbaikan keamanan sampai setelah rilis",
          "Hanya menjalankan pentest setahun sekali",
        ],
        correctIndex: 0,
        explanation:
          "Semakin awal masalah ditemukan, semakin murah diperbaiki. Shift-left mencakup threat modeling, review kode, SAST, secret scanning, dan pengujian otomatis di CI.",
      },
      {
        question: "Risiko utama prompt injection pada aplikasi LLM adalah...",
        options: [
          "Input atau konten eksternal dibaca model sebagai instruksi yang mengalahkan aturan sistem",
          "Model berhenti mengembalikan JSON",
          "Token LLM bertambah mahal",
          "Model tidak dapat menghasilkan teks",
        ],
        correctIndex: 0,
        explanation:
          "Prompt injection mengeksploitasi kecenderungan model mengikuti instruksi. Mitigasi mencakup pemisahan instruksi dan data, validasi output, allowlist tool, serta least privilege.",
      },
      {
        question: "API key dan secret produksi sebaiknya...",
        options: [
          "Disimpan di secret manager dan tidak pernah masuk repo atau log",
          "Ditulis langsung di kode agar mudah diakses tim",
          "Dikirim melalui pesan grup",
          "Disimpan di JWT payload",
        ],
        correctIndex: 0,
        explanation:
          "Secret harus dikelola dengan secret manager, diputar berkala, dan dipindai otomatis di pipeline. Kebocoran di repo atau log sulit ditarik kembali.",
      },
      {
        question: "Memberi model LLM akses tool dengan hak penuh adalah...",
        options: [
          "Pelanggaran least privilege yang memperbesar dampak prompt injection",
          "Praktik wajib agar jawaban lebih akurat",
          "Cara aman menghindari error",
          "Persyaratan regulasi",
        ],
        correctIndex: 0,
        explanation:
          "Batasi tool yang tersedia, scope data, dan izin aksi. Konfirmasi manusia diperlukan untuk tindakan berdampak tinggi seperti transaksi atau perubahan data.",
      },
    ],
  },
];

export const LEVEL_ACCENTS: Record<
  LevelAccent,
  {
    text: string;
    bg: string;
    border: string;
    dot: string;
    gradient: string;
    soft: string;
  }
> = {
  emerald: {
    text: "text-emerald-300",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/25",
    dot: "bg-emerald-400",
    gradient: "from-emerald-400 to-teal-300",
    soft: "bg-emerald-400/5",
  },
  amber: {
    text: "text-amber-300",
    bg: "bg-amber-400/10",
    border: "border-amber-400/25",
    dot: "bg-amber-400",
    gradient: "from-amber-400 to-orange-300",
    soft: "bg-amber-400/5",
  },
  rose: {
    text: "text-rose-300",
    bg: "bg-rose-400/10",
    border: "border-rose-400/25",
    dot: "bg-rose-400",
    gradient: "from-rose-400 to-pink-300",
    soft: "bg-rose-400/5",
  },
};

export const TOTAL_QUIZ_QUESTIONS = MODULES.reduce(
  (total, module) => total + module.quiz.length,
  0,
);

export const TOTAL_MINUTES = MODULES.reduce(
  (total, module) => total + module.minutes,
  0,
);

export function getModuleBySlug(slug: string): AcademyModule | undefined {
  return MODULES.find((module) => module.slug === slug);
}

export function getModulesByLevel(level: LevelName): AcademyModule[] {
  return MODULES.filter((module) => module.level === level);
}

export function getLevelInfo(level: LevelName): LevelInfo {
  const info = LEVELS.find((item) => item.name === level);
  if (!info) {
    throw new Error(`Level tidak dikenal: ${level}`);
  }
  return info;
}

export function getAdjacentModules(slug: string): {
  previous: AcademyModule | null;
  next: AcademyModule | null;
} {
  const index = MODULES.findIndex((module) => module.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? MODULES[index - 1] : null,
    next: index < MODULES.length - 1 ? MODULES[index + 1] : null,
  };
}
