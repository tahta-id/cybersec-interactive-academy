export interface ModuleReference {
  title: string;
  url: string;
  publisher: string;
}

export interface PracticeCheckpoint {
  title: string;
  scenario: string;
  steps: string[];
  evidence: string;
  cleanup: string;
  safety: string;
}

export const MODULE_REFERENCES: Record<string, ModuleReference[]> = {
  "01-cia-triad-threat-modeling": [
    {
      title: "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
      url: "https://csrc.nist.gov/pubs/sp/800/30/r1/final",
      publisher: "NIST",
    },
    {
      title: "OWASP Threat Modeling Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html",
      publisher: "OWASP",
    },
    {
      title: "NIST Cybersecurity Framework",
      url: "https://www.nist.gov/cyberframework",
      publisher: "NIST",
    },
  ],
  "02-jaringan-protokol-web": [
    {
      title: "RFC 9293 — Transmission Control Protocol",
      url: "https://www.rfc-editor.org/rfc/rfc9293",
      publisher: "IETF",
    },
    {
      title: "RFC 1035 — Domain Names",
      url: "https://www.rfc-editor.org/rfc/rfc1035",
      publisher: "IETF",
    },
    {
      title: "RFC 8446 — TLS 1.3",
      url: "https://www.rfc-editor.org/rfc/rfc8446",
      publisher: "IETF",
    },
  ],
  "03-linux-hardening-manajemen-akses": [
    {
      title: "CIS Benchmarks",
      url: "https://www.cisecurity.org/cis-benchmarks",
      publisher: "Center for Internet Security",
    },
    {
      title: "NIST SP 800-53 Rev. 5 — Security and Privacy Controls",
      url: "https://csrc.nist.gov/pubs/sp/800/53/r5/final",
      publisher: "NIST",
    },
    {
      title: "OpenSSH Manual Pages",
      url: "https://www.openssh.com/manual.html",
      publisher: "OpenSSH",
    },
  ],
  "04-kriptografi-terapan": [
    {
      title: "OWASP Password Storage Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
      publisher: "OWASP",
    },
    {
      title: "OWASP Cryptographic Storage Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html",
      publisher: "OWASP",
    },
    {
      title: "NIST SP 800-132 — Password-Based Key Derivation",
      url: "https://csrc.nist.gov/pubs/sp/800/132/final",
      publisher: "NIST",
    },
  ],
  "05-recon-vulnerability-scanning": [
    {
      title: "NIST SP 800-115 — Security Testing and Assessment",
      url: "https://csrc.nist.gov/pubs/sp/800/115/final",
      publisher: "NIST",
    },
    {
      title: "OWASP Web Security Testing Guide",
      url: "https://owasp.org/projects/web-security-testing-guide",
      publisher: "OWASP",
    },
    {
      title: "Nmap Reference Guide",
      url: "https://nmap.org/book/",
      publisher: "Nmap Project",
    },
  ],
  "06-sql-injection": [
    {
      title: "OWASP SQL Injection Prevention Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
      publisher: "OWASP",
    },
    {
      title: "OWASP OS Command Injection Defense Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html",
      publisher: "OWASP",
    },
    {
      title: "CWE-89 — SQL Injection",
      url: "https://cwe.mitre.org/data/definitions/89.html",
      publisher: "MITRE",
    },
  ],
  "07-client-side-security": [
    {
      title: "OWASP Cross Site Scripting Prevention Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      publisher: "OWASP",
    },
    {
      title: "OWASP Cross-Site Request Forgery Prevention Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html",
      publisher: "OWASP",
    },
    {
      title: "MDN — Cross-Origin Resource Sharing (CORS)",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
      publisher: "MDN",
    },
  ],
  "08-broken-access-control-jwt": [
    {
      title: "OWASP Top 10 2021 A01 — Broken Access Control",
      url: "https://top10.owasp.org/2021/A01_2021-Broken_Access_Control/",
      publisher: "OWASP",
    },
    {
      title: "OWASP Authorization Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      publisher: "OWASP",
    },
    {
      title: "RFC 8725 — JWT Best Current Practices",
      url: "https://www.rfc-editor.org/rfc/rfc8725",
      publisher: "IETF",
    },
  ],
  "09-privilege-escalation-container-security": [
    {
      title: "OWASP Docker Security Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html",
      publisher: "OWASP",
    },
    {
      title: "NIST SP 800-190 — Application Container Security Guide",
      url: "https://csrc.nist.gov/pubs/sp/800/190/final",
      publisher: "NIST",
    },
    {
      title: "Linux capabilities(7)",
      url: "https://man7.org/linux/man-pages/man7/capabilities.7.html",
      publisher: "Linux man-pages",
    },
  ],
  "10-threat-hunting-siem": [
    {
      title: "MITRE ATT&CK",
      url: "https://attack.mitre.org/",
      publisher: "MITRE",
    },
    {
      title: "SigmaHQ Sigma Rules",
      url: "https://sigmahq.io/",
      publisher: "SigmaHQ",
    },
    {
      title: "NIST SP 800-92 — Computer Security Log Management",
      url: "https://csrc.nist.gov/pubs/sp/800/92/final",
      publisher: "NIST",
    },
  ],
  "11-incident-response-forensics": [
    {
      title: "NIST SP 800-61 Rev. 2 — Incident Handling Guide",
      url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
      publisher: "NIST",
    },
    {
      title: "NIST SP 800-86 — Integrating Forensic Techniques",
      url: "https://csrc.nist.gov/pubs/sp/800/86/final",
      publisher: "NIST",
    },
    {
      title: "MITRE ATT&CK",
      url: "https://attack.mitre.org/",
      publisher: "MITRE",
    },
  ],
  "12-devsecops-ai-llm-security": [
    {
      title: "OWASP Software Assurance Maturity Model (SAMM)",
      url: "https://owasp.org/projects/samm",
      publisher: "OWASP",
    },
    {
      title: "OWASP Top 10 for LLM Applications",
      url: "https://genai.owasp.org/llm-top-10/",
      publisher: "OWASP GenAI Security Project",
    },
    {
      title: "NIST AI Risk Management Framework",
      url: "https://www.nist.gov/itl/ai-risk-management-framework",
      publisher: "NIST",
    },
    {
      title: "Supply-chain Levels for Software Artifacts (SLSA)",
      url: "https://slsa.dev/",
      publisher: "SLSA",
    },
  ],
};

export const PRACTICAL_CHECKPOINTS: Record<string, PracticeCheckpoint> = {
  "01-cia-triad-threat-modeling": {
    title: "Threat model satu sistem sederhana",
    scenario:
      "Buat diagram aplikasi catatan pribadi di localhost: pengguna, aplikasi, database, penyimpanan, dan satu endpoint simpan.",
    steps: [
      "Tuliskan aset penting, pihak yang mempercayakan data, dan batas kepercayaan.",
      "Identifikasi ancaman terhadap kerahasiaan, integritas, dan ketersediaan.",
      "Petakan kontrol yang ada, kontrol tambahan, owner, dan residual risk.",
      "Prioritaskan tindakan berdasarkan dampak dan kemungkinan, bukan hanya ketakutan.",
    ],
    evidence:
      "Diagram sistem plus tabel ancaman, dampak, likelihood, kontrol, owner, dan residual risk.",
    cleanup:
      "Hapus catatan uji dan pastikan diagram tidak memuat data atau rahasia nyata.",
    safety:
      "Latihan ini hanya pada aplikasi buatan sendiri; jangan memakai data perusahaan atau kredensial nyata.",
  },
  "02-jaringan-protokol-web": {
    title: "Amati DNS, TCP, HTTPS, dan HTTP",
    scenario:
      "Jalankan HTTP server lokal sendiri dan kirim satu request aman tanpa data sensitif.",
    steps: [
      "Amati method, path, header, body jika ada, status, dan respons.",
      "Jelaskan tahap DNS resolution, TCP, TLS bila HTTPS, lalu HTTP request/response.",
      "Identifikasi data mana yang terenkripsi, mana yang tetap terlihat, dan mana yang dikirim DNS.",
      "Bandingkan HTTP dan HTTPS pada lab sendiri jika memungkinkan.",
    ],
    evidence:
      "Output request/response, diagram alur paket, dan catatan perbedaan transport security vs authentication/authorization.",
    cleanup:
      "Hentikan server, hapus payload sementara, dan tutup koneksi packet capture bila dipakai.",
    safety:
      "Tidak memindai host pihak lain; semua traffic hanya ke localhost atau host yang Anda miliki.",
  },
  "03-linux-hardening-manajemen-akses": {
    title: "Audit akun, permission, sudo, dan SSH di VM lab",
    scenario:
      "Gunakan VM atau kontainer lab terisolasi untuk memeriksa konfigurasi akses pada satu layanan.",
    steps: [
      "Verifikasi user, group, UID/GID, dan pemilik proses.",
      "Periksa permission sensitive file dan lokasi world-writable pada scope lab.",
      "Audit sudo rules, authorized_keys, SSH config, password policy, dan service account.",
      "Buat perubahan minimal dengan backup konfigurasi untuk rollback.",
    ],
    evidence:
      "Checklist sebelum/sesudah, output audit, konfigurasi yang diubah, verifikasi akses valid ditolak/tetap berfungsi, dan rollback.",
    cleanup:
      "Kembalikan konfigurasi, hapus test user dan key sementara, lalu hentikan VM lab.",
    safety:
      "Jangan ubah SSH atau sudo pada server production tanpa konsol recovery dan izin admin.",
  },
  "04-kriptografi-terapan": {
    title: "Uji password hashing dan enkripsi autentik",
    scenario:
      "Gunakan aplikasi test lokal dengan data karangan untuk menguji penyimpanan kata sandi dan perlindungan file.",
    steps: [
      "Verifikasi kata sandi memakai Argon2id/bcrypt sesuai panduan framework dan plaintext tidak disimpan.",
      "Pastikan password verification berhasil untuk kata sandi benar dan gagal untuk kata sandi salah.",
      "Gunakan random nonce + AES-GCM atau algoritma high-level yang disetujui dengan kunci terpisah.",
      "Uji tamper detection dan pastikan kunci tidak disimpan bersama ciphertext.",
    ],
    evidence:
      "Test vector atau test otomatis, rejection password salah, tamper test gagal, dan konfigurasi key/nonce handling.",
    cleanup:
      "Hapus test key, plaintext, ciphertext, dan test data; jangan reuse kunci lab.",
    safety:
      "Jangan mengimplementasi kriptografi primitif baru; semua test hanya memakai data fiktif.",
  },
  "05-recon-vulnerability-scanning": {
    title: "Scan satu target lab dengan scope tertulis",
    scenario:
      "Jalankan scan non-destruktif pada aplikasi lokal atau sistem lab yang Anda miliki.",
    steps: [
      "Catat scope, otorisasi, target, rentang waktu, rate limit, dan aturan exclusion.",
      "Buat baseline dan pilih checks pasif/non-destruktif terlebih dahulu.",
      "Verifikasi finding dengan reproduksi aman; bedakan true positive, false positive, dan informational.",
      "Catat remediation ownership dan rescan setelah perbaikan.",
    ],
    evidence:
      "Scan configuration, output, reproduction, severity, impact, remediation, dan hasil rescan.",
    cleanup:
      "Hentikan target, hapus test data, sanitize hasil scan, dan jangan menyimpan rahasia hasil finding.",
    safety:
      "Scan hanya sistem sendiri atau dengan izin tertulis; hindari checks exploit, brute force, atau denial of service.",
  },
  "06-sql-injection": {
    title: "SQLi pada vulnerable-vs-patched lab",
    scenario:
      "Jalankan Docker lab opsional pada port loopback atau aplikasi test lokal dengan endpoint rentan dan aman.",
    steps: [
      "Coba password salah, kredensial valid, dan payload `' OR '1'='1' --`.",
      "Amati perbedaan response pada endpoint rentan dan aman.",
      "Periksa query shape dan logs tanpa mengekspos credential nyata.",
      "Jalankan regression test valid login + injection rejection pada mode aman.",
    ],
    evidence:
      "Vulnerable bypass berhasil hanya pada endpoint sengaja rentan; secure mode menolak; query memakai bound parameter; test suite lulus.",
    cleanup:
      "`docker compose down`, hapus test database/artifact, hentikan test server, dan reset test account.",
    safety:
      "Gunakan data karangan pada lab terisolasi tanpa jaringan; jangan mengirim payload ke sistem pihak lain.",
  },
  "07-client-side-security": {
    title: "Uji XSS, CSRF, dan CORS pada aplikasi sendiri",
    scenario:
      "Gunakan form, session, dan API pada aplikasi lokal sendiri dengan test user yang tidak punya data nyata.",
    steps: [
      "Masukkan safe XSS marker dan pastikan output terescape; jangan memuat skrip eksternal.",
      "Uji state-changing request tanpa Origin/Referer valid dan dengan session test.",
      "Periksa CSRF token/SameSite serta Secure/HttpOnly/SameSite pada cookie.",
      "Periksa CORS actual request + preflight; pastikan origin lain tidak mendapat akses.",
    ],
    evidence:
      "Marker tidak dieksekusi, cross-origin request ditolak, injection disanitasi/di-escape, header aman, dan authorization tetap server-side.",
    cleanup:
      "Hapus test content, session, marker, test user, dan cookie; hentikan aplikasi test.",
    safety:
      "Tidak menguji XSS/CSRF pada situs orang lain; payload hanya harmless marker di lab sendiri.",
  },
  "08-broken-access-control-jwt": {
    title: "Matriks akses dan test token",
    scenario:
      "Buat test user A, test user B, administrator lab, dan resource milik masing-masing user.",
    steps: [
      "Buat matriks read/write untuk resource sendiri, resource user lain, dan admin operation.",
      "Ubah object ID pada request sambil tetap memakai session test user A.",
      "Pastikan permission diverifikasi server-side untuk setiap operation, bukan hanya di UI.",
      "Uji token expired, signature invalid, algorithm confusion, issuer/audience salah, dan role injection.",
    ],
    evidence:
      "Owner diizinkan, nonowner 403, unauthenticated 401, forged token ditolak, least-privilege checks, dan audit event.",
    cleanup:
      "Reset test account, token, role, resource, dan audit test data.",
    safety:
      "Token dan data test bersifat karangan; jangan memodifikasi ID/resource pengguna sungguhan.",
  },
  "09-privilege-escalation-container-security": {
    title: "Audit least privilege kontainer",
    scenario:
      "Jalankan container lab buatan sendiri dan inspeksi konfigurasi runtime.",
    steps: [
      "Verifikasi non-root user, read-only rootfs, cap_drop, no-new-privileges, seccomp, dan tidak ada Docker socket.",
      "Periksa secrets mount, network exposure, image pinning/digest, resource limits, dan update policy.",
      "Uji write pada rootfs gagal dan process tidak memperoleh capability tambahan.",
      "Scan image dan bandingkan sebelum/sesudah perbaikan.",
    ],
    evidence:
      "`docker inspect`, checklist compose, hasil image scan, test read-only, listed capabilities, dan logs.",
    cleanup:
      "`docker compose down`, hapus test volume/image bila aman, dan hentikan process test.",
    safety:
      "Jangan menguji privilege escalation pada host/shared container; gunakan VM atau kontainer lab terpisah.",
  },
  "10-threat-hunting-siem": {
    title: "Sigma detection untuk skenario sintetis",
    scenario:
      "Buat dataset log test berisi beberapa login gagal lalu login sukses dari akun/IP karangan.",
    steps: [
      "Petakan skenario ke MITRE ATT&CK technique dan identifikasi data source.",
      "Tulis Sigma rule logsource, selections, condition, false positives, dan tags.",
      "Konversi rule ke query SIEM lab dan uji match + non-match.",
      "Ukur false positive/false negative; triage finding dengan timeline.",
    ],
    evidence:
      "Sample logs sintetis, rule, query output, test match/nonmatch, FP/FN notes, dan triage summary.",
    cleanup:
      "Disable test rule, hapus log test, dan jangan menyertakan data user/production.",
    safety:
      "Detection test hanya pada log sintetis di lab; jangan query data pengguna nyata.",
  },
  "11-incident-response-forensics": {
    title: "Incident response sintetis + chain of custody",
    scenario:
      "Gunakan skenario insiden buatan sendiri dengan alert, log, dan salinan evidence di lab.",
    steps: [
      "Triage scope; jaga original evidence dan pisahkan working copy.",
      "Catat custodian, timestamp UTC, source, action, tool version, dan reason.",
      "Verifikasi hash before/after; buat timeline; korelasikan log.",
      "Jalankan containment, eradication, recovery, verification, dan lessons learned checklist.",
    ],
    evidence:
      "Incident timeline, evidence log, hashes, findings, actions, owners, recovery verification, dan retrospective.",
    cleanup:
      "Restore lab; pertahankan evidence hanya sesuai policy; hapus test artifact.",
    safety:
      "Jangan memodifikasi original evidence, memusnahkan bukti, atau memakai data insiden nyata.",
  },
  "12-devsecops-ai-llm-security": {
    title: "CI security gate + threat model LLM",
    scenario:
      "Gunakan repo test dengan aplikasi yang menambahkan satu fitur LLM; gunakan test secret karangan.",
    steps: [
      "Tambahkan SAST, dependency scanning, secret scanning, unit test, SBOM, dan policy checks ke CI.",
      "Gagalkan pipeline pada high finding yang punya kondisi nyata; pin action/image dan least privilege.",
      "Threat-model prompt injection, data leakage, excessive agency, output injection, dan supply chain.",
      "Batasi tools/data/origin, validasi output, pisahkan instruksi tepercaya, dan tambahkan human approval.",
      "Jalankan test prompt injection, data exfiltration, unsafe tool call, dan incorrect output.",
    ],
    evidence:
      "Pipeline logs, scan findings, SBOM/attestation, policy results, test cases, approvals, dan remediation.",
    cleanup:
      "Rotasi test secret bila terekspos, revert test repo, hapus test data, dan disable test tools.",
    safety:
      "Jangan memakai secrets nyata atau membiarkan LLM mengakses data/production/system berlebihan.",
  },
};
