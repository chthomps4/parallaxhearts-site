"""Print a private post-to-poem crosswalk from native Crown Meta CSV exports."""
import argparse
import csv
import json
import sys
from collections import defaultdict
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("exports", nargs="+", type=Path)
args = parser.parse_args()
catalog = Path(__file__).resolve().parents[1] / "content" / "poems.json"
works = defaultdict(dict)
for poem in json.loads(catalog.read_text()):
    if poem["status"] == "published" and poem["textVerified"]:
        for ref in poem.get("facebook", []):
            if ref.get("id") and ref["channel"] == "Crown of Phases":
                works[ref["id"]][poem["slug"]] = poem["title"]

posts = {}
for path in args.exports:
    with path.open(encoding="utf-8-sig", newline="") as source:
        for row in csv.DictReader(source):
            if row["Page ID"] != "61595969353579":
                raise ValueError(f"{path.name} contains a different Facebook page.")
            if not row["Post ID"] or not row["Permalink"]:
                raise ValueError(f"{path.name} has a post without a stable identifier or URL.")
            posts[row["Post ID"]] = row

output = csv.writer(sys.stdout)
output.writerow(["Post ID", "Published (Meta export)", "Facebook URL", "Review", "Poem URLs"])
for post_id, row in sorted(posts.items(), key=lambda item: item[0]):
    matches = works[post_id]
    urls = ["https://www.parallaxhearts.org/poetry/" + slug for slug in sorted(matches)]
    output.writerow([post_id, row["Publish time"], row["Permalink"],
                     "Matched" if matches else "Review post and media", " | ".join(urls)])
