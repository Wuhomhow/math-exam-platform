#!/usr/bin/env python3
"""
题典网 · 初中物理题库全链路自动化质检门禁 (check-physics-quality.py)

检查项：
1. 首屏零损耗：index.html 不得静态 <script> 引入任何 physics-*.js 或 images-base64-phy.js
2. 数据完整性与语法：10 个物理懒加载数据文件全部可解析
3. ID 唯一性与跨三科零冲突：物理题目 ID 均以 phy_ 开头，且与数学/英语题库零重名
4. 枚举合规：广东中考 6 大题型、4 档难度、3 档教学定位均在白名单内
5. 多表 100% 闭合与防倒挂：
   - 题目 ↔ 知识节点、题目 ↔ 22 章课标目录、关系边 ↔ 知识节点、题目 ↔ 程序性知识 100% 闭合
   - 每个已发布 PPxx 必须配备对应动态演示
   - 任意小节/主考点不得出现「精选 0、扩充 >0」的教学定位倒挂
6. LaTeX 公式与定界符审计：禁止出现未闭合 $ 或落在 $...$ 之外的裸 LaTeX 命令
7. 配图文件与 images-base64-phy.js 100% 一致
8. 平台精选物理示范卷引用的题目 ID 100% 有效
"""

from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

VALID_TYPES = {"choice", "blank", "draw", "experiment", "calc", "comprehensive"}
VALID_DIFFS = {"容易", "较易", "中等", "较难"}
VALID_PEDAGOGY = {"procedural_featured", "procedural_bank", "comprehensive"}

PHYSICS_FILES = [
    "js/data/physics-questions.js",
    "js/data/physics-knowledge-nodes.js",
    "js/data/physics-knowledge-relations.js",
    "js/data/physics-question-knowledge.js",
    "js/data/physics-curriculum-catalog.js",
    "js/data/physics-question-catalog-map.js",
    "js/data/physics-procedural-knowledge.js",
    "js/data/physics-question-procedures.js",
    "js/data/physics-procedural-dynamic-demos.js",
    "js/data/images-base64-phy.js",
]

RAW_LATEX_RE = re.compile(
    r"\\(?:text|frac|dfrac|tfrac|sqrt|times|div|cdot|rho|eta|Omega|mu|Delta|circ|mathrm|mathbf|leq|geq|neq|approx)\b"
)


def find_js_runner() -> tuple[str, list[str]]:
    node = shutil.which("node")
    if node:
        return ("node", [node, "-e"])
    jsc = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"
    if os.path.exists(jsc):
        return ("jsc", [jsc, "-e"])
    raise RuntimeError("未找到 node 或 macOS jsc 运行时，无法执行物理数据解析")


def load_physics_bundle() -> dict:
    runner_kind, cmd_prefix = find_js_runner()
    if runner_kind == "node":
        js_code = """
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {}, console };
ctx.window = ctx;
const files = %s;
for (const f of files) {
  vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}
const out = {
  questions: ctx.PHYSICS_QUESTION_BANK || [],
  nodes: ctx.PHYSICS_KNOWLEDGE_NODES || [],
  relations: ctx.PHYSICS_KNOWLEDGE_RELATIONS || [],
  qKnowledge: ctx.PHYSICS_QUESTION_KNOWLEDGE || [],
  catalog: ctx.PHYSICS_CURRICULUM_CATALOG || [],
  catalogMap: ctx.PHYSICS_QUESTION_CATALOG_MAP || {},
  procedures: ctx.PHYSICS_PROCEDURAL_KNOWLEDGE || [],
  qProcedures: ctx.PHYSICS_QUESTION_PROCEDURES || [],
  demos: ctx.PHYSICS_PROCEDURAL_DYNAMIC_DEMOS || {},
  imageMapKeys: Object.keys(ctx.IMAGE_BASE64_MAP || {})
};
process.stdout.write(JSON.stringify(out));
""" % json.dumps([str(ROOT / f) for f in PHYSICS_FILES])
    else:
        loads = "\n".join(f"load({json.dumps(str(ROOT / f))});" for f in PHYSICS_FILES)
        js_code = f"""
var window = this;
{loads}
var out = {{
  questions: window.PHYSICS_QUESTION_BANK || [],
  nodes: window.PHYSICS_KNOWLEDGE_NODES || [],
  relations: window.PHYSICS_KNOWLEDGE_RELATIONS || [],
  qKnowledge: window.PHYSICS_QUESTION_KNOWLEDGE || [],
  catalog: window.PHYSICS_CURRICULUM_CATALOG || [],
  catalogMap: window.PHYSICS_QUESTION_CATALOG_MAP || {{}},
  procedures: window.PHYSICS_PROCEDURAL_KNOWLEDGE || [],
  qProcedures: window.PHYSICS_QUESTION_PROCEDURES || [],
  demos: window.PHYSICS_PROCEDURAL_DYNAMIC_DEMOS || {{}},
  imageMapKeys: Object.keys(window.IMAGE_BASE64_MAP || {{}})
}};
print(JSON.stringify(out));
"""
    proc = subprocess.run(
        cmd_prefix + [js_code],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"JS 加载物理数据失败:\n{proc.stderr or proc.stdout}")
    return json.loads(proc.stdout)


def extract_other_subject_ids() -> tuple[set[str], set[str]]:
    math_ids: set[str] = set()
    en_ids: set[str] = set()
    math_file = ROOT / "js/data/questions.js"
    if math_file.exists():
        text = math_file.read_text(encoding="utf-8", errors="ignore")
        math_ids.update(re.findall(r"""(?:id|"id")\s*:\s*["']([^"']+)["']""", text))
    en_file = ROOT / "js/data/english-questions.js"
    if en_file.exists():
        text = en_file.read_text(encoding="utf-8", errors="ignore")
        en_ids.update(re.findall(r"""(?:id|"id")\s*:\s*["']([^"']+)["']""", text))
    return math_ids, en_ids


def audit_latex_string(label: str, text: str, errors: list[str]) -> None:
    if not isinstance(text, str) or not text:
        return
    # 排除转义 \$
    cleaned = text.replace(r"\$", "")
    if cleaned.count("$") % 2 != 0:
        errors.append(f"[LaTeX未闭合] {label}: {text[:80]}")
        return
    parts = cleaned.split("$")
    for idx in range(0, len(parts), 2):
        outside = parts[idx]
        m = RAW_LATEX_RE.search(outside)
        if m:
            errors.append(f"[裸LaTeX命令] {label} 中 '$...$' 外出现 {m.group(0)!r}: {outside[:80]}")


def main() -> int:
    errors: list[str] = []

    # 1. 首屏零静态引入检查
    index_html = (ROOT / "index.html").read_text(encoding="utf-8")
    if re.search(r"<script[^>]+(?:physics-|images-base64-phy\.js)", index_html):
        errors.append("[首屏损耗] index.html 中存在静态引入的物理数据脚本")

    # 2. 文件存在性与解析
    for rel in PHYSICS_FILES:
        if not (ROOT / rel).exists():
            errors.append(f"[缺文件] {rel}")
    if errors:
        for e in errors:
            print("ERROR:", e)
        return 1

    bundle = load_physics_bundle()
    questions = bundle["questions"]
    nodes = bundle["nodes"]
    relations = bundle["relations"]
    q_knowledge = bundle["qKnowledge"]
    catalog = bundle["catalog"]
    catalog_map = bundle["catalogMap"]
    procedures = bundle["procedures"]
    q_procedures = bundle["qProcedures"]
    demos = bundle["demos"]
    image_map_keys = set(bundle["imageMapKeys"])

    # 3. 跨三科 ID 冲突与题目字段校验
    math_ids, en_ids = extract_other_subject_ids()
    q_ids: set[str] = set()
    for q in questions:
        qid = q.get("id", "")
        if not qid.startswith("phy_"):
            errors.append(f"[ID前缀] 物理题目 ID 未以 phy_ 开头: {qid}")
        if qid in q_ids:
            errors.append(f"[重复ID] 物理题库内重复 ID: {qid}")
        q_ids.add(qid)
        if qid in math_ids:
            errors.append(f"[跨科冲突] 物理 ID 与数学题库冲突: {qid}")
        if qid in en_ids:
            errors.append(f"[跨科冲突] 物理 ID 与英语题库冲突: {qid}")

        if q.get("type") not in VALID_TYPES:
            errors.append(f"[题型枚举] {qid} type={q.get('type')!r} 非法")
        if q.get("difficulty") not in VALID_DIFFS:
            errors.append(f"[难度枚举] {qid} difficulty={q.get('difficulty')!r} 非法")
        for field in ("stem", "answer", "chapter"):
            if not str(q.get(field) or "").strip():
                errors.append(f"[空字段] {qid}.{field} 为空")
        for field in ("stem", "answer", "analysis", "detail"):
            audit_latex_string(f"{qid}.{field}", q.get(field, ""), errors)
        for oidx, opt in enumerate(q.get("options") or []):
            audit_latex_string(f"{qid}.options[{oidx}]", opt, errors)

        img_refs: list[str] = []
        top_img = q.get("image")
        if top_img:
            img_refs.append(top_img)
        for field in ("stem", "answer", "analysis", "detail"):
            img_refs.extend(re.findall(r"""<img[^>]+src=["']([^"']+)["']""", str(q.get(field) or ""), flags=re.IGNORECASE))
        for opt in q.get("options") or []:
            img_refs.extend(re.findall(r"""<img[^>]+src=["']([^"']+)["']""", str(opt or ""), flags=re.IGNORECASE))
        for img in dict.fromkeys(img_refs):
            if img.startswith("data:") or img.startswith("http://") or img.startswith("https://"):
                continue
            clean_img = img.lstrip("./")
            img_path = ROOT / clean_img
            if not img_path.exists():
                errors.append(f"[缺配图文件] {qid} -> {clean_img}")
            if clean_img not in image_map_keys:
                errors.append(f"[缺Base64映射] {qid} -> {clean_img} 不在 images-base64-phy.js 中")

    # 4. 知识节点与关系闭合
    node_ids = {n.get("id") for n in nodes if n.get("id")}
    for n in nodes:
        pid = n.get("parentId")
        if pid and pid not in node_ids:
            errors.append(f"[节点断链] {n.get('id')} 的 parentId={pid} 不存在")
    for rel in relations:
        if rel.get("source") not in node_ids or rel.get("target") not in node_ids:
            errors.append(f"[关系断链] {rel}")

    qk_covered: set[str] = set()
    for row in q_knowledge:
        qid = row.get("questionId")
        k_ids = row.get("knowledgeIds") or []
        if qid not in q_ids:
            errors.append(f"[题点映射断链] questionId={qid} 不存在")
        if not k_ids:
            errors.append(f"[题点映射为空] questionId={qid} 缺少 knowledgeIds")
        for nid in k_ids:
            if nid not in node_ids:
                errors.append(f"[题点映射断链] {qid} -> nodeId={nid} 不存在")
        qk_covered.add(qid)
    missing_qk = q_ids - qk_covered
    if missing_qk:
        errors.append(f"[题点覆盖缺失] 未映射到知识图谱的物理题: {sorted(missing_qk)}")

    # 5. 22 章课标目录与防倒挂（合并程序性关联与非程序性目录映射）
    if len(catalog) != 22:
        errors.append(f"[章节数异常] 物理课标目录应为 22 章，实际为 {len(catalog)} 章")
    section_ids: set[str] = set()
    proc_to_section: dict[str, str] = {}
    for ch in catalog:
        for sec in ch.get("sections") or []:
            sid = sec.get("id")
            section_ids.add(sid)
            for pid in sec.get("procedureIds") or []:
                proc_to_section[pid] = sid

    sec_ped_counts: dict[str, dict[str, int]] = {}
    proc_q_section: dict[str, tuple[str, str]] = {}
    for qp in q_procedures:
        qid = qp.get("questionId")
        pid = qp.get("procedureId")
        sid = proc_to_section.get(pid)
        if sid:
            tag = "procedural_bank" if qp.get("visibility") == "bank_only" else "procedural_featured"
            if qid not in proc_q_section or tag == "procedural_featured":
                proc_q_section[qid] = (sid, tag)

    for qid in q_ids:
        entry = catalog_map.get(qid)
        if entry:
            sid = entry.get("sectionId")
            ptag = entry.get("pedagogyTag")
        elif qid in proc_q_section:
            sid, ptag = proc_q_section[qid]
        else:
            errors.append(f"[目录映射缺失] {qid} 既不在 PHYSICS_QUESTION_CATALOG_MAP 也不在已挂载小节的程序性映射中")
            continue
        if sid not in section_ids:
            errors.append(f"[小节断链] {qid} -> sectionId={sid} 不存在")
        if ptag not in VALID_PEDAGOGY:
            errors.append(f"[定位枚举非法] {qid} -> pedagogyTag={ptag!r}")
        sec_ped_counts.setdefault(sid, {"procedural_featured": 0, "procedural_bank": 0, "comprehensive": 0})
        if ptag in sec_ped_counts[sid]:
            sec_ped_counts[sid][ptag] += 1

    for sid, cnts in sec_ped_counts.items():
        if cnts["procedural_featured"] == 0 and cnts["procedural_bank"] > 0:
            errors.append(f"[防倒挂违例] 小节 {sid} 出现精选 0、扩充 {cnts['procedural_bank']}")

    # 6. 程序性知识与动态演示闭合 + LaTeX 审计
    proc_ids = {p.get("id") for p in procedures if p.get("id")}
    for p in procedures:
        pid = p.get("id")
        if p.get("status") in ("published", "reviewed") and pid not in demos:
            errors.append(f"[缺动态演示] 已发布程序性知识 {pid} 缺少动态演示")
        audit_latex_string(f"{pid}.name", p.get("name", ""), errors)
        audit_latex_string(f"{pid}.description", p.get("description", ""), errors)
        for st in p.get("steps") or []:
            audit_latex_string(f"{pid}.step{st.get('step')}.formula", st.get("formula", ""), errors)
            audit_latex_string(f"{pid}.step{st.get('step')}.description", st.get("description", ""), errors)

    for qp in q_procedures:
        if qp.get("questionId") not in q_ids:
            errors.append(f"[题-程序断链] questionId={qp.get('questionId')} 不存在")
        if qp.get("procedureId") not in proc_ids:
            errors.append(f"[题-程序断链] procedureId={qp.get('procedureId')} 不存在")

    for pid, demo in demos.items():
        audit_latex_string(f"demo.{pid}.exampleTitle", demo.get("exampleTitle", ""), errors)
        audit_latex_string(f"demo.{pid}.exampleFormula", demo.get("exampleFormula", ""), errors)
        for r in demo.get("boardRows") or []:
            for tk in r.get("tokens") or []:
                audit_latex_string(f"demo.{pid}.{tk.get('id')}", tk.get("math", ""), errors)
        for sub in demo.get("subtitles") or []:
            audit_latex_string(f"demo.{pid}.subtitle", sub.get("text", ""), errors)
        for st in demo.get("steps") or []:
            audit_latex_string(f"demo.{pid}.step{st.get('step')}", st.get("explanation", ""), errors)
        pracs = demo.get("practices") or {}
        for pk, pv in pracs.items():
            if not isinstance(pv, dict):
                continue
            for f in ("givenFormula", "extractedFormula", "questionText", "wrongFeedback", "correctDetail"):
                audit_latex_string(f"demo.{pid}.{pk}.{f}", pv.get(f, ""), errors)
            cf = pv.get("correctFeedback")
            if isinstance(cf, dict):
                for ln in cf.get("calcLines") or []:
                    audit_latex_string(f"demo.{pid}.{pk}.calcLine", ln, errors)
                audit_latex_string(f"demo.{pid}.{pk}.summary", cf.get("summary", ""), errors)

    # 7. 校验 state.js 中内置物理精选卷 ID 有效
    state_js = (ROOT / "js/modules/state.js").read_text(encoding="utf-8")
    for ref_id in set(re.findall(r"'(phy_[a-zA-Z0-9_]+)'", state_js)):
        if ref_id not in q_ids:
            errors.append(f"[精选卷断链] state.js 引用了不存在的物理题 ID: {ref_id}")

    if errors:
        print(f"PHYSICS QUALITY CHECK FAILED ({len(errors)} errors):")
        for e in errors:
            print("  -", e)
        return 1

    print(
        f"PASS: Physics quality audit OK | "
        f"{len(questions)} questions, {len(nodes)} nodes, {len(relations)} relations, "
        f"{len(catalog)} chapters, {len(procedures)} procedures ({len(demos)} demos), "
        f"{len(image_map_keys)} base64 diagrams, 0 errors."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
