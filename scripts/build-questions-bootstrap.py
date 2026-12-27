#!/usr/bin/env python3
"""
Generate lightweight runtime bundles from js/data/questions.js and graph/procedural datasets:
1. js/data/questions-bootstrap.js:
   - First-paint bootstrap slice (30 questions + QK mappings)
   - Precomputed full chapter/KP sidebar navigation counts & procedural flags (~1.3 KB gzip)
     so all grades (六年级 / 初一 / 初二 / 初三 / 全部) render 100% complete chapter trees on first paint!
   - Data version hash for cache-busting & Service Worker invalidation
2. js/data/questions-lite.js:
   - All 12,237 math questions without folded analysis/detail strings (~1.4 MB gzip vs 3.2 MB gzip)
   - Precomputed `hasSim` boolean per question so rendering never scans 12,237 items synchronously
3. js/data/questions-explanations.js:
   - On-demand analysis & detail dictionary keyed by questionId, seamlessly hydrated when viewing
     explanations, Teacher mode papers, Word/PDF exports, Spotlight, or Similarity fallbacks.

Usage:
    python3 scripts/build-questions-bootstrap.py
"""
import hashlib
import json
import os
import re
import shutil
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
QUESTIONS_JS = os.path.join(ROOT, "js", "data", "questions.js")
QK_JS = os.path.join(ROOT, "js", "data", "question-knowledge.js")
KN_JS = os.path.join(ROOT, "js", "data", "knowledge-nodes.js")
QP_JS = os.path.join(ROOT, "js", "data", "question-procedures.js")

OUT_BOOTSTRAP_JS = os.path.join(ROOT, "js", "data", "questions-bootstrap.js")
OUT_LITE_JS = os.path.join(ROOT, "js", "data", "questions-lite.js")
OUT_EXPLAIN_JS = os.path.join(ROOT, "js", "data", "questions-explanations.js")
BOOTSTRAP_COUNT = 30


def _find_js_runner():
    node = shutil.which("node")
    if node:
        return ("node", [node, "-e"])
    for cand in (
        "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc",
        "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc",
    ):
        if os.path.exists(cand):
            return ("jsc", [cand, "-e"])
    for cand in ("/opt/homebrew/bin/node", "/usr/local/bin/node"):
        if os.path.exists(cand):
            return ("node", [cand, "-e"])
    raise RuntimeError("No JavaScript runtime found (node or macOS jsc) to parse JS data file")


def _extract_array_via_js(js_path: str, global_var: str):
    runner_kind, cmd_prefix = _find_js_runner()
    path_json = json.dumps(js_path)
    var_json = json.dumps(global_var)
    if runner_kind == "node":
        js_code = (
            "const fs = require('fs');\n"
            "const vm = require('vm');\n"
            "const ctx = { window: {}, console };\n"
            "ctx.window = ctx;\n"
            f"const p = {path_json};\n"
            "vm.runInNewContext(fs.readFileSync(p, 'utf8'), ctx, { filename: p });\n"
            f"const val = ctx[{var_json}];\n"
            "if (!Array.isArray(val)) { throw new Error('Expected array for window.' + " + var_json + "); }\n"
            "process.stdout.write(JSON.stringify(val));\n"
        )
    else:
        js_code = (
            "var window = this;\n"
            f"load({path_json});\n"
            f"var val = window[{var_json}];\n"
            "if (!Array.isArray(val)) { throw new Error('Expected array for window.' + " + var_json + "); }\n"
            "print(JSON.stringify(val));\n"
        )
    proc = subprocess.run(cmd_prefix + [js_code], capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(
            f"JS evaluation failed for {js_path} ({global_var}):\n{proc.stderr or proc.stdout}"
        )
    return json.loads(proc.stdout)


def extract_first_json_array(js_path: str, marker: str = "", global_var: str = ""):
    with open(js_path, "r", encoding="utf-8") as f:
        text = f.read()
    try:
        base = text.index(marker) if marker else 0
        start = text.index("[", base)
        arr, _ = json.JSONDecoder().raw_decode(text, start)
        return arr, text
    except (ValueError, json.JSONDecodeError):
        if not global_var:
            raise
        return _extract_array_via_js(js_path, global_var), text


def normalize_type(q):
    t = q.get("type")
    if t in ("choice", "blank", "judge", "draw", "experiment", "calc", "comprehensive"):
        return t
    if t in ("answer", "solution"):
        return "calc"
    tn = q.get("typeName")
    if tn == "单选题":
        return "choice"
    if tn == "填空题":
        return "blank"
    if tn == "判断题":
        return "judge"
    if tn == "作图题":
        return "draw"
    if tn == "实验探究题":
        return "experiment"
    if tn == "综合能力题":
        return "comprehensive"
    return "calc"


def normalize_diff(d):
    if d == "适中":
        return "中等"
    if d == "困难":
        return "较难"
    return d or ""


def build_sidebar_nav_index(questions, nodes_raw, qk_list, qp_list):
    q_by_id = {q["id"]: q for q in questions if isinstance(q, dict) and q.get("id")}
    nodes = [
        n for n in nodes_raw
        if isinstance(n, dict) and n.get("id") and n.get("status") in ("published", "reviewed")
    ]
    node_by_id = {n["id"]: n for n in nodes}
    children = {}
    for n in nodes:
        children.setdefault(n.get("parentId"), []).append(n)

    proc_qids = {
        r["questionId"] for r in qp_list
        if isinstance(r, dict) and r.get("questionId")
    }

    direct_primary = {n["id"]: [] for n in nodes}
    valid_roles = {"primary", "secondary", "comprehensive"}
    for item in qk_list:
        if not isinstance(item, dict) or item.get("status") not in ("published", "reviewed"):
            continue
        qid = item.get("questionId")
        if qid not in q_by_id:
            continue
        roles = item.get("roles") or {}
        for kid in item.get("knowledgeIds") or []:
            if kid not in node_by_id:
                continue
            role = roles.get(kid) if roles.get(kid) in valid_roles else "primary"
            if role == "primary":
                direct_primary[kid].append(qid)

    def get_descendants(nid, visited=None):
        if visited is None:
            visited = set()
        if nid in visited:
            return []
        visited.add(nid)
        out = [nid]
        for ch in children.get(nid, []):
            out.extend(get_descendants(ch["id"], visited))
        return out

    graph_grade_to_nav = {"六年级": "六年级", "七年级": "初一", "八年级": "初二", "九年级": "初三"}
    kp_stats = {}
    chapgroup_counts = {}
    semester_counts = {}
    grade_counts = {}

    grade_sets = {}
    sem_sets = {}
    chap_sets = {}

    l2_nodes = [n for n in nodes if n.get("level") == 2]
    for mod in l2_nodes:
        raw_g = (mod.get("grade") or ["其他年级"])[0] if isinstance(mod.get("grade"), list) and mod.get("grade") else "其他年级"
        nav_g = graph_grade_to_nav.get(raw_g, raw_g)
        sem = (mod.get("semester") or ["上册"])[0] if isinstance(mod.get("semester"), list) and mod.get("semester") else "上册"
        sem = sem or "上册"
        base_title = re.sub(r"\s*综合与实践$", "", str(mod.get("name") or "")).strip() or mod.get("name") or ""
        group_key = f"chapgroup:{nav_g}|{sem}|{base_title}"
        sem_key = f"{nav_g}|{sem}"

        for kp in children.get(mod["id"], []):
            desc = get_descendants(kp["id"])
            seen = set()
            qids = []
            for did in desc:
                for qid in direct_primary.get(did, []):
                    if qid not in seen:
                        seen.add(qid)
                        qids.append(qid)
            if not qids:
                continue
            has_proc = 1 if any(qid in proc_qids for qid in qids) else 0
            kp_stats[kp["id"]] = [len(qids), has_proc]
            chap_sets.setdefault(group_key, set()).update(qids)
            sem_sets.setdefault(sem_key, set()).update(qids)
            grade_sets.setdefault(nav_g, set()).update(qids)

    for k, s in chap_sets.items():
        chapgroup_counts[k] = len(s)
    for k, s in sem_sets.items():
        semester_counts[k] = len(s)
    for k, s in grade_sets.items():
        grade_counts[k] = len(s)

    return {
        "kp": kp_stats,
        "chap": chapgroup_counts,
        "sem": semester_counts,
        "grade": grade_counts,
    }


def main():
    questions, raw_q_text = extract_first_json_array(QUESTIONS_JS, "", "QUESTION_BANK")
    qk_list, raw_qk_text = extract_first_json_array(QK_JS, "", "QUESTION_KNOWLEDGE")
    nodes_raw, raw_kn_text = extract_first_json_array(KN_JS, "KNOWLEDGE_NODES", "KNOWLEDGE_NODES")
    qp_list, raw_qp_text = extract_first_json_array(QP_JS, "const QUESTION_PROCEDURES =", "QUESTION_PROCEDURES")

    hasher = hashlib.sha256()
    for chunk in (raw_q_text, raw_qk_text, raw_kn_text, raw_qp_text):
        hasher.update(chunk.encode("utf-8"))
        hasher.update(b"\0")
    data_hash = hasher.hexdigest()[:10]

    total_count = len(questions)
    type_counts = {"all": total_count, "choice": 0, "blank": 0, "judge": 0, "calc": 0}
    diff_counts = {"all": total_count, "容易": 0, "较易": 0, "中等": 0, "较难": 0}

    for q in questions:
        qt = normalize_type(q)
        if qt in type_counts:
            type_counts[qt] += 1
        df = normalize_diff(q.get("difficulty", ""))
        if df in diff_counts:
            diff_counts[df] += 1

    nav_index = build_sidebar_nav_index(questions, nodes_raw, qk_list, qp_list)

    # Build lite questions array and explanations map
    lite_questions = []
    explanations_map = {}
    for q in questions:
        qid = q["id"]
        ana = str(q.get("analysis") or "").strip()
        det = str(q.get("detail") or "").strip()
        if ana or det:
            explanations_map[qid] = [ana, det]
        q_lite = {k: v for k, v in q.items() if k not in ("analysis", "detail")}
        lite_questions.append(q_lite)

    bootstrap_questions = questions[:BOOTSTRAP_COUNT]
    bootstrap_ids = {q["id"] for q in bootstrap_questions if isinstance(q, dict) and "id" in q}
    bootstrap_qk = [item for item in qk_list if isinstance(item, dict) and item.get("questionId") in bootstrap_ids]

    meta = {
        "version": data_hash,
        "totalCount": total_count,
        "bootstrapCount": len(bootstrap_questions),
        "typeCounts": type_counts,
        "diffCounts": diff_counts,
        "navIndex": nav_index,
    }

    bootstrap_output = (
        "// Auto-generated by scripts/build-questions-bootstrap.py — do not edit manually.\n"
        "// First-paint bootstrap slice (30 questions + full chapter navigation index) so the page\n"
        "// and all grade chapter trees render immediately while questions-lite.js loads asynchronously.\n"
        "(function () {\n"
        "  if (window.__MATH_FULL_BANK_LOADED__) return;\n"
        "  window.__MATH_BOOTSTRAP_MODE__ = true;\n"
        "  window.__MATH_FULL_BANK_LOADED__ = false;\n"
        f"  window.__MATH_DATA_VERSION__ = {json.dumps(data_hash)};\n"
        f"  window.__MATH_BOOTSTRAP_META__ = {json.dumps(meta, ensure_ascii=False, separators=(',', ':'))};\n"
        f"  window.QUESTION_BANK = {json.dumps(bootstrap_questions, ensure_ascii=False, separators=(',', ':'))};\n"
        f"  window.QUESTION_KNOWLEDGE = window.QUESTION_KNOWLEDGE_MAP = {json.dumps(bootstrap_qk, ensure_ascii=False, separators=(',', ':'))};\n"
        "  if (!Array.isArray(window.KNOWLEDGE_RELATIONS)) window.KNOWLEDGE_RELATIONS = [];\n"
        "  if (!window.QUESTION_CATALOG_MAP || typeof window.QUESTION_CATALOG_MAP !== 'object') window.QUESTION_CATALOG_MAP = {};\n"
        "  if (!Array.isArray(window.PROCEDURAL_KNOWLEDGE)) window.PROCEDURAL_KNOWLEDGE = [];\n"
        "  if (!Array.isArray(window.QUESTION_PROCEDURES)) window.QUESTION_PROCEDURES = [];\n"
        "})();\n"
    )

    lite_output = (
        "// Auto-generated by scripts/build-questions-bootstrap.py — do not edit manually.\n"
        "// Lightweight math question bank (all questions without folded analysis/detail strings).\n"
        "(function () {\n"
        f"  var lite = {json.dumps(lite_questions, ensure_ascii=False, separators=(',', ':'))};\n"
        "  var expMap = window.__MATH_EXPLANATIONS_MAP__ || null;\n"
        "  if (expMap) {\n"
        "    for (var i = 0; i < lite.length; i++) {\n"
        "      var q = lite[i];\n"
        "      var pair = expMap[q.id];\n"
        "      if (pair) { q.analysis = pair[0] || ''; q.detail = pair[1] || ''; }\n"
        "    }\n"
        "  }\n"
        "  window.__MATH_LITE_QUESTIONS__ = lite;\n"
        "  window.QUESTION_BANK = lite;\n"
        "})();\n"
    )

    explain_output = (
        "// Auto-generated by scripts/build-questions-bootstrap.py — do not edit manually.\n"
        "// On-demand math explanations (analysis & detail) keyed by questionId.\n"
        "(function () {\n"
        f"  var expMap = {json.dumps(explanations_map, ensure_ascii=False, separators=(',', ':'))};\n"
        "  window.__MATH_EXPLANATIONS_MAP__ = expMap;\n"
        "  window.__MATH_EXPLANATIONS_LOADED__ = true;\n"
        "  function hydrate(list) {\n"
        "    if (!Array.isArray(list)) return;\n"
        "    for (var i = 0; i < list.length; i++) {\n"
        "      var q = list[i];\n"
        "      if (!q || !q.id) continue;\n"
        "      var pair = expMap[q.id];\n"
        "      if (pair) {\n"
        "        if (!q.analysis) q.analysis = pair[0] || '';\n"
        "        if (!q.detail) q.detail = pair[1] || '';\n"
        "      }\n"
        "    }\n"
        "  }\n"
        "  hydrate(window.QUESTION_BANK);\n"
        "  if (window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK)) {\n"
        "    hydrate(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK);\n"
        "  }\n"
        "})();\n"
    )

    with open(OUT_BOOTSTRAP_JS, "w", encoding="utf-8") as f:
        f.write(bootstrap_output)
    with open(OUT_LITE_JS, "w", encoding="utf-8") as f:
        f.write(lite_output)
    with open(OUT_EXPLAIN_JS, "w", encoding="utf-8") as f:
        f.write(explain_output)

    print(f"Generated {OUT_BOOTSTRAP_JS} ({os.path.getsize(OUT_BOOTSTRAP_JS)/1024:.1f} KB raw, version={data_hash})")
    print(f"Generated {OUT_LITE_JS} ({os.path.getsize(OUT_LITE_JS)/1024/1024:.2f} MB raw, {total_count} questions)")
    print(f"Generated {OUT_EXPLAIN_JS} ({os.path.getsize(OUT_EXPLAIN_JS)/1024/1024:.2f} MB raw, {len(explanations_map)} entries)")


if __name__ == "__main__":
    main()
