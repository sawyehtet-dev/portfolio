#!/usr/bin/env python3
# /// script
# requires-python = ">=3.11"
# dependencies = ["python-docx"]
# ///
"""
Export the resume to PDF, in two copies.

Source of truth: ~/Downloads/My Personal Stuff/Saw_Ye_Htet_Resume.docx. Edit that
file by hand in Word or LibreOffice, then run:

    python3 scripts/generate_resume.py
    # or: uv run scripts/generate_resume.py

It writes:
  - Saw_Ye_Htet_Resume.pdf next to the DOCX: the copy to email, phone included.
  - public/resume/Saw_Ye_Htet_Resume.pdf: the copy the website serves, with the
    phone number taken out, because anything public gets scraped.

Both must come out as one A4 page; the script stops otherwise. Needs LibreOffice
(soffice), pdfinfo (poppler), and python-docx.

This used to rebuild the resume by applying edits to an older DOCX. That source
is gone and the DOCX above is now edited directly, so the script only exports.
"""

import os
import re
import shutil
import subprocess
import sys
import tempfile

import docx
from docx.oxml.ns import qn

PERSONAL_DIR = os.path.expanduser("~/Downloads/My Personal Stuff")
SOURCE_DOCX = os.path.join(PERSONAL_DIR, "Saw_Ye_Htet_Resume.docx")
PERSONAL_PDF = os.path.join(PERSONAL_DIR, "Saw_Ye_Htet_Resume.pdf")

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_PDF = os.path.join(REPO_ROOT, "public/resume/Saw_Ye_Htet_Resume.pdf")

# "+65 80299573  •  " in the contact line, separator included, so the line
# reads "Singapore  •  email" afterwards.
PHONE = re.compile(r"\+65[\d ]*\d\s*•\s*")


def make_copy(src, dst, strip_phone):
    doc = docx.Document(src)
    if strip_phone:
        for t in doc.element.body.iter(qn("w:t")):
            if t.text and "+65" in t.text:
                t.text = PHONE.sub("", t.text)
        leftover = [t.text for t in doc.element.body.iter(qn("w:t")) if t.text and "+65" in t.text]
        if leftover:
            # Fail rather than publish a number in a format the pattern missed.
            sys.exit(f"Phone number still present after stripping: {leftover}")
    # LibreOffice copies these into the PDF's Author and Title, which some PDF
    # viewers show. Without this the author reads "python-docx".
    doc.core_properties.author = "Saw Ye Htet"
    doc.core_properties.title = "Saw Ye Htet Résumé"
    doc.save(dst)


def check_text(src):
    for p in docx.Document(src).paragraphs:
        if "\u2014" in p.text:
            sys.exit(f"Em dash in resume (project rule: use -, –, : or |): {p.text}")


def to_pdf(docx_path, workdir):
    # A throwaway LibreOffice profile, so a running LibreOffice or a stale lock
    # in the user's own profile cannot block or alter the conversion.
    profile = "file://" + os.path.join(workdir, "lo-profile")
    subprocess.run(
        [
            "soffice",
            f"-env:UserInstallation={profile}",
            "--headless",
            "--convert-to",
            "pdf",
            docx_path,
            "--outdir",
            workdir,
        ],
        check=True,
        stdout=subprocess.DEVNULL,
    )
    pdf = os.path.splitext(docx_path)[0] + ".pdf"
    info = subprocess.check_output(["pdfinfo", pdf]).decode("utf-8")
    pages = int(re.search(r"^Pages:\s+(\d+)", info, re.M).group(1))
    if pages != 1:
        sys.exit(f"{os.path.basename(pdf)}: expected 1 page, got {pages}")
    if "(A4)" not in info:
        sys.exit(f"{os.path.basename(pdf)}: expected an A4 page")
    return pdf


def main():
    if not os.path.exists(SOURCE_DOCX):
        sys.exit(f"Resume source not found: {SOURCE_DOCX}")
    check_text(SOURCE_DOCX)

    with tempfile.TemporaryDirectory() as workdir:
        personal_docx = os.path.join(workdir, "personal.docx")
        public_docx = os.path.join(workdir, "public.docx")
        make_copy(SOURCE_DOCX, personal_docx, strip_phone=False)
        make_copy(SOURCE_DOCX, public_docx, strip_phone=True)

        shutil.copy(to_pdf(personal_docx, workdir), PERSONAL_PDF)
        print(f"Personal copy (with phone): {PERSONAL_PDF}")

        os.makedirs(os.path.dirname(PUBLIC_PDF), exist_ok=True)
        shutil.copy(to_pdf(public_docx, workdir), PUBLIC_PDF)
        print(f"Public copy (no phone):     {PUBLIC_PDF}")


if __name__ == "__main__":
    main()
