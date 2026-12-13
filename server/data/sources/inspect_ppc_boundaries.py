import json
import pymupdf
from pathlib import Path

base = Path("server/data/sources")

data = json.loads(
    (base / "ppc-extracted-sections.json").read_text(encoding="utf-8-sig")
)

for number in ["414", "415", "416", "417", "418", "419", "420"]:
    matches = [x for x in data if x["section_number"] == number]

    for item in matches:
        print("\n" + "=" * 65)
        print("SECTION:", number)
        print("PDF PAGE:", item.get("pdf_page"))
        print("HEADING:", item.get("heading"))
        print("LENGTH:", len(item.get("content", "")))
        print("--- CONTENT END ---")
        print(item.get("content", "")[-1000:])

pdf = pymupdf.open(base / "pakistan-penal-code-2018.pdf")

for page_number in [142, 143]:
    print("\n" + "#" * 65)
    print("ORIGINAL PDF PAGE:", page_number + 1)
    print(pdf[page_number].get_text()[:5000])

