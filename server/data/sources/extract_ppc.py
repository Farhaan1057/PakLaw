import pymupdf
import re
import json
from pathlib import Path

pdf_path = Path("server/data/sources/pakistan-penal-code-2018.pdf")
output_path = Path("server/data/sources/ppc-extracted-sections.json")

doc = pymupdf.open(pdf_path)

# Start at PDF page 22 (zero-based index 21).
parts = []

for page_index in range(21, len(doc)):
    page_text = doc[page_index].get_text()
    parts.append({
        "page": page_index + 1,
        "text": page_text
    })

# Detect section headings.
section_pattern = re.compile(
    r"(?m)^[ \t]*(?:\d+\s*\[)?"
    r"(?P<number>\d{1,3}\s*[A-Z]?)"
    r"\.\s+(?P<heading>[^\n]+)"
)

# Keep page markers attached to the text.
all_text = "\n".join(
    f"\n[PDF PAGE {part['page']}]\n{part['text']}"
    for part in parts
)

matches = list(section_pattern.finditer(all_text))
sections = []

for index, match in enumerate(matches):
    start = match.start()
    end = matches[index + 1].start() if index + 1 < len(matches) else len(all_text)

    number = re.sub(r"\s+", "", match.group("number"))
    content = all_text[start:end].strip()

    page_matches = list(
        re.finditer(r"\[PDF PAGE (\d+)\]", all_text[:start])
    )

    page = int(page_matches[-1].group(1)) if page_matches else None

    sections.append({
        "section_number": number,
        "heading": match.group("heading").strip(),
        "pdf_page": page,
        "content": content
    })

output_path.write_text(
    json.dumps(sections, ensure_ascii=False, indent=2),
    encoding="utf-8"
)

print("PDF pages examined:", len(parts))
print("Section candidates detected:", len(sections))
print("Unique section numbers:", len(set(s["section_number"] for s in sections)))
print("JSON file:", output_path.resolve())

print("\n--- SAMPLE SECTIONS ---")

for target in ["1", "415", "489F"]:
    found = [s for s in sections if s["section_number"] == target]

    for item in found[:2]:
        print("\nSection:", item["section_number"])
        print("Heading:", item["heading"])
        print("PDF page:", item["pdf_page"])
        print(item["content"][:700])
