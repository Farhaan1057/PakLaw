import json
import re
import pymupdf
from pathlib import Path

base = Path("server/data/sources")

data = json.loads(
    (base / "ppc-extracted-sections.json").read_text(encoding="utf-8-sig")
)

pdf = pymupdf.open(base / "pakistan-penal-code-2018.pdf")

for number in ["1", "415", "489F", "500", "501"]:
    matches = [
        item for item in data
        if item["section_number"] == number
    ]

    print("\n" + "=" * 70)
    print("SECTION:", number)

    if not matches:
        print("NO EXTRACTED CANDIDATE")
        continue

    for item in matches:
        content = item.get("content", "")
        print("PDF page:", item.get("pdf_page"))
        print("Heading:", item.get("heading"))
        print("Content length:", len(content))
        print("\n--- BEGINNING ---")
        print(content[:1200])
        print("\n--- ENDING ---")
        print(content[-700:])

print("\n" + "=" * 70)
print("CHECKING PDF PAGES 169–178 FOR SECTIONS 500 AND 501")

for page_number in range(168, min(178, len(pdf))):
    text = pdf[page_number].get_text()
    lines = text.splitlines()

    for i, line in enumerate(lines):
        if re.search(r"\b(500|501)\b", line):
            print(f"\nPDF PAGE {page_number + 1}")
            print("\n".join(lines[max(0, i-2):i+5]))

