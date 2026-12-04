"""Refresh the DNS table published by Microsoft Learn for the service directory."""

import json
import re
from pathlib import Path

import requests
from bs4 import BeautifulSoup

SOURCE = "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns"
DESTINATION = Path(__file__).resolve().parents[1] / "src/app/data/private-endpoint-dns.json"


def extract(html):
    document = BeautifulSoup(html, "html.parser")
    for marker in document.select("sup"):
        marker.decompose()
    mappings = {}
    for table in document.select("main table"):
        heading = table.find_previous("h2")
        if not heading or heading.get_text(strip=True) not in {"Commercial", "Government", "China"}:
            continue
        cloud = heading.get_text(strip=True)
        for row in table.select("tr"):
            cells = row.find_all("td", recursive=False)
            if not cells:
                continue
            if len(cells) != 4:
                raise ValueError(f"Unexpected DNS table columns in {cloud}: {row.get_text(strip=True)}")
            label = cells[0].get_text(" ", strip=True)
            match = re.search(r"\((Microsoft\.[^()]+)\)", label, re.IGNORECASE)
            if not match:
                raise ValueError(f"Missing resource type for {label}")
            resource_type = match.group(1).lower()
            record = {
                field: list(cell.stripped_strings)
                for field, cell in zip(("groups", "zones", "forwarders"), cells[1:])
            }
            if resource_type == "microsoft.cache/redisenterprise":
                record["product"] = label.split(" (")[0]
            records = mappings.setdefault(resource_type, {}).setdefault(cloud, [])
            if record not in records:
                records.append(record)
    if set(mappings.get("microsoft.storage/storageaccounts", {})) != {"Commercial", "Government", "China"}:
        raise ValueError("The reference is missing storage DNS tables for one or more clouds.")
    return mappings


if __name__ == "__main__":
    response = requests.get(SOURCE, timeout=30)
    response.raise_for_status()
    mappings = extract(response.content)
    previous = json.loads(DESTINATION.read_text())
    for resource, clouds in previous.items():
        for cloud, old_rows in clouds.items():
            new_rows = mappings.get(resource, {}).get(cloud, [])
            groups = {group for row in new_rows for group in row["groups"]}
            if not all(set(row["groups"]) <= groups for row in old_rows):
                raise ValueError(f"Review removed private endpoint groups for {resource} in {cloud}")
    DESTINATION.write_text(json.dumps(mappings, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
