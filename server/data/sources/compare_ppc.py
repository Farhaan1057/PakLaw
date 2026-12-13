import json
from pathlib import Path
from collections import Counter, defaultdict

base = Path("server/data/sources")

extracted = json.loads(
    (base / "ppc-extracted-sections.json").read_text(encoding="utf-8")
)

database = json.loads(
    (base / "ppc-database-sections.json").read_text(encoding="utf-8-sig")
)

by_number = defaultdict(list)

for item in extracted:
    by_number[item["section_number"]].append(item)

duplicates = {
    number: items
    for number, items in by_number.items()
    if len(items) > 1
}

unique_matches = []
ambiguous_matches = []
missing = []

for record in database:
    number = str(record["section_number"]).strip()
    candidates = by_number.get(number, [])

    if len(candidates) == 1:
        unique_matches.append((record, candidates[0]))
    elif len(candidates) > 1:
        ambiguous_matches.append((record, candidates))
    else:
        missing.append(record)

print("DATABASE RECORDS:", len(database))
print("EXTRACTED CANDIDATES:", len(extracted))
print("UNIQUE EXTRACTED NUMBERS:", len(by_number))
print("DUPLICATED EXTRACTED NUMBERS:", len(duplicates))
print("DATABASE RECORDS WITH ONE MATCH:", len(unique_matches))
print("DATABASE RECORDS WITH MULTIPLE MATCHES:", len(ambiguous_matches))
print("DATABASE RECORDS WITH NO MATCH:", len(missing))

print("\n--- DUPLICATE CANDIDATE NUMBERS (first 25) ---")
for number, items in list(duplicates.items())[:25]:
    print(number, "=>", len(items), "candidates;",
          "pages:", [item["pdf_page"] for item in items])

print("\n--- UNIQUE MATCHES (first 15) ---")
for record, candidate in unique_matches[:15]:
    print(
        record["section_number"],
        "| DB:", record["heading"],
        "| PDF:", candidate["heading"],
        "| page:", candidate["pdf_page"],
        "| metadata only:", record["is_metadata_only"]
    )

print("\n--- AMBIGUOUS DATABASE RECORDS ---")
for record, candidates in ambiguous_matches[:15]:
    print(record["section_number"], "| candidate pages:",
          [item["pdf_page"] for item in candidates])

print("\n--- DATABASE RECORDS WITHOUT A MATCH ---")
for record in missing[:25]:
    print(record["section_number"], "|", record["heading"])

