import sys
sys.path.insert(0, "/home/hatch/workspace/.python-packages")
import pymupdf

src = "/home/hatch/workspace/user/files/kamran_javed_main_CV.pdf"
dst = "/home/hatch/workspace/your_files/cv-output/Kamran-Javed-CV.pdf"
old = "kamranjaved590@gmail.com"
new = "kamranjaved9990@gmail.com"

doc = pymupdf.open(src)
found = 0
for page in doc:
    instances = page.search_for(old)
    for rect in instances:
        found += 1
        page.add_redact_annot(rect, fill=(1, 1, 1))
    for rect in page.search_for("2.8 GPA"):
        page.add_redact_annot(rect, fill=(1, 1, 1))
    page.apply_redactions()
    for rect in instances:
        page.insert_text((rect.x0, rect.y1 - 2), new, fontsize=8.5, fontname="helv", color=(0, 0, 0))
    # Update any mailto links
    for link in page.get_links():
        uri = link.get("uri") or ""
        if old in uri:
            link["uri"] = uri.replace(old, new)
            page.update_link(link)

print(f"replaced {found} occurrence(s)")
doc.save(dst, garbage=4, deflate=True)
doc.close()

# Verify
doc = pymupdf.open(dst)
text = "\n".join(page.get_text() for page in doc)
print("new email present:", new in text)
print("old email present:", old in text)
print("GPA present:", "GPA" in text)
