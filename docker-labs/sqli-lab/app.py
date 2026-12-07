"""Lab SQL injection lokal untuk CyberSec Interactive Academy.

PERINGATAN
==========
Endpoint /api/vulnerable/login sengaja dibuat rentan. Aplikasi ini hanya boleh
dijalankan di mesin lokal melalui container yang membatasi network, user, dan
filesystem (lihat docker-compose.yml). Jangan pernah mengekspos endpoint ini ke
jaringan publik atau memakai pola kode rentan di aplikasi nyata.

Fokus lab adalah injeksi SQL, sehingga kata sandi disimpan sebagai teks biasa
agar perbandingan dapat terjadi di dalam kueri. Aplikasi nyata wajib memakai
Argon2id, session yang aman, rate limiting, dan least privilege pada database.
"""

from __future__ import annotations

import os
import sqlite3
from typing import Any

from flask import Flask, Response, jsonify, request

DB_PATH = os.environ.get("LAB_DB_PATH", "/tmp/lab.db")

app = Flask(__name__)
app.config["JSON_SORT_KEYS"] = False

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL
);
"""

# Akun fiktif. Jangan dipakai di mana pun selain container lab ini.
SEED_USERS = [
    ("admin", "S3cr3tAdmin#2026", "administrator"),
    ("mahasiswa", "belajar123", "student"),
]


def get_connection() -> sqlite3.Connection:
    connection = sqlite3.connect(DB_PATH, timeout=10)
    connection.row_factory = sqlite3.Row
    return connection


def init_db() -> None:
    connection = get_connection()
    try:
        with connection:
            connection.executescript(SCHEMA)
            connection.executemany(
                "INSERT OR IGNORE INTO users (username, password, role) "
                "VALUES (?, ?, ?)",
                SEED_USERS,
            )
    finally:
        connection.close()


def row_to_user(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "username": row["username"],
        "role": row["role"],
    }


def read_credentials() -> tuple[str, str]:
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        payload = {}
    username = str(payload.get("username", ""))[:200]
    password = str(payload.get("password", ""))[:200]
    return username, password


@app.after_request
def add_safety_headers(response: Response) -> Response:
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "no-referrer"
    response.headers["Cache-Control"] = "no-store"
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; "
        "script-src 'self' 'unsafe-inline'; "
        "style-src 'self' 'unsafe-inline'; "
        "connect-src 'self'; "
        "img-src 'self' data:; "
        "frame-ancestors 'none'; "
        "base-uri 'none'; "
        "form-action 'self'"
    )
    response.headers["Server"] = "sqli-lab"
    return response


@app.get("/health")
def health() -> Response:
    connection = get_connection()
    try:
        user_count = connection.execute("SELECT COUNT(*) FROM users").fetchone()[0]
    finally:
        connection.close()
    return jsonify(
        {
            "status": "ok",
            "lab": "sqli-local",
            "users": user_count,
            "exposure": "127.0.0.1:5000",
        }
    )


@app.post("/api/vulnerable/login")
def vulnerable_login() -> Response:
    """Sengaja rentan: input digabung langsung ke string kueri."""

    username, password = read_credentials()

    # RENTAN: data pengguna menjadi bagian dari sintaks SQL.
    query = (
        "SELECT id, username, role FROM users "
        f"WHERE username = '{username}' AND password = '{password}'"
    )

    connection = get_connection()
    try:
        row = connection.execute(query).fetchone()
    except sqlite3.Error as error:
        return (
            jsonify(
                {
                    "authenticated": False,
                    "mode": "vulnerable",
                    "error": "SQL error",
                    "detail": str(error),
                    "debug": {"query": query},
                }
            ),
            500,
        )
    finally:
        connection.close()

    if row is None:
        return (
            jsonify(
                {
                    "authenticated": False,
                    "mode": "vulnerable",
                    "error": "Username atau password salah.",
                    "debug": {"query": query},
                }
            ),
            401,
        )

    return jsonify(
        {
            "authenticated": True,
            "mode": "vulnerable",
            "user": row_to_user(row),
            "warning": "Endpoint ini sengaja rentan. Hanya untuk lab lokal.",
            "debug": {"query": query},
        }
    )


@app.post("/api/secure/login")
def secure_login() -> Response:
    """Diperbaiki: nilai diikat sebagai parameter, bukan sintaks SQL."""

    username, password = read_credentials()

    # AMAN: struktur kueri tetap; driver database mengikat nilai sebagai data.
    query = (
        "SELECT id, username, role FROM users "
        "WHERE username = ? AND password = ?"
    )

    connection = get_connection()
    try:
        row = connection.execute(query, (username, password)).fetchone()
    finally:
        connection.close()

    if row is None:
        return (
            jsonify(
                {
                    "authenticated": False,
                    "mode": "secure",
                    "error": "Username atau password salah.",
                    "debug": {
                        "query": query,
                        "parameters": "diikat oleh driver, tidak digabung",
                    },
                }
            ),
            401,
        )

    return jsonify(
        {
            "authenticated": True,
            "mode": "secure",
            "user": row_to_user(row),
            "debug": {
                "query": query,
                "parameters": "diikat oleh driver, tidak digabung",
            },
        }
    )


INDEX_HTML = """<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SQL Injection Lab — localhost</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #04080f;
      --panel: #08111c;
      --line: rgba(148, 163, 184, 0.14);
      --muted: #8b9bb0;
      --text: #d7e2ef;
      --mint: #34d399;
      --mint-soft: rgba(52, 211, 153, 0.09);
      --rose: #fb7185;
      --amber: #fbbf24;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background:
        radial-gradient(ellipse 70% 50% at 50% -10%, rgba(16, 185, 129, 0.16), transparent 60%),
        var(--bg);
      color: var(--text);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    }
    .wrap { width: min(980px, calc(100% - 40px)); margin: 0 auto; padding: 44px 0 64px; }
    .badge {
      display: inline-flex; align-items: center; gap: 8px;
      border: 1px solid rgba(52, 211, 153, 0.24);
      background: rgba(52, 211, 153, 0.06);
      color: #a7f3d0; border-radius: 999px;
      padding: 7px 12px; font: 600 10px/1 ui-monospace, SFMono-Regular, Consolas, monospace;
      letter-spacing: 0.16em; text-transform: uppercase;
    }
    .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--mint); box-shadow: 0 0 10px var(--mint); }
    h1 { margin: 18px 0 0; font-size: clamp(32px, 6vw, 52px); line-height: 1.02; letter-spacing: -0.045em; }
    h1 span { color: var(--mint); }
    .lead { max-width: 680px; margin: 16px 0 0; color: var(--muted); font-size: 14px; line-height: 1.8; }
    .warning {
      margin-top: 24px; display: flex; gap: 12px; align-items: flex-start;
      border: 1px solid rgba(251, 191, 36, 0.22); background: rgba(251, 191, 36, 0.045);
      border-radius: 12px; padding: 14px 16px; color: #fde68a; font-size: 12px; line-height: 1.7;
    }
    .warning strong { color: #fef3c7; }
    .grid { display: grid; grid-template-columns: 1.02fr 0.98fr; gap: 18px; margin-top: 24px; }
    .card {
      border: 1px solid var(--line); border-radius: 16px;
      background: rgba(8, 17, 28, 0.82); overflow: hidden;
    }
    .card-head {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 14px 18px; border-bottom: 1px solid rgba(148, 163, 184, 0.1);
      font: 600 10px/1 ui-monospace, monospace; letter-spacing: 0.09em; text-transform: uppercase; color: #94a3b8;
    }
    .card-body { padding: 18px; }
    .modes { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 18px; }
    .mode {
      border: 1px solid var(--line); background: rgba(255,255,255,0.02); color: #94a3b8;
      border-radius: 10px; padding: 10px; cursor: pointer; font: 600 11px/1 ui-monospace, monospace;
      transition: 150ms ease;
    }
    .mode:hover { border-color: rgba(148, 163, 184, 0.3); color: #e2e8f0; }
    .mode.active.vulnerable { border-color: rgba(251, 113, 133, 0.4); background: rgba(251, 113, 133, 0.08); color: #fecdd3; }
    .mode.active.secure { border-color: rgba(52, 211, 153, 0.4); background: var(--mint-soft); color: #a7f3d0; }
    label.field { display: block; margin-top: 12px; }
    label.field span { display: block; margin-bottom: 6px; color: #7f91a8; font: 600 9px/1 ui-monospace, monospace; letter-spacing: 0.14em; text-transform: uppercase; }
    input {
      width: 100%; border: 1px solid var(--line); border-radius: 9px;
      background: rgba(0,0,0,0.3); color: #e2e8f0; padding: 11px 12px;
      font: 12px/1.4 ui-monospace, SFMono-Regular, Consolas, monospace; outline: none;
    }
    input:focus { border-color: rgba(52, 211, 153, 0.5); box-shadow: 0 0 0 3px rgba(52, 211, 153, 0.09); }
    .presets { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }
    .preset {
      border: 1px solid rgba(148, 163, 184, 0.14); border-radius: 999px;
      background: transparent; color: #8b9bb0; padding: 6px 10px;
      font: 10px/1 ui-monospace, monospace; cursor: pointer;
    }
    .preset:hover { color: #d1fae5; border-color: rgba(52, 211, 153, 0.35); }
    .submit {
      width: 100%; margin-top: 16px; border: 0; border-radius: 10px;
      background: var(--mint); color: #022c22; padding: 13px 16px;
      font: 700 12px/1 ui-sans-serif, system-ui, sans-serif; cursor: pointer;
    }
    .submit:hover { background: #6ee7b7; }
    .submit:disabled { opacity: 0.55; cursor: wait; }
    .response-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
    .status { font: 700 10px/1 ui-monospace, monospace; letter-spacing: 0.1em; text-transform: uppercase; color: #94a3b8; }
    .status.ok { color: #6ee7b7; }
    .status.bad { color: #fda4af; }
    pre {
      margin: 0; border: 1px solid rgba(148, 163, 184, 0.1); border-radius: 10px;
      background: #03070d; padding: 12px; overflow: auto;
      color: #aebccf; font: 10.5px/1.75 ui-monospace, SFMono-Regular, Consolas, monospace;
      min-height: 170px; white-space: pre-wrap; word-break: break-word;
    }
    .query-box { margin-top: 12px; }
    .query-box p { margin: 0 0 6px; color: #7f91a8; font: 600 9px/1 ui-monospace, monospace; letter-spacing: 0.13em; text-transform: uppercase; }
    .endpoints { margin-top: 18px; border-top: 1px dashed rgba(148, 163, 184, 0.14); padding-top: 14px; }
    .endpoint { display: flex; align-items: flex-start; gap: 10px; margin-top: 9px; font: 10.5px/1.6 ui-monospace, monospace; color: #7f91a8; }
    .method { display: inline-block; min-width: 34px; color: #fcd34d; font-weight: 700; }
    .method.get { color: #7dd3fc; }
    .foot { margin-top: 22px; color: #64748b; font-size: 11px; line-height: 1.8; }
    .foot code { color: #a7f3d0; }
    @media (max-width: 800px) {
      .grid { grid-template-columns: 1fr; }
      .wrap { padding-top: 28px; }
    }
  </style>
</head>
<body>
  <main class="wrap">
    <div class="badge"><span class="dot"></span> Localhost only · port 5000</div>
    <h1>SQL Injection <span>Lab</span></h1>
    <p class="lead">
      Dua endpoint, satu input yang sama. Mode <strong>Rentan</strong> merangkai
      string kueri secara langsung. Mode <strong>Aman</strong> memakai
      parameterized query. Semua data fiktif dan hanya hidup di dalam container ini.
    </p>

    <div class="warning">
      <span aria-hidden="true">⚠</span>
      <div>
        <strong>Hanya untuk pembelajaran lokal.</strong> Jangan mengekspos lab ini
        ke jaringan publik. Jangan memakai payload yang sama terhadap sistem milik
        orang lain tanpa izin tertulis. Hentikan container dengan
        <code>docker compose down</code> setelah selesai.
      </div>
    </div>

    <div class="grid">
      <section class="card">
        <div class="card-head"><span>Login playground</span><span>JSON API</span></div>
        <div class="card-body">
          <form id="login-form">
            <div class="modes" role="group" aria-label="Pilih mode endpoint">
              <button type="button" class="mode vulnerable active" data-mode="vulnerable">Rentan</button>
              <button type="button" class="mode secure" data-mode="secure">Aman</button>
            </div>

            <label class="field">
              <span>Username</span>
              <input id="username" name="username" value="admin" autocomplete="off" spellcheck="false">
            </label>
            <label class="field">
              <span>Password</span>
              <input id="password" name="password" value="S3cr3tAdmin#2026" autocomplete="off" spellcheck="false">
            </label>

            <div class="presets" aria-label="Preset input">
              <button type="button" class="preset" data-user="admin" data-pass="S3cr3tAdmin#2026">Kredensial valid</button>
              <button type="button" class="preset" data-user="' OR '1'='1' --" data-pass="x">Bypass klasik</button>
              <button type="button" class="preset" data-user="admin' --" data-pass="x">Komentar username</button>
              <button type="button" class="preset" data-user="mahasiswa" data-pass="belajar123">Akun mahasiswa</button>
            </div>

            <button class="submit" id="submit" type="submit">Kirim ke endpoint</button>
          </form>

          <div class="endpoints">
            <div class="endpoint"><span class="method">GET</span><span>/health — status container</span></div>
            <div class="endpoint"><span class="method">GET</span><span>/ — halaman ini</span></div>
            <div class="endpoint"><span class="method">POST</span><span>/api/vulnerable/login — string interpolation</span></div>
            <div class="endpoint"><span class="method">POST</span><span>/api/secure/login — parameterized query</span></div>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="card-head"><span>Respons</span><span id="mode-label">vulnerable</span></div>
        <div class="card-body">
          <div class="response-meta">
            <span class="status" id="status">Menunggu permintaan</span>
            <span class="status" id="latency">—</span>
          </div>
          <pre id="output">Pilih mode, isi input, lalu kirim permintaan.

Respons JSON dan kueri yang dijalankan akan tampil di sini. Perhatikan
perbedaan mode rentan dan aman untuk payload yang sama.</pre>
          <div class="query-box">
            <p>Kueri yang dieksekusi</p>
            <pre id="query" style="min-height:70px">—</pre>
          </div>
          <p class="foot">
            Output debug sengaja ditampilkan agar kamu bisa membaca kueri.
            Di aplikasi produksi, detail error dan struktur kueri tidak boleh
            dikirim ke client.
          </p>
        </div>
      </section>
    </div>

    <p class="foot">
      <code>admin / S3cr3tAdmin#2026</code> · <code>mahasiswa / belajar123</code><br>
      Dibuat untuk CyberSec Interactive Academy. Container berjalan sebagai
      non-root, filesystem read-only, dan port hanya dipublikasikan ke
      <code>127.0.0.1</code>.
    </p>
  </main>

  <script>
    var currentMode = "vulnerable";
    var form = document.getElementById("login-form");
    var usernameInput = document.getElementById("username");
    var passwordInput = document.getElementById("password");
    var output = document.getElementById("output");
    var queryOutput = document.getElementById("query");
    var statusOutput = document.getElementById("status");
    var latencyOutput = document.getElementById("latency");
    var modeLabel = document.getElementById("mode-label");
    var submitButton = document.getElementById("submit");

    document.querySelectorAll("[data-mode]").forEach(function (button) {
      button.addEventListener("click", function () {
        currentMode = button.getAttribute("data-mode");
        document.querySelectorAll("[data-mode]").forEach(function (item) {
          item.classList.toggle("active", item === button);
        });
        modeLabel.textContent = currentMode;
        statusOutput.textContent = "Mode: " + currentMode;
        statusOutput.className = "status";
      });
    });

    document.querySelectorAll("[data-user]").forEach(function (button) {
      button.addEventListener("click", function () {
        usernameInput.value = button.getAttribute("data-user");
        passwordInput.value = button.getAttribute("data-pass");
        usernameInput.focus();
      });
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var started = performance.now();
      submitButton.disabled = true;
      statusOutput.textContent = "Mengirim…";
      statusOutput.className = "status";
      latencyOutput.textContent = "—";
      output.textContent = "Menunggu respons…";

      try {
        var response = await fetch("/api/" + currentMode + "/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: usernameInput.value,
            password: passwordInput.value
          })
        });

        var data = await response.json();
        var elapsed = Math.round(performance.now() - started);

        statusOutput.textContent = response.status + " " + response.statusText;
        statusOutput.className = "status " + (response.ok ? "ok" : "bad");
        latencyOutput.textContent = elapsed + " ms";
        output.textContent = JSON.stringify(data, null, 2);
        queryOutput.textContent = data.debug && data.debug.query
          ? data.debug.query
          : "Kueri tidak tersedia pada respons ini.";
      } catch (error) {
        statusOutput.textContent = "Gagal terhubung";
        statusOutput.className = "status bad";
        output.textContent = "Tidak dapat menghubungi API lokal.\\n\\n" + String(error);
        queryOutput.textContent = "—";
      } finally {
        submitButton.disabled = false;
      }
    });
  </script>
</body>
</html>
"""


@app.get("/")
def index() -> Response:
    return Response(INDEX_HTML, mimetype="text/html")


init_db()


if __name__ == "__main__":
    # Hanya untuk eksekusi lokal di luar container. Produksi lab memakai gunicorn.
    app.run(host="127.0.0.1", port=5000, debug=False)
