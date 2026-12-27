#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
题典网（math-exam-platform）统一数学公式质量检查工具
====================================================
覆盖范围（五类数据源）：
1. 数学题库主数据 (js/data/questions.js，已合并原专项题库)
2. 程序性知识正文 (js/data/procedural-knowledge.js, js/data/question-procedures.js)
3. 程序性知识动态演示数据 (js/data/procedural-dynamic-demos.js)
4. 数学知识图谱数据 (js/data/knowledge-nodes.js, js/data/knowledge-relations.js, js/data/question-knowledge.js)
5. Word 组卷及导出涉及的题目内容 (js/modules/docx-export.js 全题库导出转换链路)

检查项目（七项核心检测 + 回归测试）：
- 定界符检测：检查缺少或不匹配的 $ 定界符（区分明确错误与疑似项）
- 括号检测：检查公式内 {} 配对及公式外异常花括号
- 环境检测：检查 \\begin{...} 与 \\end{...} 配对及 cases/matrix 行列结构
- 命令检测：识别全站使用的 LaTeX 命令，检测异常或未支持命令
- 网页渲染检测：检查 formatMathHtml 与 KaTeX 语法兼容性（含命令、上下标、参数结构）
- 备用渲染检测：实测 CDN 不可用时 renderFallbackTex 的 HTML 输出（零残留反斜杠/花括号，区分 △ 与 Δ）
- Word 转换检测：实测 latexToOmml 的 OMML 输出（方程组行拆分、矩阵 <m:m> 行列、上划线 <m:bar>、命令覆盖）

运行方式：
  python3 scripts/check-math-quality.py
"""

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from collections import Counter, defaultdict

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
REPORT_PATH = os.path.join(ROOT_DIR, 'scripts', 'math-quality-report.md')


def find_js_engine():
    jsc_path = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
    if os.path.exists(jsc_path):
        return ('jsc', jsc_path)
    node_path = shutil.which('node')
    if node_path:
        return ('node', node_path)
    for cand in ['/opt/homebrew/bin/node', '/usr/local/bin/node']:
        if os.path.exists(cand):
            return ('node', cand)
    raise RuntimeError('未找到 JavaScript 执行引擎（macOS jsc 或 node）')


def build_js_harness():
    with open(os.path.join(ROOT_DIR, 'js/modules/docx-export.js'), 'r', encoding='utf-8') as f:
        docx_code = f.read()
    start_idx = docx_code.index('function decodeHtmlEntities')
    end_idx = docx_code.index('function textWithMathToRuns')
    omml_funcs = docx_code[start_idx:end_idx]

    with open(os.path.join(ROOT_DIR, 'js/utils/math.js'), 'r', encoding='utf-8') as f:
        math_code = f.read()

    # Affected 12 questions (17 cases snippets) + ch28_2_3_a_q8 from audit report
    audit_12_qids = [
        'tri13_25', 'ch16_1_2_10', 'ch26_2_1_14', 'ch5_1_1_11',
        'ch26_2_3_15', 'ch26_3_1_13', 'ch26_3_2_15', 'ch26_test_q10',
        'ch27_2_2_ex_q14', 'ch27_test_q15', 'ch28_2_3_a_q5', 'ch28_2_3_a_q11',
        'ch28_2_3_a_q8'
    ]

    js_code = f"""
var window = (typeof globalThis !== 'undefined') ? globalThis : this;
var document = {{ querySelectorAll: function() {{ return []; }} }};
{omml_funcs}
{math_code}

load("{ROOT_DIR}/js/data/questions.js");
var mainQuestions = window.QUESTION_BANK.slice();
load("{ROOT_DIR}/js/data/procedural-knowledge.js");
load("{ROOT_DIR}/js/data/question-procedures.js");
load("{ROOT_DIR}/js/data/procedural-dynamic-demos.js");
load("{ROOT_DIR}/js/data/knowledge-nodes.js");
load("{ROOT_DIR}/js/data/knowledge-relations.js");
load("{ROOT_DIR}/js/data/question-knowledge.js");
load("{ROOT_DIR}/js/data/curriculum-catalog.js");
load("{ROOT_DIR}/js/data/question-catalog-map.js");

function walkStrings(obj, path, cb) {{
  if (typeof obj === 'string') {{
    cb(path, obj);
  }} else if (Array.isArray(obj)) {{
    for (var i = 0; i < obj.length; i++) walkStrings(obj[i], path + '[' + i + ']', cb);
  }} else if (obj && typeof obj === 'object') {{
    var keys = Object.keys(obj);
    for (var k = 0; k < keys.length; k++) {{
      var key = keys[k];
      walkStrings(obj[key], path ? path + '.' + key : key, cb);
    }}
  }}
}}

function checkBracesBalanced(tex) {{
  var depth = 0;
  for (var i = 0; i < tex.length; i++) {{
    if (tex[i] === '\\\\' && (tex[i + 1] === '{{' || tex[i + 1] === '}}')) {{
      i++;
      continue;
    }}
    if (tex[i] === '{{') depth++;
    else if (tex[i] === '}}') {{
      depth--;
      if (depth < 0) return false;
    }}
  }}
  return depth === 0;
}}

var KNOWN_KATEX_COMMANDS = {{
  frac:1, dfrac:1, tfrac:1, sqrt:1, text:1, mathrm:1, mathbf:1, overline:1,
  underbrace:1, underset:1, overset:1, wideparen:1, frown:1, dot:1,
  begin:1, end:1, left:1, right:1, Big:1, big:1, bigg:1, Bigg:1,
  angle:1, triangle:1, circ:1, perp:1, parallel:1, cong:1, sim:1, backsim:1, odot:1,
  square:1, Box:1, blacksquare:1, star:1, ast:1, checkmark:1, varnothing:1,
  alpha:1, beta:1, gamma:1, theta:1, pi:1, Delta:1, Omega:1, Phi:1,
  lambda:1, mu:1, sigma:1, omega:1,
  times:1, div:1, cdot:1, pm:1, mp:1, oplus:1, otimes:1, sum:1, infty:1,
  le:1, leq:1, ge:1, geq:1, lt:1, gt:1, ne:1, neq:1, approx:1, notin:1, 'in':1,
  because:1, therefore:1, implies:1, Rightarrow:1, iff:1, Leftrightarrow:1,
  rightarrow:1, to:1, leftarrow:1, leftrightarrow:1, uparrow:1, downarrow:1,
  langle:1, rangle:1, dots:1, cdots:1, quad:1, qquad:1, enspace:1,
  min:1, max:1, sin:1, cos:1, tan:1, log:1, ln:1,
  '\\\\':1, '{{':1, '}}':1, '%':1, ',':1, ';':1, ':':1, '!':1, '&':1
}};

function checkKatexSyntax(tex) {{
  var issues = [];
  if (!checkBracesBalanced(tex)) issues.push('unbalanced_braces');
  var begins = [];
  var ends = [];
  var m;
  var reBegin = /\\\\begin\\{{([^}}]+)\\}}/g;
  while ((m = reBegin.exec(tex)) !== null) begins.push(m[1]);
  var reEnd = /\\\\end\\{{([^}}]+)\\}}/g;
  while ((m = reEnd.exec(tex)) !== null) ends.push(m[1]);
  if (begins.join(',') !== ends.join(',')) issues.push('mismatched_env:' + begins.join('/') + ' vs ' + ends.join('/'));

  var reCmd = /\\\\([a-zA-Z]+|[^a-zA-Z\\s0-9])/g;
  while ((m = reCmd.exec(tex)) !== null) {{
    var cmd = m[1];
    if (!KNOWN_KATEX_COMMANDS[cmd]) {{
      issues.push('unknown_cmd:\\\\' + cmd);
    }}
  }}
  if (/<[a-zA-Z\\/][^>]*>|\\\\lt\\s*br\\b|&lt;\\s*br\\b/.test(tex)) {{
    issues.push('html_inside_math');
  }}
  if (/\\/bin\\/sh|(?<![0-9])\\.[0-9]{{4,}}/.test(tex)) {{
    issues.push('corrupted_token');
  }}
  if (/\\^\\{{\\^\\{{|_\\{{_\\{{/.test(tex)) {{
    issues.push('double_nested_script');
  }}
  return issues;
}}

function scanDataset(sourceName, fileLabel, items, isQuestionArray) {{
  var stats = {{
    sourceName: sourceName,
    fileLabel: fileLabel,
    totalRecords: Array.isArray(items) ? items.length : Object.keys(items || {{}}).length,
    totalFormulas: 0,
    commandsMap: {{}},
    errors: {{
      unpairedDollar: [],
      missingDollarDefinite: [],
      braceErrors: [],
      envErrors: [],
      htmlMathMixErrors: [],
      katexErrors: [],
      fallbackErrors: [],
      wordOmmlErrors: [],
      schemaErrors: []
    }},
    warnings: {{
      suspectedMissingDollar: []
    }}
  }};

  function inspectField(loc, text) {{
    if (!text || typeof text !== 'string') return;
    if (text.indexOf('<svg') !== -1) return;

    // 1. Check unpaired $
    var dollarCount = 0;
    for (var d = 0; d < text.length; d++) {{
      if (text[d] === '$' && (d === 0 || text[d - 1] !== '\\\\')) dollarCount++;
    }}
    if (dollarCount % 2 !== 0) {{
      stats.errors.unpairedDollar.push({{ loc: loc, sample: text.slice(0, 120) }});
    }}

    // Strip HTML tags for outside-$ inspection
    var textWithoutHtmlTags = text.replace(/<[^>]+>/g, ' ');
    var outsideInside = textWithoutHtmlTags.split(/\\$([^$]+)\\$/g);
    for (var p = 0; p < outsideInside.length; p += 2) {{
      var outside = outsideInside[p];
      if (!outside) continue;
      // Definite missing $: raw LaTeX command or ^{...} / _{...} or /bin/sh outside $
      if (/\\\\[a-zA-Z]{{2,}}|[a-zA-Z0-9]\\^\\{{[0-9a-zA-Z+-]+\\}}|_\\{{[0-9a-zA-Z+-]+\\}}|\\/bin\\/sh/.test(outside)) {{
        stats.errors.missingDollarDefinite.push({{ loc: loc, sample: outside.trim().slice(0, 100) }});
      }} else if (/([a-zA-Z0-9])\\^([0-9a-zA-Z(])/.test(outside)) {{
        stats.warnings.suspectedMissingDollar.push({{ loc: loc, sample: outside.trim().slice(0, 100) }});
      }}
    }}

    // 2. Inspect each $...$ formula
    var parts = text.split(/\\$([^$]+)\\$/g);
    for (var i = 1; i < parts.length; i += 2) {{
      var tex = parts[i];
      stats.totalFormulas++;

      // Count commands
      var cmdRe = /\\\\([a-zA-Z]+|[^a-zA-Z\\s0-9])/g;
      var cm;
      while ((cm = cmdRe.exec(tex)) !== null) {{
        var cName = '\\\\' + cm[1];
        stats.commandsMap[cName] = (stats.commandsMap[cName] || 0) + 1;
      }}

      // Brace check
      if (!checkBracesBalanced(tex)) {{
        stats.errors.braceErrors.push({{ loc: loc, tex: tex }});
      }}

      // Env check
      var begins = [];
      var ends = [];
      var bm;
      var rB = /\\\\begin\\{{([^}}]+)\\}}/g;
      while ((bm = rB.exec(tex)) !== null) begins.push(bm[1]);
      var rE = /\\\\end\\{{([^}}]+)\\}}/g;
      while ((bm = rE.exec(tex)) !== null) ends.push(bm[1]);
      if (begins.join(',') !== ends.join(',')) {{
        stats.errors.envErrors.push({{ loc: loc, tex: tex, begins: begins, ends: ends }});
      }}
      if (begins.indexOf('cases') !== -1 && tex.indexOf('\\\\\\\\') === -1 && tex.indexOf('\\n') === -1) {{
        stats.errors.envErrors.push({{ loc: loc, tex: tex, reason: 'cases_single_line_missing_row_break' }});
      }}

      // HTML / Math mix check
      if (/<[a-zA-Z\\/][^>]*>|\\\\lt\\s*br\\b|&lt;\\s*br\\b|&nbsp;/.test(tex)) {{
        stats.errors.htmlMathMixErrors.push({{ loc: loc, tex: tex }});
      }}

      // KaTeX syntax check
      var kIssues = checkKatexSyntax(tex);
      if (kIssues.length > 0) {{
        stats.errors.katexErrors.push({{ loc: loc, tex: tex, issues: kIssues }});
      }}

      // Fallback renderer check (simulate CDN unavailable: window.katex = undefined)
      var fbOut = formatMathHtml('$' + tex + '$');
      var fbPlain = fbOut.replace(/<[^>]+>/g, ' ');
      var fbNoEscBraces = tex.replace(/\\\\[{{}}]/g, '');
      var fbHasUnparsedCmd = /\\\\[a-zA-Z]+/.test(fbPlain);
      var fbHasLeftoverBraces = fbNoEscBraces.indexOf('{{') !== -1 && /[{{}}]/.test(fbPlain.replace(/[{{}}]/g, function(ch) {{
        return (tex.indexOf('\\\\' + ch) !== -1 || tex.indexOf('\\\\begin{{cases}}') !== -1 || tex.indexOf('\\\\begin{{Bmatrix}}') !== -1) ? '' : ch;
      }}));
      if (fbHasUnparsedCmd || fbHasLeftoverBraces) {{
        stats.errors.fallbackErrors.push({{ loc: loc, tex: tex, fbPlain: fbPlain.trim() }});
      }}

      // Word OMML check
      var ommlOut = latexToOmml(tex);
      var mtMatches = ommlOut.match(/<m:t[^>]*>([\\s\\S]*?)<\\/m:t>/g) || [];
      var mtPlain = mtMatches.map(function(x) {{ return x.replace(/<[^>]+>/g, ''); }}).join(' ');
      if (mtPlain.indexOf('\\\\') !== -1) {{
        stats.errors.wordOmmlErrors.push({{ loc: loc, tex: tex, mtPlain: mtPlain }});
      }}
    }}
  }}

  var VALID_DIFFICULTIES = {{ '容易': 1, '较易': 1, '中等': 1, '较难': 1 }};
  var VALID_TYPE_NAMES = {{
    choice: {{ '单选题': 1 }},
    blank: {{ '填空题': 1 }},
    judge: {{ '判断题': 1 }},
    calc: {{ '解答题': 1, '计算题': 1, '作图题': 1 }}
  }};
  var VALID_JUDGE_ANS = {{ '正确':1, '错误':1, '√':1, '×':1, '对':1, '错':1, 'T':1, 'F':1 }};
  var LEAKED_MARKER_RE = /【(?:答案|解析|详解|点睛|分析|考点|思路|解答)】/;
  var seenIds = {{}};

  function hasGluedOptionMarker(optStr) {{
    var s = String(optStr || '');
    var inMath = false;
    var inTag = false;
    var found = 0;
    for (var i = 0; i < s.length; i++) {{
      var ch = s[i];
      if (ch === '<' && !inMath) {{ inTag = true; continue; }}
      if (ch === '>' && inTag) {{ inTag = false; continue; }}
      if (ch === '$' && !inTag && (i === 0 || s[i - 1] !== '\\\\')) {{ inMath = !inMath; continue; }}
      if (!inMath && !inTag && (ch === 'A' || ch === 'B' || ch === 'C' || ch === 'D')) {{
        var prev = i === 0 ? ' ' : s[i - 1];
        if (/[\\s\\u3000>$；;，,。.]/.test(prev) && /^[ABCD]\\s*[.．、:：)）]/.test(s.slice(i))) {{
          found++;
          if (found >= 2) return true;
        }}
      }}
    }}
    return false;
  }}

  if (isQuestionArray) {{
    for (var qIdx = 0; qIdx < items.length; qIdx++) {{
      var q = items[qIdx];
      var qid = q.id || ('q_' + qIdx);
      if (sourceName.indexOf('1.') === 0) {{
        if (!q.id || typeof q.id !== 'string' || !q.id.trim()) {{
          stats.errors.schemaErrors.push({{ loc: qid + '.id', sample: 'missing or empty id' }});
        }} else if (seenIds[q.id]) {{
          stats.errors.schemaErrors.push({{ loc: qid + '.id', sample: 'duplicate id' }});
        }} else {{
          seenIds[q.id] = 1;
        }}
        if (q.knowledge === undefined || q.knowledge === null || String(q.knowledge).trim() === '') {{
          stats.errors.schemaErrors.push({{ loc: qid + '.knowledge', sample: 'missing or empty knowledge' }});
        }}
        if (!VALID_DIFFICULTIES[q.difficulty]) {{
          stats.errors.schemaErrors.push({{ loc: qid + '.difficulty', sample: 'invalid difficulty: ' + String(q.difficulty) }});
        }}
        if (typeof q.chapter !== 'string' || q.chapter !== q.chapter.trim() || q.chapter.trim() === '') {{
          stats.errors.schemaErrors.push({{ loc: qid + '.chapter', sample: 'invalid or untrimmed chapter: ' + JSON.stringify(q.chapter) }});
        }}
        if (!VALID_TYPE_NAMES[q.type] || !VALID_TYPE_NAMES[q.type][q.typeName]) {{
          stats.errors.schemaErrors.push({{ loc: qid + '.type', sample: 'type/typeName mismatch: ' + String(q.type) + '/' + String(q.typeName) }});
        }}
        var stemStr = String(q.stem || '');
        var ansStr = String(q.answer || '');
        var anaStr = String(q.analysis || '');
        var detStr = String(q.detail || '');
        if (!stemStr.trim()) {{
          stats.errors.schemaErrors.push({{ loc: qid + '.stem', sample: 'empty stem' }});
        }}
        if (!ansStr.trim()) {{
          stats.errors.schemaErrors.push({{ loc: qid + '.answer', sample: 'empty answer' }});
        }}
        if (!anaStr.trim() && !detStr.trim()) {{
          stats.errors.schemaErrors.push({{ loc: qid + '.detail', sample: 'both analysis and detail are empty' }});
        }}
        if (LEAKED_MARKER_RE.test(stemStr)) {{
          stats.errors.schemaErrors.push({{ loc: qid + '.stem', sample: 'leaked answer/analysis marker in stem' }});
        }}
        var plainStem = stemStr.replace(/<[^>]+>/g, '').replace(/^\\s+/, '');
        if (/^(?:\\d+\\s*[.．、]|第\\d+题)/.test(plainStem) && !/^\\d+\\.\\d/.test(plainStem)) {{
          stats.errors.schemaErrors.push({{ loc: qid + '.stem', sample: 'leftover leading question number: ' + plainStem.slice(0, 40) }});
        }}
        if (q.type === 'choice') {{
          var opts = q.options;
          var isG6 = String(q.chapter || '').indexOf('六年级') === 0;
          if (!Array.isArray(opts) || (opts.length !== 4 && !(isG6 && opts.length === 3))) {{
            stats.errors.schemaErrors.push({{ loc: qid + '.options', sample: 'invalid choice options count: ' + (Array.isArray(opts) ? opts.length : typeof opts) }});
          }} else {{
            var optBodies = {{}};
            for (var oi = 0; oi < opts.length; oi++) {{
              var os = String(opts[oi] || '').trim();
              if (!os || /^[A-H]\\s*[.．、:：)）]\\s*$/.test(os)) {{
                stats.errors.schemaErrors.push({{ loc: qid + '.options[' + oi + ']', sample: 'empty option item' }});
              }}
              if (LEAKED_MARKER_RE.test(os)) {{
                stats.errors.schemaErrors.push({{ loc: qid + '.options[' + oi + ']', sample: 'leaked marker in option' }});
              }}
              if (hasGluedOptionMarker(os)) {{
                stats.errors.schemaErrors.push({{ loc: qid + '.options[' + oi + ']', sample: 'glued multiple options: ' + os.slice(0, 60) }});
              }}
              var optBody = os.replace(/^\\s*(?:<[^>]+>\\s*)*[A-H]\\s*[.．、:：)）]\\s*/, '').trim();
              if (optBodies[optBody]) {{
                stats.errors.schemaErrors.push({{ loc: qid + '.options[' + oi + ']', sample: 'duplicate option content: ' + optBody.slice(0, 50) }});
              }}
              optBodies[optBody] = 1;
            }}
            var cleanAns = ansStr.replace(/[\\s.．、]/g, '').toUpperCase();
            var validLetters = opts.length === 3 ? {{ A:1, B:1, C:1 }} : {{ A:1, B:1, C:1, D:1 }};
            if (!validLetters[cleanAns]) {{
              stats.errors.schemaErrors.push({{ loc: qid + '.answer', sample: 'invalid choice answer: ' + JSON.stringify(ansStr) }});
            }}
          }}
        }} else {{
          if (Array.isArray(q.options) && q.options.length > 0) {{
            stats.errors.schemaErrors.push({{ loc: qid + '.options', sample: 'non-choice question has options' }});
          }}
          if (q.type === 'judge' && !VALID_JUDGE_ANS[ansStr.trim()]) {{
            stats.errors.schemaErrors.push({{ loc: qid + '.answer', sample: 'invalid judge answer: ' + JSON.stringify(ansStr) }});
          }}
        }}
      }}
      var keys = Object.keys(q);
      for (var k = 0; k < keys.length; k++) {{
        var key = keys[k];
        if (key === 'id' || key === 'image' || key === 'type' || key === 'grade' || key === 'term') continue;
        walkStrings(q[key], qid + '.' + key, inspectField);
      }}
    }}
  }} else {{
    walkStrings(items, sourceName, inspectField);
  }}

  return stats;
}}

// Run regression tests for Stage 3, Stage 4, Stage 5
function runRegressionSuite() {{
  var tests = [];
  function assertTest(name, cond, detail) {{
    tests.push({{ name: name, passed: Boolean(cond), detail: detail || '' }});
  }}

  // 1. Regression Test 1: cases with \\frac
  var t1 = "\\\\begin{{cases}}\\nx=\\\\frac{{1}}{{2}} \\\\\\\\\\ny=-2\\n\\\\end{{cases}}";
  var rows1 = splitLatexEnvRows("x=\\\\frac{{1}}{{2}} \\\\\\\\ \\ny=-2");
  var omml1 = latexToOmml(t1);
  assertTest(
    "Regression 1: cases 含 \\\\frac 行拆分与分式结构",
    rows1.length === 2 && rows1[0] === "x=\\\\frac{{1}}{{2}}" && rows1[1] === "y=-2" && omml1.indexOf("<m:f>") !== -1 && (omml1.match(/<m:eqArr>[\\s\\S]*?<\\/m:eqArr>/)[0].match(/<m:e>/g) || []).length >= 2,
    "rows=" + JSON.stringify(rows1)
  );

  // 2. Regression Test 2: basic 2-row cases
  var t2 = "\\\\begin{{cases}}\\nx+y=5 \\\\\\\\\\nx-y=1\\n\\\\end{{cases}}";
  var omml2 = latexToOmml(t2);
  var rows2 = splitLatexEnvRows("x+y=5 \\\\\\\\ \\nx-y=1");
  assertTest(
    "Regression 2: 标准二元一次方程组行拆分",
    rows2.length === 2 && rows2[0] === "x+y=5" && rows2[1] === "x-y=1" && omml2.indexOf("<m:eqArr>") !== -1,
    "rows=" + JSON.stringify(rows2)
  );

  // 3. Regression Test 3: cases with \\ne and \\text{{①}}
  var t3 = "\\\\begin{{cases}}\\nx\\\\ne 0 \\\\\\\\\\ny=\\\\text{{①}}\\n\\\\end{{cases}}";
  var rows3 = splitLatexEnvRows("x\\\\ne 0 \\\\\\\\ \\ny=\\\\text{{①}}");
  var omml3 = latexToOmml(t3);
  assertTest(
    "Regression 3: cases 含 \\\\ne 与 \\\\text{{①}} 不破坏命令",
    rows3.length === 2 && omml3.indexOf("≠") !== -1 && omml3.indexOf("①") !== -1 && omml3.indexOf("\\\\") === -1,
    "rows=" + JSON.stringify(rows3)
  );

  // 4. Regression Test 4: matrix 2x2 row & column structure
  var t4 = "\\\\begin{{matrix}}\\n1 & 2 \\\\\\\\\\n3 & 4\\n\\\\end{{matrix}}";
  var omml4 = latexToOmml(t4);
  var mrCount = (omml4.match(/<m:mr>/g) || []).length;
  var meCount = (omml4.match(/<m:e>/g) || []).length;
  var fb4 = renderFallbackTex(t4);
  assertTest(
    "Regression 4: matrix 2x2 保留原生 <m:m>/<m:mr>/<m:e> 行列结构",
    omml4.indexOf("<m:m>") !== -1 && mrCount === 2 && meCount === 4 && fb4.indexOf("table-row") !== -1 && fb4.indexOf("table-cell") !== -1,
    "mr=" + mrCount + ", me=" + meCount
  );

  // 5. Regression Test 5: 12 audit questions (17 cases snippets + ch28_2_3_a_q8)
  var auditQids = {json.dumps(audit_12_qids)};
  var auditCasesCount = 0;
  var auditPassCount = 0;
  for (var qIdx = 0; qIdx < mainQuestions.length; qIdx++) {{
    var q = mainQuestions[qIdx];
    if (auditQids.indexOf(q.id) === -1) continue;
    ['stem', 'answer', 'analysis', 'detail'].forEach(function(fld) {{
      var val = q[fld] || '';
      var parts = String(val).split(/\\$([^$]+)\\$/g);
      for (var i = 1; i < parts.length; i += 2) {{
        if (parts[i].indexOf('\\\\begin{{cases}}') !== -1) {{
          auditCasesCount++;
          var omml = latexToOmml(parts[i]);
          if (omml.indexOf('\\\\') === -1 && omml.indexOf('<m:eqArr>') !== -1) {{
            auditPassCount++;
          }}
        }}
      }}
    }});
  }}
  assertTest(
    "Regression 5: 审计报告提及的方程组片段全部正常转换",
    auditCasesCount >= 19 && auditPassCount === auditCasesCount,
    "verified " + auditPassCount + "/" + auditCasesCount + " snippets across " + auditQids.length + " questions"
  );

  // 6. Regression Test 6: Word command conversions (\\overline, \\Delta vs \\triangle, etc.)
  var cmdOmml = latexToOmml("\\\\Rightarrow \\\\rightarrow \\\\overline{{ab}} \\\\otimes \\\\oplus \\\\ne \\\\neq \\\\langle x \\\\rangle \\\\Omega \\\\Phi \\\\checkmark \\\\Delta \\\\triangle");
  assertTest(
    "Regression 6: Word 重点命令转换及 \\\\overline <m:bar>、\\\\Delta/\\\\triangle 区分",
    cmdOmml.indexOf("<m:bar>") !== -1 &&
    cmdOmml.indexOf("⇒") !== -1 &&
    cmdOmml.indexOf("→") !== -1 &&
    cmdOmml.indexOf("⊗") !== -1 &&
    cmdOmml.indexOf("⊕") !== -1 &&
    cmdOmml.indexOf("≠") !== -1 &&
    cmdOmml.indexOf("⟨") !== -1 &&
    cmdOmml.indexOf("⟩") !== -1 &&
    cmdOmml.indexOf("Ω") !== -1 &&
    cmdOmml.indexOf("Φ") !== -1 &&
    cmdOmml.indexOf("✓") !== -1 &&
    cmdOmml.indexOf("Δ") !== -1 &&
    cmdOmml.indexOf("△") !== -1,
    "all symbols and <m:bar> verified"
  );

  // 7. Regression Test 7: Fallback renderer CDN failure takeover & \\triangle vs \\Delta
  var savedKatex = window.katex;
  window.katex = undefined;
  var fbSample = formatMathHtml("$\\\\triangle ABC \\\\sim \\\\triangle DEF, \\\\Delta = b^{{2}} - 4ac \\\\ge 0 \\\\implies x = \\\\frac{{-b \\\\pm \\\\sqrt{{\\\\Delta}}}}{{2a}}, \\\\pi \\\\cdot r^{{2}}, \\\\alpha + \\\\beta + \\\\gamma \\\\iff \\\\mp 1$");
  window.katex = savedKatex;
  assertTest(
    "Regression 7: KaTeX CDN 不可用时备用渲染器接管及 \\\\triangle(△) 与 \\\\Delta(Δ) 严格区分",
    fbSample.indexOf("katex-pending") !== -1 &&
    fbSample.indexOf("math-fallback") !== -1 &&
    fbSample.indexOf("&#9651;") !== -1 &&
    fbSample.indexOf("&Delta;") !== -1 &&
    fbSample.indexOf("&pi;") !== -1 &&
    fbSample.indexOf("&middot;") !== -1 &&
    fbSample.indexOf("&plusmn;") !== -1 &&
    fbSample.indexOf("&#8723;") !== -1 &&
    fbSample.indexOf("&alpha;") !== -1 &&
    fbSample.indexOf("&beta;") !== -1 &&
    fbSample.indexOf("&gamma;") !== -1 &&
    fbSample.indexOf("&rArr;") !== -1 &&
    fbSample.indexOf("&hArr;") !== -1 &&
    fbSample.replace(/<[^>]+>/g, "").indexOf("\\\\") === -1,
    "CDN fallback HTML verified"
  );

  return tests;
}}

// Word export scope: all questions in window.QUESTION_BANK (main + special merged)
var wordExportQuestions = window.QUESTION_BANK.map(function(q) {{
  return {{
    id: q.id,
    stem: q.stem,
    options: q.options,
    answer: q.answer,
    difficulty: q.difficulty,
    knowledge: q.knowledge,
    analysis: q.analysis,
    detail: q.detail
  }};
}});

var scanResults = [
  scanDataset("1. 数学题库主数据", "js/data/questions.js", mainQuestions, true),
  scanDataset("2. 程序性知识正文", "js/data/procedural-knowledge.js & question-procedures.js", {{
    proceduralKnowledge: window.PROCEDURAL_KNOWLEDGE,
    questionProcedures: window.QUESTION_PROCEDURES
  }}, false),
  scanDataset("3. 程序性知识动态演示数据", "js/data/procedural-dynamic-demos.js", window.PROCEDURAL_DYNAMIC_DEMOS, false),
  scanDataset("4. 数学知识图谱数据", "js/data/knowledge-nodes.js & knowledge-relations.js & question-knowledge.js", {{
    nodes: window.KNOWLEDGE_NODES,
    relations: window.KNOWLEDGE_RELATIONS,
    questionKnowledge: window.QUESTION_KNOWLEDGE
  }}, false),
  scanDataset("5. Word 组卷及导出内容", "js/modules/docx-export.js (window.QUESTION_BANK 导出字段)", wordExportQuestions, true)
];

function runIntegrityChecks() {{
  var gates = [];
  function addGate(name, errors, okDetail) {{
    gates.push({{
      name: name,
      passed: errors.length === 0,
      count: errors.length,
      detail: errors.length === 0 ? okDetail : (errors.length + ' 项异常: ' + errors.slice(0, 5).join('; '))
    }});
  }}

  var allQids = {{}};
  for (var i = 0; i < mainQuestions.length; i++) {{
    if (mainQuestions[i] && mainQuestions[i].id) allQids[mainQuestions[i].id] = 1;
  }}

  // Gate 1: question-knowledge.js 100% coverage & L2->L3 reachability
  var nodes = window.KNOWLEDGE_NODES || [];
  var nodeMap = {{}};
  var l2Ids = {{}};
  var l3Map = {{}};
  for (var ni = 0; ni < nodes.length; ni++) {{
    var n = nodes[ni];
    if (!n || !n.id) continue;
    nodeMap[n.id] = n;
    if (n.level === 2) l2Ids[n.id] = 1;
    if (n.level === 3) l3Map[n.id] = n;
  }}
  var qk = window.QUESTION_KNOWLEDGE || [];
  var qkSeen = {{}};
  var qkErrors = [];
  var reachable = {{}};
  for (var qi = 0; qi < qk.length; qi++) {{
    var r = qk[qi];
    if (!r || !r.questionId) continue;
    var qid = r.questionId;
    if (!allQids[qid]) qkErrors.push('orphan:' + qid);
    if (qkSeen[qid]) qkErrors.push('dup:' + qid);
    qkSeen[qid] = 1;
    var kids = r.knowledgeIds || [];
    var roles = r.roles || {{}};
    if (kids.length === 0) qkErrors.push('empty_kids:' + qid);
    var hasPrimaryL3 = false;
    for (var ki = 0; ki < kids.length; ki++) {{
      var kid = kids[ki];
      if (!nodeMap[kid]) qkErrors.push('bad_node:' + qid + '->' + kid);
      if (roles[kid] === 'primary' && l3Map[kid] && l2Ids[l3Map[kid].parentId]) hasPrimaryL3 = true;
    }}
    if (hasPrimaryL3) reachable[qid] = 1;
  }}
  var qidList = Object.keys(allQids);
  for (var j = 0; j < qidList.length; j++) {{
    if (!qkSeen[qidList[j]]) qkErrors.push('missing:' + qidList[j]);
    else if (!reachable[qidList[j]]) qkErrors.push('unreachable_sidebar:' + qidList[j]);
  }}
  addGate('门禁 1: question-knowledge.js 100% 同步与侧边栏可达性', qkErrors, 'covered ' + qidList.length + '/' + qidList.length + ' questions');

  // Gate 2: procedural-knowledge.js <-> procedural-dynamic-demos.js & prereq symmetry
  var procs = window.PROCEDURAL_KNOWLEDGE || [];
  var demos = window.PROCEDURAL_DYNAMIC_DEMOS || {{}};
  var procMap = {{}};
  var procErrors = [];
  for (var pi = 0; pi < procs.length; pi++) {{
    var p = procs[pi];
    if (!p || !p.id) continue;
    if (procMap[p.id]) procErrors.push('dup_proc:' + p.id);
    procMap[p.id] = p;
    if (!demos[p.id]) procErrors.push('missing_demo:' + p.id);
    if (p.exampleQuestionId && !allQids[p.exampleQuestionId]) procErrors.push('bad_example:' + p.id + '->' + p.exampleQuestionId);
    if (p.graphNodeId && !nodeMap[p.graphNodeId]) procErrors.push('bad_graph_node:' + p.id + '->' + p.graphNodeId);
  }}
  var demoKeys = Object.keys(demos);
  for (var di = 0; di < demoKeys.length; di++) {{
    if (!procMap[demoKeys[di]]) procErrors.push('extra_demo:' + demoKeys[di]);
  }}
  for (var pi2 = 0; pi2 < procs.length; pi2++) {{
    var pr = procs[pi2];
    var pres = pr.prerequisiteProcedureIds || [];
    for (var a = 0; a < pres.length; a++) {{
      if (!procMap[pres[a]]) procErrors.push('bad_prereq:' + pr.id + '->' + pres[a]);
      else if ((procMap[pres[a]].subsequentProcedureIds || []).indexOf(pr.id) === -1) procErrors.push('asym_prereq:' + pres[a] + '->' + pr.id);
    }}
    var subs = pr.subsequentProcedureIds || [];
    for (var b = 0; b < subs.length; b++) {{
      if (!procMap[subs[b]]) procErrors.push('bad_subseq:' + pr.id + '->' + subs[b]);
      else if ((procMap[subs[b]].prerequisiteProcedureIds || []).indexOf(pr.id) === -1) procErrors.push('asym_subseq:' + pr.id + '->' + subs[b]);
    }}
  }}
  addGate('门禁 2: 程序性知识与动态演示 100% 匹配及先修链双向对称', procErrors, 'verified ' + procs.length + ' procedures & ' + demoKeys.length + ' demos');

  // Gate 3: question-procedures.js referential integrity, <=3 per subType, contiguous sortOrder, anti-inversion
  var qps = window.QUESTION_PROCEDURES || [];
  var qpErrors = [];
  var qpSeen = {{}};
  var featByPid = {{}};
  var bankByPid = {{}};
  var featBySub = {{}};
  for (var ri = 0; ri < qps.length; ri++) {{
    var rel = qps[ri];
    if (!rel || typeof rel !== 'object') {{ qpErrors.push('null_or_sparse_entry:' + ri); continue; }}
    if (!allQids[rel.questionId]) qpErrors.push('bad_qid:' + rel.procedureId + '/' + rel.questionId);
    if (!procMap[rel.procedureId]) qpErrors.push('bad_pid:' + rel.procedureId);
    var rk = rel.questionId + '|' + rel.procedureId + '|' + String(rel.partId || '');
    if (qpSeen[rk]) qpErrors.push('dup_rel:' + rk);
    qpSeen[rk] = 1;
    if (rel.visibility === 'bank_only') {{
      bankByPid[rel.procedureId] = (bankByPid[rel.procedureId] || 0) + 1;
    }} else {{
      if (!featByPid[rel.procedureId]) featByPid[rel.procedureId] = [];
      featByPid[rel.procedureId].push(Number(rel.sortOrder || rel.order || 0));
      if (rel.subType) {{
        var sk = rel.procedureId + '::' + rel.subType;
        featBySub[sk] = (featBySub[sk] || 0) + 1;
      }}
    }}
  }}
  var pIds = Object.keys(procMap);
  for (var k = 0; k < pIds.length; k++) {{
    var pid = pIds[k];
    var fOrders = (featByPid[pid] || []).slice().sort(function(x, y) {{ return x - y; }});
    if (fOrders.length === 0 && (bankByPid[pid] || 0) > 0) qpErrors.push('inverted_proc:' + pid);
    for (var oi = 0; oi < fOrders.length; oi++) {{
      if (fOrders[oi] !== oi + 1) {{ qpErrors.push('non_contiguous_order:' + pid); break; }}
    }}
  }}
  var subKeys = Object.keys(featBySub);
  for (var si = 0; si < subKeys.length; si++) {{
    if (featBySub[subKeys[si]] > 3) qpErrors.push('over_3_subtype:' + subKeys[si] + '=' + featBySub[subKeys[si]]);
  }}
  if (window.ProceduralKnowledgeService && typeof window.ProceduralKnowledgeService.getAllProcedures === 'function') {{
    try {{
      window.ProceduralKnowledgeService.getAllProcedures();
    }} catch (e) {{
      qpErrors.push('service_crash:' + (e && e.message ? e.message : String(e)));
    }}
  }}
  addGate('门禁 3: question-procedures.js 引用完整、单类精选≤3、防倒挂', qpErrors, 'verified ' + qps.length + ' procedure links');

  // Gate 4: curriculum-catalog.js & question-catalog-map.js integrity & section-level anti-inversion
  var catalog = window.CURRICULUM_CATALOG || (window.CurriculumCatalog && window.CurriculumCatalog.getCatalog ? window.CurriculumCatalog.getCatalog() : []);
  var qcm = window.QUESTION_CATALOG_MAP || {{}};
  var catErrors = [];
  var secFeatCount = {{}};
  var allSecIds = {{}};
  for (var ci = 0; ci < catalog.length; ci++) {{
    var secs = catalog[ci].sections || [];
    for (var sc = 0; sc < secs.length; sc++) {{
      var sec = secs[sc];
      allSecIds[sec.id] = 1;
      var cnt = 0;
      var secPids = sec.procedureIds || [];
      for (var sp = 0; sp < secPids.length; sp++) {{
        if (!procMap[secPids[sp]]) catErrors.push('bad_catalog_pid:' + sec.id + '->' + secPids[sp]);
        cnt += (featByPid[secPids[sp]] || []).length;
      }}
      secFeatCount[sec.id] = cnt;
    }}
  }}
  var qcmKeys = Object.keys(qcm);
  for (var mi = 0; mi < qcmKeys.length; mi++) {{
    var mqid = qcmKeys[mi];
    var ent = qcm[mqid];
    if (!allQids[mqid]) catErrors.push('orphan_qcm:' + mqid);
    if (!allSecIds[ent.sectionId]) catErrors.push('bad_section:' + mqid + '->' + ent.sectionId);
    if (ent.pedagogyTag !== 'procedural_bank' && ent.pedagogyTag !== 'comprehensive' && ent.pedagogyTag !== 'procedural_featured') {{
      catErrors.push('bad_tag:' + mqid + '->' + ent.pedagogyTag);
    }}
    if (ent.pedagogyTag === 'procedural_bank' && (secFeatCount[ent.sectionId] || 0) === 0) {{
      catErrors.push('inverted_section:' + ent.sectionId + '(' + mqid + ')');
    }}
  }}
  addGate('门禁 4: curriculum-catalog 与 question-catalog-map 小节防倒挂', catErrors, 'verified ' + qcmKeys.length + ' catalog mappings');

  // Lightweight export for Python-side image/duplicate/index checks
  var questionBriefs = mainQuestions.map(function(q) {{
    return {{
      id: q.id,
      type: q.type || '',
      chapter: q.chapter || '',
      image: q.image || '',
      stem: String(q.stem || ''),
      options: Array.isArray(q.options) ? q.options : [],
      allImgText: [q.stem || '', q.answer || '', q.analysis || '', q.detail || ''].concat(Array.isArray(q.options) ? q.options : []).join(' ')
    }};
  }});

  return {{ gates: gates, questionBriefs: questionBriefs }};
}}

var regressionResults = runRegressionSuite();
var integrityPayload = runIntegrityChecks();

print(JSON.stringify({{
  scanResults: scanResults,
  regressionResults: regressionResults,
  integrityGates: integrityPayload.gates,
  questionBriefs: integrityPayload.questionBriefs
}}));
"""
    return js_code


def _normalize_text_for_dup(text):
    s = re.sub(r'<[^>]+>', '', str(text or ''))
    s = re.sub(r'^[（(]\s*(?:20\d{2}|2\d-2\d)[^）)]*[）)]\s*', '', s)
    s = re.sub(r'^\s*\d+\s*[.．、)）]\s*', '', s)
    s = re.sub(r'[\s，。、；：！？（）()【】《》“”"\'·．.,;:!?　_]+', '', s)
    return s.lower()


def run_python_integrity_gates(question_briefs):
    gates = []
    img_src_re = re.compile(r'<img\b[^>]*\bsrc\s*=\s*["\']([^"\']+)["\']', re.IGNORECASE)

    # Gate 5: index.html #allQuestionCount sync
    idx_path = os.path.join(ROOT_DIR, 'index.html')
    with open(idx_path, 'r', encoding='utf-8') as f:
        idx_html = f.read()
    m_cnt = re.search(r'id="allQuestionCount"[^>]*>\s*(\d+)\s*题\s*<', idx_html)
    html_cnt = int(m_cnt.group(1)) if m_cnt else -1
    actual_cnt = len(question_briefs)
    gates.append({
        'name': '门禁 5: index.html 总题数角标与题库一致',
        'passed': html_cnt == actual_cnt,
        'count': 0 if html_cnt == actual_cnt else 1,
        'detail': f'index.html={html_cnt}, QUESTION_BANK={actual_cnt}'
    })

    # Gate 6: Referenced images exist on disk (non-empty) & in Base64 shards (no cross-shard dup keys)
    assets_dir = os.path.join(ROOT_DIR, 'assets', 'images')
    disk_images = {}
    if os.path.isdir(assets_dir):
        for fn in os.listdir(assets_dir):
            if fn.startswith('.'):
                continue
            fp = os.path.join(assets_dir, fn)
            if os.path.isfile(fp):
                disk_images[f'assets/images/{fn}'] = os.path.getsize(fp)

    b64_keys = {}
    b64_dup_keys = []
    for part in (1, 2, 3, 4):
        pfile = os.path.join(ROOT_DIR, f'js/data/images-base64-part{part}.js')
        if not os.path.isfile(pfile):
            continue
        with open(pfile, 'r', encoding='utf-8') as f:
            content = f.read()
        for k in re.findall(r'"(assets/images/[^"]+)"\s*:', content):
            if k in b64_keys:
                b64_dup_keys.append(f'{k}(p{b64_keys[k]}/p{part})')
            else:
                b64_keys[k] = part

    referenced_imgs = set()
    img_errors = []
    for qb in question_briefs:
        qid = qb['id']
        if qb.get('image'):
            src = qb['image'].strip()
            referenced_imgs.add(src)
            if src not in disk_images or disk_images[src] == 0:
                img_errors.append(f'missing_disk:{qid}->{src}')
            if src not in b64_keys:
                img_errors.append(f'missing_b64:{qid}->{src}')
        for m in img_src_re.finditer(qb.get('allImgText') or ''):
            src = m.group(1).strip()
            if src.startswith('data:'):
                continue
            referenced_imgs.add(src)
            if src not in disk_images or disk_images[src] == 0:
                img_errors.append(f'missing_disk:{qid}->{src}')
            if src not in b64_keys:
                img_errors.append(f'missing_b64:{qid}->{src}')
    for dk in b64_dup_keys:
        img_errors.append(f'dup_b64_key:{dk}')

    gates.append({
        'name': '门禁 6: 配图磁盘原图与 Base64 离线分片 100% 完整',
        'passed': len(img_errors) == 0,
        'count': len(img_errors),
        'detail': f'verified {len(referenced_imgs)} referenced images & {len(b64_keys)} Base64 keys' if not img_errors else f'{len(img_errors)} 项异常: ' + '; '.join(img_errors[:5])
    })

    # Gate 7: Exact duplicate question check (stem + stem image MD5 + options + option image MD5)
    img_md5 = {}
    for rel in referenced_imgs:
        fp = os.path.join(ROOT_DIR, rel)
        if os.path.isfile(fp):
            with open(fp, 'rb') as f:
                img_md5[rel] = hashlib.md5(f.read()).hexdigest()[:12]

    fp_groups = defaultdict(list)
    for qb in question_briefs:
        norm_s = _normalize_text_for_dup(qb['stem'])
        stem_imgs = [img_md5.get(m.group(1).strip(), m.group(1).strip()) for m in img_src_re.finditer(qb['stem'])]
        if qb.get('image'):
            stem_imgs.append(img_md5.get(qb['image'].strip(), qb['image'].strip()))
        opts_norm = []
        for o in qb['options']:
            o_str = str(o or '')
            o_txt = _normalize_text_for_dup(re.sub(r'^\s*(?:<[^>]+>\s*)*[A-H]\s*[.．、:：)）]\s*', '', o_str))
            o_imgs = [img_md5.get(m.group(1).strip(), m.group(1).strip()) for m in img_src_re.finditer(o_str)]
            opts_norm.append(o_txt + ('|' + ','.join(o_imgs) if o_imgs else ''))
        if not norm_s and not stem_imgs:
            continue
        fp = (qb['type'], norm_s, tuple(stem_imgs), tuple(opts_norm))
        fp_groups[fp].append(qb['id'])

    dup_groups = [g for g in fp_groups.values() if len(g) > 1]
    gates.append({
        'name': '门禁 7: 全库完全重复题检测（题干+选项+配图 MD5 联合指纹）',
        'passed': len(dup_groups) == 0,
        'count': len(dup_groups),
        'detail': f'0 exact duplicates across {actual_cnt} questions' if not dup_groups else f'{len(dup_groups)} 组重复: ' + '; '.join('=='.join(g) for g in dup_groups[:5])
    })

    # Gate 8: Deep text & formula hygiene (split LaTeX cmds, superscript operators, PUA garbled chars, collapsible-space blanks, double 解：解：, Unicode Δ for triangle)
    hygiene_errors = []
    split_cmd_re = re.compile(r'\\(?:ne\s+q|le\s+q|ge\s+q|fr\s+ac|sq\s+rt|ti\s+mes|cd\s+ot|an\s+gle|tr\s+iangle)\b')
    weird_sup_re = re.compile(r'\^\{\\(?:div|times|pm|mp|cdot|le|ge|neq|approx)\}')
    pua_re = re.compile(r'[\ufffd¿\ue000-\uf8ff]')
    delta_tri_re = re.compile(r'Δ[A-Z]{2,3}')
    double_jie_re = re.compile(r'解[：:]\s*解[：:]')
    visible_blank_re = re.compile(r'_{2,}|＿{2,}|（[\s\u3000]*）|\([\s\u3000]*\)|\\underline')
    for qb in question_briefs:
        qid = qb['id']
        full_txt = qb.get('allImgText') or ''
        if pua_re.search(full_txt):
            hygiene_errors.append(f'pua_garbled:{qid}')
        if double_jie_re.search(full_txt):
            hygiene_errors.append(f'double_jie:{qid}')
        for seg in re.findall(r'\$([^$]+)\$', full_txt):
            if split_cmd_re.search(seg):
                hygiene_errors.append(f'split_latex:{qid}')
            if weird_sup_re.search(seg):
                hygiene_errors.append(f'weird_sup_op:{qid}')
            if delta_tri_re.search(seg):
                hygiene_errors.append(f'unicode_delta_tri:{qid}')
        if qb.get('type') == 'blank':
            stem = qb.get('stem') or ''
            stem_no_tags = re.sub(r'<[^>]+>', '', stem)
            if not visible_blank_re.search(stem_no_tags) and re.search(r' {4,}', stem_no_tags):
                hygiene_errors.append(f'collapsible_space_blank:{qid}')

    gates.append({
        'name': '门禁 8: 深度文本与公式洁净度（断词命令/上标除号/PUA乱码/空格填空/重复解/Δ三角形）',
        'passed': len(hygiene_errors) == 0,
        'count': len(hygiene_errors),
        'detail': f'0 hygiene issues across {actual_cnt} questions' if not hygiene_errors else f'{len(hygiene_errors)} 项异常: ' + '; '.join(hygiene_errors[:5])
    })

    return gates


def main():
    engine_type, engine_bin = find_js_engine()
    js_code = build_js_harness()
    tmp_js = '/tmp/math_quality_harness.js'
    with open(tmp_js, 'w', encoding='utf-8') as f:
        f.write(js_code)

    if engine_type == 'node':
        # Node compatibility wrapper for load() and print()
        node_prefix = """
const fs = require('fs');
const vm = require('vm');
global.window = global;
global.load = function(p) {
  const code = fs.readFileSync(p, 'utf8');
  vm.runInThisContext(code, { filename: p });
};
global.print = function(s) { process.stdout.write(String(s) + '\\n'); };
"""
        with open(tmp_js, 'w', encoding='utf-8') as f:
            f.write(node_prefix + js_code)

    res = subprocess.run([engine_bin, tmp_js], capture_output=True, text=True)
    if res.returncode != 0:
        print("JS Engine Error:", res.stderr, file=sys.stderr)
        sys.exit(1)

    payload = json.loads(res.stdout.strip().splitlines()[-1])
    scan_results = payload['scanResults']
    reg_results = payload['regressionResults']
    integrity_gates = payload.get('integrityGates', []) + run_python_integrity_gates(payload.get('questionBriefs', []))

    # Build Markdown report and console summary
    lines = []
    lines.append("# 题典网（math-exam-platform）全站数学公式与题库质量检查报告\n")
    lines.append("## 一、回归测试结果\n")
    lines.append("| 测试项 | 状态 | 详情 |")
    lines.append("|---|---|---|")
    all_reg_passed = True
    for t in reg_results:
        status = "PASS" if t['passed'] else "FAIL"
        if not t['passed']:
            all_reg_passed = False
        lines.append(f"| {t['name']} | **{status}** | `{t['detail']}` |")

    lines.append("\n## 二、五类数据源全量扫描汇总\n")
    lines.append("| 数据源 | 存储文件 | 公式总数 | 命令种类 | KaTeX 异常 | 备用渲染不足 | Word 转换异常 | 缺失定界符(明确) | 括号/环境错误 | HTML 混排异常 | 字段规范异常 | 疑似未加 `$` (纯文本提示) |")
    lines.append("|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")

    total_errors = 0
    for sr in scan_results:
        err = sr['errors']
        warn = sr['warnings']
        cmd_count = len(sr['commandsMap'])
        katex_err = len(err['katexErrors'])
        fb_err = len(err['fallbackErrors'])
        omml_err = len(err['wordOmmlErrors'])
        miss_def = len(err['missingDollarDefinite']) + len(err['unpairedDollar'])
        brace_env = len(err['braceErrors']) + len(err['envErrors'])
        html_mix = len(err['htmlMathMixErrors'])
        schema_err = len(err.get('schemaErrors', []))
        susp = len(warn['suspectedMissingDollar'])
        row_errors = katex_err + fb_err + omml_err + miss_def + brace_env + html_mix + schema_err
        if not sr['sourceName'].startswith('5.'):
            total_errors += row_errors
        lines.append(
            f"| {sr['sourceName']} | `{sr['fileLabel']}` | {sr['totalFormulas']} | {cmd_count} | "
            f"{katex_err} | {fb_err} | {omml_err} | {miss_def} | {brace_env} | {html_mix} | {schema_err} | {susp} |"
        )

    lines.append("\n## 三、题库结构与多表同步门禁\n")
    lines.append("| 门禁项 | 状态 | 详情 |")
    lines.append("|---|---|---|")
    all_gates_passed = True
    for g in integrity_gates:
        status = "PASS" if g['passed'] else "FAIL"
        if not g['passed']:
            all_gates_passed = False
        lines.append(f"| {g['name']} | **{status}** | `{g['detail']}` |")

    lines.append("\n## 四、错误与疑似项明细定位\n")
    for sr in scan_results:
        lines.append(f"### {sr['sourceName']} (`{sr['fileLabel']}`)")
        err = sr['errors']
        warn = sr['warnings']
        any_err = any(len(v) > 0 for v in err.values())
        if not any_err and len(warn['suspectedMissingDollar']) == 0:
            lines.append("- **明确错误：0 项**；**疑似项：0 项**。\n")
        else:
            for k, items in err.items():
                if items:
                    lines.append(f"- **[明确错误 - {k}]** 共 {len(items)} 项：")
                    for it in items[:20]:
                        lines.append(f"  - `{it.get('loc')}`: `{it.get('tex') or it.get('sample')}`")
            if warn['suspectedMissingDollar']:
                lines.append(f"- **[疑似项（纯文本说明，用于区分非渲染区如 title 属性）]** 共 {len(warn['suspectedMissingDollar'])} 项：")
                for it in warn['suspectedMissingDollar'][:10]:
                    lines.append(f"  - `{it.get('loc')}`: `{it.get('sample')}`")
            lines.append("")

    report_md = "\n".join(lines)
    os.makedirs(os.path.dirname(REPORT_PATH), exist_ok=True)
    with open(REPORT_PATH, 'w', encoding='utf-8') as f:
        f.write(report_md)

    print(report_md)
    print(f"\n[完成] 检查报告已生成至: {REPORT_PATH}")
    if not all_reg_passed or not all_gates_passed or total_errors > 0:
        sys.exit(1)


if __name__ == '__main__':
    main()
