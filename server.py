"""
ZERALDA info TOOL — Standalone Web Store & Catalog Server
Pure-Python standard library HTTP server (zero pip dependencies) ready for Render & local run.
"""

import base64
import gzip
import hashlib
import hmac
import json
import mimetypes
import os
import re
import secrets
import shutil
import struct
import threading
import time
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, quote as url_quote, unquote as url_unquote, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
os.makedirs(DATA_DIR, exist_ok=True)

CATALOG_FILE = os.path.join(BASE_DIR, "security_catalog.json")
ORDERS_FILE = os.path.join(DATA_DIR, "orders.json")
CONTACTS_FILE = os.path.join(DATA_DIR, "contacts.json")
SECRETS_FILE = os.path.join(DATA_DIR, "dev_auth.json")
UTM_FILE = os.path.join(DATA_DIR, "utm_analytics.json")

IS_CLOUD_MODE = bool(os.environ.get("RENDER") or os.environ.get("CLOUD_MODE") == "1")
PORT = int(os.environ.get("PORT", "5050") or 5050)
API_KEY = (os.environ.get("GLOBAL_API_KEY") or os.environ.get("ADMIN_API_KEY") or "").strip()

_IO_LOCK = threading.RLock()
_RL_LOCK = threading.Lock()
_RL_BUCKETS = {}

_WILAYA_ZONE_2 = {"09", "35", "42"}
_WILAYA_ZONE_4 = {"03", "07", "17", "30", "32", "39", "45", "47", "51", "55", "57"}
_WILAYA_ZONE_5 = {"01", "08", "11", "33", "37", "49", "50", "52", "53", "54", "56", "58"}


def _now_iso():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _clean_utm_token(val, max_len=80):
    s = re.sub(r"[^a-zA-Z0-9_.\-/:]", "", str(val or "").strip())
    return s[:max_len]


def _record_utm_event(source, campaign, content, event_type, value=0.0):
    camp = _clean_utm_token(campaign, 96)
    if not camp:
        return False
    src = _clean_utm_token(source, 48) or "direct"
    cnt = _clean_utm_token(content, 64)
    ev = str(event_type or "visit").strip().lower()
    if ev not in ("visit", "view", "cart", "whatsapp", "order"):
        ev = "visit"
    with _IO_LOCK:
        db = load_json(UTM_FILE, {"groups": {}, "variants": {}, "updatedAt": ""})
        if not isinstance(db, dict):
            db = {"groups": {}, "variants": {}, "updatedAt": ""}
        groups = db.setdefault("groups", {})
        g = groups.setdefault(camp, {
            "source": src,
            "visits": 0,
            "views": 0,
            "carts": 0,
            "whatsapp": 0,
            "orders": 0,
            "revenueDzd": 0,
            "lastAt": "",
        })
        field_map = {"visit": "visits", "view": "views", "cart": "carts", "whatsapp": "whatsapp", "order": "orders"}
        g[field_map[ev]] = int(g.get(field_map[ev]) or 0) + 1
        if ev == "order" and value > 0:
            g["revenueDzd"] = int(g.get("revenueDzd") or 0) + int(round(value))
        g["source"] = src
        g["lastAt"] = _now_iso()
        if cnt:
            variants = db.setdefault("variants", {})
            v = variants.setdefault(cnt, {"visits": 0, "whatsapp": 0, "orders": 0, "revenueDzd": 0, "lastAt": ""})
            if ev in ("visit", "whatsapp", "order"):
                v[field_map[ev]] = int(v.get(field_map[ev]) or 0) + 1
            if ev == "order" and value > 0:
                v["revenueDzd"] = int(v.get("revenueDzd") or 0) + int(round(value))
            v["lastAt"] = _now_iso()
        db["updatedAt"] = _now_iso()
        save_json(UTM_FILE, db)
    return True


def _get_utm_scores():
    db = load_json(UTM_FILE, {"groups": {}, "variants": {}, "updatedAt": ""})
    groups = db.get("groups") if isinstance(db, dict) and isinstance(db.get("groups"), dict) else {}
    variants = db.get("variants") if isinstance(db, dict) and isinstance(db.get("variants"), dict) else {}
    scored = {}
    ranked = []
    for k, g in groups.items():
        if not isinstance(g, dict):
            continue
        visits = int(g.get("visits") or 0)
        views = int(g.get("views") or 0)
        carts = int(g.get("carts") or 0)
        wa = int(g.get("whatsapp") or 0)
        orders = int(g.get("orders") or 0)
        rev = int(g.get("revenueDzd") or 0)
        conv_score = visits * 1 + views * 2 + carts * 5 + wa * 8 + orders * 25
        entry = {
            "groupKey": k,
            "source": g.get("source") or "fb_group",
            "visits": visits,
            "views": views,
            "carts": carts,
            "whatsapp": wa,
            "orders": orders,
            "revenueDzd": rev,
            "conversionScore": conv_score,
            "lastAt": g.get("lastAt") or "",
        }
        scored[k] = entry
        ranked.append(entry)
    ranked.sort(key=lambda x: (-x["conversionScore"], -x["orders"], -x["whatsapp"], -x["visits"]))
    return {
        "success": True,
        "groups": scored,
        "topGroups": ranked[:50],
        "variants": variants,
        "updatedAt": db.get("updatedAt") or "",
    }


def load_json(path, default):
    if not os.path.isfile(path):
        return default
    with _IO_LOCK:
        try:
            with open(path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return default


def save_json(path, data):
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with _IO_LOCK:
        tmp = f"{path}.{os.getpid()}.{int(time.time() * 1000)}.tmp"
        try:
            with open(tmp, "w", encoding="utf-8") as f:
                json.dump(data, f, ensure_ascii=False, indent=2)
                f.flush()
                os.fsync(f.fileno())
            os.replace(tmp, path)
        finally:
            if os.path.exists(tmp):
                try:
                    os.remove(tmp)
                except Exception:
                    pass


def _extract_wilaya_code(wilaya_str):
    m = re.match(r"^\s*(\d{1,2})\b", str(wilaya_str or ""))
    if not m:
        return "16"
    num = max(1, min(58, int(m.group(1))))
    return f"{num:02d}"


def _normalize_dz_phone(phone_str):
    digits = re.sub(r"[^\d+]", "", str(phone_str or ""))
    if digits.startswith("+213"):
        digits = "0" + digits[4:]
    elif digits.startswith("00213"):
        digits = "0" + digits[5:]
    elif digits.startswith("213") and len(digits) >= 11:
        digits = "0" + digits[3:]
    if re.match(r"^0[567]\d{8}$", digits) or re.match(r"^0[234]\d{7}$", digits):
        return digits
    return ""


def get_shipping_config():
    rates = {}
    for idx in range(1, 59):
        code = f"{idx:02d}"
        if code == "16":
            rates[code] = {"domicile": 300, "stop_desk": 200}
        elif code in _WILAYA_ZONE_2:
            rates[code] = {"domicile": 500, "stop_desk": 350}
        elif code in _WILAYA_ZONE_4:
            rates[code] = {"domicile": 950, "stop_desk": 600}
        elif code in _WILAYA_ZONE_5:
            rates[code] = {"domicile": 1400, "stop_desk": 900}
        else:
            rates[code] = {"domicile": 700, "stop_desk": 450}

    cat = load_json(CATALOG_FILE, {})
    free_threshold = 0
    payment_info = {
        "storeAddress": "Zéralda, Alger",
        "baridimobEnabled": True,
        "ccpEnabled": True,
    }
    if isinstance(cat, dict):
        custom = cat.get("shippingRates")
        if isinstance(custom, dict):
            for k, v in custom.items():
                code = _extract_wilaya_code(k)
                if isinstance(v, dict):
                    rates[code] = {
                        "domicile": max(0, int(v.get("domicile", rates[code]["domicile"]))),
                        "stop_desk": max(0, int(v.get("stop_desk", rates[code]["stop_desk"]))),
                    }
        try:
            free_threshold = max(0, int(cat.get("freeShippingThreshold") or 0))
        except (TypeError, ValueError):
            free_threshold = 0
        if isinstance(cat.get("paymentInfo"), dict):
            payment_info.update(cat["paymentInfo"])

    return {
        "rates": rates,
        "pickupFee": 0,
        "freeThreshold": free_threshold,
        "paymentInfo": payment_info,
    }


def _get_totp_config():
    env_sec = re.sub(r"[^A-Z2-7]", "", (os.environ.get("DEV_TOTP_SECRET") or "").strip().upper())
    if env_sec:
        return env_sec, True
    cfg = load_json(SECRETS_FILE, {})
    sec = re.sub(r"[^A-Z2-7]", "", str(cfg.get("devTotpSecret") or "").strip().upper())
    confirmed = bool(cfg.get("devTotpConfirmed"))
    if not sec:
        sec = base64.b32encode(secrets.token_bytes(20)).decode("ascii").rstrip("=")
        cfg["devTotpSecret"] = sec
        cfg["devTotpConfirmed"] = False
        save_json(SECRETS_FILE, cfg)
    return sec, confirmed


def _verify_totp(secret_b32, code_str, window=1):
    clean = re.sub(r"\D", "", str(code_str or ""))
    if len(clean) != 6 or not secret_b32:
        return False
    try:
        pad = "=" * (-len(secret_b32) % 8)
        key = base64.b32decode(secret_b32 + pad, casefold=True)
    except Exception:
        return False
    now_step = int(time.time() // 30)
    for offset in range(-window, window + 1):
        msg = struct.pack(">Q", now_step + offset)
        digest = hmac.new(key, msg, hashlib.sha1).digest()
        pos = digest[-1] & 0x0F
        truncated = struct.unpack(">I", digest[pos:pos + 4])[0] & 0x7FFFFFFF
        if hmac.compare_digest(clean, f"{truncated % 1000000:06d}"):
            return True
    return False


def _session_secret():
    s = (os.environ.get("SESSION_SECRET") or API_KEY or "").strip()
    if s:
        return s
    cfg = load_json(SECRETS_FILE, {})
    if not cfg.get("sessionSecret"):
        cfg["sessionSecret"] = secrets.token_hex(32)
        save_json(SECRETS_FILE, cfg)
    return cfg["sessionSecret"]


def _sign_totp_cookie(ttl_hours=12):
    payload = {"totp": True, "exp": int(time.time()) + ttl_hours * 3600}
    raw = base64.urlsafe_b64encode(json.dumps(payload, separators=(",", ":")).encode("utf-8")).decode("ascii").rstrip("=")
    sig = hmac.new(_session_secret().encode("utf-8"), raw.encode("ascii"), hashlib.sha256).hexdigest()
    return f"{raw}.{sig}"


def _verify_totp_cookie(token):
    if not token or "." not in token:
        return False
    try:
        raw, sig = token.rsplit(".", 1)
        expected = hmac.new(_session_secret().encode("utf-8"), raw.encode("ascii"), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(sig, expected):
            return False
        pad = "=" * (-len(raw) % 4)
        data = json.loads(base64.urlsafe_b64decode(raw + pad).decode("utf-8"))
        return bool(data.get("totp")) and int(data.get("exp") or 0) >= int(time.time())
    except Exception:
        return False


class ReusableThreadingServer(ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


class StoreHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print(f"[{datetime.now().strftime('%H:%M:%S')}] {self.address_string()} - {fmt % args}", flush=True)

    def _client_ip(self):
        xff = (self.headers.get("X-Forwarded-For") or "").split(",")[0].strip()
        return xff or str(self.client_address[0])

    def _rate_limit(self, bucket, max_req=15, window_sec=60):
        now = time.time()
        key = (bucket, self._client_ip())
        with _RL_LOCK:
            hits = [t for t in _RL_BUCKETS.get(key, []) if now - t < window_sec]
            if len(hits) >= max_req:
                _RL_BUCKETS[key] = hits
                return False
            hits.append(now)
            _RL_BUCKETS[key] = hits
            if len(_RL_BUCKETS) > 2000:
                _RL_BUCKETS.clear()
        return True

    def _get_cookie(self, name):
        raw = self.headers.get("Cookie") or ""
        for part in raw.split(";"):
            if "=" in part:
                k, v = part.split("=", 1)
                if k.strip() == name:
                    return url_unquote(v.strip())
        return ""

    def _is_dev_authorized(self):
        if _verify_totp_cookie(self._get_cookie("zmt_dev_totp")):
            return True
        hk = (self.headers.get("X-API-Key") or "").strip()
        if hk and API_KEY and hmac.compare_digest(hk, API_KEY):
            return True
        return False

    def _send_security_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        if IS_CLOUD_MODE:
            self.send_header("Strict-Transport-Security", "max-age=31536000; includeSubDomains")

    def _send_json(self, data, status=200, extra_headers=None):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self._send_security_headers()
        if extra_headers:
            for k, v in extra_headers:
                self.send_header(k, v)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _send_file(self, file_path, ctype=None):
        if not os.path.isfile(file_path):
            self.send_response(404)
            self._send_security_headers()
            self.end_headers()
            return
        if not ctype:
            ctype, _ = mimetypes.guess_type(file_path)
            ctype = ctype or "application/octet-stream"
        size = os.path.getsize(file_path)
        accept_enc = (self.headers.get("Accept-Encoding") or "").lower()
        is_text = file_path.lower().endswith((".html", ".css", ".js", ".json", ".svg"))
        if is_text and "gzip" in accept_enc and 2048 <= size <= 5 * 1024 * 1024:
            with open(file_path, "rb") as f:
                gz = gzip.compress(f.read(), compresslevel=6)
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Vary", "Accept-Encoding")
            self.send_header("Cache-Control", "no-cache" if file_path.endswith(".html") else "public, max-age=3600")
            self._send_security_headers()
            self.send_header("Content-Length", str(len(gz)))
            self.end_headers()
            self.wfile.write(gz)
        else:
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Cache-Control", "no-cache" if file_path.endswith(".html") else "public, max-age=86400")
            self._send_security_headers()
            self.send_header("Content-Length", str(size))
            self.end_headers()
            with open(file_path, "rb") as f:
                shutil.copyfileobj(f, self.wfile)

    def do_HEAD(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self._send_security_headers()
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path in ("/health", "/api/health"):
            self._send_json({"status": "ok", "service": "zeralda-info-tool", "cloudMode": IS_CLOUD_MODE})
            return

        if path in ("/", "/index.html", "/offer", "/offer/", "/offer.html", "/contact", "/contact/", "/contact.html"):
            self._send_file(os.path.join(BASE_DIR, "index.html"), "text/html; charset=utf-8")
            return

        if path == "/api/public/security-catalog":
            cat = load_json(CATALOG_FILE, {"products": []})
            if not isinstance(cat, dict):
                cat = {"products": []}
            self._send_json(cat)
            return

        if path == "/api/public/shipping-rates":
            self._send_json({"success": True, **get_shipping_config()})
            return

        if path == "/api/public/utm-scores":
            self._send_json(_get_utm_scores())
            return

        if path == "/api/auth/dev-totp/status":
            sec, confirmed = _get_totp_config()
            verified = self._is_dev_authorized()
            otpauth = f"otpauth://totp/ZeraldaInfoTool:developer?secret={sec}&issuer=ZeraldaInfoTool"
            self._send_json({
                "success": True,
                "verified": verified,
                "confirmed": confirmed,
                "setupRequired": not confirmed,
                "otpauthUrl": "" if confirmed else otpauth,
            })
            return

        # Safe static asset serving
        rel = path.lstrip("/")
        base_real = os.path.realpath(BASE_DIR)
        target = os.path.realpath(os.path.join(base_real, rel))
        rel_norm = os.path.relpath(target, base_real).replace("\\", "/")
        safe_ext = (".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".svg", ".css", ".woff", ".woff2")
        is_safe_js = target.lower().endswith(".js") and rel_norm.startswith("shared/")
        is_blocked = rel_norm.startswith(("data/", ".git/", "automation/", "server.py"))
        if target.startswith(base_real + os.sep) and not is_blocked and (target.lower().endswith(safe_ext) or is_safe_js):
            self._send_file(target)
            return

        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self._send_security_headers()
        self.end_headers()
        self.wfile.write(b"<h1>404 - Page Not Found</h1><p><a href='/'>Retour a ZERALDA info TOOL</a></p>")

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path
        try:
            length = int(self.headers.get("Content-Length", 0))
        except (TypeError, ValueError):
            self._send_json({"success": False, "error": "Invalid Content-Length"}, status=400)
            return
        max_bytes = 12 * 1024 * 1024 if path == "/api/security-catalog/push" else 2 * 1024 * 1024
        if length < 0 or length > max_bytes:
            self._send_json({"success": False, "error": "Payload too large"}, status=413)
            return
        raw = self.rfile.read(length).decode("utf-8", errors="replace") if length > 0 else "{}"
        try:
            payload = json.loads(raw) if raw.strip() else {}
        except Exception:
            payload = {}

        if path == "/api/public/track-utm":
            if not self._rate_limit("track_utm", max_req=60, window_sec=60):
                self._send_json({"success": False, "error": "Too many requests"}, status=429)
                return
            ok = _record_utm_event(
                payload.get("source") or payload.get("utm_source"),
                payload.get("campaign") or payload.get("utm_campaign"),
                payload.get("content") or payload.get("utm_content"),
                payload.get("event") or "visit",
                float(payload.get("value") or 0),
            )
            self._send_json({"success": ok})
            return

        if path == "/api/public/contact":
            if not self._rate_limit("contact", max_req=10, window_sec=60):
                self._send_json({"success": False, "error": "Too many requests"}, status=429)
                return
            name = str(payload.get("name") or "").strip()[:120]
            email = str(payload.get("email") or "").strip()[:140]
            phone = str(payload.get("phone") or "").strip()[:40]
            subject = str(payload.get("subject") or "").strip()[:160]
            message = str(payload.get("message") or "").strip()[:800]
            if not name or (not email and not phone):
                self._send_json({"success": False, "error": "الاسم مع البريد الإلكتروني أو الهاتف مطلوبان"}, status=400)
                return
            with _IO_LOCK:
                contacts = load_json(CONTACTS_FILE, [])
                if not isinstance(contacts, list):
                    contacts = []
                contacts.insert(0, {
                    "id": f"cnt_{int(time.time() * 1000)}",
                    "name": name,
                    "email": email,
                    "phone": phone,
                    "subject": subject,
                    "message": message,
                    "createdAt": _now_iso(),
                })
                save_json(CONTACTS_FILE, contacts[:1000])
            self._send_json({"success": True, "message": "تم استلام رسالتك بنجاح!"})
            return

        if path == "/api/public/security-order":
            if not self._rate_limit("order", max_req=15, window_sec=60):
                self._send_json({"success": False, "error": "Too many requests"}, status=429)
                return
            name = str(payload.get("name") or "").strip()[:120]
            raw_phone = str(payload.get("phone") or "").strip()[:40]
            phone = _normalize_dz_phone(raw_phone)
            wilaya = str(payload.get("wilaya") or "16 - Alger").strip()[:80]
            commune = str(payload.get("commune") or "").strip()[:80]
            delivery_type = str(payload.get("deliveryType") or "domicile").strip().lower()
            if delivery_type not in ("domicile", "stop_desk", "pickup"):
                delivery_type = "domicile"
            payment_method = str(payload.get("paymentMethod") or ("store_cash" if delivery_type == "pickup" else "cod")).strip().lower()
            items = payload.get("items") if isinstance(payload.get("items"), list) else []
            if not name or not raw_phone or not items:
                self._send_json({"success": False, "error": "يرجى إدخال الاسم ورقم الهاتف واختيار منتج واحد على الأقل"}, status=400)
                return
            if not phone:
                self._send_json({"success": False, "error": "رقم الهاتف غير صالح"}, status=400)
                return

            cat = load_json(CATALOG_FILE, {})
            prods = (cat.get("products") or []) if isinstance(cat, dict) else []
            by_id = {str(p.get("id")): p for p in prods if isinstance(p, dict) and p.get("id")}
            subtotal = 0.0
            norm_items = []
            for it in items[:20]:
                if not isinstance(it, dict):
                    continue
                pid = str(it.get("id") or "").strip()
                qty = max(1, min(99, int(it.get("qty") or 1)))
                cat_p = by_id.get(pid)
                unit_price = float(cat_p.get("price") or 0) if cat_p else float(it.get("price") or 0)
                subtotal += unit_price * qty
                norm_items.append({
                    "id": pid,
                    "name": str((cat_p or {}).get("name") or it.get("name") or pid)[:140],
                    "qty": qty,
                    "price": unit_price,
                })
            ship_cfg = get_shipping_config()
            w_code = _extract_wilaya_code(wilaya)
            if delivery_type == "pickup":
                ship_fee = 0
            else:
                ship_fee = ship_cfg["rates"].get(w_code, {}).get(delivery_type, 700)
            if ship_cfg["freeThreshold"] > 0 and subtotal >= ship_cfg["freeThreshold"]:
                ship_fee = 0
            total = subtotal + ship_fee
            utm_data = payload.get("utm") if isinstance(payload.get("utm"), dict) else {}
            order_obj = {
                "id": f"ZIT-{int(time.time() * 1000) % 1000000}",
                "name": name,
                "phone": phone,
                "wilaya": wilaya,
                "commune": commune,
                "deliveryType": delivery_type,
                "paymentMethod": payment_method,
                "needInstall": bool(payload.get("needInstall")),
                "utm": {
                    "source": _clean_utm_token(utm_data.get("source"), 48),
                    "campaign": _clean_utm_token(utm_data.get("campaign"), 96),
                    "content": _clean_utm_token(utm_data.get("content"), 64),
                } if utm_data else {},
                "items": norm_items,
                "subtotal": subtotal,
                "shippingFee": ship_fee,
                "total": total,
                "status": "new",
                "createdAt": _now_iso(),
            }
            if utm_data and utm_data.get("campaign"):
                _record_utm_event(
                    utm_data.get("source") or "fb_group",
                    utm_data.get("campaign"),
                    utm_data.get("content") or "",
                    "order",
                    total,
                )
            with _IO_LOCK:
                orders = load_json(ORDERS_FILE, [])
                if not isinstance(orders, list):
                    orders = []
                orders.insert(0, order_obj)
                save_json(ORDERS_FILE, orders[:2000])
            self._send_json({"success": True, "order": order_obj, "message": "تم تسجيل طلبك بنجاح!"})
            return

        if path == "/api/auth/dev-totp/verify":
            if not self._rate_limit("dev_totp", max_req=10, window_sec=60):
                self._send_json({"success": False, "error": "محاولات كثيرة. انتظر دقيقة."}, status=429)
                return
            code = str(payload.get("code") or "").strip()
            sec, confirmed = _get_totp_config()
            if not _verify_totp(sec, code):
                self._send_json({"success": False, "error": "رمز Google Authenticator غير صحيح."}, status=401)
                return
            if not confirmed:
                cfg = load_json(SECRETS_FILE, {})
                cfg["devTotpConfirmed"] = True
                save_json(SECRETS_FILE, cfg)
            tok = _sign_totp_cookie()
            secure_flag = "; Secure" if IS_CLOUD_MODE else ""
            self._send_json(
                {"success": True, "verified": True},
                extra_headers=[("Set-Cookie", f"zmt_dev_totp={url_quote(tok, safe='')}; Path=/; Max-Age=43200; HttpOnly; SameSite=Lax{secure_flag}")],
            )
            return

        if path == "/api/auth/dev-totp/logout":
            secure_flag = "; Secure" if IS_CLOUD_MODE else ""
            self._send_json(
                {"success": True},
                extra_headers=[("Set-Cookie", f"zmt_dev_totp=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax{secure_flag}")],
            )
            return

        if path == "/api/security-catalog/update-item":
            if not self._is_dev_authorized():
                self._send_json({"success": False, "error": "مطلوب دخول المطور.", "devAuthRequired": True}, status=401)
                return
            item_id = str(payload.get("id") or "").strip()
            cur = load_json(CATALOG_FILE, {"products": []})
            found = next((p for p in (cur.get("products") or []) if isinstance(p, dict) and str(p.get("id")) == item_id), None)
            if not found:
                self._send_json({"success": False, "error": "المنتج غير موجود"}, status=404)
                return
            if "price" in payload:
                found["price"] = max(0, int(float(payload["price"] or 0)))
            if "oldPrice" in payload:
                found["oldPrice"] = int(float(payload["oldPrice"])) if payload["oldPrice"] else None
            if "promo" in payload:
                found["promo"] = bool(payload["promo"])
            if "hidden" in payload:
                found["hidden"] = bool(payload["hidden"])
            if "outOfStock" in payload:
                found["outOfStock"] = bool(payload["outOfStock"])
            cur["updatedAt"] = _now_iso()
            save_json(CATALOG_FILE, cur)
            self._send_json({"success": True, "product": found})
            return

        if path == "/api/security-catalog/push":
            if not self._is_dev_authorized():
                self._send_json({"success": False, "error": "Unauthorized"}, status=401)
                return
            prods = payload.get("products")
            if not isinstance(prods, list):
                self._send_json({"success": False, "error": "Missing products list"}, status=400)
                return
            cur = load_json(CATALOG_FILE, {})
            if not isinstance(cur, dict):
                cur = {}
            cur["products"] = prods
            cur["updatedAt"] = _now_iso()
            save_json(CATALOG_FILE, cur)
            self._send_json({"success": True, "total": len(prods), "updatedAt": cur["updatedAt"]})
            return

        self._send_json({"success": False, "error": "Not found"}, status=404)


def main():
    host = "0.0.0.0" if IS_CLOUD_MODE else "127.0.0.1"
    srv = ReusableThreadingServer((host, PORT), StoreHandler)
    print(f"ZERALDA info TOOL running on http://{host}:{PORT}/ (cloud={IS_CLOUD_MODE})", flush=True)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
