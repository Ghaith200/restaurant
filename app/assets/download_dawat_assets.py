#!/usr/bin/env python3
"""
Dawat template asset crawler and downloader.

Install:
    py -m pip install requests beautifulsoup4

Run from PowerShell:
    py .\app\assets\download_dawat_assets.py

Optional:
    py .\app\assets\download_dawat_assets.py --max-pages 250

Assets are saved directly into:
D:\\Programming\\Web Devoloping\\1-Frontend\\1-work\\restaurant\\app\\assets\\

The crawler stays within the Dawat demo page directory for HTML pages, while
allowing referenced assets from external CDNs/domains. It does not bypass
authentication, paywalls, anti-bot protections, or access restrictions.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import mimetypes
import os
import re
import sys
import time
from collections import deque
from pathlib import Path
from urllib.parse import (
    urljoin,
    urlparse,
    urlunparse,
    unquote,
    urldefrag,
)

import requests
from bs4 import BeautifulSoup


START_URL = "https://quomodosoft.com/html/dawat/demo/index.html"
DEFAULT_OUTPUT = Path(
    r"D:\Programming\Web Devoloping\1-Frontend\1-work\restaurant\app\assets"
)

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/124.0.0.0 Safari/537.36"
)

REQUEST_TIMEOUT = 35
RETRIES = 3
RETRY_DELAY = 1.5
MAX_CSS_DEPTH = 6
DEFAULT_MAX_PAGES = 150
MAX_HTML_BYTES = 8 * 1024 * 1024
MAX_TEXT_SCAN_BYTES = 12 * 1024 * 1024

IMAGE_EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif",
    ".bmp", ".ico", ".tif", ".tiff",
}
VIDEO_EXTENSIONS = {
    ".mp4", ".webm", ".mov", ".m4v", ".ogv", ".ogg",
}
FONT_EXTENSIONS = {".woff", ".woff2", ".ttf", ".otf", ".eot"}
ANIMATION_EXTENSIONS = {".json", ".riv", ".lottie"}
ICON_EXTENSIONS = {".svg"}

ASSET_EXTENSIONS = (
    IMAGE_EXTENSIONS
    | VIDEO_EXTENSIONS
    | FONT_EXTENSIONS
    | ANIMATION_EXTENSIONS
    | ICON_EXTENSIONS
)

# Common lazy-loading attributes used by themes and page builders.
MEDIA_ATTRIBUTES = (
    "src",
    "data-src",
    "data-lazy-src",
    "data-original",
    "data-image",
    "data-img",
    "data-bg",
    "data-background",
    "data-background-image",
    "data-bg-img",
    "data-video",
    "data-video-src",
    "poster",
    "content",
)

session = requests.Session()
session.headers.update({"User-Agent": USER_AGENT})

asset_urls: set[str] = set()
visited_pages: set[str] = set()
queued_pages: set[str] = set()
visited_css: set[str] = set()
external_video_links: set[str] = set()
failed_downloads: list[dict[str, str]] = []
downloaded_hashes: dict[str, Path] = {}
downloaded_count = 0


def normalize_url(raw_url: str | None, base_url: str) -> str | None:
    """Resolve URL, remove fragments, and reject non-http(s) schemes."""
    if not raw_url:
        return None

    raw_url = str(raw_url).strip().strip("\"'")
    if not raw_url or raw_url.startswith(
        ("#", "data:", "blob:", "javascript:", "mailto:", "tel:", "about:")
    ):
        return None

    absolute = urljoin(base_url, raw_url)
    absolute, _fragment = urldefrag(absolute)
    parsed = urlparse(absolute)

    if parsed.scheme.lower() not in {"http", "https"}:
        return None

    # Remove common tracking fragments from the query only when they are
    # clearly analytics parameters; preserve meaningful asset parameters.
    return urlunparse(parsed._replace(fragment=""))


def get_extension(url: str) -> str:
    return Path(urlparse(url).path).suffix.lower()


def looks_like_asset(url: str) -> bool:
    ext = get_extension(url)
    if ext in ASSET_EXTENSIONS:
        return True

    path = urlparse(url).path.lower()
    known_asset_paths = (
        "/image/", "/images/", "/img/", "/uploads/",
        "/media/", "/video/", "/videos/", "/fonts/",
    )
    return any(part in path for part in known_asset_paths)


def is_video_page_url(url: str) -> bool:
    host = (urlparse(url).hostname or "").lower()
    path = urlparse(url).path.lower()
    return (
        "youtube.com" in host
        or "youtu.be" in host
        or "vimeo.com" in host
        or "wistia.com" in host
        or path.endswith((".mp4", ".webm", ".mov", ".m4v", ".ogv"))
    )


def add_asset(raw_url: str | None, base_url: str) -> None:
    url = normalize_url(raw_url, base_url)
    if not url:
        return

    if is_video_page_url(url):
        external_video_links.add(url)

    if looks_like_asset(url) or is_video_page_url(url):
        asset_urls.add(url)


def add_page_link(raw_url: str | None, base_url: str, page_scope: str) -> None:
    url = normalize_url(raw_url, base_url)
    if not url:
        return

    parsed = urlparse(url)
    scope = urlparse(page_scope)

    # Crawl only HTML pages on the same host and within the demo directory.
    if parsed.netloc.lower() != scope.netloc.lower():
        return
    if not parsed.path.startswith(scope.path.rsplit("/", 1)[0] + "/"):
        return
    if looks_like_asset(url):
        add_asset(url, base_url)
        return

    # Skip common non-page links and query-driven external actions.
    if parsed.path.lower().endswith(
        (".pdf", ".zip", ".rar", ".7z", ".doc", ".docx", ".xls", ".xlsx")
    ):
        return

    if url not in visited_pages and url not in queued_pages:
        page_queue.append(url)
        queued_pages.add(url)


def request_with_retries(url: str, stream: bool = False) -> requests.Response | None:
    last_error = None

    for attempt in range(1, RETRIES + 1):
        try:
            response = session.get(
                url,
                timeout=REQUEST_TIMEOUT,
                allow_redirects=True,
                stream=stream,
            )
            response.raise_for_status()
            return response
        except requests.RequestException as exc:
            last_error = exc
            if attempt < RETRIES:
                wait = RETRY_DELAY * attempt
                print(f"  Retry {attempt}/{RETRIES} in {wait:.1f}s: {exc}")
                time.sleep(wait)

    print(f"[FAILED after {RETRIES} attempts] {url}: {last_error}")
    return None


def parse_srcset(value: str, base_url: str) -> None:
    # Handles ordinary srcset entries such as "a.jpg 1x, b.jpg 2x".
    for entry in value.split(","):
        candidate = entry.strip().split()
        if candidate:
            add_asset(candidate[0], base_url)


def scan_text_for_urls(text: str, base_url: str) -> None:
    """Best-effort scan for URLs/paths in inline scripts and CSS."""
    patterns = [
        r"""["']([^"'<>]+?\.(?:jpg|jpeg|png|webp|gif|avif|bmp|ico|svg|mp4|webm|mov|m4v|ogv|woff2?|ttf|otf|eot|riv|lottie)(?:\?[^"'<>]*)?)["']""",
        r"""url\(\s*["']?([^"')]+)["']?\s*\)""",
        r"""(?:src|poster|background|image)\s*[:=]\s*["']([^"']+)["']""",
    ]

    for pattern in patterns:
        for match in re.findall(pattern, text, flags=re.IGNORECASE):
            add_asset(match, base_url)


def extract_css_urls(css_text: str, css_url: str, depth: int = 0) -> None:
    if depth > MAX_CSS_DEPTH:
        return

    # @import rules.
    import_patterns = [
        r"""@import\s+(?:url\()?["']?([^"')\s;]+)""",
    ]
    for pattern in import_patterns:
        for match in re.findall(pattern, css_text, flags=re.IGNORECASE):
            imported = normalize_url(match, css_url)
            if imported and get_extension(imported) == ".css":
                fetch_css(imported, depth + 1)

    # CSS url(...) references, including background images and font files.
    for match in re.findall(
        r"""url\(\s*["']?([^"')]+)["']?\s*\)""",
        css_text,
        flags=re.IGNORECASE,
    ):
        add_asset(match, css_url)


def fetch_css(css_url: str, depth: int = 0) -> None:
    if css_url in visited_css or depth > MAX_CSS_DEPTH:
        return

    visited_css.add(css_url)
    response = request_with_retries(css_url)
    if not response:
        return

    try:
        css_text = response.text
        extract_css_urls(css_text, response.url, depth)
    finally:
        response.close()


def process_script_url(script_url: str) -> None:
    response = request_with_retries(script_url)
    if not response:
        return

    try:
        content = response.content[:MAX_TEXT_SCAN_BYTES]
        text = content.decode(response.encoding or "utf-8", errors="ignore")
        scan_text_for_urls(text, response.url)

        # Detect common video embed URLs even when they have no media extension.
        for match in re.findall(
            r"""https?://[^"'\\\s<>]+(?:youtube\.com/embed/|youtu\.be/|player\.vimeo\.com/video/)[^"'\\\s<>]*""",
            text,
            flags=re.IGNORECASE,
        ):
            normalized = normalize_url(match, response.url)
            if normalized:
                external_video_links.add(normalized)
    finally:
        response.close()


def parse_page(page_url: str, page_scope: str) -> None:
    if page_url in visited_pages:
        return

    visited_pages.add(page_url)
    print(f"\n[PAGE {len(visited_pages)}] {page_url}")

    response = request_with_retries(page_url)
    if not response:
        return

    try:
        if len(response.content) > MAX_HTML_BYTES:
            print("  Skipped unusually large page response.")
            return

        soup = BeautifulSoup(response.content, "html.parser")
        page_base = response.url

        base_tag = soup.find("base", href=True)
        if base_tag:
            page_base = urljoin(page_base, base_tag["href"])

        # Images, responsive images, picture sources, video/audio and lazy attrs.
        for tag in soup.find_all(True):
            for attr in MEDIA_ATTRIBUTES:
                value = tag.get(attr)
                if value:
                    # "content" is useful for og:image / twitter:image metadata.
                    if attr == "content" and tag.name not in {"meta"}:
                        continue
                    add_asset(value, page_base)

            for attr in ("srcset", "data-srcset", "data-lazy-srcset"):
                if tag.get(attr):
                    parse_srcset(tag.get(attr), page_base)

            # Inline style backgrounds.
            style_value = tag.get("style", "")
            if style_value:
                for match in re.findall(
                    r"""url\(\s*["']?([^"')]+)["']?\s*\)""",
                    style_value,
                    flags=re.IGNORECASE,
                ):
                    add_asset(match, page_base)

            # Crawl links to other pages in the same demo directory.
            if tag.name == "a" and tag.get("href"):
                add_page_link(tag["href"], page_base, page_scope)

            # Video and iframe embeds.
            if tag.name in {"iframe", "video", "source"}:
                for attr in ("src", "data-src", "data-video-src", "poster"):
                    if tag.get(attr):
                        embed_url = normalize_url(tag.get(attr), page_base)
                        if embed_url and is_video_page_url(embed_url):
                            external_video_links.add(embed_url)
                            add_asset(embed_url, page_base)

        # Link tags: stylesheets, icons, preloads, manifests and social images.
        for link in soup.find_all("link", href=True):
            href = normalize_url(link["href"], page_base)
            if not href:
                continue

            rel = " ".join(link.get("rel", [])).lower()
            ext = get_extension(href)

            if "stylesheet" in rel or ext == ".css":
                fetch_css(href)
            elif any(
                marker in rel
                for marker in ("icon", "apple-touch-icon", "mask-icon", "preload")
            ):
                add_asset(href, page_base)
            elif ext in ASSET_EXTENSIONS:
                add_asset(href, page_base)

        # Open Graph / Twitter metadata often contains hero images.
        for meta in soup.find_all("meta"):
            key = (meta.get("property") or meta.get("name") or "").lower()
            content = meta.get("content")
            if content and any(
                token in key
                for token in ("image", "video", "thumbnail")
            ):
                add_asset(content, page_base)

        # Inline CSS and inline JavaScript.
        for style_tag in soup.find_all("style"):
            css_text = style_tag.get_text(" ", strip=False)
            extract_css_urls(css_text, page_base)

        for script_tag in soup.find_all("script"):
            if script_tag.get("src"):
                script_url = normalize_url(script_tag["src"], page_base)
                if script_url:
                    process_script_url(script_url)
            else:
                inline_js = script_tag.get_text(" ", strip=False)
                scan_text_for_urls(inline_js, page_base)

        # Scan serialized page HTML for paths used by sliders and data attributes.
        scan_text_for_urls(response.text[:MAX_TEXT_SCAN_BYTES], page_base)

    finally:
        response.close()


def category_for(url: str, content_type: str) -> str:
    ext = get_extension(url)
    content_type = (content_type or "").lower()

    if ext in ICON_EXTENSIONS or "image/svg+xml" in content_type:
        return "Icons"
    if ext in VIDEO_EXTENSIONS or content_type.startswith("video/"):
        return "Videos"
    if ext in FONT_EXTENSIONS or "font" in content_type:
        return "Fonts"
    if ext in ANIMATION_EXTENSIONS:
        return "Animations"
    if ext in IMAGE_EXTENSIONS or content_type.startswith("image/"):
        return "Images"
    if "json" in content_type:
        return "Animations"
    return "Other"


def make_filename(url: str, content_type: str) -> str:
    raw_name = unquote(Path(urlparse(url).path).name)
    if not raw_name:
        raw_name = "downloaded_asset"

    raw_name = re.sub(r"[^A-Za-z0-9._-]+", "_", raw_name)
    if "." not in raw_name:
        guessed = mimetypes.guess_extension(
            (content_type or "").split(";")[0].strip()
        )
        raw_name += guessed or ".bin"

    return raw_name[:180]


def write_url_manifest(output_dir: Path) -> None:
    videos_dir = output_dir / "Videos"
    videos_dir.mkdir(parents=True, exist_ok=True)

    manifest = videos_dir / "external_video_links.txt"
    manifest.write_text(
        "\n".join(sorted(external_video_links)) + ("\n" if external_video_links else ""),
        encoding="utf-8",
    )


def download_one(url: str, output_dir: Path) -> bool:
    global downloaded_count

    response = request_with_retries(url, stream=True)
    if not response:
        failed_downloads.append({"url": url, "reason": "Request failed after retries"})
        return False

    temp_path: Path | None = None

    try:
        content_type = response.headers.get("Content-Type", "")
        category = category_for(response.url, content_type)
        folder = output_dir / category
        folder.mkdir(parents=True, exist_ok=True)

        filename = make_filename(response.url, content_type)
        temp_path = folder / (filename + ".part")

        digest = hashlib.sha256()
        byte_count = 0

        with temp_path.open("wb") as file:
            for chunk in response.iter_content(chunk_size=128 * 1024):
                if not chunk:
                    continue
                file.write(chunk)
                digest.update(chunk)
                byte_count += len(chunk)

        if byte_count == 0:
            temp_path.unlink(missing_ok=True)
            failed_downloads.append({"url": url, "reason": "Empty response"})
            return False

        content_hash = digest.hexdigest()

        # Content-based deduplication: if identical bytes already exist,
        # discard this duplicate regardless of its URL or filename.
        if content_hash in downloaded_hashes:
            temp_path.unlink(missing_ok=True)
            print(f"[DUPLICATE] {url}")
            return True

        target = folder / filename
        if target.exists():
            suffix = hashlib.sha1(url.encode("utf-8")).hexdigest()[:8]
            target = folder / f"{Path(filename).stem}_{suffix}{Path(filename).suffix}"

        temp_path.replace(target)
        downloaded_hashes[content_hash] = target
        downloaded_count += 1
        print(f"[SAVED] {category}/{target.name} ({byte_count:,} bytes)")
        return True

    except Exception as exc:
        if temp_path:
            temp_path.unlink(missing_ok=True)
        failed_downloads.append({"url": url, "reason": str(exc)})
        print(f"[DOWNLOAD ERROR] {url}: {exc}")
        return False
    finally:
        response.close()


def save_reports(output_dir: Path, counts: dict[str, int]) -> None:
    report = {
        "start_url": START_URL,
        "pages_crawled": len(visited_pages),
        "asset_urls_found": len(asset_urls),
        "unique_files_downloaded": downloaded_count,
        "categories": counts,
        "failed_downloads": failed_downloads,
        "external_video_links": sorted(external_video_links),
    }

    (output_dir / "download_report.json").write_text(
        json.dumps(report, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )

    (output_dir / "failed_downloads.txt").write_text(
        "\n".join(
            f"{item['url']} | {item['reason']}"
            for item in failed_downloads
        ) + ("\n" if failed_downloads else ""),
        encoding="utf-8",
    )


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Crawl Dawat template pages and download media assets."
    )
    parser.add_argument(
        "--url",
        default=START_URL,
        help="Starting template page URL.",
    )
    parser.add_argument(
        "--output",
        default=str(DEFAULT_OUTPUT),
        help="Folder where assets will be saved.",
    )
    parser.add_argument(
        "--max-pages",
        type=int,
        default=DEFAULT_MAX_PAGES,
        help="Maximum same-demo HTML pages to crawl.",
    )
    args = parser.parse_args()

    output_dir = Path(args.output).expanduser().resolve()
    output_dir.mkdir(parents=True, exist_ok=True)

    start_url = normalize_url(args.url, args.url)
    if not start_url:
        print("Invalid starting URL.")
        return 2

    parsed_start = urlparse(start_url)
    # Restrict HTML crawling to the directory containing the start page.
    scope_path = parsed_start.path
    if not scope_path.endswith("/"):
        scope_path = scope_path.rsplit("/", 1)[0] + "/"
    page_scope = urlunparse(parsed_start._replace(path=scope_path, query="", fragment=""))

    global page_queue
    page_queue = deque([start_url])
    queued_pages.add(start_url)

    print("=" * 72)
    print("DAWAT TEMPLATE ASSET DOWNLOADER")
    print("=" * 72)
    print(f"Starting page : {start_url}")
    print(f"Save folder   : {output_dir}")
    print(f"Maximum pages : {args.max_pages}")
    print("=" * 72)

    while page_queue and len(visited_pages) < args.max_pages:
        current_page = page_queue.popleft()
        parse_page(current_page, page_scope)

    if page_queue:
        print(
            f"\nPage limit reached. {len(page_queue)} additional page links "
            "were not crawled."
        )

    print(f"\nFound {len(asset_urls)} unique asset URLs.")
    print("Starting downloads...\n")

    for index, url in enumerate(sorted(asset_urls), start=1):
        print(f"\n[{index}/{len(asset_urls)}] {url}")
        download_one(url, output_dir)

    write_url_manifest(output_dir)

    counts: dict[str, int] = {}
    for category in (
        "Images", "Videos", "Icons", "Fonts", "Animations", "Other"
    ):
        folder = output_dir / category
        if folder.exists():
            counts[category] = sum(
                1 for item in folder.iterdir()
                if item.is_file()
                and item.name != "external_video_links.txt"
            )
        else:
            counts[category] = 0

    save_reports(output_dir, counts)

    print("\n" + "=" * 72)
    print("FINISHED")
    print("=" * 72)
    print(f"Pages crawled          : {len(visited_pages)}")
    print(f"Asset URLs found       : {len(asset_urls)}")
    print(f"Unique files downloaded: {downloaded_count}")
    print(f"Failed downloads       : {len(failed_downloads)}")
    print(f"Saved to               : {output_dir}")
    print("\nFiles created:")
    print("  download_report.json")
    print("  failed_downloads.txt")
    print("  Videos/external_video_links.txt")
    print("\nCategories:")
    for category, count in counts.items():
        print(f"  {category}: {count}")
    print("=" * 72)

    print(
        "\nNote: This is a requests-based crawler. It discovers common lazy-load "
        "attributes, CSS backgrounds, sliders, metadata and script-embedded paths. "
        "It cannot execute browser JavaScript, so assets created only after "
        "interaction or fetched by runtime API calls may still require a browser "
        "automation pass. External YouTube/Vimeo embeds are recorded as links; "
        "their hosted videos are not downloaded."
    )

    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        print("\nCancelled by user.")
        raise SystemExit(130)
