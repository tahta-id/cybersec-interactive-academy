"""Uji cepat endpoint lab SQL injection di localhost.

Jalankan setelah container aktif:

    python demo.py

Skrip ini hanya mengirim permintaan ke 127.0.0.1:5000 milikmu sendiri.
"""

from __future__ import annotations

import json
import sys
import urllib.error
import urllib.request
from typing import Any

BASE_URL = "http://127.0.0.1:5000"


def request_json(method: str, path: str, payload: dict[str, Any] | None = None):
    data = None
    headers = {"Accept": "application/json"}
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"

    request = urllib.request.Request(
        f"{BASE_URL}{path}",
        data=data,
        headers=headers,
        method=method,
    )

    try:
        with urllib.request.urlopen(request, timeout=5) as response:
            return response.status, json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        body = error.read().decode("utf-8")
        try:
            parsed = json.loads(body)
        except json.JSONDecodeError:
            parsed = {"error": body}
        return error.code, parsed
    except urllib.error.URLError as error:
        print(f"[!] Tidak dapat terhubung ke {BASE_URL}.")
        print(f"    {error.reason}")
        print("    Jalankan: docker compose up -d --build")
        sys.exit(1)


def summarize(label: str, status: int, body: dict[str, Any]) -> None:
    if body.get("authenticated"):
        user = body.get("user", {})
        detail = f"role={user.get('role', '?')} user={user.get('username', '?')}"
    else:
        detail = body.get("error", "tidak terautentikasi")
    print(f"  {label:<28} -> {status}  {detail}")


def main() -> None:
    print(f"Lab SQL injection: {BASE_URL}\n")

    status, health = request_json("GET", "/health")
    print(f"[health] {status} {health}\n")

    print("[vulnerable] endpoint sengaja rentan")
    summarize(
        "kredensial valid",
        *request_json(
            "POST",
            "/api/vulnerable/login",
            {"username": "admin", "password": "S3cr3tAdmin#2026"},
        ),
    )
    summarize(
        "password salah",
        *request_json(
            "POST",
            "/api/vulnerable/login",
            {"username": "admin", "password": "salah"},
        ),
    )
    summarize(
        "payload bypass",
        *request_json(
            "POST",
            "/api/vulnerable/login",
            {"username": "' OR '1'='1' --", "password": "x"},
        ),
    )

    print("\n[secure] endpoint memakai parameterized query")
    summarize(
        "kredensial valid",
        *request_json(
            "POST",
            "/api/secure/login",
            {"username": "admin", "password": "S3cr3tAdmin#2026"},
        ),
    )
    summarize(
        "payload bypass",
        *request_json(
            "POST",
            "/api/secure/login",
            {"username": "' OR '1'='1' --", "password": "x"},
        ),
    )

    print("\nSelesai. Hentikan lab dengan: docker compose down")


if __name__ == "__main__":
    main()
