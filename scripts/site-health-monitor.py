"""Read-only public health check; no account credentials or live order requests."""
import concurrent.futures
import datetime
import html.parser
import json
import os
import time
import urllib.parse
import urllib.request

BASE = "https://londonbite.com"
PAGES = ["/", "/menu/pizza", "/menu/burgers"]
API = "/api/store?action=store"
MAX_IMAGE = 1_000_000
MAX_PAGE = 2_500_000
MAX_API = 2_000_000
MAX_TIME = 10.0
SAMPLE = 10


def fetch(path, limit, expected):
    url = urllib.parse.urljoin(BASE, path)
    if urllib.parse.urlsplit(url).hostname != "londonbite.com":
        raise ValueError("Non-local health probe")
    start = time.monotonic()
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "LondonBiteHealth/2.0"})
        with urllib.request.urlopen(req, timeout=MAX_TIME) as response:
            payload = response.read(limit + 1)
            content = response.headers.get_content_type()
            status = response.status
            final = response.url
        elapsed = time.monotonic() - start
        ok = status == 200 and final == url and content.startswith(expected) and 0 < len(payload) <= limit and elapsed <= MAX_TIME
        return (path, status, round(elapsed, 2), len(payload), content, ok), payload
    except Exception as error:
        return (path, 0, round(time.monotonic() - start, 2), 0, type(error).__name__, False), b""


class Photos(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = []
    def handle_starttag(self, tag, attrs):
        if tag != "img":
            return
        values = dict(attrs)
        src = values.get("src", "")
        if src.startswith("/assets/"):
            self.paths.append(src)
        for option in values.get("srcset", "").split(","):
            parts = option.strip().split()
            if parts and parts[0].startswith("/assets/"):
                self.paths.append(parts[0])


def run():
    started = time.monotonic()
    rows, paths = [], []
    for page in PAGES:
        result, body = fetch(page, MAX_PAGE, "text/html")
        rows.append(result)
        parser = Photos()
        parser.feed(body.decode("utf-8", errors="replace"))
        paths.extend(parser.paths)
    result, raw = fetch(API, MAX_API, "application/json")
    rows.append(result)
    try:
        products = json.loads(raw)["products"]
        if not isinstance(products, list) or not products:
            raise ValueError("Empty menu")
        catalogue = sorted({p["image"] for p in products if isinstance(p, dict) and isinstance(p.get("image"), str) and p["image"].startswith("/assets/")})
        if not catalogue:
            raise ValueError("No menu images")
    except (ValueError, KeyError, TypeError):
        catalogue = []
        rows.append(("Menu payload", 0, 0, 0, "Invalid catalogue", False))
    # Rotate through the API's actual catalogue while sampling rendered variants.
    now = datetime.datetime.now(datetime.timezone.utc)
    slot = int(now.timestamp() // 7200)
    def rotate(items, count):
        if not items:
            return []
        return [items[(slot*count + i) % len(items)] for i in range(min(count, len(items)))]
    rendered = sorted(set(paths))
    selected = list(dict.fromkeys(rotate(catalogue, SAMPLE) + rotate(rendered, 6)))
    if not selected:
        rows.append(("Image discovery", 0, 0, 0, "No images", False))
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        for result, _ in pool.map(lambda path: fetch(path, MAX_IMAGE, "image/"), selected):
            rows.append(result)
    failures = [row for row in rows if not row[-1]]
    summary = [
        "# London Bite — public health",
        f"UTC day: {now.date().isoformat()} · run: {now:%H:%M} · planned frequency: 12 runs/day",
        f"Checks: {len(rows)-len(failures)}/{len(rows)} passed · sampled images: {len(selected)} · transferred: {sum(r[3] for r in rows):,} bytes · runtime: {time.monotonic()-started:.1f}s",
        "",
        "| Resource | HTTP | Seconds | Bytes | Type | Result |",
        "|---|---:|---:|---:|---|---|",
    ]
    for path, status, seconds, size, kind, ok in rows:
        summary.append(f"| {path.replace('|','%7C')} | {status} | {seconds} | {size} | {kind} | {'PASS' if ok else 'FAIL'} |")
    output = "\n".join(summary) + "\n"
    print(output)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as out:
            out.write(output)
    for row in failures:
        print(f"::error::London Bite health failure: {row[0]} ({row[1]}, {row[2]}s, {row[4]})")
    return int(bool(failures))


if __name__ == "__main__":
    raise SystemExit(run())
