#!/usr/bin/env python3
"""Fail on public crawl regressions. Run with Python 3 against the canonical host."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.error import HTTPError
from urllib.parse import urldefrag, urljoin, urlsplit, parse_qs
from urllib.request import HTTPRedirectHandler, Request, build_opener
from xml.etree import ElementTree


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonicals = []
        self.links = set()
        self.robots = []
        self.in_head = False
        self.canonicals_in_head = 0
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "head":
            self.in_head = True
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if tag == "link" and "canonical" in (attrs.get("rel") or "").lower().split():
            self.canonicals.append(attrs.get("href"))
            self.canonicals_in_head += self.in_head
        if tag == "meta" and (attrs.get("name") or "").lower() in {"robots", "googlebot"}:
            self.robots.append(attrs.get("content") or "")

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False


def fetch(url):
    try:
        response = build_opener(NoRedirect).open(
            Request(url, headers={"User-Agent": "LondonBite-SEO-Verification/1.0"}), timeout=20
        )
    except HTTPError as error:
        response = error
    with response:
        return response.status, response.headers, response.read()


def noindex(values):
    return any(re.search(r"\bnoindex\b", value, re.I) for value in values)


def audit(args):
    origin = args.origin.rstrip("/")
    host = urlsplit(origin).hostname
    site_hosts = {host, "www." + host}
    errors = []
    legacy = json.loads((Path(__file__).resolve().parent.parent / "lib/legacy-page-redirects.json").read_text())
    # Production Sites Worker v124 consolidates these overlapping public landing pages.
    # This is a live-check expectation, not a change to the separate Next/OpenNext app router.
    legacy.update({
        "/fast-food-kala-shah-kaku": "/sa-gardens-kala-shah-kaku",
        "/late-night-food-sa-gardens": "/late-night-food-kala-shah-kaku",
        "/food-delivery-muridke": "/muridke-pizza-burger-delivery",
        "/food-delivery-uet-ksk-universities": "/uet-gcu-kala-shah-kaku-deals",
        "/food-delivery-muridke:1j1eue1": "/muridke-pizza-burger-delivery",
    })
    required_local_pages = {
        "/sa-gardens-kala-shah-kaku", "/late-night-food-kala-shah-kaku",
        "/muridke-pizza-burger-delivery", "/uet-gcu-kala-shah-kaku-deals",
    }
    noindex_paths = {"/track", "/verify", "/management"}
    status, _, sitemap = fetch(origin + "/sitemap.xml")
    if status != 200:
        raise ValueError(f"sitemap.xml returned {status}")
    locations = [node.text for node in ElementTree.fromstring(sitemap).findall(".//{*}loc")]
    if not locations or len(locations) != len(set(locations)):
        errors.append("Sitemap is empty or contains duplicate URLs")
    robots_status, _, robots = fetch(origin + "/robots.txt")
    if robots_status != 200 or f"Sitemap: {origin}/sitemap.xml" not in robots.decode().splitlines():
        errors.append("robots.txt does not declare the live sitemap")

    def page_check(url, canonical=None, private=False):
        status, headers, body = fetch(url)
        if status != 200:
            errors.append(f"{url}: HTTP {status}, Location={headers.get('Location')}")
            return None
        if "text/html" not in headers.get("Content-Type", ""):
            if canonical:
                errors.append(f"{url}: expected HTML")
            return None
        page = Page(body.decode("utf-8", errors="replace"))
        effective_noindex = noindex(page.robots + headers.get_all("X-Robots-Tag", []))
        if effective_noindex != private:
            errors.append(f"{url}: unexpected robots indexing directive")
        if canonical and (page.canonicals != [canonical] or page.canonicals_in_head != 1):
            errors.append(f"{url}: expected one canonical in head pointing to {canonical}, found {page.canonicals}")
        return page

    def redirect_check(url, target):
        status, headers, _ = fetch(url)
        location = headers.get("Location")
        allowed = (301, 302) if url == "http://londonbite.com/" and target == "https://londonbite.com/" else (301,)
        if status not in allowed or not location or urljoin(url, location) != target:
            expected = " or ".join(map(str, allowed))
            errors.append(f"{url}: expected {expected} to {target}, got {status} {location or ''}")
            return
        if fetch(urldefrag(target).url)[0] != 200:
            errors.append(f"{url}: target {target} is not a direct HTTP 200")

    paths = set()
    for url in locations:
        parts = urlsplit(url)
        if (parts.scheme, parts.netloc) != ("https", host) or parts.query or parts.fragment or (
            parts.path != "/" and (parts.path.endswith("/") or parts.path != parts.path.lower())
        ) or parts.path in noindex_paths:
            errors.append(f"Sitemap contains a noncanonical URL: {url}")
        paths.add(parts.path)
    for required in sorted(required_local_pages - paths):
        errors.append(f"Public local landing page absent from sitemap: {required}")
    if "/bite-club/rewards" not in paths:
        errors.append("Public Bite Club rewards page is absent from sitemap")

    def check_sitemap_page(url):
        page = page_check(url, url)
        page_check(url + "?gclid=test&utm_source=verification", url)
        if url != origin + "/":
            redirect_check(url + "/", url)
            path = urlsplit(url).path
            redirect_check(origin + path.upper() + "/?gclid=test", url + "?gclid=test")
            if not args.worker_only:
                redirect_check("http://www." + host + path.upper() + "/?gclid=test", url + "?gclid=test")
        return url, page

    with ThreadPoolExecutor(max_workers=8) as pool:
        pages = dict(pool.map(check_sitemap_page, locations))
        links = set()
        for url, page in pages.items():
            if page:
                for href in page.links:
                    link = urldefrag(urljoin(url, href)).url
                    if urlsplit(link).hostname in site_hosts:
                        links.add(link)

        def check_link(link):
            link_path = urlsplit(link).path
            if link in pages:
                return
            private = link_path in noindex_paths or bool(set(parse_qs(urlsplit(link).query, keep_blank_values=True)) & {"order", "portal", "management"})
            page = page_check(link, origin + link_path if link_path in paths else None, private)
            if page and link_path not in paths and not private:
                errors.append(f"Indexable internal HTML link absent from sitemap: {link}")

        list(pool.map(check_link, sorted(links)))

        def check_legacy(entry):
            path, target = entry
            destination = urlsplit(target)
            for variant, suffix in [(path, ""), (path.upper() + "/", "?gclid=test")]:
                final = origin + destination.path + suffix + (("#" + destination.fragment) if destination.fragment else "")
                redirect_check(origin + variant + suffix, final)
                if not args.worker_only:
                    redirect_check("http://www." + host + variant + suffix, final)

        list(pool.map(check_legacy, legacy.items()))

    if not args.worker_only:
        redirect_check("http://" + host + "/", origin + "/")
        for prefix in ("http://www.", "https://www."):
            redirect_check(prefix + host + "/?gclid=test", origin + "/?gclid=test")
    for path in sorted(noindex_paths):
        page_check(origin + path, private=True)
    missing = origin + "/__london-bite-seo-nonexistent__"
    if fetch(missing)[0] != 404:
        errors.append(f"{missing}: unknown URL must return HTTP 404")
    print(f"Checked {len(locations)} sitemap pages, {len(links)} internal links and {len(legacy)} legacy routes.")
    for error in sorted(set(errors)):
        print(error)
    return bool(errors)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--origin", default="https://londonbite.com")
    parser.add_argument("--worker-only", action="store_true", help="Check the app before editing the outer Cloudflare rules.")
    raise SystemExit(audit(parser.parse_args()))
