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
    perp: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M6 18V6M6 18h12" opacity="0.35"/><path d="M6 12h6v6"/></svg>',
    angle_arc: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M5 19L19 19M5 19L15 6" opacity="0.35"/><path d="M13.2 19a8.2 8.2 0 0 0-3.3-6.6"/></svg>',
    tick_mark: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M4 17L20 7" opacity="0.35"/><path d="M9.5 8.5l5 7"/></svg>',
    laser: '<svg class="sp-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6.2 6.2l2.1 2.1M15.7 15.7l2.1 2.1M17.8 6.2l-2.1 2.1M8.3 15.7l-2.1 2.1"/></svg>',
    eraser: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M16.2 4.8l4 4a1.5 1.5 0 0 1 0 2.1L11.6 19.5H7.2l-3.4-3.4a1.5 1.5 0 0 1 0-2.1l10.3-9.2a1.5 1.5 0 0 1 2.1 0z"/><path d="M9.5 9.2l6.2 6.2M11.6 19.5h8.4"/></svg>',
    undo: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    redo: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg>',
    clear: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7"/></svg>',
    paper: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
    pinImg: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>',
    funcPlot: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><path d="M4 19h16M5 20V4" opacity="0.45"/><path d="M6 17c2.5-9 5.5-9 8 0s5-9 6-11"/></svg>',
    doc: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
    sun: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    camera: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    packExport: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    packImport: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    play: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    rpPrev: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>',
    rpPlay: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><polygon points="7 4 20 12 7 20 7 4"/></svg>',
    rpPause: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><line x1="9" y1="5" x2="9" y2="19"/><line x1="15" y1="5" x2="15" y2="19"/></svg>',
    rpNext: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>',
    rpClose: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    chevron: '<svg class="w-2.5 h-2.5 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
  };

  const SHAPE_LIST = [
    { id: 'line', label: '实线', title: '几何实线辅助线（按住 Shift 15° 吸附）' },
    { id: 'dashed', label: '虚线', title: '几何虚线辅助线（规范辅助线）' },
    { id: 'arrow', label: '箭头', title: '单向箭头 / 射线' },
    { id: 'rect', label: '矩形', title: '矩形（按住 Shift 画正方形）' },
    { id: 'circle', label: '圆', title: '圆（圆心拖出半径）' },
    { id: 'axes', label: '坐标系', title: '平面直角坐标系快贴' },
    { id: 'perp', label: '直角 ∟', title: '在垂足点向角内轻拖画出直角框（按住 Shift 对齐水平/竖直）' },
    { id: 'angle_arc', label: '等角 ⌒', title: '在角顶点向角内拖动画出测角弧线（按住 Shift 画双层等角弧）' },
    { id: 'tick_mark', label: '等边 ‖', title: '在线段中点沿线段方向轻拖画等长短截线（按住 Shift 画双短线）' }
  ];

  const FUNC_PLOT_PRESETS = [
    { id: 'linear', label: '一次', curves: ['k*x + b'], params: { k: 1, b: 1 } },
    { id: 'inverse', label: '反比例', curves: ['k/x'], params: { k: 2 } },
    { id: 'quadratic', label: '二次', curves: ['a*x^2 + b*x + c'], params: { a: 1, b: -2, c: -1 } },
    { id: 'lin_inv', label: '一次+反比例', curves: ['k*x + b', 'm/x'], params: { k: 1, b: 1, m: 2 } },
    { id: 'lin_quad', label: '一次+二次', curves: ['a*x^2 + b*x + c', 'k*x + m'], params: { a: 0.5, b: 0, c: -2, k: 1, m: 0 } }
  ];

  const BOARD_PATTERNS = [
    { id: 'blank', label: '纯色' },
    { id: 'grid', label: '方格' },
    { id: 'dot', label: '点阵' },
    { id: 'ruled', label: '横线' }
  ];

  const spState = {
    isOpen: false,
    subject: 'math', // 'math' | 'physics' | 'english'
    theme: 'light', // 'light' | 'dark'
    scaleIdx: DEFAULT_SCALE_IDX,
    scopeKey: 'bank',
    playlistIds: [],
    currentIndex: 0,
    revealLevel: 0,
    detailRevealCount: 1,
    pickedOptionIdx: -1,
    demoOverlayActive: false,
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
    // Popovers & overlays
    navOpen: false,
    fontMenuOpen: false,
    exportMenuOpen: false,
    shapeMenuOpen: false,
    eraserMenuOpen: false,
    styleMenuOpen: false,
    paperMenuOpen: false,
    variantOpen: false,
    // Handout PDF export modal
    handoutModalOpen: false,
    handoutScope: 'annotated', // 'annotated' | 'all'
    handoutInkSaving: true,
    handoutIncludeAnswer: true,
    // Prep pack (.json) import conflict modal
    packTitle: '',
    packImportPending: null,
    packImportMode: 'restore', // 'restore' | 'merge'
    packImportOverwrite: true,
    // Stroke-by-stroke replay (Plan A)
    replayTarget: null, // null | 'scratch' | 'stem' | 'compareStem'
    replaySpeed: (() => {
      try {
        const saved = parseFloat(localStorage.getItem('sp_replay_speed_v1'));
        if ([0.75, 1, 2].includes(saved)) return saved;
      } catch (_) {}
      return 1;
    })(),
    // Mother & Variant side-by-side compare
    compareQuestionId: null,
    compareSplitTopPct: 50,
    compareRevealLevel: 0,
    compareDetailRevealCount: 1,
    comparePickedOptionIdx: -1,
    // Dynamic function plot editor
    funcPlotEditorOpen: false,
    funcPlotTargetId: null,
    funcPlotDraft: {
      curves: ['k*x + b', '', ''],
      params: { k: 1, b: 1 },
      range: 6
    },
    // Active surfaces
    stemSurface: null,
    compareStemSurface: null,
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

  function isEnglishMode() {
    return spState.subject === 'english';
  }

  function isPhysicsMode() {
    return spState.subject === 'physics';
  }

  function getQuestionById(qid, subjectOverride = null) {
    const sub = subjectOverride || spState.subject;
    if (sub === 'english') {
      if (!Array.isArray(window.ENGLISH_QUESTION_BANK)) return null;
      return window.ENGLISH_QUESTION_BANK.find(q => q && q.id === qid) || null;
    }
    if (sub === 'physics') {
      if (Array.isArray(window.PHYSICS_QUESTION_BANK)) {
        const hit = window.PHYSICS_QUESTION_BANK.find(q => q && q.id === qid);
        if (hit) return hit;
      }
      return null;
    }
    const mathBank = (window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
      ? window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
      : window.QUESTION_BANK;
    if (!Array.isArray(mathBank)) return null;
    return mathBank.find(q => q && q.id === qid) || null;
  }

  function getEnglishStartNumForIndex(targetIdx) {
    if (spState.scopeKey === 'en:bank' || spState.scopeKey === 'en_bank') return 1;
    let n = 1;
    const getCnt = (it) => (window.EnglishBank && typeof window.EnglishBank.getSubCount === 'function')
      ? window.EnglishBank.getSubCount(it)
      : (Array.isArray(it?.qs) ? it.qs.length : 1);
    for (let i = 0; i < targetIdx && i < spState.playlistIds.length; i++) {
      const it = getQuestionById(spState.playlistIds[i], 'english');
      n += getCnt(it);
    }
    return n;
  }

  function getFirstImageSrcForQuestion(q) {
    if (!q) return '';
    if (q.image) return q.image;
    if (isEnglishMode()) {
      const chunks = [q.passageHtml || '', ...(Array.isArray(q.qs) ? q.qs.flatMap(sub => [sub?.stem || '', ...(Array.isArray(sub?.opts) ? sub.opts : [])]) : [])];
      for (const html of chunks) {
        const m = String(html).match(/<img[^>]+src=["']([^"']+)["']/i);
        if (m && m[1]) return m[1];
      }
    }
    return '';
  }

  function isCalcQuestion(q) {
    if (!q) return false;
    return ['calc', 'answer', 'solution', 'draw', 'experiment', 'comprehensive'].includes(q.type)
      || ['解答题', '计算题', '作图题', '实验探究题', '综合能力题'].includes(q.typeName);
  }

  function getEffectiveLayout(q) {
    if (spState.layoutOverride === 'single' || spState.layoutOverride === 'split') {
      return spState.layoutOverride;
    }
    if (spState.compareQuestionId && !isEnglishMode()) return 'split';
    if (isEnglishMode()) return 'split';
    return isCalcQuestion(q) ? 'split' : 'single';
  }

  function getShortTypeTag(q) {
    if (!q) return '题';
    if (isEnglishMode()) {
      const enMap = {
        '语法选择': '语',
        '完形填空': '完',
        '阅读理解': '阅',
        '配对阅读': '配',
        '选词填空': '选',
        '读写综合': '写',
        '书面表达': '作'
      };
      return enMap[q.type] || '英';
    }
    if (q.type === 'choice' || q.typeName === '单选题') return '选';
    if (q.type === 'blank' || q.typeName === '填空题') return '填';
    if (q.type === 'judge' || q.typeName === '判断题') return '判';
    if (q.type === 'draw' || q.typeName === '作图题') return '图';
    if (q.type === 'experiment' || q.typeName === '实验探究题') return '实';
    if (q.type === 'comprehensive' || q.typeName === '综合能力题') return '综';
    return isPhysicsMode() ? '算' : '解';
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
    removeReplayCapsuleDom();
    spState.replayTarget = null;
    if (spState.stemSurface) {
      spState.stemSurface.destroy();
      spState.stemSurface = null;
    }
    if (spState.compareStemSurface) {
      spState.compareStemSurface.destroy();
      spState.compareStemSurface = null;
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
      const isEn = typeof window.isEnglishSubject === 'function' && window.isEnglishSubject();
      const isPhy = typeof window.isPhysicsSubject === 'function' && window.isPhysicsSubject();
      if (isEn) {
        if (state.englishActivePaperId) return `en_paper:${state.englishActivePaperId}`;
        const enSig = `${state.englishPaperTitle || ''}|${ids}`;
        return `en_draft:${hashScopeString(enSig)}`;
      }
      if (isPhy) {
        if (state.activePaperId) return `phy_paper:${state.activePaperId}`;
        const phySig = `${state.paperTitle || ''}|${ids}`;
        return `phy_draft:${hashScopeString(phySig)}`;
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
    const optSub = options && typeof options === 'object' ? options.subject : '';
    let targetSubject = (optSub === 'english' || optSub === 'physics' || optSub === 'math')
      ? optSub
      : (String(questionId || '').startsWith('phy_') ? 'physics' : (typeof window.isEnglishSubject === 'function' && window.isEnglishSubject() ? 'english' : (typeof window.isPhysicsSubject === 'function' && window.isPhysicsSubject() ? 'physics' : 'math')));
    if (targetSubject === 'math' && !getQuestionById(questionId, 'math')) {
      if (getQuestionById(questionId, 'physics')) targetSubject = 'physics';
      else if (getQuestionById(questionId, 'english')) targetSubject = 'english';
    } else if (targetSubject === 'english' && !getQuestionById(questionId, 'english') && getQuestionById(questionId, 'math')) {
      targetSubject = 'math';
    }
    spState.subject = targetSubject;

    const q = getQuestionById(questionId);
    if (!q) return;

    const validList = Array.isArray(contextIds) && contextIds.length > 0
      ? contextIds.filter(id => Boolean(getQuestionById(id)))
      : [questionId];

    const rawScope = typeof options === 'string'
      ? options
      : (options && typeof options.scopeKey === 'string' ? options.scopeKey : '');
    const trimmedScope = rawScope.trim();
    spState.scopeKey = targetSubject === 'physics'
      ? (trimmedScope && trimmedScope !== 'bank' ? (trimmedScope.startsWith('phy_') || trimmedScope.startsWith('shared:') ? trimmedScope : `phy_${trimmedScope}`) : 'phy_bank')
      : (trimmedScope || (targetSubject === 'english' ? 'en_bank' : 'bank'));

    const idx = validList.indexOf(questionId);
    spState.playlistIds = idx >= 0 ? validList : [questionId, ...validList];
    spState.currentIndex = Math.max(0, spState.playlistIds.indexOf(questionId));
    spState.revealLevel = 0;
    spState.detailRevealCount = 1;
    spState.pickedOptionIdx = -1;
    spState.demoOverlayActive = false;
    spState.layoutOverride = null;
    spState.extraDraftPx = 0;
    spState.imageZoom = 1;
    spState.inkTool = 'cursor';
    spState.spacePanning = false;
    spState.navOpen = false;
    spState.exportMenuOpen = false;
    spState.handoutModalOpen = false;
    spState.packTitle = '';
    spState.packImportPending = null;
    spState.replayTarget = null;
    spState.compareQuestionId = null;
    spState.compareRevealLevel = 0;
    spState.compareDetailRevealCount = 1;
    spState.comparePickedOptionIdx = -1;
    spState.funcPlotEditorOpen = false;
    spState.funcPlotTargetId = null;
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
    if (spState.demoOverlayActive && window.ProceduralView && typeof window.ProceduralView.closeFullscreenDemoOverlay === 'function') {
      window.ProceduralView.closeFullscreenDemoOverlay(true);
    }
    spState.demoOverlayActive = false;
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
    spState.exportMenuOpen = false;
    spState.handoutModalOpen = false;
    spState.packTitle = '';
    spState.packImportPending = null;
    spState.replayTarget = null;
    spState.compareQuestionId = null;
    spState.compareRevealLevel = 0;
    spState.compareDetailRevealCount = 1;
    spState.comparePickedOptionIdx = -1;
    spState.funcPlotEditorOpen = false;
    spState.funcPlotTargetId = null;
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
    stopBoardReplay();
    if (window.SpotlightInk && typeof window.SpotlightInk.flushPendingSaves === 'function') {
      window.SpotlightInk.flushPendingSaves(false);
    }
    spState.currentIndex = targetIdx;
    spState.revealLevel = 0;
    spState.detailRevealCount = 1;
    spState.pickedOptionIdx = -1;
    spState.compareQuestionId = null;
    spState.compareRevealLevel = 0;
    spState.compareDetailRevealCount = 1;
    spState.comparePickedOptionIdx = -1;
    spState.layoutOverride = null;
    spState.extraDraftPx = 0;
    spState.imageZoom = 1;
    spState.navOpen = false;
    spState.exportMenuOpen = false;
    spState.funcPlotEditorOpen = false;
    spState.funcPlotTargetId = null;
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

  // 公式与 HTML 表格安全分词器：严格避开 $...$ / $$...$$ 及 <table>...</table> 内部，按换行、<br>、小问号及关键推导句末切分
  function splitSolutionSteps(rawDetail) {
    const src = String(rawDetail || '').trim();
    if (!src || src === '略') return [];

    // 1. 先保护 <table>...</table> 块中的换行与 <br>，避免将同一张数据表拆散成残缺行
    const protectedSrc = src.replace(/<table\b[\s\S]*?<\/table>/gi, (tbl) => {
      return tbl.replace(/\r?\n/g, ' ');
    });

    // 2. 将非表格内的 <br> 转为换行符（用占位保护表格内的 <br>）
    let tableDepth = 0;
    const chunks = [];
    let buf = '';
    let inMath = false;
    let mathDelim = '';

    const normalized = protectedSrc.replace(/<(\/?table)\b[^>]*>|<br\s*\/?>/gi, (match, tblTag) => {
      if (tblTag) {
        if (tblTag.toLowerCase() === 'table') tableDepth++;
        else tableDepth = Math.max(0, tableDepth - 1);
        return match;
      }
      return tableDepth > 0 ? match : '\n';
    });

    tableDepth = 0;
    for (let i = 0; i < normalized.length; i++) {
      const ch = normalized[i];
      if (!inMath) {
        if (ch === '<') {
          const restSlice = normalized.slice(i, i + 12);
          if (/^<table\b/i.test(restSlice)) tableDepth++;
          else if (/^<\/table\s*>/i.test(restSlice)) tableDepth = Math.max(0, tableDepth - 1);
        }
        if (ch === '$' && normalized[i - 1] !== '\\') {
          if (normalized[i + 1] === '$') {
            inMath = true;
            mathDelim = '$$';
            buf += '$$';
            i++;
            continue;
          }
          inMath = true;
          mathDelim = '$';
          buf += '$';
          continue;
        }
        if (ch === '\n' && tableDepth === 0) {
          if (buf.trim()) chunks.push(buf.trim());
          buf = '';
          continue;
        }
        buf += ch;
        // 句号或分号后（不在公式或表格内）若后续是新推导句或小问，自然切分
        if (tableDepth === 0 && (ch === '。' || ch === '；' || ch === ';')) {
          // 排除 HTML 实体分号（如 &gt; &lt; &nbsp; &#39;）
          if (ch === ';' && /&[a-zA-Z0-9#]{2,8};$/.test(buf)) {
            continue;
          }
          const rest = normalized.slice(i + 1).trimStart();
          if (
            rest &&
            /^(?:（[1-9一二三四]）|\([1-9]\)|[①②③④⑤]|解：|证明：|答：|∵|∴|由|设|连接|过点|作|当|若|综上|解得|整理|代入|化简|同理|又|故|则|所以|因此|即)/.test(rest) &&
            buf.trim().length >= 8
          ) {
            chunks.push(buf.trim());
            buf = '';
          }
        }
      } else {
        if (mathDelim === '$$' && ch === '$' && normalized[i + 1] === '$' && normalized[i - 1] !== '\\') {
          inMath = false;
          mathDelim = '';
          buf += '$$';
          i++;
          continue;
        }
        if (mathDelim === '$' && ch === '$' && normalized[i - 1] !== '\\') {
          inMath = false;
          mathDelim = '';
          buf += '$';
          continue;
        }
        buf += ch;
      }
    }
    if (buf.trim()) chunks.push(buf.trim());

    // 2. 合并过短的孤立前导标签（如单独的 "解：" / "(1)"）到下一行
    const merged = [];
    for (let i = 0; i < chunks.length; i++) {
      const cur = chunks[i];
      if (
        merged.length > 0 &&
        /^(?:解[:：]?|证明[:：]?|答[:：]?|（[1-9]）|\([1-9]\)|[①②③④])$/.test(merged[merged.length - 1])
      ) {
        merged[merged.length - 1] = `${merged[merged.length - 1]} ${cur}`;
      } else {
        merged.push(cur);
      }
    }
    return merged.filter(Boolean);
  }

  function getEnglishDetailItems(q, startNo) {
    if (!q || !Array.isArray(q.qs)) return [];
    const base = Number.isInteger(startNo) ? startNo : getEnglishStartNumForIndex(spState.currentIndex);
    const out = [];
    q.qs.forEach((sub, idx) => {
      if (!sub) return;
      const num = base + idx;
      const ans = sub.ans || '';
      const exp = sub.exp || sub.an || '';
      if (exp || ans) {
        out.push({ num, ans, exp });
      }
    });
    return out;
  }

  function getDetailStepsForQuestion(q) {
    if (!q) return [];
    if (isEnglishMode()) {
      const items = getEnglishDetailItems(q);
      return items.length >= 2 ? items : [];
    }
    const parsed = getParsedExplain(q);
    if (!parsed.detail || !parsed.detail.trim() || parsed.detail.trim() === '略') return [];
    const steps = splitSolutionSteps(parsed.detail);
    // 解答题 >= 2 步，或其他长解析题 >= 3 步时启用逐行卷帘揭晓
    if (steps.length >= 2 && (isCalcQuestion(q) || steps.length >= 3)) {
      return steps;
    }
    return [];
  }

  function getRevealSequence(q) {
    if (isEnglishMode()) {
      const items = getEnglishDetailItems(q);
      const hasDetail = items.some(it => Boolean(it.exp));
      return hasDetail ? [0, 1, 3] : [0, 1];
    }
    const parsed = getParsedExplain(q);
    const hasAnalysis = Boolean(parsed.analysis && parsed.analysis.trim() && parsed.analysis.trim() !== '略');
    const hasDetail = Boolean((parsed.detail && parsed.detail.trim() && parsed.detail.trim() !== '略') || (parsed.point && parsed.point.trim()));
    const seq = [0, 1];
    if (hasAnalysis) seq.push(2);
    if (hasDetail) seq.push(3);
    return seq;
  }

  function scrollLatestDetailStepIntoView() {
    requestAnimationFrame(() => {
      const latest = document.querySelector('#classroomSpotlightModal .sp-detail-step.is-latest');
      if (latest && typeof latest.scrollIntoView === 'function') {
        latest.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  function cycleReveal() {
    const q = getQuestionById(spState.playlistIds[spState.currentIndex]);
    if (!q) return;
    const seq = getRevealSequence(q);

    // 若当前已在【规范详解】且存在多步未揭晓，按 Space 逐行揭晓下一步
    if (spState.revealLevel === 3) {
      const detailSteps = getDetailStepsForQuestion(q);
      if (detailSteps.length >= 2 && spState.detailRevealCount < detailSteps.length) {
        spState.detailRevealCount++;
        renderSpotlight();
        scrollLatestDetailStepIntoView();
        return;
      }
    }

    const curPos = seq.indexOf(spState.revealLevel);
    const nextLevel = seq[(curPos + 1) % seq.length];
    spState.revealLevel = nextLevel;
    if (nextLevel === 3 || nextLevel === 0) {
      spState.detailRevealCount = 1;
    }
    renderSpotlight();
    if (nextLevel === 3) scrollLatestDetailStepIntoView();
  }

  function stepDetailReveal() {
    const q = getQuestionById(spState.playlistIds[spState.currentIndex]);
    if (!q) return false;
    if (spState.revealLevel !== 3) return false;
    const detailSteps = getDetailStepsForQuestion(q);
    if (detailSteps.length < 2 || spState.detailRevealCount >= detailSteps.length) return false;
    spState.detailRevealCount++;
    renderSpotlight();
    scrollLatestDetailStepIntoView();
    return true;
  }

  function expandAllDetailSteps() {
    const q = getQuestionById(spState.playlistIds[spState.currentIndex]);
    if (!q) return;
    const detailSteps = getDetailStepsForQuestion(q);
    spState.detailRevealCount = Math.max(1, detailSteps.length);
    renderSpotlight();
  }

  function collapseReveal() {
    spState.revealLevel = 0;
    spState.detailRevealCount = 1;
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
    const root = document.documentElement || ensureModalElement();
    if (!document.fullscreenElement) {
      if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function closeAllFloatingMenus() {
    spState.fontMenuOpen = false;
    spState.exportMenuOpen = false;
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
    if (spState.compareStemSurface) spState.compareStemSurface.syncPointerInteraction();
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
      if (spState.compareStemSurface) spState.compareStemSurface.syncPointerInteraction();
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
    const src = getFirstImageSrcForQuestion(q);
    if (!src) return;
    pinImageSrcToScratchpad(src, 0, 0, null, q);
  }

  // Pointer-based drag from any left question image (mother or compare variant) onto right scratchpad
  function bindStageImageDrag(modal, q) {
    const cards = [
      modal.querySelector('#spStemStageCard'),
      modal.querySelector('#spCompareStemCard')
    ].filter(Boolean);
    if (!cards.length) return;

    const imgs = [];
    cards.forEach(card => {
      card.querySelectorAll('img:not(.spotlight-ink-export-mirror)').forEach(img => imgs.push(img));
    });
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

    const estW = selInfo.isSingleImage ? 350 : (selInfo.isSingleFuncPlot ? 280 : 260);
    const left = Math.max(8, Math.min(surface.cssWidth - estW, selInfo.screenRect.left));
    const top = Math.max(8, selInfo.screenRect.top - 48);
    bar.style.left = `${left}px`;
    bar.style.top = `${top}px`;

    if (selInfo.isSingleFuncPlot && selInfo.funcPlotProps) {
      const fp = selInfo.funcPlotProps;
      const pillIdle = isDark ? 'hover:bg-white/10 text-zinc-200' : 'hover:bg-black/5 text-[#1D1D1F]';
      bar.innerHTML = `
        <button type="button" id="spFuncTuneBtn" class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#0071E3] text-white hover:bg-[#0077ED] transition" title="打开函数解析式与参数滑块面板实时动态探究">⚙ 调参</button>
        <button type="button" id="spFuncLockBtn" class="px-2 py-0.5 rounded-full text-[11px] font-semibold transition ${pillIdle}" title="锁定函数图防止套索误移动（锁定后点右下角 🔒 可随时解锁）">🔒 锁定</button>
        <span class="sp-ink-sep"></span>
        <button type="button" id="spLassoDupBtn" class="px-2 py-0.5 rounded-md font-semibold hover:bg-black/10 transition" title="复制一份函数图像">复制</button>
        <button type="button" id="spLassoDelBtn" class="px-2 py-0.5 rounded-md font-semibold text-rose-500 hover:bg-rose-500/10 transition" title="删除该函数图像 (Delete)">删除</button>
      `;
      surface.hostEl.appendChild(bar);
      bar.addEventListener('pointerdown', (e) => e.stopPropagation());
      bar.querySelector('#spFuncTuneBtn')?.addEventListener('click', () => {
        openFuncPlotEditor(fp);
      });
      bar.querySelector('#spFuncLockBtn')?.addEventListener('click', () => {
        surface.updateFuncPlot(fp.id, { locked: true }, true);
        if (typeof showToast === 'function') {
          showToast('已锁定函数图像，套索不会误拖（点击右下角 🔒 可随时解锁）', 'info');
        }
      });
      bar.querySelector('#spLassoDupBtn')?.addEventListener('click', () => surface.duplicateSelection());
      bar.querySelector('#spLassoDelBtn')?.addEventListener('click', () => surface.deleteSelection());
      return;
    }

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
    const map = {
      stem: spState.stemSurface,
      compareStem: spState.compareStemSurface,
      scratch: spState.scratchSurface
    };
    const order = [
      spState.lastActiveSurface,
      'scratch',
      'compareStem',
      'stem'
    ];
    const seen = new Set();
    const candidates = [];
    for (const key of order) {
      if (seen.has(key)) continue;
      seen.add(key);
      if (map[key]) candidates.push(map[key]);
    }

    if (action === 'undo') {
      for (const s of candidates) {
        if (s.boardData.undoStack.length > 0) return s;
      }
    } else if (action === 'redo') {
      for (const s of candidates) {
        if (s.boardData.redoStack.length > 0) return s;
      }
    } else if (action === 'clear') {
      for (const s of candidates) {
        if (s.boardData.strokes.length > 0) return s;
      }
    }
    return candidates[0] || null;
  }

  function reconcileFuncPlotEditor() {
    if (!spState.funcPlotEditorOpen || !spState.funcPlotTargetId) return;
    const exists = Boolean(
      spState.scratchSurface &&
      Array.isArray(spState.scratchSurface.boardData?.strokes) &&
      spState.scratchSurface.boardData.strokes.some(s => s && s.id === spState.funcPlotTargetId && s.kind === 'funcplot')
    );
    if (!exists) {
      closeFuncPlotEditor();
    }
  }

  function performUndo() {
    const s = getActiveSurfaceForHistory('undo');
    if (s && s.undo()) {
      reconcileFuncPlotEditor();
      syncInkToolbarUi();
    }
  }

  function performRedo() {
    const s = getActiveSurfaceForHistory('redo');
    if (s && s.redo()) {
      reconcileFuncPlotEditor();
      syncInkToolbarUi();
    }
  }

  function performClear(targetName) {
    let s = null;
    if (targetName === 'scratch') s = spState.scratchSurface;
    else if (targetName === 'stem') s = spState.stemSurface;
    else s = getActiveSurfaceForHistory('clear');

    if (s && s.clearAll()) {
      reconcileFuncPlotEditor();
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

    const exportMenu = modal.querySelector('#spExportMenuPopover');
    if (exportMenu) {
      exportMenu.classList.toggle('hidden', !spState.exportMenuOpen);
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
      (spState.compareStemSurface && spState.compareStemSurface.boardData.undoStack.length > 0) ||
      (spState.scratchSurface && spState.scratchSurface.boardData.undoStack.length > 0)
    );
    const canRedo = Boolean(
      (spState.stemSurface && spState.stemSurface.boardData.redoStack.length > 0) ||
      (spState.compareStemSurface && spState.compareStemSurface.boardData.redoStack.length > 0) ||
      (spState.scratchSurface && spState.scratchSurface.boardData.redoStack.length > 0)
    );
    const canClear = Boolean(
      (spState.stemSurface && spState.stemSurface.boardData.strokes.length > 0) ||
      (spState.compareStemSurface && spState.compareStemSurface.boardData.strokes.length > 0) ||
      (spState.scratchSurface && spState.scratchSurface.boardData.strokes.length > 0)
    );

    const undoBtn = modal.querySelector('#spInkUndo');
    const redoBtn = modal.querySelector('#spInkRedo');
    const clearBtn = modal.querySelector('#spInkClear');
    if (undoBtn) undoBtn.disabled = !canUndo;
    if (redoBtn) redoBtn.disabled = !canRedo;
    if (clearBtn) clearBtn.disabled = !canClear;

    // 同步板书回放按钮可用状态
    const replayScratchBtn = modal.querySelector('#spReplayScratchBtn');
    if (replayScratchBtn) {
      const hasScratchStrokes = Boolean(spState.scratchSurface && spState.scratchSurface.boardData.strokes.length > 0);
      replayScratchBtn.disabled = !hasScratchStrokes;
    }
    const replayStemBtn = modal.querySelector('#spReplayStemBtn');
    if (replayStemBtn) {
      const hasStemStrokes = Boolean(spState.stemSurface && spState.stemSurface.boardData.strokes.length > 0);
      replayStemBtn.classList.toggle('hidden', !hasStemStrokes);
      replayStemBtn.classList.toggle('inline-flex', hasStemStrokes);
    }
    const replayCompareStemBtn = modal.querySelector('#spReplayCompareStemBtn');
    if (replayCompareStemBtn) {
      const hasCmpStrokes = Boolean(spState.compareStemSurface && spState.compareStemSurface.boardData.strokes.length > 0);
      replayCompareStemBtn.classList.toggle('hidden', !hasCmpStrokes);
      replayCompareStemBtn.classList.toggle('inline-flex', hasCmpStrokes);
    }

    modal.classList.toggle('is-drawing-mode', spState.inkTool !== 'cursor');
  }

  async function captureSpotlightBoard(btnEl) {
    const modal = document.getElementById('classroomSpotlightModal');
    if (!modal || typeof window.captureElementScreenshot !== 'function') return;
    if (isAnyReplayActive()) stopBoardReplay();

    const q = getQuestionById(spState.playlistIds[spState.currentIndex]);
    const layout = getEffectiveLayout(q);
    const targetEl = layout === 'split'
      ? modal.querySelector('#spSplitStageWrap')
      : (modal.querySelector('#spCompareSingleStageWrap') || modal.querySelector('#spStemStageCard'));
    if (!targetEl) return;

    const mirrors = [];
    const surfaces = [spState.stemSurface, spState.compareStemSurface, spState.scratchSurface].filter(Boolean);
    const hasPinnedImages = surfaces.some(sf => sf.boardData && sf.boardData.strokes.some(s => s.kind === 'image'));
    if (hasPinnedImages && typeof location !== 'undefined' && location.protocol === 'file:') {
      try {
        if (typeof window.ensureDocxExportLoaded === 'function') await window.ensureDocxExportLoaded();
        if (typeof window.ensureImageBase64Loaded === 'function') await window.ensureImageBase64Loaded();
        if (isPhysicsMode() && typeof window.ensurePhysicsImageBase64Loaded === 'function') await window.ensurePhysicsImageBase64Loaded();
        if (isEnglishMode() && typeof window.ensureEnglishImageBase64Loaded === 'function') await window.ensureEnglishImageBase64Loaded();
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

  // ==========================================================================
  // 功能一：整堂课已批注题目一键导出多页板书讲义（PDF / 打印）
  // ==========================================================================
  function getAnnotatedQuestionIdsInPlaylist() {
    if (!window.SpotlightInk || typeof window.SpotlightInk.hasAnyInkForQuestion !== 'function') return [];
    return spState.playlistIds.filter(id => window.SpotlightInk.hasAnyInkForQuestion(id, spState.scopeKey));
  }

  function openHandoutModal() {
    closeAllFloatingMenus();
    spState.navOpen = false;
    spState.variantOpen = false;
    const annotatedCount = getAnnotatedQuestionIdsInPlaylist().length;
    spState.handoutScope = annotatedCount > 0 ? 'annotated' : 'all';
    spState.handoutModalOpen = true;
    renderSpotlight();
  }

  function closeHandoutModal() {
    if (!spState.handoutModalOpen) return;
    spState.handoutModalOpen = false;
    renderSpotlight();
  }

  function renderHandoutModalHtml(isDark) {
    if (!spState.handoutModalOpen) return '';
    const annotatedIds = getAnnotatedQuestionIdsInPlaylist();
    const annotatedCount = annotatedIds.length;
    const totalCount = spState.playlistIds.length;
    const scopeAnnotated = spState.handoutScope === 'annotated' && annotatedCount > 0;
    const cardCls = isDark
      ? 'bg-[#1F232B] border-white/15 text-zinc-100'
      : 'bg-white border-black/10 text-[#1D1D1F]';
    const optCls = (active) => active
      ? (isDark ? 'bg-[#0A84FF]/20 border-[#0A84FF] text-white' : 'bg-[#F2F7FF] border-[#0071E3] text-[#1D1D1F]')
      : (isDark ? 'bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10' : 'bg-[#F8F8FA] border-black/8 text-[#424245] hover:bg-black/[0.04]');

    return `
      <div id="spHandoutModalBackdrop" class="fixed inset-0 z-[85] bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 no-print">
        <div id="spHandoutModal" class="w-[min(94vw,460px)] rounded-2xl border shadow-2xl p-5 space-y-4 ${cardCls}">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center justify-center w-7 h-7 rounded-xl ${isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF]' : 'bg-[#E8F2FF] text-[#0071E3]'}">${SVG_ICONS.doc}</span>
              <div>
                <h3 class="text-sm font-bold leading-tight">导出整课板书讲义（PDF / 打印）</h3>
                <p class="text-[11px] opacity-65 mt-0.5">题目与公式采用 KaTeX 矢量排版，演算板自动按包围盒 2× 高清裁切</p>
              </div>
            </div>
            <button type="button" id="spCloseHandoutModal" class="text-xs opacity-60 hover:opacity-100 px-1.5 py-0.5">✕</button>
          </div>

          <!-- 导出范围 -->
          <div class="space-y-1.5">
            <div class="text-xs font-semibold opacity-75">导出范围</div>
            <div class="space-y-1.5">
              <label class="flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${optCls(scopeAnnotated)} ${annotatedCount === 0 ? 'opacity-50 pointer-events-none' : ''}">
                <input type="radio" name="spHandoutScope" value="annotated" ${scopeAnnotated ? 'checked' : ''} ${annotatedCount === 0 ? 'disabled' : ''}>
                <div class="text-xs">
                  <div class="font-semibold">（推荐）仅导出本场有手写板书的题目（共 ${annotatedCount} 题）</div>
                  ${annotatedCount === 0 ? '<div class="text-[11px] opacity-70">当前队列尚无手写板书，将默认导出全部题目</div>' : ''}
                </div>
              </label>
              <label class="flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${optCls(!scopeAnnotated)}">
                <input type="radio" name="spHandoutScope" value="all" ${!scopeAnnotated ? 'checked' : ''}>
                <div class="text-xs font-semibold">导出当前队列全部题目（共 ${totalCount} 题）</div>
              </label>
            </div>
          </div>

          <!-- 底色模式 -->
          <div class="space-y-1.5">
            <div class="text-xs font-semibold opacity-75">底色模式</div>
            <div class="space-y-1.5">
              <label class="flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${optCls(spState.handoutInkSaving)}">
                <input type="radio" name="spHandoutTheme" value="inkSaving" class="mt-0.5" ${spState.handoutInkSaving ? 'checked' : ''}>
                <div class="text-xs">
                  <div class="font-semibold">（推荐）自动转白底省墨印刷版</div>
                  <div class="text-[11px] opacity-70 mt-0.5">深色黑板自动转白底浅灰格、粉笔白字转深黑墨迹，反色几何图自动还原白底黑线</div>
                </div>
              </label>
              <label class="flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${optCls(!spState.handoutInkSaving)}">
                <input type="radio" name="spHandoutTheme" value="original" class="mt-0.5" ${!spState.handoutInkSaving ? 'checked' : ''}>
                <div class="text-xs">
                  <div class="font-semibold">保持深色黑板原貌（适合平板电子版阅读）</div>
                </div>
              </label>
            </div>
          </div>

          <!-- 解析附带 -->
          <label class="flex items-center gap-2 text-xs font-medium cursor-pointer select-none pt-1">
            <input type="checkbox" id="spHandoutIncludeAnswer" ${spState.handoutIncludeAnswer ? 'checked' : ''}>
            <span>附带标准答案与规范解析</span>
          </label>

          <div class="flex items-center justify-end gap-2 pt-2 border-t ${isDark ? 'border-white/10' : 'border-black/5'}">
            <button type="button" id="spCancelHandoutBtn" class="px-3.5 py-1.5 rounded-full text-xs font-semibold ${isDark ? 'bg-white/10 hover:bg-white/15 text-zinc-200' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} transition">取消</button>
            <button type="button" id="spConfirmHandoutBtn" class="btn-primary px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm transition">生成讲义并打印 / 存 PDF</button>
          </div>
        </div>
      </div>
    `;
  }

  function resolveHandoutStemAnchorMeta(q, stemBoard) {
    if (stemBoard && stemBoard.anchorMeta && window.SpotlightInk && typeof window.SpotlightInk.sanitizeAnchorMeta === 'function') {
      const sanitized = window.SpotlightInk.sanitizeAnchorMeta(stemBoard.anchorMeta);
      if (sanitized) return sanitized;
    }
    const defaultSplit = isEnglishMode() ? true : isCalcQuestion(q);
    const pad = defaultSplit ? 28 : 40;
    return {
      refWidth: defaultSplit ? 560 : 1000,
      refHeight: 0,
      isSplit: defaultSplit,
      stemPx: 21,
      optPx: 19,
      imageZoom: 1,
      hasCompareHeader: false,
      hasImgToolbar: Boolean(q && q.image),
      padX: pad,
      padY: pad
    };
  }

  function computeHandoutBoardDisplaySize(pgExport, maxPrintW = 650, maxPrintH = 380, printScale = 0.75) {
    const rawW = Math.max(1, Number(pgExport?.width) || 320);
    const rawH = Math.max(1, Number(pgExport?.height) || 200);
    const naturalW = Math.round(rawW * printScale);
    const naturalH = Math.round(rawH * printScale);
    const fitRatio = Math.min(1, maxPrintW / Math.max(naturalW, 1), maxPrintH / Math.max(naturalH, 1));
    const dispW = Math.max(180, Math.round(naturalW * fitRatio));
    const dispH = Math.max(110, Math.round(naturalH * fitRatio));
    return { dispW, dispH, naturalW, naturalH, fitRatio };
  }

  function cleanHandoutBlockHtml(html) {
    if (!html) return '';
    return String(html)
      .replace(/(<br\s*\/?>\s*){2,}/gi, '<br>')
      .replace(/^(<br\s*\/?>\s*)+|(<br\s*\/?>\s*)+$/gi, '');
  }

  async function generateAndPrintSpotlightHandout(triggerBtn) {
    if (window.SpotlightInk && typeof window.SpotlightInk.flushPendingSaves === 'function') {
      window.SpotlightInk.flushPendingSaves(false);
    }

    const annotatedIds = getAnnotatedQuestionIdsInPlaylist();
    const targetIds = (spState.handoutScope === 'annotated' && annotatedIds.length > 0)
      ? annotatedIds
      : spState.playlistIds.slice();
    if (targetIds.length === 0) {
      if (typeof showToast === 'function') showToast('没有可导出的题目', 'warn');
      return;
    }

    if (triggerBtn) {
      triggerBtn.disabled = true;
      triggerBtn.textContent = '正在渲染板书讲义…';
    }

    try {
      const inkSaving = Boolean(spState.handoutInkSaving);
      const exportTheme = inkSaving ? 'light' : (spState.theme === 'dark' ? 'dark' : 'light');

      // 若在 file:// 协议且存在贴图，尝试预加载 Base64 映射防止 Canvas 污染
      const allStrokesForPreload = [];
      for (const qid of targetIds) {
        const rec = window.SpotlightInk ? window.SpotlightInk.ensureQuestionInkRecord(qid, spState.scopeKey) : null;
        if (!rec) continue;
        if (rec.stem?.strokes?.length) allStrokesForPreload.push(...rec.stem.strokes);
        for (const pg of (rec.scratchPages || [])) {
          if (pg?.strokes?.length) allStrokesForPreload.push(...pg.strokes);
        }
      }
      const hasPinnedImages = allStrokesForPreload.some(s => s && s.kind === 'image');
      if (hasPinnedImages && typeof location !== 'undefined' && location.protocol === 'file:') {
        try {
          if (typeof window.ensureDocxExportLoaded === 'function') await window.ensureDocxExportLoaded();
          if (typeof window.ensureImageBase64Loaded === 'function') await window.ensureImageBase64Loaded();
          if (isPhysicsMode() && typeof window.ensurePhysicsImageBase64Loaded === 'function') await window.ensurePhysicsImageBase64Loaded();
          if (isEnglishMode() && typeof window.ensureEnglishImageBase64Loaded === 'function') await window.ensureEnglishImageBase64Loaded();
          if (window.SpotlightInk && typeof window.SpotlightInk.invalidateImageCache === 'function') {
            window.SpotlightInk.invalidateImageCache();
          }
        } catch (_) {}
      }
      if (hasPinnedImages && window.SpotlightInk && typeof window.SpotlightInk.preloadBoardImages === 'function') {
        await window.SpotlightInk.preloadBoardImages(allStrokesForPreload);
      }

      const paperTitle = typeof getPrepPackTitle === 'function'
        ? getPrepPackTitle()
        : (isEnglishMode()
          ? ((typeof state !== 'undefined' && state && state.englishPaperTitle) ? state.englishPaperTitle : '英语课堂板书讲义')
          : ((typeof state !== 'undefined' && state && state.paperTitle) ? state.paperTitle : '课堂投屏板书讲义'));
      const todayStr = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' });

      const cardsHtml = targetIds.map((qid) => {
        const q = getQuestionById(qid);
        if (!q) return '';
        const qNumInPlaylist = spState.playlistIds.indexOf(qid) + 1;
        const rec = window.SpotlightInk ? window.SpotlightInk.ensureQuestionInkRecord(qid, spState.scopeKey) : null;

        // 题干圈画层导出：有题干批注时采用与投屏同构的矢量舞台比例，保证笔迹 100% 精准贴合
        const hasStemInk = Boolean(rec && rec.stem && Array.isArray(rec.stem.strokes) && rec.stem.strokes.length > 0);
        let stemExport = null;
        let stemAnchorMeta = null;
        if (hasStemInk && window.SpotlightInk && typeof window.SpotlightInk.exportBoardDataUrlForHandout === 'function') {
          stemAnchorMeta = resolveHandoutStemAnchorMeta(q, rec.stem);
          stemExport = window.SpotlightInk.exportBoardDataUrlForHandout(rec.stem, {
            mode: 'anchored',
            theme: exportTheme,
            inkSaving,
            baseWidth: stemAnchorMeta.refWidth
          });
        }

        // 多页无限演算板导出：按真实物理包围盒比例自然缩印（拒绝小图 100% 拉伸糊化），窄板书支持左右并排
        const scratchBlocks = [];
        if (rec && Array.isArray(rec.scratchPages) && window.SpotlightInk && typeof window.SpotlightInk.exportBoardDataUrlForHandout === 'function') {
          rec.scratchPages.forEach((pg, pIdx) => {
            if (!pg || !Array.isArray(pg.strokes) || pg.strokes.length === 0) return;
            const pgExport = window.SpotlightInk.exportBoardDataUrlForHandout(pg, {
              mode: 'infinite',
              theme: exportTheme,
              inkSaving,
              pattern: spState.scratchPattern || 'grid'
            });
            if (pgExport && pgExport.dataUrl) {
              const { dispW } = computeHandoutBoardDisplaySize(pgExport, 650, 380, 0.75);
              scratchBlocks.push(`
                <div class="sp-handout-board-page" style="width:${dispW}px; max-width:100%;">
                  <div class="sp-handout-board-label">板书演算 · P${pIdx + 1}</div>
                  <img src="${pgExport.dataUrl}" class="sp-handout-board-img" alt="第${qNumInPlaylist}题演算板P${pIdx + 1}">
                </div>
              `);
            }
          });
        }

        if (isEnglishMode() && window.EnglishBank) {
          const enStartNo = getEnglishStartNumForIndex(spState.playlistIds.indexOf(qid));
          const enBody = window.EnglishBank.renderPassageHtml(q, enStartNo) + window.EnglishBank.renderSubQuestionsHtml(q, enStartNo);
          const enAns = spState.handoutIncludeAnswer
            ? `<div class="sp-handout-answer">${cleanHandoutBlockHtml(window.EnglishBank.renderAnalysisHtml(q, enStartNo))}</div>`
            : '';
          const enStemSectionHtml = (stemExport && stemExport.dataUrl && stemAnchorMeta) ? `
            <div class="sp-handout-iso-outer" data-ref-width="${stemAnchorMeta.refWidth}" data-ink-height="${stemExport.height}">
              <div class="sp-handout-iso-stage" style="width:${stemAnchorMeta.refWidth}px; padding:${stemAnchorMeta.padY}px ${stemAnchorMeta.padX}px;">
                <div class="sp-handout-iso-body en-passage-wrap" style="font-size:${Math.max(13, stemAnchorMeta.stemPx - 2)}px; line-height:1.75;">
                  <div class="sp-handout-iso-en-hdr-spacer"></div>
                  ${enBody}
                </div>
                <img src="${stemExport.dataUrl}" class="sp-handout-stem-ink" style="width:${stemAnchorMeta.refWidth}px; height:${stemExport.height}px;" alt="题干手写批注">
              </div>
            </div>
          ` : `
            <div class="sp-handout-stem-body en-passage-wrap">${enBody}</div>
          `;
          return `
            <article class="sp-handout-q-card">
              <div class="sp-handout-q-meta">
                <span class="sp-handout-q-num">题组 ${qNumInPlaylist}</span>
                <span class="sp-handout-q-tag">${escapeHtml(q.sectionTitle || q.type || '')} · ${escapeHtml(q.difficulty || '')}</span>
                ${q.fullSemester ? `<span class="sp-handout-q-chap">${escapeHtml(q.fullSemester)}</span>` : ''}
              </div>
              <div class="sp-handout-stem-wrap">${enStemSectionHtml}</div>
              ${scratchBlocks.length > 0 ? `<div class="sp-handout-boards">${scratchBlocks.join('')}</div>` : ''}
              ${enAns}
            </article>
          `;
        }

        const fmtStemHtml = cleanHandoutBlockHtml(typeof formatMathHtml === 'function' ? formatMathHtml(q.stem) : escapeHtml(q.stem));
        let stemSectionHtml = '';

        if (stemExport && stemExport.dataUrl && stemAnchorMeta) {
          const isoImgMaxW = Math.round(420 * stemAnchorMeta.imageZoom);
          const isoImgMaxH = Math.round(280 * stemAnchorMeta.imageZoom);
          const isoImgHtml = q.image ? `
            <div class="sp-handout-iso-img-wrap">
              ${stemAnchorMeta.hasImgToolbar ? '<div class="sp-handout-iso-img-tb-spacer" aria-hidden="true"></div>' : ''}
              <img src="${escapeHtml(q.image)}" alt="题目配图" style="max-width:min(100%, ${isoImgMaxW}px); max-height:${isoImgMaxH}px;">
            </div>
          ` : '';
          const isoOptionsHtml = (Array.isArray(q.options) && q.options.length > 0) ? `
            <div class="sp-handout-iso-options ${stemAnchorMeta.isSplit ? 'is-split-opts' : 'is-two-col-opts'}" style="font-size:${stemAnchorMeta.optPx}px; line-height:1.55;">
              ${q.options.map(opt => {
                const wideCls = (!stemAnchorMeta.isSplit && typeof getOptionLayoutClass === 'function' && getOptionLayoutClass(opt)) ? 'is-wide-opt' : '';
                return `<div class="sp-handout-iso-opt ${wideCls}">${typeof formatMathHtml === 'function' ? formatMathHtml(opt) : escapeHtml(opt)}</div>`;
              }).join('')}
            </div>
          ` : '';
          stemSectionHtml = `
            <div class="sp-handout-iso-outer" data-ref-width="${stemAnchorMeta.refWidth}" data-ink-height="${stemExport.height}">
              <div class="sp-handout-iso-stage" style="width:${stemAnchorMeta.refWidth}px; padding:${stemAnchorMeta.padY}px ${stemAnchorMeta.padX}px;">
                ${stemAnchorMeta.hasCompareHeader ? '<div class="sp-handout-iso-cmp-spacer" aria-hidden="true"></div>' : ''}
                <div class="sp-handout-iso-body">
                  <div class="sp-handout-iso-text" style="font-size:${stemAnchorMeta.stemPx}px; line-height:1.78;">
                    <span class="sp-handout-iso-qnum">${qNumInPlaylist}.</span>
                    <span>${fmtStemHtml}</span>
                  </div>
                  ${isoImgHtml}
                  ${isoOptionsHtml}
                </div>
                <img src="${stemExport.dataUrl}" class="sp-handout-stem-ink" style="width:${stemAnchorMeta.refWidth}px; height:${stemExport.height}px;" alt="题干手写批注">
              </div>
            </div>
          `;
        } else {
          const optionsHtml = (Array.isArray(q.options) && q.options.length > 0) ? `
            <div class="sp-handout-options">
              ${q.options.map(opt => `<div class="sp-handout-opt">${typeof formatMathHtml === 'function' ? formatMathHtml(opt) : escapeHtml(opt)}</div>`).join('')}
            </div>
          ` : '';
          const imgHtml = q.image ? `<div class="sp-handout-q-img"><img src="${escapeHtml(q.image)}" alt="题目配图"></div>` : '';
          stemSectionHtml = `
            <div class="sp-handout-stem-body">
              <div class="sp-handout-stem-text">${fmtStemHtml}</div>
              ${imgHtml}
              ${optionsHtml}
            </div>
          `;
        }

        let answerHtml = '';
        if (spState.handoutIncludeAnswer) {
          const parsed = getParsedExplain(q);
          const ansText = cleanHandoutBlockHtml(typeof formatMathHtml === 'function' ? formatMathHtml(q.answer) : escapeHtml(q.answer));
          const anaText = (parsed.analysis && parsed.analysis !== '略') ? cleanHandoutBlockHtml(formatMathHtml(parsed.analysis)) : '';
          const detText = (parsed.detail && parsed.detail !== '略') ? cleanHandoutBlockHtml(formatMathHtml(parsed.detail)) : '';
          const ptText = parsed.point ? cleanHandoutBlockHtml(formatMathHtml(parsed.point)) : '';
          answerHtml = `
            <div class="sp-handout-answer">
              <div class="sp-handout-ans-line"><b>【参考答案】</b>${ansText}</div>
              ${anaText ? `<div class="sp-handout-ans-line"><b>【思路分析】</b>${anaText}</div>` : ''}
              ${detText ? `<div class="sp-handout-ans-line"><b>【规范详解】</b>${detText}</div>` : ''}
              ${ptText ? `<div class="sp-handout-ans-line"><b>【方法点睛】</b>${ptText}</div>` : ''}
            </div>
          `;
        }

        return `
          <article class="sp-handout-q-card">
            <div class="sp-handout-q-meta">
              <span class="sp-handout-q-num">第 ${qNumInPlaylist} 题</span>
              <span class="sp-handout-q-tag">${escapeHtml(q.typeName || '')} · ${escapeHtml(q.difficulty || '')}</span>
              ${q.chapter ? `<span class="sp-handout-q-chap">${escapeHtml(q.chapter)}</span>` : ''}
            </div>
            <div class="sp-handout-stem-wrap">${stemSectionHtml}</div>
            ${scratchBlocks.length > 0 ? `<div class="sp-handout-boards">${scratchBlocks.join('')}</div>` : ''}
            ${answerHtml}
          </article>
        `;
      }).join('');

      let printHost = document.getElementById('spotlightHandoutPrintArea');
      if (printHost) printHost.remove();
      printHost = document.createElement('div');
      printHost.id = 'spotlightHandoutPrintArea';
      printHost.className = `${inkSaving ? 'sp-handout-light' : 'sp-handout-dark'} is-measuring-handout`;
      printHost.innerHTML = `
        <div class="sp-handout-header">
          <h1>${escapeHtml(paperTitle)} · 板书讲义</h1>
          <div class="sp-handout-sub">共 ${targetIds.length} 题 · ${inkSaving ? '白底省墨印刷版' : '深色黑板原貌版'} · 生成日期：${todayStr}</div>
        </div>
        <div class="sp-handout-list">${cardsHtml}</div>
      `;
      document.body.appendChild(printHost);

      if (typeof renderMath === 'function') {
        renderMath();
      }

      // 等待同构题干舞台内的原题配图加载完成后，精确测量并计算矢量等比缩放高度
      const isoImgs = Array.from(printHost.querySelectorAll('.sp-handout-iso-stage img'));
      if (isoImgs.length > 0) {
        await Promise.all(isoImgs.map(img => {
          if (img.complete && img.naturalWidth > 0) return Promise.resolve();
          return new Promise(resolve => {
            const t = setTimeout(resolve, 800);
            const done = () => { clearTimeout(t); resolve(); };
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
          });
        }));
      }

      const TARGET_ISO_PRINT_W = 664;
      printHost.querySelectorAll('.sp-handout-iso-outer').forEach((outer) => {
        const stage = outer.querySelector('.sp-handout-iso-stage');
        if (!stage) return;
        const refW = Math.max(240, Number(outer.dataset.refWidth) || 860);
        const inkH = Math.max(0, Number(outer.dataset.inkHeight) || 0);
        const stageH = Math.max(stage.offsetHeight, inkH);
        const scale = Math.min(1, TARGET_ISO_PRINT_W / refW);
        outer.style.height = `${Math.ceil(stageH * scale)}px`;
        stage.style.transform = `scale(${scale.toFixed(4)})`;
      });
      printHost.classList.remove('is-measuring-handout');

      // 动态注入专属 @page 边距，打印后立即移除，绝不污染主系统 Word 试卷打印边距
      let pageStyleEl = document.getElementById('spHandoutPageRule');
      if (pageStyleEl) pageStyleEl.remove();
      pageStyleEl = document.createElement('style');
      pageStyleEl.id = 'spHandoutPageRule';
      pageStyleEl.textContent = '@media print { @page { size: A4 portrait; margin: 11mm 13mm; } }';
      document.head.appendChild(pageStyleEl);

      spState.handoutModalOpen = false;
      renderSpotlight();

      if (document.fullscreenElement && document.exitFullscreen) {
        try { await document.exitFullscreen(); } catch (_) {}
      }

      const cleanupPrint = () => {
        document.body.classList.remove('is-printing-spotlight');
        const host = document.getElementById('spotlightHandoutPrintArea');
        if (host) host.remove();
        const styleRule = document.getElementById('spHandoutPageRule');
        if (styleRule) styleRule.remove();
      };

      document.body.classList.add('is-printing-spotlight');
      window.addEventListener('afterprint', cleanupPrint, { once: true });

      requestAnimationFrame(() => {
        setTimeout(() => {
          window.print();
          // 兜底：部分浏览器取消打印时 afterprint 可能延迟，确保关闭弹窗后恢复正常
          setTimeout(() => {
            if (document.body.classList.contains('is-printing-spotlight')) {
              cleanupPrint();
            }
          }, 1200);
        }, 120);
      });
    } catch (err) {
      console.error(err);
      if (typeof showToast === 'function') showToast('板书讲义生成失败，请重试', 'warn');
      if (triggerBtn) {
        triggerBtn.disabled = false;
        triggerBtn.textContent = '生成讲义并打印 / 存 PDF';
      }
    }
  }

  // ==========================================================================
  // 功能二：内嵌「⚡ 动态演示」全屏浮层（零销毁投屏，0 秒返回讲题现场）
  // ==========================================================================
  async function openEmbeddedProcDemo(procedureId) {
    if (!procedureId) return;
    spState.demoOverlayActive = true;
    try {
      if ((!window.ProceduralView || !window._proceduralModulesInitialized) && typeof window.ensureProceduralModulesLoaded === 'function') {
        await window.ensureProceduralModulesLoaded();
      }
      if (window.ProceduralView && typeof window.ProceduralView.openFullscreenDemoOverlay === 'function') {
        const opened = window.ProceduralView.openFullscreenDemoOverlay(procedureId, () => {
          spState.demoOverlayActive = false;
        });
        if (opened) return;
      }
      // 兜底：若该知识点暂无动态演示数据，恢复状态并提示
      spState.demoOverlayActive = false;
      if (typeof showToast === 'function') showToast('该考点暂未配置互动白板演示', 'info');
    } catch (_) {
      spState.demoOverlayActive = false;
    }
  }

  // ==========================================================================
  // 功能三：动态函数图像贴片编辑器（多曲线同屏 + 参数滑块 60fps 实时联动）
  // ==========================================================================
  const FUNC_CURVE_COLORS = ['blue', 'red', 'green'];

  function openFuncPlotEditor(existingFuncProps = null) {
    if (isEnglishMode()) return;
    const q = getQuestionById(spState.playlistIds[spState.currentIndex]);
    if (q && getEffectiveLayout(q) !== 'split') {
      spState.layoutOverride = 'split';
      renderSpotlight();
    }
    if (!spState.scratchSurface) return;

    closeAllFloatingMenus();
    if (existingFuncProps && existingFuncProps.id) {
      const cArr = Array.isArray(existingFuncProps.curves) ? existingFuncProps.curves : [];
      spState.funcPlotTargetId = existingFuncProps.id;
      spState.funcPlotDraft = {
        curves: [
          cArr[0]?.expr || '',
          cArr[1]?.expr || '',
          cArr[2]?.expr || ''
        ],
        params: Object.assign({}, existingFuncProps.params || {}),
        range: Math.round(Math.max(4, Math.abs(existingFuncProps.xMax || 6)))
      };
    } else {
      // 新建一个默认一次函数贴片直接落到画布上，滑块即拖即动
      const defaultCurves = [
        { expr: 'k*x + b', colorKey: FUNC_CURVE_COLORS[0] }
      ];
      const defaultParams = { k: 1, b: 1 };
      const created = spState.scratchSurface.addFuncPlot({
        curves: defaultCurves,
        params: defaultParams,
        xMin: -6, xMax: 6, yMin: -5, yMax: 5
      });
      spState.funcPlotTargetId = created ? created.id : null;
      spState.funcPlotDraft = {
        curves: ['k*x + b', '', ''],
        params: { k: 1, b: 1 },
        range: 6
      };
    }

    spState.funcPlotEditorOpen = true;
    renderFuncPlotEditorDom();
  }

  function closeFuncPlotEditor() {
    spState.funcPlotEditorOpen = false;
    spState.funcPlotTargetId = null;
    const old = document.getElementById('spFuncPlotPopover');
    if (old) old.remove();
  }

  function applyFuncPlotDraftToSurface(recordUndo = false) {
    if (!spState.scratchSurface || !spState.funcPlotTargetId) return;
    const draft = spState.funcPlotDraft;
    const curves = draft.curves
      .map((expr, idx) => ({ expr: String(expr || '').trim(), colorKey: FUNC_CURVE_COLORS[idx] || 'blue' }))
      .filter(c => c.expr.length > 0);
    const r = draft.range || 6;
    const yR = Math.max(4, Math.round(r * 0.85));
    spState.scratchSurface.updateFuncPlot(spState.funcPlotTargetId, {
      curves,
      params: Object.assign({}, draft.params),
      xMin: -r, xMax: r, yMin: -yR, yMax: yR
    }, recordUndo);
  }

  function renderFuncPlotEditorDom() {
    const old = document.getElementById('spFuncPlotPopover');
    if (old) old.remove();
    if (!spState.funcPlotEditorOpen || !spState.scratchSurface) return;

    const host = document.getElementById('spScratchCanvasHost');
    if (!host) return;
    const isDark = spState.theme === 'dark';
    const draft = spState.funcPlotDraft;
    const extractedParams = window.SpotlightInk && typeof window.SpotlightInk.extractExprParams === 'function'
      ? window.SpotlightInk.extractExprParams(draft.curves)
      : [];
    // 确保每个提取出的参数都有默认初值
    for (const p of extractedParams) {
      if (typeof draft.params[p] !== 'number' || !Number.isFinite(draft.params[p])) {
        draft.params[p] = (p === 'b' || p === 'c') ? 0 : 1;
      }
    }

    const colorHexes = [
      isDark ? '#64D2FF' : '#0071E3',
      isDark ? '#FF5C77' : '#E11D48',
      isDark ? '#4ADE80' : '#15803D'
    ];

    const box = document.createElement('div');
    box.id = 'spFuncPlotPopover';
    box.setAttribute('data-html2canvas-ignore', 'true');
    box.className = `absolute top-3 right-3 z-40 w-[min(92%,310px)] rounded-2xl border shadow-2xl p-3.5 space-y-2.5 text-xs ${isDark ? 'bg-[#1F232B]/96 border-white/15 text-zinc-100' : 'bg-white/96 border-black/10 text-[#1D1D1F]'} backdrop-blur-md`;

    const slidersHtml = extractedParams.length > 0 ? `
      <div class="space-y-1.5 pt-2 border-t ${isDark ? 'border-white/10' : 'border-black/5'}">
        <div class="flex items-center justify-between text-[11px] opacity-65">
          <span>动态参数滑块（拖动实时变换）</span>
          <span>−5 ~ +5</span>
        </div>
        ${extractedParams.map(p => {
          const val = draft.params[p];
          return `
            <div class="flex items-center gap-2">
              <span class="font-mono font-bold w-5 text-center ${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">${escapeHtml(p)}</span>
              <input type="range" class="sp-func-param-slider flex-1 min-w-0 accent-[#0071E3] cursor-pointer h-1.5" data-param="${escapeHtml(p)}" min="-5" max="5" step="0.1" value="${val}">
              <span class="sp-func-param-val font-mono tabular-nums w-9 text-right opacity-85" data-param-val="${escapeHtml(p)}">${Number(val).toFixed(1)}</span>
            </div>
          `;
        }).join('')}
      </div>
    ` : `
      <div class="text-[11px] opacity-55 pt-1.5 border-t ${isDark ? 'border-white/10' : 'border-black/5'}">提示：在解析式中加入字母参数（如 k, b, a, c）将自动生成动态滑块</div>
    `;

    box.innerHTML = `
      <div class="flex items-center justify-between">
        <div class="font-bold flex items-center gap-1.5">
          <span class="${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">f(x)</span>
          <span>动态函数图像贴片</span>
        </div>
        <button type="button" id="spCloseFuncPlotBtn" class="opacity-60 hover:opacity-100 px-1.5 py-0.5">✕</button>
      </div>

      <!-- 快捷模板 -->
      <div class="flex flex-wrap gap-1">
        ${FUNC_PLOT_PRESETS.map(pr => `
          <button type="button" class="sp-func-preset-btn px-2 py-0.5 rounded-full text-[11px] font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-zinc-200' : 'bg-[#F2F7FF] hover:bg-[#E8F2FF] text-[#0071E3]'}" data-preset-id="${pr.id}">${pr.label}</button>
        `).join('')}
      </div>

      <!-- 最多 3 条函数解析式 -->
      <div class="space-y-1.5">
        ${[0, 1, 2].map(i => `
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${colorHexes[i]};"></span>
            <span class="font-mono text-[11px] opacity-60 shrink-0">y=</span>
            <input type="text" class="sp-func-expr-input flex-1 min-w-0 px-2 py-1 text-xs font-mono rounded-lg border ${isDark ? 'bg-black/25 border-white/15 text-white placeholder-zinc-500' : 'bg-[#F8F8FA] border-black/10 text-[#1D1D1F] placeholder-slate-400'}" data-curve-idx="${i}" value="${escapeHtml(draft.curves[i] || '')}" placeholder="${i === 0 ? '如 k*x + b' : (i === 1 ? '第二条函数（可选，如 k/x）' : '第三条函数（可选）')}">
          </div>
        `).join('')}
      </div>

      <!-- 动态参数滑块区 -->
      ${slidersHtml}

      <!-- 视野范围 + 完成 -->
      <div class="flex items-center justify-between pt-2 border-t ${isDark ? 'border-white/10' : 'border-black/5'}">
        <div class="inline-flex items-center gap-1 text-[11px]">
          <span class="opacity-65">坐标范围:</span>
          ${[6, 10].map(r => `
            <button type="button" class="sp-func-range-btn px-2 py-0.5 rounded-md font-mono font-semibold transition ${draft.range === r ? 'bg-[#0071E3] text-white' : (isDark ? 'bg-white/10 text-zinc-300' : 'bg-black/[0.06] text-[#1D1D1F]')}" data-range="${r}">±${r}</button>
          `).join('')}
        </div>
        <button type="button" id="spFuncDoneBtn" class="px-3 py-1 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[11px] font-semibold transition">完成</button>
      </div>
    `;

    host.appendChild(box);
    box.addEventListener('pointerdown', (e) => e.stopPropagation());
    box.addEventListener('click', (e) => e.stopPropagation());

    box.querySelector('#spCloseFuncPlotBtn')?.addEventListener('click', closeFuncPlotEditor);
    box.querySelector('#spFuncDoneBtn')?.addEventListener('click', () => {
      const targetId = spState.funcPlotTargetId;
      applyFuncPlotDraftToSurface(true);
      closeFuncPlotEditor();
      setInkTool('lasso');
      if (targetId && spState.scratchSurface) {
        spState.scratchSurface.selectedIds = new Set([targetId]);
        spState.scratchSurface.redrawActiveOverlay();
        spState.scratchSurface.notifySelectionChange();
      }
    });

    const syncExprInputValidity = (inp) => {
      const raw = String(inp.value || '').trim();
      const valid = !raw || !(window.SpotlightInk && typeof window.SpotlightInk.compileMathExpression === 'function')
        || window.SpotlightInk.compileMathExpression(raw).ok;
      inp.classList.toggle('border-rose-500', !valid);
      inp.title = valid ? '' : '表达式语法未完成或格式有误（示例：k*x + b、x^2 - 2x、|x - 1|）';
    };

    box.querySelectorAll('.sp-func-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-preset-id');
        const preset = FUNC_PLOT_PRESETS.find(p => p.id === pid);
        if (!preset) return;
        spState.funcPlotDraft.curves = [
          preset.curves[0] || '',
          preset.curves[1] || '',
          preset.curves[2] || ''
        ];
        spState.funcPlotDraft.params = Object.assign({}, preset.params);
        applyFuncPlotDraftToSurface(true);
        renderFuncPlotEditorDom();
      });
    });

    box.querySelectorAll('.sp-func-expr-input').forEach(inp => {
      syncExprInputValidity(inp);
      inp.addEventListener('keydown', (e) => e.stopPropagation());
      inp.addEventListener('input', () => {
        syncExprInputValidity(inp);
        const idx = parseInt(inp.getAttribute('data-curve-idx'), 10);
        if (!Number.isInteger(idx)) return;
        spState.funcPlotDraft.curves[idx] = inp.value;
        applyFuncPlotDraftToSurface(false);
      });
      inp.addEventListener('change', () => {
        applyFuncPlotDraftToSurface(true);
        renderFuncPlotEditorDom();
      });
    });

    box.querySelectorAll('.sp-func-param-slider').forEach(sl => {
      sl.addEventListener('input', () => {
        const pName = sl.getAttribute('data-param');
        const val = parseFloat(sl.value);
        if (!pName || !Number.isFinite(val)) return;
        spState.funcPlotDraft.params[pName] = val;
        const valEl = box.querySelector(`[data-param-val="${pName}"]`);
        if (valEl) valEl.textContent = val.toFixed(1);
        applyFuncPlotDraftToSurface(false);
      });
      sl.addEventListener('change', () => {
        applyFuncPlotDraftToSurface(true);
      });
    });

    box.querySelectorAll('.sp-func-range-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = parseInt(btn.getAttribute('data-range'), 10);
        if (!r) return;
        spState.funcPlotDraft.range = r;
        applyFuncPlotDraftToSurface(true);
        renderFuncPlotEditorDom();
      });
    });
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
        }" data-jump-idx="${idx}" title="${isEnglishMode() ? `跳至第 ${idx + 1} 题组（${escapeHtml(itemQ?.sectionTitle || itemQ?.type || '')}）` : `跳至第 ${idx + 1} 题（${escapeHtml(itemQ?.typeName || '')}）`}">
          <span class="text-sm leading-tight">${idx + 1}</span>
          <span class="text-[10px] opacity-75 mt-0.5">${tag}</span>
          ${hasInk ? `<span class="absolute top-1 right-1 w-2 h-2 rounded-full ${isCur ? 'bg-amber-300' : 'bg-[#E11D48]'}" title="该题已有本地保存的板书"></span>` : ''}
        </button>
      `;
    }).join('');

    return `
      <div id="spNavPopover" class="spotlight-popover absolute left-4 sm:left-8 top-[56px] z-40 w-[min(92vw,440px)] rounded-2xl p-4 shadow-2xl border ${isDark ? 'bg-[#1F232B] border-white/15 text-white' : 'bg-white border-black/10 text-[#1D1D1F]'}">
        <div class="flex items-center justify-between gap-2 mb-3">
          <div class="text-xs font-bold flex items-center gap-2 min-w-0">
            <span>题目速跳矩阵（共 ${spState.playlistIds.length} 题）</span>
            <span class="inline-flex items-center gap-1 text-[10px] font-normal opacity-70"><span class="w-1.5 h-1.5 rounded-full bg-[#E11D48]"></span>红点=有板书</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="spNavExportHandoutBtn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition ${isDark ? 'bg-[#0A84FF]/25 hover:bg-[#0A84FF]/35 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="将已批注或全部题目合成为多页矢量板书讲义 PDF / 打印">
              ${SVG_ICONS.doc}
              <span>导出板书讲义${savedInPlaylist > 0 ? ` (${savedInPlaylist}题)` : ''}</span>
            </button>
            <button type="button" id="spCloseNavPopover" class="text-xs opacity-60 hover:opacity-100 px-1.5 py-0.5">✕</button>
          </div>
        </div>
        <div class="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-[52vh] overflow-y-auto pr-1">
          ${itemsHtml}
        </div>
        <div class="mt-3 pt-2.5 border-t flex items-center justify-between gap-2 flex-wrap text-[11px] ${isDark ? 'border-white/10 text-zinc-400' : 'border-black/5 text-[#6E6E73]'}">
          <span>${savedInPlaylist > 0 ? `本组已保存 <b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">${savedInPlaylist}</b> 题板书` : '暂未保存本组板书'}</span>
          <div class="flex items-center gap-1.5">
            <button type="button" id="spNavExportPackBtn" class="px-2 py-0.5 rounded-md font-semibold transition ${isDark ? 'text-[#64D2FF] hover:bg-[#0A84FF]/20' : 'text-[#0071E3] hover:bg-[#E8F2FF]'}" title="将本组队列与全部板书打包导出为离线 .json 文件">导出备课包</button>
            <button type="button" id="spNavImportPackBtn" class="px-2 py-0.5 rounded-md font-semibold transition ${isDark ? 'text-zinc-200 hover:bg-white/10' : 'text-[#1D1D1F] hover:bg-black/5'}" title="从离线 .json 备课板书包恢复课堂队列与板书">导入备课包</button>
            ${savedInPlaylist > 0 ? `<button type="button" id="spClearPlaylistInkBtn" class="px-2 py-0.5 rounded-md font-semibold text-rose-500 hover:bg-rose-500/10 transition" title="清除当前队列所有题目的本地保存板书">清空本组板书</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function renderVariantDrawerHtml(q, isDark) {
    if (!spState.variantOpen) return '';
    const similarItems = typeof window.getSimilarQuestionsFor === 'function'
      ? window.getSimilarQuestionsFor(q.id, 4)
      : [];

    const otherPlaylistChips = spState.playlistIds
      .map((id, idx) => ({ id, idx }))
      .filter(item => item.id !== q.id);

    const playlistCompareBarHtml = otherPlaylistChips.length > 0 ? `
      <div class="mb-3 pb-2.5 border-b ${isDark ? 'border-white/10' : 'border-black/8'}">
        <div class="text-[11px] font-medium opacity-70 mb-1.5">与本卷题目对比：</div>
        <div class="flex items-center gap-1.5 flex-wrap max-h-[68px] overflow-y-auto pr-0.5">
          ${otherPlaylistChips.map(({ id, idx }) => {
            const isActiveCmp = spState.compareQuestionId === id;
            return `
              <button type="button" class="sp-compare-playlist-btn px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition ${
                isActiveCmp
                  ? (isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white')
                  : (isDark ? 'bg-white/10 hover:bg-white/20 text-zinc-200' : 'bg-[#F5F5F7] hover:bg-[#E8F2FF] hover:text-[#0071E3] text-[#1D1D1F]')
              }" data-compare-id="${escapeHtml(id)}" title="与本卷第 ${idx + 1} 题同屏对比">
                第 ${idx + 1} 题
              </button>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    const cardsHtml = similarItems.length === 0
      ? `<div class="py-8 text-center text-xs opacity-60">暂未检索到同考点相似变式题</div>`
      : similarItems.map((item, idx) => {
          const sq = item.question || item;
          const alreadyInList = spState.playlistIds.includes(sq.id);
          const isComparingThis = spState.compareQuestionId === sq.id;
          return `
            <div class="p-3.5 rounded-xl border space-y-2 ${isDark ? 'bg-white/5 border-white/10' : 'bg-[#F8F8FA] border-black/5'}">
              <div class="flex items-center justify-between gap-2 text-[11px] flex-wrap">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="px-2 py-0.5 rounded-full font-semibold ${isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF]' : 'bg-[#E8F2FF] text-[#0071E3]'}">变式 ${idx + 1}</span>
                  <span class="opacity-75">${escapeHtml(sq.typeName || '')} · ${escapeHtml(sq.difficulty || '')}</span>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button" class="sp-compare-variant-btn px-2.5 py-1 rounded-full text-[11px] font-semibold transition ${
                    isComparingThis
                      ? (isDark ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40' : 'bg-emerald-50 text-emerald-700 border border-emerald-200')
                      : (isDark ? 'bg-white/10 hover:bg-white/20 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]')
                  }" data-compare-id="${escapeHtml(sq.id)}" title="与当前母题同屏对比讲评">
                    ${isComparingThis ? '✓ 对比中' : '◫ 同屏对比'}
                  </button>
                  <button type="button" class="sp-insert-variant-btn px-2.5 py-1 rounded-full text-[11px] font-semibold transition ${isDark ? 'bg-[#0A84FF] hover:bg-[#3898FF] text-white' : 'bg-[#0071E3] hover:bg-[#0077ED] text-white'}" data-variant-id="${escapeHtml(sq.id)}">
                    ${alreadyInList ? '立即跳转讲解' : '+ 插入单讲'}
                  </button>
                </div>
              </div>
              <div class="text-xs leading-relaxed line-clamp-3 ${isDark ? 'text-zinc-200' : 'text-[#1D1D1F]'}">
                ${typeof formatMathHtml === 'function' ? formatMathHtml(sq.stem) : escapeHtml(sq.stem)}
              </div>
            </div>
          `;
        }).join('');

    return `
      <div id="spVariantDrawer" class="spotlight-popover absolute right-4 sm:right-8 bottom-[74px] z-40 w-[min(94vw,480px)] rounded-2xl p-4 shadow-2xl border ${isDark ? 'bg-[#1F232B] border-white/15 text-white' : 'bg-white border-black/10 text-[#1D1D1F]'}">
        <div class="flex items-center justify-between mb-3">
          <div class="text-xs font-bold flex items-center gap-1.5">
            <span class="${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">✦</span>
            <span>当堂变式训练 · 同屏对比 / 举一反三</span>
          </div>
          <button type="button" id="spCloseVariantDrawer" class="text-xs opacity-60 hover:opacity-100 px-1.5 py-0.5">✕</button>
        </div>
        ${playlistCompareBarHtml}
        <div class="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
          ${cardsHtml}
        </div>
      </div>
    `;
  }

  // ========================================================================
  // 1. 课前备课板书包（.json 跨设备离线导入 / 导出）
  // ========================================================================
  async function ensureSubjectAssetsReady(targetSubject) {
    if (typeof window === 'undefined') return;
    if (targetSubject === 'physics') {
      if (typeof window.ensurePhysicsDataLoaded === 'function') {
        await window.ensurePhysicsDataLoaded();
      }
      if (typeof window.activateSubjectDataContext === 'function') {
        window.activateSubjectDataContext('physics');
      }
    } else if (targetSubject === 'english') {
      if (typeof window.ensureEnglishBankLoaded === 'function') {
        await window.ensureEnglishBankLoaded();
      }
    } else {
      if (typeof window.activateSubjectDataContext === 'function') {
        window.activateSubjectDataContext('math');
      }
    }
  }

  function getPrepPackTitle() {
    if (spState.packTitle && String(spState.scopeKey || '').startsWith('pack:')) {
      return spState.packTitle;
    }
    const sk = String(spState.scopeKey || '');
    const isBankScope = sk === 'bank' || sk === 'phy_bank' || sk === 'en_bank' || sk === 'en:bank';
    if (!isBankScope && typeof state !== 'undefined' && state) {
      if (sk.startsWith('shared:') && state.sharedPaperSession && state.sharedPaperSession.title) {
        return String(state.sharedPaperSession.title).trim();
      }
      const stateTitle = spState.subject === 'english'
        ? String(state.englishPaperTitle || '').trim()
        : String(state.paperTitle || '').trim();
      if (stateTitle) return stateTitle;
    }
    if (!isBankScope) {
      const titleEl = typeof document !== 'undefined' ? document.getElementById('paperEditableTitle') : null;
      const raw = titleEl && titleEl.textContent ? titleEl.textContent.trim() : '';
      if (raw) return raw;
    }
    if (spState.subject === 'english') return isBankScope ? '初中英语题库备课' : '初中英语课堂备课';
    if (spState.subject === 'physics') return isBankScope ? '初中物理题库备课' : '初中物理课堂备课';
    return isBankScope ? '初中数学题库备课' : '初中数学课堂备课';
  }

  function exportPrepPack() {
    if (!window.SpotlightInk || typeof window.SpotlightInk.exportInkPackPayload !== 'function') return;
    if (typeof window.SpotlightInk.flushPendingSaves === 'function') {
      window.SpotlightInk.flushPendingSaves(false);
    }
    const title = getPrepPackTitle();
    const payload = window.SpotlightInk.exportInkPackPayload({
      questionIds: spState.playlistIds,
      extraRecordIds: spState.compareQuestionId ? [spState.compareQuestionId] : [],
      compareQuestionId: spState.compareQuestionId || null,
      scopeKey: spState.scopeKey,
      subject: spState.subject,
      title,
      currentIndex: spState.currentIndex,
      boardPrefs: {
        theme: spState.theme,
        scratchPattern: spState.scratchPattern,
        splitLeftPct: spState.splitLeftPct
      }
    });
    const boardCount = payload._meta ? payload._meta.boardCount : Object.keys(payload.records || {}).length;
    const cleanPayload = Object.assign({}, payload);
    delete cleanPayload._meta;

    const jsonText = JSON.stringify(cleanPayload, null, 2);
    const now = new Date();
    const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const safeTitle = title.replace(/[\\/:*?"<>|]/g, '_').slice(0, 48) || '课堂备课';
    const fileName = `${safeTitle}_备课板书包_${dateStr}.json`;

    try {
      const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      if (typeof showToast === 'function') {
        showToast(
          boardCount > 0
            ? `已导出备课板书包（含 ${boardCount} 题板书，共 ${spState.playlistIds.length} 题队列）`
            : `已导出备课队列包（共 ${spState.playlistIds.length} 题，当前暂无手写板书）`,
          'success'
        );
      }
    } catch (_) {
      if (typeof showToast === 'function') showToast('导出备课板书包失败，请重试', 'error');
    }
  }

  function triggerPrepPackFilePicker() {
    const input = document.getElementById('spPackFileInput');
    if (input) input.click();
  }

  function readPrepPackFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      handlePrepPackFileText(String(reader.result || ''));
    };
    reader.onerror = () => {
      if (typeof showToast === 'function') showToast('读取备课板书包文件失败', 'error');
    };
    reader.readAsText(file, 'utf-8');
  }

  async function handlePrepPackFileText(rawText) {
    if (!window.SpotlightInk || typeof window.SpotlightInk.validateInkPackPayload !== 'function') return;
    const validation = window.SpotlightInk.validateInkPackPayload(rawText);
    if (!validation.ok) {
      if (typeof showToast === 'function') showToast(validation.error || '无效的备课板书包文件', 'error');
      return;
    }

    const { pack, boardCount } = validation;
    const isExactMatch = (
      pack.subject === spState.subject &&
      pack.playlistIds.length === spState.playlistIds.length &&
      pack.playlistIds.every((id, idx) => id === spState.playlistIds[idx])
    );

    if (isExactMatch) {
      try {
        const res = await window.SpotlightInk.importInkPackPayload(pack, {
          targetScopeKey: spState.scopeKey,
          overwriteExisting: true
        });
        renderSpotlight();
        if (typeof showToast === 'function') {
          showToast(`已导入 ${res.importedCount} 题备课板书`, 'success');
        }
      } catch (err) {
        if (typeof showToast === 'function') showToast(`导入失败：${err?.message || '未知错误'}`, 'error');
      }
      return;
    }

    const currentSet = new Set(spState.playlistIds);
    const matchingCount = Object.keys(pack.records || {}).filter(id => currentSet.has(id)).length;
    spState.packImportPending = { pack, boardCount, matchingCount };
    spState.packImportMode = 'restore';
    spState.packImportOverwrite = true;
    renderSpotlight();
  }

  function closePackImportModal() {
    if (!spState.packImportPending) return;
    spState.packImportPending = null;
    renderSpotlight();
  }

  async function confirmPendingPackImport() {
    const pending = spState.packImportPending;
    if (!pending || !pending.pack || !window.SpotlightInk) return;
    const { pack } = pending;

    try {
      if (spState.packImportMode === 'restore') {
        const targetSubj = pack.subject || 'math';
        await ensureSubjectAssetsReady(targetSubj);
        const validIds = pack.playlistIds.filter(id => Boolean(getQuestionById(id, targetSubj)));
        if (validIds.length === 0) {
          spState.packImportPending = null;
          renderSpotlight();
          if (typeof showToast === 'function') {
            showToast('备课包中的题目在当前本地题库中未找到，无法还原队列', 'error');
          }
          return;
        }
        spState.subject = targetSubj;
        const nextPlaylist = validIds;
        const packScope = `pack:${hashScopeString(`${nextPlaylist.join(',')}|${pack.exportedAt || Date.now()}`)}`;

        const res = await window.SpotlightInk.importInkPackPayload(pack, {
          targetScopeKey: packScope,
          overwriteExisting: true
        });

        spState.scopeKey = packScope;
        spState.packTitle = pack.title || '';
        spState.playlistIds = nextPlaylist;
        spState.currentIndex = Math.max(0, Math.min(pack.currentIndex || 0, Math.max(0, nextPlaylist.length - 1)));
        if (pack.boardPrefs) {
          if (pack.boardPrefs.theme === 'dark' || pack.boardPrefs.theme === 'light') {
            spState.theme = pack.boardPrefs.theme;
          }
          if (['blank', 'grid', 'dot', 'ruled'].includes(pack.boardPrefs.scratchPattern)) {
            spState.scratchPattern = pack.boardPrefs.scratchPattern;
          }
          if (Number.isFinite(pack.boardPrefs.splitLeftPct)) {
            spState.splitLeftPct = Math.max(28, Math.min(68, pack.boardPrefs.splitLeftPct));
          }
          saveSpotlightPrefs();
        }
        spState.layoutOverride = null;
        spState.revealLevel = 0;
        spState.detailRevealCount = 1;
        spState.pickedOptionIdx = -1;
        const restoredCmpId = (pack.compareQuestionId && pack.compareQuestionId !== nextPlaylist[spState.currentIndex] && getQuestionById(pack.compareQuestionId, targetSubj))
          ? pack.compareQuestionId
          : null;
        spState.compareQuestionId = restoredCmpId;
        spState.compareRevealLevel = 0;
        spState.compareDetailRevealCount = 1;
        spState.comparePickedOptionIdx = -1;
        spState.packImportPending = null;
        renderSpotlight();
        if (typeof showToast === 'function') {
          showToast(`已完整还原备课队列（${nextPlaylist.length} 题）与 ${res.importedCount} 题板书`, 'success');
        }
      } else {
        const res = await window.SpotlightInk.importInkPackPayload(pack, {
          targetScopeKey: spState.scopeKey,
          allowedQuestionIds: spState.playlistIds,
          overwriteExisting: spState.packImportOverwrite
        });
        spState.packImportPending = null;
        renderSpotlight();
        if (typeof showToast === 'function') {
          const skipText = res.skippedCount > 0 ? `（跳过 ${res.skippedCount} 题）` : '';
          showToast(`已合并导入 ${res.importedCount} 题板书${skipText}`, res.importedCount > 0 ? 'success' : 'info');
        }
      }
    } catch (err) {
      if (typeof showToast === 'function') showToast(`导入失败：${err?.message || '未知错误'}`, 'error');
    }
  }

  function renderPackImportModalHtml(isDark) {
    const pending = spState.packImportPending;
    if (!pending || !pending.pack) return '';
    const { pack, boardCount, matchingCount } = pending;
    const subjName = pack.subject === 'english' ? '英语' : (pack.subject === 'physics' ? '物理' : '数学');
    const isRestore = spState.packImportMode !== 'merge';

    return `
      <div id="spPackImportBackdrop" class="fixed inset-0 z-[82] flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm" data-html2canvas-ignore="true">
        <div class="w-full max-w-[460px] rounded-2xl border shadow-2xl p-5 space-y-4 ${isDark ? 'bg-[#1F232B] border-white/15 text-zinc-100' : 'bg-white border-black/10 text-[#1D1D1F]'}">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="text-sm font-bold flex items-center gap-1.5">
                ${SVG_ICONS.packImport}
                <span>导入课堂备课板书包</span>
              </h3>
              <p class="text-[11px] opacity-70 mt-1">
                「${escapeHtml(pack.title)}」· ${subjName} · 共 ${pack.playlistIds.length} 题队列 / ${boardCount} 题含板书
              </p>
            </div>
            <button type="button" id="spClosePackImportModal" class="text-xs opacity-60 hover:opacity-100 px-1.5 py-0.5">✕</button>
          </div>

          <div class="text-[11px] px-3 py-2 rounded-xl ${isDark ? 'bg-amber-500/10 text-amber-300 border border-amber-400/25' : 'bg-amber-50 text-amber-800 border border-amber-200/80'}">
            检测到备课包的题目队列与当前投屏队列不一致，请选择导入方式：
          </div>

          <div class="space-y-2.5 text-xs">
            <label class="flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition ${isRestore ? (isDark ? 'border-[#0A84FF] bg-[#0A84FF]/15' : 'border-[#0071E3] bg-[#F2F7FF]') : (isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/8 bg-[#F8F8FA]')}">
              <input type="radio" name="spPackImportMode" value="restore" ${isRestore ? 'checked' : ''} class="mt-0.5">
              <div class="space-y-0.5">
                <div class="font-semibold">完整还原备课队列与板书 <span class="text-[10px] px-1.5 py-0.5 rounded-full ml-1 ${isDark ? 'bg-[#0A84FF]/30 text-[#64D2FF]' : 'bg-[#E8F2FF] text-[#0071E3]'}">推荐</span></div>
                <div class="text-[11px] opacity-70">切换至备课包学科与 ${pack.playlistIds.length} 题顺序，恢复黑板/底纹/分屏偏好，并写入独立备课空间（不覆盖当前试卷笔记）。</div>
              </div>
            </label>

            <label class="flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition ${!isRestore ? (isDark ? 'border-[#0A84FF] bg-[#0A84FF]/15' : 'border-[#0071E3] bg-[#F2F7FF]') : (isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/8 bg-[#F8F8FA]')}">
              <input type="radio" name="spPackImportMode" value="merge" ${!isRestore ? 'checked' : ''} class="mt-0.5">
              <div class="space-y-1 flex-1">
                <div class="font-semibold">仅将板书合并至当前队列同 ID 题目 <span class="text-[11px] font-normal opacity-75">（匹配 ${matchingCount} 题）</span></div>
                <div class="text-[11px] opacity-70">保持当前题目顺序不变，仅将同题目 ID 的板书注入当前队列。</div>
                ${!isRestore ? `
                  <div class="pt-1.5 flex items-center gap-3 text-[11px]">
                    <label class="inline-flex items-center gap-1 cursor-pointer">
                      <input type="radio" name="spPackImportOverwrite" value="overwrite" ${spState.packImportOverwrite ? 'checked' : ''}>
                      <span>覆盖同题已有板书</span>
                    </label>
                    <label class="inline-flex items-center gap-1 cursor-pointer">
                      <input type="radio" name="spPackImportOverwrite" value="fill-empty" ${!spState.packImportOverwrite ? 'checked' : ''}>
                      <span>仅填充当前空白题</span>
                    </label>
                  </div>
                ` : ''}
              </div>
            </label>
          </div>

          <div class="flex items-center justify-end gap-2 pt-1">
            <button type="button" id="spCancelPackImportBtn" class="px-3.5 py-1.5 rounded-full text-xs font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/15 text-zinc-200' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}">取消</button>
            <button type="button" id="spConfirmPackImportBtn" class="btn-primary px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm transition">确认导入</button>
          </div>
        </div>
      </div>
    `;
  }

  // ========================================================================
  // 2. 板书“一笔一画”动态回放浮层控制（方案 A：单页只读回放）
  // ========================================================================
  function getReplaySurface() {
    if (spState.replayTarget === 'scratch' && spState.scratchSurface && spState.scratchSurface.isReplaying()) {
      return spState.scratchSurface;
    }
    if (spState.replayTarget === 'stem' && spState.stemSurface && spState.stemSurface.isReplaying()) {
      return spState.stemSurface;
    }
    if (spState.replayTarget === 'compareStem' && spState.compareStemSurface && spState.compareStemSurface.isReplaying()) {
      return spState.compareStemSurface;
    }
    return null;
  }

  function isAnyReplayActive() {
    return Boolean(getReplaySurface());
  }

  function removeReplayCapsuleDom() {
    const existing = document.getElementById('spReplayCapsule');
    if (existing) existing.remove();
  }

  function stopBoardReplay() {
    const surf = getReplaySurface();
    if (surf) {
      surf.stopReplay({ restoreCamera: true });
    }
    spState.replayTarget = null;
    removeReplayCapsuleDom();
    syncInkToolbarUi();
  }

  function renderOrUpdateReplayCapsule(surf, info) {
    if (!surf || !surf.hostEl || !info || !info.active) {
      removeReplayCapsuleDom();
      return;
    }
    const isDark = spState.theme === 'dark';
    let cap = document.getElementById('spReplayCapsule');
    if (!cap || cap.parentElement !== surf.hostEl) {
      removeReplayCapsuleDom();
      cap = document.createElement('div');
      cap.id = 'spReplayCapsule';
      cap.className = `sp-replay-capsule ${isDark ? 'is-dark' : 'is-light'}`;
      cap.setAttribute('data-html2canvas-ignore', 'true');
      cap.innerHTML = `
        <button type="button" data-rp-act="restart" class="sp-rp-btn" title="从头重播 (R)">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
        </button>
        <button type="button" data-rp-act="prev" class="sp-rp-btn" title="上一笔 (←)">${SVG_ICONS.rpPrev}</button>
        <button type="button" data-rp-act="toggle" class="sp-rp-btn sp-rp-primary" title="暂停 / 继续 (Space)">${SVG_ICONS.rpPause}</button>
        <button type="button" data-rp-act="next" class="sp-rp-btn" title="下一笔 (→)">${SVG_ICONS.rpNext}</button>
        <input type="range" data-rp-slider="1" class="sp-rp-slider" min="0" max="${info.total}" step="0.05" value="${info.progress ?? info.completedCount}" />
        <span data-rp-label="1" class="sp-rp-label">第 0 / ${info.total} 笔</span>
        <div class="sp-rp-speeds" title="切换回放倍速 ([ / ])">
          ${[0.75, 1, 2].map(sp => `<button type="button" data-rp-speed="${sp}" class="sp-rp-speed-btn">${sp}x</button>`).join('')}
        </div>
        <button type="button" data-rp-act="exit" class="sp-rp-btn sp-rp-exit" title="退出回放 (Esc)">${SVG_ICONS.rpClose}</button>
      `;
      cap.addEventListener('pointerdown', (e) => e.stopPropagation());
      cap.addEventListener('click', (e) => e.stopPropagation());

      cap.querySelector('[data-rp-act="restart"]')?.addEventListener('click', () => {
        if (typeof surf.restartReplay === 'function') surf.restartReplay();
        else { surf.seekReplay(0); surf.resumeReplay(); }
      });
      cap.querySelector('[data-rp-act="prev"]')?.addEventListener('click', () => surf.stepReplay(-1));
      cap.querySelector('[data-rp-act="toggle"]')?.addEventListener('click', () => surf.toggleReplayPause());
      cap.querySelector('[data-rp-act="next"]')?.addEventListener('click', () => surf.stepReplay(1));
      cap.querySelector('[data-rp-act="exit"]')?.addEventListener('click', () => stopBoardReplay());
      cap.querySelector('[data-rp-slider]')?.addEventListener('input', (e) => {
        surf.pauseReplay();
        surf.seekReplay(Math.round(parseFloat(e.target.value) || 0));
      });
      cap.querySelectorAll('[data-rp-speed]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sp = parseFloat(btn.getAttribute('data-rp-speed')) || 1;
          spState.replaySpeed = sp;
          try { localStorage.setItem('sp_replay_speed_v1', String(sp)); } catch (_) {}
          surf.setReplaySpeed(sp);
        });
      });

      surf.hostEl.appendChild(cap);
    }

    const prevBtn = cap.querySelector('[data-rp-act="prev"]');
    if (prevBtn) prevBtn.disabled = info.completedCount <= 0;
    const nextBtn = cap.querySelector('[data-rp-act="next"]');
    if (nextBtn) nextBtn.disabled = info.completedCount >= info.total;

    const toggleBtn = cap.querySelector('[data-rp-act="toggle"]');
    if (toggleBtn) {
      toggleBtn.innerHTML = info.playing ? SVG_ICONS.rpPause : SVG_ICONS.rpPlay;
      toggleBtn.title = info.playing ? '暂停回放 (Space)' : (info.completedCount >= info.total ? '重新播放 (Space)' : '继续回放 (Space)');
    }
    const slider = cap.querySelector('[data-rp-slider]');
    if (slider) {
      slider.max = String(info.total);
      slider.value = String(Number.isFinite(info.progress) ? info.progress : info.completedCount);
    }
    const lbl = cap.querySelector('[data-rp-label]');
    if (lbl) {
      if (!info.playing && info.completedCount >= info.total && info.total > 0) {
        lbl.textContent = `已完成 · 共 ${info.total} 笔`;
      } else {
        const displayIdx = Math.min(info.total, info.currentIndex || info.completedCount);
        lbl.textContent = `第 ${displayIdx} / ${info.total} 笔`;
      }
    }
    cap.querySelectorAll('[data-rp-speed]').forEach(btn => {
      const sp = parseFloat(btn.getAttribute('data-rp-speed')) || 1;
      btn.classList.toggle('is-active', Math.abs(sp - info.speed) < 0.01);
    });
  }

  function startBoardReplay(target) {
    const surf = target === 'stem'
      ? spState.stemSurface
      : (target === 'compareStem' ? spState.compareStemSurface : spState.scratchSurface);
    if (!surf || !surf.boardData || !Array.isArray(surf.boardData.strokes) || surf.boardData.strokes.length === 0) {
      if (typeof showToast === 'function') showToast('当前板面暂无笔迹可回放', 'info');
      return;
    }
    if (isAnyReplayActive()) stopBoardReplay();
    spState.replayTarget = target;
    surf.startReplay({
      speed: spState.replaySpeed || 1,
      onUpdate: (info) => renderOrUpdateReplayCapsule(surf, info),
      onExit: () => {
        spState.replayTarget = null;
        removeReplayCapsuleDom();
        syncInkToolbarUi();
      }
    });
    syncInkToolbarUi();
  }

  // ========================================================================
  // 3. 母题与变式“双题同屏对比讲评”
  // ========================================================================
  function enterCompareMode(targetId) {
    if (!targetId || !getQuestionById(targetId)) return;
    const curQId = spState.playlistIds[spState.currentIndex];
    if (targetId === curQId) {
      if (typeof showToast === 'function') showToast('该题已是当前主讲母题', 'info');
      return;
    }
    stopBoardReplay();
    spState.compareQuestionId = targetId;
    spState.layoutOverride = null;
    spState.compareRevealLevel = 0;
    spState.compareDetailRevealCount = 1;
    spState.comparePickedOptionIdx = -1;
    spState.variantOpen = false;
    renderSpotlight();
  }

  function exitCompareMode() {
    if (!spState.compareQuestionId) return;
    stopBoardReplay();
    spState.compareQuestionId = null;
    spState.layoutOverride = null;
    spState.compareRevealLevel = 0;
    spState.compareDetailRevealCount = 1;
    spState.comparePickedOptionIdx = -1;
    renderSpotlight();
  }

  function switchCompareToMain() {
    const cid = spState.compareQuestionId;
    if (!cid || !getQuestionById(cid)) return;
    let idx = spState.playlistIds.indexOf(cid);
    if (idx < 0) {
      idx = spState.currentIndex + 1;
      spState.playlistIds.splice(idx, 0, cid);
    }
    spState.compareQuestionId = null;
    spState.layoutOverride = null;
    jumpToIndex(idx);
    if (typeof showToast === 'function') showToast('已切换变式题为主讲题', 'success');
  }

  function cycleCompareReveal() {
    const cq = spState.compareQuestionId ? getQuestionById(spState.compareQuestionId) : null;
    if (!cq) return;
    const parsed = getParsedExplain(cq);
    const hasDetail = Boolean((parsed.detail && parsed.detail.trim() && parsed.detail.trim() !== '略') || (parsed.point && parsed.point.trim()));
    const detailSteps = hasDetail ? splitSolutionSteps(parsed.detail) : [];
    const hasSteps = detailSteps.length > 1;

    if (spState.compareRevealLevel === 3 && hasSteps && spState.compareDetailRevealCount < detailSteps.length) {
      spState.compareDetailRevealCount++;
      renderSpotlight();
      return;
    }
    if (spState.compareRevealLevel === 0) {
      spState.compareRevealLevel = 1;
    } else if (spState.compareRevealLevel === 1 && hasDetail) {
      spState.compareRevealLevel = 3;
      spState.compareDetailRevealCount = hasSteps ? 1 : 999;
    } else {
      spState.compareRevealLevel = 0;
      spState.compareDetailRevealCount = 1;
    }
    renderSpotlight();
  }

  function stepCompareDetailReveal() {
    const cq = spState.compareQuestionId ? getQuestionById(spState.compareQuestionId) : null;
    if (!cq) return;
    const parsed = getParsedExplain(cq);
    const steps = splitSolutionSteps(parsed.detail);
    if (spState.compareDetailRevealCount < steps.length) {
      spState.compareDetailRevealCount++;
      renderSpotlight();
    }
  }

  function expandAllCompareDetailSteps() {
    const cq = spState.compareQuestionId ? getQuestionById(spState.compareQuestionId) : null;
    if (!cq) return;
    const parsed = getParsedExplain(cq);
    spState.compareDetailRevealCount = Math.max(1, splitSolutionSteps(parsed.detail).length);
    renderSpotlight();
  }

  function collapseCompareReveal() {
    spState.compareRevealLevel = 0;
    spState.compareDetailRevealCount = 1;
    renderSpotlight();
  }

  function renderCompareCardHtml(compareQ, isDark, scale, isSplit, compareStrokesCount) {
    if (!compareQ) return '';
    const parsed = getParsedExplain(compareQ);
    const hasAnalysis = Boolean(parsed.analysis && parsed.analysis.trim() && parsed.analysis.trim() !== '略');
    const hasDetail = Boolean((parsed.detail && parsed.detail.trim() && parsed.detail.trim() !== '略') || (parsed.point && parsed.point.trim()));
    const detailSteps = (parsed.detail && parsed.detail.trim() && parsed.detail.trim() !== '略') ? splitSolutionSteps(parsed.detail) : [];
    const useStepReveal = detailSteps.length > 1;
    const shownSteps = Math.max(1, Math.min(spState.compareDetailRevealCount, Math.max(1, detailSteps.length)));

    const playlistPos = spState.playlistIds.indexOf(compareQ.id);
    const headerBadge = playlistPos >= 0 ? `✦ 同卷对比 · 第 ${playlistPos + 1} 题` : '✦ 变式对比';

    let imgHtml = '';
    if (compareQ.image && !String(compareQ.stem || '').includes(compareQ.image)) {
      imgHtml = `
        <div class="my-3 flex flex-col items-start gap-1.5">
          <div class="spotlight-img-toolbar relative z-[25] inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-zinc-300' : 'bg-black/[0.05] text-[#6E6E73]'}" data-html2canvas-ignore="true">
            <button type="button" class="sp-pin-compare-img-btn px-2 py-0.5 rounded-full font-semibold transition ${isDark ? 'text-[#64D2FF] hover:bg-white/10' : 'text-[#0071E3] hover:bg-[#E8F2FF]'}" title="将变式题配图复制到右侧无限演算板上对比作图">📋 贴入演算板</button>
          </div>
          <img src="${escapeHtml(compareQ.image)}" alt="变式题图" class="rounded-lg max-h-[210px] object-contain" />
        </div>
      `;
    }

    let optionsHtml = '';
    if (Array.isArray(compareQ.options) && compareQ.options.length > 0) {
      const optCols = compareQ.options.some(o => String(o).length > 26 || String(o).includes('<img'))
        ? 'grid-cols-1'
        : 'grid-cols-1 sm:grid-cols-2';
      optionsHtml = `
        <div class="grid ${optCols} gap-2 mt-3" style="font-size:${Math.max(13, scale.optPx - 1)}px;">
          ${compareQ.options.map((opt, idx) => {
            const picked = spState.comparePickedOptionIdx === idx;
            return `
              <button type="button" class="sp-compare-option-btn spotlight-option-item text-left px-3.5 py-2 rounded-xl transition ${picked ? 'is-picked' : ''}" data-opt-idx="${idx}">
                ${typeof formatMathHtml === 'function' ? formatMathHtml(opt) : escapeHtml(opt)}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    let revealHtml = '';
    if (spState.compareRevealLevel >= 1) {
      let detailBlock = '';
      if (spState.compareRevealLevel >= 3 && hasDetail) {
        if (useStepReveal) {
          const allShown = shownSteps >= detailSteps.length;
          const visibleMarkup = detailSteps.slice(0, shownSteps).map((step, idx) => {
            const isLatest = idx === shownSteps - 1;
            const stepCls = isLatest
              ? (isDark ? 'sp-detail-step is-latest bg-[#0A84FF]/15 border-l-2 border-[#64D2FF] text-white' : 'sp-detail-step is-latest bg-[#E8F2FF]/80 border-l-2 border-[#0071E3] text-[#1D1D1F]')
              : (isDark ? 'sp-detail-step text-zinc-200' : 'sp-detail-step text-[#1D1D1F]');
            return `
              <div class="${stepCls} px-2.5 py-1 rounded-lg transition-all">
                ${typeof formatMathHtml === 'function' ? formatMathHtml(step) : escapeHtml(step)}
              </div>
            `;
          }).join('');
          detailBlock = `
            <div class="pt-2.5 border-t ${isDark ? 'border-white/10' : 'border-black/5'} space-y-1.5">
              <div class="flex items-center justify-between text-[11px]">
                <b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【详解】</b>
                <span class="font-mono opacity-65">第 ${shownSteps} / ${detailSteps.length} 步</span>
              </div>
              <div class="space-y-1">${visibleMarkup}</div>
              <div class="relative z-[25] flex flex-wrap items-center gap-1.5 pt-1 text-[11px]" data-html2canvas-ignore="true">
                ${!allShown ? `
                  <button type="button" id="spCompareDetailNextBtn" class="px-2.5 py-0.5 rounded-full font-semibold ${isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white'}">▼ 下一步 (${shownSteps}/${detailSteps.length})</button>
                  <button type="button" id="spCompareDetailExpandBtn" class="px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-zinc-200' : 'bg-black/[0.06] text-[#1D1D1F]'}">全部展开</button>
                ` : ''}
                <button type="button" id="spCompareDetailCollapseBtn" class="px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-zinc-300' : 'bg-black/[0.06] text-[#6E6E73]'}">收起</button>
              </div>
            </div>
            ${allShown && parsed.point ? `<div class="pt-2 border-t ${isDark ? 'border-white/10 text-zinc-300' : 'border-black/5 text-[#6E6E73]'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【方法点睛】</b>${typeof formatMathHtml === 'function' ? formatMathHtml(parsed.point) : escapeHtml(parsed.point)}</div>` : ''}
          `;
        } else {
          detailBlock = `
            ${parsed.detail && parsed.detail.trim() !== '略' ? `<div class="pt-2.5 border-t ${isDark ? 'border-white/10' : 'border-black/5'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【详解】</b><span>${typeof formatMathHtml === 'function' ? formatMathHtml(parsed.detail) : escapeHtml(parsed.detail)}</span></div>` : ''}
            ${parsed.point ? `<div class="pt-2 border-t ${isDark ? 'border-white/10 text-zinc-300' : 'border-black/5 text-[#6E6E73]'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【方法点睛】</b>${typeof formatMathHtml === 'function' ? formatMathHtml(parsed.point) : escapeHtml(parsed.point)}</div>` : ''}
          `;
        }
      }

      revealHtml = `
        <div class="spotlight-reveal-box mt-4 p-4 rounded-xl space-y-2" style="font-size:${Math.max(13, scale.ansPx - 1)}px; line-height:1.65;">
          <div>
            <b class="${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">【参考答案】</b>
            <span class="font-semibold">${typeof formatMathHtml === 'function' ? formatMathHtml(compareQ.answer || '') : escapeHtml(compareQ.answer || '')}</span>
          </div>
          ${hasAnalysis ? `<div><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【思路】</b>${typeof formatMathHtml === 'function' ? formatMathHtml(parsed.analysis) : escapeHtml(parsed.analysis)}</div>` : ''}
          ${detailBlock}
        </div>
      `;
    }

    const cmpRevealBtnText = spState.compareRevealLevel === 0
      ? '显示答案'
      : (spState.compareRevealLevel === 1 && hasDetail
        ? (useStepReveal ? '逐行详解' : '展开详解')
        : (spState.compareRevealLevel === 3 && useStepReveal && shownSteps < detailSteps.length
          ? `下一步 (${shownSteps}/${detailSteps.length})`
          : '收起解析'));

    return `
      <div id="spCompareStemCard" class="spotlight-stage-card sp-compare-card relative w-full rounded-[20px] p-4 sm:p-6 transition-all flex-1">
        <div class="relative">
          <div class="relative z-[25] flex items-center justify-between flex-wrap gap-1.5 mb-2.5 pb-2 border-b ${isDark ? 'border-white/10' : 'border-black/8'} text-[11px]" data-html2canvas-ignore="true">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="px-2 py-0.5 rounded-full font-semibold ${isDark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-50 text-emerald-700'}">${headerBadge}</span>
              <span class="opacity-65">${escapeHtml(compareQ.typeName || '')} · ${escapeHtml(compareQ.difficulty || '')}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${!isSplit ? `<button type="button" id="spReplayCompareStemBtn" class="${compareStrokesCount > 0 ? 'inline-flex' : 'hidden'} items-center gap-1 px-2 py-0.5 rounded-full font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="回放变式题手写批注">${SVG_ICONS.play}<span>回放</span></button>` : ''}
              <button type="button" id="spCompareRevealBtn" class="px-2 py-0.5 rounded-full font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}">${cmpRevealBtnText}</button>
              <button type="button" id="spCompareSwitchMainBtn" class="px-2 py-0.5 rounded-full font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-zinc-200' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}" title="将此变式题切换为主讲题">切换为主讲题</button>
              <button type="button" id="spCompareExitBtn" class="px-2 py-0.5 rounded-full font-medium transition ${isDark ? 'bg-white/10 hover:bg-rose-500/25 text-zinc-300 hover:text-rose-300' : 'bg-black/[0.06] hover:bg-rose-50 text-[#6E6E73] hover:text-rose-600'}" title="退出双题对比">✕ 退出对比</button>
            </div>
          </div>

          <div class="font-normal tracking-normal" style="font-size:${Math.max(14, scale.stemPx - 1)}px; line-height:1.74;">
            ${typeof formatMathHtml === 'function' ? formatMathHtml(compareQ.stem) : escapeHtml(compareQ.stem)}
          </div>
          ${imgHtml}
          ${optionsHtml}
          ${revealHtml}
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

        <!-- 几何图形尺规（3×3 九宫格含直角/等角弧线/等边短截线 + 函数图像快捷入口） -->
        <div class="relative">
          <button type="button" class="sp-ink-icon-btn has-caret ${isShapeActive ? 'is-active' : ''}" data-ink-tool="shape-trigger" id="spShapeTriggerBtn" title="几何作图工具 (L)：实线/虚线/箭头/矩形/圆/坐标系/直角/等角/等边">
            <span id="spShapeTriggerIcon" class="inline-flex">${SVG_ICONS[curShapeId] || SVG_ICONS.dashed}</span>
            ${SVG_ICONS.chevron}
          </button>
          <div id="spShapePopover" class="${spState.shapeMenuOpen ? '' : 'hidden'} absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 p-2 rounded-2xl border shadow-2xl w-[228px] z-50 space-y-2 ${popoverCls}">
            <div class="grid grid-cols-3 gap-1.5">
              ${SHAPE_LIST.map(sh => `
                <button type="button" class="sp-shape-opt px-1.5 py-2 rounded-xl text-xs font-medium flex flex-col items-center gap-1 transition ${spState.inkTool === sh.id ? 'is-active' : ''}" data-shape-id="${sh.id}" title="${escapeHtml(sh.title)}">
                  ${SVG_ICONS[sh.id]}
                  <span class="text-[11px] whitespace-nowrap">${sh.label}</span>
                </button>
              `).join('')}
            </div>
            ${isEnglishMode() ? '' : `<div class="pt-1.5 border-t ${isDark ? 'border-white/10' : 'border-black/5'}">
              <button type="button" id="spShapeOpenFuncBtn" class="w-full py-1.5 px-2.5 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 transition ${isDark ? 'bg-[#0A84FF]/20 hover:bg-[#0A84FF]/30 text-[#64D2FF]' : 'bg-[#F2F7FF] hover:bg-[#E8F2FF] text-[#0071E3]'}" title="在右侧演算板插入可动态调参的函数图像贴片">
                ${SVG_ICONS.funcPlot}
                <span>f(x) 插入动态函数图像</span>
              </button>
            </div>`}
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

    const isEn = isEnglishMode();
    const scale = FONT_SCALES[spState.scaleIdx] || FONT_SCALES[DEFAULT_SCALE_IDX];
    const total = spState.playlistIds.length;
    const pos = spState.currentIndex + 1;
    const isInBasket = isEn
      ? (typeof state !== 'undefined' && state.englishSelectedIds && state.englishSelectedIds.has(q.id))
      : (typeof state !== 'undefined' && state.selectedIds && state.selectedIds.has(q.id));
    const kpText = isEn
      ? (Array.isArray(q.kp) ? q.kp.filter(k => k && !/^[七八九]年级/.test(k)).slice(0, 3).join(' · ') : '')
      : (typeof getDisplayKnowledgeName === 'function' ? getDisplayKnowledgeName(q) : (q.knowledge || ''));
    const chapText = isEn
      ? (q.fullSemester || q.grade || '')
      : (typeof getChapterDisplayLabel === 'function' ? getChapterDisplayLabel(q.chapter) : (q.chapter || ''));

    const inkRec = window.SpotlightInk ? window.SpotlightInk.ensureQuestionInkRecord(q.id, spState.scopeKey) : null;
    const scratchPages = inkRec ? inkRec.scratchPages : [];
    const activeScratchIdx = inkRec ? Math.min(inkRec.activeScratchPage, Math.max(0, scratchPages.length - 1)) : 0;
    const activeScratchZoom = scratchPages[activeScratchIdx]?.camera?.zoom || 1;

    const procRecords = (!isEn && window.ProceduralKnowledgeService && typeof window.ProceduralKnowledgeService.getProceduresForQuestion === 'function')
      ? window.ProceduralKnowledgeService.getProceduresForQuestion(q.id)
      : [];
    const primaryProc = procRecords && procRecords.length > 0 && procRecords[0].procedure
      ? procRecords[0].procedure
      : null;

    const imgMaxW = Math.round(420 * spState.imageZoom);
    const imgMaxH = Math.round(280 * spState.imageZoom);
    const imgHtml = q.image ? `
      <div class="my-4 flex flex-col items-start gap-1.5">
        <div class="spotlight-img-toolbar relative z-[25] inline-flex items-center flex-wrap gap-1 text-[11px] px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-zinc-300' : 'bg-black/[0.05] text-[#6E6E73]'}" data-html2canvas-ignore="true">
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
    const detailSteps = getDetailStepsForQuestion(q);
    const useStepReveal = detailSteps.length >= 2;
    const shownDetailCount = useStepReveal
      ? Math.max(1, Math.min(spState.detailRevealCount, detailSteps.length))
      : detailSteps.length;

    if (spState.revealLevel >= 1) {
      const analysisBlock = (spState.revealLevel >= 2 && hasAnalysis)
        ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-300' : 'border-black/5 text-[#424245]'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【思路分析】</b>${formatMathHtml(parsed.analysis)}</div>`
        : '';

      let detailBlock = '';
      if (spState.revealLevel >= 3 && hasDetail) {
        if (useStepReveal) {
          const visibleSteps = detailSteps.slice(0, shownDetailCount);
          const allShown = shownDetailCount >= detailSteps.length;
          const stepsMarkup = visibleSteps.map((stepStr, idx) => {
            const isLatest = idx === visibleSteps.length - 1;
            const stepCls = isLatest
              ? (isDark ? 'sp-detail-step is-latest bg-[#0A84FF]/15 border-l-2 border-[#64D2FF] text-white' : 'sp-detail-step is-latest bg-[#E8F2FF]/80 border-l-2 border-[#0071E3] text-[#1D1D1F]')
              : (isDark ? 'sp-detail-step text-zinc-200' : 'sp-detail-step text-[#1D1D1F]');
            return `<div class="${stepCls} px-2.5 py-1.5 rounded-lg transition-all">${typeof formatMathHtml === 'function' ? formatMathHtml(stepStr) : escapeHtml(stepStr)}</div>`;
          }).join('');

          detailBlock = `
            <div class="pt-3 border-t ${isDark ? 'border-white/10' : 'border-black/5'} space-y-2 leading-relaxed">
              <div class="flex items-center justify-between gap-2">
                <b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【规范详解】</b>
                <span class="text-[11px] font-mono opacity-65">第 ${shownDetailCount} / ${detailSteps.length} 步</span>
              </div>
              <div class="space-y-1.5">${stepsMarkup}</div>
              <div class="relative z-[25] flex flex-wrap items-center gap-1.5 pt-1.5 text-xs" data-html2canvas-ignore="true">
                ${!allShown ? `
                  <button type="button" id="spDetailNextStepBtn" class="px-3 py-1 rounded-full font-semibold transition ${isDark ? 'bg-[#0A84FF] hover:bg-[#3898FF] text-white' : 'bg-[#0071E3] hover:bg-[#0077ED] text-white'}">
                    ▼ 下一行推导 (${shownDetailCount}/${detailSteps.length}) · Space / ↓
                  </button>
                  <button type="button" id="spDetailExpandAllBtn" class="px-2.5 py-1 rounded-full font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-zinc-200' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}">
                    全部展开
                  </button>
                ` : ''}
                <button type="button" id="spDetailCollapseBtn" class="px-2.5 py-1 rounded-full font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-zinc-300' : 'bg-black/[0.06] hover:bg-black/10 text-[#6E6E73]'}">
                  收起
                </button>
              </div>
            </div>
            ${allShown && parsed.point ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-300' : 'border-black/5 text-[#6E6E73]'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【方法点睛】</b>${formatMathHtml(parsed.point)}</div>` : ''}
          `;
        } else {
          detailBlock = `
            ${parsed.detail && parsed.detail !== '略' ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-200' : 'border-black/5 text-[#1D1D1F]'} leading-relaxed"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【规范详解】</b>${formatMathHtml(parsed.detail)}</div>` : ''}
            ${parsed.point ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-300' : 'border-black/5 text-[#6E6E73]'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【方法点睛】</b>${formatMathHtml(parsed.point)}</div>` : ''}
          `;
        }
      }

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
    const revealBtnLabel = (spState.revealLevel === 3 && useStepReveal && shownDetailCount < detailSteps.length)
      ? `下一行推导 (${shownDetailCount}/${detailSteps.length})`
      : (nextRevealLevel === 1 ? '显示答案 (Space)' :
        nextRevealLevel === 2 ? '展开思路 (Space)' :
        nextRevealLevel === 3 ? '展开详解 (Space)' : '收起解析');

    let finalRevealBtnLabel = revealBtnLabel;
    let stemCardContentHtml = '';

    if (isEn && window.EnglishBank) {
      const enStartNo = getEnglishStartNumForIndex(spState.currentIndex);
      const enSubCnt = window.EnglishBank.getSubCount(q);
      const enEndNo = enStartNo + enSubCnt - 1;
      const enRangeLabel = enSubCnt > 1 ? `第 ${enStartNo}–${enEndNo} 题` : `第 ${enStartNo} 题`;
      const enDetailItems = getEnglishDetailItems(q, enStartNo);
      const enUseStep = enDetailItems.length >= 2;
      const enShownCnt = enUseStep ? Math.max(1, Math.min(spState.detailRevealCount, enDetailItems.length)) : enDetailItems.length;

      let enRevealHtml = '';
      if (spState.revealLevel >= 1) {
        const fmtMultiline = (s) => escapeHtml(s || '').replace(/\n/g, '<br>');
        const introHtml = q.intro
          ? `<div class="leading-relaxed ${isDark ? 'text-zinc-200' : 'text-[#424245]'}"><b class="${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">【导语 / 大意】</b>${fmtMultiline(q.intro)}</div>`
          : '';
        const ansListHtml = enDetailItems.map(it => {
          const isLongAns = String(it.ans || '').includes('\n') || String(it.ans || '').length > 48;
          return `<span class="${isLongAns ? 'block w-full' : 'inline-flex items-baseline'} gap-1 px-2 py-1 rounded-lg ${isDark ? 'bg-white/10 text-zinc-100' : 'bg-white border border-black/8 text-[#1D1D1F]'}"><b>${it.num}.</b> <span class="${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'} font-semibold">${fmtMultiline(it.ans || '略')}</span></span>`;
        }).join('');

        let enDetailBlock = '';
        if (spState.revealLevel >= 3 && enDetailItems.some(it => it.exp)) {
          const vis = enDetailItems.slice(0, enShownCnt);
          const allShown = enShownCnt >= enDetailItems.length;
          const itemsMarkup = vis.map((it, idx) => {
            const isLatest = idx === vis.length - 1;
            const cls = isLatest
              ? (isDark ? 'sp-detail-step is-latest bg-[#0A84FF]/15 border-l-2 border-[#64D2FF] text-white' : 'sp-detail-step is-latest bg-[#E8F2FF]/80 border-l-2 border-[#0071E3] text-[#1D1D1F]')
              : (isDark ? 'sp-detail-step text-zinc-200' : 'sp-detail-step text-[#1D1D1F]');
            return `<div class="${cls} px-2.5 py-1.5 rounded-lg transition-all"><b>${it.num}.</b> ${it.ans ? `<span class="font-semibold ${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'} mr-1.5">[${fmtMultiline(it.ans)}]</span>` : ''}${fmtMultiline(it.exp || '')}</div>`;
          }).join('');

          enDetailBlock = `
            <div class="pt-3 border-t ${isDark ? 'border-white/10' : 'border-black/5'} space-y-2 leading-relaxed">
              <div class="flex items-center justify-between gap-2">
                <b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【逐题详解】</b>
                <span class="text-[11px] font-mono opacity-65">第 ${enShownCnt} / ${enDetailItems.length} 题</span>
              </div>
              <div class="space-y-1.5">${itemsMarkup}</div>
              <div class="relative z-[25] flex flex-wrap items-center gap-1.5 pt-1.5 text-xs" data-html2canvas-ignore="true">
                ${!allShown ? `
                  <button type="button" id="spDetailNextStepBtn" class="px-3 py-1 rounded-full font-semibold transition ${isDark ? 'bg-[#0A84FF] hover:bg-[#3898FF] text-white' : 'bg-[#0071E3] hover:bg-[#0077ED] text-white'}">
                    ▼ 下一题详解 (${enShownCnt}/${enDetailItems.length}) · Space / ↓
                  </button>
                  <button type="button" id="spDetailExpandAllBtn" class="px-2.5 py-1 rounded-full font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-zinc-200' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}">
                    全部展开
                  </button>
                ` : ''}
                <button type="button" id="spDetailCollapseBtn" class="px-2.5 py-1 rounded-full font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-zinc-300' : 'bg-black/[0.06] hover:bg-black/10 text-[#6E6E73]'}">
                  收起
                </button>
              </div>
            </div>
          `;
        }

        enRevealHtml = `
          <div class="spotlight-reveal-box mt-6 p-5 sm:p-6 rounded-2xl space-y-3 transition-all" style="font-size:${scale.ansPx}px; line-height:1.7;">
            ${introHtml}
            <div class="space-y-1.5">
              <div class="font-bold flex items-center gap-1.5"><span class="w-2 h-2 rounded-full ${isDark ? 'bg-[#64D2FF]' : 'bg-[#0071E3]'}"></span><span>【参考答案】</span></div>
              <div class="flex flex-wrap gap-2">${ansListHtml}</div>
            </div>
            ${enDetailBlock}
          </div>
        `;
      }

      finalRevealBtnLabel = (spState.revealLevel === 3 && enUseStep && enShownCnt < enDetailItems.length)
        ? `下一题详解 (${enShownCnt}/${enDetailItems.length})`
        : (nextRevealLevel === 1 ? '显示导语与答案 (Space)' :
          nextRevealLevel === 3 ? '逐题展开详解 (Space)' : '收起解析');

      const enBodyHtml = window.EnglishBank.renderPassageHtml(q, enStartNo) + window.EnglishBank.renderSubQuestionsHtml(q, enStartNo);
      stemCardContentHtml = `
        <div class="relative en-passage-wrap" style="font-size:${Math.max(13, scale.stemPx - 2)}px; line-height:1.75;">
          <div class="flex items-center flex-wrap gap-2 mb-3 pb-2 border-b ${isDark ? 'border-white/10' : 'border-black/8'}">
            <span class="font-bold ${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">${escapeHtml(q.sectionTitle || q.type)}</span>
            <span class="text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-zinc-300' : 'bg-black/[0.05] text-[#6E6E73]'}">${enRangeLabel}</span>
            ${q.source ? `<span class="text-xs opacity-60">${escapeHtml(q.source)}</span>` : ''}
          </div>
          ${enBodyHtml}
          ${enRevealHtml}
        </div>
        ${!isSplit && spState.extraDraftPx > 0 ? `<div class="spotlight-draft-extension mt-6 rounded-xl border border-dashed ${isDark ? 'border-white/15 bg-white/[0.02]' : 'border-black/10 bg-[#FAFAFC]'}" style="height:${spState.extraDraftPx}px;"></div>` : ''}
      `;
    } else {
      stemCardContentHtml = `
        <div class="relative">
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
    }

    const compareQ = (!isEn && spState.compareQuestionId && spState.compareQuestionId !== q.id)
      ? getQuestionById(spState.compareQuestionId)
      : null;
    const compareInkRec = (compareQ && window.SpotlightInk)
      ? window.SpotlightInk.ensureQuestionInkRecord(compareQ.id, spState.scopeKey)
      : null;
    const activeScratchStrokesCount = (inkRec && inkRec.scratchPages && inkRec.scratchPages[activeScratchIdx]?.strokes?.length) || 0;
    const stemStrokesCount = (inkRec && inkRec.stem?.strokes?.length) || 0;
    const compareStrokesCount = (compareInkRec && compareInkRec.stem?.strokes?.length) || 0;
    const compareCardHtml = compareQ ? renderCompareCardHtml(compareQ, isDark, scale, isSplit, compareStrokesCount) : '';

    const leftPaneInnerHtml = compareQ ? `
      <div id="spCompareTopPane" class="overflow-y-auto min-h-[140px] flex flex-col" style="flex: 0 0 ${spState.compareSplitTopPct}%;">
        <div id="spStemStageCard" class="spotlight-stage-card relative w-full rounded-[20px] p-4 sm:p-6 transition-all flex-1">
          <div class="relative z-[25] flex items-center justify-between gap-2 mb-2.5 pb-1.5 border-b ${isDark ? 'border-white/10' : 'border-black/8'} text-[11px]" data-html2canvas-ignore="true">
            <span class="px-2 py-0.5 rounded-full font-semibold ${isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF]' : 'bg-[#E8F2FF] text-[#0071E3]'}">母题 · 第 ${pos} 题</span>
            <span class="opacity-65">${escapeHtml(q.typeName || '')} · ${escapeHtml(q.difficulty || '')}</span>
          </div>
          ${stemCardContentHtml}
        </div>
      </div>
      <div id="spCompareSplitResizer" class="sp-compare-h-resizer flex items-center justify-center h-3 cursor-row-resize shrink-0 group select-none" title="上下拖拽调节母题与变式高度比例" data-html2canvas-ignore="true">
        <div class="h-1 w-12 rounded-full transition ${isDark ? 'bg-white/15 group-hover:bg-[#64D2FF]' : 'bg-black/10 group-hover:bg-[#0071E3]'}"></div>
      </div>
      <div id="spCompareBottomPane" class="flex-1 min-h-[140px] overflow-y-auto flex flex-col">
        ${compareCardHtml}
      </div>
    ` : `
      <div id="spStemStageCard" class="spotlight-stage-card relative w-full rounded-[20px] p-5 sm:p-7 transition-all flex-1">
        ${stemCardContentHtml}
      </div>
    `;

    const stageMainHtml = isSplit ? `
      <div id="spSplitStageWrap" class="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden px-3 sm:px-5 py-3 gap-0">
        <!-- Left: Question Pane (Single Mother or Stacked Mother + Variant Compare) -->
        <div id="spSplitLeftPane" class="${compareQ ? 'overflow-hidden' : 'overflow-y-auto'} pr-0 lg:pr-2 min-h-[36%] lg:min-h-0 flex flex-col" style="flex: 0 0 ${spState.splitLeftPct}%;">
          ${leftPaneInnerHtml}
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
              ${isEn ? '' : `<button type="button" id="spOpenFuncPlotBtn" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="插入动态函数图像贴片（支持一次/反比例/二次函数及参数滑块实时探究）">${SVG_ICONS.funcPlot}<span>f(x) 函数</span></button>`}
              ${getFirstImageSrcForQuestion(q) ? `
                <button type="button" class="sp-pin-img-btn inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="把左侧题目配图复制贴入当前演算板">${SVG_ICONS.pinImg}<span>贴入原图</span></button>
              ` : ''}
              <span id="spInkSaveBadge" class="hidden"></span>
            </div>

            <div class="flex items-center gap-1.5">
              <!-- Stroke-by-Stroke Replay Trigger (Plan A: active scratchpad page only) -->
              <button type="button" id="spReplayScratchBtn" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition disabled:opacity-35 disabled:pointer-events-none ${isDark ? 'bg-white/10 hover:bg-white/15 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" ${activeScratchStrokesCount === 0 ? 'disabled' : ''} title="一笔一画动态回放当前演算页板书（回放中落笔自动退出）">
                ${SVG_ICONS.play}
                <span>回放</span>
              </button>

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
    ` : (compareQ ? `
      <div id="spCompareSingleStageWrap" class="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-4 overflow-hidden px-4 sm:px-6 py-4">
        <div class="overflow-y-auto flex flex-col min-h-0">
          <div id="spStemStageCard" class="spotlight-stage-card relative w-full rounded-[22px] p-5 sm:p-8 transition-all flex-1">
            <div class="relative z-[25] flex items-center justify-between gap-2 mb-3 pb-2 border-b ${isDark ? 'border-white/10' : 'border-black/8'} text-xs" data-html2canvas-ignore="true">
              <span class="px-2.5 py-0.5 rounded-full font-semibold ${isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF]' : 'bg-[#E8F2FF] text-[#0071E3]'}">母题 · 第 ${pos} 题</span>
              <div class="flex items-center gap-1.5">
                <button type="button" id="spReplayStemBtn" class="${stemStrokesCount > 0 ? 'inline-flex' : 'hidden'} items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="回放母题手写批注">${SVG_ICONS.play}<span>回放</span></button>
                <span class="opacity-65">${escapeHtml(q.typeName || '')} · ${escapeHtml(q.difficulty || '')}</span>
              </div>
            </div>
            ${stemCardContentHtml}
          </div>
        </div>
        <div class="overflow-y-auto flex flex-col min-h-0">
          ${compareCardHtml}
        </div>
      </div>
    ` : `
      <div class="flex-1 overflow-y-auto px-4 sm:px-8 py-5 sm:py-8 flex flex-col items-center">
        <div id="spStemStageCard" class="spotlight-stage-card relative w-full max-w-4xl rounded-[22px] p-6 sm:p-10 my-auto transition-all">
          ${stemCardContentHtml}
        </div>
        <div class="mt-3 flex items-center flex-wrap justify-center gap-2" data-html2canvas-ignore="true">
          <button type="button" id="spExpandDraftBtn" class="px-3.5 py-1 rounded-full text-xs font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/15 text-zinc-300' : 'bg-black/[0.05] hover:bg-black/10 text-[#6E6E73]'}">
            + 扩充下方演算草稿空间
          </button>
          <button type="button" id="spReplayStemBtn" class="${stemStrokesCount > 0 ? 'inline-flex' : 'hidden'} items-center gap-1 px-3.5 py-1 rounded-full text-xs font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/15 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="一笔一画回放本题题干手写批注">
            ${SVG_ICONS.play}
            <span>回放批注</span>
          </button>
          <button type="button" id="spSwitchToSplitHint" class="px-3.5 py-1 rounded-full text-xs font-medium transition ${isDark ? 'bg-[#0A84FF]/20 hover:bg-[#0A84FF]/30 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}">
            ◫ 打开右侧无限演算板 (S)
          </button>
        </div>
      </div>
    `);

    const annotatedInPlaylist = getAnnotatedQuestionIdsInPlaylist().length;

    modal.innerHTML = `
      <!-- Top Floating Control Bar -->
      <header class="spotlight-topbar relative border-b px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0 z-30">
        <div class="flex items-center flex-wrap gap-2 min-w-0">
          <button type="button" id="spOpenNavBtn" class="px-3 py-1 rounded-full text-xs font-semibold transition flex items-center gap-1 ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="点击展开题号速跳矩阵">
            <span>${isEn ? `第 ${pos} / ${total} 题组` : `第 ${pos} / ${total} 题`}</span>
            <span class="text-[10px] opacity-75">▾</span>
          </button>
          <span class="px-2.5 py-0.5 rounded-md text-xs font-medium ${isDark ? 'bg-white/5 text-zinc-300' : 'bg-black/5 text-[#6E6E73]'}">${escapeHtml(isEn ? (q.type || '英语') : (q.typeName || ''))} · ${escapeHtml(q.difficulty || '')}</span>
          <span class="hidden xl:inline text-xs ${isDark ? 'text-zinc-400' : 'text-[#86868B]'} truncate max-w-xs">${escapeHtml(chapText)}${kpText ? ' · ' + escapeHtml(kpText) : ''}</span>
        </div>

        <div class="flex items-center flex-wrap gap-1.5 sm:gap-2">
          <button type="button" id="spToggleLayoutBtn" class="px-3 py-1 rounded-full text-xs font-semibold transition ${isSplit ? (isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF] border border-[#0A84FF]/40' : 'bg-[#E8F2FF] text-[#0071E3]') : (isDark ? 'bg-white/10 text-zinc-200 hover:bg-white/20' : 'bg-black/[0.06] text-[#1D1D1F] hover:bg-black/10')}" title="${compareQ ? '切换「双题+演算板」/「双题 50/50 大字对比」(S)' : '切换单栏居中 / 左题右板分屏 (S)'}">
            ${compareQ ? (isSplit ? '◫ 对比+演板' : '◫ 双题大字') : (isSplit ? '◫ 左题右板' : '▭ 单栏居中')}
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

          <!-- 板书/备课 组合菜单（顶栏 0 新增按钮） -->
          <div class="relative inline-flex items-center">
            <button type="button" id="spExportMenuTrigger" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}" title="单题板书截图、导出整课板书讲义 PDF 或导入/导出 .json 备课板书包">
              ${SVG_ICONS.camera}
              <span class="screenshot-btn-text">板书/备课</span>
              ${SVG_ICONS.chevron}
            </button>
            <div id="spExportMenuPopover" class="${spState.exportMenuOpen ? '' : 'hidden'} absolute right-0 top-full mt-1.5 p-1.5 rounded-2xl border shadow-2xl w-[238px] z-50 space-y-1 ${isDark ? 'bg-[#222630] border-white/15 text-zinc-100' : 'bg-white border-black/10 text-[#1D1D1F]'}">
              <button type="button" id="spBoardScreenshotBtn" class="w-full px-2.5 py-2 rounded-xl text-left text-xs font-medium flex items-center gap-2 transition ${isDark ? 'hover:bg-white/10' : 'hover:bg-[#F2F7FF] hover:text-[#0071E3]'}">
                ${SVG_ICONS.camera}
                <span class="screenshot-btn-text">单题板书截图（复制图片）</span>
              </button>
              <button type="button" id="spOpenHandoutBtn" class="w-full px-2.5 py-2 rounded-xl text-left text-xs font-medium flex items-center justify-between gap-2 transition ${isDark ? 'hover:bg-white/10' : 'hover:bg-[#F2F7FF] hover:text-[#0071E3]'}">
                <span class="inline-flex items-center gap-2">${SVG_ICONS.doc}<span>导出整课板书讲义（PDF）</span></span>
                ${annotatedInPlaylist > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold ${isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF]' : 'bg-[#E8F2FF] text-[#0071E3]'}">${annotatedInPlaylist}题</span>` : ''}
              </button>
              <div class="my-1 border-t ${isDark ? 'border-white/10' : 'border-black/8'}"></div>
              <button type="button" id="spExportPackBtn" class="w-full px-2.5 py-2 rounded-xl text-left text-xs font-medium flex items-center justify-between gap-2 transition ${isDark ? 'hover:bg-white/10' : 'hover:bg-[#F2F7FF] hover:text-[#0071E3]'}">
                <span class="inline-flex items-center gap-2">${SVG_ICONS.packExport}<span>导出备课板书包 (.json)</span></span>
                ${annotatedInPlaylist > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold ${isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF]' : 'bg-[#E8F2FF] text-[#0071E3]'}">${annotatedInPlaylist}题有板书</span>` : ''}
              </button>
              <button type="button" id="spImportPackBtn" class="w-full px-2.5 py-2 rounded-xl text-left text-xs font-medium flex items-center gap-2 transition ${isDark ? 'hover:bg-white/10' : 'hover:bg-[#F2F7FF] hover:text-[#0071E3]'}">
                ${SVG_ICONS.packImport}
                <span>导入备课板书包 (.json)</span>
              </button>
            </div>
          </div>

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

      <input type="file" id="spPackFileInput" accept=".json,application/json" class="hidden" />
      <div id="spPackDropOverlay" class="sp-pack-drop-overlay hidden" data-html2canvas-ignore="true">
        <div class="sp-pack-drop-card">
          <div class="inline-flex items-center justify-center w-11 h-11 rounded-2xl mb-2 ${isDark ? 'bg-[#0A84FF]/20 text-[#64D2FF]' : 'bg-[#E8F2FF] text-[#0071E3]'}">
            ${SVG_ICONS.packImport.replace('sp-svg-sm', 'sp-svg')}
          </div>
          <div class="text-base font-bold">松手导入课堂备课板书包</div>
          <div class="text-xs opacity-75 mt-1">支持 .json 跨设备离线板书包，自动恢复队列与手写笔迹</div>
        </div>
      </div>

      ${renderNavigatorPopoverHtml(isDark)}
      ${renderVariantDrawerHtml(q, isDark)}
      ${renderHandoutModalHtml(isDark)}
      ${renderPackImportModalHtml(isDark)}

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
            ${finalRevealBtnLabel}
          </button>

          ${isEn ? '' : `<button type="button" id="spVariantBtn" class="px-2.5 py-1.5 rounded-full text-xs font-semibold transition ${spState.variantOpen ? (isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white') : (isDark ? 'bg-white/10 text-zinc-200 hover:bg-white/20' : 'bg-black/[0.06] text-[#1D1D1F] hover:bg-black/10')}" title="当堂抽取同考点相似变式题插入讲解">
            ✦ 变式
          </button>`}

          ${primaryProc ? `
            <button type="button" id="spOpenProcDemo" class="px-2.5 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-1 ${isDark ? 'bg-[#0A84FF]/20 text-[#64D2FF] border border-[#0A84FF]/40 hover:bg-[#0A84FF]/30' : 'bg-[#F2F7FF] text-[#0071E3] border border-[#C7E0FF] hover:bg-[#E8F2FF]'}" data-proc-id="${escapeHtml(primaryProc.id)}" title="在当前投屏上方弹出全屏动态演示（Esc 0秒返回讲题现场）">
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

      const captureAnchorMetaForCard = (cardEl, surf, targetQ, hasCmpHdr, isCmpCard) => {
        if (!cardEl || !surf || !window.SpotlightInk || typeof window.SpotlightInk.sanitizeAnchorMeta !== 'function') return null;
        let padX = isSplit ? 28 : 40;
        let padY = isSplit ? 28 : 40;
        try {
          const cs = window.getComputedStyle ? window.getComputedStyle(cardEl) : null;
          if (cs) {
            const pl = parseFloat(cs.paddingLeft);
            const pt = parseFloat(cs.paddingTop);
            if (Number.isFinite(pl)) padX = Math.round(pl);
            if (Number.isFinite(pt)) padY = Math.round(pt);
          }
        } catch (_) {}
        return window.SpotlightInk.sanitizeAnchorMeta({
          refWidth: Math.round(surf.cssWidth || cardEl.clientWidth || (isSplit ? 560 : 1000)),
          refHeight: Math.round(surf.cssHeight || cardEl.clientHeight || 0),
          isSplit: Boolean(isSplit || isCmpCard),
          stemPx: isCmpCard ? Math.max(15, scale.stemPx - 2) : scale.stemPx,
          optPx: isCmpCard ? Math.max(13, scale.optPx - 2) : scale.optPx,
          imageZoom: spState.imageZoom,
          hasCompareHeader: Boolean(hasCmpHdr),
          hasImgToolbar: Boolean(targetQ && targetQ.image),
          padX,
          padY
        });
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
            const meta = captureAnchorMetaForCard(stemCardEl, spState.stemSurface, q, Boolean(compareQ), false);
            if (meta) inkRec.stem.anchorMeta = meta;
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

      const compareCardEl = modal.querySelector('#spCompareStemCard');
      if (compareCardEl && compareQ && compareInkRec) {
        spState.compareStemSurface = new window.SpotlightInk.InkSurface(compareCardEl, {
          mode: 'anchored',
          boardData: compareInkRec.stem,
          getConfig: getInkConfig,
          autoPenOnStylus: false,
          onMutated: () => {
            spState.lastActiveSurface = 'compareStem';
            const meta = captureAnchorMetaForCard(compareCardEl, spState.compareStemSurface, compareQ, true, true);
            if (meta) compareInkRec.stem.anchorMeta = meta;
            if (window.SpotlightInk && typeof window.SpotlightInk.scheduleSave === 'function') {
              window.SpotlightInk.scheduleSave(getBoardKey(compareQ.id));
            }
            syncInkToolbarUi();
          },
          onSelectionChange: (info) => updateLassoActionBar(spState.compareStemSurface, info),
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
    if (spState.funcPlotEditorOpen && spState.scratchSurface) {
      renderFuncPlotEditorDom();
    }

    if (!isEn && typeof renderMath === 'function') {
      renderMath();
    }
    requestAnimationFrame(() => {
      if (spState.stemSurface) spState.stemSurface.syncSize();
      if (spState.compareStemSurface) spState.compareStemSurface.syncSize();
      if (spState.scratchSurface) spState.scratchSurface.syncSize();
    });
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

    // 规范详解逐行卷帘揭晓控制条
    modal.querySelector('#spDetailNextStepBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      stepDetailReveal();
    });
    modal.querySelector('#spDetailExpandAllBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      expandAllDetailSteps();
    });
    modal.querySelector('#spDetailCollapseBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      collapseReveal();
    });

    // 顶栏「板书截图 ▾」组合菜单（单题截图 / 导出整课讲义）
    modal.querySelector('#spExportMenuTrigger')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = !spState.exportMenuOpen;
      closeAllFloatingMenus();
      spState.exportMenuOpen = next;
      syncInkToolbarUi();
    });
    modal.querySelector('#spExportMenuPopover')?.addEventListener('click', (e) => e.stopPropagation());
    modal.querySelector('#spBoardScreenshotBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      spState.exportMenuOpen = false;
      syncInkToolbarUi();
      const triggerBtn = modal.querySelector('#spExportMenuTrigger') || e.currentTarget;
      captureSpotlightBoard(triggerBtn);
    });
    modal.querySelector('#spOpenHandoutBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openHandoutModal();
    });
    modal.querySelector('#spExportPackBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      spState.exportMenuOpen = false;
      syncInkToolbarUi();
      exportPrepPack();
    });
    modal.querySelector('#spImportPackBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      spState.exportMenuOpen = false;
      syncInkToolbarUi();
      triggerPrepPackFilePicker();
    });
    modal.querySelector('#spNavExportPackBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      spState.navOpen = false;
      exportPrepPack();
    });
    modal.querySelector('#spNavImportPackBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      spState.navOpen = false;
      triggerPrepPackFilePicker();
    });
    modal.querySelector('#spPackFileInput')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (file) readPrepPackFile(file);
    });

    // 备课板书包导入冲突弹窗事件
    modal.querySelector('#spPackImportBackdrop')?.addEventListener('click', (e) => {
      if (e.target && e.target.id === 'spPackImportBackdrop') closePackImportModal();
    });
    modal.querySelector('#spClosePackImportModal')?.addEventListener('click', closePackImportModal);
    modal.querySelector('#spCancelPackImportBtn')?.addEventListener('click', closePackImportModal);
    modal.querySelectorAll('input[name="spPackImportMode"]').forEach(radio => {
      radio.addEventListener('change', () => {
        spState.packImportMode = radio.value === 'merge' ? 'merge' : 'restore';
        renderSpotlight();
      });
    });
    modal.querySelectorAll('input[name="spPackImportOverwrite"]').forEach(radio => {
      radio.addEventListener('change', () => {
        spState.packImportOverwrite = radio.value !== 'fill-empty';
      });
    });
    modal.querySelector('#spConfirmPackImportBtn')?.addEventListener('click', () => {
      confirmPendingPackImport();
    });

    // 全屏拖拽 .json 导入课堂备课板书包（在常驻 modal 上仅绑定一次）
    if (!modal.dataset.packDropBound) {
      modal.dataset.packDropBound = '1';
      let dragDepth = 0;
      const setOverlayVisible = (show) => {
        const ov = modal.querySelector('#spPackDropOverlay');
        if (ov) ov.classList.toggle('hidden', !show);
      };
      modal.addEventListener('dragenter', (e) => {
        if (!spState.isOpen) return;
        const types = e.dataTransfer && e.dataTransfer.types ? Array.from(e.dataTransfer.types) : [];
        if (!types.includes('Files')) return;
        e.preventDefault();
        dragDepth++;
        setOverlayVisible(true);
      });
      modal.addEventListener('dragover', (e) => {
        if (!spState.isOpen) return;
        const types = e.dataTransfer && e.dataTransfer.types ? Array.from(e.dataTransfer.types) : [];
        if (!types.includes('Files')) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
      });
      modal.addEventListener('dragleave', (e) => {
        if (!spState.isOpen) return;
        if (!e.relatedTarget || !modal.contains(e.relatedTarget)) {
          dragDepth = 0;
          setOverlayVisible(false);
          return;
        }
        dragDepth = Math.max(0, dragDepth - 1);
        if (dragDepth === 0) setOverlayVisible(false);
      });
      modal.addEventListener('drop', (e) => {
        if (!spState.isOpen) return;
        dragDepth = 0;
        setOverlayVisible(false);
        const files = e.dataTransfer && e.dataTransfer.files ? Array.from(e.dataTransfer.files) : [];
        if (!files.length) return;
        e.preventDefault();
        const jsonFile = files.find(f => /\.json$/i.test(f.name || '') || f.type === 'application/json');
        if (!jsonFile) {
          if (typeof showToast === 'function') showToast('请拖入 .json 格式的备课板书包文件', 'warning');
          return;
        }
        readPrepPackFile(jsonFile);
      });
    }

    // 导出讲义配置弹窗事件
    modal.querySelector('#spHandoutModalBackdrop')?.addEventListener('click', (e) => {
      if (e.target && e.target.id === 'spHandoutModalBackdrop') closeHandoutModal();
    });
    modal.querySelector('#spCloseHandoutModal')?.addEventListener('click', closeHandoutModal);
    modal.querySelector('#spCancelHandoutBtn')?.addEventListener('click', closeHandoutModal);
    modal.querySelectorAll('input[name="spHandoutScope"]').forEach(radio => {
      radio.addEventListener('change', () => {
        spState.handoutScope = radio.value === 'all' ? 'all' : 'annotated';
        renderSpotlight();
      });
    });
    modal.querySelectorAll('input[name="spHandoutTheme"]').forEach(radio => {
      radio.addEventListener('change', () => {
        spState.handoutInkSaving = radio.value !== 'original';
        renderSpotlight();
      });
    });
    modal.querySelector('#spHandoutIncludeAnswer')?.addEventListener('change', (e) => {
      spState.handoutIncludeAnswer = Boolean(e.target.checked);
    });
    modal.querySelector('#spConfirmHandoutBtn')?.addEventListener('click', (e) => {
      generateAndPrintSpotlightHandout(e.currentTarget);
    });

    modal.querySelector('#spToggleBasket')?.addEventListener('click', () => {
      if (isEnglishMode()) {
        if (typeof state !== 'undefined' && state.englishSelectedIds) {
          if (state.englishSelectedIds.has(q.id)) state.englishSelectedIds.delete(q.id);
          else state.englishSelectedIds.add(q.id);
          if (typeof saveUiPreferences === 'function') saveUiPreferences();
          if (typeof updateStats === 'function') updateStats();
          if (typeof renderBasketDrawer === 'function') renderBasketDrawer();
          if (typeof renderQuestionList === 'function') renderQuestionList();
          renderSpotlight();
        }
      } else if (typeof toggleCartItem === 'function') {
        toggleCartItem(q.id);
        renderSpotlight();
      }
    });

    // 内嵌「⚡ 动态演示」全屏浮层（不关闭投屏、不丢失板书与位置）
    modal.querySelector('#spOpenProcDemo')?.addEventListener('click', (e) => {
      const pid = e.currentTarget.getAttribute('data-proc-id');
      if (pid) openEmbeddedProcDemo(pid);
    });

    // 动态函数图像贴片入口（演算板顶栏 & 几何图形面板底部）
    modal.querySelector('#spOpenFuncPlotBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openFuncPlotEditor();
    });
    modal.querySelector('#spShapeOpenFuncBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      spState.shapeMenuOpen = false;
      syncInkToolbarUi();
      openFuncPlotEditor();
    });

    // Pin question diagram to infinite scratchpad + enable drag from any left question image
    modal.querySelectorAll('.sp-pin-img-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        pinQuestionImageToScratchpad(q);
      });
    });
    modal.querySelectorAll('.sp-pin-compare-img-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cmpQ = spState.compareQuestionId ? getQuestionById(spState.compareQuestionId) : null;
        if (cmpQ) pinQuestionImageToScratchpad(cmpQ);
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
    modal.querySelector('#spNavExportHandoutBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openHandoutModal();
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
    modal.querySelectorAll('.sp-compare-variant-btn, .sp-compare-playlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = btn.getAttribute('data-compare-id');
        if (cid) enterCompareMode(cid);
      });
    });

    // Compare Card independent controls
    modal.querySelector('#spCompareRevealBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      cycleCompareReveal();
    });
    modal.querySelector('#spCompareDetailNextBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      stepCompareDetailReveal();
    });
    modal.querySelector('#spCompareDetailExpandBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      expandAllCompareDetailSteps();
    });
    modal.querySelector('#spCompareDetailCollapseBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      collapseCompareReveal();
    });
    modal.querySelector('#spCompareSwitchMainBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      switchCompareToMain();
    });
    modal.querySelector('#spCompareExitBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      exitCompareMode();
    });
    modal.querySelectorAll('.sp-compare-option-btn').forEach(optBtn => {
      optBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(optBtn.getAttribute('data-opt-idx'), 10);
        spState.comparePickedOptionIdx = spState.comparePickedOptionIdx === idx ? -1 : idx;
        renderSpotlight();
      });
    });

    // Vertical Compare Splitter inside Left Pane (Split Mode)
    const cmpResizer = modal.querySelector('#spCompareSplitResizer');
    const cmpLeftPane = modal.querySelector('#spSplitLeftPane');
    const cmpTopCard = modal.querySelector('#spCompareTopPane');
    if (cmpResizer && cmpLeftPane && cmpTopCard) {
      cmpResizer.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const paneRect = cmpLeftPane.getBoundingClientRect();
        const onMove = (me) => {
          const pct = ((me.clientY - paneRect.top) / Math.max(1, paneRect.height)) * 100;
          spState.compareSplitTopPct = Math.max(25, Math.min(75, Math.round(pct)));
          cmpTopCard.style.flex = `0 0 ${spState.compareSplitTopPct}%`;
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          if (spState.stemSurface) spState.stemSurface.syncSize();
          if (spState.compareStemSurface) spState.compareStemSurface.syncSize();
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    }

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

    // Replay entry buttons (Plan A: right active scratchpad page or single-column stem annotations)
    modal.querySelector('#spReplayScratchBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      startBoardReplay('scratch');
    });
    modal.querySelector('#spReplayStemBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      startBoardReplay('stem');
    });
    modal.querySelector('#spReplayCompareStemBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      startBoardReplay('compareStem');
    });

    // Options pick (main question only)
    modal.querySelectorAll('#spStemStageCard .spotlight-option-item').forEach(optBtn => {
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
          stopBoardReplay();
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
      stopBoardReplay();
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
          if (spState.compareStemSurface) spState.compareStemSurface.syncSize();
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
        if (spState.fontMenuOpen || spState.exportMenuOpen || spState.shapeMenuOpen || spState.eraserMenuOpen || spState.styleMenuOpen || spState.paperMenuOpen) {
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
          if (spState.compareStemSurface) spState.compareStemSurface.syncSize();
          if (spState.scratchSurface) spState.scratchSurface.syncSize();
        });
      }
    });

    document.addEventListener('keyup', (e) => {
      if (!spState.isOpen || spState.demoOverlayActive) return;
      if (e.key === ' ' && spState.spacePanning) {
        const wasPan = spState.spaceUsedForPan;
        spState.spacePanning = false;
        spState.spaceUsedForPan = false;
        if (spState.stemSurface) spState.stemSurface.syncPointerInteraction();
        if (spState.compareStemSurface) spState.compareStemSurface.syncPointerInteraction();
        if (spState.scratchSurface) spState.scratchSurface.syncPointerInteraction();
        if (!wasPan) {
          const rpSurf = getReplaySurface();
          if (rpSurf) {
            rpSurf.toggleReplayPause();
          } else {
            cycleReveal();
          }
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!spState.isOpen || spState.demoOverlayActive) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      const lb = document.getElementById('imageLightboxModal');
      if (lb && !lb.classList.contains('hidden')) return;

      if (spState.packImportPending) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closePackImportModal();
        }
        return;
      }

      if (spState.handoutModalOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeHandoutModal();
        }
        return;
      }

      // Space: hold to pan infinite canvas, short tap (handled on keyup) to reveal answer / next derivation step
      if (e.key === ' ') {
        e.preventDefault();
        if (!e.repeat && !spState.spacePanning) {
          spState.spacePanning = true;
          spState.spaceUsedForPan = false;
          if (spState.stemSurface) spState.stemSurface.syncPointerInteraction();
          if (spState.compareStemSurface) spState.compareStemSurface.syncPointerInteraction();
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
        if (isAnyReplayActive()) {
          stopBoardReplay();
          return;
        }
        if (document.getElementById('spTextInputPopover')) {
          hideTextInputPopover();
          return;
        }
        if (spState.funcPlotEditorOpen) {
          closeFuncPlotEditor();
          return;
        }
        if (spState.activeSelectionSurface && spState.activeSelectionSurface.selectedIds.size > 0) {
          spState.activeSelectionSurface.clearSelection();
          return;
        }
        if (spState.navOpen || spState.variantOpen || spState.fontMenuOpen || spState.exportMenuOpen || spState.shapeMenuOpen || spState.eraserMenuOpen || spState.styleMenuOpen || spState.paperMenuOpen) {
          spState.navOpen = false;
          spState.variantOpen = false;
          closeAllFloatingMenus();
          renderSpotlight();
          return;
        }
        close();
      } else if (e.key === 'ArrowDown') {
        if (spState.revealLevel === 3 && stepDetailReveal()) {
          e.preventDefault();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const rpSurf = getReplaySurface();
        if (rpSurf) rpSurf.stepReplay(-1);
        else stepQuestion(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const rpSurf = getReplaySurface();
        if (rpSurf) rpSurf.stepReplay(1);
        else stepQuestion(1);
      } else if (isAnyReplayActive() && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        const rpSurf = getReplaySurface();
        if (rpSurf) {
          if (typeof rpSurf.restartReplay === 'function') rpSurf.restartReplay();
          else { rpSurf.seekReplay(0); rpSurf.resumeReplay(); }
        }
      } else if (isAnyReplayActive() && (e.key === '[' || e.key === ']')) {
        e.preventDefault();
        const rpSurf = getReplaySurface();
        if (rpSurf) {
          const speeds = [0.75, 1, 2];
          const curIdx = speeds.findIndex(s => Math.abs(s - (spState.replaySpeed || 1)) < 0.01);
          const nextIdx = Math.max(0, Math.min(speeds.length - 1, (curIdx < 0 ? 1 : curIdx) + (e.key === ']' ? 1 : -1)));
          const nextSpeed = speeds[nextIdx];
          spState.replaySpeed = nextSpeed;
          try { localStorage.setItem('sp_replay_speed_v1', String(nextSpeed)); } catch (_) {}
          rpSurf.setReplaySpeed(nextSpeed);
          if (typeof showToast === 'function') showToast(`板书回放倍速：${nextSpeed}x`, 'info');
        }
      } else if (isAnyReplayActive() && (e.key === 'Home' || e.key === 'End')) {
        e.preventDefault();
        const rpSurf = getReplaySurface();
        if (rpSurf) {
          rpSurf.pauseReplay();
          const st = rpSurf.getReplayState();
          rpSurf.seekReplay(e.key === 'Home' ? 0 : (st.total || 0));
        }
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
    splitSolutionSteps,
    resolveHandoutStemAnchorMeta,
    computeHandoutBoardDisplaySize,
    cleanHandoutBlockHtml,
    isOpen: () => spState.isOpen
  };
})();
