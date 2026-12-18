"""Fetch the ten reference photos into the episode's ignored photos directory."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
EXPECTED = json.loads((ROOT / "photos.sha256.json").read_text())
ITEMS = json.loads((ROOT / "products.json").read_text(encoding="utf-8"))

def fetch(item):
    dest = ROOT / "photos" / Path(item["photo"]).name
    try:
        data = dest.read_bytes() if dest.exists() else subprocess.check_output(
            ["curl", "--proto", "=https", "-fsSL", "--retry", "1", "--max-time", "25", item["url"]])
        allowed = EXPECTED[dest.name]
        if hashlib.sha256(data).hexdigest() not in (allowed if isinstance(allowed, list) else [allowed]):
            print("Check changed photo manually:", item["source"])
            return False
        if not dest.exists():
            dest.write_bytes(data)
        print("OK", dest.name, item["name"])
        return True
    except (OSError, subprocess.CalledProcessError) as exc:
        print("Unavailable:", dest.name, exc, item["source"])
        return False

if __name__ == "__main__":
    (ROOT / "photos").mkdir(exist_ok=True)
    with ThreadPoolExecutor(max_workers=5) as pool:
        verified = sum(pool.map(fetch, ITEMS))
    print(f"{verified}/{len(ITEMS)} verified")
    sys.exit(0 if verified == len(ITEMS) == 10 else 1)
