"""Refresh paired Microsoft Learn resource-format excerpts, preserving curated templates."""

import json
import re
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import requests
from bs4 import BeautifulSoup

CODE = Path(__file__).resolve().parents[1] / "public/azure/code"
DECLARATION = re.compile(r"resource symbolicname '([\w./-]+)@(\d{4}-\d{2}-\d{2}(?:-preview)?)' = \{")


def fetch_pair(url, resource):
    response = requests.get(url, timeout=30)
    response.raise_for_status()
    soup = BeautifulSoup(response.content, "html.parser")
    bicep = next((node for node in soup.select("main pre code.lang-bicep") if DECLARATION.match(node.get_text().strip())), None)
    arm = next((node for node in soup.select("main pre code.lang-json") if re.search(r'"name"\s*:\s*"string"', node.get_text()) and '"$schema"' not in node.get_text()), None)
    if not bicep or not arm:
        raise ValueError(f"Missing resource-format examples at {url}")
    code = bicep.get_text().strip()
    try:
        model = json.loads(arm.get_text())
    except json.JSONDecodeError as error:
        raise ValueError(f"Invalid source JSON at {url}") from error
    declaration = DECLARATION.match(code)
    if (not declaration or declaration[1].lower() != resource.lower()
            or model.get("type", "").lower() != resource.lower()
            or model.get("apiVersion") != declaration[2] or model.get("name") != "string"):
        raise ValueError(f"Resource type or version mismatch at {url}")
    return code + "\n", model


def refresh(pair):
    bicep_path, arm_path, resource, version = pair
    base = "https://learn.microsoft.com/en-us/azure/templates/"
    bicep, arm = fetch_pair(base + resource.lower(), resource)
    latest = arm["apiVersion"]
    if latest < version or (latest.endswith("-preview") and not version.endswith("-preview")):
        provider, entity = resource.lower().split("/", 1)
        bicep, arm = fetch_pair(f"{base}{provider}/{version}/{entity}", resource)
        if arm["apiVersion"] != version:
            raise ValueError(f"Could not retain API version {version} for {resource}")
    return bicep_path, bicep, arm_path, arm


def checked_refresh(pair):
    try:
        return refresh(pair), None
    except (ValueError, requests.RequestException) as error:
        return None, f"{pair[0].stem}: {error}"


def main():
    pairs = []
    for path in sorted((CODE / "bicep").glob("*.bicep")):
        match = DECLARATION.match(path.read_text())
        if not match:
            continue
        arm_path = CODE / "arm" / (path.stem + ".json")
        old = json.loads(arm_path.read_text())
        if (old.get("name") != "string" or "$schema" in old or
                old.get("type", "").lower() != match[1].lower() or old.get("apiVersion") != match[2]):
            raise ValueError(f"Review mismatched local schema pair {path.stem}")
        pairs.append((path, arm_path, match[1], match[2]))
    if not pairs:
        raise ValueError("No reference excerpts found")
    with ThreadPoolExecutor(max_workers=8) as pool:
        checked = list(pool.map(checked_refresh, pairs))
    results = [result for result, error in checked if result]
    for error in (error for _, error in checked if error):
        # Learn uses comments and ellipses in some JSON examples. Retain the checked-in pair.
        if ": Invalid source JSON at https://learn.microsoft.com/" not in error:
            raise ValueError(error)
        print(f"Retained existing excerpt: {error}", flush=True)
    if len(results) < 0.85 * len(pairs):
        raise ValueError("Too few valid Learn excerpts to publish this refresh")
    for path, code, arm_path, model in results:
        if path.read_text().strip() != code.strip():
            path.write_text(code)
        if json.loads(arm_path.read_text()) != model:
            arm_path.write_text(json.dumps(model, indent=2, ensure_ascii=False) + "\n")
    print(f"Checked {len(results)} schema pairs against Microsoft Learn.")


if __name__ == "__main__":
    main()
