// ==========================================================================
// 题典网 · A/B 间隔双卷智能组卷、交互试做、支架微调与单文件 HTML 导出引擎 (ABPaperModule)
// 核心架构：
// 1. 混合双轨生成：优先加载高保真精编双卷（如 5.1.2 / 5.2），其余 117 标准小节基于 Pxx 步骤与易错点算法自动组卷（A/B 零重叠）；
// 2. 卷面在线试做与双态预览：支持 A 卷/B 卷切换、教研标注版/学生实印版切换、策略预判、行内填空与卷尾延迟反馈核对；
// 3. 可视化支架微调：支持单题换一题、上下调序、切换角色（热身/完整样例/半成品补全/独立迁移）、编辑步骤挖空与防踩坑决策表；
// 4. 零依赖单文件交互 HTML 导出：自动将 $...$ LaTeX 编译为离线教科书公式排版并内联 Base64 配图，100% 离线跨平台可用。
// ==========================================================================
(function (global) {
  const abTrialState = {
    configSig: '',
    mcqPicks: {},
    blankInputs: {},
    pathPicks: {},
    selfExplainPicks: {},
    confPicks: {},
    remediationOpen: {},
    remediationMcq: {},
    remediationBlank: {},
    remediationBlankChecked: {},
    remediationSubjReveal: {},
    ansOpen: { A: false, B: false }
  };

  let _pendingReplaceCtx = null;
  let _editingCtx = null;

  function escHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function cloneJson(obj) {
    return obj ? JSON.parse(JSON.stringify(obj)) : null;
  }

  function getMathBankMap() {
    const src = (global.__MATH_DATA_SNAPSHOT__ && Array.isArray(global.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
      ? global.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
      : (Array.isArray(global.QUESTION_BANK) ? global.QUESTION_BANK : []);
    return new Map(src.map(q => [q.id, q]));
  }

  function isAbModeActive(sharedOverride = null) {
    const shared = sharedOverride || (typeof state !== 'undefined' ? state.sharedPaperSession : null);
    if (shared) {
      return shared.paperType === 'ab_spaced' && Boolean(shared.abConfig && shared.abConfig.sheets);
    }
    if (typeof isEnglishSubject === 'function' && isEnglishSubject()) return false;
    if (typeof isPhysicsSubject === 'function' && isPhysicsSubject()) return false;
    return Boolean(typeof state !== 'undefined' && state.activeAbConfig && state.activeAbConfig.sheets);
  }

  function getActiveAbConfig(sharedOverride = null) {
    const shared = sharedOverride || (typeof state !== 'undefined' ? state.sharedPaperSession : null);
    if (shared && shared.paperType === 'ab_spaced' && shared.abConfig) {
      return shared.abConfig;
    }
    return (typeof state !== 'undefined' && state.activeAbConfig) ? state.activeAbConfig : null;
  }

  function resetTrialStateIfNeeded(abConfig) {
    const ids = typeof global.extractQuestionIdsFromAbConfig === 'function'
      ? global.extractQuestionIdsFromAbConfig(abConfig)
      : [];
    const sig = `${abConfig?.sectionId || ''}:${ids.join(',')}`;
    if (abTrialState.configSig !== sig) {
      abTrialState.configSig = sig;
      abTrialState.mcqPicks = {};
      abTrialState.blankInputs = {};
      abTrialState.pathPicks = {};
      abTrialState.selfExplainPicks = {};
      abTrialState.confPicks = {};
      abTrialState.remediationOpen = {};
      abTrialState.remediationMcq = {};
      abTrialState.remediationBlank = {};
      abTrialState.remediationBlankChecked = {};
      abTrialState.remediationSubjReveal = {};
      abTrialState.ansOpen = { A: false, B: false };
    }
  }

  function syncItemFeedbackSlotPrefix(it) {
    if (!it || !it.slotCode || !it.feedbackHeadHtml) return;
    const raw = String(it.feedbackHeadHtml);
    if (raw.startsWith(' — ')) {
      it.feedbackHeadHtml = `${it.slotCode}${raw}`;
    } else if (/^[AB]\d+(?=\s*(?:—|[-:：]|（|\())/.test(raw)) {
      it.feedbackHeadHtml = raw.replace(/^[AB]\d+/, it.slotCode);
    }
  }

  function relabelSlotCodes(abConfig) {
    if (!abConfig || !abConfig.sheets) return;
    ['A', 'B'].forEach(sk => {
      const sheet = abConfig.sheets[sk];
      if (!sheet || !Array.isArray(sheet.parts)) return;
      let idx = 1;
      sheet.parts.forEach(part => {
        (part.items || []).forEach(it => {
          it.slotCode = `${sk}${idx++}`;
          syncItemFeedbackSlotPrefix(it);
        });
      });
      const total = idx - 1;
      if (sk === 'A') {
        sheet.tabLabel = `A 卷 · 新授（${total} 题）`;
      } else {
        sheet.tabLabel = `B 卷 · 隔日巩固（${total} 题）`;
      }
    });
  }

  function reconcileWithSelectedIds(options = {}) {
    if (typeof state === 'undefined' || !state.activeAbConfig || !state.activeAbConfig.sheets) return false;
    if ((typeof isEnglishSubject === 'function' && isEnglishSubject()) || (typeof isPhysicsSubject === 'function' && isPhysicsSubject())) {
      return false;
    }
    const selectedArr = [...(state.selectedIds || [])];
    if (selectedArr.length === 0) {
      clearActiveAbConfig();
      return true;
    }
    const selectedSet = new Set(selectedArr);
    let changed = false;

    ['A', 'B'].forEach(sk => {
      const parts = state.activeAbConfig.sheets[sk]?.parts;
      if (!Array.isArray(parts)) return;
      parts.forEach(p => {
        if (!Array.isArray(p.items)) return;
        const beforeLen = p.items.length;
        p.items = p.items.filter(it => it && selectedSet.has(it.questionId));
        if (p.items.length !== beforeLen) changed = true;
      });
    });

    const remainingIds = typeof global.extractQuestionIdsFromAbConfig === 'function'
      ? global.extractQuestionIdsFromAbConfig(state.activeAbConfig)
      : [];
    const remainingSet = new Set(remainingIds);
    const addedIds = selectedArr.filter(id => !remainingSet.has(id));

    if (addedIds.length > 0) {
      const targetSk = state.abActiveSheet === 'B' ? 'B' : 'A';
      let parts = state.activeAbConfig.sheets[targetSk]?.parts;
      if (!Array.isArray(parts) || parts.length === 0) {
        state.activeAbConfig.sheets[targetSk] = state.activeAbConfig.sheets[targetSk] || {};
        state.activeAbConfig.sheets[targetSk].parts = [{
          id: `${targetSk.toLowerCase()}_extra`,
          tone: targetSk === 'B' ? 'emerald' : 'indigo',
          title: '补充选入题目',
          researchSub: '',
          schemaCardHtml: '',
          items: []
        }];
        parts = state.activeAbConfig.sheets[targetSk].parts;
      }
      const lastPart = parts[parts.length - 1];
      lastPart.items = lastPart.items || [];
      const byId = getMathBankMap();
      addedIds.forEach(id => {
        const qObj = byId.get(id);
        const isCalc = qObj && (qObj.type === 'calc' || qObj.typeName === '解答题');
        const fb = qObj ? buildFeedbackFromQuestion('', qObj) : { headHtml: '', bodyHtml: '' };
        lastPart.items.push({
          slotCode: '',
          questionId: id,
          partLabel: '',
          procTag: '',
          role: targetSk === 'B' ? 'extension' : 'transfer',
          badge: targetSk === 'B' ? '' : '补充选入',
          researchBadge: qObj?.difficulty || '',
          writeSpace: isCalc ? { headHtml: '解答过程：', lines: 4 } : null,
          feedbackHeadHtml: fb.headHtml,
          feedbackBodyHtml: fb.bodyHtml
        });
      });
      changed = true;
    }

    const counts = typeof global.countAbConfigSlots === 'function'
      ? global.countAbConfigSlots(state.activeAbConfig)
      : { countA: 1, countB: 1, total: 2 };
    if (counts.total === 0) {
      clearActiveAbConfig();
      return true;
    }

    if (changed) {
      relabelSlotCodes(state.activeAbConfig);
      if (typeof global.saveActiveAbConfigToStorage === 'function') global.saveActiveAbConfigToStorage();
      if (!options.silent && global.MyPapersModule && typeof global.MyPapersModule.syncSaveButtonState === 'function') {
        global.MyPapersModule.syncSaveButtonState();
      }
    }
    return changed;
  }

  function syncWorkspaceFromActiveAbConfig() {
    if (typeof state === 'undefined' || !state.activeAbConfig) return;
    relabelSlotCodes(state.activeAbConfig);
    const ids = typeof global.extractQuestionIdsFromAbConfig === 'function'
      ? global.extractQuestionIdsFromAbConfig(state.activeAbConfig)
      : [];
    state.selectedIds = new Set(ids);
    if (typeof global.saveActiveAbConfigToStorage === 'function') global.saveActiveAbConfigToStorage();
    if (typeof saveBasketToStorage === 'function') saveBasketToStorage();
    if (typeof saveUiPreferences === 'function') saveUiPreferences();
    if (typeof updateStats === 'function') updateStats();
    if (typeof renderBasketDrawer === 'function') renderBasketDrawer();
    if (global.MyPapersModule && typeof global.MyPapersModule.syncSaveButtonState === 'function') {
      global.MyPapersModule.syncSaveButtonState();
    }
  }

  function clearActiveAbConfig() {
    if (typeof state === 'undefined') return;
    if (!state.activeAbConfig) return;
    state.activeAbConfig = null;
    if (typeof global.saveActiveAbConfigToStorage === 'function') global.saveActiveAbConfigToStorage();
  }

  // =========================================================================
  // 答案归一化与行内填空解析
  // =========================================================================
  function splitAcceptedBlankCandidates(acceptedRaw) {
    const out = [];
    String(acceptedRaw || '').split('|').forEach(seg => {
      const trimmed = seg.trim();
      if (!trimmed) return;
      out.push(trimmed);
      // 题库中常见形如 "105^\circ/105度" 或 "x=1或x=2" 的多解分隔（避免误拆 3/2 等代数分数）
      if (/\/(?=[^/]*(?:\\circ|°|度|[\u4e00-\u9fff]))/.test(trimmed) || /(?:\\circ|°|度)\s*\//.test(trimmed)) {
        trimmed.split('/').map(s => s.trim()).filter(Boolean).forEach(s => out.push(s));
      }
    });
    return out;
  }

  function normalizeMathAnswerToken(raw) {
    let s = String(raw || '').trim().replace(/\$/g, '');
    // Strip \text{...}, \mathrm{...}, \mathbf{...} wrappers
    for (let k = 0; k < 3; k++) {
      s = s.replace(/\\(?:text|mathrm|mathbf)\s*\{([^{}]*)\}/g, '$1');
    }
    s = s
      .replace(/\^\s*\{\s*\\circ\s*\}/g, '°')
      .replace(/\^\s*\\circ\b/g, '°')
      .replace(/\\circ\b/g, '°')
      .replace(/度/g, '°')
      .replace(/\\(?:dfrac|tfrac|frac)\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '($1)/($2)')
      .replace(/\\sqrt\s*\{([^{}]+)\}/g, '√($1)')
      .replace(/√\s*(\d+|[a-zA-Z])/g, '√($1)')
      .replace(/\\pi\b/g, 'π')
      .replace(/\\angle\b/g, '∠')
      .replace(/\\triangle\b/g, '△')
      .replace(/\\(?:leq|le)\b/g, '<=')
      .replace(/≤/g, '<=')
      .replace(/\\(?:geq|ge)\b/g, '>=')
      .replace(/≥/g, '>=')
      .replace(/\\(?:neq|ne)\b/g, '!=')
      .replace(/≠/g, '!=')
      .replace(/\\lt\b/g, '<')
      .replace(/\\gt\b/g, '>')
      .replace(/＜/g, '<')
      .replace(/＞/g, '>')
      .replace(/^\(([^()]+)\)\/\(([^()]+)\)$/, '$1/$2')
      .replace(/^-\(([^()]+)\)\/\(([^()]+)\)$/, '-$1/$2')
      .replace(/[−–—－]/g, '-')
      .replace(/[×✕]/g, '*')
      .replace(/\\times\b/g, '*')
      .replace(/\\cdot\b/g, '*')
      .replace(/\s+/g, '')
      .replace(/^\+(?=\d|\()/, '')
      .replace(/[。．.]+$/, '')
      .toLowerCase();
    return s;
  }

  function parseNumericTokenValue(normStr) {
    if (/^-?\d+(?:\.\d+)?$/.test(normStr)) return Number(normStr);
    const fracM = normStr.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if (fracM && Number(fracM[2]) !== 0) return Number(fracM[1]) / Number(fracM[2]);
    return NaN;
  }

  function isBlankAnswerMatch(userInput, acceptedRaw) {
    const cleanUser = normalizeMathAnswerToken(userInput);
    if (!cleanUser) return false;
    const candidates = splitAcceptedBlankCandidates(acceptedRaw);
    if (candidates.length === 0) return true;

    const stripTrailingUnit = (t) => t.replace(/(?:°|cm|mm|m|km|kg|g|s|h|min|元|个|只|人|天|次)$/, '');

    for (const cand of candidates) {
      const cleanCand = normalizeMathAnswerToken(cand);
      if (!cleanCand) continue;
      if (cleanUser === cleanCand) return true;
      // Support x=4 vs 4 when candidate has var=...
      const eqMatch = cleanCand.match(/^[a-z]=(.+)$/);
      if (eqMatch && cleanUser === eqMatch[1]) return true;
      const userEqMatch = cleanUser.match(/^[a-z]=(.+)$/);
      if (userEqMatch && userEqMatch[1] === cleanCand) return true;
      // Numeric equivalence (e.g. 3/2 vs 1.5 vs \frac{3}{2})
      const uNum = parseNumericTokenValue(cleanUser);
      const cNum = parseNumericTokenValue(cleanCand);
      if (Number.isFinite(uNum) && Number.isFinite(cNum) && Math.abs(uNum - cNum) < 1e-9) return true;
      // Unit / degree leniency (e.g. stem or candidate has 40° / 2.2cm and student enters 40 or 40°)
      const uBare = stripTrailingUnit(cleanUser);
      const cBare = stripTrailingUnit(cleanCand);
      if (uBare && uBare === cBare && (uBare !== cleanCand || uBare !== cleanUser)) return true;
    }
    return false;
  }

  // Extract inline images from stem if item doesn't have explicit figureSrc
  function extractStemAndFigure(item, q) {
    let rawStem = (item && item.stemOverrideHtml) ? String(item.stemOverrideHtml) : String((q && q.stem) || '');
    let figSrc = (item && item.figureSrc) ? String(item.figureSrc) : String((q && q.image) || '');
    let figAlt = (item && item.figureAlt) ? String(item.figureAlt) : `${item?.slotCode || ''}配图`;

    if (!figSrc) {
      const imgMatch = rawStem.match(/<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/i);
      if (imgMatch) {
        // Move trailing single figure to side figure card if stem is single-figure
        const allImgs = rawStem.match(/<img\b[^>]*>/gi) || [];
        if (allImgs.length === 1 && !/<table\b/i.test(rawStem)) {
          figSrc = imgMatch[1];
          rawStem = rawStem.replace(/<br\s*\/?>\s*<img\b[^>]*>/i, '').replace(/<img\b[^>]*>/i, '').trim();
        }
      }
    } else if (!item?.stemOverrideHtml) {
      rawStem = rawStem.replace(/<img\b[^>]*>/gi, '').replace(/(?:<br\s*\/?>\s*)+$/, '').trim();
    }

    // If blank question without explicit [[blank:...]], upgrade ______ slots automatically
    if (!item?.stemOverrideHtml && q && (q.type === 'blank' || q.typeName === '填空题') && /_{3,}/.test(rawStem)) {
      const blankMatches = rawStem.match(/_{3,}/g) || [];
      let ansToken = '';
      if (blankMatches.length === 1 && q.answer && !/<br|<table|[；;，,]/i.test(String(q.answer))) {
        ansToken = String(q.answer).replace(/\$/g, '').replace(/[。．.]+$/, '').trim();
      }
      rawStem = rawStem.replace(/_{3,}/g, () => ansToken ? `[[blank:填写答案|${ansToken}]]` : '[[blank:填写答案]]');
    }

    return { stemHtml: rawStem, figureSrc: figSrc, figureAlt: figAlt };
  }

  function extractChoiceAnswerLetter(q) {
    const raw = String((q && q.answer) || '').trim().toUpperCase();
    const m = raw.match(/[A-F]/);
    return m ? m[0] : '';
  }

  function extractOptionBody(optStr, idx) {
    const letter = String.fromCharCode(65 + idx);
    const cleaned = String(optStr || '').trim().replace(/^\s*(?:<[^>]+>\s*)*[A-F]\s*[.．、:：)）]\s*/, '');
    return { letter, body: cleaned };
  }

  // Render text containing $...$ math and [[blank:placeholder|ans1|ans2]] tokens for platform preview
  function renderRichWithBlanksPreview(rawHtml, slotCode, counterRef, reveal) {
    if (!rawHtml) return '';
    // Temporarily replace [[blank...]] with placeholders so formatMathHtml doesn't touch them
    const tokens = [];
    const withPlaceholders = String(rawHtml).replace(/\[\[(blank_wide|blank):([^\]]*)\]\]/g, (_, kind, inner) => {
      const idx = tokens.length;
      tokens.push({ kind, inner });
      return `@@AB_BLANK_${idx}@@`;
    });

    const mathFormatted = typeof global.formatMathHtml === 'function'
      ? global.formatMathHtml(withPlaceholders)
      : withPlaceholders;

    return mathFormatted.replace(/@@AB_BLANK_(\d+)@@/g, (_, idxStr) => {
      const tok = tokens[Number(idxStr)];
      if (!tok) return '';
      const parts = tok.inner.split('|');
      const placeholder = (parts[0] || '').trim() || '填写';
      const accepted = parts.slice(1).join('|').trim();
      const blankNum = ++counterRef.count;
      const blankKey = `${slotCode}_b${blankNum}`;
      const val = abTrialState.blankInputs[blankKey] || '';
      const isWide = tok.kind === 'blank_wide';
      let stateCls = '';
      if (reveal && accepted && val.trim()) {
        stateCls = isBlankAnswerMatch(val, accepted) ? ' is-ok' : ' is-err';
      }
      return `<input type="text" class="ab-blank-input${isWide ? ' is-wide' : ''}${stateCls}" data-ab-blank-key="${escHtml(blankKey)}" data-ab-ans="${escHtml(accepted)}" value="${escHtml(val)}" placeholder="${escHtml(placeholder)}" aria-label="${escHtml(slotCode + '填空' + blankNum)}">`;
    });
  }

  // =========================================================================
  // 117 标准小节智能自动组卷算法 (Algorithmic Dual-Paper Builder)
  // =========================================================================
  function stripHtmlPlain(s) {
    return String(s || '')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // 安全转义数学富文本中的孤立 "<"（如答案 "<" 或 "$AE<AB$" 外的比较符），保留合法 HTML 标签与 $...$ 公式块
  function sanitizeMathRichHtml(raw) {
    if (!raw) return '';
    const allowedTagRe = /^<\/?(?:br|b|strong|i|em|u|sub|sup|span|div|p|table|thead|tbody|tr|th|td|img|code)\b[^>]*>$/i;
    const parts = String(raw).split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
    return parts.map((seg, idx) => {
      if (idx % 2 === 1) return seg;
      return seg.replace(/<[^>]*>|<(?!\s*\/?[a-zA-Z])/g, (m) => {
        if (m.length > 1 && allowedTagRe.test(m)) return m;
        return '&lt;' + m.slice(1);
      });
    }).join('');
  }

  // LaTeX 感知安全截断：绝不在 $...$ 公式内部劈断，自动清理尾部未闭合半边括号/引导词
  function truncateRichMathText(raw, maxVisibleChars = 20) {
    const plain = stripHtmlPlain(raw);
    if (!plain) return '';
    const tokens = plain.match(/\$\$[^$]+\$\$|\$[^$]+\$|[\s\S]/g) || [];
    let out = '';
    let visCount = 0;
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok.startsWith('$') && tok.endsWith('$') && tok.length >= 3) {
        const inner = tok.replace(/^\$+|\$+$/g, '');
        const approxLen = Math.max(2, inner.replace(/\\[a-zA-Z]+/g, 'X').replace(/[{}^_\s]/g, '').length);
        if (visCount > 0 && visCount + approxLen > maxVisibleChars + 8) {
          break;
        }
        out += tok;
        visCount += Math.min(approxLen, 8);
      } else {
        if (visCount >= maxVisibleChars) break;
        if (tok === '$') continue; // Skip stray unmatched dollar sign
        out += tok;
        visCount += 1;
      }
    }
    // Trim dangling trailing example prefixes or unclosed open brackets caused by truncation
    out = out
      .replace(/[（(【「『][^）)】」』]*$/, '')
      .replace(/(?:例如|比如|如将|如把|误将|误把|即把|：|:|，|,|、)\s*$/, '')
      .trim();
    return out || plain.replace(/\$/g, '').slice(0, maxVisibleChars).trim();
  }

  // 将可能含 $LaTeX$ 的纯文本标签安全格式化为 HTML（先转义 HTML，再渲染内联公式）
  function renderEscapedWithMath(text) {
    const escaped = escHtml(text || '');
    return typeof global.formatMathHtml === 'function' ? global.formatMathHtml(escaped) : escaped;
  }

  function cleanSubTypeLabel(subType, fallbackIdx) {
    if (!subType) return `核心考法 ${fallbackIdx}`;
    const raw = String(subType).replace(/^P\d+_(?:G\d+_)?/, '');
    if (/[\u4e00-\u9fff]/.test(raw)) return raw.slice(0, 16);
    const map = {
      identify_equation: '方程概念辨析',
      identify_linear_equation: '一元一次方程识别',
      linear_eq_find_param: '由方程定义求参',
      verify_solution: '方程解的代入检验',
      equality_property_fill: '等式性质变形填空',
      equality_property_check: '等式变形正误判别',
      solve_by_equality_prop: '用等式性质解方程',
      move_and_divide_check: '移项去括号变形辨析',
      move_and_combine: '移项与合并同类项',
      expand_move_solve: '去括号解方程',
      equal_expr_solve: '代数式关系列式求解',
      same_solution_param: '同解与错解反代求参'
    };
    if (map[raw]) return map[raw];
    return `子题型 ${fallbackIdx}`;
  }

  function buildWorkedStepsFromQuestion(q, qpEntry, procCard) {
    const steps = [];
    const parsed = typeof global.parseQuestionAnalysisDetail === 'function'
      ? global.parseQuestionAnalysisDetail(q)
      : { analysis: q?.analysis || '', detail: q?.detail || '' };

    const detailSrc = String(parsed.detail || parsed.analysis || '').trim();
    if (detailSrc && detailSrc !== '略') {
      const rawLines = detailSrc
        .replace(/<table[\s\S]*?<\/table>/gi, '')
        .split(/<br\s*\/?>|\r?\n|；/i)
        .map(l => l.replace(/^【(?:详解|分析|解析)】\s*/, '').trim())
        .filter(l => l && l.length >= 3 && !/<img\b/i.test(l));
      const pickedLines = rawLines.slice(0, 3);
      pickedLines.forEach((ln, idx) => {
        const procStep = procCard && Array.isArray(procCard.steps) && procCard.steps[idx];
        const code = procStep
          ? `步骤 ${idx + 1}`
          : (pickedLines.length === 1 ? '规范示范' : `第 ${idx + 1} 步`);
        steps.push({ code, html: sanitizeMathRichHtml(ln) });
      });
    }

    if (steps.length === 0 && qpEntry && qpEntry.operationSummary) {
      steps.push({ code: '关键思路', html: escHtml(qpEntry.operationSummary) });
    }
    if (steps.length === 0 && q && q.answer) {
      steps.push({ code: '示范结论', html: `标准结果：<b>${sanitizeMathRichHtml(q.answer)}</b>` });
    }
    return steps;
  }

  function buildSelfExplainForWorked(q, qpEntry, procCard, seedIdx = 0) {
    const step0 = procCard && Array.isArray(procCard.steps) && procCard.steps[0] ? procCard.steps[0] : null;
    const pit0 = procCard && Array.isArray(procCard.pitfalls) && procCard.pitfalls[0] ? String(procCard.pitfalls[0]) : '';
    const opSum = qpEntry && qpEntry.operationSummary ? String(qpEntry.operationSummary).split(/[，。；]/)[0].trim() : '';

    let rightOpt = step0
      ? `遵循「${truncateRichMathText(step0.title, 18)}」做等价变形`
      : (opSum ? `紧扣「${truncateRichMathText(opSum, 18)}」规范推进` : '依据定义与等价变形法则逐步推导');

    let wrongOpt = '仅凭表面数字直觉跳步或照抄原符号';
    if (pit0) {
      const pitClause = stripHtmlPlain(pit0.split(/[，。；]|导致/)[0]).replace(/^易错点[:：]?\s*/, '').trim();
      const safePit = truncateRichMathText(pitClause, 22);
      if (safePit.length >= 4) {
        wrongOpt = safePit;
      }
    }

    const ansIndex = (seedIdx % 2 === 1) ? 1 : 0;
    const options = ansIndex === 0 ? [rightOpt, wrongOpt] : [wrongOpt, rightOpt];
    const rawExplain = pit0
      ? `注意：${truncateRichMathText(pit0.split(/。/)[0], 80)}．`
      : (step0 && step0.description ? truncateRichMathText(step0.description.split(/。/)[0], 80) + '．' : '看清每一步变形依据，避免跳步或错符号．');
    const explainHtml = sanitizeMathRichHtml(rawExplain);

    return {
      promptHtml: '关键追问：上述步骤成立的依据是：',
      options,
      ansIndex,
      explainHtml
    };
  }

  // 查找当前小节的跨节先修易混候选真题（优先 Pxx 先修图谱，兜底同章前序小节）
  function findPrerequisiteInterleaveCandidates(sectionId, excludedIdsSet, count = 1) {
    const catSvc = global.CurriculumCatalogService;
    const found = catSvc && typeof catSvc.getSectionById === 'function' ? catSvc.getSectionById(sectionId) : null;
    if (!found) return [];

    const { section, chapter } = found;
    const curProcSet = new Set(section.procedureIds || []);
    const procsAll = Array.isArray(global.PROCEDURAL_KNOWLEDGE) ? global.PROCEDURAL_KNOWLEDGE : [];
    const qProcsAll = Array.isArray(global.QUESTION_PROCEDURES) ? global.QUESTION_PROCEDURES : [];
    const byId = getMathBankMap();
    const excluded = excludedIdsSet instanceof Set ? excludedIdsSet : new Set(excludedIdsSet || []);

    const scoreCandidate = (q) => {
      if (!q || excluded.has(q.id)) return -999;
      let s = 0;
      const isChoice = q.type === 'choice' || q.typeName === '单选题';
      const isBlank = q.type === 'blank' || q.typeName === '填空题';
      if (isChoice) s += 6;
      else if (isBlank) s += 4;
      const rank = typeof global.getQuestionDifficultyRank === 'function' ? global.getQuestionDifficultyRank(q) : 2;
      if (rank === 2 || rank === 3) s += 3;
      if (String(q.stem || '').length <= 160) s += 2;
      return s;
    };

    const results = [];
    const pickedPids = new Set();

    // 路径 1：基于 Pxx prerequisiteProcedureIds 精确跨节抽取先修易混题
    const secProcs = (section.procedureIds || [])
      .map(pid => procsAll.find(p => p && p.id === pid))
      .filter(Boolean);
    const prereqPids = [];
    secProcs.forEach(p => {
      (p.prerequisiteProcedureIds || []).forEach(prePid => {
        if (prePid && !curProcSet.has(prePid) && !prereqPids.includes(prePid)) {
          prereqPids.push(prePid);
        }
      });
    });

    for (const prePid of prereqPids) {
      if (results.length >= count) break;
      const preProc = procsAll.find(p => p && p.id === prePid);
      const cands = qProcsAll
        .filter(e => e && e.procedureId === prePid && !excluded.has(e.questionId) && byId.has(e.questionId))
        .map(e => ({ entry: e, q: byId.get(e.questionId) }))
        .sort((a, b) => scoreCandidate(b.q) - scoreCandidate(a.q));

      if (cands.length > 0 && !pickedPids.has(prePid)) {
        const best = cands[0];
        pickedPids.add(prePid);
        excluded.add(best.q.id);
        const shortName = preProc
          ? truncateRichMathText(preProc.name.replace(/^利用|^运用|^根据/, ''), 12)
          : prePid;
        results.push({
          question: best.q,
          procId: prePid,
          partLabel: best.entry.partId ? String(best.entry.partId) : '',
          prereqShortName: shortName
        });
      }
    }

    // 路径 2：兜底从同章前序标准小节（或同年段前一章末节）抽取易混旧知真题
    if (results.length < count && catSvc && typeof catSvc.getSectionItems === 'function') {
      const catalog = Array.isArray(global.CURRICULUM_CATALOG) ? global.CURRICULUM_CATALOG : [];
      const prevSections = [];
      const secList = (chapter.sections || []).filter(s => !s.fallback);
      const curIdx = secList.findIndex(s => s.id === section.id);
      if (curIdx > 0) {
        for (let i = curIdx - 1; i >= 0; i--) prevSections.push(secList[i]);
      }
      const chIdx = catalog.findIndex(c => c.id === chapter.id);
      if (chIdx > 0 && catalog[chIdx - 1].grade === chapter.grade) {
        const prevChSecs = (catalog[chIdx - 1].sections || []).filter(s => !s.fallback);
        if (prevChSecs.length > 0) prevSections.push(prevChSecs[prevChSecs.length - 1]);
      }

      for (const prevSec of prevSections) {
        if (results.length >= count) break;
        const prevItems = (catSvc.getSectionItems(prevSec.id)?.items || [])
          .filter(it => it && it.question && !excluded.has(it.question.id))
          .sort((a, b) => scoreCandidate(b.question) - scoreCandidate(a.question));
        if (prevItems.length > 0) {
          const picked = prevItems[0];
          excluded.add(picked.question.id);
          const shortTitle = truncateRichMathText(prevSec.title.replace(/^[0-9.–-]+\s*/, ''), 12);
          results.push({
            question: picked.question,
            procId: (picked.procedureIds && picked.procedureIds[0]) || (prevSec.procedureIds && prevSec.procedureIds[0]) || '',
            partLabel: '',
            prereqShortName: shortTitle || '前序旧知'
          });
        }
      }
    }

    return results;
  }

  function injectPrerequisiteItemIntoAbConfig(abConfig, count = 1) {
    if (!abConfig || !abConfig.sheets || !abConfig.sheets.B) return 0;
    const sheetB = abConfig.sheets.B;
    const part1 = Array.isArray(sheetB.parts) && sheetB.parts[0] ? sheetB.parts[0] : null;
    if (!part1 || !Array.isArray(part1.items)) return 0;

    const existingIds = new Set(typeof global.extractQuestionIdsFromAbConfig === 'function'
      ? global.extractQuestionIdsFromAbConfig(abConfig)
      : []);
    const cands = findPrerequisiteInterleaveCandidates(abConfig.sectionId, existingIds, count);
    if (cands.length === 0) return 0;

    if (!Array.isArray(sheetB.strategyOptions)) {
      sheetB.strategyOptions = [];
    }
    let preOpt = sheetB.strategyOptions.find(o => o.id === 'PRE');
    if (!preOpt) {
      const labelSuffix = cands.length === 1 ? truncateRichMathText(cands[0].prereqShortName, 10) : '旧知迁移辨析';
      preOpt = { id: 'PRE', label: `先修旧知（${labelSuffix}）` };
      sheetB.strategyOptions.push(preOpt);
    }

    cands.forEach((cand, idx) => {
      const q = cand.question;
      const isCalc = q.type === 'calc' || q.typeName === '解答题';
      const stratLabel = `先修旧知 · ${cand.prereqShortName}`;
      const fb = buildFeedbackFromQuestion('', q, stratLabel);
      const newItem = {
        slotCode: '',
        questionId: q.id,
        partLabel: cand.partLabel || '',
        procTag: cand.procId || '',
        isPrereqInterleave: true,
        role: 'interleaved',
        badge: '',
        researchBadge: `前序易混 · ${cand.prereqShortName}`,
        strategyAnswer: 'PRE',
        writeSpace: isCalc ? { headHtml: '解答过程：', lines: 3 } : null,
        feedbackHeadHtml: fb.headHtml,
        feedbackBodyHtml: fb.bodyHtml
      };
      // 穿插至交错区中部（避免排在第一题暴露意图），打破连续做题定势
      const insertPos = Math.min(part1.items.length, Math.max(1, 2 + idx * 2));
      part1.items.splice(insertPos, 0, newItem);
    });

    // 更新模块标题中的题数提示（若含“X 题”）
    part1.title = String(part1.title || '').replace(/（\d+\s*题/, `（${part1.items.length} 题`);
    if (sheetB.theoryBanner && Array.isArray(sheetB.theoryBanner.pills)) {
      if (!sheetB.theoryBanner.pills.some(p => /穿插旧知|先修穿插/.test(p.text || ''))) {
        sheetB.theoryBanner.pills.push({ text: `穿插旧知（${cands.length} 题）`, tone: 'indigo' });
      }
    }
    relabelSlotCodes(abConfig);
    return cands.length;
  }

  // 解析题位所属 Pxx 程序性知识编号（支持动态板书直连）
  function resolveSlotProcedureId(item, abConfig) {
    if (item && item.procTag && /^P\d+$/.test(String(item.procTag).trim())) {
      return String(item.procTag).trim();
    }
    const qid = item && item.questionId;
    const qProcs = Array.isArray(global.QUESTION_PROCEDURES) ? global.QUESTION_PROCEDURES : [];
    if (qid && qProcs.length > 0) {
      const hit = qProcs.find(e => e && e.questionId === qid && /^P\d+$/.test(e.procedureId || ''));
      if (hit) return hit.procedureId;
    }
    const catSvc = global.CurriculumCatalogService;
    if (abConfig && abConfig.sectionId && catSvc && typeof catSvc.getSectionById === 'function') {
      const found = catSvc.getSectionById(abConfig.sectionId);
      const pid = found?.section?.procedureIds?.[0];
      if (pid && /^P\d+$/.test(pid)) return pid;
    }
    return '';
  }

  // 评估单道题当前客观作答结果：'correct' | 'wrong' | 'unanswered' | 'subjective'
  function evaluateAbSlotOutcome(item, q, slotCode) {
    if (!item) return 'subjective';
    const isChoice = q && (q.type === 'choice' || q.typeName === '单选题') && Array.isArray(q.options) && q.options.length > 0;
    if (isChoice && item.role !== 'worked') {
      const picked = abTrialState.mcqPicks[slotCode] || '';
      if (!picked) return 'unanswered';
      const ans = extractChoiceAnswerLetter(q);
      return picked === ans ? 'correct' : 'wrong';
    }

    const { stemHtml } = extractStemAndFigure(item, q);
    const combined = [
      stemHtml,
      ...((item.workedBox && item.workedBox.steps) || []).map(s => s.html || '')
    ].join(' ');
    const expectedList = [];
    combined.replace(/\[\[(?:blank_wide|blank):([^\]]*)\]\]/g, (_, inner) => {
      expectedList.push(inner.split('|').slice(1).join('|').trim());
      return '';
    });
    const scoredIndices = expectedList
      .map((acc, idx) => ({ acc, key: `${slotCode}_b${idx + 1}` }))
      .filter(x => Boolean(x.acc));

    if (scoredIndices.length > 0) {
      const filled = scoredIndices.filter(x => String(abTrialState.blankInputs[x.key] || '').trim() !== '');
      if (filled.length === 0) return 'unanswered';
      if (filled.length < scoredIndices.length) return 'wrong';
      const allOk = scoredIndices.every(x => isBlankAnswerMatch(abTrialState.blankInputs[x.key], x.acc));
      return allOk ? 'correct' : 'wrong';
    }

    return 'subjective';
  }

  // 为 B 卷各题匹配 1 道零重叠同程序/同考点靶向补救变式（优先单选或单空可自动判分题）
  function pickRemediationVariantsForSheetB(abConfig, byId) {
    const map = new Map();
    const sheetB = abConfig?.sheets?.B;
    if (!sheetB || !Array.isArray(sheetB.parts)) return map;

    const usedIds = new Set(typeof global.extractQuestionIdsFromAbConfig === 'function'
      ? global.extractQuestionIdsFromAbConfig(abConfig)
      : []);
    const qProcs = Array.isArray(global.QUESTION_PROCEDURES) ? global.QUESTION_PROCEDURES : [];

    const isAutoGradableBlank = (candQ) => {
      if (!candQ || !(candQ.type === 'blank' || candQ.typeName === '填空题')) return false;
      const stem = String(candQ.stem || '');
      const slots = stem.match(/_{3,}/g) || [];
      const ans = String(candQ.answer || '').trim();
      return slots.length <= 1 && ans.length > 0 && ans.length <= 24 && !/<br|<table|[；;，,]/i.test(ans);
    };

    const rankRemQuestion = (candQ) => {
      if (!candQ) return -1;
      const isChoice = (candQ.type === 'choice' || candQ.typeName === '单选题') && Array.isArray(candQ.options) && candQ.options.length > 0;
      if (isChoice) return 3;
      if (isAutoGradableBlank(candQ)) return 2;
      return 1;
    };

    sheetB.parts.forEach(part => {
      (part.items || []).forEach((item, idx) => {
        const slotCode = item.slotCode || `B${idx + 1}`;
        let candidates = [];
        if (typeof global.getSimilarQuestionsFor === 'function' && item.questionId) {
          try {
            candidates = (global.getSimilarQuestionsFor(item.questionId, 12) || [])
              .map(r => r && r.question)
              .filter(candQ => candQ && !usedIds.has(candQ.id));
          } catch (_) {}
        }

        if (candidates.length === 0) {
          const pid = resolveSlotProcedureId(item, abConfig);
          if (pid && qProcs.length > 0) {
            candidates = qProcs
              .filter(e => e && e.procedureId === pid && !usedIds.has(e.questionId) && byId.has(e.questionId))
              .map(e => byId.get(e.questionId));
          }
        }

        if (candidates.length === 0 && abConfig && abConfig.sectionId && global.CurriculumCatalogService) {
          const secItems = global.CurriculumCatalogService.getSectionItems(abConfig.sectionId)?.items || [];
          candidates = secItems
            .map(it => it && it.question)
            .filter(candQ => candQ && !usedIds.has(candQ.id));
        }

        if (candidates.length > 0) {
          candidates.sort((a, b) => rankRemQuestion(b) - rankRemQuestion(a));
          const chosen = candidates[0];
          usedIds.add(chosen.id);
          map.set(slotCode, chosen);
        }
      });
    });

    return map;
  }

  async function openAbEmbeddedProcDemo(procedureId) {
    if (!procedureId) return;
    try {
      if ((!global.ProceduralView || !global._proceduralModulesInitialized) && typeof global.ensureProceduralModulesLoaded === 'function') {
        if (typeof showToast === 'function') showToast(`正在加载 ${procedureId} 动态板书…`, 'info');
        await global.ensureProceduralModulesLoaded();
      }
      if (!(global.PROCEDURAL_DYNAMIC_DEMOS && global.PROCEDURAL_DYNAMIC_DEMOS[procedureId]) && typeof global.loadProceduralDemoById === 'function') {
        await global.loadProceduralDemoById(procedureId);
      }
      if (global.ProceduralView && typeof global.ProceduralView.openFullscreenDemoOverlay === 'function') {
        const opened = global.ProceduralView.openFullscreenDemoOverlay(procedureId);
        if (opened) {
          const backTxt = document.getElementById('procWbFullscreenText');
          if (backTxt) backTxt.textContent = '← 返回双卷（Esc）';
          return;
        }
      }
      if (typeof showToast === 'function') showToast(`${procedureId} 暂无动态演示`, 'info');
    } catch (err) {
      console.error(err);
      if (typeof showToast === 'function') showToast('动态演示加载失败，请重试', 'warn');
    }
  }

  function buildFadedBoxFromQuestion(q, qpEntry, procCard, tone) {
    const hintTitle = (qpEntry && qpEntry.operationSummary)
      ? `【补全步骤】${escHtml(truncateRichMathText(qpEntry.operationSummary.split(/[，。；]/)[0], 26))}：`
      : (procCard && Array.isArray(procCard.steps) && procCard.steps[0]
          ? `【补全步骤】按「${escHtml(truncateRichMathText(procCard.steps[0].title, 18))}」完成推导：`
          : '【补全步骤】先梳理关键变形，再核对结果：');
    const steps = [];
    const ansStr = String((q && q.answer) || '').trim();
    const isChoice = q && (q.type === 'choice' || q.typeName === '单选题');
    const isSimpleAns = !isChoice && ansStr && ansStr.length <= 24 && !/<br|<table|[；;]/i.test(ansStr);
    if (isSimpleAns && (q.type === 'calc' || q.typeName === '解答题')) {
      const cleanAns = ansStr.replace(/\$/g, '').replace(/[。．.]+$/, '').trim();
      steps.push({
        code: '结论',
        html: `最终结果为 [[blank:填结果|${cleanAns}]]．`
      });
    }
    return {
      tone: tone || 'indigo',
      labelHtml: hintTitle,
      steps
    };
  }

  function buildFeedbackFromQuestion(slotCode, q, strategyLabel = '') {
    const isChoice = q && (q.type === 'choice' || q.typeName === '单选题');
    const letter = isChoice ? extractChoiceAnswerLetter(q) : '';
    const rawAns = letter ? `选 ${letter}` : (q?.answer ? String(q.answer).replace(/<br\s*\/?>/gi, '；') : '见解析');
    const ansDisplay = sanitizeMathRichHtml(rawAns);
    const stratSuffix = strategyLabel ? `（策略：${escHtml(strategyLabel)}）` : '';
    const headHtml = `${escHtml(slotCode)} — ${ansDisplay}${stratSuffix}`;

    const parsed = typeof global.parseQuestionAnalysisDetail === 'function'
      ? global.parseQuestionAnalysisDetail(q)
      : { analysis: q?.analysis || '', detail: q?.detail || '' };
    let body = String(parsed.detail || parsed.analysis || '').trim();
    if (!body || body === '略') {
      body = q?.answer ? `参考答案：${sanitizeMathRichHtml(q.answer)}` : '请对照本节核心图式核对每一步符号与变形依据。';
    } else {
      // Keep feedback concise (first 3 lines if overly long, preserving balanced math/HTML)
      const lines = body.split(/<br\s*\/?>|\r?\n/i).map(s => s.trim()).filter(Boolean);
      if (lines.length > 3) {
        body = lines.slice(0, 3).join('<br>');
      }
      body = sanitizeMathRichHtml(body);
    }
    return { headHtml, bodyHtml: body };
  }

  function generateAlgorithmicAbPaper(sectionId, scaleMode = 'standard', opts = {}) {
    const includePrereq = opts.includePrereq !== false;
    const catSvc = global.CurriculumCatalogService;
    const found = catSvc && typeof catSvc.getSectionById === 'function' ? catSvc.getSectionById(sectionId) : null;
    const secData = catSvc && typeof catSvc.getSectionItems === 'function' ? catSvc.getSectionItems(sectionId) : null;
    if (!found || !secData || !Array.isArray(secData.items) || secData.items.length === 0) {
      throw new Error('本节题量不足，暂无法生成双卷');
    }

    const { section, chapter } = found;
    const procsAll = Array.isArray(global.PROCEDURAL_KNOWLEDGE) ? global.PROCEDURAL_KNOWLEDGE : [];
    const qProcsAll = Array.isArray(global.QUESTION_PROCEDURES) ? global.QUESTION_PROCEDURES : [];
    const secProcs = (section.procedureIds || [])
      .map(pid => procsAll.find(p => p && p.id === pid))
      .filter(Boolean);

    const qpByQid = new Map();
    qProcsAll.forEach(entry => {
      if (!entry || !entry.questionId) return;
      if ((section.procedureIds || []).length === 0 || section.procedureIds.includes(entry.procedureId)) {
        if (!qpByQid.has(entry.questionId)) qpByQid.set(entry.questionId, entry);
      }
    });

    const diffRank = (q) => (typeof global.getQuestionDifficultyRank === 'function' ? global.getQuestionDifficultyRank(q) : 3);
    const procItems = secData.items
      .filter(it => it.pedagogyTag === 'procedural_featured' || it.pedagogyTag === 'procedural_bank')
      .sort((a, b) => diffRank(a.question) - diffRank(b.question));
    const compItems = secData.items
      .filter(it => it.pedagogyTag === 'comprehensive')
      .sort((a, b) => diffRank(a.question) - diffRank(b.question));

    const allSorted = [...procItems, ...compItems];
    if (allSorted.length < 4) {
      throw new Error(`「${section.title}」仅 ${allSorted.length} 题，至少需 4 题才能生成双卷`);
    }

    const targetACount = scaleMode === 'compact' ? 6 : Math.min(10, Math.max(5, Math.floor(allSorted.length * 0.55)));
    const targetBInterleave = scaleMode === 'compact' ? 3 : 5;
    const targetBExt = scaleMode === 'compact' ? 2 : 3;

    // Group procedural items into 2 core clusters (either by procedureId or by subType)
    const groupsMap = new Map();
    const sourceForClusters = procItems.length >= 4 ? procItems : allSorted;
    sourceForClusters.forEach((it, idx) => {
      const qp = qpByQid.get(it.question.id);
      let gKey = 'default';
      let gName = section.title.replace(/^[0-9.–-]+\s*/, '');
      let procObj = secProcs[0] || null;
      if (secProcs.length >= 2 && it.procedureIds && it.procedureIds.length > 0) {
        const pid = it.procedureIds[0];
        procObj = secProcs.find(p => p.id === pid) || secProcs[0];
        gKey = `proc:${pid}`;
        gName = procObj ? procObj.name : pid;
      } else if (qp && qp.subType) {
        gKey = `sub:${qp.subType}`;
        gName = cleanSubTypeLabel(qp.subType, groupsMap.size + 1);
      } else {
        gKey = `bucket:${idx % 2}`;
        gName = idx % 2 === 0 ? `${gName} · 核心路径一` : `${gName} · 核心路径二`;
      }
      if (!groupsMap.has(gKey)) {
        groupsMap.set(gKey, { key: gKey, name: gName, proc: procObj, list: [] });
      }
      groupsMap.get(gKey).list.push(it);
    });

    const sortedGroups = [...groupsMap.values()].sort((a, b) => b.list.length - a.list.length);
    const pathAGroup = sortedGroups[0] || { key: 'g1', name: '核心路径 A', proc: secProcs[0] || null, list: sourceForClusters };
    const pathBGroup = sortedGroups[1] || {
      key: 'g2',
      name: truncateRichMathText(secProcs[0]?.steps?.[1]?.title || '变式与逆向应用', 18),
      proc: secProcs[1] || secProcs[0] || null,
      list: []
    };
    // Merge remaining minor groups into Path A / Path B pool for consolidation & interleaving
    const extraGroups = sortedGroups.slice(2);

    const usedIds = new Set();
    const takeFromList = (arr, count, preferPredicate = null) => {
      const out = [];
      if (preferPredicate) {
        for (const it of arr) {
          if (out.length >= count) break;
          if (!usedIds.has(it.question.id) && preferPredicate(it.question)) {
            usedIds.add(it.question.id);
            out.push(it);
          }
        }
      }
      for (const it of arr) {
        if (out.length >= count) break;
        if (!usedIds.has(it.question.id)) {
          usedIds.add(it.question.id);
          out.push(it);
        }
      }
      return out;
    };

    const quotaA1 = scaleMode === 'compact' ? 3 : Math.min(4, Math.ceil(targetACount * 0.45));
    const quotaA2 = pathBGroup.list.length > 0
      ? (scaleMode === 'compact' ? 2 : Math.min(4, Math.floor(targetACount * 0.38)))
      : 0;
    const quotaA3 = Math.max(1, targetACount - quotaA1 - quotaA2);

    const a1Raw = takeFromList(pathAGroup.list, quotaA1);
    const a2Raw = quotaA2 > 0 ? takeFromList(pathBGroup.list, quotaA2) : [];
    const restProcPool = [...extraGroups.flatMap(g => g.list), ...pathAGroup.list, ...pathBGroup.list, ...allSorted];
    const a3Raw = takeFromList(restProcPool, quotaA3);

    const buildPartItems = (rawItems, tone, procCard) => {
      return rawItems.map((it, idx) => {
        const q = it.question;
        const qp = qpByQid.get(q.id);
        const isChoice = q.type === 'choice' || q.typeName === '单选题';
        const isCalc = q.type === 'calc' || q.typeName === '解答题';
        let role = 'transfer';
        let badge = '独立练习';
        let workedBox = null;
        let writeSpace = null;

        if (idx === 0 && rawItems.length >= 3 && isChoice) {
          role = 'warmup';
          badge = '热身';
        } else if ((idx === 0 && !isChoice) || (idx === 1 && rawItems.length >= 2)) {
          if (!rawItems._hasWorked) {
            rawItems._hasWorked = true;
            role = 'worked';
            badge = '例题示范';
            workedBox = {
              tone,
              labelHtml: `【例题示范】`,
              steps: buildWorkedStepsFromQuestion(q, qp, procCard),
              selfExplain: buildSelfExplainForWorked(q, qp, procCard, idx)
            };
          } else if (!rawItems._hasFaded) {
            rawItems._hasFaded = true;
            role = 'faded';
            badge = '步骤补全';
            workedBox = buildFadedBoxFromQuestion(q, qp, procCard, tone);
          }
        } else if (!rawItems._hasFaded && idx === rawItems.length - 2) {
          rawItems._hasFaded = true;
          role = 'faded';
          badge = '步骤补全';
          workedBox = buildFadedBoxFromQuestion(q, qp, procCard, tone);
        }

        if (role === 'transfer' && isCalc) {
          writeSpace = { headHtml: '解答过程：', lines: 4 };
        }
        const fb = buildFeedbackFromQuestion('', q);
        return {
          slotCode: '',
          questionId: q.id,
          partLabel: (qp && qp.partId) ? String(qp.partId) : '',
          procTag: (it.procedureIds && it.procedureIds[0]) || (procCard ? procCard.id : ''),
          role,
          badge,
          researchBadge: qp && qp.subType ? cleanSubTypeLabel(qp.subType, 1) : (q.difficulty || ''),
          workedBox,
          writeSpace,
          feedbackHeadHtml: fb.headHtml,
          feedbackBodyHtml: fb.bodyHtml
        };
      });
    };

    const buildSchemaCardFromProc = (procCard, fallbackTitle) => {
      if (!procCard || !Array.isArray(procCard.steps) || procCard.steps.length === 0) {
        return `<strong>${escHtml(fallbackTitle)}要点：</strong>审清条件与符号限制，按标准步骤变形，最后代入检验。`;
      }
      const stepSummaries = procCard.steps.slice(0, 3).map((s, i) => {
        const num = ['①', '②', '③'][i] || `${i + 1}.`;
        const fml = s.formula ? `（${s.formula}）` : '';
        return `${num} <b>${escHtml(s.title)}</b>${fml}`;
      }).join('；');
      return `<strong>${escHtml(procCard.name)}要点：</strong>${stepSummaries}．`;
    };

    const sheetAParts = [];
    if (a1Raw.length > 0) {
      sheetAParts.push({
        id: 'a_p1',
        tone: 'indigo',
        title: `一、${pathAGroup.name}（${a1Raw.length} 题）`,
        researchSub: '例题示范 → 步骤补全 → 独立练习',
        schemaCardHtml: buildSchemaCardFromProc(pathAGroup.proc, pathAGroup.name),
        items: buildPartItems(a1Raw, 'indigo', pathAGroup.proc)
      });
    }
    if (a2Raw.length > 0) {
      sheetAParts.push({
        id: 'a_p2',
        tone: 'amber',
        title: `二、${pathBGroup.name}（${a2Raw.length} 题）`,
        researchSub: '变式应用与易错辨析',
        schemaCardHtml: pathBGroup.proc !== pathAGroup.proc
          ? buildSchemaCardFromProc(pathBGroup.proc, pathBGroup.name)
          : (pathAGroup.proc?.pitfalls?.[0] ? `<strong>易错提醒：</strong>${pathAGroup.proc.pitfalls[0]}` : ''),
        items: buildPartItems(a2Raw, 'amber', pathBGroup.proc)
      });
    }
    if (a3Raw.length > 0) {
      const pNo = sheetAParts.length === 2 ? '三' : (sheetAParts.length === 1 ? '二' : '一');
      sheetAParts.push({
        id: 'a_p3',
        tone: 'emerald',
        title: `${pNo}、当堂巩固（${a3Raw.length} 题）`,
        researchSub: '综合运用本节方法',
        schemaCardHtml: '',
        items: buildPartItems(a3Raw, 'emerald', secProcs[0] || null)
      });
    }

    // Build Sheet B (0% overlap with Sheet A!)
    const strategyOptions = [
      { id: 'S1', label: truncateRichMathText(pathAGroup.name, 14) },
      { id: 'S2', label: truncateRichMathText(pathBGroup.list.length > 0 ? pathBGroup.name : '逆向求参/变式辨析', 14) },
      { id: 'MIX', label: '多步联用/综合策略' }
    ];

    // Round-robin interleave across groups so adjacent items differ in subType
    const bBuckets = sortedGroups.map((g, gIdx) => ({
      stratId: gIdx === 0 ? 'S1' : (gIdx === 1 ? 'S2' : 'MIX'),
      stratLabel: gIdx === 0 ? strategyOptions[0].label : (gIdx === 1 ? strategyOptions[1].label : strategyOptions[2].label),
      queue: g.list.filter(it => !usedIds.has(it.question.id))
    })).filter(b => b.queue.length > 0);

    const bInterleavedRaw = [];
    let safety = 0;
    while (bInterleavedRaw.length < targetBInterleave && bBuckets.some(b => b.queue.length > 0) && safety++ < 50) {
      for (const bucket of bBuckets) {
        if (bInterleavedRaw.length >= targetBInterleave) break;
        const nextIt = bucket.queue.shift();
        if (nextIt && !usedIds.has(nextIt.question.id)) {
          usedIds.add(nextIt.question.id);
          bInterleavedRaw.push({ it: nextIt, stratId: bucket.stratId, stratLabel: bucket.stratLabel });
        }
      }
    }
    // Top up B Part 1 if procedural buckets ran short
    if (bInterleavedRaw.length < Math.min(3, allSorted.length - usedIds.size)) {
      for (const it of allSorted) {
        if (bInterleavedRaw.length >= targetBInterleave) break;
        if (!usedIds.has(it.question.id)) {
          usedIds.add(it.question.id);
          bInterleavedRaw.push({ it, stratId: 'MIX', stratLabel: strategyOptions[2].label });
        }
      }
    }

    // Sheet B Part 2: Desirable Difficulties (prefer comprehensive, highest difficulty)
    const compCandidates = [
      ...compItems.filter(it => !usedIds.has(it.question.id)).sort((a, b) => diffRank(b.question) - diffRank(a.question)),
      ...allSorted.filter(it => !usedIds.has(it.question.id)).sort((a, b) => diffRank(b.question) - diffRank(a.question))
    ];
    const bExtRaw = [];
    for (const it of compCandidates) {
      if (bExtRaw.length >= targetBExt) break;
      if (!usedIds.has(it.question.id)) {
        usedIds.add(it.question.id);
        bExtRaw.push(it);
      }
    }

    const sheetBParts = [];
    if (bInterleavedRaw.length > 0) {
      sheetBParts.push({
        id: 'b_p1',
        tone: 'amber',
        title: `一、混排辨析（${bInterleavedRaw.length} 题 · 先选思路，再作答）`,
        researchSub: '隐藏分类提示，跨考法混排',
        schemaCardHtml: '',
        items: bInterleavedRaw.map(({ it, stratId, stratLabel }) => {
          const q = it.question;
          const qp = qpByQid.get(q.id);
          const isCalc = q.type === 'calc' || q.typeName === '解答题';
          const fb = buildFeedbackFromQuestion('', q, stratLabel);
          return {
            slotCode: '',
            questionId: q.id,
            partLabel: (qp && qp.partId) ? String(qp.partId) : '',
            procTag: (it.procedureIds && it.procedureIds[0]) || '',
            role: 'interleaved',
            badge: '',
            researchBadge: qp && qp.subType ? cleanSubTypeLabel(qp.subType, 1) : '混排辨析',
            strategyAnswer: stratId,
            writeSpace: isCalc ? { headHtml: '解答过程：', lines: 3 } : null,
            feedbackHeadHtml: fb.headHtml,
            feedbackBodyHtml: fb.bodyHtml
          };
        })
      });
    }

    if (bExtRaw.length > 0) {
      const bExtPartNo = sheetBParts.length > 0 ? '二' : '一';
      sheetBParts.push({
        id: 'b_p2',
        tone: 'emerald',
        title: `${bExtPartNo}、综合拓展（${bExtRaw.length} 题）`,
        researchSub: '情境应用与多考点综合',
        schemaCardHtml: '',
        items: bExtRaw.map(it => {
          const q = it.question;
          const isCalc = q.type === 'calc' || q.typeName === '解答题';
          const fb = buildFeedbackFromQuestion('', q);
          return {
            slotCode: '',
            questionId: q.id,
            partLabel: '',
            procTag: (it.procedureIds && it.procedureIds[0]) || '',
            role: 'extension',
            badge: '',
            researchBadge: `综合拓展 · ${q.difficulty || '中等'}`,
            writeSpace: isCalc ? { headHtml: '解答过程：', lines: 4 } : null,
            feedbackHeadHtml: fb.headHtml,
            feedbackBodyHtml: fb.bodyHtml
          };
        })
      });
    }

    // Build Decision Table from Pxx pitfalls & steps
    const dtRows = [];
    secProcs.forEach(p => {
      (p.pitfalls || []).slice(0, 2).forEach((pit, pIdx) => {
        const pitStr = String(pit);
        // Only split on colon when the colon is NOT inside a $...$ formula and the prefix is a concise title
        let head = '';
        let detail = pitStr;
        const colonMatch = pitStr.match(/^([^$：:]{2,22})[：:]([\s\S]+)$/);
        if (colonMatch) {
          head = colonMatch[1].trim();
          detail = colonMatch[2].trim();
        } else {
          head = `${truncateRichMathText(p.name, 12)}易错点 ${pIdx + 1}`;
        }
        const fixStep = (p.steps && p.steps[pIdx]) ? p.steps[pIdx].title : '严格核对每步符号、限制条件与等价变形依据';
        dtRows.push([`<b>${escHtml(head)}</b>`, sanitizeMathRichHtml(detail), escHtml(fixStep)]);
      });
    });
    if (dtRows.length === 0) {
      dtRows.push(
        [`<b>${escHtml(pathAGroup.name)}</b>`, '基础正向变形与求解', '按标准步骤逐步化简，注意符号与系数限制'],
        [`<b>${escHtml(strategyOptions[1].label)}</b>`, '含参数、逆向或等量关系转化', '先根据已知关系列出等式或代入已知解，再规范求解']
      );
    }

    const cleanSecName = section.title.replace(/^[0-9.–-]+\s*/, '').trim() || section.title;
    const gatePitfall = secProcs[0]?.pitfalls?.[0]
      ? truncateRichMathText(secProcs[0].pitfalls[0], 68)
      : `已熟练掌握「${cleanSecName}」的核心步骤与易错边界`;

    const abConfig = {
      version: 1,
      sectionId: section.id,
      sectionCode: section.code || '',
      kickerLeft: `${chapter.procGrade || chapter.grade}数学 · ${chapter.chapterGroup} ${section.title}`,
      sheets: {
        A: {
          tabLabel: 'A 卷 · 新授',
          kickerRight: 'A 卷 · 新授卷 · 建议 20–25 分钟',
          title: `${cleanSecName}（A 卷：基础立模）`,
          selfEvalText: `自评：□ 已掌握「${cleanSecName}」基本解法`,
          theoryBanner: {
            heading: 'A 卷教研说明（新授示范与梯度练习）',
            bodyHtml: `围绕<b>${escHtml(section.title)}</b>核心方法分块编排，按「例题示范 → 步骤补全 → 独立练习」循序渐进，题目全部选自题典网原库。`,
            pills: [
              { text: `${truncateRichMathText(pathAGroup.name, 16)}（${a1Raw.length} 题）`, tone: 'indigo' },
              ...(a2Raw.length ? [{ text: `${truncateRichMathText(pathBGroup.name, 16)}（${a2Raw.length} 题）`, tone: 'amber' }] : []),
              ...(a3Raw.length ? [{ text: `当堂巩固（${a3Raw.length} 题）`, tone: 'emerald' }] : [])
            ]
          },
          gate0: {
            enabled: true,
            promptHtml: `<strong>基础自测：</strong>若已熟练掌握本节基本解法，且能避开“${sanitizeMathRichHtml(gatePitfall)}”，可直接做 B 卷。`,
            ctaLabel: '直达 B 卷 →'
          },
          parts: sheetAParts,
          bridgeCard: {
            html: `<strong>温故提示：</strong>建议<b>间隔 1–2 天</b>再做 B 卷，检验独立解题能力。`,
            ctaLabel: '前往 B 卷 →'
          },
          decisionTable: null
        },
        B: {
          tabLabel: 'B 卷 · 隔日巩固',
          kickerRight: 'B 卷 · 隔日巩固卷 · 建议 20–25 分钟',
          title: `${cleanSecName}（B 卷：混排辨析与拓展）`,
          selfEvalText: '提示：先选思路，整卷做完再核对答案',
          theoryBanner: {
            heading: 'B 卷教研说明（隔日混练与综合拓展）',
            bodyHtml: `间隔 1–2 天后移除例题提示，将不同考法打乱混排并先做<b>「思路预判」</b>，最后以综合题巩固迁移（与 A 卷零重叠）。`,
            pills: [
              { text: '零例题、无分类提示', tone: 'amber' },
              { text: '混排辨析 + 思路预判', tone: 'indigo' },
              { text: '综合拓展', tone: 'emerald' }
            ]
          },
          strategyOptions,
          parts: sheetBParts,
          decisionTable: {
            headers: ['易错点 / 题型特征', '典型表现', '正确做法'],
            rows: dtRows
          }
        }
      }
    };

    relabelSlotCodes(abConfig);
    // Prefix slotCode in auto-generated feedbackHeadHtml now that slotCodes are assigned
    ['A', 'B'].forEach(sk => {
      (abConfig.sheets[sk].parts || []).forEach(p => {
        (p.items || []).forEach(it => {
          if (it.feedbackHeadHtml && it.feedbackHeadHtml.startsWith(' — ')) {
            it.feedbackHeadHtml = `${it.slotCode}${it.feedbackHeadHtml}`;
          }
        });
      });
    });

    if (includePrereq) {
      const prereqQuota = scaleMode === 'compact' ? 1 : 1;
      injectPrerequisiteItemIntoAbConfig(abConfig, prereqQuota);
    }

    const counts = typeof global.countAbConfigSlots === 'function'
      ? global.countAbConfigSlots(abConfig)
      : { countA: 0, countB: 0 };

    return {
      paperType: 'ab_spaced',
      subject: 'math',
      sectionId: section.id,
      sectionCode: section.code || '',
      grade: chapter.grade || '初一',
      semester: chapter.semester || '上册',
      title: `${chapter.procGrade || chapter.grade} ${section.title} · A/B 间隔双卷`,
      subtitle: `A 卷新授（${counts.countA} 题） + B 卷隔日巩固（${counts.countB} 题）`,
      tags: ['A/B 间隔双卷', '新授+巩固', '智能组卷'],
      questionIds: global.extractQuestionIdsFromAbConfig(abConfig),
      abConfig
    };
  }

  // =========================================================================
  // 智能组卷弹窗 (openGeneratorModal)
  // =========================================================================
  async function ensureAllMathDepsLoaded() {
    const tasks = [];
    if (!global.__MATH_FULL_BANK_LOADED__ && typeof global.ensureFullMathBankLoaded === 'function') {
      tasks.push(global.ensureFullMathBankLoaded());
    }
    if (!global.__MATH_PROCEDURAL_DATA_LOADED__ && typeof global.ensureProceduralDataLoaded === 'function') {
      tasks.push(global.ensureProceduralDataLoaded());
    }
    if (!global.__MATH_EXPLANATIONS_LOADED__ && typeof global.ensureMathExplanationsLoaded === 'function') {
      tasks.push(global.ensureMathExplanationsLoaded());
    }
    if (typeof global.ensureAbSpacedDataLoaded === 'function') {
      tasks.push(global.ensureAbSpacedDataLoaded());
    }
    if (tasks.length > 0) {
      if (typeof showToast === 'function') showToast('正在加载小节题库…', 'info');
      await Promise.all(tasks);
    }
  }

  function detectInitialSectionFromFilter() {
    const cf = String((typeof state !== 'undefined' && state.chapterFilter) || 'all');
    const catalog = Array.isArray(global.CURRICULUM_CATALOG) ? global.CURRICULUM_CATALOG : [];
    if (cf.startsWith('section:')) {
      const sid = cf.slice(8);
      for (const ch of catalog) {
        if (ch.sections.some(s => s.id === sid && !s.fallback)) return { chapterId: ch.id, sectionId: sid };
      }
    }
    if (cf.startsWith('chapgroup:')) {
      const parts = cf.slice(10).split('|');
      const grade = parts[0];
      const title = parts[2] || '';
      const ch = catalog.find(c => c.grade === grade && (c.chapterGroup === title || (c.aliases || []).includes(title)));
      if (ch) {
        const firstSec = ch.sections.find(s => !s.fallback);
        if (firstSec) return { chapterId: ch.id, sectionId: firstSec.id };
      }
    }
    if (cf.startsWith('kp:') && global.GraphData && typeof global.getKpSectionData === 'function') {
      const kpData = global.getKpSectionData(cf.slice(3));
      if (kpData && kpData.pilot && Array.isArray(kpData.pilot.sections)) {
        const firstSec = kpData.pilot.sections.find(s => !s.fallback);
        if (firstSec) return { chapterId: kpData.pilot.id, sectionId: firstSec.id };
      }
    }
    // Default to g7_c5_s1 (5.1 方程与等式的性质) so first-time users immediately see the flagship section
    const defCh = catalog.find(c => c.id === 'g7_c5') || catalog[0];
    const defSec = defCh ? (defCh.sections.find(s => s.id === 'g7_c5_s1') || defCh.sections.find(s => !s.fallback)) : null;
    return {
      chapterId: defCh ? defCh.id : '',
      sectionId: defSec ? defSec.id : ''
    };
  }

  async function openGeneratorModal(preselectSectionId = null) {
    const modal = document.getElementById('abGeneratorModal');
    const bodyEl = document.getElementById('abGeneratorModalBody');
    if (!modal || !bodyEl) return;

    try {
      await ensureAllMathDepsLoaded();
    } catch (err) {
      console.error(err);
      if (typeof showToast === 'function') showToast('加载题库数据失败，请刷新重试', 'warn');
      return;
    }

    if (typeof state !== 'undefined' && state.currentSubject !== 'math' && typeof global.switchSubject === 'function') {
      await global.switchSubject('math', { skipViewRefresh: true, silent: true });
    }

    const catalog = (Array.isArray(global.CURRICULUM_CATALOG) ? global.CURRICULUM_CATALOG : [])
      .filter(ch => Array.isArray(ch.sections) && ch.sections.some(s => !s.fallback));
    const curatedList = Array.isArray(global.AB_SPACED_CURATED_PAPERS) ? global.AB_SPACED_CURATED_PAPERS : [];

    const gradeOrder = ['六年级', '初一', '初二', '初三'];
    const grades = [...new Set(catalog.map(c => c.grade))].sort((a, b) => gradeOrder.indexOf(a) - gradeOrder.indexOf(b));

    let init = detectInitialSectionFromFilter();
    if (preselectSectionId) {
      for (const ch of catalog) {
        if (ch.sections.some(s => s.id === preselectSectionId)) {
          init = { chapterId: ch.id, sectionId: preselectSectionId };
          break;
        }
      }
    }
    const initChap = catalog.find(c => c.id === init.chapterId) || catalog[0];
    let selGrade = initChap ? initChap.grade : (grades[0] || '初一');
    let selChapId = initChap ? initChap.id : '';
    let selSecId = init.sectionId;
    let selTrack = 'curated_first'; // 'curated_first' | 'algo'
    let selScale = 'standard'; // 'standard' | 'compact'
    let selCuratedId = '';
    let selIncludePrereq = !curatedList.some(p => p.sectionId === selSecId);

    const getSecCount = (sid) => {
      if (!sid || !global.CurriculumCatalogService) return 0;
      const d = global.CurriculumCatalogService.getSectionItems(sid);
      return d && d.counts ? (d.counts.all || 0) : 0;
    };
    const isSecReady = (sid) => curatedList.some(p => p.sectionId === sid) || getSecCount(sid) >= 4;

    function renderForm() {
      const chapsForGrade = catalog.filter(c => c.grade === selGrade);
      if (!chapsForGrade.some(c => c.id === selChapId)) {
        selChapId = chapsForGrade[0]?.id || '';
      }
      const activeChap = chapsForGrade.find(c => c.id === selChapId) || chapsForGrade[0];
      const secsForChap = (activeChap?.sections || []).filter(s => !s.fallback);
      if (!secsForChap.some(s => s.id === selSecId)) {
        const firstReady = secsForChap.find(s => isSecReady(s.id));
        selSecId = (firstReady || secsForChap[0])?.id || '';
      }

      const matchedCurated = curatedList.filter(p => p.sectionId === selSecId);
      if (matchedCurated.length > 0 && !matchedCurated.some(p => p.id === selCuratedId)) {
        selCuratedId = matchedCurated[0].id;
      }

      const secStats = (global.CurriculumCatalogService && selSecId)
        ? global.CurriculumCatalogService.getSectionItems(selSecId)
        : null;
      const counts = secStats ? secStats.counts : { all: 0, procedural_featured: 0, procedural_bank: 0, comprehensive: 0 };
      const canGenerateCurrent = (matchedCurated.length > 0 && selTrack === 'curated_first') || counts.all >= 4;

      bodyEl.innerHTML = `
        <div class="space-y-4 text-xs">
          <!-- 1. 年级选择 -->
          <div class="space-y-1.5">
            <label class="font-semibold block" style="color:var(--color-text-main)">1. 选择章节小节</label>
            <div class="grid grid-cols-4 gap-1 apple-seg-track">
              ${grades.map(g => `
                <button type="button" class="ab-gen-grade-btn seg-btn py-1.5 rounded-[8px] font-semibold ${g === selGrade ? 'is-active' : ''}" data-grade="${escHtml(g)}">
                  ${escHtml(g === '初一' ? '七年级' : (g === '初二' ? '八年级' : (g === '初三' ? '九年级' : g)))}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- 2. 章节与标准小节级联 -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1">
              <span style="color:var(--color-text-secondary)">章节</span>
              <select id="abGenChapterSelect" class="tidian-select w-full py-2 text-xs font-medium">
                ${chapsForGrade.map(c => `<option value="${escHtml(c.id)}" ${c.id === selChapId ? 'selected' : ''}>${escHtml(c.chapterGroup)}（${escHtml(c.semester)}）</option>`).join('')}
              </select>
            </div>
            <div class="space-y-1">
              <span style="color:var(--color-text-secondary)">小节</span>
              <select id="abGenSectionSelect" class="tidian-select w-full py-2 text-xs font-medium">
                ${secsForChap.map(s => {
                  const hasCur = curatedList.some(p => p.sectionId === s.id);
                  const sCnt = getSecCount(s.id);
                  const lowTag = (!hasCur && sCnt < 4) ? `（仅 ${sCnt} 题）` : '';
                  return `<option value="${escHtml(s.id)}" ${s.id === selSecId ? 'selected' : ''}>${escHtml(s.title)}${hasCur ? ' ★精编' : lowTag}</option>`;
                }).join('')}
              </select>
            </div>
          </div>

          <!-- 本节题池统计面板 -->
          <div class="p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2" style="background:var(--color-subtle-bg);border-color:var(--color-border-light)">
            <div class="space-y-0.5">
              <div class="font-semibold" style="color:var(--color-text-main)">本节共 <span class="text-[#0071E3]">${counts.all}</span> 题</div>
              <div style="color:var(--color-text-secondary)">
                精选 <b>${counts.procedural_featured}</b> · 扩充 <b>${counts.procedural_bank}</b> · 拓展 <b>${counts.comprehensive}</b>
              </div>
            </div>
            <span class="px-2.5 py-1 rounded-full font-semibold text-[11px] bg-[#E8F2FF] text-[#0071E3]">A/B 零重叠</span>
          </div>

          <!-- 3. 混合双轨模式选择 -->
          ${matchedCurated.length > 0 ? `
            <div class="p-3.5 rounded-xl border space-y-2.5" style="background:var(--color-primary-bg);border-color:var(--color-primary-border)">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold text-[#0071E3]">★ 内置精编双卷</span>
                <span class="text-[11px]" style="color:var(--color-text-secondary)">含例题示范、步骤填空与易错总结表</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button type="button" class="ab-gen-track-btn text-left p-2.5 rounded-lg border transition ${selTrack === 'curated_first' ? 'border-[#0071E3] ring-1 ring-[#0071E3]' : ''}" style="background:var(--color-card-bg);border-color:${selTrack === 'curated_first' ? '#0071E3' : 'var(--color-border)'}" data-track="curated_first">
                  <div class="font-semibold" style="color:var(--color-text-main)">使用精编卷（推荐）</div>
                  <div class="text-[11px] mt-0.5" style="color:var(--color-text-secondary)">${escHtml((matchedCurated.find(p => p.id === selCuratedId) || matchedCurated[0]).title)}</div>
                </button>
                <button type="button" class="ab-gen-track-btn text-left p-2.5 rounded-lg border transition ${selTrack === 'algo' ? 'border-[#0071E3] ring-1 ring-[#0071E3]' : ''}" style="background:var(--color-card-bg);border-color:${selTrack === 'algo' ? '#0071E3' : 'var(--color-border)'}" data-track="algo">
                  <div class="font-semibold" style="color:var(--color-text-main)">自动重新抽题</div>
                  <div class="text-[11px] mt-0.5" style="color:var(--color-text-secondary)">从本节 ${counts.all} 题自动生成新双卷</div>
                </button>
              </div>
              ${matchedCurated.length > 1 && selTrack === 'curated_first' ? `
                <div class="pt-1 flex flex-wrap items-center gap-1.5">
                  <span class="text-[11px]" style="color:var(--color-text-secondary)">选择课时：</span>
                  ${matchedCurated.map(cp => `
                    <button type="button" class="ab-gen-curated-id-btn px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition" style="background:var(--color-card-bg);border-color:${cp.id === selCuratedId ? '#0071E3' : 'var(--color-border)'};color:${cp.id === selCuratedId ? '#0071E3' : 'var(--color-text-main)'}" data-curated-id="${escHtml(cp.id)}">${escHtml(cp.title.replace(/^.*?30\.1\.2\s*/, ''))}</button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- 4. 算法题量配比（仅算法轨道显示） -->
          <div class="${matchedCurated.length > 0 && selTrack === 'curated_first' ? 'hidden' : ''} space-y-1.5">
            <label class="font-semibold block" style="color:var(--color-text-main)">2. 题量配置</label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button type="button" class="ab-gen-scale-btn text-left p-3 rounded-xl border transition" style="background:var(--color-card-bg);border-color:${selScale === 'standard' ? '#0071E3' : 'var(--color-border)'}" data-scale="standard">
                <div class="font-semibold flex items-center justify-between" style="color:var(--color-text-main)">
                  <span>标准版（推荐）</span>
                  ${selScale === 'standard' ? '<span class="text-[#0071E3]">✓</span>' : ''}
                </div>
                <div class="text-[11px] mt-1" style="color:var(--color-text-secondary)">A 卷 8–10 题（新授示范） + B 卷 6–8 题（混排巩固 + 拓展）</div>
              </button>
              <button type="button" class="ab-gen-scale-btn text-left p-3 rounded-xl border transition" style="background:var(--color-card-bg);border-color:${selScale === 'compact' ? '#0071E3' : 'var(--color-border)'}" data-scale="compact">
                <div class="font-semibold flex items-center justify-between" style="color:var(--color-text-main)">
                  <span>精简版（约 15 分钟）</span>
                  ${selScale === 'compact' ? '<span class="text-[#0071E3]">✓</span>' : ''}
                </div>
                <div class="text-[11px] mt-1" style="color:var(--color-text-secondary)">A 卷 6 题 + B 卷 5 题，适合随堂小测</div>
              </button>
            </div>
          </div>

          <!-- 5. 认知科学增强：跨节先修易混穿插 -->
          <label class="p-3 rounded-xl border flex items-start justify-between gap-3 cursor-pointer transition" style="background:var(--color-subtle-bg);border-color:${selIncludePrereq ? '#0071E3' : 'var(--color-border-light)'}">
            <div class="space-y-0.5">
              <div class="font-semibold flex items-center gap-1.5" style="color:var(--color-text-main)">
                <span>穿插 1 道前序易混题</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#E8F2FF] text-[#0071E3]">防定势</span>
              </div>
              <div class="text-[11px]" style="color:var(--color-text-secondary)">在 B 卷混入 1 道前序旧知真题，避免盲套新公式。</div>
            </div>
            <input id="abGenIncludePrereq" type="checkbox" class="mt-1 h-4 w-4 accent-[#0071E3] shrink-0" ${selIncludePrereq ? 'checked' : ''}>
          </label>
        </div>
      `;

      const summaryEl = document.getElementById('abGeneratorModalSummary');
      const confirmBtnEl = document.getElementById('btnConfirmAbGenerate');
      if (confirmBtnEl) {
        confirmBtnEl.disabled = !canGenerateCurrent;
        confirmBtnEl.classList.toggle('opacity-50', !canGenerateCurrent);
        confirmBtnEl.classList.toggle('cursor-not-allowed', !canGenerateCurrent);
      }
      if (summaryEl) {
        if (!canGenerateCurrent) {
          summaryEl.textContent = `本节仅 ${counts.all} 题（至少需 4 题），请换其他小节`;
        } else if (matchedCurated.length > 0 && selTrack === 'curated_first') {
          summaryEl.textContent = '载入精编双卷，生成后可换题或编辑';
        } else {
          summaryEl.textContent = '自动生成双卷，生成后可换题或编辑';
        }
      }

      bodyEl.querySelectorAll('.ab-gen-grade-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          selGrade = btn.getAttribute('data-grade') || '初一';
          renderForm();
        });
      });
      bodyEl.querySelector('#abGenChapterSelect')?.addEventListener('change', e => {
        selChapId = e.target.value;
        renderForm();
      });
      bodyEl.querySelector('#abGenSectionSelect')?.addEventListener('change', e => {
        selSecId = e.target.value;
        selTrack = 'curated_first';
        selIncludePrereq = !curatedList.some(p => p.sectionId === selSecId);
        renderForm();
      });
      bodyEl.querySelectorAll('.ab-gen-track-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          selTrack = btn.getAttribute('data-track') || 'curated_first';
          selIncludePrereq = selTrack === 'algo';
          renderForm();
        });
      });
      bodyEl.querySelectorAll('.ab-gen-curated-id-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          selCuratedId = btn.getAttribute('data-curated-id') || '';
          renderForm();
        });
      });
      bodyEl.querySelectorAll('.ab-gen-scale-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          selScale = btn.getAttribute('data-scale') || 'standard';
          renderForm();
        });
      });
      bodyEl.querySelector('#abGenIncludePrereq')?.addEventListener('change', e => {
        selIncludePrereq = Boolean(e.target.checked);
        renderForm();
      });
    }

    renderForm();
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    const confirmBtn = document.getElementById('btnConfirmAbGenerate');
    if (confirmBtn) {
      confirmBtn.onclick = () => {
        try {
          const matchedCurated = curatedList.find(p => p.id === selCuratedId && p.sectionId === selSecId)
            || curatedList.find(p => p.sectionId === selSecId);
          let generatedPaper = null;
          if (matchedCurated && selTrack === 'curated_first') {
            generatedPaper = cloneJson(matchedCurated);
            if (selIncludePrereq) {
              const added = injectPrerequisiteItemIntoAbConfig(generatedPaper.abConfig, 1);
              if (added > 0 && typeof global.extractQuestionIdsFromAbConfig === 'function') {
                generatedPaper.questionIds = global.extractQuestionIdsFromAbConfig(generatedPaper.abConfig);
                const c = typeof global.countAbConfigSlots === 'function' ? global.countAbConfigSlots(generatedPaper.abConfig) : null;
                if (c) {
                  generatedPaper.subtitle = `A 卷新授（${c.countA} 题） + B 卷隔日巩固（${c.countB} 题）`;
                }
              }
            }
          } else {
            generatedPaper = generateAlgorithmicAbPaper(selSecId, selScale, { includePrereq: selIncludePrereq });
          }
          applyGeneratedAbPaper(generatedPaper);
          closeGeneratorModal();
        } catch (err) {
          if (typeof showToast === 'function') showToast(err.message || '生成双卷失败', 'warn');
        }
      };
    }
  }

  function closeGeneratorModal() {
    const modal = document.getElementById('abGeneratorModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function applyGeneratedAbPaper(paperObj) {
    if (!paperObj || !paperObj.abConfig) return;
    state.activePaperId = (paperObj.sourceType === 'featured' || paperObj.sourceType === 'shared') ? null : (paperObj.id || null);
    state.paperTitle = paperObj.title || 'A/B 间隔双卷';
    state.paperSubtitle = paperObj.subtitle || '';
    state.activeAbConfig = cloneJson(paperObj.abConfig);
    state.abActiveSheet = 'A';
    abTrialState.configSig = '';
    syncWorkspaceFromActiveAbConfig();
    if (typeof switchView === 'function') {
      switchView('paper');
    } else if (typeof renderPaper === 'function') {
      renderPaper();
    }
    if (typeof showToast === 'function') {
      showToast(`已生成「${state.paperTitle}」`, 'success');
    }
  }

  // =========================================================================
  // 预览页双卷画布渲染与试做交互 (renderInPaperPreview)
  // =========================================================================
  function renderSingleSheetHtml(abConfig, sheetKey, opts = {}) {
    const sheet = abConfig?.sheets?.[sheetKey];
    if (!sheet) return '';
    const { isShared = false, isResearch = true, byId = getMathBankMap(), isActive = true } = opts;
    const isB = sheetKey === 'B';
    const reveal = Boolean(abTrialState.ansOpen[sheetKey]);
    const strategyOptions = Array.isArray(sheet.strategyOptions) ? sheet.strategyOptions : [];

    // Theory Banner
    const tb = sheet.theoryBanner;
    const bannerHtml = (tb && (tb.heading || tb.bodyHtml)) ? `
      <div class="ab-theory-banner${isB ? ' is-amber' : ''} ab-research-only group/banner relative">
        ${!isShared ? `<button type="button" class="ab-inline-edit-btn no-print" data-ab-edit-sheet="${sheetKey}" title="编辑本卷标题与教研说明">✏️ 编辑卷头</button>` : ''}
        <div class="ab-theory-head">${escHtml(tb.heading || '')}</div>
        <div class="ab-theory-body">${typeof global.formatMathHtml === 'function' ? global.formatMathHtml(tb.bodyHtml || '') : (tb.bodyHtml || '')}</div>
        ${Array.isArray(tb.pills) && tb.pills.length > 0 ? `
          <div class="ab-theory-pills">
            ${tb.pills.map(p => `<span class="ab-pill is-${escHtml(p.tone || 'indigo')}">${renderEscapedWithMath(p.text || '')}</span>`).join('')}
          </div>
        ` : ''}
      </div>
    ` : '';

    // Exam Header
    const headerHtml = `
      <div class="ab-exam-header group/hdr relative">
        <div class="ab-exam-kicker">
          <span>${escHtml(abConfig.kickerLeft || '')}</span>
          <span>${escHtml(sheet.kickerRight || '')}</span>
        </div>
        <h2 class="ab-exam-title">${escHtml(sheet.title || '')}</h2>
        <div class="ab-exam-meta-row">
          <span>班级：<span class="ab-meta-line"></span></span>
          <span>姓名：<span class="ab-meta-line"></span></span>
          ${isB
            ? `<span>距 A 卷间隔：<span class="ab-meta-line" style="min-width:44px"></span>天</span>`
            : `<span>日期：<span class="ab-meta-line"></span></span>`}
          <span>${escHtml(sheet.selfEvalText || '')}</span>
        </div>
      </div>
    `;

    // Gate 0 Strip (Sheet A)
    const gateHtml = (!isB && sheet.gate0 && sheet.gate0.enabled && sheet.gate0.promptHtml) ? `
      <div class="ab-gate-strip no-print-student">
        <div class="ab-gate-text">${typeof global.formatMathHtml === 'function' ? global.formatMathHtml(sheet.gate0.promptHtml) : sheet.gate0.promptHtml}</div>
        <button type="button" class="ab-gate-btn no-print" data-ab-goto-sheet="B">${escHtml(sheet.gate0.ctaLabel || '直达 B 卷 →')}</button>
      </div>
    ` : '';

    // Parts & Question Cards
    let mcqTotal = 0;
    let mcqAnswered = 0;
    let mcqCorrect = 0;
    let blankScoredTotal = 0;
    let blankScoredFilled = 0;
    let blankScoredOk = 0;
    let pathTotal = 0;
    let pathHit = 0;
    let confCount = 0;
    let blindSpotCount = 0;
    let fragileCount = 0;

    const remediationMap = isB ? pickRemediationVariantsForSheetB(abConfig, byId) : new Map();
    const fmtMath = (h) => (typeof global.formatMathHtml === 'function' ? global.formatMathHtml(h || '') : (h || ''));

    const buildConfGroupHtml = (slotCode) => {
      const confVal = abTrialState.confPicks[slotCode] || '';
      return `
        <span class="ab-conf-group no-print" data-ab-conf-slot="${escHtml(slotCode)}" title="标记作答把握度，核对时自动提示易错盲区">
          <span class="ab-conf-label">把握：</span>
          <button type="button" class="ab-conf-btn${confVal === 'sure' ? ' is-sure' : ''}" data-ab-conf-val="sure">笃定</button>
          <button type="button" class="ab-conf-btn${confVal === 'unsure' ? ' is-unsure' : ''}" data-ab-conf-val="unsure">犹豫</button>
        </span>
      `;
    };

    const buildRemediationCardHtml = (slotCode, remQ, procId) => {
      if (!remQ) return '';
      const remExt = extractStemAndFigure(null, remQ);
      const isRemChoice = (remQ.type === 'choice' || remQ.typeName === '单选题') && Array.isArray(remQ.options) && remQ.options.length > 0;
      const cleanRemAns = String(remQ.answer || '').replace(/\$/g, '').replace(/[。．.]+$/, '').trim();
      const isRemAutoBlank = !isRemChoice && (remQ.type === 'blank' || remQ.typeName === '填空题')
        && cleanRemAns.length > 0 && cleanRemAns.length <= 24 && !/<br|<table|[；;，,]/i.test(cleanRemAns);
      // 移除自动升级出的 [[blank:...]] 占位符以便在补救卡内单独渲染受控输入框或题干
      const plainRemStem = String(remQ.stem || '').replace(/<img\b[^>]*>/gi, '').trim();

      let remPassed = null; // true | false | null
      let controlHtml = '';

      if (isRemChoice) {
        const remAnsLetter = extractChoiceAnswerLetter(remQ);
        const remPick = abTrialState.remediationMcq[slotCode] || '';
        if (remPick) remPassed = (remPick === remAnsLetter);
        const gridColCls = (typeof global.getQuestionOptionsGridClass === 'function' && global.getQuestionOptionsGridClass(remQ.options) === 'is-cols-1')
          ? ' is-single-col'
          : '';
        controlHtml = `
          <div class="ab-opt-grid${gridColCls}" data-ab-rem-mcq="${escHtml(slotCode)}" data-ab-ans="${escHtml(remAnsLetter)}">
            ${remQ.options.map((optStr, oIdx) => {
              const { letter, body } = extractOptionBody(optStr, oIdx);
              let cls = 'ab-opt-btn';
              if (remPick) {
                if (letter === remAnsLetter) cls += ' is-correct';
                else if (letter === remPick) cls += ' is-wrong';
              }
              return `<button type="button" class="${cls}" data-ab-opt-val="${escHtml(letter)}">${escHtml(letter)}. ${fmtMath(body)}</button>`;
            }).join('')}
          </div>
        `;
      } else if (isRemAutoBlank) {
        const remVal = abTrialState.remediationBlank[slotCode] || '';
        const checked = Boolean(abTrialState.remediationBlankChecked[slotCode]);
        if (checked && remVal.trim()) {
          remPassed = isBlankAnswerMatch(remVal, cleanRemAns);
        }
        const inpCls = remPassed === true ? ' is-ok' : (remPassed === false ? ' is-err' : '');
        controlHtml = `
          <div class="ab-rem-blank-row">
            <input type="text" class="ab-blank-input is-wide${inpCls}" data-ab-rem-blank-inp="${escHtml(slotCode)}" value="${escHtml(remVal)}" placeholder="输入答案">
            <button type="button" class="ab-rem-check-btn" data-ab-rem-blank-check="${escHtml(slotCode)}">核对</button>
          </div>
        `;
      } else {
        const subjShown = Boolean(abTrialState.remediationSubjReveal[slotCode]);
        controlHtml = `
          <div class="ab-rem-blank-row">
            <button type="button" class="ab-rem-check-btn" data-ab-rem-subj-btn="${escHtml(slotCode)}">${subjShown ? '收起答案' : '查看答案'}</button>
          </div>
        `;
        if (subjShown) remPassed = true;
      }

      const remFb = buildFeedbackFromQuestion('巩固题', remQ);
      const showRemExp = remPassed !== null;
      const statusHtml = remPassed === true
        ? '<span class="ab-rem-status is-pass">✓ 回答正确</span>'
        : (remPassed === false ? '<span class="ab-rem-status is-retry">✗ 答案有误，请看解析</span>' : '<span>再练 1 道同类题巩固</span>');

      return `
        <div class="ab-rem-card no-print">
          <div class="ab-rem-kicker">
            <span>🎯 同类巩固题（${procId ? `${escHtml(procId)} · ` : ''}${escHtml(remQ.id)}）</span>
            ${statusHtml}
          </div>
          <div class="${remExt.figureSrc ? 'ab-q-body-grid' : ''}">
            <div class="ab-q-text">
              <div class="ab-q-stem">${fmtMath(plainRemStem)}</div>
              ${controlHtml}
            </div>
            ${remExt.figureSrc ? `<div class="ab-q-fig"><img src="${escHtml(remExt.figureSrc)}" alt="巩固题配图"></div>` : ''}
          </div>
          ${showRemExp ? `<div class="ab-rem-exp"><b>解析：</b>${fmtMath(remFb.headHtml.replace(/^巩固题\s*—\s*/, ''))}．${fmtMath(remFb.bodyHtml)}</div>` : ''}
        </div>
      `;
    };

    const feedbackItemsHtml = [];

    const partsHtml = (sheet.parts || []).map((part, partIdx) => {
      const tone = part.tone || (isB ? 'amber' : 'indigo');
      const schemaHtml = part.schemaCardHtml ? `
        <div class="ab-schema-card is-${escHtml(tone)}">
          ${fmtMath(part.schemaCardHtml)}
        </div>
      ` : '';

      const cardsHtml = (part.items || []).map((item, itemIdx) => {
        const q = byId.get(item.questionId) || null;
        const slotCode = item.slotCode || `${sheetKey}${itemIdx + 1}`;
        const counterRef = { count: 0 };
        const { stemHtml, figureSrc, figureAlt } = extractStemAndFigure(item, q);
        const renderedStem = renderRichWithBlanksPreview(stemHtml, slotCode, counterRef, reveal);

        // Path Gate (Sheet B Strategy Prediction + Same-row Right-aligned Confidence Calibration)
        let pathGateHtml = '';
        const hasPathGate = Boolean(isB && item.strategyAnswer && strategyOptions.length > 0);
        if (hasPathGate) {
          pathTotal++;
          const pickedPath = abTrialState.pathPicks[slotCode] || '';
          if (pickedPath && pickedPath === item.strategyAnswer) pathHit++;
          pathGateHtml = `
            <div class="ab-path-gate" data-ab-path-slot="${escHtml(slotCode)}">
              <span class="ab-path-label">思路预判：</span>
              ${strategyOptions.map(opt => {
                let cls = 'ab-path-chip';
                if (!reveal) {
                  if (pickedPath === opt.id) cls += ' is-picked';
                } else {
                  if (opt.id === item.strategyAnswer) cls += ' is-hit';
                  else if (pickedPath === opt.id && pickedPath !== item.strategyAnswer) cls += ' is-miss';
                }
                return `<button type="button" class="${cls}" data-ab-path-val="${escHtml(opt.id)}">${renderEscapedWithMath(opt.label)}</button>`;
              }).join('')}
              ${buildConfGroupHtml(slotCode)}
            </div>
          `;
        }

        // Options (for MCQ questions when role !== 'worked')
        let optsHtml = '';
        const isChoice = q && (q.type === 'choice' || q.typeName === '单选题') && Array.isArray(q.options) && q.options.length > 0;
        if (isChoice && item.role !== 'worked') {
          mcqTotal++;
          const correctLetter = extractChoiceAnswerLetter(q);
          const pickedLetter = abTrialState.mcqPicks[slotCode] || '';
          if (pickedLetter) mcqAnswered++;
          if (pickedLetter && pickedLetter === correctLetter) mcqCorrect++;

          const gridColCls = (typeof global.getQuestionOptionsGridClass === 'function' && global.getQuestionOptionsGridClass(q.options) === 'is-cols-1')
            ? ' is-single-col'
            : '';

          optsHtml = `
            <div class="ab-opt-grid${gridColCls}" data-ab-mcq-slot="${escHtml(slotCode)}" data-ab-ans="${escHtml(correctLetter)}">
              ${q.options.map((optStr, oIdx) => {
                const { letter, body } = extractOptionBody(optStr, oIdx);
                let btnCls = 'ab-opt-btn';
                if (!reveal) {
                  if (pickedLetter === letter) btnCls += ' is-selected';
                } else {
                  if (letter === correctLetter) btnCls += ' is-correct';
                  else if (pickedLetter === letter && pickedLetter !== correctLetter) btnCls += ' is-wrong';
                }
                return `<button type="button" class="${btnCls}" data-ab-opt-val="${escHtml(letter)}">${escHtml(letter)}. ${fmtMath(body)}</button>`;
              }).join('')}
            </div>
          `;
        }

        // Worked Example / Faded Completion Box (+ Optional Bottom-Row Self-Explanation Micro-Prompt)
        let workedHtml = '';
        if (item.workedBox && (item.workedBox.labelHtml || (item.workedBox.steps && item.workedBox.steps.length > 0) || item.workedBox.selfExplain)) {
          const wbTone = item.workedBox.tone || tone;
          const wbLabel = item.workedBox.labelHtml
            ? `<div class="ab-worked-label">${fmtMath(item.workedBox.labelHtml)}</div>`
            : '';
          const wbSteps = (item.workedBox.steps || []).map(st => `
            <div class="ab-step-row">
              ${st.code ? `<span class="ab-step-code">${escHtml(st.code)}</span>` : ''}
              <span class="ab-step-content">${renderRichWithBlanksPreview(st.html || '', slotCode, counterRef, reveal)}</span>
            </div>
          `).join('');

          let seHtml = '';
          const se = item.workedBox.selfExplain;
          if (se && se.promptHtml && Array.isArray(se.options) && se.options.length >= 2) {
            const seAns = Number(se.ansIndex) === 1 ? 1 : 0;
            const sePick = abTrialState.selfExplainPicks[slotCode];
            const hasPickedSe = sePick === 0 || sePick === 1;
            const isSeHit = hasPickedSe && sePick === seAns;
            seHtml = `
              <div class="ab-self-explain" data-ab-se-slot="${escHtml(slotCode)}" data-ab-se-ans="${seAns}">
                <div class="ab-se-row">
                  <span class="ab-se-prompt">💡 ${fmtMath(se.promptHtml)}</span>
                  <div class="ab-se-opts">
                    ${se.options.slice(0, 2).map((optTxt, oIdx) => {
                      let chipCls = 'ab-se-chip';
                      if (hasPickedSe) {
                        if (oIdx === sePick) chipCls += isSeHit ? ' is-hit' : ' is-miss';
                        else if (oIdx === seAns) chipCls += ' is-ans';
                      }
                      return `<button type="button" class="${chipCls}" data-ab-se-idx="${oIdx}">${fmtMath(optTxt)}</button>`;
                    }).join('')}
                  </div>
                </div>
                ${hasPickedSe && se.explainHtml ? `
                  <div class="ab-se-explain${isSeHit ? '' : ' is-miss'}">${isSeHit ? '✓ ' : '✗ '}${fmtMath(se.explainHtml)}</div>
                ` : ''}
              </div>
            `;
          }

          workedHtml = `
            <div class="ab-worked-box is-${escHtml(wbTone)}">
              ${wbLabel}
              ${wbSteps}
              ${seHtml}
            </div>
          `;
        }

        // Ruled Writing Space
        let writeSpaceHtml = '';
        if (item.writeSpace && Number(item.writeSpace.lines) > 0) {
          const lineCount = Math.min(10, Math.max(1, Number(item.writeSpace.lines) || 3));
          const head = item.writeSpace.headHtml
            ? `<div class="ab-write-head">${fmtMath(item.writeSpace.headHtml)}</div>`
            : '';
          writeSpaceHtml = `
            <div class="ab-write-space">
              ${head}
              ${Array.from({ length: lineCount }, () => '<div class="ab-ruled-line"></div>').join('')}
            </div>
          `;
        }

        // ID tag & floating teacher action bar
        const idLabel = `${item.questionId}${item.partLabel || ''}${item.procTag ? ` · ${item.procTag}` : ''}`;
        const isFirstInPart = itemIdx === 0;
        const isLastInPart = itemIdx === (part.items.length - 1);
        const actionBarHtml = isShared ? `
          <div data-html2canvas-ignore="true" class="paper-q-action-bar no-print opacity-0 pointer-events-none group-hover/qcard:opacity-100 group-hover/qcard:pointer-events-auto transition-opacity absolute -top-3 right-3 z-20 inline-flex items-center gap-0.5">
            <button type="button" class="paper-q-act-btn ab-btn-q-spotlight" data-qid="${escHtml(item.questionId)}">投屏</button>
          </div>
        ` : `
          <div data-html2canvas-ignore="true" class="paper-q-action-bar no-print opacity-0 pointer-events-none group-hover/qcard:opacity-100 group-hover/qcard:pointer-events-auto transition-opacity absolute -top-3 right-3 z-20 inline-flex items-center gap-0.5">
            <button type="button" class="paper-q-act-btn ab-btn-q-move" data-sheet="${sheetKey}" data-part="${partIdx}" data-idx="${itemIdx}" data-offset="-1" title="上移" ${isFirstInPart ? 'disabled' : ''}>↑</button>
            <button type="button" class="paper-q-act-btn ab-btn-q-move" data-sheet="${sheetKey}" data-part="${partIdx}" data-idx="${itemIdx}" data-offset="1" title="下移" ${isLastInPart ? 'disabled' : ''}>↓</button>
            <button type="button" class="paper-q-act-btn ab-btn-q-edit text-[#0071E3]" data-sheet="${sheetKey}" data-part="${partIdx}" data-idx="${itemIdx}" title="编辑本题角色、步骤与留白">✏️ 编辑</button>
            <button type="button" class="paper-q-act-btn ab-btn-q-replace text-[#0071E3]" data-sheet="${sheetKey}" data-part="${partIdx}" data-idx="${itemIdx}" data-qid="${escHtml(item.questionId)}" data-slot="${escHtml(slotCode)}" title="替换为同类变式题">⇄ 换题</button>
            <button type="button" class="paper-q-act-btn ab-btn-q-spotlight" data-qid="${escHtml(item.questionId)}" title="课堂投屏">投屏</button>
            <button type="button" class="paper-q-act-btn is-danger ab-btn-q-remove" data-sheet="${sheetKey}" data-part="${partIdx}" data-idx="${itemIdx}" title="从本卷移除">✕</button>
          </div>
        `;

        // Collect feedback item (+ Metacognitive 4-quadrant badge + Dynamic Blackboard link + Targeted Remediation Variant)
        const fb = (item.feedbackHeadHtml || item.feedbackBodyHtml)
          ? { headHtml: item.feedbackHeadHtml || slotCode, bodyHtml: item.feedbackBodyHtml || '' }
          : buildFeedbackFromQuestion(slotCode, q);
        const procId = resolveSlotProcedureId(item, abConfig);
        const outcome = isB ? evaluateAbSlotOutcome(item, q, slotCode) : 'subjective';
        const confVal = isB ? (abTrialState.confPicks[slotCode] || '') : '';
        const pickedPath = isB ? (abTrialState.pathPicks[slotCode] || '') : '';
        const strategyMissed = Boolean(isB && pickedPath && item.strategyAnswer && pickedPath !== item.strategyAnswer);

        if (isB && confVal) {
          confCount++;
          if (confVal === 'sure' && outcome === 'wrong') blindSpotCount++;
          if (confVal === 'unsure' && outcome === 'correct') fragileCount++;
        }

        let metaBadgeHtml = '';
        if (isB && reveal && confVal) {
          if (confVal === 'sure' && outcome === 'wrong') {
            metaBadgeHtml = '<span class="ab-meta-badge is-blindspot">🔴 易错盲区</span>';
          } else if (confVal === 'unsure' && outcome === 'correct') {
            metaBadgeHtml = '<span class="ab-meta-badge is-fragile">🟡 待巩固</span>';
          } else if (confVal === 'sure' && outcome === 'correct') {
            metaBadgeHtml = '<span class="ab-meta-badge is-mastered">🟢 已掌握</span>';
          } else if (confVal === 'unsure') {
            metaBadgeHtml = '<span class="ab-meta-badge is-needs-fix">🟠 待订正</span>';
          }
        }

        const remQ = isB ? remediationMap.get(slotCode) : null;
        const autoOpenRem = Boolean(reveal && isB && (outcome === 'wrong' || confVal === 'unsure' || strategyMissed));
        const isRemOpen = abTrialState.remediationOpen[slotCode] !== undefined
          ? Boolean(abTrialState.remediationOpen[slotCode])
          : autoOpenRem;

        feedbackItemsHtml.push(`
          <div class="ab-ans-item" data-ab-fb-slot="${escHtml(slotCode)}">
            <div class="ab-ans-head-row">
              <div class="ab-ans-head-left">
                <div class="ab-ans-head" style="margin-bottom:0">${fmtMath(fb.headHtml)}</div>
                ${metaBadgeHtml}
              </div>
              <div class="ab-ans-actions no-print">
                ${procId ? `<button type="button" class="ab-demo-pill" data-ab-open-demo="${escHtml(procId)}" title="观看分步动态板书">▶ 动态板书 (${escHtml(procId)})</button>` : ''}
                ${remQ ? `<button type="button" class="ab-rem-toggle-pill${isRemOpen ? ' is-open' : ''}" data-ab-toggle-rem="${escHtml(slotCode)}">🎯 同类巩固 ${isRemOpen ? '▲' : '▼'}</button>` : ''}
              </div>
            </div>
            <div class="ab-ans-body">${fmtMath(fb.bodyHtml)}</div>
            ${remQ && isRemOpen ? buildRemediationCardHtml(slotCode, remQ, procId) : ''}
          </div>
        `);

        const numToneCls = tone === 'amber' ? ' is-amber' : (tone === 'emerald' ? ' is-emerald' : '');
        const badgeToneCls = tone === 'amber' ? ' is-amber' : (tone === 'emerald' ? ' is-emerald' : '');

        return `
          <div class="ab-q-card group/qcard relative" data-ab-slot="${escHtml(slotCode)}" data-paper-qid="${escHtml(item.questionId)}">
            ${actionBarHtml}
            <div class="ab-q-top">
              <div class="ab-q-num-wrap">
                <span class="ab-q-num${numToneCls}">${escHtml(slotCode)}</span>
                ${item.badge ? `<span class="ab-q-badge${badgeToneCls}">${renderEscapedWithMath(item.badge)}</span>` : ''}
                ${item.researchBadge ? `<span class="ab-q-badge is-slate ab-research-only">${renderEscapedWithMath(item.researchBadge)}</span>` : ''}
              </div>
              <div class="flex items-center gap-2 ml-auto">
                ${isB && !hasPathGate ? buildConfGroupHtml(slotCode) : ''}
                <span class="ab-q-id-tag ab-research-only">${escHtml(idLabel)}</span>
              </div>
            </div>
            ${pathGateHtml}
            <div class="${figureSrc ? 'ab-q-body-grid' : ''}">
              <div class="ab-q-text">
                <div class="ab-q-stem">${renderedStem}</div>
                ${workedHtml}
                ${optsHtml}
                ${writeSpaceHtml}
              </div>
              ${figureSrc ? `
                <div class="ab-q-fig">
                  <img src="${escHtml(figureSrc)}" alt="${escHtml(figureAlt)}">
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');

      return `
        <section class="ab-part-block">
          <div class="ab-part-header is-${escHtml(tone)} group/part relative">
            <h3 class="ab-part-title">${renderEscapedWithMath(part.title || '')}</h3>
            <div class="flex items-center gap-2 flex-wrap">
              ${part.researchSub ? `<span class="ab-part-sub ab-research-only">${renderEscapedWithMath(part.researchSub)}</span>` : ''}
              ${!isShared && isB && partIdx === 0 ? `<button type="button" class="ab-inline-edit-btn no-print" data-ab-inject-prereq="1" title="混入 1 道前序易混真题">➕ 穿插旧知题</button>` : ''}
              ${!isShared ? `<button type="button" class="ab-inline-edit-btn no-print" data-ab-edit-part="${sheetKey}:${partIdx}" title="编辑模块标题与要点">✏️ 编辑模块</button>` : ''}
            </div>
          </div>
          ${schemaHtml}
          ${cardsHtml}
        </section>
      `;
    }).join('');

    // Compute scored blanks from temporary regex pass on sheet items
    (sheet.parts || []).forEach(part => {
      (part.items || []).forEach((item, itemIdx) => {
        const q = byId.get(item.questionId) || null;
        const slotCode = item.slotCode || `${sheetKey}${itemIdx + 1}`;
        const { stemHtml } = extractStemAndFigure(item, q);
        const combined = [
          stemHtml,
          ...((item.workedBox && item.workedBox.steps) || []).map(s => s.html || '')
        ].join(' ');
        let bCounter = 0;
        combined.replace(/\[\[(?:blank_wide|blank):([^\]]*)\]\]/g, (_, inner) => {
          bCounter++;
          const accepted = inner.split('|').slice(1).join('|').trim();
          if (accepted) {
            blankScoredTotal++;
            const val = abTrialState.blankInputs[`${slotCode}_b${bCounter}`] || '';
            if (val.trim()) {
              blankScoredFilled++;
              if (isBlankAnswerMatch(val, accepted)) blankScoredOk++;
            }
          }
          return '';
        });
      });
    });

    // Score Summary Bar & Decision Table inside Delayed Feedback
    const scoreSegments = [];
    if (isB && pathTotal > 0) {
      scoreSegments.push(`<span>思路命中 <b>${pathHit}/${pathTotal}</b></span>`);
    }
    if (mcqTotal > 0) {
      scoreSegments.push(`<span>单选 <b>${mcqCorrect}/${mcqTotal}</b>（已答 ${mcqAnswered}）</span>`);
    }
    if (blankScoredTotal > 0) {
      scoreSegments.push(`<span>填空 <b>${blankScoredOk}/${blankScoredTotal}</b>（已填 ${blankScoredFilled}）</span>`);
    }
    if (isB && confCount > 0) {
      scoreSegments.push(`<span>盲区 <b style="color:#be123c">${blindSpotCount}</b> · 待巩固 <b style="color:#b45309">${fragileCount}</b></span>`);
    }
    if (scoreSegments.length === 0) {
      scoreSegments.push('<span>请对照下方解析自评</span>');
    }

    const dt = sheet.decisionTable;
    const dtHtml = (dt && Array.isArray(dt.headers) && Array.isArray(dt.rows) && dt.rows.length > 0) ? `
      <div class="ab-dt-wrap relative">
        ${!isShared ? `<button type="button" class="ab-inline-edit-btn no-print mb-1.5" data-ab-edit-dt="${sheetKey}">✏️ 编辑表格</button>` : ''}
        <table class="ab-dt-table">
          <thead>
            <tr>${dt.headers.map(h => `<th>${escHtml(h)}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${dt.rows.map(row => `<tr>${(row || []).map(cell => `<td>${typeof global.formatMathHtml === 'function' ? global.formatMathHtml(cell) : cell}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    ` : '';

    const totalItemsCount = (sheet.parts || []).reduce((s, p) => s + ((p.items || []).length), 0);
    const feedbackToggleText = isB
      ? '展开 B 卷答案与易错总结'
      : `展开 A 卷答案与解析（做完 ${totalItemsCount} 题后查看）`;

    const feedbackSectionHtml = `
      <section class="ab-feedback-wrap no-print-clean">
        <button type="button" class="ab-feedback-toggle${isB ? ' is-amber' : ''} no-print" data-ab-toggle-ans="${sheetKey}" aria-expanded="${String(reveal)}">
          <span>${escHtml(feedbackToggleText)}</span>
          <span>${reveal ? '▲' : '▼'}</span>
        </button>
        <div class="ab-feedback-body${reveal ? ' is-open' : ''}">
          <div class="ab-score-bar no-print">${scoreSegments.join('')}</div>
          ${dtHtml}
          <div class="ab-ans-list">${feedbackItemsHtml.join('')}</div>
        </div>
      </section>
    `;

    const bridgeHtml = (!isB && sheet.bridgeCard && sheet.bridgeCard.html) ? `
      <div class="ab-bridge-card no-print">
        <div class="ab-bridge-text">${typeof global.formatMathHtml === 'function' ? global.formatMathHtml(sheet.bridgeCard.html) : sheet.bridgeCard.html}</div>
        <button type="button" class="ab-bridge-btn" data-ab-goto-sheet="B">${escHtml(sheet.bridgeCard.ctaLabel || '前往 B 卷 →')}</button>
      </div>
    ` : '';

    return `
      <article class="ab-paper-sheet${isActive ? ' is-active' : ''}${isResearch ? ' is-mode-research' : ' is-mode-print'}" data-ab-sheet="${sheetKey}">
        ${bannerHtml}
        ${headerHtml}
        ${gateHtml}
        ${partsHtml}
        ${feedbackSectionHtml}
        ${bridgeHtml}
      </article>
    `;
  }

  function syncToolbarForAbMode(isAb, shared = null) {
    const abToolbarGroup = document.getElementById('paperAbToolbarGroup');
    const stdLayoutWrap = document.getElementById('btnPaperLayoutMenu')?.parentElement;
    const exportHtmlBtn = document.getElementById('btnExportAbHtml');
    const zoomBar = document.getElementById('paperWordStatusBar');

    if (abToolbarGroup) {
      abToolbarGroup.classList.toggle('hidden', !isAb);
      abToolbarGroup.classList.toggle('flex', isAb);
    }
    if (stdLayoutWrap) {
      stdLayoutWrap.classList.toggle('hidden', isAb);
    }
    if (exportHtmlBtn) {
      exportHtmlBtn.classList.toggle('hidden', !isAb);
      exportHtmlBtn.classList.toggle('inline-flex', isAb);
    }

    if (!isAb) {
      document.getElementById('printArea')?.classList.remove('is-ab-stage');
      document.getElementById('paperZoomStage')?.classList.remove('is-ab-zoom-stage');
      if (zoomBar) zoomBar.querySelector('.ab-status-hint')?.remove();
      return;
    }

    const abConfig = getActiveAbConfig(shared);
    const activeSheet = (typeof state !== 'undefined' && state.abActiveSheet === 'B') ? 'B' : 'A';
    const isResearch = (typeof state === 'undefined' || state.abViewMode !== 'student_print');
    const counts = typeof global.countAbConfigSlots === 'function'
      ? global.countAbConfigSlots(abConfig)
      : { countA: 0, countB: 0, total: 0 };

    const tabABtn = document.getElementById('btnAbTabA');
    const tabBBtn = document.getElementById('btnAbTabB');
    if (tabABtn) {
      tabABtn.classList.toggle('is-active', activeSheet === 'A');
      tabABtn.textContent = `A 卷 (${counts.countA})`;
    }
    if (tabBBtn) {
      tabBBtn.classList.toggle('is-active', activeSheet === 'B');
      tabBBtn.textContent = `B 卷 (${counts.countB})`;
    }

    const btnModeRes = document.getElementById('btnAbModeResearch');
    const btnModeStu = document.getElementById('btnAbModeStudent');
    if (btnModeRes) btnModeRes.classList.toggle('is-active', isResearch);
    if (btnModeStu) btnModeStu.classList.toggle('is-active', !isResearch);

    const statusPageEl = document.getElementById('wordStatusPageText');
    const statusMetaEl = document.getElementById('wordStatusMetaText');
    if (statusPageEl) {
      statusPageEl.textContent = activeSheet === 'A' ? 'A 卷 · 新授' : 'B 卷 · 隔日巩固';
    }
    if (statusMetaEl) {
      statusMetaEl.textContent = `A 卷 ${counts.countA} 题 + B 卷 ${counts.countB} 题 · ${isResearch ? '教研版' : '学生版'}`;
    }
  }

  function renderInPaperPreview(shared = null) {
    const isShared = Boolean(shared);
    if (!isShared) {
      reconcileWithSelectedIds({ silent: true });
    }
    const abConfig = getActiveAbConfig(shared);
    const printArea = document.getElementById('printArea');
    const zoomStage = document.getElementById('paperZoomStage');
    if (!abConfig || !printArea) return;

    resetTrialStateIfNeeded(abConfig);

    // Ensure full math bank, procedural mappings & explanations are loaded so stems/options/feedback/demos are complete
    if ((!global.__MATH_FULL_BANK_LOADED__ || !global.__MATH_EXPLANATIONS_LOADED__ || !global.__MATH_PROCEDURAL_DATA_LOADED__)) {
      Promise.all([
        !global.__MATH_FULL_BANK_LOADED__ && typeof global.ensureFullMathBankLoaded === 'function' ? global.ensureFullMathBankLoaded() : Promise.resolve(),
        !global.__MATH_EXPLANATIONS_LOADED__ && typeof global.ensureMathExplanationsLoaded === 'function' ? global.ensureMathExplanationsLoaded() : Promise.resolve(),
        !global.__MATH_PROCEDURAL_DATA_LOADED__ && typeof global.ensureProceduralDataLoaded === 'function' ? global.ensureProceduralDataLoaded() : Promise.resolve()
      ]).then(() => {
        if (typeof state !== 'undefined' && state.currentView === 'paper' && isAbModeActive(shared)) {
          renderInPaperPreview(shared);
        }
      }).catch(() => {});
    }

    const activeSheet = (typeof state !== 'undefined' && state.abActiveSheet === 'B') ? 'B' : 'A';
    const isResearch = (typeof state === 'undefined' || state.abViewMode !== 'student_print');
    const byId = getMathBankMap();

    syncToolbarForAbMode(true, shared);
    printArea.classList.add('is-ab-stage');
    // Clear any inline fixed width/scale left behind by standard PaperWordPaginator
    printArea.style.width = '';
    printArea.style.transform = '';
    if (zoomStage) {
      zoomStage.classList.add('is-ab-zoom-stage');
      zoomStage.style.width = '';
      zoomStage.style.transform = '';
      zoomStage.style.height = 'auto';
    }
    if (global.PaperWordPaginator && typeof global.PaperWordPaginator.applyZoom === 'function') {
      global.PaperWordPaginator.applyZoom();
    }

    // Rescue #paperHeaderSection back into #paperSourceStaging before replacing #printArea.innerHTML,
    // otherwise switching later from A/B mode to any standard paper breaks PaperWordPaginator.
    if (global.PaperWordPaginator && typeof global.PaperWordPaginator.prepareForRender === 'function') {
      global.PaperWordPaginator.prepareForRender();
    }

    printArea.innerHTML = `
      ${renderSingleSheetHtml(abConfig, 'A', { isShared, isResearch, byId, isActive: activeSheet === 'A' })}
      ${renderSingleSheetHtml(abConfig, 'B', { isShared, isResearch, byId, isActive: activeSheet === 'B' })}
    `;

    bindAbStageEvents(printArea, abConfig, isShared);
    if (typeof global.renderMath === 'function') {
      global.renderMath(printArea);
    }
  }

  function bindAbStageEvents(root, abConfig, isShared) {
    // Gate 0 & Bridge Jump to Sheet B
    root.querySelectorAll('[data-ab-goto-sheet]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-ab-goto-sheet') === 'B' ? 'B' : 'A';
        setActiveSheet(target);
      });
    });

    // Interactive MCQ Options (Main Sheet Questions)
    root.querySelectorAll('.ab-opt-grid[data-ab-mcq-slot]').forEach(grid => {
      const slot = grid.getAttribute('data-ab-mcq-slot');
      grid.addEventListener('click', e => {
        const btn = e.target.closest('.ab-opt-btn');
        if (!btn || !slot) return;
        abTrialState.mcqPicks[slot] = btn.getAttribute('data-ab-opt-val') || '';
        renderInPaperPreview(isShared ? state.sharedPaperSession : null);
      });
    });

    // Worked-Example Self-Explanation Micro-Prompts (Immediate Micro-Feedback)
    root.querySelectorAll('.ab-self-explain').forEach(seBox => {
      const slot = seBox.getAttribute('data-ab-se-slot');
      seBox.addEventListener('click', e => {
        const chip = e.target.closest('.ab-se-chip');
        if (!chip || !slot) return;
        abTrialState.selfExplainPicks[slot] = Number(chip.getAttribute('data-ab-se-idx'));
        renderInPaperPreview(isShared ? state.sharedPaperSession : null);
      });
    });

    // Metacognitive Confidence Calibration ('sure' | 'unsure', click again to clear)
    root.querySelectorAll('.ab-conf-group').forEach(grp => {
      const slot = grp.getAttribute('data-ab-conf-slot');
      grp.addEventListener('click', e => {
        const btn = e.target.closest('.ab-conf-btn');
        if (!btn || !slot) return;
        e.stopPropagation();
        const val = btn.getAttribute('data-ab-conf-val') || '';
        abTrialState.confPicks[slot] = (abTrialState.confPicks[slot] === val) ? '' : val;
        renderInPaperPreview(isShared ? state.sharedPaperSession : null);
      });
    });

    // Dynamic Blackboard 60fps Fullscreen Demo Overlay
    root.querySelectorAll('[data-ab-open-demo]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const pid = btn.getAttribute('data-ab-open-demo');
        if (pid) openAbEmbeddedProcDemo(pid);
      });
    });

    // Remediation Variant Card Toggle & Interactive Grading
    root.querySelectorAll('[data-ab-toggle-rem]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const slot = btn.getAttribute('data-ab-toggle-rem');
        if (!slot) return;
        const currentlyOpen = btn.classList.contains('is-open');
        abTrialState.remediationOpen[slot] = !currentlyOpen;
        renderInPaperPreview(isShared ? state.sharedPaperSession : null);
      });
    });
    root.querySelectorAll('.ab-opt-grid[data-ab-rem-mcq]').forEach(grid => {
      const slot = grid.getAttribute('data-ab-rem-mcq');
      grid.addEventListener('click', e => {
        const btn = e.target.closest('.ab-opt-btn');
        if (!btn || !slot) return;
        abTrialState.remediationMcq[slot] = btn.getAttribute('data-ab-opt-val') || '';
        abTrialState.remediationOpen[slot] = true;
        renderInPaperPreview(isShared ? state.sharedPaperSession : null);
      });
    });
    root.querySelectorAll('[data-ab-rem-blank-inp]').forEach(inp => {
      const slot = inp.getAttribute('data-ab-rem-blank-inp');
      inp.addEventListener('input', () => {
        if (slot) {
          abTrialState.remediationBlank[slot] = inp.value;
          abTrialState.remediationBlankChecked[slot] = false;
        }
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter' && slot) {
          abTrialState.remediationBlank[slot] = inp.value;
          abTrialState.remediationBlankChecked[slot] = true;
          abTrialState.remediationOpen[slot] = true;
          renderInPaperPreview(isShared ? state.sharedPaperSession : null);
        }
      });
    });
    root.querySelectorAll('[data-ab-rem-blank-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const slot = btn.getAttribute('data-ab-rem-blank-check');
        if (!slot) return;
        abTrialState.remediationBlankChecked[slot] = true;
        abTrialState.remediationOpen[slot] = true;
        renderInPaperPreview(isShared ? state.sharedPaperSession : null);
      });
    });
    root.querySelectorAll('[data-ab-rem-subj-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        const slot = btn.getAttribute('data-ab-rem-subj-btn');
        if (!slot) return;
        abTrialState.remediationSubjReveal[slot] = !abTrialState.remediationSubjReveal[slot];
        abTrialState.remediationOpen[slot] = true;
        renderInPaperPreview(isShared ? state.sharedPaperSession : null);
      });
    });

    // Strategy Prediction Path Chips
    root.querySelectorAll('.ab-path-gate').forEach(gate => {
      const slot = gate.getAttribute('data-ab-path-slot');
      gate.addEventListener('click', e => {
        const chip = e.target.closest('.ab-path-chip');
        if (!chip || !slot) return;
        abTrialState.pathPicks[slot] = chip.getAttribute('data-ab-path-val') || '';
        renderInPaperPreview(isShared ? state.sharedPaperSession : null);
      });
    });

    // Inline Blank Inputs (only main-sheet blank tokens; update classes in-place so blur never destroys DOM during a button click)
    root.querySelectorAll('.ab-blank-input[data-ab-blank-key]').forEach(inp => {
      const key = inp.getAttribute('data-ab-blank-key');
      const syncBlankDomState = () => {
        if (!key) return;
        abTrialState.blankInputs[key] = inp.value;
        const sheetEl = inp.closest('[data-ab-sheet]');
        const sk = sheetEl ? sheetEl.getAttribute('data-ab-sheet') : 'A';
        if (!abTrialState.ansOpen[sk]) return;
        const accepted = inp.getAttribute('data-ab-ans') || '';
        inp.classList.remove('is-ok', 'is-err');
        if (accepted && inp.value.trim()) {
          inp.classList.add(isBlankAnswerMatch(inp.value, accepted) ? 'is-ok' : 'is-err');
        }
      };
      inp.addEventListener('input', syncBlankDomState);
      inp.addEventListener('change', syncBlankDomState);
    });

    // Delayed Feedback Accordion Toggle
    root.querySelectorAll('[data-ab-toggle-ans]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sk = btn.getAttribute('data-ab-toggle-ans') === 'B' ? 'B' : 'A';
        abTrialState.ansOpen[sk] = !abTrialState.ansOpen[sk];
        renderInPaperPreview(isShared ? state.sharedPaperSession : null);
      });
    });

    // Spotlight on any question card
    root.querySelectorAll('.ab-btn-q-spotlight').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const qid = btn.getAttribute('data-qid');
        const allIds = typeof global.extractQuestionIdsFromAbConfig === 'function'
          ? global.extractQuestionIdsFromAbConfig(abConfig)
          : [qid];
        if (qid && global.ClassroomSpotlight && typeof global.ClassroomSpotlight.open === 'function') {
          global.ClassroomSpotlight.open(qid, allIds, { scopeKey: 'ab:paper', subject: 'math' });
        }
      });
    });

    if (isShared) return;

    // Move slot up/down within part
    root.querySelectorAll('.ab-btn-q-move').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const sk = btn.getAttribute('data-sheet');
        const pIdx = Number(btn.getAttribute('data-part'));
        const idx = Number(btn.getAttribute('data-idx'));
        const offset = Number(btn.getAttribute('data-offset'));
        const items = state.activeAbConfig?.sheets?.[sk]?.parts?.[pIdx]?.items;
        if (!Array.isArray(items)) return;
        const targetIdx = idx + offset;
        if (targetIdx < 0 || targetIdx >= items.length) return;
        const tmp = items[idx];
        items[idx] = items[targetIdx];
        items[targetIdx] = tmp;
        syncWorkspaceFromActiveAbConfig();
        renderInPaperPreview();
      });
    });

    // Remove slot
    root.querySelectorAll('.ab-btn-q-remove').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const sk = btn.getAttribute('data-sheet');
        const pIdx = Number(btn.getAttribute('data-part'));
        const idx = Number(btn.getAttribute('data-idx'));
        const items = state.activeAbConfig?.sheets?.[sk]?.parts?.[pIdx]?.items;
        if (!Array.isArray(items)) return;
        const totalInSheet = (state.activeAbConfig.sheets[sk].parts || []).reduce((s, p) => s + (p.items?.length || 0), 0);
        if (totalInSheet <= 1) {
          if (typeof showToast === 'function') showToast(`${sk} 卷至少需保留 1 道题目`, 'warn');
          return;
        }
        items.splice(idx, 1);
        syncWorkspaceFromActiveAbConfig();
        renderInPaperPreview();
        if (typeof showToast === 'function') showToast(`已从 ${sk} 卷移除该题`, 'info');
      });
    });

    // Replace question via Similar Questions modal
    root.querySelectorAll('.ab-btn-q-replace').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const sk = btn.getAttribute('data-sheet');
        const pIdx = Number(btn.getAttribute('data-part'));
        const idx = Number(btn.getAttribute('data-idx'));
        const qid = btn.getAttribute('data-qid');
        const slot = btn.getAttribute('data-slot');
        _pendingReplaceCtx = { sheetKey: sk, partIdx: pIdx, itemIdx: idx, oldQid: qid, slotCode: slot };
        if (typeof openSimilarQuestionsModal === 'function') {
          openSimilarQuestionsModal(qid, slot, { replaceTargetId: qid });
        }
      });
    });

    // Edit Slot Scaffold Modal
    root.querySelectorAll('.ab-btn-q-edit').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const sk = btn.getAttribute('data-sheet');
        const pIdx = Number(btn.getAttribute('data-part'));
        const idx = Number(btn.getAttribute('data-idx'));
        openSlotScaffoldEditor(sk, pIdx, idx);
      });
    });

    // 1-Click Inject Cross-Section Prerequisite Distractor into Sheet B Part 1
    root.querySelectorAll('[data-ab-inject-prereq]').forEach(btn => {
      btn.addEventListener('click', async e => {
        e.stopPropagation();
        await ensureAllMathDepsLoaded();
        if (!state.activeAbConfig) return;
        const prevSnap = cloneJson(state.activeAbConfig);
        const added = injectPrerequisiteItemIntoAbConfig(state.activeAbConfig, 1);
        if (added <= 0) {
          if (typeof showToast === 'function') showToast('暂无更多可用的前序易混题', 'info');
          return;
        }
        syncWorkspaceFromActiveAbConfig();
        renderInPaperPreview();
        if (typeof showToast === 'function') {
          showToast('已在 B 卷穿插 1 道前序旧知题', 'success', {
            actionText: '撤销',
            onAction: () => {
              state.activeAbConfig = prevSnap;
              syncWorkspaceFromActiveAbConfig();
              renderInPaperPreview();
            }
          });
        }
      });
    });

    // Edit Part / Schema Card Modal
    root.querySelectorAll('[data-ab-edit-part]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const [sk, pStr] = (btn.getAttribute('data-ab-edit-part') || '').split(':');
        openPartMetaEditor(sk, Number(pStr));
      });
    });

    // Edit Sheet Header & Theory Banner
    root.querySelectorAll('[data-ab-edit-sheet]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const sk = btn.getAttribute('data-ab-edit-sheet') === 'B' ? 'B' : 'A';
        openSheetHeaderEditor(sk);
      });
    });

    // Edit Decision Table
    root.querySelectorAll('[data-ab-edit-dt]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const sk = btn.getAttribute('data-ab-edit-dt') === 'B' ? 'B' : 'A';
        openDecisionTableEditor(sk);
      });
    });
  }

  function handleSimilarQuestionReplacement(oldQid, newQid) {
    if (!isAbModeActive() || !_pendingReplaceCtx || _pendingReplaceCtx.oldQid !== oldQid) {
      return false;
    }
    const { sheetKey, partIdx, itemIdx, slotCode } = _pendingReplaceCtx;
    _pendingReplaceCtx = null;
    const item = state.activeAbConfig?.sheets?.[sheetKey]?.parts?.[partIdx]?.items?.[itemIdx];
    const byId = getMathBankMap();
    const newQ = byId.get(newQid);
    if (!item || !newQ) return false;

    const prevSnapshot = cloneJson(state.activeAbConfig);
    item.questionId = newQid;
    item.partLabel = '';
    item.stemOverrideHtml = '';
    item.figureSrc = '';
    const isCalc = newQ.type === 'calc' || newQ.typeName === '解答题';
    const partTone = state.activeAbConfig.sheets[sheetKey].parts[partIdx].tone || 'indigo';
    if (item.role === 'worked') {
      item.workedBox = {
        tone: partTone,
        labelHtml: '【例题示范】',
        steps: buildWorkedStepsFromQuestion(newQ, null, null),
        selfExplain: buildSelfExplainForWorked(newQ, null, null, itemIdx)
      };
    } else if (item.role === 'faded') {
      item.workedBox = buildFadedBoxFromQuestion(newQ, null, null, partTone);
    } else {
      item.workedBox = null;
    }
    item.writeSpace = (item.role !== 'worked' && isCalc)
      ? { headHtml: '解答过程：', lines: 4 }
      : null;
    const fb = buildFeedbackFromQuestion(slotCode, newQ);
    item.feedbackHeadHtml = fb.headHtml;
    item.feedbackBodyHtml = fb.bodyHtml;

    syncWorkspaceFromActiveAbConfig();
    renderInPaperPreview();
    if (typeof showToast === 'function') {
      showToast(`已替换 ${slotCode}`, 'success', {
        actionText: '撤销',
        onAction: () => {
          state.activeAbConfig = prevSnapshot;
          syncWorkspaceFromActiveAbConfig();
          renderInPaperPreview();
        }
      });
    }
    return true;
  }

  function setActiveSheet(sheetKey) {
    if (typeof state === 'undefined') return;
    state.abActiveSheet = sheetKey === 'B' ? 'B' : 'A';
    if (typeof saveUiPreferences === 'function') saveUiPreferences();
    if (state.currentView === 'paper') {
      renderInPaperPreview(state.sharedPaperSession || null);
      global.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function setAbViewMode(mode) {
    if (typeof state === 'undefined') return;
    state.abViewMode = mode === 'student_print' ? 'student_print' : 'research';
    if (typeof saveUiPreferences === 'function') saveUiPreferences();
    if (state.currentView === 'paper') {
      renderInPaperPreview(state.sharedPaperSession || null);
    }
  }

  // =========================================================================
  // 可视化支架微调弹窗 (Slot / Part / Sheet / Decision Table Editors)
  // =========================================================================
  function openScaffoldModalShell(title, bodyHtml, onSave) {
    const modal = document.getElementById('abScaffoldEditorModal');
    const titleEl = document.getElementById('abScaffoldModalTitle');
    const bodyEl = document.getElementById('abScaffoldModalBody');
    const saveBtn = document.getElementById('btnSaveAbScaffold');
    if (!modal || !bodyEl || !saveBtn) return;
    if (titleEl) titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    saveBtn.onclick = () => {
      if (onSave(bodyEl) !== false) {
        closeScaffoldModal();
      }
    };
  }

  function closeScaffoldModal() {
    const modal = document.getElementById('abScaffoldEditorModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    _editingCtx = null;
  }

  function openSlotScaffoldEditor(sheetKey, partIdx, itemIdx) {
    const sheet = state.activeAbConfig?.sheets?.[sheetKey];
    const part = sheet?.parts?.[partIdx];
    const item = part?.items?.[itemIdx];
    if (!item) return;
    const byId = getMathBankMap();
    const q = byId.get(item.questionId);
    const origStem = q ? String(q.stem || '') : '';
    const curStem = item.stemOverrideHtml || origStem;
    const stepsText = (item.workedBox && Array.isArray(item.workedBox.steps))
      ? item.workedBox.steps.map(s => `${s.code || '步骤'} :: ${s.html || ''}`).join('\n')
      : '';
    const existingSe = item.workedBox && item.workedBox.selfExplain ? item.workedBox.selfExplain : null;
    const seAnsIdx = existingSe && Number(existingSe.ansIndex) === 1 ? 1 : 0;
    const seRightVal = existingSe && Array.isArray(existingSe.options) ? (existingSe.options[seAnsIdx] || '') : '';
    const seWrongVal = existingSe && Array.isArray(existingSe.options) ? (existingSe.options[1 - seAnsIdx] || '') : '';
    const stratOpts = Array.isArray(sheet.strategyOptions) ? sheet.strategyOptions : [];

    const html = `
      <div class="space-y-3.5 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">题位角色</label>
            <select id="abEditRole" class="tidian-select w-full py-1.5 text-xs">
              <option value="warmup" ${item.role === 'warmup' ? 'selected' : ''}>热身辨析 (warmup)</option>
              <option value="worked" ${item.role === 'worked' ? 'selected' : ''}>完整样例示范 (worked)</option>
              <option value="faded" ${item.role === 'faded' ? 'selected' : ''}>半成品挖空补全 (faded)</option>
              <option value="transfer" ${item.role === 'transfer' ? 'selected' : ''}>独立迁移作答 (transfer)</option>
              <option value="interleaved" ${item.role === 'interleaved' ? 'selected' : ''}>去标签交错题 (interleaved)</option>
              <option value="extension" ${item.role === 'extension' ? 'selected' : ''}>合意困难综合题 (extension)</option>
            </select>
          </div>
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">学生可见标签徽章</label>
            <input id="abEditBadge" type="text" value="${escHtml(item.badge || '')}" placeholder="如：完整样例 · 正因数示范（B卷留空去标签）" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">教研专属徽章（学生版隐藏）</label>
            <input id="abEditResBadge" type="text" value="${escHtml(item.researchBadge || '')}" placeholder="如：策略反转 · 整体换元" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
        </div>

        ${sheetKey === 'B' && stratOpts.length > 0 ? `
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">B 卷「思路预判」标准答案</label>
            <select id="abEditStrategyAns" class="tidian-select w-full py-1.5 text-xs">
              <option value="" ${!item.strategyAnswer ? 'selected' : ''}>不显示思路预判（如综合拓展区）</option>
              ${stratOpts.map(o => `<option value="${escHtml(o.id)}" ${item.strategyAnswer === o.id ? 'selected' : ''}>${escHtml(o.label)} (${escHtml(o.id)})</option>`).join('')}
            </select>
          </div>
        ` : ''}

        <div class="space-y-1">
          <div class="flex items-center justify-between gap-2">
            <label class="font-semibold" style="color:var(--color-text-main)">题干展示内容（支持小问裁剪、$LaTeX$ 公式与行内挖空）</label>
            <div class="flex items-center gap-1.5">
              <button type="button" id="btnAbInsertBlankStem" class="px-2 py-0.5 rounded bg-[#E8F2FF] text-[#0071E3] font-semibold">+ 插入填空挖空</button>
              <button type="button" id="btnAbResetOrigStem" class="px-2 py-0.5 rounded border" style="border-color:var(--color-border);color:var(--color-text-secondary)">还原原题干</button>
            </div>
          </div>
          <textarea id="abEditStem" rows="3" class="w-full p-2.5 rounded-lg border text-xs font-mono leading-relaxed" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">${escHtml(curStem)}</textarea>
          <p class="text-[11px]" style="color:var(--color-text-muted)">语法提示：写 <code>[[blank:填数字|6]]</code> 会渲染为带自动核对的行内填空框（多个等价答案用 <code>|</code> 分隔）。</p>
        </div>

        <div class="p-3 rounded-xl border space-y-2" style="background:var(--color-subtle-bg);border-color:var(--color-border-light)">
          <div class="flex items-center justify-between gap-2">
            <label class="font-semibold" style="color:var(--color-text-main)">例题示范 / 步骤补全框（留空不显示）</label>
            <button type="button" id="btnAbInsertBlankSteps" class="px-2 py-0.5 rounded bg-[#E8F2FF] text-[#0071E3] font-semibold">+ 插入步骤挖空</button>
          </div>
          <input id="abEditWorkedLabel" type="text" value="${escHtml(item.workedBox?.labelHtml || '')}" placeholder="顶部标题，如：【步骤补全】注意负因数乘遍每一项" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          <textarea id="abEditWorkedSteps" rows="3" placeholder="每行一步，格式：步骤标签 :: 步骤内容（如：去括号 :: $6 - 2x +$ [[blank:填数字|6]] $= x$）" class="w-full p-2.5 rounded-lg border text-xs font-mono leading-relaxed" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">${escHtml(stepsText)}</textarea>
          <div class="pt-2 border-t space-y-1.5" style="border-color:var(--color-border-light)">
            <label class="font-semibold block text-[11px]" style="color:var(--color-text-secondary)">💡 末行「关键追问」（可选，留空不显示）</label>
            <input id="abEditSePrompt" type="text" value="${escHtml(existingSe?.promptHtml || '')}" placeholder="如：关键追问：第（2）步两边同加 3x 的依据是：" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input id="abEditSeRight" type="text" value="${escHtml(seRightVal)}" placeholder="正确选项" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
              <input id="abEditSeWrong" type="text" value="${escHtml(seWrongVal)}" placeholder="易错干扰项" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
            </div>
            <input id="abEditSeExplain" type="text" value="${escHtml(existingSe?.explainHtml || '')}" placeholder="点选后的一句话解析（可选）" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">解答书写横线行数（0 为不显示）</label>
            <input id="abEditWriteLines" type="number" min="0" max="10" value="${Number(item.writeSpace?.lines || 0)}" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
          <div class="sm:col-span-2 space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">书写区顶部提示语（可选）</label>
            <input id="abEditWriteHead" type="text" value="${escHtml(item.writeSpace?.headHtml || '')}" placeholder="如：请写明每一步变形依据：" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">卷尾解析标题</label>
            <input id="abEditFbHead" type="text" value="${escHtml(item.feedbackHeadHtml || '')}" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
          <div class="sm:col-span-2 space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">卷尾解析内容</label>
            <input id="abEditFbBody" type="text" value="${escHtml(item.feedbackBodyHtml || '')}" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
        </div>
      </div>
    `;

    openScaffoldModalShell(`微调 ${item.slotCode} 教学支架（原题 ID：${item.questionId}）`, html, (rootEl) => {
      item.role = rootEl.querySelector('#abEditRole')?.value || item.role;
      item.badge = (rootEl.querySelector('#abEditBadge')?.value || '').trim();
      item.researchBadge = (rootEl.querySelector('#abEditResBadge')?.value || '').trim();
      if (sheetKey === 'B' && rootEl.querySelector('#abEditStrategyAns')) {
        item.strategyAnswer = rootEl.querySelector('#abEditStrategyAns').value || '';
      }
      const newStem = (rootEl.querySelector('#abEditStem')?.value || '').trim();
      item.stemOverrideHtml = (newStem && newStem !== origStem.trim()) ? newStem : (/\[\[blank/.test(newStem) ? newStem : '');

      const wbLabel = (rootEl.querySelector('#abEditWorkedLabel')?.value || '').trim();
      const wbRawLines = (rootEl.querySelector('#abEditWorkedSteps')?.value || '')
        .split(/\r?\n/)
        .map(l => l.trim())
        .filter(Boolean);
      const parsedSteps = wbRawLines.map(ln => {
        const sepIdx = ln.indexOf('::');
        if (sepIdx > -1) {
          return { code: ln.slice(0, sepIdx).trim(), html: ln.slice(sepIdx + 2).trim() };
        }
        return { code: '步骤', html: ln };
      });
      const sePrompt = (rootEl.querySelector('#abEditSePrompt')?.value || '').trim();
      const seRight = (rootEl.querySelector('#abEditSeRight')?.value || '').trim();
      const seWrong = (rootEl.querySelector('#abEditSeWrong')?.value || '').trim();
      const seExplain = (rootEl.querySelector('#abEditSeExplain')?.value || '').trim();
      let newSe = null;
      if (sePrompt && seRight && seWrong) {
        newSe = {
          promptHtml: sePrompt,
          options: seAnsIdx === 1 ? [seWrong, seRight] : [seRight, seWrong],
          ansIndex: seAnsIdx,
          explainHtml: seExplain
        };
      }

      if (wbLabel || parsedSteps.length > 0 || newSe) {
        item.workedBox = {
          tone: part.tone || 'indigo',
          labelHtml: wbLabel,
          steps: parsedSteps,
          ...(newSe ? { selfExplain: newSe } : {})
        };
      } else {
        item.workedBox = null;
      }

      const wLines = parseInt(rootEl.querySelector('#abEditWriteLines')?.value || '0', 10);
      const wHead = (rootEl.querySelector('#abEditWriteHead')?.value || '').trim();
      item.writeSpace = wLines > 0 ? { headHtml: wHead, lines: Math.min(10, wLines) } : null;

      item.feedbackHeadHtml = (rootEl.querySelector('#abEditFbHead')?.value || '').trim();
      item.feedbackBodyHtml = (rootEl.querySelector('#abEditFbBody')?.value || '').trim();

      syncWorkspaceFromActiveAbConfig();
      renderInPaperPreview();
      if (typeof showToast === 'function') showToast(`已更新 ${item.slotCode} 教学支架`, 'success');
      return true;
    });

    const bodyEl = document.getElementById('abScaffoldModalBody');
    const insertToken = (taId) => {
      const ta = bodyEl?.querySelector(taId);
      if (!ta) return;
      const token = '[[blank:填答案|标准值]]';
      const start = ta.selectionStart ?? ta.value.length;
      const end = ta.selectionEnd ?? ta.value.length;
      ta.value = ta.value.slice(0, start) + token + ta.value.slice(end);
      ta.focus();
    };
    bodyEl?.querySelector('#btnAbInsertBlankStem')?.addEventListener('click', () => insertToken('#abEditStem'));
    bodyEl?.querySelector('#btnAbInsertBlankSteps')?.addEventListener('click', () => insertToken('#abEditWorkedSteps'));
    bodyEl?.querySelector('#btnAbResetOrigStem')?.addEventListener('click', () => {
      const ta = bodyEl.querySelector('#abEditStem');
      if (ta) ta.value = origStem;
    });
  }

  function openPartMetaEditor(sheetKey, partIdx) {
    const part = state.activeAbConfig?.sheets?.[sheetKey]?.parts?.[partIdx];
    if (!part) return;
    const html = `
      <div class="space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div class="sm:col-span-2 space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">模块大标题</label>
            <input id="abPartTitle" type="text" value="${escHtml(part.title || '')}" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">主题色条</label>
            <select id="abPartTone" class="tidian-select w-full py-1.5 text-xs">
              <option value="indigo" ${part.tone === 'indigo' ? 'selected' : ''}>靛蓝（路径 A / 主立模）</option>
              <option value="amber" ${part.tone === 'amber' ? 'selected' : ''}>琥珀（路径 B / 交错区）</option>
              <option value="emerald" ${part.tone === 'emerald' ? 'selected' : ''}>翠绿（联用 / 综合拓展）</option>
            </select>
          </div>
        </div>
        <div class="space-y-1">
          <label class="font-semibold block" style="color:var(--color-text-main)">教研副标题（仅教研版显示）</label>
          <input id="abPartSub" type="text" value="${escHtml(part.researchSub || '')}" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
        </div>
        <div class="space-y-1">
          <label class="font-semibold block" style="color:var(--color-text-main)">方法要点卡（支持 &lt;strong&gt;、&lt;b&gt; 与 $LaTeX$，留空不显示）</label>
          <textarea id="abPartSchema" rows="4" class="w-full p-2.5 rounded-lg border text-xs leading-relaxed" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">${escHtml(part.schemaCardHtml || '')}</textarea>
        </div>
      </div>
    `;
    openScaffoldModalShell(`编辑 ${sheetKey} 卷模块与方法要点卡`, html, (rootEl) => {
      part.title = (rootEl.querySelector('#abPartTitle')?.value || '').trim() || part.title;
      part.tone = rootEl.querySelector('#abPartTone')?.value || part.tone;
      part.researchSub = (rootEl.querySelector('#abPartSub')?.value || '').trim();
      part.schemaCardHtml = (rootEl.querySelector('#abPartSchema')?.value || '').trim();
      syncWorkspaceFromActiveAbConfig();
      renderInPaperPreview();
      if (typeof showToast === 'function') showToast('已更新模块与方法要点卡', 'success');
      return true;
    });
  }

  function openSheetHeaderEditor(sheetKey) {
    const ab = state.activeAbConfig;
    const sheet = ab?.sheets?.[sheetKey];
    if (!sheet) return;
    const stratText = (sheet.strategyOptions || []).map(o => `${o.id} :: ${o.label}`).join('\n');
    const html = `
      <div class="space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">卷眉左栏（章节归属）</label>
            <input id="abHdrKickerL" type="text" value="${escHtml(ab.kickerLeft || '')}" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">卷眉右栏（用时说明）</label>
            <input id="abHdrKickerR" type="text" value="${escHtml(sheet.kickerRight || '')}" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
          </div>
        </div>
        <div class="space-y-1">
          <label class="font-semibold block" style="color:var(--color-text-main)">${sheetKey} 卷主标题</label>
          <input id="abHdrTitle" type="text" value="${escHtml(sheet.title || '')}" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
        </div>
        <div class="space-y-1">
          <label class="font-semibold block" style="color:var(--color-text-main)">教研说明正文（仅教研版显示）</label>
          <textarea id="abHdrBannerBody" rows="3" class="w-full p-2.5 rounded-lg border text-xs leading-relaxed" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">${escHtml(sheet.theoryBanner?.bodyHtml || '')}</textarea>
        </div>
        ${sheetKey === 'A' ? `
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">基础自测提示语（留空关闭）</label>
            <textarea id="abHdrGate0" rows="2" class="w-full p-2.5 rounded-lg border text-xs leading-relaxed" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">${escHtml(sheet.gate0?.promptHtml || '')}</textarea>
          </div>
        ` : `
          <div class="space-y-1">
            <label class="font-semibold block" style="color:var(--color-text-main)">B 卷「思路预判」选项（每行一项：编码 :: 显示名称）</label>
            <textarea id="abHdrStrats" rows="3" class="w-full p-2.5 rounded-lg border text-xs font-mono leading-relaxed" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">${escHtml(stratText)}</textarea>
          </div>
        `}
      </div>
    `;
    openScaffoldModalShell(`编辑 ${sheetKey} 卷卷头与教研配置`, html, (rootEl) => {
      ab.kickerLeft = (rootEl.querySelector('#abHdrKickerL')?.value || '').trim();
      sheet.kickerRight = (rootEl.querySelector('#abHdrKickerR')?.value || '').trim();
      sheet.title = (rootEl.querySelector('#abHdrTitle')?.value || '').trim() || sheet.title;
      if (!sheet.theoryBanner) sheet.theoryBanner = { heading: `${sheetKey} 卷教研说明`, pills: [] };
      sheet.theoryBanner.bodyHtml = (rootEl.querySelector('#abHdrBannerBody')?.value || '').trim();
      if (sheetKey === 'A') {
        const gPrompt = (rootEl.querySelector('#abHdrGate0')?.value || '').trim();
        sheet.gate0 = { enabled: Boolean(gPrompt), promptHtml: gPrompt, ctaLabel: sheet.gate0?.ctaLabel || '直接做 B 卷 →' };
      } else {
        const lines = (rootEl.querySelector('#abHdrStrats')?.value || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
        if (lines.length > 0) {
          sheet.strategyOptions = lines.map((ln, idx) => {
            const sep = ln.indexOf('::');
            return sep > -1
              ? { id: ln.slice(0, sep).trim() || `S${idx + 1}`, label: ln.slice(sep + 2).trim() }
              : { id: `S${idx + 1}`, label: ln };
          });
        }
      }
      syncWorkspaceFromActiveAbConfig();
      renderInPaperPreview();
      if (typeof showToast === 'function') showToast(`已更新 ${sheetKey} 卷卷头配置`, 'success');
      return true;
    });
  }

  function openDecisionTableEditor(sheetKey) {
    const sheet = state.activeAbConfig?.sheets?.[sheetKey];
    if (!sheet) return;
    const dt = sheet.decisionTable || { headers: ['高频陷阱类型', '典型式子', '正确判别规则'], rows: [] };
    const rowsText = (dt.rows || []).map(r => (r || []).join(' | ')).join('\n');
    const html = `
      <div class="space-y-3 text-xs">
        <div class="space-y-1">
          <label class="font-semibold block" style="color:var(--color-text-main)">表头列名（用 <code>|</code> 分隔）</label>
          <input id="abDtHeaders" type="text" value="${escHtml((dt.headers || []).join(' | '))}" class="w-full px-2.5 py-1.5 rounded-lg border text-xs" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
        </div>
        <div class="space-y-1">
          <label class="font-semibold block" style="color:var(--color-text-main)">决策表各行内容（每行一条记录，各列用 <code>|</code> 分隔，支持 $LaTeX$）</label>
          <textarea id="abDtRows" rows="6" class="w-full p-2.5 rounded-lg border text-xs font-mono leading-relaxed" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">${escHtml(rowsText)}</textarea>
        </div>
      </div>
    `;
    openScaffoldModalShell(`编辑 ${sheetKey} 卷防踩坑决策表`, html, (rootEl) => {
      const headers = (rootEl.querySelector('#abDtHeaders')?.value || '').split('|').map(s => s.trim()).filter(Boolean);
      const rows = (rootEl.querySelector('#abDtRows')?.value || '')
        .split(/\r?\n/)
        .map(l => l.trim())
        .filter(Boolean)
        .map(l => l.split('|').map(c => c.trim()));
      sheet.decisionTable = (headers.length > 0 && rows.length > 0) ? { headers, rows } : null;
      syncWorkspaceFromActiveAbConfig();
      renderInPaperPreview();
      if (typeof showToast === 'function') showToast('已更新防踩坑决策表', 'success');
      return true;
    });
  }

  // =========================================================================
  // 零依赖单文件交互式 HTML 导出器 (Offline Textbook Math + Embedded Base64 Images)
  // =========================================================================
  function convertSingleTexToOfflineHtml(rawTex) {
    let tex = typeof global.normalizeFallbackCompactFractions === 'function'
      ? global.normalizeFallbackCompactFractions(rawTex)
      : String(rawTex || '').replace(/\\(?:dfrac|tfrac)(?![a-zA-Z])/g, '\\frac');

    function readBraced(str, startIdx) {
      let i = startIdx;
      while (i < str.length && /\s/.test(str[i])) i++;
      if (str[i] !== '{') {
        if (str[i] === '\\') {
          let e = i + 1;
          while (e < str.length && /[A-Za-z]/.test(str[e])) e++;
          return { content: str.slice(i, e), next: e };
        }
        return { content: str[i] || '', next: i + 1 };
      }
      let depth = 0;
      for (let k = i; k < str.length; k++) {
        if (str[k] === '\\' && (str[k + 1] === '{' || str[k + 1] === '}')) { k++; continue; }
        if (str[k] === '{') depth++;
        else if (str[k] === '}') {
          depth--;
          if (depth === 0) return { content: str.slice(i + 1, k), next: k + 1 };
        }
      }
      return { content: str.slice(i + 1), next: str.length };
    }

    function parseSegment(s) {
      // Handle \begin{cases}...\end{cases}
      s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, (_, body) => {
        const rows = body.split(/\\\\/).map(r => r.replace(/&/g, ' ').trim()).filter(Boolean);
        return `<span class="cases-wrap">{<span class="cases-rows">${rows.map(r => `<span>${parseSegment(r)}</span>`).join('')}</span></span>`;
      });

      let out = '';
      let i = 0;
      while (i < s.length) {
        if (s.startsWith('\\frac', i) && !/[A-Za-z]/.test(s[i + 5] || '')) {
          const num = readBraced(s, i + 5);
          const den = readBraced(s, num.next);
          out += `<span class="frac"><span class="num">${parseSegment(num.content)}</span><span class="den">${parseSegment(den.content)}</span></span>`;
          i = den.next;
          continue;
        }
        if (s.startsWith('\\sqrt', i) && !/[A-Za-z]/.test(s[i + 5] || '')) {
          let pos = i + 5;
          let degHtml = '';
          if (s[pos] === '[') {
            const closeIdx = s.indexOf(']', pos + 1);
            if (closeIdx > -1) {
              degHtml = `<sup>${parseSegment(s.slice(pos + 1, closeIdx))}</sup>`;
              pos = closeIdx + 1;
            }
          }
          const rad = readBraced(s, pos);
          out += `${degHtml}√<span class="rad">${parseSegment(rad.content)}</span>`;
          i = rad.next;
          continue;
        }
        if (s.startsWith('\\text', i) || s.startsWith('\\mathrm', i) || s.startsWith('\\mathbf', i)) {
          const cmdMatch = s.slice(i).match(/^\\(text|mathrm|mathbf)/);
          const arg = readBraced(s, i + cmdMatch[0].length);
          const cls = cmdMatch[1] === 'mathbf' ? ' style="font-weight:700"' : '';
          out += `<span${cls}>${escHtml(arg.content)}</span>`;
          i = arg.next;
          continue;
        }
        if (s.startsWith('\\overline', i) && !/[A-Za-z]/.test(s[i + 9] || '')) {
          const arg = readBraced(s, i + 9);
          out += `<span style="text-decoration:overline">${parseSegment(arg.content)}</span>`;
          i = arg.next;
          continue;
        }
        if (s.startsWith('\\underline', i) && !/[A-Za-z]/.test(s[i + 10] || '')) {
          const arg = readBraced(s, i + 10);
          out += `<span style="text-decoration:underline">${parseSegment(arg.content)}</span>`;
          i = arg.next;
          continue;
        }
        if (s.startsWith('\\overset', i) && !/[A-Za-z]/.test(s[i + 8] || '')) {
          const topArg = readBraced(s, i + 8);
          const baseArg = readBraced(s, topArg.next);
          if (/^\\(?:frown|smile)$/.test(topArg.content.trim())) {
            out += `<span class="arc">${parseSegment(baseArg.content)}</span>`;
          } else {
            out += `<span class="overset"><span class="ov-top">${parseSegment(topArg.content)}</span><span>${parseSegment(baseArg.content)}</span></span>`;
          }
          i = baseArg.next;
          continue;
        }
        if ((s.startsWith('\\widehat', i) || s.startsWith('\\widetilde', i)) && !/[A-Za-z]/.test(s[i + (s.startsWith('\\widehat', i) ? 8 : 10)] || '')) {
          const cmdLen = s.startsWith('\\widehat', i) ? 8 : 10;
          const arg = readBraced(s, i + cmdLen);
          out += `<span class="arc">${parseSegment(arg.content)}</span>`;
          i = arg.next;
          continue;
        }
        if ((s.startsWith('\\overrightarrow', i) || s.startsWith('\\vec', i)) && !/[A-Za-z]/.test(s[i + (s.startsWith('\\overrightarrow', i) ? 15 : 4)] || '')) {
          const cmdLen = s.startsWith('\\overrightarrow', i) ? 15 : 4;
          const arg = readBraced(s, i + cmdLen);
          out += `<span class="overset"><span class="ov-top">→</span><span>${parseSegment(arg.content)}</span></span>`;
          i = arg.next;
          continue;
        }
        if (s.startsWith('\\bar', i) && !/[A-Za-z]/.test(s[i + 4] || '')) {
          const arg = readBraced(s, i + 4);
          out += `<span style="text-decoration:overline">${parseSegment(arg.content)}</span>`;
          i = arg.next;
          continue;
        }
        if (s.startsWith('\\dot', i) && !/[A-Za-z]/.test(s[i + 4] || '')) {
          const arg = readBraced(s, i + 4);
          out += `<span class="overset"><span class="ov-top">·</span><span>${parseSegment(arg.content)}</span></span>`;
          i = arg.next;
          continue;
        }
        if (s[i] === '^' || s[i] === '_') {
          const tag = s[i] === '^' ? 'sup' : 'sub';
          const arg = readBraced(s, i + 1);
          out += `<${tag}>${parseSegment(arg.content)}</${tag}>`;
          i = arg.next;
          continue;
        }
        if (s[i] === '\\') {
          const m = s.slice(i).match(/^\\([A-Za-z]+|[{}_%&# ])/);
          if (m) {
            const cmd = m[1];
            const opSet = new Set(['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'log', 'ln', 'lg', 'min', 'max', 'lim', 'mod']);
            if (opSet.has(cmd)) {
              out += `<span class="op">${escHtml(cmd)}</span>`;
              i += m[0].length;
              if (s[i] === ' ') out += ' ';
              while (i < s.length && s[i] === ' ') i++;
              continue;
            }
            const symMap = {
              left: '', right: '', ',': ' ', ';': ' ', '!': '', quad: '　', qquad: '　　',
              times: ' × ', div: ' ÷ ', cdot: ' · ', pm: ' ± ', mp: ' ∓ ',
              neq: ' ≠ ', ne: ' ≠ ', leq: ' ≤ ', le: ' ≤ ', geq: ' ≥ ', ge: ' ≥ ',
              lt: ' < ', gt: ' > ', approx: ' ≈ ', equiv: ' ≡ ', cong: ' ≌ ', sim: ' ∽ ',
              to: ' → ', rightarrow: ' → ', leftarrow: ' ← ', uparrow: ' ↑ ', downarrow: ' ↓ ',
              leftrightarrow: ' ↔ ', Rightarrow: ' ⇒ ', Leftarrow: ' ⇐ ', Leftrightarrow: ' ⇔ ', implies: ' ⇒ ',
              cdots: '…', ldots: '…', dots: '…',
              because: '∵ ', therefore: '∴ ',
              angle: '∠', triangle: '△', perp: '⊥', parallel: '∥', nparallel: '∦', circ: '°',
              odot: '⊙', frown: '⌒', smile: '⌣', checkmark: '✓', infty: '∞',
              varnothing: '∅', emptyset: '∅', mid: ' | ', forall: '∀', exists: '∃',
              pi: 'π', alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', lambda: 'λ', mu: 'μ', omega: 'ω', rho: 'ρ', sigma: 'σ', phi: 'φ', Delta: 'Δ', Omega: 'Ω',
              otimes: ' ⊗ ', oplus: ' ⊕ ', square: '□', diamond: '◇', star: '★', boxed: '',
              in: ' ∈ ', notin: ' ∉ ', subset: ' ⊂ ', subseteq: ' ⊆ ', cup: ' ∪ ', cap: ' ∩ ',
              '{': '{', '}': '}', '%': '%', '&': '&', '#': '#', '_': '_', ' ': ' '
            };
            if (Object.prototype.hasOwnProperty.call(symMap, cmd)) {
              out += escHtml(symMap[cmd]);
            } else {
              out += escHtml(cmd);
            }
            i += m[0].length;
            while (i < s.length && s[i] === ' ' && /[A-Za-z]/.test(cmd)) { i++; break; }
            continue;
          }
        }
        const ch = s[i];
        if (/[A-Za-z]/.test(ch)) {
          let e = i + 1;
          while (e < s.length && /[A-Za-z]/.test(s[e])) e++;
          out += `<var>${escHtml(s.slice(i, e))}</var>`;
          i = e;
          continue;
        }
        if (ch === '-') {
          out += '−';
          i++;
          continue;
        }
        if (ch !== '{' && ch !== '}') {
          out += escHtml(ch);
        }
        i++;
      }
      return out;
    }

    return `<span class="m">${parseSegment(tex.trim())}</span>`;
  }

  function convertRichTextToOfflineHtml(rawHtml, slotCode, blankRegistry) {
    if (!rawHtml) return '';
    const blankTokens = [];
    let work = String(rawHtml).replace(/\[\[(blank_wide|blank):([^\]]*)\]\]/g, (_, kind, inner) => {
      const idx = blankTokens.length;
      blankTokens.push({ kind, inner });
      return `@@OFFLINE_BLANK_${idx}@@`;
    });

    // Convert $$...$$ and $...$ into offline textbook math
    work = work
      .replace(/\$\$([^$]+)\$\$/g, (_, tex) => convertSingleTexToOfflineHtml(tex))
      .replace(/\$([^$]+)\$/g, (_, tex) => convertSingleTexToOfflineHtml(tex));

    // Upgrade standard <table> inside stems into styled .val-table
    work = work.replace(/<table(?![^>]*class=)/gi, '<table class="val-table"');

    // Restore blank inputs
    work = work.replace(/@@OFFLINE_BLANK_(\d+)@@/g, (_, idxStr) => {
      const tok = blankTokens[Number(idxStr)];
      if (!tok) return '';
      const parts = tok.inner.split('|');
      const placeholder = (parts[0] || '').trim() || '填写';
      const accepted = parts.slice(1).join('|').trim();
      const bId = `input-${slotCode.toLowerCase()}-${blankRegistry.length + 1}`;
      blankRegistry.push({ id: bId, slotCode, accepted });
      const wideCls = tok.kind === 'blank_wide' ? ' wide' : '';
      return `<input type="text" id="${escHtml(bId)}" class="blank-input${wideCls}" data-ans="${escHtml(accepted)}" placeholder="${escHtml(placeholder)}" aria-label="${escHtml(slotCode + '填空')}">`;
    });

    return work;
  }

  async function resolveImageToDataUri(rawSrc) {
    if (!rawSrc) return '';
    if (rawSrc.startsWith('data:image/')) return rawSrc;
    const cleanKey = rawSrc.replace(/^\.?\//, '');
    if (global.IMAGE_BASE64_MAP && (global.IMAGE_BASE64_MAP[cleanKey] || global.IMAGE_BASE64_MAP[rawSrc])) {
      return global.IMAGE_BASE64_MAP[cleanKey] || global.IMAGE_BASE64_MAP[rawSrc];
    }
    if (typeof fetch === 'function' && global.location && global.location.protocol !== 'file:') {
      try {
        const resp = await fetch(rawSrc);
        if (resp.ok) {
          const blob = await resp.blob();
          const dataUrl = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
            reader.onerror = () => resolve('');
            reader.readAsDataURL(blob);
          });
          if (dataUrl) return dataUrl;
        }
      } catch (_) {}
    }
    if (typeof global.ensureDocxExportLoaded === 'function') {
      try { await global.ensureDocxExportLoaded(); } catch (_) {}
    }
    if (typeof global.ensureImageBase64Loaded === 'function') {
      try { await global.ensureImageBase64Loaded(); } catch (_) {}
    }
    if (global.IMAGE_BASE64_MAP && (global.IMAGE_BASE64_MAP[cleanKey] || global.IMAGE_BASE64_MAP[rawSrc])) {
      return global.IMAGE_BASE64_MAP[cleanKey] || global.IMAGE_BASE64_MAP[rawSrc];
    }
    return rawSrc;
  }

  async function exportStandaloneHtml(sharedOverride = null) {
    try {
      await ensureAllMathDepsLoaded();
    } catch (_) {}

    const abConfig = getActiveAbConfig(sharedOverride);
    if (!abConfig || !abConfig.sheets) {
      if (typeof showToast === 'function') showToast('当前没有可导出的 A/B 间隔双卷', 'warn');
      return;
    }

    const shared = sharedOverride || (typeof state !== 'undefined' ? state.sharedPaperSession : null);
    const docTitle = ((shared ? shared.title : state.paperTitle) || `${abConfig.kickerLeft || '初中数学'} · A/B 间隔双卷`).trim();
    const byId = getMathBankMap();
    const remediationMapB = pickRemediationVariantsForSheetB(abConfig, byId);
    const allIdsSig = (typeof global.extractQuestionIdsFromAbConfig === 'function'
      ? global.extractQuestionIdsFromAbConfig(abConfig)
      : []).join(',');
    let hashAcc = 5381;
    for (let i = 0; i < allIdsSig.length; i++) {
      hashAcc = ((hashAcc << 5) + hashAcc) ^ allIdsSig.charCodeAt(i);
    }
    const storageKey = `tidian_ab_v2_${(abConfig.sectionId || 'sec').replace(/[^a-zA-Z0-9_]/g, '')}_${(hashAcc >>> 0).toString(36)}`;

    // Pre-resolve all images across both sheets AND embedded remediation variants into offline Base64 Data URIs
    const imageMap = new Map();
    const collectOfflineImagesFromQ = async (qObj, stemStr, figStr) => {
      if (figStr && !imageMap.has(figStr)) {
        imageMap.set(figStr, await resolveImageToDataUri(figStr));
      }
      const inlineImgs = [
        ...String(stemStr || '').matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi),
        ...((qObj?.options || []).flatMap(o => [...String(o).matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)]))
      ];
      for (const m of inlineImgs) {
        if (m[1] && !imageMap.has(m[1])) {
          imageMap.set(m[1], await resolveImageToDataUri(m[1]));
        }
      }
    };
    for (const sk of ['A', 'B']) {
      const sheet = abConfig.sheets[sk];
      for (const part of (sheet?.parts || [])) {
        for (const item of (part.items || [])) {
          const q = byId.get(item.questionId);
          const { stemHtml, figureSrc } = extractStemAndFigure(item, q);
          await collectOfflineImagesFromQ(q, stemHtml, figureSrc);
        }
      }
    }
    for (const remQ of remediationMapB.values()) {
      const remExt = extractStemAndFigure(null, remQ);
      await collectOfflineImagesFromQ(remQ, remExt.stemHtml, remExt.figureSrc);
    }

    const replaceImgSrcs = (htmlStr) => String(htmlStr || '').replace(/(<img\b[^>]*\bsrc=["'])([^"']+)(["'])/gi, (_, pre, src, post) => {
      return `${pre}${imageMap.get(src) || src}${post}`;
    });

    const buildOfflineRemCardHtml = (slotCode, remQ, procId) => {
      if (!remQ) return '';
      const remExt = extractStemAndFigure(null, remQ);
      const resolvedRemFig = remExt.figureSrc ? (imageMap.get(remExt.figureSrc) || remExt.figureSrc) : '';
      const plainRemStem = replaceImgSrcs(convertRichTextToOfflineHtml(String(remQ.stem || '').replace(/<img\b[^>]*>/gi, '').trim(), `${slotCode}_rem`, []));
      const isRemChoice = (remQ.type === 'choice' || remQ.typeName === '单选题') && Array.isArray(remQ.options) && remQ.options.length > 0;
      const cleanRemAns = String(remQ.answer || '').replace(/\$/g, '').replace(/[。．.]+$/, '').trim();
      const isRemAutoBlank = !isRemChoice && (remQ.type === 'blank' || remQ.typeName === '填空题')
        && cleanRemAns.length > 0 && cleanRemAns.length <= 24 && !/<br|<table|[；;，,]/i.test(cleanRemAns);

      let ctrlHtml = '';
      if (isRemChoice) {
        const ansLetter = extractChoiceAnswerLetter(remQ);
        const singleCls = (typeof global.getQuestionOptionsGridClass === 'function' && global.getQuestionOptionsGridClass(remQ.options) === 'is-cols-1') ? ' single-col' : '';
        ctrlHtml = `
            <div class="opt-grid rem-opt-grid${singleCls}" data-rem-mcq="${escHtml(slotCode)}" data-ans="${escHtml(ansLetter)}">
              ${remQ.options.map((optStr, oIdx) => {
                const { letter, body } = extractOptionBody(optStr, oIdx);
                return `<button type="button" class="opt-btn" data-val="${escHtml(letter)}">${escHtml(letter)}. ${replaceImgSrcs(convertRichTextToOfflineHtml(body, `${slotCode}_rem`, []))}</button>`;
              }).join('')}
            </div>`;
      } else if (isRemAutoBlank) {
        ctrlHtml = `
            <div class="rem-blank-row">
              <input type="text" class="rem-blank-inp" data-rem-blank="${escHtml(slotCode)}" data-ans="${escHtml(cleanRemAns)}" placeholder="输入答案">
              <button type="button" class="rem-check-btn" data-rem-check="${escHtml(slotCode)}">核对</button>
            </div>`;
      } else {
        ctrlHtml = `
            <div class="rem-blank-row">
              <button type="button" class="rem-check-btn" data-rem-subj="${escHtml(slotCode)}">查看答案</button>
            </div>`;
      }

      const remFb = buildFeedbackFromQuestion('巩固题', remQ);
      const expHtml = `<b>解析：</b>${convertRichTextToOfflineHtml(remFb.headHtml.replace(/^巩固题\s*—\s*/, ''), `${slotCode}_rem`, [])}．${replaceImgSrcs(convertRichTextToOfflineHtml(remFb.bodyHtml, `${slotCode}_rem`, []))}`;

      return `
          <div class="rem-card" data-rem-card="${escHtml(slotCode)}">
            <div class="rem-kicker">
              <span>🎯 同类巩固题（${procId ? `${escHtml(procId)} · ` : ''}${escHtml(remQ.id)}）</span>
              <span class="rem-status" data-rem-status="${escHtml(slotCode)}">再练 1 道同类题巩固</span>
            </div>
            <div class="${resolvedRemFig ? 'q-body-grid' : ''}">
              <div class="q-text">
                <div>${plainRemStem}</div>
                ${ctrlHtml}
              </div>
              ${resolvedRemFig ? `<div class="q-fig"><img src="${escHtml(resolvedRemFig)}" alt="巩固题配图"></div>` : ''}
            </div>
            <div class="rem-exp" data-rem-exp="${escHtml(slotCode)}">${expHtml}</div>
          </div>`;
    };

    const buildSheetExportHtml = (sk) => {
      const sheet = abConfig.sheets[sk];
      const isB = sk === 'B';
      const blankRegistry = [];
      const feedbackList = [];
      const stratOpts = Array.isArray(sheet.strategyOptions) ? sheet.strategyOptions : [];

      const buildOfflineConfHtml = (slotCode) => `
          <span class="conf-group" data-conf-q="${escHtml(slotCode)}">
            <span>把握：</span>
            <button type="button" class="conf-btn" data-conf="sure">笃定</button>
            <button type="button" class="conf-btn" data-conf="unsure">犹豫</button>
          </span>`;

      const tb = sheet.theoryBanner;
      const tbHtml = (tb && (tb.heading || tb.bodyHtml)) ? `
    <div class="theory-banner${isB ? ' amber' : ''} research-only">
      <div class="theory-banner-head"><span>${escHtml(tb.heading || '')}</span></div>
      <div>${convertRichTextToOfflineHtml(tb.bodyHtml || '', sk, blankRegistry)}</div>
      ${Array.isArray(tb.pills) && tb.pills.length ? `
      <div class="theory-pills">
        ${tb.pills.map(p => `<span class="pill pill-${escHtml(p.tone || 'indigo')}">${convertRichTextToOfflineHtml(escHtml(p.text || ''), sk, [])}</span>`).join('')}
      </div>` : ''}
    </div>` : '';

      const gateHtml = (!isB && sheet.gate0 && sheet.gate0.enabled && sheet.gate0.promptHtml) ? `
    <div class="gate-strip">
      <div>${convertRichTextToOfflineHtml(sheet.gate0.promptHtml, 'GATE0', blankRegistry)}</div>
      <button type="button" id="btn-gate-b" class="gate-btn">${escHtml(sheet.gate0.ctaLabel || '直达 B 卷 →')}</button>
    </div>` : '';

      const partsHtml = (sheet.parts || []).map(part => {
        const tone = part.tone || (isB ? 'amber' : 'indigo');
        const hdrCls = tone === 'amber' ? ' path-b' : (tone === 'emerald' ? ' part-ext' : '');
        const schemaHtml = part.schemaCardHtml ? `
      <div class="schema-card${tone === 'amber' ? ' path-b' : ''}">
        ${convertRichTextToOfflineHtml(part.schemaCardHtml, sk, blankRegistry)}
      </div>` : '';

        const itemsHtml = (part.items || []).map((item, idx) => {
          const q = byId.get(item.questionId);
          const slotCode = item.slotCode || `${sk}${idx + 1}`;
          const { stemHtml, figureSrc, figureAlt } = extractStemAndFigure(item, q);
          const renderedStem = replaceImgSrcs(convertRichTextToOfflineHtml(stemHtml, slotCode, blankRegistry));
          const resolvedFig = figureSrc ? (imageMap.get(figureSrc) || figureSrc) : '';

          const numCls = tone === 'amber' ? ' path-b' : (tone === 'emerald' ? ' ext' : '');
          const bdgCls = tone === 'amber' ? ' amber' : (tone === 'emerald' ? ' emerald' : '');

          const hasPathGate = Boolean(isB && item.strategyAnswer && stratOpts.length);
          const pathGateHtml = hasPathGate ? `
        <div class="path-gate" data-path-q="${escHtml(slotCode)}" data-path-ans="${escHtml(item.strategyAnswer)}">
          <span class="path-gate-label">思路预判：</span>
          ${stratOpts.map(o => `<button type="button" class="path-chip" data-path="${escHtml(o.id)}">${convertRichTextToOfflineHtml(escHtml(o.label), slotCode, [])}</button>`).join('')}
          ${buildOfflineConfHtml(slotCode)}
        </div>` : '';

          let workedHtml = '';
          if (item.workedBox && (item.workedBox.labelHtml || (item.workedBox.steps && item.workedBox.steps.length) || item.workedBox.selfExplain)) {
            const wbTone = item.workedBox.tone || tone;
            const wbCls = wbTone === 'amber' ? ' path-b' : (wbTone === 'emerald' ? ' ext' : '');
            const se = item.workedBox.selfExplain;
            let seHtml = '';
            if (se && se.promptHtml && Array.isArray(se.options) && se.options.length >= 2) {
              const seAns = Number(se.ansIndex) === 1 ? 1 : 0;
              seHtml = `
            <div class="self-explain" data-se-slot="${escHtml(slotCode)}" data-se-ans="${seAns}">
              <div class="se-row">
                <span class="se-prompt">💡 ${convertRichTextToOfflineHtml(se.promptHtml, slotCode, [])}</span>
                <span class="se-opts">
                  <button type="button" class="se-chip" data-se-idx="0">${convertRichTextToOfflineHtml(se.options[0], slotCode, [])}</button>
                  <button type="button" class="se-chip" data-se-idx="1">${convertRichTextToOfflineHtml(se.options[1], slotCode, [])}</button>
                </span>
              </div>
              <div class="se-exp" data-se-exp="${escHtml(slotCode)}">${convertRichTextToOfflineHtml(se.explainHtml || '', slotCode, [])}</div>
            </div>`;
            }
            workedHtml = `
          <div class="worked-box${wbCls}">
            ${item.workedBox.labelHtml ? `<div class="worked-label">${convertRichTextToOfflineHtml(item.workedBox.labelHtml, slotCode, blankRegistry)}</div>` : ''}
            ${(item.workedBox.steps || []).map(st => `
            <div class="step-row">
              ${st.code ? `<span class="step-code">${escHtml(st.code)}</span>` : ''}
              <span>${replaceImgSrcs(convertRichTextToOfflineHtml(st.html || '', slotCode, blankRegistry)).replace(/ab-step-note/g, 'step-note')}</span>
            </div>`).join('')}
            ${seHtml}
          </div>`;
          }

          let optsHtml = '';
          const isChoice = q && (q.type === 'choice' || q.typeName === '单选题') && Array.isArray(q.options) && q.options.length > 0;
          if (isChoice && item.role !== 'worked') {
            const ansLetter = extractChoiceAnswerLetter(q);
            const singleCls = (typeof global.getQuestionOptionsGridClass === 'function' && global.getQuestionOptionsGridClass(q.options) === 'is-cols-1') ? ' single-col' : '';
            optsHtml = `
          <div class="opt-grid main-opt-grid${singleCls}" data-q="${escHtml(slotCode)}" data-ans="${escHtml(ansLetter)}">
            ${q.options.map((optStr, oIdx) => {
              const { letter, body } = extractOptionBody(optStr, oIdx);
              return `<button type="button" class="opt-btn" data-val="${escHtml(letter)}">${escHtml(letter)}. ${replaceImgSrcs(convertRichTextToOfflineHtml(body, slotCode, blankRegistry))}</button>`;
            }).join('')}
          </div>`;
          }

          let writeHtml = '';
          if (item.writeSpace && Number(item.writeSpace.lines) > 0) {
            const lc = Math.min(10, Math.max(1, Number(item.writeSpace.lines)));
            writeHtml = `
          <div class="write-space">
            ${item.writeSpace.headHtml ? `<div class="write-space-head">${convertRichTextToOfflineHtml(item.writeSpace.headHtml, slotCode, blankRegistry)}</div>` : ''}
            ${Array.from({ length: lc }, () => '<div class="ruled-line"></div>').join('')}
          </div>`;
          }

          const fb = (item.feedbackHeadHtml || item.feedbackBodyHtml)
            ? { headHtml: item.feedbackHeadHtml || slotCode, bodyHtml: item.feedbackBodyHtml || '' }
            : buildFeedbackFromQuestion(slotCode, q);
          const remQ = isB ? remediationMapB.get(slotCode) : null;
          const procId = resolveSlotProcedureId(item, abConfig);
          feedbackList.push(`
        <div class="ans-item" data-fb-slot="${escHtml(slotCode)}">
          <div class="ans-head-row">
            <div class="ans-head-left">
              <span class="ans-head">${convertRichTextToOfflineHtml(fb.headHtml, slotCode, [])}</span>
              ${isB ? `<span class="meta-holder" data-meta-slot="${escHtml(slotCode)}"></span>` : ''}
            </div>
            ${remQ ? `<button type="button" class="rem-toggle-btn" data-rem-toggle="${escHtml(slotCode)}">🎯 同类巩固 ▼</button>` : ''}
          </div>
          <div>${replaceImgSrcs(convertRichTextToOfflineHtml(fb.bodyHtml, slotCode, []))}</div>
          ${remQ ? buildOfflineRemCardHtml(slotCode, remQ, procId) : ''}
        </div>`);

          const idTag = `${item.questionId}${item.partLabel || ''}${item.procTag ? ` · ${item.procTag}` : ''}`;
          return `
      <div class="q-card" data-card-slot="${escHtml(slotCode)}">
        <div class="q-top">
          <div class="q-num-wrap">
            <span class="q-num${numCls}">${escHtml(slotCode)}</span>
            ${item.badge ? `<span class="q-badge${bdgCls}">${convertRichTextToOfflineHtml(escHtml(item.badge), slotCode, [])}</span>` : ''}
            ${item.researchBadge ? `<span class="q-badge slate research-only">${convertRichTextToOfflineHtml(escHtml(item.researchBadge), slotCode, [])}</span>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-left:auto">
            ${isB && !hasPathGate ? buildOfflineConfHtml(slotCode) : ''}
            <span class="q-id-tag research-only">${escHtml(idTag)}</span>
          </div>
        </div>
        ${pathGateHtml}
        <div class="${resolvedFig ? 'q-body-grid' : ''}">
          <div class="q-text">
            ${renderedStem}
            ${workedHtml}
            ${optsHtml}
            ${writeHtml}
          </div>
          ${resolvedFig ? `<div class="q-fig"><img src="${escHtml(resolvedFig)}" alt="${escHtml(figureAlt)}"></div>` : ''}
        </div>
      </div>`;
        }).join('');

        return `
    <section class="part-block">
      <div class="part-header${hdrCls}">
        <h2 class="part-title">${convertRichTextToOfflineHtml(escHtml(part.title || ''), sk, [])}</h2>
        ${part.researchSub ? `<span class="part-sub research-only">${convertRichTextToOfflineHtml(escHtml(part.researchSub), sk, [])}</span>` : ''}
      </div>
      ${schemaHtml}
      ${itemsHtml}
    </section>`;
      }).join('');

      const dt = sheet.decisionTable;
      const dtHtml = (dt && Array.isArray(dt.headers) && Array.isArray(dt.rows) && dt.rows.length > 0) ? `
        <table class="dt-table">
          <thead><tr>${dt.headers.map(h => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>
            ${dt.rows.map(row => `<tr>${(row || []).map(c => `<td>${convertRichTextToOfflineHtml(c, sk, [])}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>` : '';

      const totalQ = (sheet.parts || []).reduce((s, p) => s + ((p.items || []).length), 0);
      const bridgeHtml = (!isB && sheet.bridgeCard && sheet.bridgeCard.html) ? `
    <div class="bridge-card">
      <div>${convertRichTextToOfflineHtml(sheet.bridgeCard.html, 'BRIDGE', [])}</div>
      <button type="button" id="btn-goto-b" class="bridge-btn">${escHtml(sheet.bridgeCard.ctaLabel || '前往 B 卷 →')}</button>
    </div>` : '';

      return `
  <article id="sheet-${sk.toLowerCase()}" class="sheet${sk === 'A' ? ' active' : ''}" aria-label="${escHtml(sheet.tabLabel || sk + '卷')}">
    ${tbHtml}
    <div class="exam-header">
      <div class="exam-kicker">
        <span>${escHtml(abConfig.kickerLeft || '')}</span>
        <span>${escHtml(sheet.kickerRight || '')}</span>
      </div>
      <h1 class="exam-title">${escHtml(sheet.title || '')}</h1>
      <div class="exam-meta-row">
        <span>班级：<span class="meta-line"></span></span>
        <span>姓名：<span class="meta-line"></span></span>
        ${isB ? '<span>距 A 卷间隔：<span class="meta-line" style="min-width:44px"></span>天</span>' : '<span>日期：<span class="meta-line"></span></span>'}
        <span>${escHtml(sheet.selfEvalText || '')}</span>
      </div>
    </div>
    ${gateHtml}
    ${partsHtml}
    <section class="feedback-wrap">
      <button type="button" id="toggle-ans-${sk.toLowerCase()}" class="feedback-toggle${isB ? ' amber' : ''}" aria-expanded="false">
        <span>${escHtml(isB ? '展开 B 卷答案与易错总结' : `展开 A 卷答案与解析（做完 ${totalQ} 题后查看）`)}</span>
        <span id="arrow-ans-${sk.toLowerCase()}">▼</span>
      </button>
      <div id="panel-ans-${sk.toLowerCase()}" class="feedback-body">
        <div id="score-${sk.toLowerCase()}" class="score-bar"></div>
        ${dtHtml}
        ${feedbackList.join('')}
      </div>
    </section>
    ${bridgeHtml}
  </article>`;
    };

    const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escHtml(docTitle)}</title>
<style>
  :root {
    --ink: #1e293b; --ink-soft: #475569; --ink-muted: #64748b;
    --paper: #ffffff; --bg: #eef2f6; --line: #cbd5e1; --line-light: #e2e8f0;
    --indigo: #3730a3; --indigo-bg: #eef2ff; --indigo-bd: #c7d2fe;
    --amber: #b45309; --amber-bg: #fffbeb; --amber-bd: #fde68a;
    --emerald: #047857; --emerald-bg: #ecfdf5; --emerald-bd: #a7f3d0;
    --rose: #be123c; --rose-bg: #fff1f2; --rose-bd: #fecdd3;
    --slate-bg: #f8fafc;
    --font-sans: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    --font-serif: "Songti SC", "STSong", "SimSun", Georgia, serif;
    --font-math: "Times New Roman", "STIX Two Math", Georgia, serif;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: var(--bg); color: var(--ink); font-family: var(--font-sans); font-size: 14.5px; line-height: 1.65; -webkit-font-smoothing: antialiased; }
  .m { font-family: var(--font-math); font-style: normal; white-space: nowrap; }
  .m var { font-style: italic; font-family: var(--font-math); }
  .m .op { font-style: normal; font-family: var(--font-math); }
  .m sup, .m sub { font-size: 0.72em; line-height: 0; }
  .m .rad { border-top: 1px solid currentColor; padding: 0 2px; }
  .m .arc { position: relative; display: inline-block; padding-top: 0.18em; }
  .m .arc::before { content: "⌒"; position: absolute; left: 0; right: 0; top: -0.52em; text-align: center; font-size: 0.78em; line-height: 1; pointer-events: none; }
  .m .overset { display: inline-flex; flex-direction: column; align-items: center; vertical-align: bottom; line-height: 1.02; }
  .m .overset .ov-top { font-size: 0.68em; line-height: 0.85; }
  .cases-wrap { display: inline-flex; align-items: center; vertical-align: middle; gap: 3px; }
  .cases-rows { display: inline-flex; flex-direction: column; align-items: flex-start; line-height: 1.35; font-size: 0.92em; }
  .frac { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 2px; font-size: 0.85em; line-height: 1.05; }
  .frac .num { border-bottom: 1px solid currentColor; padding: 0 3px; }
  .frac .den { padding: 0 3px; }
  .toolbar { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,0.96); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); padding: 10px 16px; }
  .toolbar-inner { max-width: 920px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
  .seg-group { display: inline-flex; background: #e2e8f0; padding: 3px; border-radius: 9px; gap: 3px; }
  .seg-btn { border: none; background: transparent; color: var(--ink-soft); font-family: inherit; font-size: 13px; font-weight: 600; padding: 6px 12px; border-radius: 7px; cursor: pointer; transition: all 0.16s ease; white-space: nowrap; }
  .seg-btn:hover { color: var(--ink); }
  .seg-btn.active { background: #ffffff; color: var(--indigo); box-shadow: 0 1px 3px rgba(15,23,42,0.12); }
  .seg-btn.active.sheet-b-tab { color: var(--amber); }
  .toolbar-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .btn-print { border: 1px solid var(--line); background: #ffffff; color: var(--ink); font-family: inherit; font-size: 13px; font-weight: 600; padding: 6px 12px; border-radius: 8px; cursor: pointer; }
  .btn-print:hover { background: var(--slate-bg); }
  .stage { max-width: 920px; margin: 18px auto 40px; padding: 0 12px; }
  .sheet { display: none; background: var(--paper); border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 8px 28px rgba(15,23,42,0.06); padding: 28px 34px 36px; }
  .sheet.active { display: block; }
  body.mode-print .research-only { display: none !important; }
  .theory-banner { border-radius: 10px; padding: 14px 16px; margin-bottom: 18px; border: 1px solid var(--indigo-bd); background: var(--indigo-bg); font-size: 13px; }
  .theory-banner.amber { border-color: var(--amber-bd); background: var(--amber-bg); }
  .theory-banner-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-weight: 700; color: var(--indigo); margin-bottom: 6px; }
  .theory-banner.amber .theory-banner-head { color: var(--amber); }
  .theory-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .pill { display: inline-flex; align-items: center; font-size: 11.5px; font-weight: 600; padding: 2px 8px; border-radius: 999px; border: 1px solid transparent; background: #ffffff; }
  .pill-indigo { color: var(--indigo); border-color: var(--indigo-bd); }
  .pill-amber { color: var(--amber); border-color: var(--amber-bd); }
  .pill-emerald { color: var(--emerald); border-color: var(--emerald-bd); }
  .gate-strip { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; margin-bottom: 16px; border-radius: 8px; border: 1px solid var(--amber-bd); background: #fffdf5; font-size: 13px; }
  .gate-btn { border: 1px solid var(--amber); background: #ffffff; color: var(--amber); font-family: inherit; font-size: 12.5px; font-weight: 700; padding: 5px 12px; border-radius: 7px; cursor: pointer; white-space: nowrap; }
  .gate-btn:hover { background: var(--amber); color: #ffffff; }
  .exam-header { border-bottom: 2px solid var(--ink); padding-bottom: 12px; margin-bottom: 16px; }
  .exam-kicker { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 12px; color: var(--ink-muted); margin-bottom: 4px; }
  .exam-title { margin: 0; font-family: var(--font-serif); font-size: 22px; font-weight: 700; letter-spacing: 0.02em; color: var(--ink); }
  .exam-meta-row { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 10px; font-size: 13px; color: var(--ink-soft); }
  .meta-line { display: inline-block; min-width: 72px; border-bottom: 1px solid var(--ink-soft); height: 16px; vertical-align: bottom; margin-left: 4px; }
  .part-block { margin-top: 22px; }
  .part-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding: 8px 12px; border-radius: 8px; margin-bottom: 12px; border-left: 4px solid var(--indigo); background: var(--slate-bg); }
  .part-header.path-b { border-left-color: var(--amber); }
  .part-header.part-ext { border-left-color: var(--emerald); }
  .part-title { font-size: 15.5px; font-weight: 700; color: var(--ink); margin: 0; }
  .part-sub { font-size: 12px; color: var(--ink-muted); }
  .schema-card { border: 1px dashed var(--indigo-bd); background: #f8faff; border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; font-size: 13.5px; }
  .schema-card.path-b { border-color: var(--amber-bd); background: #fffdf5; }
  .schema-card strong { color: var(--indigo); }
  .schema-card.path-b strong { color: var(--amber); }
  .q-card { border: 1px solid var(--line-light); border-radius: 10px; padding: 14px 16px; margin-bottom: 14px; background: #ffffff; break-inside: avoid; }
  .q-top { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
  .q-num-wrap { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .q-num { display: inline-flex; align-items: center; justify-content: center; min-width: 28px; height: 24px; padding: 0 7px; border-radius: 6px; background: var(--ink); color: #ffffff; font-size: 12.5px; font-weight: 700; }
  .q-num.path-b { background: var(--amber); }
  .q-num.ext { background: var(--emerald); }
  .q-badge { font-size: 11.5px; font-weight: 600; padding: 2px 8px; border-radius: 999px; background: var(--indigo-bg); color: var(--indigo); }
  .q-badge.amber { background: var(--amber-bg); color: var(--amber); }
  .q-badge.emerald { background: var(--emerald-bg); color: var(--emerald); }
  .q-badge.slate { background: #f1f5f9; color: var(--ink-soft); }
  .q-id-tag { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; color: var(--ink-muted); }
  .q-body-grid { display: flex; gap: 16px; align-items: flex-start; }
  .q-text { flex: 1; min-width: 0; }
  .q-fig { flex: 0 0 auto; max-width: 220px; text-align: center; background: #ffffff; border: 1px solid var(--line-light); border-radius: 8px; padding: 6px; }
  .q-fig img { max-width: 100%; max-height: 140px; height: auto; display: block; margin: 0 auto; }
  .worked-box { margin-top: 10px; border-radius: 8px; border: 1px solid var(--indigo-bd); background: #f8faff; padding: 11px 14px; font-size: 13.5px; }
  .worked-box.path-b { border-color: var(--amber-bd); background: #fffdf5; }
  .worked-box.ext { border-color: var(--emerald-bd); background: #f5fdf9; }
  .worked-label { font-size: 12px; font-weight: 700; color: var(--indigo); margin-bottom: 6px; }
  .worked-box.path-b .worked-label { color: var(--amber); }
  .worked-box.ext .worked-label { color: var(--emerald); }
  .step-row { display: flex; gap: 10px; margin: 5px 0; align-items: baseline; }
  .step-code { flex: 0 0 auto; font-size: 11.5px; font-weight: 700; color: var(--indigo); background: #e0e7ff; padding: 1px 6px; border-radius: 4px; }
  .worked-box.path-b .step-code { color: var(--amber); background: #fef3c7; }
  .worked-box.ext .step-code { color: var(--emerald); background: #d1fae5; }
  .step-note { font-size: 12px; color: var(--ink-muted); margin-left: 6px; }
  .self-explain { margin-top: 8px; padding-top: 8px; border-top: 1px dashed rgba(99,102,241,0.3); font-size: 12.5px; }
  .worked-box.path-b .self-explain { border-top-color: rgba(217,119,6,0.34); }
  .se-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }
  .se-prompt { font-weight: 600; color: var(--ink); }
  .se-opts { display: inline-flex; flex-wrap: wrap; gap: 6px; }
  .se-chip { border: 1px solid var(--line); background: #ffffff; color: var(--ink); font-family: inherit; font-size: 12px; font-weight: 600; padding: 2px 10px; border-radius: 999px; cursor: pointer; }
  .se-chip.hit { border-color: var(--emerald); background: var(--emerald-bg); color: var(--emerald); }
  .se-chip.miss { border-color: var(--rose); background: var(--rose-bg); color: var(--rose); }
  .se-chip.ans { border-color: var(--emerald); color: var(--emerald); }
  .se-exp { display: none; margin-top: 5px; font-size: 12px; color: var(--emerald); }
  .se-exp.open { display: block; }
  .se-exp.miss { color: var(--rose); }
  .conf-group { display: inline-flex; align-items: center; gap: 4px; margin-left: auto; font-size: 11.5px; color: var(--ink-muted); }
  .conf-btn { border: 1px solid var(--line); background: #ffffff; color: var(--ink-muted); font-family: inherit; font-size: 11.5px; font-weight: 600; padding: 1.5px 8px; border-radius: 999px; cursor: pointer; }
  .conf-btn.sure { background: var(--indigo-bg); border-color: var(--indigo); color: var(--indigo); }
  .conf-btn.unsure { background: var(--amber-bg); border-color: var(--amber); color: var(--amber); }
  .ans-head-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; margin-bottom: 4px; }
  .ans-head-left { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .meta-badge { display: inline-flex; align-items: center; font-size: 11.5px; font-weight: 700; padding: 1.5px 8px; border-radius: 999px; }
  .meta-blind { background: var(--rose-bg); border: 1px solid var(--rose-bd); color: var(--rose); }
  .meta-fragile { background: var(--amber-bg); border: 1px solid var(--amber-bd); color: var(--amber); }
  .meta-master { background: var(--emerald-bg); border: 1px solid var(--emerald-bd); color: var(--emerald); }
  .meta-fix { background: #fff7ed; border: 1px solid #fed7aa; color: #c2410c; }
  .rem-toggle-btn { border: 1px solid var(--amber-bd); background: #ffffff; color: var(--amber); font-family: inherit; font-size: 11.5px; font-weight: 700; padding: 2px 9px; border-radius: 999px; cursor: pointer; }
  .rem-toggle-btn.open { background: var(--amber-bg); border-color: var(--amber); }
  .rem-card { display: none; margin-top: 8px; padding: 10px 12px; border-radius: 8px; border: 1px dashed #fcd34d; background: #fffdf7; font-size: 13px; }
  .rem-card.open { display: block; }
  .rem-kicker { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; font-size: 11.5px; font-weight: 700; color: var(--amber); margin-bottom: 6px; }
  .rem-status.pass { color: var(--emerald); }
  .rem-status.retry { color: var(--rose); }
  .rem-blank-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
  .rem-blank-inp { border: none; border-bottom: 1.5px solid var(--amber); background: #ffffff; color: var(--ink); font-family: var(--font-math); font-size: 14px; padding: 2px 8px; width: 150px; text-align: center; }
  .rem-blank-inp.ok { border-bottom-color: var(--emerald); background: var(--emerald-bg); color: var(--emerald); font-weight: 600; }
  .rem-blank-inp.err { border-bottom-color: var(--rose); background: var(--rose-bg); color: var(--rose); }
  .rem-check-btn { border: 1px solid var(--amber); background: #ffffff; color: var(--amber); font-family: inherit; font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 6px; cursor: pointer; }
  .rem-exp { display: none; margin-top: 7px; padding-top: 6px; border-top: 1px dashed var(--line-light); font-size: 12px; color: var(--ink-soft); }
  .rem-exp.open { display: block; }
  .blank-input { border: none; border-bottom: 1.5px solid var(--indigo); background: #ffffff; color: var(--ink); font-family: var(--font-math); font-size: 14px; padding: 1px 6px; width: 86px; text-align: center; border-radius: 3px 3px 0 0; }
  .blank-input.wide { width: 136px; }
  .blank-input:focus { outline: none; background: var(--indigo-bg); }
  .blank-input.ok { border-bottom-color: var(--emerald); background: var(--emerald-bg); color: var(--emerald); font-weight: 600; }
  .blank-input.err { border-bottom-color: var(--rose); background: var(--rose-bg); color: var(--rose); }
  .write-space { margin-top: 10px; border: 1px dashed var(--line); border-radius: 8px; padding: 10px 12px; background: #fcfdff; }
  .write-space-head { font-size: 12px; color: var(--ink-muted); margin-bottom: 6px; }
  .ruled-line { height: 24px; border-bottom: 1px solid #e2e8f0; }
  .opt-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
  .opt-grid.single-col { grid-template-columns: 1fr; }
  .opt-btn { text-align: left; border: 1px solid var(--line); background: #ffffff; color: var(--ink); font-family: inherit; font-size: 13.5px; padding: 8px 11px; border-radius: 8px; cursor: pointer; transition: all 0.14s ease; }
  .opt-btn:hover { border-color: var(--indigo); background: #f8faff; }
  .opt-btn.selected { border-color: var(--indigo); background: var(--indigo-bg); font-weight: 600; }
  .opt-btn.correct { border-color: var(--emerald); background: var(--emerald-bg); color: var(--emerald); font-weight: 600; }
  .opt-btn.wrong { border-color: var(--rose); background: var(--rose-bg); color: var(--rose); }
  .path-gate { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 10px; padding: 7px 10px; background: #f8fafc; border: 1px solid var(--line-light); border-radius: 8px; font-size: 12.5px; }
  .path-gate-label { font-weight: 700; color: var(--ink-soft); margin-right: 4px; }
  .path-chip { border: 1px solid var(--line); background: #ffffff; color: var(--ink-soft); font-family: inherit; font-size: 12px; font-weight: 600; padding: 3px 10px; border-radius: 999px; cursor: pointer; transition: all 0.14s ease; }
  .path-chip:hover { border-color: var(--amber); color: var(--amber); }
  .path-chip.picked { background: var(--amber-bg); border-color: var(--amber); color: var(--amber); }
  .path-chip.hit { background: var(--emerald-bg); border-color: var(--emerald); color: var(--emerald); }
  .path-chip.miss { background: var(--rose-bg); border-color: var(--rose); color: var(--rose); }
  .val-table, .dt-table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 13px; background: #ffffff; }
  .val-table th, .val-table td, .dt-table th, .dt-table td { border: 1px solid var(--line); padding: 7px 10px; text-align: center; }
  .dt-table th, .dt-table td { text-align: left; vertical-align: top; }
  .val-table th, .dt-table th { background: #f1f5f9; font-weight: 700; }
  .feedback-wrap { margin-top: 26px; border-top: 2px dashed var(--line); padding-top: 16px; }
  .feedback-toggle { width: 100%; display: flex; align-items: center; justify-content: space-between; border: 1px solid var(--indigo-bd); background: var(--indigo-bg); color: var(--indigo); font-family: inherit; font-size: 14px; font-weight: 700; padding: 11px 16px; border-radius: 10px; cursor: pointer; }
  .feedback-toggle.amber { border-color: var(--amber-bd); background: var(--amber-bg); color: var(--amber); }
  .feedback-body { display: none; margin-top: 14px; border: 1px solid var(--line-light); border-radius: 10px; padding: 16px 18px; background: #fcfdff; font-size: 13.5px; }
  .feedback-body.open { display: block; }
  .score-bar { display: flex; flex-wrap: wrap; gap: 12px; padding: 10px 14px; background: #ffffff; border: 1px solid var(--line-light); border-radius: 8px; margin-bottom: 14px; font-size: 13px; font-weight: 600; }
  .ans-item { padding: 10px 0; border-bottom: 1px solid var(--line-light); }
  .ans-item:last-child { border-bottom: none; }
  .ans-head { font-weight: 700; color: var(--ink); margin-bottom: 4px; }
  .bridge-card { margin-top: 20px; border-radius: 10px; border: 1px solid var(--amber-bd); background: var(--amber-bg); padding: 14px 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
  .bridge-btn { border: none; background: var(--amber); color: #ffffff; font-family: inherit; font-size: 13px; font-weight: 700; padding: 8px 14px; border-radius: 8px; cursor: pointer; }
  @media (max-width: 680px) {
    .sheet { padding: 18px 16px 26px; }
    .q-body-grid { flex-direction: column; }
    .q-fig { max-width: 100%; width: 100%; }
    .opt-grid { grid-template-columns: 1fr; }
    .exam-title { font-size: 19px; }
  }
  @media print {
    body { background: #ffffff; font-size: 12.5px; }
    .toolbar, .bridge-card, .gate-strip, .research-only { display: none !important; }
    .stage { max-width: 100%; margin: 0; padding: 0; }
    .sheet { border: none; box-shadow: none; padding: 0; border-radius: 0; }
    .sheet:not(.active) { display: none !important; }
    .q-card { border-color: #cbd5e1; page-break-inside: avoid; }
    .feedback-toggle, .conf-group, .rem-toggle-btn, .rem-card { display: none !important; }
    .blank-input::placeholder, .rem-blank-inp::placeholder { color: transparent !important; }
  }
</style>
</head>
<body class="mode-research">
<header class="toolbar">
  <div class="toolbar-inner">
    <div class="seg-group" role="tablist" aria-label="A/B 双卷切换">
      <button type="button" id="tab-a" class="seg-btn active" role="tab" aria-selected="true">${escHtml(abConfig.sheets.A.tabLabel || 'A 卷 · 新授')}</button>
      <button type="button" id="tab-b" class="seg-btn sheet-b-tab" role="tab" aria-selected="false">${escHtml(abConfig.sheets.B.tabLabel || 'B 卷 · 隔日巩固')}</button>
    </div>
    <div class="toolbar-right">
      <div class="seg-group" role="group" aria-label="视图模式">
        <button type="button" id="btn-research" class="seg-btn active">教研版</button>
        <button type="button" id="btn-print-view" class="seg-btn">学生版</button>
      </div>
      <button type="button" id="btn-reset" class="btn-print" title="清空本地暂存的作答进度">清空重做</button>
      <button type="button" id="btn-print" class="btn-print">打印当前卷</button>
    </div>
  </div>
</header>
<main class="stage">
${buildSheetExportHtml('A')}
${buildSheetExportHtml('B')}
</main>
<script>
(function () {
  var STORAGE_KEY = '${escHtml(storageKey)}';
  var defaultState = function () {
    return { sheet: 'A', mode: 'research', mcq: {}, blanks: {}, path: {}, conf: {}, se: {}, remMcq: {}, remBlank: {}, remChecked: {}, remSubj: {}, remOpen: {}, openA: false, openB: false };
  };
  var st = defaultState();
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        for (var k in parsed) { if (Object.prototype.hasOwnProperty.call(st, k)) st[k] = parsed[k]; }
      }
    }
  } catch (_) {}
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  var tabA = document.getElementById('tab-a'), tabB = document.getElementById('tab-b');
  var sheetA = document.getElementById('sheet-a'), sheetB = document.getElementById('sheet-b');
  var btnRes = document.getElementById('btn-research'), btnPrv = document.getElementById('btn-print-view');

  ${splitAcceptedBlankCandidates.toString()}
  ${normalizeMathAnswerToken.toString()}
  ${parseNumericTokenValue.toString()}
  ${isBlankAnswerMatch.toString()}
  var matchBlank = isBlankAnswerMatch;
  function setMode(m) {
    st.mode = m === 'print' ? 'print' : 'research';
    document.body.className = st.mode === 'print' ? 'mode-print' : 'mode-research';
    btnRes.classList.toggle('active', st.mode !== 'print');
    btnPrv.classList.toggle('active', st.mode === 'print');
    saveState();
  }
  function setSheet(k, noScroll) {
    st.sheet = k === 'B' ? 'B' : 'A';
    var isA = st.sheet === 'A';
    tabA.classList.toggle('active', isA); tabB.classList.toggle('active', !isA);
    sheetA.classList.toggle('active', isA); sheetB.classList.toggle('active', !isA);
    saveState();
    if (!noScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function evalSlotOutcome(cardEl, qid) {
    var g = cardEl.querySelector('.main-opt-grid');
    if (g) {
      var pk = st.mcq[qid];
      if (!pk) return 'unanswered';
      return pk === g.getAttribute('data-ans') ? 'correct' : 'wrong';
    }
    var inps = cardEl.querySelectorAll('.blank-input');
    var scored = [];
    inps.forEach(function (inp) { if (inp.getAttribute('data-ans')) scored.push(inp); });
    if (scored.length > 0) {
      var filled = 0, okAll = true;
      scored.forEach(function (inp) {
        if (inp.value.trim()) {
          filled++;
          if (!matchBlank(inp.value, inp.getAttribute('data-ans'))) okAll = false;
        } else { okAll = false; }
      });
      if (filled === 0) return 'unanswered';
      return okAll ? 'correct' : 'wrong';
    }
    return 'subjective';
  }
  function renderSheet(k) {
    var root = k === 'A' ? sheetA : sheetB;
    var rev = k === 'A' ? st.openA : st.openB;
    document.getElementById('panel-ans-' + k.toLowerCase()).classList.toggle('open', rev);
    document.getElementById('arrow-ans-' + k.toLowerCase()).textContent = rev ? '▲' : '▼';

    // Worked-example Self-Explanation Micro-Prompts
    root.querySelectorAll('.self-explain').forEach(function (box) {
      var slot = box.getAttribute('data-se-slot'), ans = Number(box.getAttribute('data-se-ans'));
      var pk = st.se[slot], has = (pk === 0 || pk === 1), hit = has && pk === ans;
      box.querySelectorAll('.se-chip').forEach(function (ch) {
        var idx = Number(ch.getAttribute('data-se-idx'));
        ch.classList.remove('hit', 'miss', 'ans');
        if (has) {
          if (idx === pk) ch.classList.add(hit ? 'hit' : 'miss');
          else if (idx === ans) ch.classList.add('ans');
        }
      });
      var expEl = box.querySelector('[data-se-exp]');
      if (expEl) {
        expEl.classList.toggle('open', has);
        expEl.classList.toggle('miss', has && !hit);
      }
    });

    var mcqTot = 0, mcqAns = 0, mcqOk = 0;
    root.querySelectorAll('.main-opt-grid').forEach(function (g) {
      var qid = g.getAttribute('data-q'), ans = g.getAttribute('data-ans'), pk = st.mcq[qid];
      mcqTot++; if (pk) mcqAns++; if (pk && pk === ans) mcqOk++;
      g.querySelectorAll('.opt-btn').forEach(function (b) {
        var v = b.getAttribute('data-val');
        b.classList.remove('selected', 'correct', 'wrong');
        if (!rev) { if (pk === v) b.classList.add('selected'); }
        else { if (v === ans) b.classList.add('correct'); else if (pk === v) b.classList.add('wrong'); }
      });
    });

    var pTot = 0, pHit = 0;
    root.querySelectorAll('.path-gate').forEach(function (g) {
      var qid = g.getAttribute('data-path-q'), ans = g.getAttribute('data-path-ans'), pk = st.path[qid];
      pTot++; if (pk && pk === ans) pHit++;
      g.querySelectorAll('.path-chip').forEach(function (c) {
        var v = c.getAttribute('data-path');
        c.classList.remove('picked', 'hit', 'miss');
        if (!rev) { if (pk === v) c.classList.add('picked'); }
        else { if (v === ans) c.classList.add('hit'); else if (pk === v) c.classList.add('miss'); }
      });
    });

    root.querySelectorAll('.conf-group').forEach(function (cg) {
      var qid = cg.getAttribute('data-conf-q'), cv = st.conf[qid] || '';
      cg.querySelectorAll('.conf-btn').forEach(function (b) {
        var v = b.getAttribute('data-conf');
        b.classList.toggle('sure', v === 'sure' && cv === 'sure');
        b.classList.toggle('unsure', v === 'unsure' && cv === 'unsure');
      });
    });

    var bTot = 0, bFill = 0, bOk = 0;
    root.querySelectorAll('.blank-input').forEach(function (inp) {
      if (st.blanks[inp.id] !== undefined && inp.value !== st.blanks[inp.id]) inp.value = st.blanks[inp.id];
      var ans = inp.getAttribute('data-ans') || '';
      inp.classList.remove('ok', 'err');
      if (!ans) return;
      bTot++;
      if (inp.value.trim()) {
        bFill++;
        var ok = matchBlank(inp.value, ans);
        if (ok) bOk++;
        if (rev) inp.classList.add(ok ? 'ok' : 'err');
      }
    });

    var confCnt = 0, blindCnt = 0, fragileCnt = 0;
    if (k === 'B') {
      root.querySelectorAll('.q-card[data-card-slot]').forEach(function (card) {
        var slot = card.getAttribute('data-card-slot');
        var out = evalSlotOutcome(card, slot);
        var cv = st.conf[slot] || '';
        var pg = card.querySelector('.path-gate');
        var pMiss = Boolean(pg && st.path[slot] && st.path[slot] !== pg.getAttribute('data-path-ans'));
        if (cv) {
          confCnt++;
          if (cv === 'sure' && out === 'wrong') blindCnt++;
          if (cv === 'unsure' && out === 'correct') fragileCnt++;
        }
        var holder = root.querySelector('[data-meta-slot="' + slot + '"]');
        if (holder) {
          if (!rev || !cv) holder.innerHTML = '';
          else if (cv === 'sure' && out === 'wrong') holder.innerHTML = '<span class="meta-badge meta-blind">🔴 易错盲区</span>';
          else if (cv === 'unsure' && out === 'correct') holder.innerHTML = '<span class="meta-badge meta-fragile">🟡 待巩固</span>';
          else if (cv === 'sure' && out === 'correct') holder.innerHTML = '<span class="meta-badge meta-master">🟢 已掌握</span>';
          else holder.innerHTML = '<span class="meta-badge meta-fix">🟠 待订正</span>';
        }
        var remCard = root.querySelector('[data-rem-card="' + slot + '"]');
        var remBtn = root.querySelector('[data-rem-toggle="' + slot + '"]');
        if (remCard && remBtn) {
          var autoOpen = Boolean(rev && (out === 'wrong' || cv === 'unsure' || pMiss));
          var isOpen = st.remOpen[slot] !== undefined ? Boolean(st.remOpen[slot]) : autoOpen;
          remCard.classList.toggle('open', isOpen);
          remBtn.classList.toggle('open', isOpen);
          remBtn.textContent = '🎯 同类巩固 ' + (isOpen ? '▲' : '▼');

          // Grade remediation variant
          var remPass = null;
          var rg = remCard.querySelector('.rem-opt-grid');
          if (rg) {
            var rAns = rg.getAttribute('data-ans'), rPk = st.remMcq[slot];
            if (rPk) remPass = (rPk === rAns);
            rg.querySelectorAll('.opt-btn').forEach(function (b) {
              var v = b.getAttribute('data-val');
              b.classList.remove('selected', 'correct', 'wrong');
              if (rPk) { if (v === rAns) b.classList.add('correct'); else if (v === rPk) b.classList.add('wrong'); }
            });
          }
          var rInp = remCard.querySelector('[data-rem-blank]');
          if (rInp) {
            if (st.remBlank[slot] !== undefined && rInp.value !== st.remBlank[slot]) rInp.value = st.remBlank[slot];
            rInp.classList.remove('ok', 'err');
            if (st.remChecked[slot] && rInp.value.trim()) {
              remPass = matchBlank(rInp.value, rInp.getAttribute('data-ans'));
              rInp.classList.add(remPass ? 'ok' : 'err');
            }
          }
          var rSubj = remCard.querySelector('[data-rem-subj]');
          if (rSubj && st.remSubj[slot]) remPass = true;

          var stEl = remCard.querySelector('[data-rem-status]');
          if (stEl) {
            stEl.className = 'rem-status' + (remPass === true ? ' pass' : (remPass === false ? ' retry' : ''));
            stEl.textContent = remPass === true ? '✓ 回答正确' : (remPass === false ? '✗ 答案有误，请看解析' : '再练 1 道同类题巩固');
          }
          var expEl = remCard.querySelector('[data-rem-exp]');
          if (expEl) expEl.classList.toggle('open', remPass !== null);
        }
      });
    }

    var segs = [];
    if (pTot > 0) segs.push('<span>思路命中 ' + pHit + '/' + pTot + '</span>');
    if (mcqTot > 0) segs.push('<span>单选 ' + mcqOk + '/' + mcqTot + '（已答 ' + mcqAns + '）</span>');
    if (bTot > 0) segs.push('<span>填空 ' + bOk + '/' + bTot + '（已填 ' + bFill + '）</span>');
    if (k === 'B' && confCnt > 0) segs.push('<span>盲区 <b style="color:#be123c">' + blindCnt + '</b> · 待巩固 <b style="color:#b45309">' + fragileCnt + '</b></span>');
    if (!segs.length) segs.push('<span>请对照下方解析自评</span>');
    document.getElementById('score-' + k.toLowerCase()).innerHTML = segs.join('');
  }

  tabA.onclick = function () { setSheet('A'); };
  tabB.onclick = function () { setSheet('B'); };
  var gb = document.getElementById('btn-gate-b'); if (gb) gb.onclick = function () { setSheet('B'); };
  var gtb = document.getElementById('btn-goto-b'); if (gtb) gtb.onclick = function () { setSheet('B'); };
  btnRes.onclick = function () { setMode('research'); };
  btnPrv.onclick = function () { setMode('print'); };
  document.getElementById('btn-print').onclick = function () { window.print(); };
  document.getElementById('btn-reset').onclick = function () {
    if (!window.confirm('确定清空当前作答进度吗？')) return;
    st = defaultState();
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    document.querySelectorAll('.blank-input, .rem-blank-inp').forEach(function (inp) { inp.value = ''; });
    setMode('research'); setSheet('A', true);
    renderSheet('A'); renderSheet('B');
  };

  document.querySelectorAll('.self-explain').forEach(function (box) {
    var slot = box.getAttribute('data-se-slot');
    box.addEventListener('click', function (e) {
      var ch = e.target.closest('.se-chip'); if (!ch) return;
      st.se[slot] = Number(ch.getAttribute('data-se-idx'));
      saveState(); renderSheet(slot.charAt(0) === 'B' ? 'B' : 'A');
    });
  });
  document.querySelectorAll('.main-opt-grid').forEach(function (g) {
    var qid = g.getAttribute('data-q'), k = qid.charAt(0) === 'B' ? 'B' : 'A';
    g.addEventListener('click', function (e) {
      var b = e.target.closest('.opt-btn'); if (!b) return;
      st.mcq[qid] = b.getAttribute('data-val');
      saveState(); renderSheet(k);
    });
  });
  document.querySelectorAll('.path-gate').forEach(function (g) {
    var qid = g.getAttribute('data-path-q');
    g.addEventListener('click', function (e) {
      var c = e.target.closest('.path-chip'); if (!c) return;
      st.path[qid] = c.getAttribute('data-path');
      saveState(); renderSheet('B');
    });
  });
  document.querySelectorAll('.conf-group').forEach(function (cg) {
    var qid = cg.getAttribute('data-conf-q');
    cg.addEventListener('click', function (e) {
      var b = e.target.closest('.conf-btn'); if (!b) return;
      e.stopPropagation();
      var v = b.getAttribute('data-conf');
      st.conf[qid] = (st.conf[qid] === v) ? '' : v;
      saveState(); renderSheet('B');
    });
  });
  document.querySelectorAll('.blank-input').forEach(function (inp) {
    inp.addEventListener('input', function () {
      st.blanks[inp.id] = inp.value;
      saveState();
      var k = inp.closest('#sheet-b') ? 'B' : 'A';
      if (k === 'A' ? st.openA : st.openB) renderSheet(k);
    });
  });
  document.querySelectorAll('[data-rem-toggle]').forEach(function (btn) {
    var slot = btn.getAttribute('data-rem-toggle');
    btn.addEventListener('click', function () {
      st.remOpen[slot] = !btn.classList.contains('open');
      saveState(); renderSheet('B');
    });
  });
  document.querySelectorAll('.rem-opt-grid').forEach(function (rg) {
    var slot = rg.getAttribute('data-rem-mcq');
    rg.addEventListener('click', function (e) {
      var b = e.target.closest('.opt-btn'); if (!b) return;
      st.remMcq[slot] = b.getAttribute('data-val');
      st.remOpen[slot] = true;
      saveState(); renderSheet('B');
    });
  });
  document.querySelectorAll('[data-rem-blank]').forEach(function (inp) {
    var slot = inp.getAttribute('data-rem-blank');
    inp.addEventListener('input', function () {
      st.remBlank[slot] = inp.value; st.remChecked[slot] = false; saveState();
    });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { st.remBlank[slot] = inp.value; st.remChecked[slot] = true; st.remOpen[slot] = true; saveState(); renderSheet('B'); }
    });
  });
  document.querySelectorAll('[data-rem-check]').forEach(function (btn) {
    var slot = btn.getAttribute('data-rem-check');
    btn.addEventListener('click', function () {
      st.remChecked[slot] = true; st.remOpen[slot] = true; saveState(); renderSheet('B');
    });
  });
  document.querySelectorAll('[data-rem-subj]').forEach(function (btn) {
    var slot = btn.getAttribute('data-rem-subj');
    btn.addEventListener('click', function () {
      st.remSubj[slot] = !st.remSubj[slot]; st.remOpen[slot] = true; saveState(); renderSheet('B');
    });
  });
  ['a', 'b'].forEach(function (lk) {
    var K = lk.toUpperCase();
    document.getElementById('toggle-ans-' + lk).onclick = function () {
      if (K === 'A') st.openA = !st.openA; else st.openB = !st.openB;
      saveState(); renderSheet(K);
    };
  });
  setMode(st.mode || 'research');
  setSheet(st.sheet || 'A', true);
  renderSheet('A'); renderSheet('B');
})();
<\/script>
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = docTitle.replace(/[\\/:*?"<>|]+/g, '_').replace(/\s+/g, ' ').trim().slice(0, 64) || 'AB间隔双卷';
    a.href = url;
    a.download = `${safeName}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (typeof showToast === 'function') {
      showToast('已导出单文件交互 HTML', 'success');
    }
  }

  function getSpotlightPayload(sharedOverride = null, preferredQid = null) {
    const abConfig = getActiveAbConfig(sharedOverride);
    if (!abConfig || !abConfig.sheets) return null;
    const byId = getMathBankMap();
    const orderedIds = [];
    const seen = new Set();
    let firstSheetBId = '';
    ['A', 'B'].forEach(sk => {
      const sheet = abConfig.sheets[sk];
      (sheet?.parts || []).forEach(part => {
        (part.items || []).forEach(it => {
          const qid = it && typeof it.questionId === 'string' ? it.questionId.trim() : '';
          if (!qid || (byId.size > 0 && !byId.has(qid))) return;
          if (sk === 'B' && !firstSheetBId) firstSheetBId = qid;
          if (!seen.has(qid)) {
            seen.add(qid);
            orderedIds.push(qid);
          }
        });
      });
    });
    if (orderedIds.length === 0) return null;
    const activeSheet = (typeof state !== 'undefined' && state.abActiveSheet === 'B') ? 'B' : 'A';
    const startId = (preferredQid && orderedIds.includes(preferredQid))
      ? preferredQid
      : (activeSheet === 'B' && firstSheetBId && orderedIds.includes(firstSheetBId) ? firstSheetBId : orderedIds[0]);
    return { startId, orderedIds };
  }

  global.ABPaperModule = {
    isAbModeActive,
    getActiveAbConfig,
    clearActiveAbConfig,
    reconcileWithSelectedIds,
    syncWorkspaceFromActiveAbConfig,
    getSpotlightPayload,
    openGeneratorModal,
    closeGeneratorModal,
    closeScaffoldModal,
    generateAlgorithmicAbPaper,
    applyGeneratedAbPaper,
    renderInPaperPreview,
    syncToolbarForAbMode,
    setActiveSheet,
    setAbViewMode,
    handleSimilarQuestionReplacement,
    exportStandaloneHtml,
    extractStemAndFigure,
    extractChoiceAnswerLetter,
    extractOptionBody,
    buildFeedbackFromQuestion,
    injectPrerequisiteItemIntoAbConfig,
    pickRemediationVariantsForSheetB,
    resolveSlotProcedureId,
    openAbEmbeddedProcDemo,
    isBlankAnswerMatch
  };
})(window);
