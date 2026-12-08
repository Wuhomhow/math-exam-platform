#!/usr/bin/env python3
"""
题典网 · 初中物理 Word (.docx) 试卷批量解析与导入脚手架 (import-physics-docx.py)

功能：
- 零第三方依赖（仅用 Python 标准库 zipfile + xml.etree.ElementTree）
- 提取 Word 段落文本、OMML (<m:oMath>) 原生公式转 LaTeX、以及嵌入配图 (a:blip -> assets/images/physics/)
- 自动识别广东中考物理六大题型：choice / blank / draw / experiment / calc / comprehensive
- 规范化物理高频符号（Ω / ℃ / ρ / η / kW·h）
- 与现有 js/data/physics-questions.js 联合查重，支持 --dry-run 预览与 --output-json 导出
"""

from __future__ import annotations

import argparse
import base64
import json
import re
import sys
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PHYSICS_BANK_FILE = ROOT / "js/data/physics-questions.js"
PHYSICS_IMG_DIR = ROOT / "assets/images/physics"

NS = {
    "w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
    "m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
}

TYPE_META = {
    "choice": "单选题",
    "blank": "填空题",
    "draw": "作图题",
    "experiment": "实验探究题",
    "calc": "计算题",
    "comprehensive": "综合能力题",
}

SECTION_PATTERNS = [
    ("choice", re.compile(r"^[一二三四五六七]、\s*(?:单项)?选择")),
    ("blank", re.compile(r"^[一二三四五六七]、\s*填空")),
    ("draw", re.compile(r"^[一二三四五六七]、\s*作图")),
    ("experiment", re.compile(r"^[一二三四五六七]、\s*实验")),
    ("calc", re.compile(r"^[一二三四五六七]、\s*计算")),
    ("comprehensive", re.compile(r"^[一二三四五六七]、\s*综合")),
]


def omml_to_latex(elem: ET.Element) -> str:
    tag = elem.tag.split("}")[-1]
    if tag == "t":
        return elem.text or ""
    if tag == "f":
        num = elem.find("m:num", NS)
        den = elem.find("m:den", NS)
        return f"\\frac{{{omml_children(num)}}}{{{omml_children(den)}}}"
    if tag == "sSup":
        e = elem.find("m:e", NS)
        sup = elem.find("m:sup", NS)
        return f"{omml_children(e)}^{{{omml_children(sup)}}}"
    if tag == "sSub":
        e = elem.find("m:e", NS)
        sub = elem.find("m:sub", NS)
        return f"{omml_children(e)}_{{{omml_children(sub)}}}"
    if tag == "rad":
        e = elem.find("m:e", NS)
        return f"\\sqrt{{{omml_children(e)}}}"
    return omml_children(elem)


def omml_children(elem: ET.Element | None) -> str:
    if elem is None:
        return ""
    return "".join(omml_to_latex(child) for child in elem)


def normalize_physics_symbols(text: str) -> str:
    s = text.strip()
    s = s.replace("℃", r"$^\circ\text{C}$")
    s = re.sub(r"(\d+(?:\.\d+)?)\s*Ω", r"$\1\\,\\Omega$", s)
    s = re.sub(r"\bkW\s*[·•]\s*h\b", r"$\\text{kW}\\cdot\\text{h}$", s)
    # 合并相邻的 $$
    s = s.replace("$$", "")
    return s


def load_existing_stems() -> set[str]:
    if not PHYSICS_BANK_FILE.exists():
        return set()
    content = PHYSICS_BANK_FILE.read_text(encoding="utf-8", errors="ignore")
    stems = re.findall(r"""stem\s*:\s*['"]([^'"]+)['"]""", content)
    return {re.sub(r"\s+", "", st)[:40] for st in stems}


def parse_docx(docx_path: Path, prefix: str, save_images: bool) -> list[dict]:
    items: list[dict] = []
    with zipfile.ZipFile(docx_path, "r") as zf:
        rels_map: dict[str, str] = {}
        rels_path = "word/_rels/document.xml.rels"
        if rels_path in zf.namelist():
            rels_root = ET.fromstring(zf.read(rels_path))
            for rel in rels_root:
                rid = rel.attrib.get("Id", "")
                target = rel.attrib.get("Target", "")
                if rid and target:
                    rels_map[rid] = f"word/{target.lstrip('/')}" if not target.startswith("word/") else target

        doc_root = ET.fromstring(zf.read("word/document.xml"))
        body = doc_root.find("w:body", NS)
        if body is None:
            return items

        current_type = "choice"
        current_q: dict | None = None
        q_counter = 0

        for p in body.findall("w:p", NS):
            parts: list[str] = []
            images: list[str] = []
            for child in p:
                ctag = child.tag.split("}")[-1]
                if ctag == "r":
                    for t in child.findall(".//w:t", NS):
                        if t.text:
                            parts.append(t.text)
                    for blip in child.findall(".//a:blip", NS):
                        rid = blip.attrib.get(f"{{{NS['r']}}}embed", "")
                        media_path = rels_map.get(rid, "")
                        if media_path and media_path in zf.namelist():
                            ext = Path(media_path).suffix.lower() or ".png"
                            img_name = f"{prefix}_img_{len(items) + 1}_{len(images) + 1}{ext}"
                            rel_img = f"assets/images/physics/{img_name}"
                            if save_images:
                                PHYSICS_IMG_DIR.mkdir(parents=True, exist_ok=True)
                                (PHYSICS_IMG_DIR / img_name).write_bytes(zf.read(media_path))
                            images.append(rel_img)
                elif ctag in ("oMath", "oMathPara"):
                    tex = omml_to_latex(child).strip()
                    if tex:
                        parts.append(f"${tex}$")

            line = "".join(parts).strip()
            if not line and not images:
                continue

            # 识别大题节标题
            matched_section = False
            for tkey, pat in SECTION_PATTERNS:
                if pat.match(line):
                    current_type = tkey
                    matched_section = True
                    break
            if matched_section:
                continue

            # 识别题号开头 (如 "1." / "1．" / "1、")
            q_match = re.match(r"^(\d+)[.．、]\s*(.+)$", line)
            if q_match:
                if current_q:
                    items.append(current_q)
                q_counter += 1
                stem_text = normalize_physics_symbols(q_match.group(2))
                current_q = {
                    "id": f"{prefix}_{current_type}_{q_counter:02d}",
                    "type": current_type,
                    "typeName": TYPE_META[current_type],
                    "stem": stem_text,
                    "options": [],
                    "image": images[0] if images else "",
                    "answer": "",
                    "analysis": "",
                    "detail": "",
                }
                continue

            if current_q is None:
                continue

            # 选项行 / 答案解析行 / 续行
            if re.match(r"^[A-D][.．、\s]", line):
                opts = re.split(r"(?=[A-D][.．、])", line)
                for o in opts:
                    o = normalize_physics_symbols(o)
                    if o:
                        current_q["options"].append(o)
            elif line.startswith("【答案】"):
                current_q["answer"] = normalize_physics_symbols(line[4:])
            elif line.startswith("【分析】"):
                current_q["analysis"] = normalize_physics_symbols(line[4:])
            elif line.startswith("【详解】") or line.startswith("【解析】"):
                current_q["detail"] = normalize_physics_symbols(line[4:])
            else:
                if line:
                    current_q["stem"] += "<br>" + normalize_physics_symbols(line)
                if images and not current_q["image"]:
                    current_q["image"] = images[0]

        if current_q:
            items.append(current_q)
    return items


def main() -> int:
    parser = argparse.ArgumentParser(description="初中物理 Word (.docx) 试卷解析与导入脚手架")
    parser.add_argument("docx", type=Path, help="待导入的 .docx 文件路径")
    parser.add_argument("--prefix", default="phy_import", help="生成题目 ID 前缀（必须以 phy_ 开头）")
    parser.add_argument("--chapter", default="九年级全一册 第十七章 欧姆定律", help="默认归属章节")
    parser.add_argument("--difficulty", default="中等", help="默认难度：容易/较易/中等/较难")
    parser.add_argument("--dry-run", action="store_true", help="仅预览解析与查重结果，不写入图片或文件")
    parser.add_argument("--output-json", type=Path, help="将解析结果输出为 JSON 文件")
    args = parser.parse_args()

    if not args.prefix.startswith("phy_"):
        print("ERROR: --prefix 必须以 phy_ 开头以防跨科 ID 冲突", file=sys.stderr)
        return 2
    if not args.docx.exists():
        print(f"ERROR: 找不到文件 {args.docx}", file=sys.stderr)
        return 2

    existing_stems = load_existing_stems()
    parsed = parse_docx(args.docx, args.prefix, save_images=not args.dry_run)
    unique_items = []
    dup_count = 0
    for q in parsed:
        q["chapter"] = args.chapter
        q["difficulty"] = args.difficulty
        key = re.sub(r"\s+", "", q["stem"])[:40]
        if key in existing_stems:
            dup_count += 1
            continue
        unique_items.append(q)

    print(f"解析完成：{len(parsed)} 题（去重跳过 {dup_count} 题，新增候选 {len(unique_items)} 题）")
    for idx, q in enumerate(unique_items[:10], 1):
        print(f"  {idx}. [{q['typeName']}] {q['id']} | {q['stem'][:50]}")

    if args.output_json and not args.dry_run:
        args.output_json.write_text(json.dumps(unique_items, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"已写入 JSON: {args.output_json}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
