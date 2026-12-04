"""Check the documentation links exposed to users for every built service page."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urldefrag

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry


def check(url):
    retry = Retry(total=3, backoff_factor=1, status_forcelist=[429, 500, 502, 503, 504])
    with requests.Session() as session:
        session.mount("https://", HTTPAdapter(max_retries=retry))
        with session.get(url, timeout=30, stream=True) as response:
            response.raise_for_status()


def main():
    directory = Path(".next/server/app/resource")
    pages = list(directory.glob("*.html"))
    if not pages:
        raise ValueError("Build the app before checking service references.")
    urls = set()
    for path in pages:
        article = BeautifulSoup(path.read_bytes(), "html.parser").select_one("article")
        if not article:
            raise ValueError(f"No article in {path}")
        sources = [a["href"] for a in article.select("a[href]") if a.get_text(strip=True) in
                   {"Microsoft Learn", "Service networking guidance"}]
        if not sources:
            raise ValueError(f"Missing documentation in {path}")
        urls.update(urldefrag(url).url for url in sources)
    with ThreadPoolExecutor(max_workers=8) as pool:
        list(pool.map(check, sorted(urls)))
    print(f"Checked {len(urls)} documentation destinations across {len(pages)} service pages.")


if __name__ == "__main__":
    main()
