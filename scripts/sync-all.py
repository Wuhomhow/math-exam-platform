#!/usr/bin/env python3
"""
Unified artifact rebuild and quality-audit runner for math-exam-platform.

Usage:
    python3 scripts/sync-all.py               # Rebuild all generated files and run all quality checks
    python3 scripts/sync-all.py --pre-commit  # Incremental sync & check based on staged git files
"""

import argparse
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

BOOTSTRAP_INPUTS = {
    "js/data/questions.js",
    "js/data/question-knowledge.js",
    "js/data/knowledge-nodes.js",
    "js/data/question-procedures.js",
    "scripts/build-questions-bootstrap.py",
}
BOOTSTRAP_OUTPUTS = [
    "js/data/questions-bootstrap.js",
    "js/data/questions-lite.js",
    "js/data/questions-explanations.js",
]

APP_BUNDLE_PREFIXES = ("js/modules/", "js/utils/")
APP_BUNDLE_FILES = {
    "js/main.js",
    "js/data/ab-spaced-papers.js",
    "scripts/build-app-bundle.py",
}
APP_BUNDLE_OUTPUTS = ["js/app.bundle.js"]

CSS_BUILD_PREFIXES = ("css/", "js/modules/", "js/utils/")
CSS_BUILD_FILES = {
    "index.html",
    "tailwind.config.js",
    "js/main.js",
    "scripts/build-css.sh",
}
CSS_BUILD_EXCLUDE = {"css/tailwind.css"}
CSS_BUILD_OUTPUTS = ["css/tailwind.css"]

MATH_CHECK_FILES = {
    "index.html",
    "js/data/questions.js",
    "js/data/question-knowledge.js",
    "js/data/knowledge-nodes.js",
    "js/data/knowledge-relations.js",
    "js/data/procedural-knowledge.js",
    "js/data/question-procedures.js",
    "js/data/procedural-dynamic-demos.js",
    "js/data/curriculum-catalog.js",
    "js/data/question-catalog-map.js",
    "js/modules/docx-export.js",
    "js/utils/math.js",
    "scripts/check-math-quality.py",
}
MATH_CHECK_OUTPUTS = ["scripts/math-quality-report.md"]

ENGLISH_CHECK_FILES = {
    "js/data/english-questions.js",
    "js/data/english-vocab-words.js",
    "js/data/images-base64-en.js",
    "js/data/questions.js",
    "scripts/check-english-quality.py",
}

PHYSICS_CHECK_PREFIXES = ("js/data/physics-",)
PHYSICS_CHECK_FILES = {
    "index.html",
    "js/data/images-base64-phy.js",
    "js/data/questions.js",
    "js/data/english-questions.js",
    "scripts/check-physics-quality.py",
}

CSS_TOKEN_CHECK_FILES = {
    "css/style.css",
    "css/design-tokens.css",
    "css/english-vocab.css",
    "js/modules/knowledge-graph/graph-tree.js",
    "scripts/check-css-tokens.py",
}


def run_step(label, cmd):
    print(f"\n==> {label}")
    result = subprocess.run(cmd, cwd=ROOT)
    if result.returncode != 0:
        print(f"[FAIL] {label} exited with code {result.returncode}", file=sys.stderr)
        sys.exit(result.returncode)


def get_staged_files():
    result = subprocess.run(
        ["git", "diff", "--cached", "--name-only"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=True,
    )
    return [line.strip() for line in result.stdout.splitlines() if line.strip()]


def git_add(paths):
    existing = [p for p in paths if os.path.exists(os.path.join(ROOT, p))]
    if existing:
        subprocess.run(["git", "add", "--"] + existing, cwd=ROOT, check=True)


def matches(path, exact_set, prefixes=(), exclude=None):
    if exclude and path in exclude:
        return False
    if path in exact_set:
        return True
    return any(path.startswith(pref) for pref in prefixes)


def run_full():
    py = sys.executable
    run_step("Build math bootstrap, lite bank & explanations", [py, "scripts/build-questions-bootstrap.py"])
    run_step("Build app.bundle.js", [py, "scripts/build-app-bundle.py"])
    run_step("Build Tailwind CSS", ["./scripts/build-css.sh"])
    run_step("Check shared CSS theme tokens", [py, "scripts/check-css-tokens.py"])
    run_step("Run math quality & schema audit", [py, "scripts/check-math-quality.py"])
    run_step("Run English bank quality & schema audit", [py, "scripts/check-english-quality.py"])
    run_step("Run physics bank quality & schema audit", [py, "scripts/check-physics-quality.py"])
    print("\n[OK] All builds and quality checks passed.")


def run_pre_commit():
    staged = get_staged_files()
    if not staged:
        return

    py = sys.executable
    need_bootstrap = any(f in BOOTSTRAP_INPUTS for f in staged)
    need_bundle = any(matches(f, APP_BUNDLE_FILES, APP_BUNDLE_PREFIXES) for f in staged)
    need_css = any(matches(f, CSS_BUILD_FILES, CSS_BUILD_PREFIXES, CSS_BUILD_EXCLUDE) for f in staged)
    need_css_tokens = any(f in CSS_TOKEN_CHECK_FILES for f in staged)
    need_math_check = any(
        f in MATH_CHECK_FILES or (f.startswith("js/data/images-base64-part") and f.endswith(".js"))
        for f in staged
    )
    need_english_check = any(
        f in ENGLISH_CHECK_FILES or f.startswith("assets/images/")
        for f in staged
    )
    need_physics_check = any(
        matches(f, PHYSICS_CHECK_FILES, PHYSICS_CHECK_PREFIXES) or f.startswith("assets/images/")
        for f in staged
    )

    if need_bootstrap:
        run_step("pre-commit: Build math bootstrap, lite bank & explanations", [py, "scripts/build-questions-bootstrap.py"])
        git_add(BOOTSTRAP_OUTPUTS)

    if need_bundle:
        run_step("pre-commit: Build app.bundle.js", [py, "scripts/build-app-bundle.py"])
        git_add(APP_BUNDLE_OUTPUTS)

    if need_css:
        run_step("pre-commit: Build Tailwind CSS", ["./scripts/build-css.sh"])
        git_add(CSS_BUILD_OUTPUTS)

    if need_css_tokens:
        run_step("pre-commit: Check shared CSS theme tokens", [py, "scripts/check-css-tokens.py"])

    if need_math_check:
        run_step("pre-commit: Run math quality & schema audit", [py, "scripts/check-math-quality.py"])
        git_add(MATH_CHECK_OUTPUTS)

    if need_english_check:
        run_step("pre-commit: Run English bank quality & schema audit", [py, "scripts/check-english-quality.py"])

    if need_physics_check:
        run_step("pre-commit: Run physics bank quality & schema audit", [py, "scripts/check-physics-quality.py"])


def main():
    parser = argparse.ArgumentParser(description="Rebuild generated artifacts and run quality checks.")
    parser.add_argument(
        "--pre-commit",
        action="store_true",
        help="Run only rebuilds/checks needed for currently staged files and stage generated outputs.",
    )
    args = parser.parse_args()
    if args.pre_commit:
        run_pre_commit()
    else:
        run_full()


if __name__ == "__main__":
    main()
