from __future__ import annotations

import json
import os
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
LOG_DIR = ROOT / "cars"
LOG_FILE = LOG_DIR / "logins.txt"
TYPE_LOG_FILES = {
    "callback": LOG_DIR / "calls.txt",
    "test-drive": LOG_DIR / "test_drive.txt",
    "service": LOG_DIR / "online_zap.txt",
    "new-car": LOG_DIR / "new_cars.txt",
    "feedback": LOG_DIR / "reviews.txt",
}
MAX_BODY = 16_384
lock = Lock()

ALLOWED_FIELDS = {
    "type", "name", "phone", "email", "car", "date", "location",
    "comment", "message", "topic", "rating"
}

def clean(value: object, limit: int = 1000) -> str:
    return str(value or "").replace("\r", " ").replace("\n", " ").strip()[:limit]

class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path: str) -> str:
        relative = urlparse(path).path.lstrip("/") or "index.html"
        target = (ROOT / relative).resolve()
        if LOG_DIR.resolve() in target.parents or target == LOG_DIR.resolve():
            return str(ROOT / "__private__")
        return str(target)

    def end_headers(self) -> None:
        origin = self.headers.get("Origin", "")
        if origin == "null" or origin.startswith("http://127.0.0.1:") or origin.startswith("http://localhost:"):
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        super().end_headers()

    def do_OPTIONS(self) -> None:
        if urlparse(self.path).path != "/api/submissions":
            self.send_error(404)
            return
        self.send_response(204)
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Max-Age", "600")
        self.end_headers()
    def do_POST(self) -> None:
        if urlparse(self.path).path != "/api/submissions":
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > MAX_BODY:
                raise ValueError("invalid request size")
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
            if not isinstance(payload, dict):
                raise ValueError("invalid payload")
            record = {
                "created_at": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
                **{key: clean(payload.get(key)) for key in ALLOWED_FIELDS if payload.get(key) is not None},
            }
            if not record.get("type") or not record.get("name") or not (record.get("phone") or record.get("email")):
                raise ValueError("required fields are missing")
            LOG_DIR.mkdir(exist_ok=True)
            with lock:
                with TYPE_LOG_FILES.get(record.get("type"), LOG_FILE).open("a", encoding="utf-8") as log:
                    log.write(json.dumps(record, ensure_ascii=False) + "\n")
            response = json.dumps({"ok": True}, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(response)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(response)
        except (ValueError, json.JSONDecodeError, UnicodeDecodeError) as error:
            response = json.dumps({"ok": False, "error": str(error)}).encode("utf-8")
            self.send_response(400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(response)))
            self.end_headers()
            self.wfile.write(response)

if __name__ == "__main__":
    os.chdir(ROOT)
    server = ThreadingHTTPServer(("127.0.0.1", 8765), Handler)
    print("Autodrive: http://127.0.0.1:8765")
    server.serve_forever()
