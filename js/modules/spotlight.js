// ==========================================================================
// 题典网 · 课堂投屏讲题模式 (Classroom Spotlight Mode)
// 支持明亮白板 / 深色黑板一键切换、后排大字无级缩放、分步揭晓答案解析、快捷键与 60fps 动态板书联动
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

  const spState = {
    isOpen: false,
    theme: 'light', // 'light' | 'dark'
    scaleIdx: 1,
    playlistIds: [],
    currentIndex: 0,
    revealLevel: 0, // 0: hidden, 1: answer only, 2: full analysis & detail
    pickedOptionIdx: -1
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
    spState.isOpen = true;

    const modal = ensureModalElement();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    renderSpotlight();
  }

  function close() {
    spState.isOpen = false;
    const modal = document.getElementById('classroomSpotlightModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
    document.body.style.overflow = '';
  }

  function stepQuestion(delta) {
    const nextIdx = spState.currentIndex + delta;
    if (nextIdx < 0 || nextIdx >= spState.playlistIds.length) return;
    spState.currentIndex = nextIdx;
    spState.revealLevel = 0;
    spState.pickedOptionIdx = -1;
    renderSpotlight();
  }

  function cycleReveal() {
    spState.revealLevel = (spState.revealLevel + 1) % 3;
    renderSpotlight();
  }

  function toggleTheme(targetTheme) {
    spState.theme = targetTheme || (spState.theme === 'light' ? 'dark' : 'light');
    saveSpotlightPrefs();
    renderSpotlight();
  }

  function adjustScale(delta) {
    const next = Math.max(0, Math.min(FONT_SCALES.length - 1, spState.scaleIdx + delta));
    if (next === spState.scaleIdx) return;
    spState.scaleIdx = next;
    saveSpotlightPrefs();
    renderSpotlight();
  }

  function renderSpotlight() {
    if (!spState.isOpen) return;
    const modal = ensureModalElement();
    const qid = spState.playlistIds[spState.currentIndex];
    const q = getQuestionById(qid);
    if (!q) return;

    const isDark = spState.theme === 'dark';
    modal.classList.toggle('spotlight-theme-light', !isDark);
    modal.classList.toggle('spotlight-theme-dark', isDark);

    const scale = FONT_SCALES[spState.scaleIdx] || FONT_SCALES[1];
    const total = spState.playlistIds.length;
    const pos = spState.currentIndex + 1;
    const isInBasket = typeof state !== 'undefined' && state.selectedIds && state.selectedIds.has(q.id);
    const kpText = typeof getDisplayKnowledgeName === 'function' ? getDisplayKnowledgeName(q) : (q.knowledge || '');
    const chapText = typeof getChapterDisplayLabel === 'function' ? getChapterDisplayLabel(q.chapter) : (q.chapter || '');

    // Check associated procedural dynamic demo
    const procRecords = (window.ProceduralKnowledgeService && typeof window.ProceduralKnowledgeService.getProceduresForQuestion === 'function')
      ? window.ProceduralKnowledgeService.getProceduresForQuestion(q.id)
      : [];
    const primaryProc = procRecords && procRecords.length > 0 && procRecords[0].procedure
      ? procRecords[0].procedure
      : null;

    const imgHtml = q.image ? `<div class="my-4"><img src="${escapeHtml(q.image)}" alt="题目配图"></div>` : '';

    let optionsHtml = '';
    if (Array.isArray(q.options) && q.options.length > 0) {
      optionsHtml = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6" style="font-size:${scale.optPx}px; line-height:1.55;">
          ${q.options.map((opt, idx) => {
            const wideCls = (typeof getOptionLayoutClass === 'function' && getOptionLayoutClass(opt)) ? 'sm:col-span-2' : '';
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

    // Parse analysis / detail / point cleanly
    const parsed = typeof window.parseQuestionAnalysisDetail === 'function'
      ? window.parseQuestionAnalysisDetail(q)
      : { analysis: q.analysis || '', detail: q.detail || '', point: '' };

    let revealHtml = '';
    if (spState.revealLevel >= 1) {
      const fullExplainHtml = spState.revealLevel >= 2 ? `
        ${parsed.analysis ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-300' : 'border-black/5 text-[#424245]'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【思路分析】</b>${formatMathHtml(parsed.analysis)}</div>` : ''}
        ${parsed.detail && parsed.detail !== '略' ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-200' : 'border-black/5 text-[#1D1D1F]'} leading-relaxed"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【规范详解】</b>${formatMathHtml(parsed.detail)}</div>` : ''}
        ${parsed.point ? `<div class="pt-3 border-t ${isDark ? 'border-white/10 text-zinc-300' : 'border-black/5 text-[#6E6E73]'}"><b class="${isDark ? 'text-white' : 'text-[#1D1D1F]'}">【方法点睛】</b>${formatMathHtml(parsed.point)}</div>` : ''}
      ` : '';

      revealHtml = `
        <div class="spotlight-reveal-box mt-7 p-5 sm:p-6 rounded-2xl space-y-3 transition-all" style="font-size:${scale.ansPx}px; line-height:1.7;">
          <div class="flex items-center flex-wrap gap-2 font-bold">
            <span class="w-2 h-2 rounded-full ${isDark ? 'bg-[#64D2FF]' : 'bg-[#0071E3]'}"></span>
            <span>参考答案：</span>
            <span class="${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'} font-bold">${formatMathHtml(q.answer)}</span>
          </div>
          ${fullExplainHtml}
        </div>
      `;
    }

    const revealBtnLabel =
      spState.revealLevel === 0 ? '显示参考答案 (Space)' :
      spState.revealLevel === 1 ? '展开完整解析 (Space)' : '收起答案解析';

    modal.innerHTML = `
      <!-- Top Floating Control Bar -->
      <header class="spotlight-topbar border-b px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div class="flex items-center flex-wrap gap-2 min-w-0">
          <span class="px-3 py-1 rounded-full text-xs font-semibold ${isDark ? 'bg-white/10 text-white' : 'bg-[#E8F2FF] text-[#0071E3]'}">
            第 ${pos} / ${total} 题
          </span>
          <span class="px-2.5 py-0.5 rounded-md text-xs font-medium ${isDark ? 'bg-white/5 text-zinc-300' : 'bg-black/5 text-[#6E6E73]'}">${escapeHtml(q.typeName)} · ${escapeHtml(q.difficulty)}</span>
          <span class="hidden md:inline text-xs ${isDark ? 'text-zinc-400' : 'text-[#86868B]'} truncate max-w-xs">${escapeHtml(chapText)}${kpText ? ' · ' + escapeHtml(kpText) : ''}</span>
        </div>

        <div class="flex items-center flex-wrap gap-2">
          <!-- Whiteboard / Blackboard Switch -->
          <div class="inline-flex rounded-full p-0.5 ${isDark ? 'bg-white/10' : 'bg-black/[0.06]'} text-xs">
            <button type="button" id="spThemeLight" class="px-3 py-1 rounded-full font-medium transition ${!isDark ? 'bg-white text-[#1D1D1F] shadow-sm' : 'text-zinc-300 hover:text-white'}">☀️ 明亮白板</button>
            <button type="button" id="spThemeDark" class="px-3 py-1 rounded-full font-medium transition ${isDark ? 'bg-[#2C303A] text-white shadow-sm' : 'text-[#6E6E73] hover:text-[#1D1D1F]'}">🌙 深色黑板</button>
          </div>

          <!-- Font Size Controls -->
          <div class="inline-flex items-center rounded-full px-1 py-0.5 ${isDark ? 'bg-white/10 text-zinc-200' : 'bg-black/[0.06] text-[#1D1D1F]'} text-xs">
            <button type="button" id="spFontDec" class="px-2 py-0.5 rounded-full hover:bg-black/10 disabled:opacity-30 font-semibold" ${spState.scaleIdx <= 0 ? 'disabled' : ''} title="缩小字号">A-</button>
            <span class="px-1.5 text-[11px] opacity-75 select-none">${scale.label}</span>
            <button type="button" id="spFontInc" class="px-2 py-0.5 rounded-full hover:bg-black/10 disabled:opacity-30 font-semibold" ${spState.scaleIdx >= FONT_SCALES.length - 1 ? 'disabled' : ''} title="放大字号">A+</button>
          </div>

          <!-- Add/Remove Basket inside Spotlight -->
          <button type="button" id="spToggleBasket" class="px-3 py-1 rounded-full text-xs font-semibold transition ${isInBasket ? (isDark ? 'bg-[#0A84FF]/25 text-[#64D2FF] border border-[#0A84FF]/40' : 'bg-[#E8F2FF] text-[#0071E3]') : (isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-black/[0.06] text-[#1D1D1F] hover:bg-black/10')}">
            ${isInBasket ? '✓ 已在试题篮' : '+ 加入试题篮'}
          </button>

          <button type="button" id="spCloseBtn" class="px-3 py-1 rounded-full text-xs font-semibold ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} transition" title="退出投屏 (Esc)">
            退出 Esc
          </button>
        </div>
      </header>

      <!-- Center Presentation Stage -->
      <div class="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-10 flex flex-col items-center">
        <div class="spotlight-stage-card w-full max-w-4xl rounded-[22px] p-6 sm:p-10 my-auto transition-all">
          <div class="font-normal tracking-normal" style="font-size:${scale.stemPx}px; line-height:1.78;">
            <span class="font-bold mr-2 ${isDark ? 'text-[#64D2FF]' : 'text-[#0071E3]'}">${pos}.</span>
            <span>${typeof formatMathHtml === 'function' ? formatMathHtml(q.stem) : escapeHtml(q.stem)}</span>
          </div>
          ${imgHtml}
          ${optionsHtml}
          ${revealHtml}
        </div>
      </div>

      <!-- Bottom Floating Dock -->
      <footer class="spotlight-dock border-t px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <button type="button" id="spPrevBtn" class="px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} disabled:opacity-30" ${spState.currentIndex <= 0 ? 'disabled' : ''}>
          &larr; 上一题
        </button>

        <div class="flex items-center flex-wrap justify-center gap-2.5">
          <button type="button" id="spRevealBtn" class="btn-primary px-6 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-md transition">
            ${revealBtnLabel}
          </button>

          ${primaryProc ? `
            <button type="button" id="spOpenProcDemo" class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${isDark ? 'bg-[#0A84FF]/20 text-[#64D2FF] border border-[#0A84FF]/40 hover:bg-[#0A84FF]/30' : 'bg-[#F2F7FF] text-[#0071E3] border border-[#C7E0FF] hover:bg-[#E8F2FF]'}" data-proc-id="${escapeHtml(primaryProc.id)}">
              <span>⚡ 动态演算白板 (${escapeHtml(primaryProc.id)})</span>
            </button>
          ` : ''}
        </div>

        <button type="button" id="spNextBtn" class="px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]'} disabled:opacity-30" ${spState.currentIndex >= total - 1 ? 'disabled' : ''}>
          下一题 &rarr;
        </button>
      </footer>
    `;

    // Bind events inside Spotlight
    modal.querySelector('#spCloseBtn')?.addEventListener('click', close);
    modal.querySelector('#spThemeLight')?.addEventListener('click', () => toggleTheme('light'));
    modal.querySelector('#spThemeDark')?.addEventListener('click', () => toggleTheme('dark'));
    modal.querySelector('#spFontDec')?.addEventListener('click', () => adjustScale(-1));
    modal.querySelector('#spFontInc')?.addEventListener('click', () => adjustScale(1));
    modal.querySelector('#spPrevBtn')?.addEventListener('click', () => stepQuestion(-1));
    modal.querySelector('#spNextBtn')?.addEventListener('click', () => stepQuestion(1));
    modal.querySelector('#spRevealBtn')?.addEventListener('click', cycleReveal);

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

    modal.querySelectorAll('.spotlight-option-item').forEach(optBtn => {
      optBtn.addEventListener('click', () => {
        const idx = parseInt(optBtn.getAttribute('data-opt-idx'), 10);
        spState.pickedOptionIdx = spState.pickedOptionIdx === idx ? -1 : idx;
        renderSpotlight();
      });
    });

    if (typeof renderMath === 'function') {
      renderMath();
    }
  }

  // Global keyboard shortcuts while Spotlight is active
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', (e) => {
      if (!spState.isOpen) return;
      // Yield Esc to image lightbox if lightbox is currently open above Spotlight
      const lb = document.getElementById('imageLightboxModal');
      if (lb && !lb.classList.contains('hidden')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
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
      } else if (e.key === '=' || e.key === '+') {
        adjustScale(1);
      } else if (e.key === '-') {
        adjustScale(-1);
      }
    });
  }

  window.ClassroomSpotlight = {
    open,
    close,
    isOpen: () => spState.isOpen
  };
})();
