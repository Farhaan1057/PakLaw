import json
import re
from pathlib import Path
from collections import defaultdict

base = Path("server/data/sources")

database = json.loads(
    (base / "ppc-database-sections.json").read_text(encoding="utf-8-sig")
)

extracted = json.loads(
    (base / "ppc-extracted-sections.json").read_text(encoding="utf-8-sig")
)

pdf_index = defaultdict(list)

for item in extracted:
    number = re.sub(r"\s+", "", str(item.get("section_number", "")))
    pdf_index[number].append(item)

def sql_string(value):
    return "'" + str(value).replace("'", "''") + "'"

source_name = "Pakistan Code — Ministry of Law and Justice (PPC PDF)"
source_url = (
    "https://www.pakistancode.gov.pk/pdffiles/"
    "administratoracbdabf2b79c8956d6ea4804fcceb92d%283%29.pdf"
)

updates = []
skipped = []

for record in database:
    number = re.sub(r"\s+", "", str(record["section_number"]))
    candidates = pdf_index.get(number, [])

    if not record.get("is_metadata_only"):
        skipped.append((number, "Existing content is not metadata-only"))
        continue

    if len(candidates) != 1:
        skipped.append((number, f"Expected one PDF match, found {len(candidates)}"))
        continue

    candidate = candidates[0]
    content = candidate.get("content", "").strip()

    # Remove extraction-only page markers and printed page headers.
    content = re.sub(r"(?m)^\[PDF PAGE \d+\]\s*$", "", content)
    content = re.sub(r"(?m)^\s*Page\s+\d+\s+of\s+\d+\s*$", "", content)
    content = content.strip()

    if len(content) < 100:
        skipped.append((number, "Extracted content is too short"))
        continue

    if not re.match(
        r"^\s*(?:\d+\s*\[)?\s*" + re.escape(number) + r"\.",
        content
    ):
        skipped.append((number, "Extracted text does not start with expected section number"))
        continue

    version_id = record.get("version_id")

    if not version_id or not str(version_id).isdigit():
        skipped.append((number, "Missing or invalid version ID"))
        continue

    updates.append({
        "number": number,
        "version_id": int(version_id),
        "content": content
    })

expected_skips = {
    ("500", "Expected one PDF match, found 0"),
    ("501", "Expected one PDF match, found 0"),
}

if len(updates) != 115 or set(skipped) != expected_skips:
    print("Matched:", len(updates))
    print("Skipped:", skipped)
    raise SystemExit("Import stopped: unexpected results.")

print("Sections 500 and 501 deferred.")

sql = [
    "-- PakLaw PPC content import",
    "-- Generated from the extracted Pakistan Code PDF.",
    "-- Only current metadata-only versions are eligible.",
    "BEGIN;",
]

for item in updates:
    sql.append(f"""
DO $import$
DECLARE
    affected integer;
BEGIN
    UPDATE section_versions
    SET content = {sql_string(item["content"])},
        source_name = {sql_string(source_name)},
        source_url = {sql_string(source_url)}
    WHERE id = {item["version_id"]}
      AND is_current = TRUE
      AND content LIKE 'METADATA-ONLY RECORD%';

    GET DIAGNOSTICS affected = ROW_COUNT;

    IF affected <> 1 THEN
        RAISE EXCEPTION
            'Import stopped: Section {item["number"]}, version ID {item["version_id"]}, affected rows: %',
            affected;
    END IF;
END
$import$;
""")

sql.append("COMMIT;")

output = base / "import_ppc_content.sql"
output.write_text("\n".join(sql), encoding="utf-8")

print("IMPORT SQL GENERATED")
print("Matched sections:", len(updates))
print("Skipped sections:", len(skipped))
print("SQL statements:", len(updates))
print("Output:", output.resolve())
print("\nNo database changes have been made.")
