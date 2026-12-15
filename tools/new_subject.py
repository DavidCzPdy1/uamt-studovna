#!/usr/bin/env python3
"""Create a new subject from templates/new-subject and register it on the hub.

Usage:  python tools/new_subject.py <id> "<CODE>" "<Name>"
        python tools/new_subject.py bpc-sos "BPC-SOS" "Signály a soustavy"

<id>   folder name in subjects/: lowercase letters, digits, hyphens (never change it once published)
CODE   subject code as in the study plan, e.g. MPC-AUP
Name   subject name in Czech
"""
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "templates" / "new-subject"
SUBJECTS = ROOT / "subjects"
REGISTRY = SUBJECTS / "registry.js"


def fail(msg):
    sys.exit("error: " + msg)


def main():
    if len(sys.argv) != 4:
        fail(__doc__.strip())
    sid, code, name = sys.argv[1].strip(), sys.argv[2].strip(), sys.argv[3].strip()
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]{0,40}", sid):
        fail(f"invalid id '{sid}' – use lowercase letters, digits and hyphens")
    target = SUBJECTS / sid
    if target.exists():
        fail(f"subjects/{sid} already exists")
    reg = REGISTRY.read_text(encoding="utf-8")
    if f"'{sid}'" in reg:
        fail(f"'{sid}' is already in subjects/registry.js")

    shutil.copytree(TEMPLATE, target)
    for f in target.iterdir():
        if f.suffix not in (".js", ".html"):
            continue
        s = f.read_text(encoding="utf-8")
        s = s.replace("'new-subject'", f"'{sid}'").replace('data-subject="new-subject"', f'data-subject="{sid}"')
        s = s.replace("KOD-PREDMETU", code).replace("Název předmětu", name)
        f.write_text(s, encoding="utf-8", newline="\n")

    # append the id to the registry array
    m = re.search(r"\[(.*?)\]", reg, re.S)
    if not m:
        fail("cannot find the array in subjects/registry.js")
    items = [x.strip() for x in m.group(1).split(",") if x.strip()]
    items.append(f"'{sid}'")
    reg = reg[:m.start()] + "[\n  " + ",\n  ".join(items) + "\n]" + reg[m.end():]
    REGISTRY.write_text(reg, encoding="utf-8", newline="\n")

    print(f"created subjects/{sid}/ and registered it in subjects/registry.js")
    print("next: fill subject.js (exam, description, group, study, tags), then follow AGENTS.md / CONTRIBUTING.md")
    print(f"check: python -m http.server 8000  ->  http://localhost:8000/engine/check.html?p={sid}")


if __name__ == "__main__":
    main()
