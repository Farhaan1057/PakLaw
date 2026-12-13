import json
import csv
import re
from pathlib import Path
from difflib import SequenceMatcher
from collections import defaultdict

base = Path("server/data/sources")

db_path = base / "ppc-database-sections.json"
pdf_path = base / "ppc-extracted-sections.json"

database = json.loads(db_path.read_text(encoding="utf-8-sig"))
extracted = json.loads(pdf_path.read_text(encoding="utf-8-sig"))

# Index extracted candidates by section number.
pdf_index = defaultdict(list)

for item in extracted:
    number = re.sub(r"\s+", "", str(item.get("section_number", "")))
    pdf_index[number].append(item)

def normalize_heading(value):
    value = (value or "").lower()
    value = re.sub(r"[^a-z0-9 ]", " ", value)
    return " ".join(value.split())

report = []

for record in database:
    number = re.sub(r"\s+", "", str(record["section_number"]))
    candidates = pdf_index.get(number, [])

    for candidate in candidates:
        db_heading = normalize_heading(record.get("heading"))
        pdf_heading = normalize_heading(candidate.get("heading"))

        similarity = SequenceMatcher(
            None, db_heading, pdf_heading
        ).ratio()

        content = candidate.get("content", "")

        report.append({
            "section_number": number,
            "database_heading": record.get("heading", ""),
            "pdf_heading": candidate.get("heading", ""),
            "pdf_page": candidate.get("pdf_page"),
            "heading_similarity": round(similarity, 3),
            "content_length": len(content),
            "has_content": bool(content.strip()),
            "metadata_only_in_database": record.get("is_metadata_only"),
            "version_id": record.get("version_id"),
            "pdf_content_preview": content[:500].replace("\n", " ")
        })

output_json = base / "ppc-review-report.json"
output_csv = base / "ppc-review-report.csv"

output_json.write_text(
    json.dumps(report, ensure_ascii=False, indent=2),
    encoding="utf-8"
)

with output_csv.open("w", newline="", encoding="utf-8-sig") as file:
    writer = csv.DictWriter(file, fieldnames=report[0].keys())
    writer.writeheader()
    writer.writerows(report)

print("DATABASE RECORDS:", len(database))
print("REVIEW ROWS:", len(report))
print("REPORTS CREATED:")
print(output_json.resolve())
print(output_csv.resolve())

print("\n--- HEADING MISMATCHES (similarity below 0.75) ---")

mismatches = [r for r in report if r["heading_similarity"] < 0.75]

for r in mismatches:
    print(
        f'\nSection {r["section_number"]} | '
        f'Similarity: {r["heading_similarity"]}'
    )
    print("DB :", r["database_heading"])
    print("PDF:", r["pdf_heading"])
    print("Page:", r["pdf_page"])

print("\n--- SHORT OR EMPTY EXTRACTED CONTENT ---")

short = [r for r in report if r["content_length"] < 100]

for r in short:
    print(
        f'Section {r["section_number"]} | '
        f'Length: {r["content_length"]} | Page: {r["pdf_page"]}'
    )

print("\n--- DUPLICATE CANDIDATES FOR DATABASE SECTIONS ---")

counts = defaultdict(list)

for r in report:
    counts[r["section_number"]].append(r)

for number, rows in counts.items():
    if len(rows) > 1:
        print(f"\nSection {number}: {len(rows)} candidates")
        for r in rows:
            print(
                f'  Page {r["pdf_page"]} | '
                f'{r["pdf_heading"]} | '
                f'{r["content_length"]} characters'
            )

print("\n--- DATABASE SECTIONS WITH NO PDF MATCH ---")

for record in database:
    number = re.sub(r"\s+", "", str(record["section_number"]))
    if number not in pdf_index:
        print(number, "|", record.get("heading", ""))

