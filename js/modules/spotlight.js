// ==========================================================================
// 题典网 · 课堂投屏讲题模式 (Classroom Spotlight Mode v2)
// 支持：数位板压感手写/几何尺规/激光笔/整笔擦除、单栏/左题右板分屏（解答题自动分屏）、
// 多页方格演算板、几何配图舞台内放大作图、题号速跳矩阵、四阶渐进揭晓、当堂变式训练、
// 浏览器真全屏与带手写笔迹高清板书截图
// ==========================================================================
(function () {
  const THEME_STORAGE_KEY = 'mathQuestionBank:spotlightTheme:v1';
  const SCALE_STORAGE_KEY = 'mathQuestionBank:spotlightScaleIdx:v1';
  const FONT_SCALES = [
    { stemPx: 18, optPx: 16, ansPx: 16, label: '90%' },
    { stemPx: 21, optPx: 18, ansPx: 17, label: '100%' },
    { stemPx: 25, optPx: 21, ansPx: 19, label: '120%' },
    { stemPx: 29, optPx: 24, ansPx: 21, label: '140%' }
  ];

  const SHAPE_LIST = [
    { id: 'line', label: '实线', icon: '╱', title: '几何实线辅助线（按住 Shift 15° 吸附）' },
    { id: 'dashed', label: '虚线', icon: '┄', title: '几何虚线辅助线（规范辅助线）' },
    { id: 'arrow', label: '箭头', icon: '↗', title: '单向箭头 / 射线' },
    { id: 'rect', label: '矩形', icon: '▭', title: '矩形（按住 Shift 画正方形）' },
    { id: 'circle', label: '圆', icon: '◯', title: '圆（圆心拖出半径）' },
    { id: 'axes', label: '坐标系', icon: '✛', title: '平面直角坐标系快贴' }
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
    scaleIdx: 1,
    playlistIds: [],
    currentIndex: 0,
    revealLevel: 0, // 0: hidden, 1: answer, 2: analysis, 3: full detail
    pickedOptionIdx: -1,
    // Layout & stage
    layoutOverride: null, // null (auto by question type) | 'single' | 'split'
    splitLeftPct: 45,
    extraDraftPx: 0,
    imageZoom: 1, // 1 | 1.5 | 2
    scratchPattern: 'grid', // 'blank' | 'grid' | 'dot' | 'ruled'
    // Ink tool state (default: cursor mode per preference)
    inkTool: 'cursor', // 'cursor' | 'pen' | 'highlighter' | 'line' | 'dashed' | 'arrow' | 'rect' | 'circle' | 'axes' | 'laser' | 'eraser'
    lastShapeTool: 'dashed',
    inkColorKey: 'red',
    inkWidthIdx: 1, // 0: thin, 1: medium, 2: thick
    pressureEnabled: true,
    // Popovers
    navOpen: false,
    shapeMenuOpen: false,
    variantOpen: false,
    // Active surfaces
    stemSurface: null,
    scratchSurface: null,
    lastActiveSurface: 'stem'
  };

  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') spState.theme = savedTheme;
    const savedScale = parseInt(localStorage.getItem(SCALE_STORAGE_KEY) || '', 10);
    if (Number.isInteger(savedScale) && savedScale >= 0 && savedScale < FONT_SCALES.length) {
      spState.scaleIdx = savedScale;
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
      theme: spState.theme
    };
  }

  function destroySurfaces() {
    if (spState.stemSurface) {
      spState.stemSurface.destroy();
      spState.stemSurface = null;
    }
    if (spState.scratchSurface) {
      spState.scratchSurface.destroy();
      spState.scratchSurface = null;
    }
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
    } catch (_) {}
  }

  function open(questionId, contextIds = null) {
    const q = getQuestionById(questionId);
    if (!q) return;

    const validList = Array.isArray(contextIds) && contextIds.length > 0
      ? contextIds.filter(id => Boolean(getQuestionById(id)))
      : [questionId];

    const idx = validList.indexOf(questionId);
    spState.playlistIds = idx >= 0 ? validList : [questionId, ...validList];
    spState.currentIndex = Math.max(0, spState.playlistIds.indexOf(questionId));
    spState.revealLevel = 0;
    spState.pickedOptionIdx = -1;
    spState.layoutOverride = null;
    spState.extraDraftPx = 0;
    spState.imageZoom = 1;
    spState.inkTool = 'cursor'; // 默认指针模式
    spState.navOpen = false;
    spState.shapeMenuOpen = false;
    spState.variantOpen = false;
    spState.isOpen = true;

    const modal = ensureModalElement();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    renderSpotlight();
  }

  function close() {
    if (document.fullscreenElement) {
      try { document.exitFullscreen(); } catch (_) {}
    }
    destroySurfaces();
    spState.isOpen = false;
    spState.navOpen = false;
    spState.shapeMenuOpen = false;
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
    spState.currentIndex = targetIdx;
    spState.revealLevel = 0;
    spState.pickedOptionIdx = -1;
    spState.layoutOverride = null; // 切题恢复自动版式（选填单栏 / 解答左题右板）
    spState.extraDraftPx = 0;
    spState.imageZoom = 1;
    spState.navOpen = false;
    spState.variantOpen = false;
    spState.shapeMenuOpen = false;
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

  function adjustScale(delta) {
    const next = Math.max(0, Math.min(FONT_SCALES.length - 1, spState.scaleIdx + delta));
    if (next === spState.scaleIdx) return;
    spState.scaleIdx = next;
    saveSpotlightPrefs();
    renderSpotlight();
  }

  function toggleFullscreen() {
    const modal = ensureModalElement();
    if (!document.fullscreenElement) {
      if (modal.requestFullscreen) {
        modal.requestFullscreen().catch(() => {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function setInkTool(tool) {
    spState.inkTool = tool;
    if (window.SpotlightInk && window.SpotlightInk.SHAPE_TOOLS.includes(tool)) {
      spState.lastShapeTool = tool;
    }
    if (tool !== 'shapes_menu') {
      spState.shapeMenuOpen = false;
    }
    if (spState.stemSurface) spState.stemSurface.syncPointerInteraction();
    if (spState.scratchSurface) spState.scratchSurface.syncPointerInteraction();
    syncInkToolbarUi();
  }

  function setInkColor(colorKey) {
    spState.inkColorKey = colorKey;
    if (spState.inkTool === 'cursor' || spState.inkTool === 'eraser' || spState.inkTool === 'laser') {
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
    syncInkToolbarUi();
    if (typeof showToast === 'function') {
      showToast(spState.pressureEnabled ? '已开启数位板压感笔锋' : '已切换为匀速签字笔模式', 'info');
    }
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
    if (s && s.undo()) {
      syncInkToolbarUi();
    }
  }

  function performRedo() {
    const s = getActiveSurfaceForHistory('redo');
    if (s && s.redo()) {
      syncInkToolbarUi();
    }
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

  // Lightweight UI update for ink toolbar (no full DOM re-render, zero ink flicker)
  function syncInkToolbarUi() {
    const modal = document.getElementById('classroomSpotlightModal');
    if (!modal) return;

    const isShapeActive = window.SpotlightInk && window.SpotlightInk.SHAPE_TOOLS.includes(spState.inkTool);
    modal.querySelectorAll('[data-ink-tool]').forEach(btn => {
      const t = btn.getAttribute('data-ink-tool');
      const active = t === 'shape-trigger' ? isShapeActive : (t === spState.inkTool);
      btn.classList.toggle('is-active', active);
    });

    const shapeLabelEl = modal.querySelector('#spShapeTriggerLabel');
    if (shapeLabelEl) {
      const curShape = SHAPE_LIST.find(s => s.id === (isShapeActive ? spState.inkTool : spState.lastShapeTool)) || SHAPE_LIST[1];
      shapeLabelEl.textContent = `${curShape.icon} ${curShape.label}`;
    }

    const shapeMenu = modal.querySelector('#spShapePopover');
    if (shapeMenu) {
      shapeMenu.classList.toggle('hidden', !spState.shapeMenuOpen);
      shapeMenu.querySelectorAll('[data-shape-id]').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-shape-id') === spState.inkTool);
      });
    }

    modal.querySelectorAll('[data-ink-color]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-ink-color') === spState.inkColorKey);
    });

    modal.querySelectorAll('[data-ink-width]').forEach(btn => {
      btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-ink-width'), 10) === spState.inkWidthIdx);
    });

    const pressBtn = modal.querySelector('#spTogglePressure');
    if (pressBtn) {
      pressBtn.classList.toggle('is-active', spState.pressureEnabled);
    }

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

    // Update modal class for cursor/drawing state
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

    // Mirror static ink canvases into temporary <img> overlays so all 3 screenshot engines composite vector strokes crisply
    const mirrors = [];
    const surfaces = [spState.stemSurface, spState.scratchSurface].filter(Boolean);
    try {
      for (const surf of surfaces) {
        if (!surf.boardData || surf.boardData.strokes.length === 0) continue;
        const dataUrl = surf.staticCanvas.toDataURL('image/png');
        const img = document.createElement('img');
        img.src = dataUrl;
        img.className = 'spotlight-ink-export-mirror';
        img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:25;object-fit:fill;background:transparent!important;padding:0!important;box-shadow:none!important;border-radius:0!important;max-width:none!important;max-height:none!important;';
        surf.hostEl.appendChild(img);
        surf.staticCanvas.setAttribute('data-html2canvas-ignore', 'true');
        surf.activeCanvas.setAttribute('data-html2canvas-ignore', 'true');
        mirrors.push({ img, surf });
      }

      const pos = spState.currentIndex + 1;
      const bgColor = spState.theme === 'dark' ? '#111317' : '#F5F5F7';
      await window.captureElementScreenshot(targetEl, btnEl, {
        label: `投屏第 ${pos} 题板书`,
        modeLabel: layout === 'split' ? '（含演算板）' : '',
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

  function renderNavigatorPopoverHtml(isDark) {
    if (!spState.navOpen) return '';
    const itemsHtml = spState.playlistIds.map((id, idx) => {
      const itemQ = getQuestionById(id);
      const isCur = idx === spState.currentIndex;
      const hasInk = window.SpotlightInk && window.SpotlightInk.hasAnyInkForQuestion(id);
      const tag = getShortTypeTag(itemQ);
      return `
        <button type="button" class="sp-nav-cell relative flex flex-col items-center justify-center p-2 rounded-xl border text-xs font-semibold transition ${
          isCur
            ? (isDark ? 'bg-[#0A84FF] text-white border-[#64D2FF]' : 'bg-[#0071E3] text-white border-[#0071E3]')
            : (isDark ? 'bg-white/5 text-zinc-200 border-white/10 hover:bg-white/15' : 'bg-[#F5F5F7] text-[#1D1D1F] border-black/5 hover:bg-[#E8F2FF] hover:text-[#0071E3]')
        }" data-jump-idx="${idx}" title="跳至第 ${idx + 1} 题（${escapeHtml(itemQ?.typeName || '')}）">
          <span class="text-sm leading-tight">${idx + 1}</span>
          <span class="text-[10px] opacity-75 mt-0.5">${tag}</span>
          ${hasInk ? `<span class="absolute top-1 right-1 w-2 h-2 rounded-full ${isCur ? 'bg-amber-300' : 'bg-[#E11D48]'}" title="该题已有手写板书"></span>` : ''}
        </button>
      `;
    }).join('');

    return `
      <div id="spNavPopover" class="spotlight-popover absolute left-4 sm:left-8 top-[58px] z-40 w-[min(92vw,420px)] rounded-2xl p-4 shadow-2xl border ${isDark ? 'bg-[#1F232B] border-white/15 text-white' : 'bg-white border-black/10 text-[#1D1D1F]'}">
        <div class="flex items-center justify-between mb-3">
          <div class="text-xs font-bold flex items-center gap-2">
            <span>题目速跳矩阵（共 ${spState.playlistIds.length} 题）</span>
            <span class="inline-flex items-center gap-1 text-[10px] font-normal opacity-70"><span class="w-1.5 h-1.5 rounded-full bg-[#E11D48]"></span>红点表示已有板书</span>
          </div>
          <button type="button" id="spCloseNavPopover" class="text-xs opacity-60 hover:opacity-100 px-1.5 py-0.5">✕</button>
        </div>
        <div class="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-[52vh] overflow-y-auto pr-1">
          ${itemsHtml}
        </div>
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
    const isShapeActive = window.SpotlightInk && window.SpotlightInk.SHAPE_TOOLS.includes(spState.inkTool);
    const activeShape = SHAPE_LIST.find(s => s.id === (isShapeActive ? spState.inkTool : spState.lastShapeTool)) || SHAPE_LIST[1];

    return `
      <div id="spInkToolbar" class="spotlight-ink-bar flex items-center flex-wrap justify-center gap-1.5 px-2.5 py-1.5 rounded-2xl border ${isDark ? 'bg-[#1C1F26]/95 border-white/12 text-zinc-200' : 'bg-white/95 border-black/10 text-[#1D1D1F]'} shadow-lg">
        <!-- 工具切换：指针 / 书写笔 / 荧光笔 / 几何尺规 / 激光笔 / 橡皮擦 -->
        <button type="button" class="sp-ink-btn ${spState.inkTool === 'cursor' ? 'is-active' : ''}" data-ink-tool="cursor" title="指针/滚动模式 (V)：可点击选项与滚屏">
          <span>↖</span><span class="hidden lg:inline">指针</span>
        </button>
        <button type="button" class="sp-ink-btn ${spState.inkTool === 'pen' ? 'is-active' : ''}" data-ink-tool="pen" title="数位板书写笔 (P)：按住 Shift 可直接拉直线">
          <span>✎</span><span class="hidden lg:inline">书写</span>
        </button>
        <button type="button" class="sp-ink-btn ${spState.inkTool === 'highlighter' ? 'is-active' : ''}" data-ink-tool="highlighter" title="荧光马克笔 (H)：半透明标出题干关键条件">
          <span>🖍</span><span class="hidden lg:inline">荧光</span>
        </button>

        <!-- 几何图形尺规下拉 -->
        <div class="relative">
          <button type="button" class="sp-ink-btn ${isShapeActive ? 'is-active' : ''}" data-ink-tool="shape-trigger" id="spShapeTriggerBtn" title="数学几何作图工具 (L)：实线/虚线/箭头/矩形/圆/坐标系">
            <span id="spShapeTriggerLabel">${activeShape.icon} ${activeShape.label}</span>
            <span class="text-[10px] opacity-65">▾</span>
          </button>
          <div id="spShapePopover" class="${spState.shapeMenuOpen ? '' : 'hidden'} absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 rounded-xl border shadow-xl grid grid-cols-3 gap-1.5 w-[216px] z-50 ${isDark ? 'bg-[#222630] border-white/15 text-zinc-100' : 'bg-white border-black/10 text-[#1D1D1F]'}">
            ${SHAPE_LIST.map(sh => `
              <button type="button" class="sp-shape-opt px-2 py-1.5 rounded-lg text-xs font-medium flex flex-col items-center gap-0.5 transition ${spState.inkTool === sh.id ? 'is-active' : ''}" data-shape-id="${sh.id}" title="${escapeHtml(sh.title)}">
                <span class="text-sm leading-none">${sh.icon}</span>
                <span class="text-[11px]">${sh.label}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <button type="button" class="sp-ink-btn ${spState.inkTool === 'laser' ? 'is-active' : ''}" data-ink-tool="laser" title="激光指示笔 (K)：划过留短暂红光并自动淡出">
          <span>🔴</span><span class="hidden lg:inline">激光</span>
        </button>
        <button type="button" class="sp-ink-btn ${spState.inkTool === 'eraser' ? 'is-active' : ''}" data-ink-tool="eraser" title="整笔橡皮擦 (E)：轻划即擦除整条笔画（也支持数位板笔尾橡皮）">
          <span>⌫</span><span class="hidden lg:inline">橡皮</span>
        </button>

        <span class="sp-ink-sep"></span>

        <!-- 五色课堂高对比度墨水盘 -->
        <div class="flex items-center gap-1.5 px-1">
          ${colors.map(c => {
            const hex = isDark ? c.darkHex : c.lightHex;
            return `
              <button type="button" class="sp-color-dot ${spState.inkColorKey === c.key ? 'is-active' : ''}" data-ink-color="${c.key}" title="${escapeHtml(c.label)}" style="background-color:${hex};"></button>
            `;
          }).join('')}
        </div>

        <span class="sp-ink-sep"></span>

        <!-- 笔触粗细与压感开关 -->
        <div class="flex items-center gap-1">
          ${widths.map((w, idx) => `
            <button type="button" class="sp-width-btn ${spState.inkWidthIdx === idx ? 'is-active' : ''}" data-ink-width="${idx}" title="笔触：${w.label}">
              <span class="rounded-full bg-current block" style="width:${4 + idx * 3}px;height:${4 + idx * 3}px;"></span>
            </button>
          `).join('')}
          <button type="button" id="spTogglePressure" class="sp-ink-btn ${spState.pressureEnabled ? 'is-active' : ''} text-[11px]" title="开关数位板压感笔锋（开启后随下笔力度自动粗细变化）">
            压感
          </button>
        </div>

        <span class="sp-ink-sep"></span>

        <!-- 撤销 / 重做 / 清空 -->
        <div class="flex items-center gap-1">
          <button type="button" id="spInkUndo" class="sp-ink-btn" title="撤销上一笔 (Ctrl/Cmd + Z)">↶</button>
          <button type="button" id="spInkRedo" class="sp-ink-btn" title="重做 (Ctrl/Cmd + Shift + Z)">↷</button>
          <button type="button" id="spInkClear" class="sp-ink-btn text-rose-500" title="清空当前板书（可按 Ctrl+Z 撤回）">🗑</button>
        </div>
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

    const scale = FONT_SCALES[spState.scaleIdx] || FONT_SCALES[1];
    const total = spState.playlistIds.length;
    const pos = spState.currentIndex + 1;
    const isInBasket = typeof state !== 'undefined' && state.selectedIds && state.selectedIds.has(q.id);
    const kpText = typeof getDisplayKnowledgeName === 'function' ? getDisplayKnowledgeName(q) : (q.knowledge || '');
    const chapText = typeof getChapterDisplayLabel === 'function' ? getChapterDisplayLabel(q.chapter) : (q.chapter || '');

    // Ink record for current question (session-only memory)
    const inkRec = window.SpotlightInk ? window.SpotlightInk.ensureQuestionInkRecord(q.id) : null;
    const scratchPages = inkRec ? inkRec.scratchPages : [];
    const activeScratchIdx = inkRec ? Math.min(inkRec.activeScratchPage, Math.max(0, scratchPages.length - 1)) : 0;

    // Associated procedural dynamic demo
    const procRecords = (window.ProceduralKnowledgeService && typeof window.ProceduralKnowledgeService.getProceduresForQuestion === 'function')
      ? window.ProceduralKnowledgeService.getProceduresForQuestion(q.id)
      : [];
    const primaryProc = procRecords && procRecords.length > 0 && procRecords[0].procedure
      ? procRecords[0].procedure
      : null;

    // Geometry image with in-stage zoom controls (1x / 1.5x / 2x)
    const imgMaxW = Math.round(420 * spState.imageZoom);
    const imgMaxH = Math.round(280 * spState.imageZoom);
    const imgHtml = q.image ? `
      <div class="my-4 flex flex-col items-start gap-1.5">
        <div class="spotlight-img-toolbar inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-zinc-300' : 'bg-black/[0.05] text-[#6E6E73]'}" data-html2canvas-ignore="true">
          <span class="opacity-75">配图尺寸:</span>
          ${[1, 1.5, 2].map(z => `
            <button type="button" class="sp-img-zoom-btn px-1.5 py-0.5 rounded-full font-semibold transition ${spState.imageZoom === z ? (isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white') : 'hover:bg-black/10'}" data-img-zoom="${z}">${z}×</button>
          `).join('')}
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
      nextRevealLevel === 1 ? '显示参考答案 (Space)' :
      nextRevealLevel === 2 ? '展开思路分析 (Space)' :
      nextRevealLevel === 3 ? '展开规范详解 (Space)' : '收起答案解析';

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
        <!-- Left: Question Pane (Scrollable + Anchored Stem Ink) -->
        <div id="spSplitLeftPane" class="overflow-y-auto pr-0 lg:pr-2 min-h-[38%] lg:min-h-0 flex flex-col" style="flex: 0 0 ${spState.splitLeftPct}%;">
          <div id="spStemStageCard" class="spotlight-stage-card relative w-full rounded-[20px] p-5 sm:p-7 transition-all flex-1">
            ${stemCardContentHtml}
          </div>
        </div>

        <!-- Draggable Splitter (Desktop) -->
        <div id="spSplitResizer" class="hidden lg:flex items-center justify-center w-3 cursor-col-resize shrink-0 group select-none" title="拖拽调节左右分屏比例" data-html2canvas-ignore="true">
          <div class="w-1 h-12 rounded-full transition ${isDark ? 'bg-white/15 group-hover:bg-[#64D2FF]' : 'bg-black/10 group-hover:bg-[#0071E3]'}"></div>
        </div>

        <!-- Right: Dedicated Scratchpad Blackboard/Whiteboard -->
        <div id="spSplitRightPane" class="flex-1 min-h-[45%] lg:min-h-0 mt-2 lg:mt-0 flex flex-col rounded-[20px] overflow-hidden border ${isDark ? 'bg-[#16191F] border-white/12' : 'bg-white border-black/10'} shadow-lg">
          <!-- Scratchpad Header -->
          <div class="px-3.5 py-2 border-b flex items-center justify-between gap-2 text-xs shrink-0 ${isDark ? 'bg-white/[0.04] border-white/10 text-zinc-300' : 'bg-[#F8F8FA] border-black/5 text-[#6E6E73]'}" data-html2canvas-ignore="true">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-semibold ${isDark ? 'text-white' : 'text-[#1D1D1F]'}">演算板</span>
              <div class="inline-flex items-center gap-1 ml-1">
                ${scratchPages.map((_, pIdx) => `
                  <button type="button" class="sp-scratch-page-btn px-2 py-0.5 rounded-md font-semibold transition ${pIdx === activeScratchIdx ? (isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white') : (isDark ? 'bg-white/10 hover:bg-white/20 text-zinc-300' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]')}" data-scratch-page="${pIdx}">P${pIdx + 1}</button>
                `).join('')}
                <button type="button" id="spAddScratchPage" class="px-2 py-0.5 rounded-md font-bold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-[#64D2FF]' : 'bg-[#E8F2FF] hover:bg-[#D5E8FF] text-[#0071E3]'}" title="新建一页空白演算板">+ 加页</button>
              </div>
            </div>

            <div class="flex items-center gap-1.5">
              <div class="inline-flex rounded-lg p-0.5 ${isDark ? 'bg-white/10' : 'bg-black/[0.06]'}">
                ${BOARD_PATTERNS.map(bp => `
                  <button type="button" class="sp-pattern-btn px-2 py-0.5 rounded-md text-[11px] font-medium transition ${spState.scratchPattern === bp.id ? (isDark ? 'bg-[#2C303A] text-white shadow-sm' : 'bg-white text-[#1D1D1F] shadow-sm') : 'opacity-70 hover:opacity-100'}" data-pattern="${bp.id}">${bp.label}</button>
                `).join('')}
              </div>
              <button type="button" id="spClearScratchBtn" class="px-2 py-0.5 rounded-md text-[11px] font-medium text-rose-500 hover:bg-rose-500/10 transition" title="清空当前演算页（可 Ctrl+Z 撤回）">清本页</button>
            </div>
          </div>

          <!-- Scratchpad Canvas Area -->
          <div id="spScratchCanvasHost" class="spotlight-scratchpad-host pattern-${spState.scratchPattern} relative flex-1 min-h-0 select-none">
            <div class="pointer-events-none select-none absolute bottom-3 right-4 text-[11px] opacity-35 font-medium" data-html2canvas-ignore="true">
              数位板提笔即写 · 按住 Shift 拉直线 · 第 ${activeScratchIdx + 1}/${scratchPages.length} 页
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
            ◫ 打开右侧大演算板 (S)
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
          <!-- Layout Switch: Single vs Split Blackboard -->
          <button type="button" id="spToggleLayoutBtn" class="px-3 py-1 rounded-full text-xs font-semibold transition ${isSplit ? (isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF] border border-[#0A84FF]/40' : 'bg-[#E8F2FF] text-[#0071E3]') : (isDark ? 'bg-white/10 text-zinc-200 hover:bg-white/20' : 'bg-black/[0.06] text-[#1D1D1F] hover:bg-black/10')}" title="切换单栏居中 / 左题右板分屏 (S)">
            ${isSplit ? '◫ 左题右板' : '▭ 单栏居中'}
          </button>

          <!-- Whiteboard / Blackboard Switch -->
          <div class="inline-flex rounded-full p-0.5 ${isDark ? 'bg-white/10' : 'bg-black/[0.06]'} text-xs">
            <button type="button" id="spThemeLight" class="px-2.5 py-1 rounded-full font-medium transition ${!isDark ? 'bg-white text-[#1D1D1F] shadow-sm' : 'text-zinc-300 hover:text-white'}">☀️ 白板</button>
            <button type="button" id="spThemeDark" class="px-2.5 py-1 rounded-full font-medium transition ${isDark ? 'bg-[#2C303A] text-white shadow-sm' : 'text-[#6E6E73] hover:text-[#1D1D1F]'}">🌙 黑板</button>
          </div>

          <!-- Font Size Controls -->
          <div class="inline-flex items-center rounded-full px-1 py-0.5 ${isDark ? 'bg-white/10 text-zinc-200' : 'bg-black/[0.06] text-[#1D1D1F]'} text-xs">
            <button type="button" id="spFontDec" class="px-2 py-0.5 rounded-full hover:bg-black/10 disabled:opacity-30 font-semibold" ${spState.scaleIdx <= 0 ? 'disabled' : ''} title="缩小字号 (-)">A-</button>
            <span class="px-1 text-[11px] opacity-75 select-none">${scale.label}</span>
            <button type="button" id="spFontInc" class="px-2 py-0.5 rounded-full hover:bg-black/10 disabled:opacity-30 font-semibold" ${spState.scaleIdx >= FONT_SCALES.length - 1 ? 'disabled' : ''} title="放大字号 (+)">A+</button>
          </div>

          <!-- Board Screenshot with Ink -->
          <button type="button" id="spBoardScreenshotBtn" class="px-2.5 py-1 rounded-full text-xs font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}" title="将当前题目与手写板书合成为高清图片并复制">
            <span class="screenshot-btn-text">📷 板书截图</span>
          </button>

          <!-- Fullscreen Toggle -->
          <button type="button" id="spFullscreenBtn" class="px-2.5 py-1 rounded-full text-xs font-semibold transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'}" title="浏览器原生全屏 (F)">
            ${isFs ? '退出全屏' : '⛶ 全屏'}
          </button>

          <!-- Add/Remove Basket -->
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

      <!-- Bottom Floating Dock (Navigation + Ink Toolbar + Teaching Actions) -->
      <footer class="spotlight-dock border-t px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5 shrink-0 z-30">
        <div class="flex items-center gap-1.5">
          <button type="button" id="spPrevBtn" class="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} disabled:opacity-30" ${spState.currentIndex <= 0 ? 'disabled' : ''}>
            &larr; 上一题
          </button>
          <button type="button" id="spNextBtn" class="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} disabled:opacity-30" ${spState.currentIndex >= total - 1 ? 'disabled' : ''}>
            下一题 &rarr;
          </button>
        </div>

        <!-- Center: Pen & Geometry Toolbar -->
        ${renderInkToolbarHtml(isDark)}

        <!-- Right: Reveal + Variants + Dynamic Demo -->
        <div class="flex items-center flex-wrap justify-end gap-2">
          <button type="button" id="spRevealBtn" class="btn-primary px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm transition">
            ${revealBtnLabel}
          </button>

          <button type="button" id="spVariantBtn" class="px-3 py-1.5 rounded-full text-xs font-semibold transition ${spState.variantOpen ? (isDark ? 'bg-[#0A84FF] text-white' : 'bg-[#0071E3] text-white') : (isDark ? 'bg-white/10 text-zinc-200 hover:bg-white/20' : 'bg-black/[0.06] text-[#1D1D1F] hover:bg-black/10')}" title="当堂抽取同考点相似变式题插入讲解">
            ✦ 变式训练
          </button>

          ${primaryProc ? `
            <button type="button" id="spOpenProcDemo" class="px-3 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-1 ${isDark ? 'bg-[#0A84FF]/20 text-[#64D2FF] border border-[#0A84FF]/40 hover:bg-[#0A84FF]/30' : 'bg-[#F2F7FF] text-[#0071E3] border border-[#C7E0FF] hover:bg-[#E8F2FF]'}" data-proc-id="${escapeHtml(primaryProc.id)}" title="跳转动态演算白板演示">
              <span>⚡ 动态演示</span>
            </button>
          ` : ''}
        </div>
      </footer>
    `;

    // Mount Ink Surfaces
    if (window.SpotlightInk && inkRec) {
      const stemCardEl = modal.querySelector('#spStemStageCard');
      if (stemCardEl) {
        spState.stemSurface = new window.SpotlightInk.InkSurface(stemCardEl, {
          boardData: inkRec.stem,
          getConfig: getInkConfig,
          autoPenOnStylus: false,
          onMutated: () => {
            spState.lastActiveSurface = 'stem';
            syncInkToolbarUi();
          }
        });
      }

      if (isSplit) {
        const scratchHostEl = modal.querySelector('#spScratchCanvasHost');
        if (scratchHostEl) {
          spState.lastActiveSurface = 'scratch';
          spState.scratchSurface = new window.SpotlightInk.InkSurface(scratchHostEl, {
            boardData: inkRec.scratchPages[activeScratchIdx],
            getConfig: getInkConfig,
            autoPenOnStylus: true,
            onAutoActivatePen: () => {
              setInkTool('pen');
            },
            onMutated: () => {
              spState.lastActiveSurface = 'scratch';
              syncInkToolbarUi();
            }
          });
        }
      } else {
        spState.lastActiveSurface = 'stem';
      }
    }

    bindSpotlightEvents(modal, q, inkRec);
    syncInkToolbarUi();

    if (typeof renderMath === 'function') {
      renderMath();
      // KaTeX layout can shift card height slightly; resync canvas sizes after math renders
      requestAnimationFrame(() => {
        if (spState.stemSurface) spState.stemSurface.syncSize();
        if (spState.scratchSurface) spState.scratchSurface.syncSize();
      });
    }
  }

  function bindSpotlightEvents(modal, q, inkRec) {
    modal.querySelector('#spCloseBtn')?.addEventListener('click', close);
    modal.querySelector('#spThemeLight')?.addEventListener('click', () => toggleTheme('light'));
    modal.querySelector('#spThemeDark')?.addEventListener('click', () => toggleTheme('dark'));
    modal.querySelector('#spToggleLayoutBtn')?.addEventListener('click', toggleLayout);
    modal.querySelector('#spSwitchToSplitHint')?.addEventListener('click', () => {
      spState.layoutOverride = 'split';
      renderSpotlight();
    });
    modal.querySelector('#spFontDec')?.addEventListener('click', () => adjustScale(-1));
    modal.querySelector('#spFontInc')?.addEventListener('click', () => adjustScale(1));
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

    // Navigator Popover
    modal.querySelector('#spOpenNavBtn')?.addEventListener('click', () => {
      spState.navOpen = !spState.navOpen;
      spState.variantOpen = false;
      spState.shapeMenuOpen = false;
      renderSpotlight();
    });
    modal.querySelector('#spCloseNavPopover')?.addEventListener('click', () => {
      spState.navOpen = false;
      renderSpotlight();
    });
    modal.querySelectorAll('.sp-nav-cell').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-jump-idx'), 10);
        if (Number.isInteger(idx)) jumpToIndex(idx);
      });
    });

    // Variant Training Drawer
    modal.querySelector('#spVariantBtn')?.addEventListener('click', () => {
      spState.variantOpen = !spState.variantOpen;
      spState.navOpen = false;
      spState.shapeMenuOpen = false;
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

    // Scratchpad multi-page & pattern controls
    modal.querySelectorAll('.sp-scratch-page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pIdx = parseInt(btn.getAttribute('data-scratch-page'), 10);
        if (inkRec && Number.isInteger(pIdx) && pIdx >= 0 && pIdx < inkRec.scratchPages.length) {
          inkRec.activeScratchPage = pIdx;
          renderSpotlight();
        }
      });
    });
    modal.querySelector('#spAddScratchPage')?.addEventListener('click', () => {
      if (!inkRec || !window.SpotlightInk) return;
      inkRec.scratchPages.push(window.SpotlightInk.createEmptyBoardData());
      inkRec.activeScratchPage = inkRec.scratchPages.length - 1;
      renderSpotlight();
    });
    modal.querySelectorAll('.sp-pattern-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pat = btn.getAttribute('data-pattern');
        if (pat) {
          spState.scratchPattern = pat;
          renderSpotlight();
        }
      });
    });
    modal.querySelector('#spClearScratchBtn')?.addEventListener('click', () => {
      performClear('scratch');
    });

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
          if (spState.stemSurface) spState.stemSurface.syncSize();
          if (spState.scratchSurface) spState.scratchSurface.syncSize();
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    }

    // Ink Toolbar controls (lightweight, no full re-render!)
    modal.querySelectorAll('[data-ink-tool]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const t = btn.getAttribute('data-ink-tool');
        if (t === 'shape-trigger') {
          const isShape = window.SpotlightInk && window.SpotlightInk.SHAPE_TOOLS.includes(spState.inkTool);
          if (!isShape) {
            setInkTool(spState.lastShapeTool);
            spState.shapeMenuOpen = true;
            syncInkToolbarUi();
          } else {
            spState.shapeMenuOpen = !spState.shapeMenuOpen;
            syncInkToolbarUi();
          }
          return;
        }
        setInkTool(t);
      });
    });

    modal.querySelectorAll('[data-shape-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sh = btn.getAttribute('data-shape-id');
        if (sh) setInkTool(sh);
      });
    });

    modal.querySelectorAll('[data-ink-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        setInkColor(btn.getAttribute('data-ink-color'));
      });
    });

    modal.querySelectorAll('[data-ink-width]').forEach(btn => {
      btn.addEventListener('click', () => {
        setInkWidthIdx(parseInt(btn.getAttribute('data-ink-width'), 10));
      });
    });

    modal.querySelector('#spTogglePressure')?.addEventListener('click', togglePressure);
    modal.querySelector('#spInkUndo')?.addEventListener('click', performUndo);
    modal.querySelector('#spInkRedo')?.addEventListener('click', performRedo);
    modal.querySelector('#spInkClear')?.addEventListener('click', () => performClear());
  }

  // Global keyboard shortcuts while Spotlight is active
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

    document.addEventListener('keydown', (e) => {
      if (!spState.isOpen) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      // Yield Esc to image lightbox if lightbox is currently open above Spotlight
      const lb = document.getElementById('imageLightboxModal');
      if (lb && !lb.classList.contains('hidden')) return;

      // Undo / Redo (Ctrl/Cmd + Z / Shift+Z / Y)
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

      if (e.key === 'Escape') {
        e.preventDefault();
        if (spState.navOpen || spState.variantOpen || spState.shapeMenuOpen) {
          spState.navOpen = false;
          spState.variantOpen = false;
          spState.shapeMenuOpen = false;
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
      } else if (e.key === ' ') {
        e.preventDefault();
        cycleReveal();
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
      } else if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setInkTool('pen');
      } else if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        setInkTool('highlighter');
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

  window.ClassroomSpotlight = {
    open,
    close,
    isOpen: () => spState.isOpen
  };
})();
