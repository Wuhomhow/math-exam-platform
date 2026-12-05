// ==========================================================================
// 题典网 · 课堂投屏讲题模式 (Classroom Spotlight Mode v3 · OneNote 无限演算板)
// 支持：无限平移缩放画布、套索圈选(移动/缩放/旋转/Alt克隆/改色)、插入/收拢空白空间、
// 笔尖停顿一笔成型、整笔/局部双模矢量橡皮擦、左题配图一键贴入演算板、任意位置公式文本、
// 网格交点吸附、多页 P1/P2 共存、题号速跳、四阶揭晓、当堂变式与完整板书截图
// ==========================================================================
(function () {
  const THEME_STORAGE_KEY = 'mathQuestionBank:spotlightTheme:v1';
  const SCALE_STORAGE_KEY = 'mathQuestionBank:spotlightScaleIdx:v2';
  const BOARD_PREFS_STORAGE_KEY = 'mathQuestionBank:spotlightBoardPrefs:v1';
  const DEFAULT_SCALE_IDX = 5;
  const FONT_SCALES = [
    { stemPx: 11, optPx: 10, ansPx: 10, label: '50%' },
    { stemPx: 13, optPx: 11, ansPx: 11, label: '60%' },
    { stemPx: 15, optPx: 13, ansPx: 12, label: '70%' },
    { stemPx: 17, optPx: 15, ansPx: 14, label: '80%' },
    { stemPx: 19, optPx: 16, ansPx: 15, label: '90%' },
    { stemPx: 21, optPx: 18, ansPx: 17, label: '100%' },
    { stemPx: 23, optPx: 20, ansPx: 19, label: '110%' },
    { stemPx: 25, optPx: 21, ansPx: 20, label: '120%' },
    { stemPx: 27, optPx: 23, ansPx: 22, label: '130%' },
    { stemPx: 29, optPx: 25, ansPx: 24, label: '140%' },
    { stemPx: 32, optPx: 27, ansPx: 26, label: '150%' }
  ];

  const SVG_ICONS = {
    cursor: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M5 3l14 8.5-6.2 1.8L9.5 19.5 5 3z"/></svg>',
    hand: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M18 11V6a1.5 1.5 0 0 0-3 0v4M15 10V4.5a1.5 1.5 0 0 0-3 0V10M12 10V5.5a1.5 1.5 0 0 0-3 0V12l-1.9-1.9a1.5 1.5 0 0 0-2.1 2.1l4.7 5.6A5 5 0 0 0 13.5 20H15a5 5 0 0 0 5-5v-4a1.5 1.5 0 0 0-2 0z"/></svg>',
    pen: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M16.86 3.49a2.1 2.1 0 0 1 2.97 2.97L7.5 18.8 3 20l1.2-4.5L16.86 3.49z"/><path d="M14.5 5.85l3.65 3.65"/></svg>',
    highlighter: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M15.5 3.5l5 5-8.5 8.5-5-5 8.5-8.5z"/><path d="M7 12l-3.5 5.5 3 3L12 17"/><path d="M4 21h16" opacity="0.45"/></svg>',
    lasso: '<svg class="sp-svg" viewBox="0 0 24 24"><ellipse cx="12" cy="11" rx="8" ry="6" stroke-dasharray="3.2 2.6"/><path d="M12 17c0 2-1.2 3.5-3 3.5a2 2 0 1 1 2-2"/></svg>',
    space: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M4 12h16" stroke-dasharray="3 2.5"/><path d="M12 3v5m0-5l-2.5 2.5M12 3l2.5 2.5M12 21v-5m0 5l-2.5-2.5M12 21l2.5-2.5"/></svg>',
    text: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M5 6h14M12 6v13M9 19h6"/></svg>',
    line: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M5 19L19 5"/></svg>',
    dashed: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M4 18L20 6" stroke-dasharray="3.5 3"/></svg>',
    arrow: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M5 19L19 5M12 5h7v7"/></svg>',
    rect: '<svg class="sp-svg" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="1.5"/></svg>',
    circle: '<svg class="sp-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5"/></svg>',
    axes: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M12 20V4m0 0l-2.2 2.2M12 4l2.2 2.2M4 12h16m0 0l-2.2-2.2M20 12l-2.2 2.2"/></svg>',
    laser: '<svg class="sp-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6.2 6.2l2.1 2.1M15.7 15.7l2.1 2.1M17.8 6.2l-2.1 2.1M8.3 15.7l-2.1 2.1"/></svg>',
    eraser: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M16.2 4.8l4 4a1.5 1.5 0 0 1 0 2.1L11.6 19.5H7.2l-3.4-3.4a1.5 1.5 0 0 1 0-2.1l10.3-9.2a1.5 1.5 0 0 1 2.1 0z"/><path d="M9.5 9.2l6.2 6.2M11.6 19.5h8.4"/></svg>',
    undo: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    redo: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg>',
    clear: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7"/></svg>',
    paper: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
    pinImg: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>',
    sun: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    camera: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    chevron: '<svg class="w-2.5 h-2.5 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
  };

  const SHAPE_LIST = [
    { id: 'line', label: '实线', title: '几何实线辅助线（按住 Shift 15° 吸附）' },
    { id: 'dashed', label: '虚线', title: '几何虚线辅助线（规范辅助线）' },
    { id: 'arrow', label: '箭头', title: '单向箭头 / 射线' },
    { id: 'rect', label: '矩形', title: '矩形（按住 Shift 画正方形）' },
    { id: 'circle', label: '圆', title: '圆（圆心拖出半径）' },
    { id: 'axes', label: '坐标系', title: '平面直角坐标系快贴' }
  ];

  const BOARD_PATTERNS = [
    { id: 'blank', label: '纯色' },
    { id: 'grid', label: '方格' },
    { id: 'dot', label: '点阵' },
    { id: 'ruled', label: '横线' }
  ];

  const spState = {
    isOpen: false,
    theme: 'light', // 'light' | 'dark'
    scaleIdx: DEFAULT_SCALE_IDX,
    scopeKey: 'bank',
    playlistIds: [],
    currentIndex: 0,
    revealLevel: 0,
    pickedOptionIdx: -1,
    // Layout & stage
    layoutOverride: null, // null (auto: 解答题 split, 选填 single) | 'single' | 'split'
    splitLeftPct: 44,
    extraDraftPx: 0,
    imageZoom: 1,
    scratchPattern: 'grid',
    // Ink & OneNote tool state (default: cursor)
    inkTool: 'cursor', // 'cursor'|'hand'|'pen'|'highlighter'|'lasso'|'space'|'text'|shapes|'laser'|'eraser'
    lastShapeTool: 'dashed',
    inkColorKey: 'red',
    inkWidthIdx: 1,
    pressureEnabled: true,
    holdToShape: true,
    snapToGrid: false,
    eraserMode: 'stroke', // 'stroke' | 'partial'
    eraserSizeIdx: 1,
    spacePanning: false,
    spaceUsedForPan: false,
    // Popovers
    navOpen: false,
    fontMenuOpen: false,
    shapeMenuOpen: false,
    eraserMenuOpen: false,
    styleMenuOpen: false,
    paperMenuOpen: false,
    variantOpen: false,
    // Active surfaces
    stemSurface: null,
    scratchSurface: null,
    lastActiveSurface: 'stem',
    activeSelectionSurface: null
  };

  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') spState.theme = savedTheme;
    const savedScale = parseInt(localStorage.getItem(SCALE_STORAGE_KEY) || '', 10);
    if (Number.isInteger(savedScale) && savedScale >= 0 && savedScale < FONT_SCALES.length) {
      spState.scaleIdx = savedScale;
    }
    const rawBoardPrefs = localStorage.getItem(BOARD_PREFS_STORAGE_KEY);
    if (rawBoardPrefs) {
      const bp = JSON.parse(rawBoardPrefs);
      if (bp && typeof bp === 'object') {
        if (['blank', 'grid', 'dot', 'ruled'].includes(bp.scratchPattern)) spState.scratchPattern = bp.scratchPattern;
        if (typeof bp.snapToGrid === 'boolean') spState.snapToGrid = bp.snapToGrid;
        if (typeof bp.pressureEnabled === 'boolean') spState.pressureEnabled = bp.pressureEnabled;
        if (typeof bp.holdToShape === 'boolean') spState.holdToShape = bp.holdToShape;
        if (Number.isInteger(bp.splitLeftPct) && bp.splitLeftPct >= 28 && bp.splitLeftPct <= 68) {
          spState.splitLeftPct = bp.splitLeftPct;
        }
      }
    }
  } catch (_) {}

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function getQuestionById(qid) {
    if (!Array.isArray(window.QUESTION_BANK)) return null;
    return window.QUESTION_BANK.find(q => q && q.id === qid) || null;
  }

  function isCalcQuestion(q) {
    if (!q) return false;
    return q.type === 'calc' || q.type === 'answer' || q.type === 'solution' || q.typeName === '解答题';
  }

  function getEffectiveLayout(q) {
    if (spState.layoutOverride === 'single' || spState.layoutOverride === 'split') {
      return spState.layoutOverride;
    }
    return isCalcQuestion(q) ? 'split' : 'single';
  }

  function getShortTypeTag(q) {
    if (!q) return '题';
    if (q.type === 'choice' || q.typeName === '单选题') return '选';
    if (q.type === 'blank' || q.typeName === '填空题') return '填';
    if (q.type === 'judge' || q.typeName === '判断题') return '判';
    return '解';
  }

  function getInkConfig() {
    const presets = window.SpotlightInk ? window.SpotlightInk.WIDTH_PRESETS : [{ width: 2.2 }, { width: 3.8 }, { width: 6.4 }];
    const widthObj = presets[spState.inkWidthIdx] || presets[1];
    return {
      tool: spState.inkTool,
      colorKey: spState.inkColorKey,
      width: widthObj.width,
      pressureEnabled: spState.pressureEnabled,
      holdToShape: spState.holdToShape,
      snapToGrid: spState.snapToGrid,
      eraserMode: spState.eraserMode,
      eraserSizeIdx: spState.eraserSizeIdx,
      pattern: spState.scratchPattern,
      spacePanning: spState.spacePanning,
      theme: spState.theme
    };
  }

  function destroySurfaces() {
    hideTextInputPopover();
    hideLassoActionBar();
    if (spState.stemSurface) {
      spState.stemSurface.destroy();
      spState.stemSurface = null;
    }
    if (spState.scratchSurface) {
      spState.scratchSurface.destroy();
      spState.scratchSurface = null;
    }
    spState.activeSelectionSurface = null;
  }

  function ensureModalElement() {
    let modal = document.getElementById('classroomSpotlightModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'classroomSpotlightModal';
    modal.className = 'fixed inset-0 z-[70] hidden flex-col transition-colors duration-200 no-print';
    document.body.appendChild(modal);
    return modal;
  }

  function saveSpotlightPrefs() {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, spState.theme);
      localStorage.setItem(SCALE_STORAGE_KEY, String(spState.scaleIdx));
      localStorage.setItem(BOARD_PREFS_STORAGE_KEY, JSON.stringify({
        scratchPattern: spState.scratchPattern,
        snapToGrid: spState.snapToGrid,
        pressureEnabled: spState.pressureEnabled,
        holdToShape: spState.holdToShape,
        splitLeftPct: spState.splitLeftPct
      }));
    } catch (_) {}
  }

  function hashScopeString(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  function resolvePaperScopeKey(orderedIds) {
    const ids = Array.isArray(orderedIds) ? orderedIds.join(',') : '';
    if (typeof state !== 'undefined' && state) {
      if (state.sharedPaperSession) {
        const sh = state.sharedPaperSession;
        const base = sh.id || sh.shareId || `${sh.title || ''}|${ids}`;
        return `shared:${hashScopeString(base)}`;
      }
      if (state.activePaperId) {
        return `paper:${state.activePaperId}`;
      }
      const draftSig = `${state.paperTitle || ''}|${ids}`;
      return `draft:${hashScopeString(draftSig)}`;
    }
    return `draft:${hashScopeString(ids)}`;
  }

  function getBoardKey(qid) {
    if (!qid) return '';
    if (window.SpotlightInk && typeof window.SpotlightInk.makeBoardKey === 'function') {
      return window.SpotlightInk.makeBoardKey(qid, spState.scopeKey);
    }
    return spState.scopeKey ? `${spState.scopeKey}::${qid}` : String(qid);
  }

  function open(questionId, contextIds = null, options = null) {
    const q = getQuestionById(questionId);
    if (!q) return;

    const validList = Array.isArray(contextIds) && contextIds.length > 0
      ? contextIds.filter(id => Boolean(getQuestionById(id)))
      : [questionId];

    const rawScope = typeof options === 'string'
      ? options
      : (options && typeof options.scopeKey === 'string' ? options.scopeKey : '');
    spState.scopeKey = rawScope.trim() || 'bank';

    const idx = validList.indexOf(questionId);
    spState.playlistIds = idx >= 0 ? validList : [questionId, ...validList];
    spState.currentIndex = Math.max(0, spState.playlistIds.indexOf(questionId));
    spState.revealLevel = 0;
    spState.pickedOptionIdx = -1;
    spState.layoutOverride = null;
    spState.extraDraftPx = 0;
    spState.imageZoom = 1;
    spState.inkTool = 'cursor';
    spState.spacePanning = false;
    spState.navOpen = false;
    spState.shapeMenuOpen = false;
    spState.eraserMenuOpen = false;
    spState.variantOpen = false;
    spState.isOpen = true;

    const modal = ensureModalElement();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    renderSpotlight();
  }

  function close() {
    if (window.SpotlightInk && typeof window.SpotlightInk.flushPendingSaves === 'function') {
      window.SpotlightInk.flushPendingSaves(false);
    }
    if (document.fullscreenElement) {
      try { document.exitFullscreen(); } catch (_) {}
    }
    destroySurfaces();
    spState.isOpen = false;
    spState.spacePanning = false;
    spState.navOpen = false;
    spState.shapeMenuOpen = false;
    spState.eraserMenuOpen = false;
    spState.variantOpen = false;
    const modal = document.getElementById('classroomSpotlightModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
    document.body.style.overflow = '';
  }

  function jumpToIndex(targetIdx) {
    if (targetIdx < 0 || targetIdx >= spState.playlistIds.length) return;
    if (window.SpotlightInk && typeof window.SpotlightInk.flushPendingSaves === 'function') {
      window.SpotlightInk.flushPendingSaves(false);
    }
    spState.currentIndex = targetIdx;
    spState.revealLevel = 0;
    spState.pickedOptionIdx = -1;
    spState.layoutOverride = null;
    spState.extraDraftPx = 0;
    spState.imageZoom = 1;
    spState.navOpen = false;
    spState.variantOpen = false;
    spState.shapeMenuOpen = false;
    spState.eraserMenuOpen = false;
    renderSpotlight();
  }

  function stepQuestion(delta) {
    jumpToIndex(spState.currentIndex + delta);
  }

  function getParsedExplain(q) {
    return typeof window.parseQuestionAnalysisDetail === 'function'
      ? window.parseQuestionAnalysisDetail(q)
      : { analysis: q.analysis || '', detail: q.detail || '', point: '' };
  }

  function getRevealSequence(q) {
    const parsed = getParsedExplain(q);
    const hasAnalysis = Boolean(parsed.analysis && parsed.analysis.trim() && parsed.analysis.trim() !== '略');
    const hasDetail = Boolean((parsed.detail && parsed.detail.trim() && parsed.detail.trim() !== '略') || (parsed.point && parsed.point.trim()));
    const seq = [0, 1];
    if (hasAnalysis) seq.push(2);
    if (hasDetail) seq.push(3);
    return seq;
  }

  function cycleReveal() {
    const q = getQuestionById(spState.playlistIds[spState.currentIndex]);
    if (!q) return;
    const seq = getRevealSequence(q);
    const curPos = seq.indexOf(spState.revealLevel);
    spState.revealLevel = seq[(curPos + 1) % seq.length];
    renderSpotlight();
  }

  function toggleTheme(targetTheme) {
    spState.theme = targetTheme || (spState.theme === 'light' ? 'dark' : 'light');
    saveSpotlightPrefs();
    renderSpotlight();
  }

  function toggleLayout() {
    const q = getQuestionById(spState.playlistIds[spState.currentIndex]);
    const current = getEffectiveLayout(q);
    spState.layoutOverride = current === 'split' ? 'single' : 'split';
    renderSpotlight();
  }

  function setScaleIdx(targetIdx) {
    const next = Math.max(0, Math.min(FONT_SCALES.length - 1, targetIdx));
    if (next === spState.scaleIdx) return;
    spState.scaleIdx = next;
    saveSpotlightPrefs();
    renderSpotlight();
  }

  function adjustScale(delta) {
    setScaleIdx(spState.scaleIdx + delta);
  }

  function toggleFullscreen() {
    const modal = ensureModalElement();
    if (!document.fullscreenElement) {
      if (modal.requestFullscreen) modal.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function closeAllFloatingMenus() {
    spState.fontMenuOpen = false;
    spState.shapeMenuOpen = false;
    spState.eraserMenuOpen = false;
    spState.styleMenuOpen = false;
    spState.paperMenuOpen = false;
  }

  function setInkTool(tool) {
    hideTextInputPopover();
    spState.inkTool = tool;
    if (window.SpotlightInk && window.SpotlightInk.SHAPE_TOOLS.includes(tool)) {
      spState.lastShapeTool = tool;
    }
    if (tool !== 'shape-trigger') spState.shapeMenuOpen = false;
    if (tool !== 'eraser') spState.eraserMenuOpen = false;
    spState.styleMenuOpen = false;
    spState.paperMenuOpen = false;
    if (spState.stemSurface) spState.stemSurface.syncPointerInteraction();
    if (spState.scratchSurface) spState.scratchSurface.syncPointerInteraction();
    syncInkToolbarUi();
  }

  function setInkColor(colorKey) {
    spState.inkColorKey = colorKey;
    if (spState.activeSelectionSurface && spState.activeSelectionSurface.selectedIds.size > 0) {
      spState.activeSelectionSurface.recolorSelection(colorKey);
      syncInkToolbarUi();
      return;
    }
    if (['cursor', 'hand', 'eraser', 'laser', 'space'].includes(spState.inkTool)) {
      spState.inkTool = 'pen';
      if (spState.stemSurface) spState.stemSurface.syncPointerInteraction();
      if (spState.scratchSurface) spState.scratchSurface.syncPointerInteraction();
    }
    syncInkToolbarUi();
  }

  function setInkWidthIdx(idx) {
    spState.inkWidthIdx = Math.max(0, Math.min(2, idx));
    syncInkToolbarUi();
  }

  function togglePressure() {
    spState.pressureEnabled = !spState.pressureEnabled;
    saveSpotlightPrefs();
    syncInkToolbarUi();
    if (typeof showToast === 'function') {
      showToast(spState.pressureEnabled ? '已开启数位板压感笔锋' : '已切换为匀速签字笔模式', 'info');
    }
  }

  function toggleHoldToShape() {
    spState.holdToShape = !spState.holdToShape;
    saveSpotlightPrefs();
    syncInkToolbarUi();
    if (typeof showToast === 'function') {
      showToast(spState.holdToShape ? '已开启“一笔成型”：画完图形停顿 0.35s 自动规整' : '已关闭一笔成型', 'info');
    }
  }

  function toggleSnapToGrid() {
    spState.snapToGrid = !spState.snapToGrid;
    saveSpotlightPrefs();
    syncInkToolbarUi();
    if (typeof showToast === 'function') {
      showToast(spState.snapToGrid ? '已开启网格交点吸附（方格/点阵下画图形自动对齐）' : '已关闭网格吸附', 'info');
    }
  }

  function pinImageSrcToScratchpad(src, naturalW, naturalH, dropClientPt, q) {
    if (!src) return;
    const activeQ = q || getQuestionById(spState.playlistIds[spState.currentIndex]);
    if (activeQ && getEffectiveLayout(activeQ) !== 'split') {
      spState.layoutOverride = 'split';
      renderSpotlight();
    }
    if (!spState.scratchSurface) return;

    let localDropPt = null;
    if (dropClientPt && spState.scratchSurface.hostEl) {
      const rect = spState.scratchSurface.hostEl.getBoundingClientRect();
      if (
        dropClientPt.clientX >= rect.left &&
        dropClientPt.clientX <= rect.right &&
        dropClientPt.clientY >= rect.top &&
        dropClientPt.clientY <= rect.bottom
      ) {
        localDropPt = {
          x: dropClientPt.clientX - rect.left,
          y: dropClientPt.clientY - rect.top
        };
      }
    }

    const place = (w, h) => {
      if (!spState.scratchSurface) return;
      spState.scratchSurface.addPinnedImage(src, w, h, localDropPt);
      setInkTool('lasso');
      if (typeof showToast === 'function') {
        showToast('已贴入演算板！可拖拽四角调整大小，调好后点击书写笔 (P) 即可在图上标注', 'success');
      }
    };

    if (naturalW > 0 && naturalH > 0) {
      place(naturalW, naturalH);
      return;
    }

    const img = new Image();
    img.onload = () => place(img.naturalWidth || 320, img.naturalHeight || 220);
    img.onerror = () => place(320, 220);
    img.src = src;
  }

  function pinQuestionImageToScratchpad(q) {
    if (!q || !q.image) return;
    pinImageSrcToScratchpad(q.image, 0, 0, null, q);
  }

  // Pointer-based drag from any left question image onto right scratchpad (works for both mouse & tablet pen)
  function bindStageImageDrag(modal, q) {
    const stemCard = modal.querySelector('#spStemStageCard');
    if (!stemCard) return;

    const imgs = stemCard.querySelectorAll('img:not(.spotlight-ink-export-mirror)');
    imgs.forEach(img => {
      img.setAttribute('draggable', 'false');
      img.classList.add('spotlight-draggable-img');
      if (!img.getAttribute('title')) {
        img.setAttribute('title', '点击放大查看；按住拖到右侧演算板可直接贴图缩放与标注');
      }

      img.addEventListener('pointerdown', (e) => {
        if (spState.inkTool !== 'cursor') return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;

        const src = img.getAttribute('src');
        if (!src) return;

        const startX = e.clientX;
        const startY = e.clientY;
        let isDragging = false;
        let ghostEl = null;
        let edgeDropEl = null;
        const scratchHost = modal.querySelector('#spScratchCanvasHost');

        const cleanup = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          if (ghostEl) { ghostEl.remove(); ghostEl = null; }
          if (edgeDropEl) { edgeDropEl.remove(); edgeDropEl = null; }
          if (scratchHost) scratchHost.classList.remove('is-drop-target');
        };

        const onMove = (me) => {
          const dist = Math.hypot(me.clientX - startX, me.clientY - startY);
          if (!isDragging) {
            if (dist < 8) return;
            isDragging = true;
            ghostEl = document.createElement('div');
            ghostEl.id = 'spImageDragGhost';
            ghostEl.className = 'spotlight-drag-ghost';
            ghostEl.innerHTML = `<img src="${escapeHtml(src)}" alt=""><span>拖至右侧演算板松手</span>`;
            document.body.appendChild(ghostEl);

            // In single-column mode, show right-edge auto-split drop zone
            if (!scratchHost) {
              edgeDropEl = document.createElement('div');
              edgeDropEl.className = 'spotlight-single-drop-edge';
              edgeDropEl.innerHTML = '<span>拖到此处松手<br>自动分屏并贴入演算板</span>';
              modal.appendChild(edgeDropEl);
            }
          }

          me.preventDefault();
          if (ghostEl) {
            ghostEl.style.left = `${me.clientX}px`;
            ghostEl.style.top = `${me.clientY}px`;
          }

          if (scratchHost) {
            const rect = scratchHost.getBoundingClientRect();
            const over = me.clientX >= rect.left && me.clientX <= rect.right && me.clientY >= rect.top && me.clientY <= rect.bottom;
            scratchHost.classList.toggle('is-drop-target', over);
            const labelEl = ghostEl ? ghostEl.querySelector('span') : null;
            if (labelEl) labelEl.textContent = over ? '松手贴入此处' : '拖至右侧演算板松手';
          } else if (edgeDropEl) {
            const overEdge = me.clientX >= window.innerWidth * 0.68;
            edgeDropEl.classList.toggle('is-over', overEdge);
            const labelEl = ghostEl ? ghostEl.querySelector('span') : null;
            if (labelEl) labelEl.textContent = overEdge ? '松手展开演算板并贴图' : '拖到右侧边缘展开演算板';
          }
        };

        const onUp = (ue) => {
          const wasDragging = isDragging;
          const hadScratch = Boolean(scratchHost);
          let droppedOnScratch = false;
          let droppedOnEdge = false;

          if (wasDragging) {
            if (scratchHost) {
              const rect = scratchHost.getBoundingClientRect();
              droppedOnScratch = ue.clientX >= rect.left && ue.clientX <= rect.right && ue.clientY >= rect.top && ue.clientY <= rect.bottom;
            } else {
              droppedOnEdge = ue.clientX >= window.innerWidth * 0.68;
            }
          }

          cleanup();

          if (wasDragging) {
            // Suppress trailing click so Image Lightbox doesn't pop up after dragging
            const suppressClick = (ce) => {
              ce.stopPropagation();
              ce.preventDefault();
            };
            document.addEventListener('click', suppressClick, true);
            setTimeout(() => document.removeEventListener('click', suppressClick, true), 140);

            if (droppedOnScratch && hadScratch) {
              pinImageSrcToScratchpad(src, img.naturalWidth, img.naturalHeight, { clientX: ue.clientX, clientY: ue.clientY }, q);
            } else if (droppedOnEdge) {
              pinImageSrcToScratchpad(src, img.naturalWidth, img.naturalHeight, null, q);
            }
          }
        };

        window.addEventListener('pointermove', onMove, { passive: false });
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      });
    });
  }

  // Floating Lasso / Pinned Image Action Bar
  function hideLassoActionBar() {
    const old = document.getElementById('spLassoActionBar');
    if (old) old.remove();
  }

  function updateLassoActionBar(surface, selInfo) {
    hideLassoActionBar();
    if (!selInfo || !selInfo.count || !surface) {
      if (spState.activeSelectionSurface === surface) spState.activeSelectionSurface = null;
      return;
    }
    spState.activeSelectionSurface = surface;
    const isDark = spState.theme === 'dark';
    const colors = window.SpotlightInk ? window.SpotlightInk.COLOR_META : [];

    const bar = document.createElement('div');
    bar.id = 'spLassoActionBar';
    bar.setAttribute('data-html2canvas-ignore', 'true');
    bar.className = `absolute z-30 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full shadow-xl border text-xs ${isDark ? 'bg-[#222630] border-white/15 text-zinc-100' : 'bg-white border-black/10 text-[#1D1D1F]'}`;

    const estW = selInfo.isSingleImage ? 350 : 260;
    const left = Math.max(8, Math.min(surface.cssWidth - estW, selInfo.screenRect.left));
    const top = Math.max(8, selInfo.screenRect.top - 48);
    bar.style.left = `${left}px`;
    bar.style.top = `${top}px`;

    if (selInfo.isSingleImage && selInfo.imageProps) {
      const ip = selInfo.imageProps;
      const eff = ip.effectiveBlendMode;
      const isFaded = ip.opacity < 0.8;
      const pillActive = isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white';
      const pillIdle = isDark ? 'hover:bg-white/10 text-zinc-200' : 'hover:bg-black/5 text-[#1D1D1F]';

      bar.innerHTML = `
        <div class="inline-flex items-center rounded-full p-0.5 ${isDark ? 'bg-white/10' : 'bg-black/[0.06]'} text-[11px]">
          <button type="button" class="sp-img-blend-btn px-2 py-0.5 rounded-full font-semibold transition ${eff === 'normal' ? pillActive : pillIdle}" data-blend="normal" title="保留原始白底图片">原图</button>
          <button type="button" class="sp-img-blend-btn px-2 py-0.5 rounded-full font-semibold transition ${eff === 'transparent' ? pillActive : pillIdle}" data-blend="transparent" title="去除白底透明，透出方格/点阵纸">去底</button>
          <button type="button" class="sp-img-blend-btn px-2 py-0.5 rounded-full font-semibold transition ${eff === 'invert' ? pillActive : pillIdle}" data-blend="invert" title="去白底并反色为粉笔白线，适配深色黑板">反色</button>
        </div>
        <button type="button" id="spImgFadeBtn" class="px-2 py-0.5 rounded-full text-[11px] font-semibold transition ${isFaded ? pillActive : pillIdle}" title="淡化底图透明度，突出彩色辅助线">淡化</button>
        <button type="button" id="spImgLockBtn" class="px-2 py-0.5 rounded-full text-[11px] font-semibold transition ${pillIdle}" title="锁定底图防止套索误移动（锁定后点图片右下角 🔒 可随时解锁）">🔒 锁定</button>
        <span class="sp-ink-sep"></span>
        <button type="button" id="spLassoDupBtn" class="px-2 py-0.5 rounded-md font-semibold hover:bg-black/10 transition" title="复制一份到旁边（适合多小问分别画辅助线）">复制</button>
        <button type="button" id="spLassoDelBtn" class="px-2 py-0.5 rounded-md font-semibold text-rose-500 hover:bg-rose-500/10 transition" title="删除该底图 (Delete)">删除</button>
      `;

      surface.hostEl.appendChild(bar);
      bar.addEventListener('pointerdown', (e) => e.stopPropagation());
      bar.querySelectorAll('.sp-img-blend-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          surface.updateSelectedImageProps({ blendMode: btn.getAttribute('data-blend') });
        });
      });
      bar.querySelector('#spImgFadeBtn')?.addEventListener('click', () => {
        surface.updateSelectedImageProps({ opacity: isFaded ? 1 : 0.52 });
      });
      bar.querySelector('#spImgLockBtn')?.addEventListener('click', () => {
        surface.updateSelectedImageProps({ locked: true });
        if (typeof showToast === 'function') {
          showToast('已锁定底图，套索不会误拖（点击图片右下角 🔒 可随时解锁）', 'info');
        }
      });
      bar.querySelector('#spLassoDupBtn')?.addEventListener('click', () => surface.duplicateSelection());
      bar.querySelector('#spLassoDelBtn')?.addEventListener('click', () => surface.deleteSelection());
      return;
    }

    bar.innerHTML = `
      <span class="text-[11px] opacity-65 px-1">已选 ${selInfo.count} 项</span>
      <div class="flex items-center gap-1">
        ${colors.map(c => `
          <button type="button" class="sp-lasso-color w-4 h-4 rounded-full border border-black/15 transition hover:scale-110" data-color="${c.key}" style="background:${isDark ? c.darkHex : c.lightHex};" title="批量改色"></button>
        `).join('')}
      </div>
      <span class="sp-ink-sep"></span>
      <button type="button" id="spLassoDupBtn" class="px-2 py-0.5 rounded-md font-semibold hover:bg-black/10 transition" title="复制一份（也可按住 Alt 拖拽）">复制</button>
      <button type="button" id="spLassoDelBtn" class="px-2 py-0.5 rounded-md font-semibold text-rose-500 hover:bg-rose-500/10 transition" title="删除选中 (Delete)">删除</button>
    `;

    surface.hostEl.appendChild(bar);
    bar.addEventListener('pointerdown', (e) => e.stopPropagation());
    bar.querySelectorAll('.sp-lasso-color').forEach(btn => {
      btn.addEventListener('click', () => surface.recolorSelection(btn.getAttribute('data-color')));
    });
    bar.querySelector('#spLassoDupBtn')?.addEventListener('click', () => surface.duplicateSelection());
    bar.querySelector('#spLassoDelBtn')?.addEventListener('click', () => surface.deleteSelection());
  }

  // Floating Type-Anywhere Text / Math Input Popover
  function hideTextInputPopover() {
    const old = document.getElementById('spTextInputPopover');
    if (old) old.remove();
  }

  function showTextInputPopover(surface, sx, sy, wx, wy) {
    hideTextInputPopover();
    const isDark = spState.theme === 'dark';
    const box = document.createElement('div');
    box.id = 'spTextInputPopover';
    box.setAttribute('data-html2canvas-ignore', 'true');
    box.className = `absolute z-40 p-2 rounded-xl shadow-2xl border flex flex-col gap-1.5 w-[260px] ${isDark ? 'bg-[#222630] border-white/20 text-white' : 'bg-white border-black/15 text-[#1D1D1F]'}`;

    const left = Math.max(8, Math.min(surface.cssWidth - 270, sx));
    const top = Math.max(8, Math.min(surface.cssHeight - 120, sy));
    box.style.left = `${left}px`;
    box.style.top = `${top}px`;

    box.innerHTML = `
      <textarea id="spTextInputArea" rows="2" placeholder="输入文字或公式，如：$\\\\triangle ABC \\\\cong \\\\triangle DEF$（Enter 确认，Shift+Enter 换行）" class="w-full text-xs rounded-lg p-2 border outline-none resize-none ${isDark ? 'bg-black/25 border-white/15 text-white placeholder-zinc-400' : 'bg-[#F8F8FA] border-black/10 text-[#1D1D1F] placeholder-slate-400'}"></textarea>
      <div class="flex items-center justify-between text-[11px]">
        <span class="opacity-60">支持 $...$ 数学符号</span>
        <div class="flex items-center gap-1">
          <button type="button" id="spTextCancelBtn" class="px-2 py-0.5 rounded-md opacity-70 hover:opacity-100">取消</button>
          <button type="button" id="spTextCommitBtn" class="px-2.5 py-0.5 rounded-md font-semibold bg-[#0071E3] text-white">贴到画布</button>
        </div>
      </div>
    `;

    surface.hostEl.appendChild(box);
    box.addEventListener('pointerdown', (e) => e.stopPropagation());
    const ta = box.querySelector('#spTextInputArea');
    const commit = () => {
      const val = ta ? ta.value.trim() : '';
      hideTextInputPopover();
      if (val) {
        const fs = [16, 20, 26][spState.inkWidthIdx] || 20;
        surface.addTextElement(wx, wy, val, spState.inkColorKey, fs);
      }
    };
    box.querySelector('#spTextCancelBtn')?.addEventListener('click', hideTextInputPopover);
    box.querySelector('#spTextCommitBtn')?.addEventListener('click', commit);
    ta?.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Escape') {
        e.preventDefault();
        hideTextInputPopover();
      } else if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        commit();
      }
    });
    setTimeout(() => ta?.focus(), 10);
  }

  function getActiveSurfaceForHistory(action) {
    const primary = spState.lastActiveSurface === 'scratch' && spState.scratchSurface
      ? spState.scratchSurface
      : spState.stemSurface;
    const secondary = primary === spState.scratchSurface ? spState.stemSurface : spState.scratchSurface;

    if (action === 'undo') {
      if (primary && primary.boardData.undoStack.length > 0) return primary;
      if (secondary && secondary.boardData.undoStack.length > 0) return secondary;
    } else if (action === 'redo') {
      if (primary && primary.boardData.redoStack.length > 0) return primary;
      if (secondary && secondary.boardData.redoStack.length > 0) return secondary;
    } else if (action === 'clear') {
      if (primary && primary.boardData.strokes.length > 0) return primary;
      if (secondary && secondary.boardData.strokes.length > 0) return secondary;
    }
    return primary || secondary;
  }

  function performUndo() {
    const s = getActiveSurfaceForHistory('undo');
    if (s && s.undo()) syncInkToolbarUi();
  }

  function performRedo() {
    const s = getActiveSurfaceForHistory('redo');
    if (s && s.redo()) syncInkToolbarUi();
  }

  function performClear(targetName) {
    let s = null;
    if (targetName === 'scratch') s = spState.scratchSurface;
    else if (targetName === 'stem') s = spState.stemSurface;
    else s = getActiveSurfaceForHistory('clear');

    if (s && s.clearAll()) {
      syncInkToolbarUi();
      if (typeof showToast === 'function') {
        showToast('已清空当前画板（按 Ctrl+Z 可一键撤回）', 'info');
      }
    }
  }

  function syncZoomLabel(cam) {
    const lbl = document.getElementById('spScratchZoomLabel');
    if (lbl && cam) {
      lbl.textContent = `${Math.round((cam.zoom || 1) * 100)}%`;
    }
  }

  function getCurrentColorHex() {
    if (window.SpotlightInk && typeof window.SpotlightInk.resolveColor === 'function') {
      return window.SpotlightInk.resolveColor(spState.inkColorKey, spState.theme, false);
    }
    return '#E11D48';
  }

  function syncInkToolbarUi() {
    const modal = document.getElementById('classroomSpotlightModal');
    if (!modal) return;

    const isShapeActive = window.SpotlightInk && window.SpotlightInk.SHAPE_TOOLS.includes(spState.inkTool);
    modal.querySelectorAll('[data-ink-tool]').forEach(btn => {
      const t = btn.getAttribute('data-ink-tool');
      const active = t === 'shape-trigger' ? isShapeActive : (t === spState.inkTool);
      btn.classList.toggle('is-active', active);
    });

    const shapeIconEl = modal.querySelector('#spShapeTriggerIcon');
    if (shapeIconEl) {
      const curShapeId = isShapeActive ? spState.inkTool : spState.lastShapeTool;
      shapeIconEl.innerHTML = SVG_ICONS[curShapeId] || SVG_ICONS.dashed;
    }

    const shapeMenu = modal.querySelector('#spShapePopover');
    if (shapeMenu) {
      shapeMenu.classList.toggle('hidden', !spState.shapeMenuOpen);
      shapeMenu.querySelectorAll('[data-shape-id]').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-shape-id') === spState.inkTool);
      });
    }

    const eraserMenu = modal.querySelector('#spEraserPopover');
    if (eraserMenu) {
      eraserMenu.classList.toggle('hidden', !spState.eraserMenuOpen);
      eraserMenu.querySelectorAll('[data-eraser-mode]').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-eraser-mode') === spState.eraserMode);
      });
      eraserMenu.querySelectorAll('[data-eraser-size]').forEach(btn => {
        btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-eraser-size'), 10) === spState.eraserSizeIdx);
      });
    }

    // Style swatch trigger dot (方式 A: color + size preview in one single button)
    const styleTrigger = modal.querySelector('#spStyleTriggerBtn');
    const styleDot = modal.querySelector('#spStylePreviewDot');
    if (styleTrigger) styleTrigger.classList.toggle('is-open', spState.styleMenuOpen);
    if (styleDot) {
      const dotPx = [8, 11, 14][spState.inkWidthIdx] || 11;
      styleDot.style.width = `${dotPx}px`;
      styleDot.style.height = `${dotPx}px`;
      styleDot.style.backgroundColor = getCurrentColorHex();
    }

    const styleMenu = modal.querySelector('#spStylePopover');
    if (styleMenu) {
      styleMenu.classList.toggle('hidden', !spState.styleMenuOpen);
    }

    const fontMenu = modal.querySelector('#spFontPopover');
    if (fontMenu) {
      fontMenu.classList.toggle('hidden', !spState.fontMenuOpen);
    }

    const paperMenu = modal.querySelector('#spPaperPopover');
    if (paperMenu) {
      paperMenu.classList.toggle('hidden', !spState.paperMenuOpen);
    }
    const paperLabel = modal.querySelector('#spPaperTriggerLabel');
    if (paperLabel) {
      const curPat = BOARD_PATTERNS.find(p => p.id === spState.scratchPattern) || BOARD_PATTERNS[1];
      paperLabel.textContent = curPat.label;
    }

    modal.querySelectorAll('[data-ink-color]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ink-color') === spState.inkColorKey);
    });

    modal.querySelectorAll('[data-ink-width]').forEach(btn => {
      btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-ink-width'), 10) === spState.inkWidthIdx);
    });

    modal.querySelector('#spTogglePressure')?.classList.toggle('is-on', spState.pressureEnabled);
    modal.querySelector('#spToggleHoldShape')?.classList.toggle('is-on', spState.holdToShape);
    modal.querySelector('#spToggleGridSnap')?.classList.toggle('is-on', spState.snapToGrid);

    const canUndo = Boolean(
      (spState.stemSurface && spState.stemSurface.boardData.undoStack.length > 0) ||
      (spState.scratchSurface && spState.scratchSurface.boardData.undoStack.length > 0)
    );
    const canRedo = Boolean(
      (spState.stemSurface && spState.stemSurface.boardData.redoStack.length > 0) ||
      (spState.scratchSurface && spState.scratchSurface.boardData.redoStack.length > 0)
    );
    const canClear = Boolean(
      (spState.stemSurface && spState.stemSurface.boardData.strokes.length > 0) ||
      (spState.scratchSurface && spState.scratchSurface.boardData.strokes.length > 0)
    );

    const undoBtn = modal.querySelector('#spInkUndo');
    const redoBtn = modal.querySelector('#spInkRedo');
    const clearBtn = modal.querySelector('#spInkClear');
    if (undoBtn) undoBtn.disabled = !canUndo;
    if (redoBtn) redoBtn.disabled = !canRedo;
    if (clearBtn) clearBtn.disabled = !canClear;

    modal.classList.toggle('is-drawing-mode', spState.inkTool !== 'cursor');
  }

  async function captureSpotlightBoard(btnEl) {
    const modal = document.getElementById('classroomSpotlightModal');
    if (!modal || typeof window.captureElementScreenshot !== 'function') return;

    const q = getQuestionById(spState.playlistIds[spState.currentIndex]);
    const layout = getEffectiveLayout(q);
    const targetEl = layout === 'split'
      ? modal.querySelector('#spSplitStageWrap')
      : modal.querySelector('#spStemStageCard');
    if (!targetEl) return;

    const mirrors = [];
    const surfaces = [spState.stemSurface, spState.scratchSurface].filter(Boolean);
    const hasPinnedImages = surfaces.some(sf => sf.boardData && sf.boardData.strokes.some(s => s.kind === 'image'));
    if (hasPinnedImages && typeof location !== 'undefined' && location.protocol === 'file:') {
      try {
        if (typeof window.ensureDocxExportLoaded === 'function') await window.ensureDocxExportLoaded();
        if (typeof window.ensureImageBase64Loaded === 'function') await window.ensureImageBase64Loaded();
        if (window.SpotlightInk && typeof window.SpotlightInk.invalidateImageCache === 'function') {
          window.SpotlightInk.invalidateImageCache();
        }
      } catch (_) {}
    }
    try {
      for (const surf of surfaces) {
        if (!surf.boardData || (surf.mode === 'anchored' && surf.boardData.strokes.length === 0)) continue;
        const dataUrl = surf.mode === 'infinite'
          ? surf.exportFullBoardDataUrl()
          : surf.staticCanvas.toDataURL('image/png');
        const img = document.createElement('img');
        img.src = dataUrl;
        img.className = 'spotlight-ink-export-mirror';
        img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:25;object-fit:contain;background:transparent!important;padding:0!important;box-shadow:none!important;border-radius:0!important;max-width:none!important;max-height:none!important;';
        surf.hostEl.appendChild(img);
        surf.staticCanvas.setAttribute('data-html2canvas-ignore', 'true');
        surf.activeCanvas.setAttribute('data-html2canvas-ignore', 'true');
        mirrors.push({ img, surf });
      }

      const pos = spState.currentIndex + 1;
      const bgColor = spState.theme === 'dark' ? '#111317' : '#F5F5F7';
      await window.captureElementScreenshot(targetEl, btnEl, {
        label: `投屏第 ${pos} 题板书`,
        modeLabel: layout === 'split' ? '（含完整演算板）' : '',
        fileName: `课堂板书_第${pos}题.png`,
        backgroundColor: bgColor
      });
    } finally {
      for (const m of mirrors) {
        m.img.remove();
        m.surf.staticCanvas.removeAttribute('data-html2canvas-ignore');
        m.surf.activeCanvas.removeAttribute('data-html2canvas-ignore');
      }
    }
  }

  function syncInkSaveBadge(statusInfo) {
    const badge = document.getElementById('spInkSaveBadge');
    if (!badge) return;
    const qid = spState.playlistIds[spState.currentIndex];
    const hasInk = Boolean(qid && window.SpotlightInk && window.SpotlightInk.hasAnyInkForQuestion(qid, spState.scopeKey));
    const status = statusInfo?.status || (window.SpotlightInk ? window.SpotlightInk.getSaveState().status : 'idle');
    const isDark = spState.theme === 'dark';

    if (status === 'saving') {
      badge.className = `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium transition ${isDark ? 'bg-white/10 text-zinc-300' : 'bg-black/[0.05] text-[#6E6E73]'}`;
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span><span>保存中…</span>';
      badge.title = '正在将当前试卷板书自动保存到本地浏览器';
      return;
    }
    if (status === 'error') {
      badge.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/15 text-amber-500 transition';
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span><span>本地保存受限</span>';
      badge.title = '浏览器本地存储空间受限，当前仅在内存中保留板书';
      return;
    }
    if (hasInk) {
      badge.className = `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium transition ${isDark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-emerald-500/10 text-emerald-700'}`;
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span><span>已存本地</span>';
      badge.title = '已自动保存到本地（按试卷独立保存，不同试卷间互不同步）';
      return;
    }
    badge.className = 'hidden';
    badge.innerHTML = '';
  }

  function renderNavigatorPopoverHtml(isDark) {
    if (!spState.navOpen) return '';
    const savedInPlaylist = window.SpotlightInk && typeof window.SpotlightInk.getSavedQuestionCount === 'function'
      ? window.SpotlightInk.getSavedQuestionCount(spState.playlistIds, spState.scopeKey)
      : 0;
    const itemsHtml = spState.playlistIds.map((id, idx) => {
      const itemQ = getQuestionById(id);
      const isCur = idx === spState.currentIndex;
      const hasInk = window.SpotlightInk && window.SpotlightInk.hasAnyInkForQuestion(id, spState.scopeKey);
      const tag = getShortTypeTag(itemQ);
      return `
        <button type="button" class="sp-nav-cell relative flex flex-col items-center justify-center p-2 rounded-xl border text-xs font-semibold transition ${
          isCur
            ? (isDark ? 'bg-[#0A84FF] text-white border-[#64D2FF]' : 'bg-[#0071E3] text-white border-[#0071E3]')
            : (isDark ? 'bg-white/5 text-zinc-200 border-white/10 hover:bg-white/15' : 'bg-[#F5F5F7] text-[#1D1D1F] border-black/5 hover:bg-[#E8F2FF] hover:text-[#0071E3]')
        }" data-jump-idx="${idx}" title="跳至第 ${idx + 1} 题（${escapeHtml(itemQ?.typeName || '')}）">
          <span class="text-sm leading-tight">${idx + 1}</span>
          <span class="text-[10px] opacity-75 mt-0.5">${tag}</span>
          ${hasInk ? `<span class="absolute top-1 right-1 w-2 h-2 rounded-full ${isCur ? 'bg-amber-300' : 'bg-[#E11D48]'}" title="该题已有本地保存的板书"></span>` : ''}
        </button>
      `;
    }).join('');

    return `
      <div id="spNavPopover" class="spotlight-popover absolute left-4 sm:left-8 top-[56px] z-40 w-[min(92vw,420px)] rounded-2xl p-4 shadow-2xl border ${isDark ? 'bg-[#1F232B] border-white/15 text-white' : 'bg-white border-black/10 text-[#1D1D1F]'}">
        <div class="flex items-center justify-between mb-3">
          <div class="text-xs font-bold flex items-center gap-2">
            <span>题目速跳矩阵（共 ${spState.playlistIds.length} 题）</span>
            <span class="inline-flex items-center gap-1 text-[10px] font-normal opacity-70"><span class="w-1.5 h-1.5 rounded-full bg-[#E11D48]"></span>红点表示已存本地板书</span>
          </div>
          <button type="button" id="spCloseNavPopover" class="text-xs opacity-60 hover:opacity-100 px-1.5 py-0.5">✕</button>
        </div>
        <div class="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-[52vh] overflow-y-auto pr-1">
          ${itemsHtml}
        </div>
        ${savedInPlaylist > 0 ? `
          <div class="mt-3 pt-2.5 border-t flex items-center justify-between text-[11px] ${isDark ? 'border-white/10 text-zinc-400' : 'border-black/5 text-[#6E6E73]'}">
            <span>本组已自动保存 <b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">${savedInPlaylist}</b> 题板书到本地</span>
            <button type="button" id="spClearPlaylistInkBtn" class="px-2 py-0.5 rounded-md font-semibold text-rose-500 hover:bg-rose-500/10 transition" title="清除当前队列所有题目的本地保存板书">清空本组板书</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderVariantDrawerHtml(q, isDark) {
    if (!spState.variantOpen) return '';
    const similarItems = typeof window.getSimilarQuestionsFor === 'function'
      ? window.getSimilarQuestionsFor(q.id, 4)
      : [];

    const cardsHtml = similarItems.length === 0
      ? `<div class="py-8 text-center text-xs opacity-60">暂未检索到同考点相似变式题</div>`
      : similarItems.map((item, idx) => {
          const sq = item.question || item;
          const alreadyInList = spState.playlistIds.includes(sq.id);
          return `
            <div class="p-3.5 rounded-xl border space-y-2 ${isDark ? 'bg-white/5 border-white/10' : 'bg-[#F8F8FA] border-black/5'}">
              <div class="flex items-center justify-between gap-2 text-[11px]">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="px-2 py-0.5 rounded-full font-semibold ${isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF]' : 'bg-[#E8F2FF] text-[#0071E3]'}">变式 ${idx + 1}</span>
                  <span class="opacity-75">${escapeHtml(sq.typeName || '')} · ${escapeHtml(sq.difficulty || '')}</span>
                </div>
                <button type="button" class="sp-insert-variant-btn px-2.5 py-1 rounded-full text-[11px] font-semibold transition ${isDark ? 'bg-[#0A84FF] hover:bg-[#3898FF] text-white' : 'bg-[#0071E3] hover:bg-[#0077ED] text-white'}" data-variant-id="${escapeHtml(sq.id)}">
                  ${alreadyInList ? '立即跳转讲解' : '+ 插入并讲解'}
                </button>
              </div>
              <div class="text-xs leading-relaxed line-clamp-3 ${isDark ? 'text-zinc-200' : 'text-[#1D1D1F]'}">
                ${typeof formatMathHtml === 'function' ? formatMathHtml(sq.stem) : escapeHtml(sq.stem)}
              </div>
            </div>
          `;
        }).join('');

    return `
      <div id="spVariantDrawer" class="spotlight-popover absolute right-4 sm:right-8 bottom-[74px] z-40 w-[min(94vw,460px)] rounded-2xl p-4 shadow-2xl border ${isDark ? 'bg-[#1F232B] border-white/15 text-white' : 'bg-white border-black/10 text-[#1D1D1F]'}">
        <div class="flex items-center justify-between mb-3">
          <div class="text-xs font-bold flex items-center gap-1.5">
            <span class="${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">✦</span>
            <span>当堂变式训练 · 举一反三</span>
          </div>
          <button type="button" id="spCloseVariantDrawer" class="text-xs opacity-60 hover:opacity-100 px-1.5 py-0.5">✕</button>
        </div>
        <div class="space-y-2.5 max-h-[52vh] overflow-y-auto pr-1">
          ${cardsHtml}
        </div>
      </div>
    `;
  }

  function renderInkToolbarHtml(isDark) {
    const colors = window.SpotlightInk ? window.SpotlightInk.COLOR_META : [];
    const widths = window.SpotlightInk ? window.SpotlightInk.WIDTH_PRESETS : [];
    const erSizes = window.SpotlightInk ? window.SpotlightInk.ERASER_SIZES : [];
    const isShapeActive = window.SpotlightInk && window.SpotlightInk.SHAPE_TOOLS.includes(spState.inkTool);
    const curShapeId = isShapeActive ? spState.inkTool : spState.lastShapeTool;
    const curColorHex = getCurrentColorHex();
    const dotPx = [8, 11, 14][spState.inkWidthIdx] || 11;
    const popoverCls = isDark
      ? 'bg-[#222630] border-white/15 text-zinc-100'
      : 'bg-white border-black/10 text-[#1D1D1F]';

    return `
      <div id="spInkToolbar" class="spotlight-ink-bar flex items-center justify-center gap-0.5 px-2 py-1 rounded-full border ${isDark ? 'bg-[#1C1F26]/95 border-white/12 text-zinc-300' : 'bg-white/95 border-black/10 text-[#424245]'} shadow-md">
        <!-- 1. 浏览与整理 -->
        <button type="button" class="sp-ink-icon-btn ${spState.inkTool === 'cursor' ? 'is-active' : ''}" data-ink-tool="cursor" title="指针模式 (V)：点击选项与滚动题干">${SVG_ICONS.cursor}</button>
        <button type="button" class="sp-ink-icon-btn ${spState.inkTool === 'hand' ? 'is-active' : ''}" data-ink-tool="hand" title="平移画布 (G)：也可按住 Space 拖动或中键拖动">${SVG_ICONS.hand}</button>
        <button type="button" class="sp-ink-icon-btn ${spState.inkTool === 'lasso' ? 'is-active' : ''}" data-ink-tool="lasso" title="套索圈选 (O)：移动/缩放/旋转/改色，Alt 拖拽克隆">${SVG_ICONS.lasso}</button>
        <button type="button" class="sp-ink-icon-btn ${spState.inkTool === 'space' ? 'is-active' : ''}" data-ink-tool="space" title="插入/收拢空白空间 (I)：在两行板书间上下拉动">${SVG_ICONS.space}</button>

        <span class="sp-ink-sep"></span>

        <!-- 2. 书写与数学作图 -->
        <button type="button" class="sp-ink-icon-btn ${spState.inkTool === 'pen' ? 'is-active' : ''}" data-ink-tool="pen" title="数位板书写笔 (P)：再次点击调色与粗细，按住 Shift 拉直线">${SVG_ICONS.pen}</button>
        <button type="button" class="sp-ink-icon-btn ${spState.inkTool === 'highlighter' ? 'is-active' : ''}" data-ink-tool="highlighter" title="荧光马克笔 (H)：半透明标出关键条件">${SVG_ICONS.highlighter}</button>

        <!-- 几何图形尺规 -->
        <div class="relative">
          <button type="button" class="sp-ink-icon-btn has-caret ${isShapeActive ? 'is-active' : ''}" data-ink-tool="shape-trigger" id="spShapeTriggerBtn" title="几何作图工具 (L)：实线/虚线/箭头/矩形/圆/坐标系">
            <span id="spShapeTriggerIcon" class="inline-flex">${SVG_ICONS[curShapeId] || SVG_ICONS.dashed}</span>
            ${SVG_ICONS.chevron}
          </button>
          <div id="spShapePopover" class="${spState.shapeMenuOpen ? '' : 'hidden'} absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 p-2 rounded-2xl border shadow-2xl grid grid-cols-3 gap-1.5 w-[216px] z-50 ${popoverCls}">
            ${SHAPE_LIST.map(sh => `
              <button type="button" class="sp-shape-opt px-2 py-2 rounded-xl text-xs font-medium flex flex-col items-center gap-1 transition ${spState.inkTool === sh.id ? 'is-active' : ''}" data-shape-id="${sh.id}" title="${escapeHtml(sh.title)}">
                ${SVG_ICONS[sh.id]}
                <span class="text-[11px]">${sh.label}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <button type="button" class="sp-ink-icon-btn ${spState.inkTool === 'text' ? 'is-active' : ''}" data-ink-tool="text" title="任意位置文本/公式 (T)：支持 $...$ 数学符号">${SVG_ICONS.text}</button>
        <button type="button" class="sp-ink-icon-btn is-laser-btn ${spState.inkTool === 'laser' ? 'is-active' : ''}" data-ink-tool="laser" title="激光指示笔 (K)：悬停显示红点，拖动留渐隐拖尾">${SVG_ICONS.laser}</button>

        <!-- 双模橡皮擦 -->
        <div class="relative">
          <button type="button" class="sp-ink-icon-btn has-caret ${spState.inkTool === 'eraser' ? 'is-active' : ''}" data-ink-tool="eraser" id="spEraserTriggerBtn" title="双模橡皮擦 (E)：再次点击切换整笔擦 / 局部擦">
            ${SVG_ICONS.eraser}
            ${SVG_ICONS.chevron}
          </button>
          <div id="spEraserPopover" class="${spState.eraserMenuOpen ? '' : 'hidden'} absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 p-2.5 rounded-2xl border shadow-2xl w-[210px] z-50 space-y-2.5 ${popoverCls}">
            <div class="grid grid-cols-2 gap-1">
              <button type="button" class="sp-shape-opt px-2 py-1.5 rounded-xl text-xs font-semibold ${spState.eraserMode === 'stroke' ? 'is-active' : ''}" data-eraser-mode="stroke">整笔擦除</button>
              <button type="button" class="sp-shape-opt px-2 py-1.5 rounded-xl text-xs font-semibold ${spState.eraserMode === 'partial' ? 'is-active' : ''}" data-eraser-mode="partial">局部擦除</button>
            </div>
            <div class="flex items-center justify-between text-[11px] pt-2 border-t ${isDark ? 'border-white/10' : 'border-black/5'}">
              <span class="opacity-70">局部大小</span>
              <div class="flex items-center gap-1">
                ${erSizes.map((sz, i) => `
                  <button type="button" class="sp-shape-opt px-2.5 py-0.5 rounded-lg text-[11px] font-semibold ${spState.eraserSizeIdx === i ? 'is-active' : ''}" data-eraser-size="${i}">${sz.label}</button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <span class="sp-ink-sep"></span>

        <!-- 3. 方式 A：单颗动态笔触样式圆钮（聚合颜色、粗细、压感、一笔成型） -->
        <div class="relative">
          <button type="button" id="spStyleTriggerBtn" class="sp-style-swatch-btn ${spState.styleMenuOpen ? 'is-open' : ''}" title="笔触样式：颜色 (1~5) / 粗细 / 压感 / 一笔成型">
            <span id="spStylePreviewDot" class="rounded-full transition-all block" style="width:${dotPx}px;height:${dotPx}px;background-color:${curColorHex};"></span>
          </button>
          <div id="spStylePopover" class="${spState.styleMenuOpen ? '' : 'hidden'} absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 p-3.5 rounded-2xl border shadow-2xl w-[240px] z-50 space-y-3 ${popoverCls}">
            <!-- 5 色盘 -->
            <div class="space-y-1.5">
              <div class="text-[11px] opacity-60 font-medium">墨水颜色（快捷键 1–5）</div>
              <div class="flex items-center justify-between px-1 py-0.5">
                ${colors.map(c => {
                  const hex = isDark ? c.darkHex : c.lightHex;
                  return `<button type="button" class="sp-color-dot ${spState.inkColorKey === c.key ? 'is-active' : ''}" data-ink-color="${c.key}" title="${escapeHtml(c.label)}" style="background-color:${hex};"></button>`;
                }).join('')}
              </div>
            </div>

            <!-- 3 档粗细 -->
            <div class="space-y-1.5 pt-2.5 border-t ${isDark ? 'border-white/10' : 'border-black/5'}">
              <div class="text-[11px] opacity-60 font-medium">笔触粗细</div>
              <div class="grid grid-cols-3 gap-1.5">
                ${widths.map((w, idx) => `
                  <button type="button" class="sp-width-pill ${spState.inkWidthIdx === idx ? 'is-active' : ''}" data-ink-width="${idx}">
                    <span class="rounded-full bg-current block" style="width:${4 + idx * 3}px;height:${4 + idx * 3}px;"></span>
                    <span>${w.label}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- iOS 开关：压感与一笔成型 -->
            <div class="space-y-2 pt-2.5 border-t ${isDark ? 'border-white/10' : 'border-black/5'} text-xs">
              <button type="button" id="spTogglePressure" class="sp-switch-row w-full flex items-center justify-between ${spState.pressureEnabled ? 'is-on' : ''}">
                <span>数位板压感笔锋</span>
                <span class="sp-ios-switch"></span>
              </button>
              <button type="button" id="spToggleHoldShape" class="sp-switch-row w-full flex items-center justify-between ${spState.holdToShape ? 'is-on' : ''}">
                <span>停顿一笔成型</span>
                <span class="sp-ios-switch"></span>
              </button>
            </div>
          </div>
        </div>

        <span class="sp-ink-sep"></span>

        <!-- 4. 历史操作 -->
        <button type="button" id="spInkUndo" class="sp-ink-icon-btn" title="撤销 (Ctrl/Cmd + Z)">${SVG_ICONS.undo}</button>
        <button type="button" id="spInkRedo" class="sp-ink-icon-btn" title="重做 (Ctrl/Cmd + Shift + Z)">${SVG_ICONS.redo}</button>
        <button type="button" id="spInkClear" class="sp-ink-icon-btn is-danger-btn" title="清空当前板书（可 Ctrl+Z 撤回）">${SVG_ICONS.clear}</button>
      </div>
    `;
  }

  function renderSpotlight() {
    if (!spState.isOpen) return;
    destroySurfaces();

    const modal = ensureModalElement();
    const qid = spState.playlistIds[spState.currentIndex];
    const q = getQuestionById(qid);
    if (!q) return;

    const isDark = spState.theme === 'dark';
    const layout = getEffectiveLayout(q);
    const isSplit = layout === 'split';
    const isFs = Boolean(document.fullscreenElement);

    modal.classList.toggle('spotlight-theme-light', !isDark);
    modal.classList.toggle('spotlight-theme-dark', isDark);
    modal.classList.toggle('is-drawing-mode', spState.inkTool !== 'cursor');

    const scale = FONT_SCALES[spState.scaleIdx] || FONT_SCALES[DEFAULT_SCALE_IDX];
    const total = spState.playlistIds.length;
    const pos = spState.currentIndex + 1;
    const isInBasket = typeof state !== 'undefined' && state.selectedIds && state.selectedIds.has(q.id);
    const kpText = typeof getDisplayKnowledgeName === 'function' ? getDisplayKnowledgeName(q) : (q.knowledge || '');
    const chapText = typeof getChapterDisplayLabel === 'function' ? getChapterDisplayLabel(q.chapter) : (q.chapter || '');

    const inkRec = window.SpotlightInk ? window.SpotlightInk.ensureQuestionInkRecord(q.id, spState.scopeKey) : null;
    const scratchPages = inkRec ? inkRec.scratchPages : [];
    const activeScratchIdx = inkRec ? Math.min(inkRec.activeScratchPage, Math.max(0, scratchPages.length - 1)) : 0;
    const activeScratchZoom = scratchPages[activeScratchIdx]?.camera?.zoom || 1;

    const procRecords = (window.ProceduralKnowledgeService && typeof window.ProceduralKnowledgeService.getProceduresForQuestion === 'function')
      ? window.ProceduralKnowledgeService.getProceduresForQuestion(q.id)
      : [];
    const primaryProc = procRecords && procRecords.length > 0 && procRecords[0].procedure
      ? procRecords[0].procedure
      : null;

    const imgMaxW = Math.round(420 * spState.imageZoom);
    const imgMaxH = Math.round(280 * spState.imageZoom);
    const imgHtml = q.image ? `
      <div class="my-4 flex flex-col items-start gap-1.5">
        <div class="spotlight-img-toolbar inline-flex items-center flex-wrap gap-1 text-[11px] px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-zinc-300' : 'bg-black/[0.05] text-[#6E6E73]'}" data-html2canvas-ignore="true">
          <span class="opacity-75">配图:</span>
          ${[1, 1.5, 2].map(z => `
            <button type="button" class="sp-img-zoom-btn px-1.5 py-0.5 rounded-full font-semibold transition ${spState.imageZoom === z ? (isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white') : 'hover:bg-black/10'}" data-img-zoom="${z}">${z}×</button>
          `).join('')}
          <span class="opacity-30">|</span>
          <button type="button" class="sp-pin-img-btn px-2 py-0.5 rounded-full font-semibold transition ${isDark ? 'text-[#64D2FF] hover:bg-white/10' : 'text-[#0071E3] hover:bg-[#E8F2FF]'}" title="将此几何配图复制到右侧无限演算板上自由缩放作图">📋 贴入演算板</button>
        </div>
        <div class="relative inline-block">
          <img src="${escapeHtml(q.image)}" alt="题目配图" style="max-width:min(100%, ${imgMaxW}px); max-height:${imgMaxH}px;">
        </div>
      </div>
    ` : '';

    let optionsHtml = '';
    if (Array.isArray(q.options) && q.options.length > 0) {
      optionsHtml = `
        <div class="grid grid-cols-1 ${isSplit ? '' : 'sm:grid-cols-2'} gap-3 mt-5" style="font-size:${scale.optPx}px; line-height:1.55;">
          ${q.options.map((opt, idx) => {
            const wideCls = (!isSplit && typeof getOptionLayoutClass === 'function' && getOptionLayoutClass(opt)) ? 'sm:col-span-2' : '';
            const pickedCls = spState.pickedOptionIdx === idx ? 'is-picked' : '';
            return `
              <button type="button" class="spotlight-option-item ${wideCls} ${pickedCls} text-left px-4 py-3 rounded-xl transition flex items-center flex-wrap gap-1.5" data-opt-idx="${idx}">
                ${typeof formatMathHtml === 'function' ? formatMathHtml(opt) : escapeHtml(opt)}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    const parsed = getParsedExplain(q);
    const hasAnalysis = Boolean(parsed.analysis && parsed.analysis.trim() && parsed.analysis.trim() !== '略');
    const hasDetail = Boolean((parsed.detail && parsed.detail.trim() && parsed.detail.trim() !== '略') || (parsed.point && parsed.point.trim()));

    let revealHtml = '';
    if (spState.revealLevel >= 1) {
      const analysisBlock = (spState.revealLevel >= 2 && hasAnalysis)
        ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-300' : 'border-black/5 text-[#424245]'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【思路分析】</b>${formatMathHtml(parsed.analysis)}</div>`
        : '';
      const detailBlock = (spState.revealLevel >= 3 && hasDetail) ? `
        ${parsed.detail && parsed.detail !== '略' ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-200' : 'border-black/5 text-[#1D1D1F]'} leading-relaxed"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【规范详解】</b>${formatMathHtml(parsed.detail)}</div>` : ''}
        ${parsed.point ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-300' : 'border-black/5 text-[#6E6E73]'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【方法点睛】</b>${formatMathHtml(parsed.point)}</div>` : ''}
      ` : '';

      revealHtml = `
        <div class="spotlight-reveal-box mt-6 p-5 sm:p-6 rounded-2xl space-y-3 transition-all" style="font-size:${scale.ansPx}px; line-height:1.7;">
          <div class="flex items-center flex-wrap gap-2 font-bold">
            <span class="w-2 h-2 rounded-full ${isDark ? 'bg-[#64D2FF]' : 'bg-[#0071E3]'}"></span>
            <span>参考答案：</span>
            <span class="${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'} font-bold">${formatMathHtml(q.answer)}</span>
          </div>
          ${analysisBlock}
          ${detailBlock}
        </div>
      `;
    }

    const seq = getRevealSequence(q);
    const nextRevealLevel = seq[(seq.indexOf(spState.revealLevel) + 1) % seq.length];
    const revealBtnLabel =
      nextRevealLevel === 1 ? '显示答案 (Space)' :
      nextRevealLevel === 2 ? '展开思路 (Space)' :
      nextRevealLevel === 3 ? '展开详解 (Space)' : '收起解析';

    const stemCardContentHtml = `
      <div class="relative z-10">
        <div class="font-normal tracking-normal" style="font-size:${scale.stemPx}px; line-height:1.78;">
          <span class="font-bold mr-2 ${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">${pos}.</span>
          <span>${typeof formatMathHtml === 'function' ? formatMathHtml(q.stem) : escapeHtml(q.stem)}</span>
        </div>
        ${imgHtml}
        ${optionsHtml}
        ${revealHtml}
      </div>
      ${!isSplit && spState.extraDraftPx > 0 ? `<div class="spotlight-draft-extension mt-6 rounded-xl border border-dashed ${isDark ? 'border-white/15 bg-white/[0.02]' : 'border-black/10 bg-[#FAFAFC]'}" style="height:${spState.extraDraftPx}px;"></div>` : ''}
    `;

    const stageMainHtml = isSplit ? `
      <div id="spSplitStageWrap" class="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden px-3 sm:px-5 py-3 gap-0">
        <!-- Left: Question Pane -->
        <div id="spSplitLeftPane" class="overflow-y-auto pr-0 lg:pr-2 min-h-[36%] lg:min-h-0 flex flex-col" style="flex: 0 0 ${spState.splitLeftPct}%;">
          <div id="spStemStageCard" class="spotlight-stage-card relative w-full rounded-[20px] p-5 sm:p-7 transition-all flex-1">
            ${stemCardContentHtml}
          </div>
        </div>

        <!-- Draggable Splitter -->
        <div id="spSplitResizer" class="hidden lg:flex items-center justify-center w-3 cursor-col-resize shrink-0 group select-none" title="拖拽调节左右分屏比例" data-html2canvas-ignore="true">
          <div class="w-1 h-12 rounded-full transition ${isDark ? 'bg-white/15 group-hover:bg-[#64D2FF]' : 'bg-black/10 group-hover:bg-[#0071E3]'}"></div>
        </div>

        <!-- Right: OneNote-Class Infinite Multi-Page Scratchpad -->
        <div id="spSplitRightPane" class="flex-1 min-h-[48%] lg:min-h-0 mt-2 lg:mt-0 flex flex-col rounded-[20px] overflow-hidden border ${isDark ? 'bg-[#16191F] border-white/12' : 'bg-white border-black/10'} shadow-lg">
          <div class="px-3.5 py-2 border-b flex items-center justify-between gap-2 text-xs shrink-0 ${isDark ? 'bg-white/[0.04] border-white/10 text-zinc-300' : 'bg-[#F8F8FA] border-black/5 text-[#6E6E73]'}" data-html2canvas-ignore="true">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-semibold ${isDark ? 'text-white' : 'text-[#1D1D1F]'}">演算板</span>
              <div class="inline-flex items-center gap-1 ml-0.5">
                ${scratchPages.map((_, pIdx) => `
                  <button type="button" class="sp-scratch-page-btn px-2 py-0.5 rounded-md font-semibold transition ${pIdx === activeScratchIdx ? (isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white') : (isDark ? 'bg-white/10 hover:bg-white/20 text-zinc-300' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]')}" data-scratch-page="${pIdx}">P${pIdx + 1}</button>
                `).join('')}
                <button type="button" id="spAddScratchPage" class="px-2 py-0.5 rounded-md font-bold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="新建一页独立无限画布（如写解法二）">+</button>
              </div>
              ${q.image ? `
                <button type="button" class="sp-pin-img-btn inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="把左侧题目配图复制贴入当前演算板">${SVG_ICONS.pinImg}<span>贴入原图</span></button>
              ` : ''}
              <span id="spInkSaveBadge" class="hidden"></span>
            </div>

            <div class="flex items-center gap-1.5">
              <!-- Consolidated Paper & Grid Snap Menu -->
              <div class="relative">
                <button type="button" id="spPaperTriggerBtn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/15 text-zinc-200' : 'bg-black/[0.05] hover:bg-black/10 text-[#1D1D1F]'}" title="纸张底纹与网格吸附设置">
                  ${SVG_ICONS.paper}
                  <span id="spPaperTriggerLabel">${(BOARD_PATTERNS.find(p => p.id === spState.scratchPattern) || BOARD_PATTERNS[1]).label}</span>
                  ${SVG_ICONS.chevron}
                </button>
                <div id="spPaperPopover" class="${spState.paperMenuOpen ? '' : 'hidden'} absolute right-0 top-full mt-1.5 p-3 rounded-2xl border shadow-2xl w-[210px] z-50 space-y-2.5 ${isDark ? 'bg-[#222630] border-white/15 text-zinc-100' : 'bg-white border-black/10 text-[#1D1D1F]'}">
                  <div class="text-[11px] opacity-60 font-medium">演算板底纹</div>
                  <div class="grid grid-cols-2 gap-1.5">
                    ${BOARD_PATTERNS.map(bp => `
                      <button type="button" class="sp-pattern-btn sp-shape-opt px-2.5 py-1.5 rounded-xl text-xs font-medium transition ${spState.scratchPattern === bp.id ? 'is-active' : ''}" data-pattern="${bp.id}">${bp.label}</button>
                    `).join('')}
                  </div>
                  <div class="pt-2 border-t ${isDark ? 'border-white/10' : 'border-black/5'}">
                    <button type="button" id="spToggleGridSnap" class="sp-switch-row w-full flex items-center justify-between text-xs ${spState.snapToGrid ? 'is-on' : ''}">
                      <span>网格交点吸附</span>
                      <span class="sp-ios-switch"></span>
                    </button>
                  </div>
                </div>
              </div>

              <button type="button" id="spClearScratchBtn" class="px-2 py-1 rounded-lg text-[11px] font-medium text-rose-500 hover:bg-rose-500/10 transition" title="清空当前演算页（可 Ctrl+Z 撤回）">清本页</button>
            </div>
          </div>

          <!-- Infinite Canvas Host + Floating Bottom-Right Zoom Capsule -->
          <div id="spScratchCanvasHost" class="spotlight-scratchpad-host relative flex-1 min-h-0 overflow-hidden select-none">
            <div id="spScratchZoomCapsule" class="absolute bottom-3 right-3 z-30 inline-flex items-center rounded-full px-1.5 py-1 border shadow-md text-[11px] backdrop-blur-md ${isDark ? 'bg-[#1C1F26]/85 border-white/12 text-zinc-200' : 'bg-white/85 border-black/10 text-[#1D1D1F]'}" data-html2canvas-ignore="true">
              <button type="button" id="spZoomOutBtn" class="w-6 h-5 rounded-full font-bold hover:bg-black/10 transition" title="缩小画布">−</button>
              <button type="button" id="spScratchZoomLabel" class="px-1.5 font-mono font-semibold hover:text-[#0071E3] transition" title="点击复位 100%">${Math.round(activeScratchZoom * 100)}%</button>
              <button type="button" id="spZoomInBtn" class="w-6 h-5 rounded-full font-bold hover:bg-black/10 transition" title="放大画布">+</button>
              <span class="w-px h-3 mx-1 ${isDark ? 'bg-white/15' : 'bg-black/10'}"></span>
              <button type="button" id="spZoomFitBtn" class="px-1.5 font-semibold hover:text-[#0071E3] transition" title="适应全部板书（全览）">全览</button>
            </div>
          </div>
        </div>
      </div>
    ` : `
      <div class="flex-1 overflow-y-auto px-4 sm:px-8 py-5 sm:py-8 flex flex-col items-center">
        <div id="spStemStageCard" class="spotlight-stage-card relative w-full max-w-4xl rounded-[22px] p-6 sm:p-10 my-auto transition-all">
          ${stemCardContentHtml}
        </div>
        <div class="mt-3 flex items-center gap-2" data-html2canvas-ignore="true">
          <button type="button" id="spExpandDraftBtn" class="px-3.5 py-1 rounded-full text-xs font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/15 text-zinc-300' : 'bg-black/[0.05] hover:bg-black/10 text-[#6E6E73]'}">
            + 扩充下方演算草稿空间
          </button>
          <button type="button" id="spSwitchToSplitHint" class="px-3.5 py-1 rounded-full text-xs font-medium transition ${isDark ? 'bg-[#0A84FF]/20 hover:bg-[#0A84FF]/30 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}">
            ◫ 打开右侧无限演算板 (S)
          </button>
        </div>
      </div>
    `;

    modal.innerHTML = `
      <!-- Top Floating Control Bar -->
      <header class="spotlight-topbar relative border-b px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0 z-30">
        <div class="flex items-center flex-wrap gap-2 min-w-0">
          <button type="button" id="spOpenNavBtn" class="px-3 py-1 rounded-full text-xs font-semibold transition flex items-center gap-1 ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="点击展开题号速跳矩阵">
            <span>第 ${pos} / ${total} 题</span>
            <span class="text-[10px] opacity-75">▾</span>
          </button>
          <span class="px-2.5 py-0.5 rounded-md text-xs font-medium ${isDark ? 'bg-white/5 text-zinc-300' : 'bg-black/5 text-[#6E6E73]'}">${escapeHtml(q.typeName)} · ${escapeHtml(q.difficulty)}</span>
          <span class="hidden xl:inline text-xs ${isDark ? 'text-zinc-400' : 'text-[#86868B]'} truncate max-w-xs">${escapeHtml(chapText)}${kpText ? ' · ' + escapeHtml(kpText) : ''}</span>
        </div>

        <div class="flex items-center flex-wrap gap-1.5 sm:gap-2">
          <button type="button" id="spToggleLayoutBtn" class="px-3 py-1 rounded-full text-xs font-semibold transition ${isSplit ? (isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF] border border-[#0A84FF]/40' : 'bg-[#E8F2FF] text-[#0071E3]') : (isDark ? 'bg-white/10 text-zinc-200 hover:bg-white/20' : 'bg-black/[0.06] text-[#1D1D1F] hover:bg-black/10')}" title="切换单栏居中 / 左题右板分屏 (S)">
            ${isSplit ? '◫ 左题右板' : '▭ 单栏居中'}
          </button>

          <button type="button" id="spToggleThemeBtn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}" title="切换白板 / 黑板模式 (B)">
            ${isDark ? SVG_ICONS.moon : SVG_ICONS.sun}
            <span>${isDark ? '黑板' : '白板'}</span>
          </button>

          <div class="relative inline-flex items-center">
            <button type="button" id="spFontMenuTrigger" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}" title="调整题目字号 (50%-150%，快捷键 - / +)">
              <span class="font-bold tracking-tight">Aa</span>
              <span id="spFontTriggerLabel" class="tabular-nums opacity-85">${scale.label}</span>
              ${SVG_ICONS.chevron}
            </button>
            <div id="spFontPopover" class="${spState.fontMenuOpen ? '' : 'hidden'} absolute right-0 top-full mt-1.5 p-3 rounded-2xl border shadow-2xl w-[224px] z-50 space-y-2.5 ${isDark ? 'bg-[#222630] border-white/15 text-zinc-100' : 'bg-white border-black/10 text-[#1D1D1F]'}">
              <div class="flex items-center justify-between">
                <span class="text-[11px] opacity-60 font-medium">题目字号</span>
                <span id="spFontPopoverLabel" class="text-xs font-semibold tabular-nums ${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">${scale.label}</span>
              </div>
              <div class="flex items-center gap-1.5">
                <button type="button" id="spFontDec" class="w-7 h-7 shrink-0 inline-flex items-center justify-center rounded-full text-xs font-bold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} disabled:opacity-30" ${spState.scaleIdx <= 0 ? 'disabled' : ''} title="缩小字号 (-)">−</button>
                <input type="range" id="spFontRange" min="0" max="${FONT_SCALES.length - 1}" step="1" value="${spState.scaleIdx}" class="flex-1 min-w-0 accent-[#0071E3] cursor-pointer h-1.5">
                <button type="button" id="spFontInc" class="w-7 h-7 shrink-0 inline-flex items-center justify-center rounded-full text-xs font-bold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} disabled:opacity-30" ${spState.scaleIdx >= FONT_SCALES.length - 1 ? 'disabled' : ''} title="放大字号 (+)">+</button>
              </div>
              <div class="grid grid-cols-4 gap-1 pt-1 border-t ${isDark ? 'border-white/10' : 'border-black/5'}">
                ${[0, 3, 5, 10].map(idx => {
                  const s = FONT_SCALES[idx];
                  const active = spState.scaleIdx === idx;
                  return `<button type="button" class="sp-font-preset px-1.5 py-1 rounded-lg text-[11px] font-medium tabular-nums transition ${active ? (isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white') : (isDark ? 'bg-white/5 hover:bg-white/15 text-zinc-300' : 'bg-black/[0.04] hover:bg-black/10 text-[#1D1D1F]')}" data-scale-idx="${idx}">${s.label}</button>`;
                }).join('')}
              </div>
            </div>
          </div>

          <button type="button" id="spBoardScreenshotBtn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}" title="将题目与完整手写板书合成为高清图片并复制">
            ${SVG_ICONS.camera}
            <span class="screenshot-btn-text">板书截图</span>
          </button>

          <button type="button" id="spFullscreenBtn" class="px-2.5 py-1 rounded-full text-xs font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}" title="浏览器原生全屏 (F)">
            ${isFs ? '退出全屏' : '⛶ 全屏'}
          </button>

          <button type="button" id="spToggleBasket" class="hidden sm:inline-flex px-2.5 py-1 rounded-full text-xs font-semibold transition ${isInBasket ? (isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF] border border-[#0A84FF]/40' : 'bg-[#E8F2FF] text-[#0071E3]') : (isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-black/[0.06] text-[#1D1D1F] hover:bg-black/10')}">
            ${isInBasket ? '✓ 已入篮' : '+ 入篮'}
          </button>

          <button type="button" id="spCloseBtn" class="px-3 py-1 rounded-full text-xs font-semibold ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} transition" title="退出投屏 (Esc)">
            退出
          </button>
        </div>
      </header>

      ${renderNavigatorPopoverHtml(isDark)}
      ${renderVariantDrawerHtml(q, isDark)}

      <!-- Center Presentation Stage -->
      ${stageMainHtml}

      <!-- Bottom Floating Dock -->
      <footer class="spotlight-dock border-t px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0 z-30">
        <div class="flex items-center gap-1.5">
          <button type="button" id="spPrevBtn" class="px-3 py-1.5 rounded-full text-xs font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} disabled:opacity-30" ${spState.currentIndex <= 0 ? 'disabled' : ''}>
            &larr; 上一题
          </button>
          <button type="button" id="spNextBtn" class="px-3 py-1.5 rounded-full text-xs font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} disabled:opacity-30" ${spState.currentIndex >= total - 1 ? 'disabled' : ''}>
            下一题 &rarr;
          </button>
        </div>

        ${renderInkToolbarHtml(isDark)}

        <div class="flex items-center flex-wrap justify-end gap-1.5">
          <button type="button" id="spRevealBtn" class="btn-primary px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm transition">
            ${revealBtnLabel}
          </button>

          <button type="button" id="spVariantBtn" class="px-2.5 py-1.5 rounded-full text-xs font-semibold transition ${spState.variantOpen ? (isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white') : (isDark ? 'bg-white/10 text-zinc-200 hover:bg-white/20' : 'bg-black/[0.06] text-[#1D1D1F] hover:bg-black/10')}" title="当堂抽取同考点相似变式题插入讲解">
            ✦ 变式
          </button>

          ${primaryProc ? `
            <button type="button" id="spOpenProcDemo" class="px-2.5 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-1 ${isDark ? 'bg-[#0A84FF]/20 text-[#64D2FF] border border-[#0A84FF]/40 hover:bg-[#0A84FF]/30' : 'bg-[#F2F7FF] text-[#0071E3] border border-[#C7E0FF] hover:bg-[#E8F2FF]'}" data-proc-id="${escapeHtml(primaryProc.id)}" title="跳转动态演算白板演示">
              <span>⚡ 演示</span>
            </button>
          ` : ''}
        </div>
      </footer>
    `;

    // Mount Ink Surfaces
    if (window.SpotlightInk && inkRec) {
      const onSnapToast = (label) => {
        if (typeof showToast === 'function') showToast(`✦ 一笔成型：已规整为${label}`, 'info');
      };

      const stemCardEl = modal.querySelector('#spStemStageCard');
      if (stemCardEl) {
        spState.stemSurface = new window.SpotlightInk.InkSurface(stemCardEl, {
          mode: 'anchored',
          boardData: inkRec.stem,
          getConfig: getInkConfig,
          autoPenOnStylus: false,
          onMutated: () => {
            spState.lastActiveSurface = 'stem';
            if (window.SpotlightInk && typeof window.SpotlightInk.scheduleSave === 'function') {
              window.SpotlightInk.scheduleSave(getBoardKey(q.id));
            }
            syncInkToolbarUi();
          },
          onSelectionChange: (info) => updateLassoActionBar(spState.stemSurface, info),
          onRequestTextInput: (surf, sx, sy, wx, wy) => showTextInputPopover(surf, sx, sy, wx, wy),
          onShapeSnapped: onSnapToast
        });
      }

      if (isSplit) {
        const scratchHostEl = modal.querySelector('#spScratchCanvasHost');
        if (scratchHostEl) {
          spState.lastActiveSurface = 'scratch';
          spState.scratchSurface = new window.SpotlightInk.InkSurface(scratchHostEl, {
            mode: 'infinite',
            boardData: inkRec.scratchPages[activeScratchIdx],
            getConfig: getInkConfig,
            autoPenOnStylus: true,
            onAutoActivatePen: () => setInkTool('pen'),
            onMutated: () => {
              spState.lastActiveSurface = 'scratch';
              if (window.SpotlightInk && typeof window.SpotlightInk.scheduleSave === 'function') {
                window.SpotlightInk.scheduleSave(getBoardKey(q.id));
              }
              syncInkToolbarUi();
            },
            onCameraChange: (cam) => {
              if (spState.spacePanning) spState.spaceUsedForPan = true;
              syncZoomLabel(cam);
              if (spState.scratchSurface && spState.scratchSurface.selectedIds.size > 0) {
                spState.scratchSurface.notifySelectionChange();
              }
              if (window.SpotlightInk && typeof window.SpotlightInk.scheduleSave === 'function') {
                window.SpotlightInk.scheduleSave(getBoardKey(q.id), {
                  delayMs: window.SpotlightInk.CAMERA_SAVE_DEBOUNCE_MS || 850,
                  onlyIfNonEmpty: true,
                  silent: true
                });
              }
            },
            onSelectionChange: (info) => updateLassoActionBar(spState.scratchSurface, info),
            onRequestTextInput: (surf, sx, sy, wx, wy) => showTextInputPopover(surf, sx, sy, wx, wy),
            onShapeSnapped: onSnapToast
          });
        }
      } else {
        spState.lastActiveSurface = 'stem';
      }
    }

    bindSpotlightEvents(modal, q, inkRec);
    syncInkToolbarUi();
    syncInkSaveBadge();

    if (typeof renderMath === 'function') {
      renderMath();
      requestAnimationFrame(() => {
        if (spState.stemSurface) spState.stemSurface.syncSize();
        if (spState.scratchSurface) spState.scratchSurface.syncSize();
      });
    }
  }

  function bindSpotlightEvents(modal, q, inkRec) {
    modal.querySelector('#spCloseBtn')?.addEventListener('click', close);
    modal.querySelector('#spToggleThemeBtn')?.addEventListener('click', () => toggleTheme());
    modal.querySelector('#spToggleLayoutBtn')?.addEventListener('click', toggleLayout);
    modal.querySelector('#spSwitchToSplitHint')?.addEventListener('click', () => {
      spState.layoutOverride = 'split';
      renderSpotlight();
    });
    modal.querySelector('#spFontMenuTrigger')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = !spState.fontMenuOpen;
      closeAllFloatingMenus();
      spState.fontMenuOpen = next;
      syncInkToolbarUi();
    });
    modal.querySelector('#spFontPopover')?.addEventListener('click', (e) => e.stopPropagation());
    modal.querySelector('#spFontDec')?.addEventListener('click', (e) => {
      e.stopPropagation();
      adjustScale(-1);
    });
    modal.querySelector('#spFontInc')?.addEventListener('click', (e) => {
      e.stopPropagation();
      adjustScale(1);
    });
    const fontRangeEl = modal.querySelector('#spFontRange');
    if (fontRangeEl) {
      fontRangeEl.addEventListener('input', (e) => {
        e.stopPropagation();
        const idx = parseInt(e.target.value, 10);
        const s = FONT_SCALES[idx];
        if (!s) return;
        const tLabel = modal.querySelector('#spFontTriggerLabel');
        const pLabel = modal.querySelector('#spFontPopoverLabel');
        if (tLabel) tLabel.textContent = s.label;
        if (pLabel) pLabel.textContent = s.label;
      });
      fontRangeEl.addEventListener('change', (e) => {
        e.stopPropagation();
        const idx = parseInt(e.target.value, 10);
        if (Number.isInteger(idx)) setScaleIdx(idx);
      });
    }
    modal.querySelectorAll('.sp-font-preset').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-scale-idx'), 10);
        if (Number.isInteger(idx)) setScaleIdx(idx);
      });
    });
    modal.querySelector('#spFullscreenBtn')?.addEventListener('click', toggleFullscreen);
    modal.querySelector('#spPrevBtn')?.addEventListener('click', () => stepQuestion(-1));
    modal.querySelector('#spNextBtn')?.addEventListener('click', () => stepQuestion(1));
    modal.querySelector('#spRevealBtn')?.addEventListener('click', cycleReveal);

    modal.querySelector('#spBoardScreenshotBtn')?.addEventListener('click', (e) => {
      captureSpotlightBoard(e.currentTarget);
    });

    modal.querySelector('#spToggleBasket')?.addEventListener('click', () => {
      if (typeof toggleCartItem === 'function') {
        toggleCartItem(q.id);
        renderSpotlight();
      }
    });

    modal.querySelector('#spOpenProcDemo')?.addEventListener('click', (e) => {
      const pid = e.currentTarget.getAttribute('data-proc-id');
      close();
      if (pid && typeof window.jumpToProceduralCollection === 'function') {
        window.jumpToProceduralCollection(pid);
      }
    });

    // Pin question diagram to infinite scratchpad + enable drag from any left question image
    modal.querySelectorAll('.sp-pin-img-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        pinQuestionImageToScratchpad(q);
      });
    });
    bindStageImageDrag(modal, q);

    // Navigator Popover
    modal.querySelector('#spOpenNavBtn')?.addEventListener('click', () => {
      spState.navOpen = !spState.navOpen;
      spState.variantOpen = false;
      spState.shapeMenuOpen = false;
      spState.eraserMenuOpen = false;
      renderSpotlight();
    });
    modal.querySelector('#spCloseNavPopover')?.addEventListener('click', () => {
      spState.navOpen = false;
      renderSpotlight();
    });
    modal.querySelector('#spClearPlaylistInkBtn')?.addEventListener('click', async () => {
      if (!window.SpotlightInk || typeof window.SpotlightInk.clearQuestionsInk !== 'function') return;
      const ok = window.confirm('确定清空当前试卷/队列所有题目的本地保存板书吗？（不影响其他试卷的笔记，清空后无法撤回）');
      if (!ok) return;
      const count = await window.SpotlightInk.clearQuestionsInk(spState.playlistIds, spState.scopeKey);
      spState.navOpen = false;
      renderSpotlight();
      if (typeof showToast === 'function') {
        showToast(count > 0 ? `已清空本组 ${count} 题的本地板书` : '当前队列暂无本地板书', 'info');
      }
    });
    modal.querySelectorAll('.sp-nav-cell').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-jump-idx'), 10);
        if (Number.isInteger(idx)) jumpToIndex(idx);
      });
    });

    // Variant Drawer
    modal.querySelector('#spVariantBtn')?.addEventListener('click', () => {
      spState.variantOpen = !spState.variantOpen;
      spState.navOpen = false;
      spState.shapeMenuOpen = false;
      spState.eraserMenuOpen = false;
      renderSpotlight();
    });
    modal.querySelector('#spCloseVariantDrawer')?.addEventListener('click', () => {
      spState.variantOpen = false;
      renderSpotlight();
    });
    modal.querySelectorAll('.sp-insert-variant-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const vid = btn.getAttribute('data-variant-id');
        if (!vid || !getQuestionById(vid)) return;
        const existIdx = spState.playlistIds.indexOf(vid);
        if (existIdx >= 0) {
          jumpToIndex(existIdx);
        } else {
          const insertPos = spState.currentIndex + 1;
          spState.playlistIds.splice(insertPos, 0, vid);
          jumpToIndex(insertPos);
          if (typeof showToast === 'function') showToast('已将变式题插入当前队列并切换讲解', 'success');
        }
      });
    });

    // Image Zoom in-stage
    modal.querySelectorAll('.sp-img-zoom-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const z = parseFloat(btn.getAttribute('data-img-zoom'));
        if (z && z !== spState.imageZoom) {
          spState.imageZoom = z;
          renderSpotlight();
        }
      });
    });

    // Expand draft space in single mode
    modal.querySelector('#spExpandDraftBtn')?.addEventListener('click', () => {
      spState.extraDraftPx += 260;
      renderSpotlight();
    });

    // Options pick
    modal.querySelectorAll('.spotlight-option-item').forEach(optBtn => {
      optBtn.addEventListener('click', () => {
        const idx = parseInt(optBtn.getAttribute('data-opt-idx'), 10);
        spState.pickedOptionIdx = spState.pickedOptionIdx === idx ? -1 : idx;
        renderSpotlight();
      });
    });

    // Scratchpad multi-page, pattern, snap & zoom controls
    modal.querySelectorAll('.sp-scratch-page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pIdx = parseInt(btn.getAttribute('data-scratch-page'), 10);
        if (inkRec && Number.isInteger(pIdx) && pIdx >= 0 && pIdx < inkRec.scratchPages.length) {
          inkRec.activeScratchPage = pIdx;
          if (window.SpotlightInk && typeof window.SpotlightInk.scheduleSave === 'function') {
            window.SpotlightInk.scheduleSave(getBoardKey(q.id), { onlyIfNonEmpty: true, silent: true });
          }
          renderSpotlight();
        }
      });
    });
    modal.querySelector('#spAddScratchPage')?.addEventListener('click', () => {
      if (!inkRec || !window.SpotlightInk) return;
      inkRec.scratchPages.push(window.SpotlightInk.createEmptyBoardData());
      inkRec.activeScratchPage = inkRec.scratchPages.length - 1;
      if (typeof window.SpotlightInk.scheduleSave === 'function') {
        window.SpotlightInk.scheduleSave(getBoardKey(q.id), { onlyIfNonEmpty: true, silent: true });
      }
      renderSpotlight();
    });
    modal.querySelector('#spPaperTriggerBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = !spState.paperMenuOpen;
      closeAllFloatingMenus();
      spState.paperMenuOpen = next;
      syncInkToolbarUi();
    });
    modal.querySelector('#spPaperPopover')?.addEventListener('click', (e) => e.stopPropagation());
    modal.querySelectorAll('.sp-pattern-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pat = btn.getAttribute('data-pattern');
        if (!pat) return;
        spState.scratchPattern = pat;
        saveSpotlightPrefs();
        modal.querySelectorAll('.sp-pattern-btn').forEach(b => {
          b.classList.toggle('is-active', b.getAttribute('data-pattern') === pat);
        });
        if (spState.scratchSurface) spState.scratchSurface.redrawStatic();
        syncInkToolbarUi();
      });
    });
    modal.querySelector('#spToggleGridSnap')?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSnapToGrid();
    });
    modal.querySelector('#spScratchZoomCapsule')?.addEventListener('pointerdown', (e) => e.stopPropagation());
    modal.querySelector('#spZoomOutBtn')?.addEventListener('click', () => {
      if (spState.scratchSurface) spState.scratchSurface.zoomAt(spState.scratchSurface.getCamera().zoom * 0.84);
    });
    modal.querySelector('#spZoomInBtn')?.addEventListener('click', () => {
      if (spState.scratchSurface) spState.scratchSurface.zoomAt(spState.scratchSurface.getCamera().zoom * 1.18);
    });
    modal.querySelector('#spScratchZoomLabel')?.addEventListener('click', () => {
      if (spState.scratchSurface) spState.scratchSurface.resetCamera();
    });
    modal.querySelector('#spZoomFitBtn')?.addEventListener('click', () => {
      if (spState.scratchSurface) spState.scratchSurface.zoomToFitAll();
    });
    modal.querySelector('#spClearScratchBtn')?.addEventListener('click', () => performClear('scratch'));

    // Resizable split divider
    const resizer = modal.querySelector('#spSplitResizer');
    const splitWrap = modal.querySelector('#spSplitStageWrap');
    const leftPane = modal.querySelector('#spSplitLeftPane');
    if (resizer && splitWrap && leftPane) {
      resizer.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const wrapRect = splitWrap.getBoundingClientRect();
        const onMove = (me) => {
          const pct = ((me.clientX - wrapRect.left) / Math.max(1, wrapRect.width)) * 100;
          spState.splitLeftPct = Math.max(28, Math.min(68, Math.round(pct)));
          leftPane.style.flex = `0 0 ${spState.splitLeftPct}%`;
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          saveSpotlightPrefs();
          if (spState.stemSurface) spState.stemSurface.syncSize();
          if (spState.scratchSurface) spState.scratchSurface.syncSize();
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    }

    // Ink Toolbar controls (lightweight, zero re-render)
    modal.querySelectorAll('[data-ink-tool]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const t = btn.getAttribute('data-ink-tool');
        if (t === 'pen' && spState.inkTool === 'pen') {
          const next = !spState.styleMenuOpen;
          closeAllFloatingMenus();
          spState.styleMenuOpen = next;
          syncInkToolbarUi();
          return;
        }
        if (t === 'shape-trigger') {
          const isShape = window.SpotlightInk && window.SpotlightInk.SHAPE_TOOLS.includes(spState.inkTool);
          if (!isShape) {
            setInkTool(spState.lastShapeTool);
            spState.shapeMenuOpen = true;
            syncInkToolbarUi();
          } else {
            const next = !spState.shapeMenuOpen;
            closeAllFloatingMenus();
            spState.shapeMenuOpen = next;
            syncInkToolbarUi();
          }
          return;
        }
        if (t === 'eraser') {
          if (spState.inkTool === 'eraser') {
            const next = !spState.eraserMenuOpen;
            closeAllFloatingMenus();
            spState.eraserMenuOpen = next;
            syncInkToolbarUi();
          } else {
            setInkTool('eraser');
          }
          return;
        }
        setInkTool(t);
      });
    });

    modal.querySelector('#spStyleTriggerBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = !spState.styleMenuOpen;
      closeAllFloatingMenus();
      spState.styleMenuOpen = next;
      syncInkToolbarUi();
    });
    modal.querySelector('#spStylePopover')?.addEventListener('click', (e) => e.stopPropagation());

    modal.querySelectorAll('[data-shape-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sh = btn.getAttribute('data-shape-id');
        if (sh) setInkTool(sh);
      });
    });

    modal.querySelectorAll('[data-eraser-mode]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        spState.eraserMode = btn.getAttribute('data-eraser-mode') || 'stroke';
        spState.eraserMenuOpen = false;
        setInkTool('eraser');
      });
    });

    modal.querySelectorAll('[data-eraser-size]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        spState.eraserSizeIdx = parseInt(btn.getAttribute('data-eraser-size'), 10) || 0;
        spState.eraserMode = 'partial';
        setInkTool('eraser');
      });
    });

    modal.querySelectorAll('[data-ink-color]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setInkColor(btn.getAttribute('data-ink-color'));
      });
    });

    modal.querySelectorAll('[data-ink-width]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setInkWidthIdx(parseInt(btn.getAttribute('data-ink-width'), 10));
      });
    });

    modal.querySelector('#spTogglePressure')?.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePressure();
    });
    modal.querySelector('#spToggleHoldShape')?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleHoldToShape();
    });
    modal.querySelector('#spInkUndo')?.addEventListener('click', performUndo);
    modal.querySelector('#spInkRedo')?.addEventListener('click', performRedo);
    modal.querySelector('#spInkClear')?.addEventListener('click', () => performClear());

    // Clicking anywhere outside floating popovers closes them cleanly (bind once on persistent modal)
    if (!modal.dataset.popoverDismissBound) {
      modal.dataset.popoverDismissBound = '1';
      modal.addEventListener('click', () => {
        if (spState.fontMenuOpen || spState.shapeMenuOpen || spState.eraserMenuOpen || spState.styleMenuOpen || spState.paperMenuOpen) {
          closeAllFloatingMenus();
          syncInkToolbarUi();
        }
      });
    }
  }

  // Global keyboard shortcuts (with Space tap=reveal vs Space hold+drag=pan!)
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('fullscreenchange', () => {
      if (spState.isOpen) {
        const fsBtn = document.getElementById('spFullscreenBtn');
        if (fsBtn) fsBtn.textContent = document.fullscreenElement ? '退出全屏' : '⛶ 全屏';
        requestAnimationFrame(() => {
          if (spState.stemSurface) spState.stemSurface.syncSize();
          if (spState.scratchSurface) spState.scratchSurface.syncSize();
        });
      }
    });

    document.addEventListener('keyup', (e) => {
      if (!spState.isOpen) return;
      if (e.key === ' ' && spState.spacePanning) {
        const wasPan = spState.spaceUsedForPan;
        spState.spacePanning = false;
        spState.spaceUsedForPan = false;
        if (spState.stemSurface) spState.stemSurface.syncPointerInteraction();
        if (spState.scratchSurface) spState.scratchSurface.syncPointerInteraction();
        if (!wasPan) {
          cycleReveal();
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!spState.isOpen) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      const lb = document.getElementById('imageLightboxModal');
      if (lb && !lb.classList.contains('hidden')) return;

      // Space: hold to pan infinite canvas, short tap (handled on keyup) to reveal answer
      if (e.key === ' ') {
        e.preventDefault();
        if (!e.repeat && !spState.spacePanning) {
          spState.spacePanning = true;
          spState.spaceUsedForPan = false;
          if (spState.stemSurface) spState.stemSurface.syncPointerInteraction();
          if (spState.scratchSurface) spState.scratchSurface.syncPointerInteraction();
        }
        return;
      }

      // Undo / Redo
      if ((e.ctrlKey || e.metaKey) && !e.altKey) {
        const keyLower = e.key.toLowerCase();
        if (keyLower === 'z' && !e.shiftKey) {
          e.preventDefault();
          performUndo();
          return;
        }
        if ((keyLower === 'z' && e.shiftKey) || keyLower === 'y') {
          e.preventDefault();
          performRedo();
          return;
        }
        return;
      }

      // Delete selected lasso items
      if ((e.key === 'Delete' || e.key === 'Backspace') && spState.activeSelectionSurface && spState.activeSelectionSurface.selectedIds.size > 0) {
        e.preventDefault();
        spState.activeSelectionSurface.deleteSelection();
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        if (document.getElementById('spTextInputPopover')) {
          hideTextInputPopover();
          return;
        }
        if (spState.activeSelectionSurface && spState.activeSelectionSurface.selectedIds.size > 0) {
          spState.activeSelectionSurface.clearSelection();
          return;
        }
        if (spState.navOpen || spState.variantOpen || spState.fontMenuOpen || spState.shapeMenuOpen || spState.eraserMenuOpen || spState.styleMenuOpen || spState.paperMenuOpen) {
          spState.navOpen = false;
          spState.variantOpen = false;
          closeAllFloatingMenus();
          renderSpotlight();
          return;
        }
        close();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepQuestion(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepQuestion(1);
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        toggleLayout();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === '=' || e.key === '+') {
        adjustScale(1);
      } else if (e.key === '-') {
        adjustScale(-1);
      } else if (e.key === 'v' || e.key === 'V') {
        e.preventDefault();
        setInkTool('cursor');
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setInkTool('hand');
      } else if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setInkTool('pen');
      } else if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        setInkTool('highlighter');
      } else if (e.key === 'o' || e.key === 'O') {
        e.preventDefault();
        setInkTool('lasso');
      } else if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        setInkTool('space');
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        setInkTool('text');
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setInkTool(spState.lastShapeTool || 'dashed');
      } else if (e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        setInkTool('laser');
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        setInkTool('eraser');
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        const map = ['primary', 'red', 'blue', 'green', 'orange'];
        const ck = map[parseInt(e.key, 10) - 1];
        if (ck) {
          e.preventDefault();
          setInkColor(ck);
        }
      }
    });
  }

  // 监听本地板书水合与保存状态变化，自动同步画布与状态徽章
  if (window.SpotlightInk) {
    if (typeof window.SpotlightInk.onHydrated === 'function') {
      window.SpotlightInk.onHydrated(({ changedAny }) => {
        if (spState.isOpen && changedAny) {
          renderSpotlight();
        }
      });
    }
    if (typeof window.SpotlightInk.onSaveStatusChange === 'function') {
      window.SpotlightInk.onSaveStatusChange((info) => {
        if (spState.isOpen) {
          syncInkSaveBadge(info);
        }
      });
    }
  }

  window.ClassroomSpotlight = {
    open,
    close,
    resolvePaperScopeKey,
    isOpen: () => spState.isOpen
  };
})();
