#!/usr/bin/env python3
"""
Regenerates Saw Ye Htet's resume DOCX and PDF (role-neutral file name).
- Replaces Portfolio & Blog with Mood Palette at the top of PROJECTS.
- Removes Microsoft AI-200 in-progress certification.
- Adds interactive hyperlinks to project titles (linking to portfolio anchors)
  and contact info (LinkedIn, GitHub, Website, Email).
- A4 page, Experience above Projects, Methanol project folded into the CEMS role,
  certification moved under Education, real metrics in bullets, visible project links.
- Maintains exact typography, fonts, margins, and 1-page layout.
"""

import copy
import os
import shutil
import subprocess
import sys
import docx
from docx.shared import Emu, Mm, Pt
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import qn
from docx.text.paragraph import Paragraph
from docx.opc.constants import RELATIONSHIP_TYPE

PERSONAL_DIR = os.path.expanduser("~/Downloads/My Personal Stuff")
# Pristine source; every run rebuilds from it, so the transforms never apply twice.
SOURCE_DOCX = os.path.join(PERSONAL_DIR, "Saw_Ye_Htet_Software_Engineer_Resume.docx.bak")

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_PDF = os.path.join(REPO_ROOT, "public/resume/Saw_Ye_Htet_Resume.pdf")
DEST_DOCX = os.path.join(PERSONAL_DIR, "Saw_Ye_Htet_Resume.docx")
DEST_PDF = os.path.join(PERSONAL_DIR, "Saw_Ye_Htet_Resume.pdf")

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

# A4 (the Singapore standard) minus the source's 0.6" side margins. Every right-aligned
# date/location column pins its tab stop here.
PAGE_WIDTH, PAGE_HEIGHT = Mm(210), Mm(297)
MARGIN = Pt(43.2)
RIGHT_TAB = Emu(PAGE_WIDTH - 2 * MARGIN)
SOURCE_RIGHT_TAB_TWIPS = "10512"  # Letter text width baked into the source docx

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


def rewrite(paragraph, *segments):
    """Replaces a paragraph's text in place, keeping the first run's formatting.
    Each segment is plain text or a (text, bold) pair."""
    template = paragraph.runs[0]._r
    for r in paragraph.runs:
        r._r.getparent().remove(r._r)
    for seg in segments:
        text, bold = (seg, None) if isinstance(seg, str) else seg
        run = paragraph.add_run(text)
        if template.rPr is not None:
            run._r.insert(0, copy.deepcopy(template.rPr))
        if bold:
            run.bold = True


def find(doc, prefix):
    for p in doc.paragraphs:
        if p.text.startswith(prefix):
            return p
    raise RuntimeError(f"Could not find paragraph starting with {prefix!r}")


def generate():
    doc = docx.Document(SOURCE_DOCX)

    # 0. Lead with full-stack web, matching the site's positioning, and demote VR
    #    to second. The old summary and SKILLS order read VR-first and contradicted
    #    the portfolio the resume links to.
    #    Two bold phrases give a skimming recruiter the positioning in one glance.
    rewrite(
        find(doc, "Software engineer and IT diploma graduate"),
        "Software engineer and IT diploma graduate based in Singapore, building ",
        ("full-stack web applications", True),
        " with React, TypeScript, and Node.js, plus ",
        ("Unity training simulations", True),
        " shipped on Meta Quest for live maritime safety research. Seeking a software engineer role; "
        "available immediately (S Pass sponsorship required).",
    )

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

    # 1. Remove Portfolio & Blog, Personal site, and the CERTIFICATIONS section. A whole
    #    heading for one certificate read thin; it moves under Education below.
    paragraphs_to_remove = []
    for p in doc.paragraphs:
        if (
            "Portfolio & Blog" in p.text
            or "Personal site documenting VR" in p.text
            or "AI-200" in p.text
            or p.text in ("CERTIFICATIONS", "AI Ethics & Governance (Associate)")
        ):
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
    p_mp.paragraph_format.tab_stops.add_tab_stop(RIGHT_TAB, WD_TAB_ALIGNMENT.RIGHT)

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
        "Built a full-stack web app where Google Gemini scores a written reflection across 12 moods "
        "and generates a matching color palette, with keyless track matching across Spotify, Apple "
        "Music, and YouTube Music. Live at "
    )
    add_hyperlink(p_mp_b, "https://www.moodpalette.app", "moodpalette.app")
    p_mp_b.add_run(".")

    # 4. Drop the Methanol project: it duplicated the CEMS role under EXPERIENCE, so its
    #    detail folds into those bullets instead.
    p_meth_b = find(doc, "Built interactive VR training scenarios")
    for p in (p_meth, p_meth_b):
        p._p.getparent().remove(p._p)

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
    p_jew.paragraph_format.tab_stops.add_tab_stop(RIGHT_TAB, WD_TAB_ALIGNMENT.RIGHT)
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
    p_tok.paragraph_format.tab_stops.add_tab_stop(RIGHT_TAB, WD_TAB_ALIGNMENT.RIGHT)
    add_hyperlink(p_tok, "https://www.sawyehtet.com/#tokey", "Tokey – Open-Source CLI", bold=True)
    p_tok.add_run("  |  Python, pytest, MIT License")
    r_tab = p_tok.add_run("\t")
    r_tab.italic = True
    r_date = p_tok.add_run("2026")
    r_date.italic = True

    p_tok_b = find(doc, "Published a real-time per-prompt token cost tracker")
    rewrite(
        p_tok_b,
        "Published a real-time per-prompt token cost tracker for Claude Code with 70+ unit tests, "
        "open source at ",
    )
    add_hyperlink(p_tok_b, "https://github.com/sawyehtet-dev/tokey", "github.com/sawyehtet-dev/tokey")
    p_tok_b.add_run(".")

    # 6a. CEMS bullets carry the numbers from the site's maritime-vr case study.
    rewrite(
        find(doc, "Primary Unity VR developer"),
        "Primary Unity VR developer for methanol bunkering and maritime emergency-response "
        "training: designed, built, and maintained scenarios deployed in 12 structured lab "
        "sessions over 11 months.",
    )
    rewrite(
        find(doc, "Implemented C# systems"),
        "Implemented a modular C# state machine for locomotion, grab/interact, and multi-step "
        "scenario flow, tuning LOD and draw call batching to hold 90 FPS on standalone Meta Quest.",
    )

    # 6a-ii. It was an internship; say so, matching the site and LinkedIn.
    find(doc, "Unity VR Developer").runs[0].text = "Unity VR Developer Intern (Research Assistant)"

    # 6b. Certification becomes one line under Education.
    coursework = find(doc, "Relevant Coursework:")
    cert = copy.deepcopy(coursework._p)
    coursework._p.addnext(cert)
    rewrite(Paragraph(cert, coursework._parent), "Certification: AI Ethics & Governance (Associate).")

    # 6c. EXPERIENCE (a real internship) goes above PROJECTS.
    elements = [p._p for p in doc.paragraphs]
    start = elements.index(find(doc, "EXPERIENCE")._p)
    end = elements.index(find(doc, "Wrote setup guides")._p)
    projects = find(doc, "PROJECTS")._p
    for el in elements[start : end + 1]:
        projects.addprevious(el)

    # 6d. A4 page; move the source's Letter-width right tab stops to the A4 text edge.
    section = doc.sections[0]
    section.page_width, section.page_height = PAGE_WIDTH, PAGE_HEIGHT
    for tab in doc.element.body.iter(qn("w:tab")):
        if tab.get(qn("w:pos")) == SOURCE_RIGHT_TAB_TWIPS:
            tab.set(qn("w:pos"), str(RIGHT_TAB.twips))

    # 7. Check for em dashes rule violation
    for i, p in enumerate(doc.paragraphs):
        if "—" in p.text or "\u2014" in p.text:
            raise ValueError(f"Em dash found in paragraph {i}: {p.text}")

    # 8. Save updated DOCX
    temp_docx = "/tmp/Saw_Ye_Htet_Resume.docx"
    doc.save(temp_docx)
    shutil.copy(temp_docx, DEST_DOCX)
    print(f"Saved updated docx to {DEST_DOCX}")

    # 9. Convert to PDF using headless LibreOffice
    subprocess.run(
        ["soffice", "--headless", "--convert-to", "pdf", temp_docx, "--outdir", "/tmp"],
        check=True,
    )
    temp_pdf = "/tmp/Saw_Ye_Htet_Resume.pdf"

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
