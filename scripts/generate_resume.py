#!/usr/bin/env python3
"""
Regenerates Saw Ye Htet's Software Engineer Resume DOCX and PDF.
- Replaces Portfolio & Blog with Mood Palette at the top of PROJECTS.
- Removes Microsoft AI-200 in-progress certification.
- Adds interactive hyperlinks to project titles (linking to portfolio anchors)
  and contact info (LinkedIn, GitHub, Website, Email).
- Maintains exact typography, fonts, tab stops, margins, and 1-page layout.
"""

import os
import shutil
import subprocess
import sys
import docx
from docx.shared import Pt
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.oxml import parse_xml
from docx.opc.constants import RELATIONSHIP_TYPE

PERSONAL_DIR = os.path.expanduser("~/Downloads/My Personal Stuff")
SOURCE_DOCX = os.path.join(PERSONAL_DIR, "Saw_Ye_Htet_Software_Engineer_Resume.docx.bak")
if not os.path.exists(SOURCE_DOCX):
    SOURCE_DOCX = os.path.join(PERSONAL_DIR, "Saw_Ye_Htet_Software_Engineer_Resume.docx")

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_PDF = os.path.join(REPO_ROOT, "public/resume/Saw_Ye_Htet_Software_Engineer_Resume.pdf")
DEST_DOCX = os.path.join(PERSONAL_DIR, "Saw_Ye_Htet_Software_Engineer_Resume.docx")
DEST_PDF = os.path.join(PERSONAL_DIR, "Saw_Ye_Htet_Software_Engineer_Resume.pdf")

def add_hyperlink(paragraph, url, text, bold=False, italic=False):
    """Adds a clickable hyperlink to a paragraph while maintaining exact typography and styling."""
    part = paragraph.part
    r_id = part.relate_to(url, RELATIONSHIP_TYPE.HYPERLINK, is_external=True)

    b_tag = "<w:b/>" if bold else ""
    i_tag = "<w:i/>" if italic else ""
    xml = f"""<w:hyperlink xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="{r_id}">
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>
          {b_tag}
          {i_tag}
          <w:color w:val="000000"/>
          <w:u w:val="none"/>
          <w:sz w:val="21"/>
        </w:rPr>
        <w:t>{text}</w:t>
      </w:r>
    </w:hyperlink>"""
    elem = parse_xml(xml)
    paragraph._p.append(elem)
    return elem

SKILLS_TAB = Pt(108)  # 1.5", clears the longest label so every value shares one column


def set_runs(paragraph, label, value):
    """Rewrites a SKILLS row in place, keeping its original run formatting."""
    # Default 0.5" tab stops put each value wherever its label happened to end,
    # so pin one explicit stop and use a single tab.
    paragraph.paragraph_format.tab_stops.add_tab_stop(SKILLS_TAB, WD_TAB_ALIGNMENT.LEFT)
    runs = paragraph.runs
    runs[0].text = label
    runs[1].text = "\t"
    for r in runs[2:]:
        r.text = ""
    runs[2].text = value


def generate():
    doc = docx.Document(SOURCE_DOCX)

    # 0. Lead with full-stack web, matching the site's positioning, and demote VR
    #    to second. The old summary and SKILLS order read VR-first and contradicted
    #    the portfolio the resume links to.
    for p in doc.paragraphs:
        if p.text.startswith("Software engineer and IT diploma graduate"):
            p.runs[0].text = (
                "Software engineer and IT diploma graduate based in Singapore, building full-stack web "
                "applications with React, TypeScript, and Node.js, plus Unity training simulations shipped "
                "on Meta Quest for live maritime safety research. Seeking a software engineer role; "
                "available immediately (S Pass sponsorship required)."
            )
            for r in p.runs[1:]:
                r.text = ""
            break
    else:
        raise RuntimeError("Could not find professional summary paragraph")

    skills_rows = {
        "Languages:": ("Languages:", "C#, Python, TypeScript, JavaScript, SQL, Java"),
        "VR / 3D:": ("Web & Backend:", "React, Node.js, Express, MongoDB, REST APIs, Vite"),
        "Tools & Frameworks:": (
            "VR / 3D:",
            "Unity, XR Interaction Toolkit, OpenXR, Meta Quest, Hand Tracking",
        ),
        "Version Control:": ("Tools:", "Git & GitHub, Docker, Playwright, pytest, Linux CLI, Postman"),
    }
    for p in doc.paragraphs:
        for old_label, row in list(skills_rows.items()):
            if p.text.startswith(old_label):
                set_runs(p, *row)
                del skills_rows[old_label]
                break
    if skills_rows:
        raise RuntimeError(f"SKILLS rows not found: {list(skills_rows)}")

    # 1. Remove Portfolio & Blog, Personal site, and AI-200 certification
    paragraphs_to_remove = []
    for p in doc.paragraphs:
        if "Portfolio & Blog" in p.text or "Personal site documenting VR" in p.text or "AI-200" in p.text:
            paragraphs_to_remove.append(p)

    for p in paragraphs_to_remove:
        p._p.getparent().remove(p._p)

    # 2. Update Header Paragraph 1 (Contact info) with interactive hyperlinks
    p1 = doc.paragraphs[1]
    p1._p.clear_content()
    p1.paragraph_format.space_before = Pt(0)
    p1.paragraph_format.space_after = Pt(0)

    # Line 1: Singapore • +65 80299573 • sawyehtet.dev@gmail.com
    p1.add_run("Singapore  •  +65 80299573  •  ")
    add_hyperlink(p1, "mailto:sawyehtet.dev@gmail.com", "sawyehtet.dev@gmail.com")

    # Newline
    p1.add_run("\n")

    # Line 2: linkedin • github • www.sawyehtet.com
    add_hyperlink(p1, "https://www.linkedin.com/in/sawyehtet/", "linkedin.com/in/sawyehtet")
    p1.add_run("  •  ")
    add_hyperlink(p1, "https://github.com/sawyehtet-dev", "github.com/sawyehtet-dev")
    p1.add_run("  •  ")
    add_hyperlink(p1, "https://www.sawyehtet.com/", "www.sawyehtet.com")

    # 3. Insert Mood Palette before Methanol
    p_meth = None
    for p in doc.paragraphs:
        if "Methanol Bunkering" in p.text:
            p_meth = p
            break

    if not p_meth:
        raise RuntimeError("Could not find Methanol Bunkering project paragraph")

    p_mp = p_meth.insert_paragraph_before()
    p_mp.style = "Normal"
    p_mp.paragraph_format.space_after = Pt(1.0)
    p_mp.paragraph_format.tab_stops.add_tab_stop(Pt(525.6), WD_TAB_ALIGNMENT.RIGHT)

    add_hyperlink(p_mp, "https://www.sawyehtet.com/#mood-palette", "Mood Palette – Ambient Soundscapes", bold=True)
    p_mp.add_run("  |  React 19, TypeScript, Node.js, Express, MongoDB, Gemini")
    r_tab = p_mp.add_run("\t")
    r_tab.italic = True
    r_date = p_mp.add_run("2026")
    r_date.italic = True

    p_mp_b = p_meth.insert_paragraph_before()
    p_mp_b.style = "List Bullet"
    p_mp_b.paragraph_format.space_after = Pt(1.0)
    p_mp_b.add_run(
        "Built a full-stack ambient soundscape web app integrating Google Gemini for semantic mood analysis and color palette generation, paired with real-time keyless streaming from Deezer and Apple Music."
    )

    # 4. Update Methanol header with hyperlink
    p_meth._p.clear_content()
    p_meth.style = "Normal"
    p_meth.paragraph_format.space_after = Pt(1.0)
    p_meth.paragraph_format.tab_stops.add_tab_stop(Pt(525.6), WD_TAB_ALIGNMENT.RIGHT)
    add_hyperlink(p_meth, "https://www.sawyehtet.com/#maritime-vr", "Methanol Bunkering Safety VR Training", bold=True)
    p_meth.add_run("  |  Unity, C#, XR Interaction Toolkit, OpenXR, Meta Quest")
    r_tab = p_meth.add_run("\t")
    r_tab.italic = True
    r_date = p_meth.add_run("2025 – 2026")
    r_date.italic = True

    # 5. Update Jewelry header with hyperlink
    p_jew = None
    for p in doc.paragraphs:
        if "Jewelry Shop Robbery" in p.text:
            p_jew = p
            break
    if not p_jew:
        raise RuntimeError("Could not find Jewelry Shop Robbery project paragraph")

    p_jew._p.clear_content()
    p_jew.style = "Normal"
    p_jew.paragraph_format.space_after = Pt(1.0)
    p_jew.paragraph_format.tab_stops.add_tab_stop(Pt(525.6), WD_TAB_ALIGNMENT.RIGHT)
    add_hyperlink(p_jew, "https://www.sawyehtet.com/#jewelry-robbery-vr", "Jewelry Shop Robbery – Meta Quest VR Game", bold=True)
    p_jew.add_run("  |  Unity, C#, Hand Tracking, bHaptics")
    r_tab = p_jew.add_run("\t")
    r_tab.italic = True
    r_date = p_jew.add_run("2025")
    r_date.italic = True

    # The final build pairs Quest hand tracking with bHaptics gloves; the source
    # bullet only mentioned bare hands and contradicted the site's case study.
    for p in doc.paragraphs:
        if p.text.startswith("Built a VR heist game using bare-hand tracking"):
            p.runs[0].text = (
                "Built a VR heist game pairing Quest bare-hand tracking for grab and interact "
                "with bHaptics gloves for per-finger haptic feedback."
            )
            for r in p.runs[1:]:
                r.text = ""
            break
    else:
        raise RuntimeError("Could not find Jewelry Shop Robbery hand-tracking bullet")

    # 6. Update Tokey header with hyperlink
    p_tok = None
    for p in doc.paragraphs:
        if "Tokey – Open-Source CLI" in p.text:
            p_tok = p
            break
    if not p_tok:
        raise RuntimeError("Could not find Tokey project paragraph")

    p_tok._p.clear_content()
    p_tok.style = "Normal"
    p_tok.paragraph_format.space_after = Pt(1.0)
    p_tok.paragraph_format.tab_stops.add_tab_stop(Pt(525.6), WD_TAB_ALIGNMENT.RIGHT)
    add_hyperlink(p_tok, "https://www.sawyehtet.com/#tokey", "Tokey – Open-Source CLI", bold=True)
    p_tok.add_run("  |  Python, pytest, MIT License")
    r_tab = p_tok.add_run("\t")
    r_tab.italic = True
    r_date = p_tok.add_run("2026")
    r_date.italic = True

    # 7. Check for em dashes rule violation
    for i, p in enumerate(doc.paragraphs):
        if "—" in p.text or "\u2014" in p.text:
            raise ValueError(f"Em dash found in paragraph {i}: {p.text}")

    # 8. Save updated DOCX
    temp_docx = "/tmp/Saw_Ye_Htet_Software_Engineer_Resume.docx"
    doc.save(temp_docx)
    shutil.copy(temp_docx, DEST_DOCX)
    print(f"Saved updated docx to {DEST_DOCX}")

    # 9. Convert to PDF using headless LibreOffice
    subprocess.run(
        ["soffice", "--headless", "--convert-to", "pdf", temp_docx, "--outdir", "/tmp"],
        check=True,
    )
    temp_pdf = "/tmp/Saw_Ye_Htet_Software_Engineer_Resume.pdf"

    # 10. Verify PDF page count is strictly 1
    info_out = subprocess.check_output(["pdfinfo", temp_pdf]).decode("utf-8")
    for line in info_out.splitlines():
        if "Pages:" in line:
            page_count = int(line.split(":")[1].strip())
            print(f"Verified PDF page count: {page_count}")
            if page_count != 1:
                raise RuntimeError(f"Expected 1 page, but generated PDF has {page_count} pages!")

    # 11. Copy to destination paths
    os.makedirs(os.path.dirname(PUBLIC_PDF), exist_ok=True)
    shutil.copy(temp_pdf, PUBLIC_PDF)
    shutil.copy(temp_pdf, DEST_PDF)
    print(f"Copied PDF to {PUBLIC_PDF}")
    print(f"Copied PDF to {DEST_PDF}")

if __name__ == "__main__":
    generate()
