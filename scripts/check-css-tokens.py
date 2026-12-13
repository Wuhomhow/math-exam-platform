#!/usr/bin/env python3
"""Guard the screenshot-proven light-surface regressions in shared UI."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
checks = [
    (ROOT / "css/style.css", r"\.nav-chapter-header-row\s*\{([^}]*)\}", "chapter header"),
    (ROOT / "css/style.css", r"\.bank-grade-pill\.is-active\s*\{([^}]*)\}", "active grade pill"),
    (ROOT / "css/style.css", r"\.basket-drag-item\s*\{([^}]*)\}", "basket item"),
    (ROOT / "css/style.css", r"\.basket-type-group\s*\{([^}]*)\}", "basket group"),
    (ROOT / "css/style.css", r"\.proc-wb-stage\s*\{([^}]*)\}", "procedural board"),
    (ROOT / "css/style.css", r"\.proc-wb-grid-bg\s*\{([^}]*)\}", "procedural board grid"),
    (ROOT / "css/style.css", r"\.proc-wb-scratchpad-card\s*\{([^}]*)\}", "procedural scratchpad"),
    (ROOT / "css/style.css", r"\.proc-prac-input\s*\{([^}]*)\}", "procedural practice input"),
    (ROOT / "css/style.css", r"#procChapterSidebar details\.nav-chapter-group-card > summary\s*\{([^}]*)\}", "procedural sidebar header"),
    (ROOT / "css/style.css", r"\.proc-prereq-row\.is-disabled\s*\{([^}]*)\}", "disabled prerequisite"),
    (ROOT / "css/style.css", r"\.proc-subtype-pill\s*\{([^}]*)\}", "procedural type pill"),
    (ROOT / "css/style.css", r"\.subject-seg-btn\.is-active\s*\{([^}]*)\}", "active subject tab"),
]
errors = []
allowed_surface_exceptions = re.compile(
    r"spotlight-theme-(?:light|dark)|sp-handout|is-printing|printArea|word-page|paper-sheet|"
    r"source-art|en-q\s+img|\.sp-ios-switch::after|\.ios-switch-slider::before|"
    r"proc-wb-token\.is-hl-|is-wrong|mobile-fab-badge|procDetailSection img",
    re.I,
)

for css_path in (ROOT / "css/style.css", ROOT / "css/design-tokens.css", ROOT / "css/english-vocab.css"):
    source = re.sub(r"/\*.*?\*/", "", css_path.read_text(encoding="utf-8"), flags=re.S)
    selector = ""
    for line_no, line in enumerate(source.splitlines(), 1):
        if "{" in line:
            selector = line.split("{", 1)[0].strip()
        if re.search(r"background(?:-color)?\s*:\s*(?:#(?:f{3,8}|f[0-9a-f]{5,7})\b|white\b)", line, re.I):
            if not allowed_surface_exceptions.search(selector):
                errors.append(f"{css_path.relative_to(ROOT)}:{line_no}: hard-coded pale background in {selector[:70]}")

for path, pattern, label in checks:
    source = re.sub(r"/\*.*?\*/", "", path.read_text(encoding="utf-8"), flags=re.S)
    match = re.search(pattern, source, re.S)
    if not match:
        errors.append(f"{label}: selector missing")
        continue
    declarations = match.group(1)
    if re.search(r"(?:background(?:-color)?\s*:[^;]*#(?:f{3,8}|f[0-9a-f]{5,7})\b|background(?:-color)?\s*:\s*white\b)", declarations, re.I):
        errors.append(f"{label}: hard-coded light background; use a theme token")

graph = (ROOT / "js/modules/knowledge-graph/graph-tree.js").read_text(encoding="utf-8")
for literal in ("bg-[#F5F5F7]", "bg-[#F2F7FF]", "from-[#F2F7FF]", "to-white"):
    if literal in graph:
        errors.append(f"graph tree: replace {literal} with a theme-aware utility")
if re.search(r"bg-white(?!/)", graph):
    errors.append("graph tree: replace solid white surfaces with a theme-aware utility")

if errors:
    print("CSS token check failed:")
    print("\n".join(f"- {item}" for item in errors))
    sys.exit(1)
print("CSS token check passed for shared dark-mode surfaces.")
