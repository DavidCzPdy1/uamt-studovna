"""Convert course PDFs in materials/<id>/ to plain text once, so agents read text instead of PDFs.

    python tools/pdf_to_text.py <id>            # every PDF under materials/<id>/
    python tools/pdf_to_text.py <id> path.pdf   # only the given files

Output: materials/<id>/text/<same path>.md with a "=== strana N ===" line before every page,
so a chapter can cite pages. Existing text files are skipped unless the PDF is newer.
Pages without a text layer (scans) are reported – those need OCR or reading the page as an image.

Uses the `pdftotext` command (poppler) when available, otherwise the Python package `pypdf`
(pip install pypdf). materials/ is git-ignored: nothing from here is ever committed.
"""
import os
import shutil
import subprocess
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def pages_pdftotext(pdf):
    out = subprocess.run(['pdftotext', '-layout', '-enc', 'UTF-8', pdf, '-'],
                         capture_output=True, check=True).stdout.decode('utf-8', 'replace')
    return out.split('\f')[:-1] if out.endswith('\f') else out.split('\f')


def pages_pypdf(pdf):
    from pypdf import PdfReader
    return [p.extract_text() or '' for p in PdfReader(pdf).pages]


def convert(pdf, src_dir, out_dir):
    rel = os.path.relpath(pdf, src_dir)
    dst = os.path.join(out_dir, os.path.splitext(rel)[0] + '.md')
    if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(pdf):
        print(f'= {rel} (beze změny)')
        return
    try:
        pages = pages_pdftotext(pdf) if shutil.which('pdftotext') else pages_pypdf(pdf)
    except ImportError:
        sys.exit('Chybí pdftotext i pypdf – nainstaluj: pip install pypdf')
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    empty = [i + 1 for i, t in enumerate(pages) if len(t.strip()) < 20]
    with open(dst, 'w', encoding='utf-8', newline='\n') as f:
        f.write(f'# {rel}\n\n')
        for i, t in enumerate(pages, 1):
            f.write(f'=== strana {i} ===\n{t.strip()}\n\n')
    note = f', bez textu (sken?): {empty}' if empty else ''
    print(f'+ {rel} → {os.path.relpath(dst, ROOT)} ({len(pages)} stran{note})')


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    sid = sys.argv[1]
    src = os.path.join(ROOT, 'materials', sid)
    if not os.path.isdir(src):
        sys.exit(f'Složka materials/{sid}/ neexistuje.')
    out = os.path.join(src, 'text')
    files = sys.argv[2:] or [os.path.join(d, f) for d, _, fs in os.walk(src) if not d.startswith(out)
                             for f in sorted(fs) if f.lower().endswith('.pdf')]
    if not files:
        sys.exit(f'V materials/{sid}/ nejsou žádná PDF.')
    for pdf in files:
        convert(os.path.abspath(pdf), src, out)


if __name__ == '__main__':
    main()
