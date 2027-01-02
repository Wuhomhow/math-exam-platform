function updateMobileCatalogBadge() {
  const badge = document.getElementById('mobileActiveChapterBadge');
  if (!badge) return;
  if (!state.chapterFilter || state.chapterFilter === 'all') {
    badge.textContent = '全部试题';
  } else if (state.chapterFilter.startsWith('chapgroup:')) {
    const grp = window._bankChapterGroupMap && window._bankChapterGroupMap.get(state.chapterFilter);
    badge.textContent = grp ? grp.title.slice(0, 10) : '整章筛选';
  } else if (state.chapterFilter.startsWith('kp:')) {
    const node = window.GraphData && window.GraphData.getNode(state.chapterFilter.slice(3));
    badge.textContent = node ? node.name.slice(0, 10) : '知识点';
  } else if (state.chapterFilter.startsWith('proc:')) {
    const col = window.ProceduralKnowledgeService && window.ProceduralKnowledgeService.getQuestionCollectionByProcedure(state.chapterFilter.slice(5));
    badge.textContent = (col && col.procedure) ? col.procedure.name.slice(0, 10) : '程序性专题';
  } else if (state.chapterFilter.startsWith('section:')) {
    const found = window.CurriculumCatalogService && window.CurriculumCatalogService.getSectionById(state.chapterFilter.slice(8));
    badge.textContent = found ? found.section.title.slice(0, 10) : '标准小节';
  } else if (state.chapterFilter.startsWith('custom:')) {
    const paper = typeof getCustomPaperById === 'function' ? getCustomPaperById(state.chapterFilter.slice(7)) : null;
    badge.textContent = paper ? paper.title.slice(0, 8) : '成品试卷';
  } else {
    badge.textContent = state.chapterFilter.replace(/^(?:六年级|小学六年级|初一|初二|初三|高一|高二|高三)?\s*(?:上册|下册)?\s*[0-9.]*\s*/, '').slice(0, 8);
  }
}

function syncUiToState(options = {}) {
  const isEnSub = typeof isEnglishSubject === 'function' && isEnglishSubject();
  if (isEnSub) {
    if (window.EnglishBank) {
      if (typeof window.EnglishBank.buildCatalogTree === 'function') window.EnglishBank.buildCatalogTree();
      if (typeof window.EnglishBank.syncFilterToolbar === 'function') window.EnglishBank.syncFilterToolbar();
    }
    const curPaperViewMode = state.englishPaperViewMode;
    const curIsDouble = state.englishIsDoubleColumn;
    const curPaperOrderMode = state.englishPaperOrderMode;
    const studentBtn = document.getElementById('viewModeStudent');
    const teacherBtn = document.getElementById('viewModeTeacher');
    if (studentBtn && teacherBtn) {
      const isTeacher = curPaperViewMode === 'teacher';
      studentBtn.classList.toggle('is-active', !isTeacher);
      teacherBtn.classList.toggle('is-active', isTeacher);
    }
    const singleBtn = document.getElementById('colSingleBtn');
    const doubleBtn = document.getElementById('colDoubleBtn');
    if (singleBtn && doubleBtn) {
      singleBtn.classList.toggle('is-active', !curIsDouble);
      doubleBtn.classList.toggle('is-active', curIsDouble);
    }
    document.querySelectorAll('.paper-order-mode-btn').forEach(btn => {
      const mode = btn.getAttribute('data-order-mode');
      btn.classList.toggle('is-active', mode === curPaperOrderMode);
    });
    return;
  }

  const activeChapter = state.chapterFilter || 'all';

  // Auto-align sidebar grade pill only when explicitly requested (e.g. external jump to a chapter/KP)
  if (options && options.alignSidebarGrade && !String(state.sidebarSearch || '').trim() && state.sidebarGrade && state.sidebarGrade !== 'all') {
    let targetGrade = null;
    if (activeChapter.startsWith('chapgroup:') && window._bankChapterGroupMap) {
      const grp = window._bankChapterGroupMap.get(activeChapter);
      if (grp && grp.grade) targetGrade = grp.grade;
    } else if (activeChapter.startsWith('kp:') && window.GraphData) {
      const node = window.GraphData.getNode(activeChapter.slice(3));
      const rawGrade = node && Array.isArray(node.grade) && node.grade[0];
      const gMap = { '六年级': '六年级', '七年级': '初一', '八年级': '初二', '九年级': '初三' };
      if (rawGrade) targetGrade = gMap[rawGrade] || rawGrade;
    }
    if (targetGrade && targetGrade !== state.sidebarGrade && typeof buildChapterNavigation === 'function') {
      state.sidebarGrade = targetGrade;
      buildChapterNavigation();
    }
  }

  updateMobileCatalogBadge();

  // 1. Chapter tree active state, whole-chapter highlight & grade pills
  document.querySelectorAll('.chapter-tree-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-chapter') === activeChapter;
    btn.classList.toggle('is-active', isAct);
  });
  document.querySelectorAll('.nav-chapter-group-card').forEach(card => {
    const gKey = card.getAttribute('data-group-key');
    card.classList.toggle('is-group-selected', gKey === activeChapter);
  });
  document.querySelectorAll('.bank-grade-pill').forEach(pill => {
    const g = pill.getAttribute('data-bank-grade');
    pill.classList.toggle('is-active', !String(state.sidebarSearch || '').trim() && g === (state.sidebarGrade || '初一'));
  });

  // 1.5 Sidebar search input & clear button
  const catSearchEl = document.getElementById('bankCatalogSearchInput');
  const targetSidebarVal = state.sidebarSearch || '';
  if (catSearchEl && document.activeElement !== catSearchEl && catSearchEl.value !== targetSidebarVal) {
    if (!targetSidebarVal || catSearchEl.value.trim() !== targetSidebarVal.trim()) {
      catSearchEl.value = targetSidebarVal;
    }
  }
  document.getElementById('btnClearBankCatalogSearch')?.classList.toggle('hidden', !(catSearchEl ? catSearchEl.value : targetSidebarVal));

  // 2. Type filter buttons
  document.querySelectorAll('#typeFilters .filter-type-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-type') === state.typeFilter;
    btn.classList.toggle('is-active', isAct);
  });

  // 2.5 Pedagogy filter buttons
  document.querySelectorAll('.filter-pedagogy-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-pedagogy') === (state.pedagogyFilter || 'all');
    btn.classList.toggle('is-active', isAct);
  });

  // 3. Diff filter buttons
  document.querySelectorAll('.filter-diff-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-diff') === state.diffFilter;
    btn.classList.toggle('is-active', isAct);
  });

  // 4. Search input & clear button & page analysis label
  const searchEl = document.getElementById('searchInput');
  const targetSearchVal = state.searchKeyword || '';
  if (searchEl && document.activeElement !== searchEl && searchEl.value !== targetSearchVal) {
    if (!targetSearchVal || searchEl.value.trim() !== targetSearchVal.trim()) {
      searchEl.value = targetSearchVal;
    }
  }
  document.getElementById('btnClearSearchInput')?.classList.toggle('hidden', !(searchEl ? searchEl.value : targetSearchVal));

  const toggleAnalysisTextEl = document.getElementById('togglePageAnalysisText');
  if (toggleAnalysisTextEl) {
    toggleAnalysisTextEl.textContent = state.pageAnalysisExpanded ? '收起本页解析' : '展开本页解析';
  }

  // 5. Paper view mode (subject-aware)
  const curPaperViewMode = isEnSub ? state.englishPaperViewMode : state.paperViewMode;
  const curIsDouble = isEnSub ? state.englishIsDoubleColumn : state.isDoubleColumn;
  const curPaperOrderMode = isEnSub ? state.englishPaperOrderMode : state.paperOrderMode;

  const studentBtn = document.getElementById('viewModeStudent');
  const teacherBtn = document.getElementById('viewModeTeacher');
  if (studentBtn && teacherBtn) {
    const isTeacher = curPaperViewMode === 'teacher';
    studentBtn.classList.toggle('is-active', !isTeacher);
    teacherBtn.classList.toggle('is-active', isTeacher);
  }
  const teacherToggle = document.getElementById('toggleTeacherMode');
  if (teacherToggle) {
    teacherToggle.checked = curPaperViewMode === 'teacher';
  }

  // 6. Paper layout mode
  const layoutSingle = document.getElementById('btnLayoutSingle');
  const layoutDouble = document.getElementById('btnLayoutDouble');
  if (layoutSingle && layoutDouble) {
    layoutSingle.classList.toggle('is-active', !curIsDouble);
    layoutDouble.classList.toggle('is-active', Boolean(curIsDouble));
  }

  // 7. Paper order mode & KP visibility toggle
  const normOrderMode = (curPaperOrderMode === 'type' || curPaperOrderMode === 'kp') ? curPaperOrderMode : 'added';
  document.getElementById('btnOrderByAdded')?.classList.toggle('is-active', normOrderMode === 'added');
  document.getElementById('btnOrderByType')?.classList.toggle('is-active', normOrderMode === 'type');
  document.getElementById('btnOrderByKp')?.classList.toggle('is-active', normOrderMode === 'kp');

  document.getElementById('btnDrawerOrderByAdded')?.classList.toggle('is-active', normOrderMode === 'added');
  document.getElementById('btnDrawerOrderByType')?.classList.toggle('is-active', normOrderMode === 'type');
  document.getElementById('btnDrawerOrderByKp')?.classList.toggle('is-active', normOrderMode === 'kp');

  const showKpToggle = document.getElementById('toggleShowPaperKp');
  if (showKpToggle && typeof window.isPaperKpVisible === 'function') {
    showKpToggle.checked = window.isPaperKpVisible(normOrderMode, isEnSub ? 'english' : 'math');
  }
  const bindingToggle = document.getElementById('togglePaperBindingLine');
  if (bindingToggle) {
    bindingToggle.checked = Boolean(state.showBindingLine);
  }
}

// ==========================================
// 1. 自动清除旧弹窗（彻底根治共存问题）
// ==========================================
function purgeOldModals() {
  const oldModalIds = ['quickGuideModal', 'onboardingModal', 'onboardingCard', 'guideModalCard'];
  oldModalIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });
}
purgeOldModals();

// ==========================================
// 2. 极简“手把手”聚光灯漫游引擎 (言简意赅)
// ==========================================
class HandInHandTour {
  constructor() {
    this.currentStep = 0;
    this.trackingRaf = null;
    this.steps = [
      {
        target: '#subjectSwitcher',
        title: '1. 切换学科',
        desc: '一键切换数学、物理、英语，各科试题篮独立保存。',
        actionBefore: () => {
          switchView('bank');
          closeDrawerGlobal();
        }
      },
      {
        target: '#typeFilters',
        title: '2. 筛选题目',
        desc: '按目录、题型或难度找题，也支持一键智能组卷。',
        actionBefore: () => {
          switchView('bank');
          closeDrawerGlobal();
        }
      },
      {
        target: '#btnSelectAll',
        title: '3. 加入试题篮',
        desc: '单题加入试题篮，或一键全选本页。',
        actionBefore: () => {
          switchView('bank');
          closeDrawerGlobal();
        }
      },
      {
        target: '#btnOpenBasket',
        title: '4. 查看试题篮',
        desc: '拖拽调整题序，或删减已选题目。',
        actionBefore: () => {
          switchView('bank');
          closeDrawerGlobal();
        }
      },
      {
        target: '#btnDrawerGoPaper',
        title: '5. 排版预览',
        desc: '进入 A4 试卷预览，调整版式与标题。',
        actionBefore: () => {
          switchView('bank');
          openDrawerGlobal();
        }
      },
      {
        target: '#paperExportSplitGroup',
        title: '6. 导出与打印',
        desc: '一键导出 PDF 或 Word，也支持直接打印与整卷截图。',
        actionBefore: () => {
          closeDrawerGlobal();
          switchView('paper');
        }
      }
    ];

    this.createDom();
    this.bindEvents();
  }

  createDom() {
    this.spotlight = document.createElement('div');
    this.spotlight.id = 'tourSpotlight';
    this.spotlight.style.cssText = `
      position: fixed;
      z-index: 9998;
      border-radius: 8px;
      box-shadow: 0 0 0 9999px rgba(15, 23, 42, 0.65);
      border: 2px solid var(--color-primary, #0071E3);
      pointer-events: none;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      display: none;
      box-sizing: border-box;
    `;

    this.popover = document.createElement('div');
    this.popover.id = 'tourPopover';
    this.popover.style.cssText = `
      position: fixed;
      z-index: 9999;
      background: var(--color-card-bg, #FFFFFF);
      border: 1px solid var(--color-border, #E2E8F0);
      border-radius: 12px;
      box-shadow: 0 10px 20px -5px rgba(15, 23, 42, 0.15);
      padding: 14px 16px;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      display: none;
      font-family: system-ui, -apple-system, sans-serif;
      box-sizing: border-box;
    `;

    document.body.appendChild(this.spotlight);
    document.body.appendChild(this.popover);
  }

  bindEvents() {
    const handleRealign = () => {
      if (this.spotlight.style.display === 'block') {
        this.positionToTarget();
      }
    };

    window.addEventListener('resize', handleRealign);
    window.addEventListener('scroll', handleRealign, { passive: true });

    // Listen to scroll inside basket drawer if present
    const drawerList = document.getElementById('basketItemsList');
    if (drawerList) {
      drawerList.addEventListener('scroll', handleRealign, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
      if (this.spotlight.style.display === 'block') {
        if (e.key === 'Escape') this.stop();
        if (e.key === 'ArrowRight') this.next();
        if (e.key === 'ArrowLeft') this.prev();
      }
    });
  }

  start() {
    purgeOldModals();
    this.currentStep = 0;
    this.showStep();
  }

  stop() {
    if (this.trackingRaf) {
      cancelAnimationFrame(this.trackingRaf);
      this.trackingRaf = null;
    }
    this.spotlight.style.display = 'none';
    this.popover.style.display = 'none';
    try {
      localStorage.setItem('math_exam_tour_done', 'true');
    } catch (error) {
      // Ignore storage errors in restricted/incognito environments.
    }
  }

  next() {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
      this.showStep();
    } else {
      this.stop();
    }
  }

  prev() {
    if (this.currentStep > 0) {
      this.currentStep--;
      this.showStep();
    }
  }

  startTracking(targetEl, durationMs = 650) {
    if (this.trackingRaf) {
      cancelAnimationFrame(this.trackingRaf);
    }
    const startTime = performance.now();
    const frame = (now) => {
      this.positionToTarget(targetEl);
      if (now - startTime < durationMs && this.spotlight.style.display === 'block') {
        this.trackingRaf = requestAnimationFrame(frame);
      } else {
        this.trackingRaf = null;
        this.positionToTarget(targetEl);
      }
    };
    this.trackingRaf = requestAnimationFrame(frame);
  }

  showStep() {
    purgeOldModals();
    const step = this.steps[this.currentStep];
    if (step.actionBefore) {
      step.actionBefore();
    }

    // Wait slightly for DOM visibility & drawer transition to begin
    const isDrawerTarget = step.target === '#btnDrawerGoPaper';
    const initDelay = isDrawerTarget ? 180 : 100;

    setTimeout(() => {
      const el = document.querySelector(step.target);
      if (!el) {
        if (this.currentStep < this.steps.length - 1) this.next();
        return;
      }

      // Smooth scroll if element is outside comfortable viewport
      if (!isDrawerTarget) {
        const rect = el.getBoundingClientRect();
        const inView = rect.top >= 60 && rect.bottom <= (window.innerHeight - 60);
        if (!inView) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }

      this.spotlight.style.display = 'block';
      this.popover.style.display = 'block';

      // Start continuous RAF tracking while transitions/scrolls occur
      this.startTracking(el, isDrawerTarget ? 500 : 650);

      const isLast = this.currentStep === this.steps.length - 1;
      this.popover.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
          <span style="font-size: 11px; font-weight: 700; color: var(--color-primary, #0071E3);">${this.currentStep + 1} / ${this.steps.length}</span>
          <button id="tourBtnClose" style="background: transparent; border: none; font-size: 15px; color: var(--color-text-muted, #94A3B8); cursor: pointer; padding: 2px 4px; line-height: 1;">✕</button>
        </div>
        <h4 style="font-size: 14px; font-weight: 700; color: var(--color-text-main, #1E293B); margin: 0 0 4px 0;">${step.title}</h4>
        <p style="font-size: 12px; color: var(--color-text-secondary, #64748B); line-height: 1.45; margin: 0 0 12px 0;">${step.desc}</p>
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <button id="tourBtnSkip" style="font-size: 11px; color: var(--color-text-secondary, #64748B); background: transparent; border: none; cursor: pointer; padding: 2px 4px;">跳过</button>
          <div style="display: flex; gap: 6px;">
            ${this.currentStep > 0 ? '<button id="tourBtnPrev" style="padding: 4px 10px; font-size: 11px; color: var(--color-text-main, #1E293B); background: var(--color-card-bg, #FFFFFF); border: 1px solid var(--color-border, #E2E8F0); border-radius: 6px; cursor: pointer;">上一步</button>' : ''}
            <button id="tourBtnNext" style="padding: 4px 12px; font-size: 11px; font-weight: 600; color: #ffffff; background: var(--color-primary, #0071E3); border-radius: 6px; border: 1px solid var(--color-primary, #0071E3); cursor: pointer;">
              ${isLast ? '完成' : '下一步'}
            </button>
          </div>
        </div>
      `;

      document.getElementById('tourBtnClose').onclick = () => this.stop();
      document.getElementById('tourBtnSkip').onclick = () => this.stop();
      document.getElementById('tourBtnNext').onclick = () => this.next();
      const prevBtn = document.getElementById('tourBtnPrev');
      if (prevBtn) prevBtn.onclick = () => this.prev();
    }, initDelay);
  }

  positionToTarget(targetEl) {
    const el = targetEl || document.querySelector(this.steps[this.currentStep]?.target);
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const isMobile = window.innerWidth < 640;
    const pad = isMobile ? 4 : 6;

    // Viewport-safe coordinates for spotlight
    const spotLeft = Math.max(0, rect.left - pad);
    const spotTop = Math.max(0, rect.top - pad);
    const maxAllowedWidth = window.innerWidth - spotLeft;
    const spotWidth = Math.min(maxAllowedWidth, rect.width + pad * 2);
    const spotHeight = rect.height + pad * 2;

    this.spotlight.style.top = `${spotTop}px`;
    this.spotlight.style.left = `${spotLeft}px`;
    this.spotlight.style.width = `${Math.max(20, spotWidth)}px`;
    this.spotlight.style.height = `${Math.max(20, spotHeight)}px`;

    // Smart Popover Positioning: avoid covering the target on small screens
    if (isMobile) {
      this.popover.style.width = 'auto';
      this.popover.style.left = '12px';
      this.popover.style.right = '12px';

      // If target center is in lower half of screen, popover goes to TOP
      const targetCenterY = rect.top + rect.height / 2;
      const isInLowerHalf = targetCenterY > (window.innerHeight / 2);

      if (isInLowerHalf) {
        this.popover.style.top = '16px';
        this.popover.style.bottom = 'auto';
      } else {
        this.popover.style.top = 'auto';
        this.popover.style.bottom = '16px';
      }
    } else {
      const popWidth = 280;
      const popHeight = 130;
      let top = rect.bottom + 10;
      let left = rect.left + (rect.width / 2) - (popWidth / 2);

      if (top + popHeight > window.innerHeight - 10) {
        top = Math.max(10, rect.top - popHeight - 10);
      }
      if (left + popWidth > window.innerWidth - 14) {
        left = window.innerWidth - popWidth - 14;
      }
      if (left < 14) {
        left = 14;
      }

      this.popover.style.width = `${popWidth}px`;
      this.popover.style.left = `${left}px`;
      this.popover.style.top = `${top}px`;
      this.popover.style.bottom = 'auto';
      this.popover.style.right = 'auto';
    }
  }
}

let tourInstance = null;
let drawerTriggerEl = null;
function openDrawerGlobal() {
  const drawer = document.getElementById('basketDrawer');
  const overlay = document.getElementById('basketDrawerOverlay');
  if (drawer && overlay) {
    drawerTriggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (state.currentView === 'vocab' && 'speechSynthesis' in window) {
      try { speechSynthesis.cancel(); } catch (e) {}
    }
    drawer.classList.remove('translate-x-full');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open');
    overlay.classList.remove('hidden');
    renderBasketDrawer();
    requestAnimationFrame(() => drawer.querySelector('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')?.focus());
  }
}
function closeDrawerGlobal() {
  const drawer = document.getElementById('basketDrawer');
  const overlay = document.getElementById('basketDrawerOverlay');
  if (drawer && overlay) {
    drawer.classList.add('translate-x-full');
    drawer.setAttribute('inert', '');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.classList.remove('is-open');
    overlay.classList.add('hidden');
    drawerTriggerEl?.focus?.();
    drawerTriggerEl = null;
  }
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.getElementById('basketDrawer')?.classList.contains('is-open')) {
    closeDrawerGlobal();
  }
});

// ==========================================
// 3. 核心交互事件绑定
// ==========================================
function initEvents() {
  document.getElementById('btnToggleReadingMode')?.addEventListener('click', (event) => {
    const view = document.getElementById('viewPaperPreview');
    if (!view) return;
    const active = view.classList.toggle('is-reading-mode');
    event.currentTarget.setAttribute('aria-pressed', String(active));
    event.currentTarget.textContent = active ? '退出阅读模式' : '阅读模式';
  });
  // Mobile Catalog Toggle
  const catalogToggle = document.getElementById('catalogHeaderToggle');
  const catalogBody = document.getElementById('catalogBodyContainer');
  const catalogChevron = document.getElementById('mobileCatalogChevron');

  if (catalogToggle && catalogBody) {
    catalogToggle.addEventListener('click', (e) => {
      if (window.innerWidth >= 1024) return; // PC is always expanded
      const isOpen = catalogBody.classList.toggle('is-open');
      if (catalogChevron) {
        catalogChevron.classList.toggle('-rotate-90', !isOpen);
      }
    });
  }
  // 仅当用户实际按住并拖拽解答题答题框时，才按未缩放的真实高度保存，避免缩放/点击/跨页拆分污染高度
  let activeResizeAnswerBox = null;
  let activeResizeStartH = 0;
  document.addEventListener('pointerdown', (e) => {
    const box = e.target && e.target.closest ? e.target.closest('.answer-space-resizable') : null;
    if (box) {
      activeResizeAnswerBox = box;
      activeResizeStartH = box.offsetHeight;
    } else {
      activeResizeAnswerBox = null;
    }
  });
  document.addEventListener('pointerup', () => {
    if (!activeResizeAnswerBox) return;
    const box = activeResizeAnswerBox;
    const startH = activeResizeStartH;
    activeResizeAnswerBox = null;

    const endH = box.offsetHeight;
    if (Math.abs(endH - startH) < 2) return;

    const id = box.getAttribute('data-question-id');
    const splitLeftover = parseFloat(box.dataset.splitLeftover || '0') || 0;
    const rawTotalPx = Math.round(endH + splitLeftover);
    // 按 Word 空行（每行 340 twips ≈ 22.7px，存储基准 24px/行）整行吸附，避免重渲染时 5.5% 高度跳变
    const blankLines = Math.max(3, Math.min(25, Math.round(rawTotalPx / 22.7)));
    const snappedPx = Math.round(blankLines * 22.7);
    const storedRaw = Math.min(600, Math.max(72, blankLines * 24));
    if (id) {
      box.dataset.fullHeight = String(snappedPx);
      if (splitLeftover <= 0) {
        box.style.height = `${snappedPx}px`;
      }
      if (state.answerSpaceHeights[id] !== storedRaw) {
        state.answerSpaceHeights[id] = storedRaw;
        saveAnswerSpaceHeights();
        if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
          window.MyPapersModule.syncSaveButtonState();
        }
      }
      if (window.PaperWordPaginator && typeof window.PaperWordPaginator.scheduleRepaginate === 'function') {
        window.PaperWordPaginator.scheduleRepaginate(60);
      }
    }
  });

  // Subject Switcher (数学 | 物理 | 英语)
  document.getElementById('btnSubjectMath')?.addEventListener('click', () => {
    if (typeof window.switchSubject === 'function') window.switchSubject('math');
  });
  document.getElementById('btnSubjectPhysics')?.addEventListener('click', () => {
    if (typeof window.switchSubject === 'function') window.switchSubject('physics');
  });
  document.getElementById('btnSubjectEnglish')?.addEventListener('click', () => {
    if (typeof window.switchSubject === 'function') window.switchSubject('english');
  });

  // Navigation
  document.getElementById('navBankBtn')?.addEventListener('click', () => switchView('bank'));
  document.getElementById('navGraphBtn')?.addEventListener('click', () => switchView('graph'));
  document.getElementById('navProceduralBtn')?.addEventListener('click', () => switchView('procedural'));
  document.getElementById('navVocabBtn')?.addEventListener('click', () => switchView('vocab'));
  document.getElementById('navPaperBtn')?.addEventListener('click', () => switchView('myPapers'));

  document.getElementById('mobileNavBank')?.addEventListener('click', () => switchView('bank'));
  document.getElementById('mobileNavGraph')?.addEventListener('click', () => switchView('graph'));
  document.getElementById('mobileNavProcedural')?.addEventListener('click', () => switchView('procedural'));
  document.getElementById('mobileNavVocab')?.addEventListener('click', () => switchView('vocab'));
  document.getElementById('mobileNavPaper')?.addEventListener('click', () => switchView('myPapers'));

  // 返回按钮 & 保存组卷按钮
  document.getElementById('btnBackToMyPapers')?.addEventListener('click', () => switchView('myPapers'));
  document.getElementById('btnSavePaperToolbar')?.addEventListener('click', () => {
    if (window.MyPapersModule) window.MyPapersModule.openSavePaperModal({ mode: 'save' });
  });
  document.getElementById('btnSavePaperDrawer')?.addEventListener('click', () => {
    closeDrawerGlobal();
    if (window.MyPapersModule) window.MyPapersModule.openSavePaperModal({ mode: 'save' });
  });

  // Drawer Open/Close
  document.getElementById('btnOpenBasket')?.addEventListener('click', openDrawerGlobal);
  document.getElementById('btnCloseBasket')?.addEventListener('click', closeDrawerGlobal);
  document.getElementById('basketDrawerOverlay')?.addEventListener('click', closeDrawerGlobal);
  document.getElementById('btnDrawerGoPaper')?.addEventListener('click', () => {
    closeDrawerGlobal();
    switchView('paper');
  });

  // Clear Basket (subject-aware with 1-click Undo Toast, also resets stale paper title/active paper)
  const clearBasket = () => {
    const isEn = typeof isEnglishSubject === 'function' && isEnglishSubject();
    const activeSet = isEn ? state.englishSelectedIds : state.selectedIds;
    const unit = isEn ? '个题组' : '题';
    if (activeSet.size === 0) {
      showToast('试题篮当前为空', 'info');
      return;
    }
    const prevIds = [...activeSet];
    const prevMeta = isEn
      ? {
          activePaperId: state.englishActivePaperId,
          title: state.englishPaperTitle,
          subtitle: state.englishPaperSubtitle,
          manualKeys: state.englishKpManualOrderKeys instanceof Set ? [...state.englishKpManualOrderKeys] : []
        }
      : {
          activePaperId: state.activePaperId,
          activeAbConfig: state.activeAbConfig ? JSON.parse(JSON.stringify(state.activeAbConfig)) : null,
          title: state.paperTitle,
          subtitle: state.paperSubtitle,
          manualKeys: state.kpManualOrderKeys instanceof Set ? [...state.kpManualOrderKeys] : []
        };
    activeSet.clear();
    if (isEn) {
      state.englishActivePaperId = null;
      state.englishPaperTitle = '';
      state.englishPaperSubtitle = '';
      if (state.englishKpManualOrderKeys instanceof Set) state.englishKpManualOrderKeys.clear();
    } else {
      state.activePaperId = null;
      state.activeAbConfig = null;
      if (typeof window.saveActiveAbConfigToStorage === 'function') window.saveActiveAbConfigToStorage();
      state.paperTitle = '';
      state.paperSubtitle = '';
      if (state.kpManualOrderKeys instanceof Set) state.kpManualOrderKeys.clear();
    }
    saveUiPreferences();
    updateStats();
    renderQuestionList();
    renderBasketDrawer();
    if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
      window.MyPapersModule.syncSaveButtonState();
    }
    if (state.currentView === 'paper') renderPaper();
    showToast(`已清空试题篮（共 ${prevIds.length} ${unit}）`, 'info', {
      actionText: '撤销',
      duration: 5000,
      onAction: () => {
        if (isEn) {
          state.englishSelectedIds = new Set(prevIds);
          state.englishActivePaperId = prevMeta.activePaperId;
          state.englishPaperTitle = prevMeta.title;
          state.englishPaperSubtitle = prevMeta.subtitle;
          state.englishKpManualOrderKeys = new Set(prevMeta.manualKeys);
        } else {
          state.selectedIds = new Set(prevIds);
          state.activePaperId = prevMeta.activePaperId;
          state.activeAbConfig = prevMeta.activeAbConfig || null;
          if (typeof window.saveActiveAbConfigToStorage === 'function') window.saveActiveAbConfigToStorage();
          state.paperTitle = prevMeta.title;
          state.paperSubtitle = prevMeta.subtitle;
          state.kpManualOrderKeys = new Set(prevMeta.manualKeys);
        }
        saveUiPreferences();
        updateStats({ bump: true });
        renderQuestionList();
        renderBasketDrawer();
        if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
          window.MyPapersModule.syncSaveButtonState();
        }
        if (state.currentView === 'paper') renderPaper();
        showToast(`已恢复 ${prevIds.length} ${unit}`, 'success');
      }
    });
  };
  document.getElementById('btnClearBasket')?.addEventListener('click', clearBasket);
  document.getElementById('btnClearBasketDrawer')?.addEventListener('click', clearBasket);

  // Chapter & Sidebar Catalog Filter (Event Delegation)
  function applyChapterFilter(chapVal) {
    state.chapterFilter = chapVal;
    state.pedagogyFilter = 'all';
    state.currentPage = 1;
    saveUiPreferences();
    updateMobileCatalogBadge();
    document.querySelectorAll('.chapter-tree-btn').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-chapter') === chapVal);
    });
    document.querySelectorAll('.nav-chapter-group-card').forEach(card => {
      card.classList.toggle('is-group-selected', card.getAttribute('data-group-key') === chapVal);
    });
    document.querySelectorAll('.filter-pedagogy-btn').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-pedagogy') === 'all');
    });
    renderQuestionList();
    const bankSection = document.getElementById('viewQuestionBank');
    if (bankSection && (window.scrollY > 180 || window.innerWidth < 1024)) {
      window.scrollTo({ top: Math.max(0, bankSection.offsetTop - 60), behavior: 'smooth' });
    }
    if (window.innerWidth < 1024) {
      const catalogChevron = document.getElementById('mobileCatalogChevron');
      if (catalogBody && catalogBody.classList.contains('is-open')) {
        catalogBody.classList.remove('is-open');
        if (catalogChevron) catalogChevron.classList.add('-rotate-90');
      }
    }
  }

  document.querySelectorAll('.filter-chapter-btn').forEach(btn => {
    btn.addEventListener('click', () => applyChapterFilter(btn.getAttribute('data-chapter')));
  });

  if (catalogBody) {
    catalogBody.addEventListener('click', (e) => {
      // 1. Expand/Collapse chapter group KPs
      const toggleBtn = e.target.closest('[data-toggle-group]');
      if (toggleBtn) {
        const groupKey = toggleBtn.getAttribute('data-toggle-group');
        const card = toggleBtn.closest('.nav-chapter-group-card');
        const contentEl = card ? card.querySelector('.nav-chapter-group-content') : null;
        const chevronSvg = toggleBtn.querySelector('svg');
        if (contentEl && groupKey) {
          const willExpand = contentEl.classList.contains('hidden');
          contentEl.classList.toggle('hidden', !willExpand);
          if (chevronSvg) chevronSvg.classList.toggle('-rotate-90', !willExpand);
          if (typeof _expandedChapterGroupKeys !== 'undefined') {
            if (willExpand) _expandedChapterGroupKeys.add(groupKey);
            else _expandedChapterGroupKeys.delete(groupKey);
          }
        }
        return;
      }

      // 2. Grade switcher pill (subject-aware)
      const gradePill = e.target.closest('.bank-grade-pill');
      if (gradePill) {
        const grade = gradePill.getAttribute('data-bank-grade') || '初一';
        if (typeof isEnglishSubject === 'function' && isEnglishSubject()) {
          state.englishSidebarGrade = grade;
          if (state.englishSidebarSearch) {
            state.englishSidebarSearch = '';
            const catInp = document.getElementById('bankCatalogSearchInput');
            if (catInp) catInp.value = '';
            document.getElementById('btnClearBankCatalogSearch')?.classList.add('hidden');
          }
          saveUiPreferences();
          if (window.EnglishBank) window.EnglishBank.buildCatalogTree();
          return;
        }
        state.sidebarGrade = grade;
        if (state.sidebarSearch) {
          state.sidebarSearch = '';
          const catInp = document.getElementById('bankCatalogSearchInput');
          if (catInp) catInp.value = '';
          document.getElementById('btnClearBankCatalogSearch')?.classList.add('hidden');
        }
        saveUiPreferences();
        buildChapterNavigation();
        syncUiToState();
        return;
      }

      // 3. Chapter / KP / All Questions selection
      const chapBtn = e.target.closest('.chapter-tree-btn[data-chapter]');
      if (chapBtn) {
        const chapVal = chapBtn.getAttribute('data-chapter') || 'all';
        if (typeof isEnglishSubject === 'function' && isEnglishSubject() && chapVal === 'all') {
          state.englishCatalogFilter = 'all';
          state.englishTypeFilter = 'all';
          state.englishCurrentPage = 1;
          saveUiPreferences();
          if (window.EnglishBank) {
            window.EnglishBank.buildCatalogTree();
            window.EnglishBank.renderQuestionList();
          }
          return;
        }
        if (chapVal.startsWith('chapgroup:')) {
          if (typeof _expandedChapterGroupKeys !== 'undefined') {
            _expandedChapterGroupKeys.add(chapVal);
          }
          const card = chapBtn.closest('.nav-chapter-group-card');
          const contentEl = card ? card.querySelector('.nav-chapter-group-content') : null;
          const chevronSvg = card ? card.querySelector('.nav-chapter-expand-btn svg') : null;
          if (contentEl) contentEl.classList.remove('hidden');
          if (chevronSvg) chevronSvg.classList.remove('-rotate-90');
        }
        applyChapterFilter(chapVal);
      }
    });
  }

  // Instant Sidebar Catalog Search
  const bankCatalogSearchInput = document.getElementById('bankCatalogSearchInput');
  const btnClearBankCatalogSearch = document.getElementById('btnClearBankCatalogSearch');
  if (bankCatalogSearchInput) {
    let isCatalogSearchComposing = false;
    const commitCatalogSearch = () => {
      const rawVal = bankCatalogSearchInput.value;
      const nextTrimmed = rawVal.trim();
      btnClearBankCatalogSearch?.classList.toggle('hidden', rawVal.length === 0);
      if (typeof isEnglishSubject === 'function' && isEnglishSubject()) {
        const prevTrimmed = String(state.englishSidebarSearch || '').trim();
        state.englishSidebarSearch = rawVal;
        if (prevTrimmed !== nextTrimmed && window.EnglishBank) {
          window.EnglishBank.buildCatalogTree();
        }
      } else {
        const prevTrimmed = String(state.sidebarSearch || '').trim();
        state.sidebarSearch = rawVal;
        if (prevTrimmed !== nextTrimmed) {
          buildChapterNavigation();
        }
      }
    };
    bankCatalogSearchInput.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.code === 'Space') {
        e.stopPropagation();
      }
    });
    bankCatalogSearchInput.addEventListener('compositionstart', () => {
      isCatalogSearchComposing = true;
    });
    bankCatalogSearchInput.addEventListener('compositionend', () => {
      isCatalogSearchComposing = false;
      commitCatalogSearch();
    });
    bankCatalogSearchInput.addEventListener('input', (e) => {
      btnClearBankCatalogSearch?.classList.toggle('hidden', bankCatalogSearchInput.value.length === 0);
      if (isCatalogSearchComposing || e.isComposing) return;
      commitCatalogSearch();
    });
  }
  btnClearBankCatalogSearch?.addEventListener('click', () => {
    if (bankCatalogSearchInput) {
      bankCatalogSearchInput.value = '';
      bankCatalogSearchInput.focus();
    }
    btnClearBankCatalogSearch.classList.add('hidden');
    if (typeof isEnglishSubject === 'function' && isEnglishSubject()) {
      state.englishSidebarSearch = '';
      if (window.EnglishBank) window.EnglishBank.buildCatalogTree();
    } else {
      state.sidebarSearch = '';
      buildChapterNavigation();
    }
  });

  // Batch Expand/Collapse Current Page Analysis (subject-aware)
  document.getElementById('btnTogglePageAnalysis')?.addEventListener('click', () => {
    const isEn = typeof isEnglishSubject === 'function' && isEnglishSubject();
    if (isEn) state.englishPageAnalysisExpanded = !state.englishPageAnalysisExpanded;
    else state.pageAnalysisExpanded = !state.pageAnalysisExpanded;
    const expand = isEn ? state.englishPageAnalysisExpanded : state.pageAnalysisExpanded;
    const labelEl = document.getElementById('togglePageAnalysisText');
    if (labelEl) labelEl.textContent = expand ? '收起解析' : '展开解析';
    const isPhy = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
    const hydrateDomPanels = () => {
      document.querySelectorAll('#questionList .question-card').forEach(card => {
        const qid = card.getAttribute('data-id');
        const panel = card.querySelector('.q-analysis-panel');
        const btnText = card.querySelector('.analysis-btn-text');
        if (expand && !isEn && panel && panel.getAttribute('data-rendered') !== '1' && qid) {
          const qObj = Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK.find(item => item.id === qid) : null;
          if (qObj && typeof window.renderQuestionAnalysisBoxHtml === 'function') {
            panel.innerHTML = window.renderQuestionAnalysisBoxHtml(qObj);
            panel.setAttribute('data-rendered', '1');
          }
        }
        if (panel) panel.classList.toggle('hidden', !expand);
        if (btnText) btnText.textContent = expand ? '收起解析' : '答案解析';
      });
      if (!isEn) renderMath();
    };
    if (expand && !isEn && !isPhy && !window.__MATH_EXPLANATIONS_LOADED__ && typeof window.ensureMathExplanationsLoaded === 'function') {
      hydrateDomPanels();
      window.ensureMathExplanationsLoaded().then(() => {
        if (!state.pageAnalysisExpanded) return;
        document.querySelectorAll('#questionList .question-card .q-analysis-panel').forEach(p => p.setAttribute('data-rendered', '0'));
        hydrateDomPanels();
      }).catch(() => {});
      return;
    }
    hydrateDomPanels();
  });

  // Select All (Current Page Only — subject-aware)
  document.getElementById('btnSelectAll')?.addEventListener('click', () => {
    const isEn = typeof isEnglishSubject === 'function' && isEnglishSubject();
    if (isEn && window.EnglishBank) {
      const { pageItems } = window.EnglishBank.getPageItems();
      if (!pageItems.length) {
        showToast('当前页没有可加入的英语题组', 'info');
        return;
      }
      let added = 0;
      pageItems.forEach(it => {
        if (!state.englishSelectedIds.has(it.id)) {
          state.englishSelectedIds.add(it.id);
          added++;
        }
        if (typeof syncQuestionCardCartDom === 'function') syncQuestionCardCartDom(it.id);
      });
      updateStats({ bump: added > 0 });
      renderBasketDrawer();
      showToast(added > 0 ? `已加入本页 ${added} 个题组` : '本页题组均已在试题篮中', added > 0 ? 'success' : 'info');
      return;
    }
    const { pageQuestions } = getCurrentPageQuestions();
    if (!pageQuestions.length) {
      showToast('当前页没有可加入的题目', 'info');
      return;
    }
    let addedCount = 0;
    pageQuestions.forEach(q => {
      if (!state.selectedIds.has(q.id)) {
        state.selectedIds.add(q.id);
        addedCount++;
      }
      if (typeof syncQuestionCardCartDom === 'function') {
        syncQuestionCardCartDom(q.id);
      }
    });
    if (addedCount > 0 && window.ABPaperModule && typeof window.ABPaperModule.reconcileWithSelectedIds === 'function') {
      window.ABPaperModule.reconcileWithSelectedIds();
    }
    updateStats({ bump: addedCount > 0 });
    renderBasketDrawer();
    if (addedCount > 0) {
      showToast(`已加入本页 ${addedCount} 题`, 'success');
    } else {
      showToast('本页题目均已在试题篮中', 'info');
    }
  });

  // Filters: Type, Difficulty & Pedagogy (delegated so Math <-> English toolbar rebuilds keep working)
  document.getElementById('typeFilters')?.addEventListener('click', (e) => {
    if (typeof isEnglishSubject === 'function' && isEnglishSubject()) return;
    const btn = e.target.closest('.filter-type-btn[data-type]');
    if (!btn) return;
    document.querySelectorAll('#typeFilters .filter-type-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.typeFilter = btn.getAttribute('data-type');
    state.currentPage = 1;
    saveUiPreferences();
    renderQuestionList();
  });

  document.querySelectorAll('.filter-pedagogy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pedagogy-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.pedagogyFilter = btn.getAttribute('data-pedagogy') || 'all';
      state.currentPage = 1;
      saveUiPreferences();
      renderQuestionList();
    });
  });

  document.getElementById('diffFilters')?.addEventListener('click', (e) => {
    if (typeof isEnglishSubject === 'function' && isEnglishSubject()) return;
    const btn = e.target.closest('.filter-diff-btn[data-diff]');
    if (!btn) return;
    document.querySelectorAll('#diffFilters .filter-diff-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.diffFilter = btn.getAttribute('data-diff');
    state.currentPage = 1;
    saveUiPreferences();
    renderQuestionList();
  });

  // Search Input, Clear Button & Global "/" Shortcut
  let searchDebounceTimer = null;
  let isSearchComposing = false;
  const searchInputEl = document.getElementById('searchInput');
  const btnClearSearchInput = document.getElementById('btnClearSearchInput');
  if (searchInputEl) {
    const commitMainSearch = () => {
      const rawVal = searchInputEl.value;
      const nextTrimmed = rawVal.trim();
      if (typeof isEnglishSubject === 'function' && isEnglishSubject()) {
        const prevTrimmed = String(state.englishSearchKeyword || '').trim();
        state.englishSearchKeyword = rawVal;
        if (prevTrimmed !== nextTrimmed) {
          state.englishCurrentPage = 1;
          saveUiPreferences();
          renderQuestionList();
        } else {
          saveUiPreferences();
        }
      } else {
        const prevTrimmed = String(state.searchKeyword || '').trim();
        state.searchKeyword = rawVal;
        if (prevTrimmed !== nextTrimmed) {
          state.currentPage = 1;
          saveUiPreferences();
          renderQuestionList();
        } else {
          saveUiPreferences();
        }
      }
    };
    searchInputEl.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.code === 'Space') {
        e.stopPropagation();
      }
    });
    searchInputEl.addEventListener('compositionstart', () => {
      isSearchComposing = true;
      clearTimeout(searchDebounceTimer);
    });
    searchInputEl.addEventListener('compositionend', () => {
      isSearchComposing = false;
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(commitMainSearch, 260);
    });
    searchInputEl.addEventListener('input', (e) => {
      btnClearSearchInput?.classList.toggle('hidden', searchInputEl.value.length === 0);
      if (isSearchComposing || e.isComposing) return;
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(commitMainSearch, 260);
    });
  }
  btnClearSearchInput?.addEventListener('click', () => {
    if (searchInputEl) {
      searchInputEl.value = '';
      searchInputEl.focus();
    }
    btnClearSearchInput.classList.add('hidden');
    if (typeof isEnglishSubject === 'function' && isEnglishSubject()) {
      state.englishSearchKeyword = '';
      state.englishCurrentPage = 1;
    } else {
      state.searchKeyword = '';
      state.currentPage = 1;
    }
    saveUiPreferences();
    renderQuestionList();
  });

  const bankSortSelect = document.getElementById('bankSortSelect');
  if (bankSortSelect) {
    try { bankSortSelect.value = localStorage.getItem('tidianBankSort') || 'default'; } catch (e) {}
  }
  bankSortSelect?.addEventListener('change', () => {
    try { localStorage.setItem('tidianBankSort', bankSortSelect.value); } catch (e) {}
    renderQuestionList();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT' || active.isContentEditable)) {
      return;
    }
    if (state.currentView !== 'bank') return;
    const spotlightOpen = !document.getElementById('classroomSpotlightModal')?.classList.contains('hidden') && Boolean(document.getElementById('classroomSpotlightModal'));
    const similarOpen = !document.getElementById('similarQuestionsModal')?.classList.contains('hidden');
    if (spotlightOpen || similarOpen) return;
    if (searchInputEl) {
      e.preventDefault();
      searchInputEl.focus();
      searchInputEl.select();
    }
  });

  // 教师解析模式（支持双学科，兼容分享只读预览态）
  const teacherToggle = document.getElementById('toggleTeacherMode');
  if (teacherToggle) {
    teacherToggle.addEventListener('change', (e) => {
      const mode = e.target.checked ? 'teacher' : 'student';
      if (state.sharedPaperSession) {
        state.sharedPaperSession.paperViewMode = mode;
      } else {
        if (typeof isEnglishSubject === 'function' && isEnglishSubject()) state.englishPaperViewMode = mode;
        else state.paperViewMode = mode;
        saveUiPreferences();
      }
      renderPaper();
    });
  }

  // 单双栏排版切换（支持双学科，兼容分享只读预览态）
  const layoutSingle = document.getElementById('btnLayoutSingle');
  const layoutDouble = document.getElementById('btnLayoutDouble');
  if (layoutSingle && layoutDouble) {
    layoutSingle.addEventListener('click', () => {
      if (state.sharedPaperSession) {
        state.sharedPaperSession.isDoubleColumn = false;
      } else {
        if (typeof isEnglishSubject === 'function' && isEnglishSubject()) state.englishIsDoubleColumn = false;
        else state.isDoubleColumn = false;
        saveUiPreferences();
      }
      layoutSingle.classList.add('is-active');
      layoutDouble.classList.remove('is-active');
      renderPaper();
    });
    layoutDouble.addEventListener('click', () => {
      if (state.sharedPaperSession) {
        state.sharedPaperSession.isDoubleColumn = true;
      } else {
        if (typeof isEnglishSubject === 'function' && isEnglishSubject()) state.englishIsDoubleColumn = true;
        else state.isDoubleColumn = true;
        saveUiPreferences();
      }
      layoutDouble.classList.add('is-active');
      layoutSingle.classList.remove('is-active');
      renderPaper();
    });
  }

  // 题目排列顺序切换（按加入顺序 / 按题型分组 / 按考点顺序，支持双学科）
  function setPaperOrderMode(mode) {
    const nextMode = (mode === 'type' || mode === 'kp') ? mode : 'added';
    const modeMsgMap = {
      added: '已按加入顺序排列',
      type: '已按题型分组排列',
      kp: '已按考点顺序排列'
    };
    if (state.sharedPaperSession && state.currentView === 'paper') {
      state.sharedPaperSession.paperOrderMode = nextMode;
      renderPaper();
      showToast(modeMsgMap[nextMode], 'info');
      return;
    }
    if (typeof isEnglishSubject === 'function' && isEnglishSubject()) {
      state.englishPaperOrderMode = nextMode;
      if (nextMode === 'kp' && state.englishKpManualOrderKeys instanceof Set) {
        state.englishKpManualOrderKeys.clear();
      }
    } else {
      state.paperOrderMode = nextMode;
      if (nextMode === 'kp' && state.kpManualOrderKeys instanceof Set) {
        state.kpManualOrderKeys.clear();
      }
    }
    syncUiToState();
    saveUiPreferences();
    renderBasketDrawer();
    renderPaper();
    showToast(modeMsgMap[nextMode], 'info');
  }
  document.getElementById('btnOrderByAdded')?.addEventListener('click', () => setPaperOrderMode('added'));
  document.getElementById('btnOrderByType')?.addEventListener('click', () => setPaperOrderMode('type'));
  document.getElementById('btnOrderByKp')?.addEventListener('click', () => setPaperOrderMode('kp'));
  document.getElementById('btnDrawerOrderByAdded')?.addEventListener('click', () => setPaperOrderMode('added'));
  document.getElementById('btnDrawerOrderByType')?.addEventListener('click', () => setPaperOrderMode('type'));
  document.getElementById('btnDrawerOrderByKp')?.addEventListener('click', () => setPaperOrderMode('kp'));

  // 显示考点开关（在试卷预览、打印与导出 Word 中同步控制显隐）
  document.getElementById('toggleShowPaperKp')?.addEventListener('change', (e) => {
    const checked = Boolean(e.target.checked);
    if (typeof window.setPaperKpVisible === 'function') {
      window.setPaperKpVisible(checked);
    }
    renderPaper();
    if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
      window.MyPapersModule.syncSaveButtonState();
    }
    showToast(checked ? '已显示考点标注' : '已隐藏考点标注', 'info');
  });

  // 左侧装订线 / 密封线开关
  document.getElementById('togglePaperBindingLine')?.addEventListener('change', (e) => {
    const checked = Boolean(e.target.checked);
    state.showBindingLine = checked;
    saveUiPreferences();
    renderPaper();
    showToast(checked ? '已开启左侧装订线' : '已关闭左侧装订线', 'info');
  });

  // 课堂投屏讲题（支持数学与英语双科试卷）
  document.getElementById('btnSpotlightPaper')?.addEventListener('click', () => {
    const shared = state.sharedPaperSession;
    const isEnPaper = shared ? (shared.subject === 'english') : (typeof isEnglishSubject === 'function' && isEnglishSubject());
    if (isEnPaper) {
      const enSelected = shared
        ? (shared.questionIds || []).map(id => getEnglishQuestionById(id)).filter(Boolean)
        : (typeof getSelectedEnglishQuestions === 'function' ? getSelectedEnglishQuestions() : []);
      if (!enSelected.length) {
        if (typeof showToast === 'function') showToast('试卷为空，请先选题', 'warn');
        return;
      }
      const orderMode = shared ? shared.paperOrderMode : state.englishPaperOrderMode;
      const groups = window.EnglishBank ? window.EnglishBank.getEnglishPaperGroups(enSelected, orderMode) : [['英语', enSelected]];
      const orderedIds = groups.flatMap(([, list]) => list.map(it => it.id));
      if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
        const scopeKey = typeof window.ClassroomSpotlight.resolvePaperScopeKey === 'function'
          ? window.ClassroomSpotlight.resolvePaperScopeKey(orderedIds)
          : 'en:draft:paper';
        window.ClassroomSpotlight.open(orderedIds[0], orderedIds, { scopeKey, subject: 'english' });
      }
      return;
    }

    const isPhyPaper = shared
      ? (shared.subject === 'physics')
      : (typeof isPhysicsSubject === 'function' && isPhysicsSubject());
    if (!isPhyPaper && window.ABPaperModule && typeof window.ABPaperModule.isAbModeActive === 'function' && window.ABPaperModule.isAbModeActive(shared)) {
      const abPayload = typeof window.ABPaperModule.getSpotlightPayload === 'function'
        ? window.ABPaperModule.getSpotlightPayload(shared)
        : null;
      if (!abPayload || !abPayload.orderedIds.length) {
        if (typeof showToast === 'function') showToast('当前双卷暂无可投屏题目', 'warn');
        return;
      }
      if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
        window.ClassroomSpotlight.open(abPayload.startId, abPayload.orderedIds, { scopeKey: 'ab:paper', subject: 'math' });
      }
      return;
    }

    const srcBank = shared
      ? (isPhyPaper
          ? (window.PHYSICS_QUESTION_BANK || window.QUESTION_BANK || [])
          : ((window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
              ? window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
              : (window.QUESTION_BANK || [])))
      : (window.QUESTION_BANK || []);
    const byId = new Map(srcBank.map(q => [q.id, q]));
    const selected = shared
      ? (shared.questionIds || []).map(id => byId.get(id)).filter(Boolean)
      : (typeof getSelectedQuestions === 'function' ? getSelectedQuestions() : []);
    if (!selected.length) {
      if (typeof showToast === 'function') showToast('试卷为空，请先选题', 'warn');
      return;
    }
    const orderMode = shared ? shared.paperOrderMode : state.paperOrderMode;
    const ordered = typeof window.getOrderedMathPaperQuestions === 'function'
      ? window.getOrderedMathPaperQuestions(selected, orderMode)
      : selected;
    if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
      const orderedIds = ordered.map(q => q.id);
      const scopeKey = typeof window.ClassroomSpotlight.resolvePaperScopeKey === 'function'
        ? window.ClassroomSpotlight.resolvePaperScopeKey(orderedIds)
        : (isPhyPaper ? 'phy_draft:paper' : 'draft:paper');
      window.ClassroomSpotlight.open(orderedIds[0], orderedIds, { scopeKey, subject: isPhyPaper ? 'physics' : 'math' });
    }
  });

  // 预览页工具栏下拉浮层：排版设置 & 导出/打印/截图更多菜单
  const paperLayoutMenuBtn = document.getElementById('btnPaperLayoutMenu');
  const paperLayoutPopover = document.getElementById('paperLayoutPopover');
  const paperExportMenuBtn = document.getElementById('btnPaperExportMenu');
  const paperExportPopover = document.getElementById('paperExportPopover');
  const paperToolPopovers = [
    window.TidianPopover?.bind(paperLayoutMenuBtn, paperLayoutPopover),
    window.TidianPopover?.bind(paperExportMenuBtn, paperExportPopover)
  ].filter(Boolean);

  function closePaperToolPopovers() {
    paperToolPopovers.forEach(popover => popover.close());
  }

  // 整卷截图复制、打印与 Word 导出（双科适配，按需加载）
  document.getElementById('btnScreenshotPaper')?.addEventListener('click', () => {
    closePaperToolPopovers();
    const shared = state.sharedPaperSession;
    const isEnPaper = shared ? (shared.subject === 'english') : (typeof isEnglishSubject === 'function' && isEnglishSubject());
    const hasQuestions = shared
      ? (shared.questionIds || []).length > 0
      : (typeof getSelectedQuestions === 'function' && getSelectedQuestions().length > 0);
    if (!hasQuestions) {
      if (typeof showToast === 'function') showToast('试卷为空，请先选题', 'warn');
      return;
    }
    const printArea = document.getElementById('printArea');
    const btn = document.getElementById('btnScreenshotPaper');
    const isTeacher = (shared ? shared.paperViewMode : (isEnPaper ? state.englishPaperViewMode : state.paperViewMode)) === 'teacher';
    const isPhyPaper = shared ? (shared.subject === 'physics') : (typeof isPhysicsSubject === 'function' && isPhysicsSubject());
    const effectiveTitle = typeof window.resolveEffectivePaperTitle === 'function'
      ? window.resolveEffectivePaperTitle({ sharedPaper: shared, subject: isEnPaper ? 'english' : (isPhyPaper ? 'physics' : 'math') })
      : (((shared ? shared.title : (isEnPaper ? state.englishPaperTitle : state.paperTitle)) || '').trim());
    const baseName = effectiveTitle ? effectiveTitle.replace(/[\\/:*?"<>|]+/g, '_').slice(0, 40) : '排版试卷';
    const isAbPaper = Boolean(!isEnPaper && !isPhyPaper && window.ABPaperModule && typeof window.ABPaperModule.isAbModeActive === 'function' && window.ABPaperModule.isAbModeActive(shared));
    const abSheetKey = state.abActiveSheet === 'B' ? 'B' : 'A';
    const abIsResearch = state.abViewMode !== 'student_print';
    const modeLabel = isAbPaper
      ? `（${abSheetKey}卷·${abIsResearch ? '教研版' : '学生版'}）`
      : (isTeacher ? '（教师版）' : '（学生版）');
    const fileSuffix = isAbPaper
      ? `${abSheetKey}卷_${abIsResearch ? '教研版' : '学生版'}`
      : (isTeacher ? '教师版' : '学生版');
    if (printArea && typeof window.captureElementScreenshot === 'function') {
      window.captureElementScreenshot(printArea, btn, {
        label: effectiveTitle || '排版试卷',
        modeLabel,
        fileName: `${baseName}_${fileSuffix}.png`
      });
    }
  });
  // A/B 间隔双卷顶栏切换、智能生成弹窗与单文件交互 HTML 导出事件
  document.getElementById('btnOpenMathAbGenerator')?.addEventListener('click', () => {
    if (window.ABPaperModule) window.ABPaperModule.openGeneratorModal();
  });
  document.getElementById('btnCloseAbGeneratorModal')?.addEventListener('click', () => {
    if (window.ABPaperModule) window.ABPaperModule.closeGeneratorModal();
  });
  document.getElementById('btnCancelAbGeneratorModal')?.addEventListener('click', () => {
    if (window.ABPaperModule) window.ABPaperModule.closeGeneratorModal();
  });
  document.getElementById('abGeneratorModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'abGeneratorModal' && window.ABPaperModule) window.ABPaperModule.closeGeneratorModal();
  });
  document.getElementById('btnCloseAbScaffoldModal')?.addEventListener('click', () => {
    if (window.ABPaperModule) window.ABPaperModule.closeScaffoldModal();
  });
  document.getElementById('btnCancelAbScaffold')?.addEventListener('click', () => {
    if (window.ABPaperModule) window.ABPaperModule.closeScaffoldModal();
  });
  document.getElementById('abScaffoldEditorModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'abScaffoldEditorModal' && window.ABPaperModule) window.ABPaperModule.closeScaffoldModal();
  });
  document.getElementById('btnAbTabA')?.addEventListener('click', () => {
    if (window.ABPaperModule) window.ABPaperModule.setActiveSheet('A');
  });
  document.getElementById('btnAbTabB')?.addEventListener('click', () => {
    if (window.ABPaperModule) window.ABPaperModule.setActiveSheet('B');
  });
  document.getElementById('btnAbModeResearch')?.addEventListener('click', () => {
    if (window.ABPaperModule) window.ABPaperModule.setAbViewMode('research');
  });
  document.getElementById('btnAbModeStudent')?.addEventListener('click', () => {
    if (window.ABPaperModule) window.ABPaperModule.setAbViewMode('student_print');
  });
  document.getElementById('btnExportAbHtml')?.addEventListener('click', () => {
    closePaperToolPopovers();
    if (window.ABPaperModule) window.ABPaperModule.exportStandaloneHtml(state.sharedPaperSession || null);
  });
  document.getElementById('btnConvertAbToStandard')?.addEventListener('click', () => {
    closePaperToolPopovers();
    if (!state.activeAbConfig) return;
    const backup = JSON.parse(JSON.stringify(state.activeAbConfig));
    if (window.ABPaperModule) window.ABPaperModule.clearActiveAbConfig();
    renderPaper();
    if (typeof showToast === 'function') {
      showToast('已转为普通试卷排版', 'info', {
        actionText: '还原双卷',
        onAction: () => {
          state.activeAbConfig = backup;
          if (typeof window.saveActiveAbConfigToStorage === 'function') window.saveActiveAbConfigToStorage();
          renderPaper();
        }
      });
    }
  });

  document.getElementById('btnExportPdf')?.addEventListener('click', () => {
    closePaperToolPopovers();
    if (window.PaperPdfExporter && typeof window.PaperPdfExporter.openExportModal === 'function') {
      window.PaperPdfExporter.openExportModal();
    } else if (window.PaperPdfExporter && typeof window.PaperPdfExporter.exportPdf === 'function') {
      window.PaperPdfExporter.exportPdf();
    } else {
      window.print();
    }
  });
  document.getElementById('btnOpenPdfModalMenu')?.addEventListener('click', () => {
    closePaperToolPopovers();
    if (window.PaperPdfExporter && typeof window.PaperPdfExporter.openExportModal === 'function') {
      window.PaperPdfExporter.openExportModal();
    } else {
      window.print();
    }
  });
  document.getElementById('btnPrintPaper')?.addEventListener('click', () => {
    closePaperToolPopovers();
    if (window.PaperPdfExporter && typeof window.PaperPdfExporter.exportPdf === 'function') {
      window.PaperPdfExporter.exportPdf();
    } else {
      window.print();
    }
  });
  document.getElementById('btnExportWord')?.addEventListener('click', async () => {
    closePaperToolPopovers();
    try {
      const shared = state.sharedPaperSession || null;
      const isEnPaper = shared ? (shared.subject === 'english') : (typeof isEnglishSubject === 'function' && isEnglishSubject());
      if (isEnPaper) {
        if (typeof window.ensureEnglishDocxExportLoaded === 'function') {
          await window.ensureEnglishDocxExportLoaded();
        }
        if (typeof window.exportEnglishWordDoc === 'function') {
          await window.exportEnglishWordDoc(shared);
        }
        return;
      }
      if (typeof exportWordDoc !== 'function' && typeof window.ensureDocxExportLoaded === 'function') {
        await window.ensureDocxExportLoaded();
      }
      if (typeof exportWordDoc === 'function') {
        await exportWordDoc(shared);
      }
    } catch (err) {
      console.error('Failed to run Word export:', err);
    }
  });

  // 顶栏全屏切换按钮（高频词句支持沉浸式全屏 + 浏览器原生全屏，兼容移动端 iOS）
  const fsBtn = document.getElementById('btnToggleFullscreen');
  const getNativeFsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;
  function syncAppFullscreenUi() {
    const active = Boolean(getNativeFsEl()) || document.body.classList.contains('is-ev-fullscreen');
    if (fsBtn) {
      fsBtn.setAttribute('aria-pressed', String(active));
      fsBtn.setAttribute('title', active ? '退出全屏' : '进入全屏');
      fsBtn.setAttribute('aria-label', active ? '退出全屏' : '进入全屏');
      fsBtn.querySelector('.fs-icon-enter')?.classList.toggle('hidden', active);
      fsBtn.querySelector('.fs-icon-exit')?.classList.toggle('hidden', !active);
    }
  }
  window.syncAppFullscreenUi = syncAppFullscreenUi;

  function exitAppFullscreen() {
    document.body.classList.remove('is-ev-fullscreen');
    const nativeEl = getNativeFsEl();
    if (nativeEl) {
      const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
      if (typeof exitFn === 'function') {
        try {
          const ret = exitFn.call(document);
          if (ret && typeof ret.catch === 'function') ret.catch(() => {});
        } catch (_) {}
      }
    }
    syncAppFullscreenUi();
  }
  window.exitAppFullscreen = exitAppFullscreen;

  function toggleAppFullscreen() {
    const isVocab = state.currentView === 'vocab';
    const isCurrentlyFs = Boolean(getNativeFsEl()) || document.body.classList.contains('is-ev-fullscreen');
    if (isCurrentlyFs) {
      exitAppFullscreen();
      return;
    }
    if (isVocab) {
      document.body.classList.add('is-ev-fullscreen');
    }
    const el = document.documentElement;
    const reqFn = el && (el.requestFullscreen || el.webkitRequestFullscreen);
    if (typeof reqFn === 'function') {
      try {
        const ret = reqFn.call(el);
        if (ret && typeof ret.catch === 'function') {
          ret.catch(() => {
            if (!isVocab && typeof showToast === 'function') {
              showToast('当前浏览器不支持全屏模式', 'info');
            }
            syncAppFullscreenUi();
          });
        }
      } catch (_) {
        if (!isVocab && typeof showToast === 'function') {
          showToast('当前浏览器不支持全屏模式', 'info');
        }
      }
    } else if (!isVocab && typeof showToast === 'function') {
      showToast('当前浏览器不支持全屏模式', 'info');
    }
    syncAppFullscreenUi();
  }
  window.toggleAppFullscreen = toggleAppFullscreen;

  if (fsBtn) {
    fsBtn.addEventListener('click', toggleAppFullscreen);
  }
  const onFsChange = () => {
    if (!getNativeFsEl()) {
      document.body.classList.remove('is-ev-fullscreen');
    }
    syncAppFullscreenUi();
  };
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);

  // 引导按钮（点击时按需开启漫游指引，不打断冷启动）
  const guideBtn = document.getElementById('btnOpenGuide') || document.getElementById('openGuideBtn');
  if (guideBtn) {
    guideBtn.addEventListener('click', () => {
      if (tourInstance) tourInstance.start();
    });
  }
}

// ==========================================
// 4. 应用自启动与初始化
// ==========================================
let appBootstrapped = false;
function bootstrapApp() {
  if (appBootstrapped) return;
  if (!document.getElementById('questionList')) return;
  appBootstrapped = true;

  purgeOldModals();
  if (window.GraphData && !window._graphDataInitialized) {
    window.GraphData.init();
    window._graphDataInitialized = true;
  }
  if (window.GraphFilter && !window._graphModulesInitialized) {
    window.GraphFilter.init();
    if (window.GraphDetail) window.GraphDetail.bindQuestionFilterBar();
    window._graphModulesInitialized = true;
  }
  if (window.ProceduralView && !window._proceduralModulesInitialized) {
    window.ProceduralView.init();
    window._proceduralModulesInitialized = true;
  }
  buildChapterNavigation();
  initEvents();
  syncUiToState();
  updateStats();
  renderQuestionList();
  renderBasketDrawer();
  function applyRouteFromHash(rawHash, opts = {}) {
    const h = String(rawHash || '').trim();
    if (!h) return false;
    if (/^#\/share\//.test(h)) {
      if (window.PaperShareModule && typeof window.PaperShareModule.openSharedHash === 'function') {
        window.PaperShareModule.openSharedHash(h, { skipHashWrite: true, silent: Boolean(opts.silent) });
        return true;
      }
    }
    const vocabMatch = h.match(/^#\/en\/vocab(?:\/(\d+))?(?:\/|$)/);
    if (vocabMatch) {
      const vocabWordId = vocabMatch[1] ? parseInt(vocabMatch[1], 10) : null;
      if (state.currentSubject !== 'english' && typeof window.switchSubject === 'function') {
        window.switchSubject('english', { targetView: 'vocab', vocabWordId, skipHashSync: true, silent: true });
      } else {
        switchView('vocab', { vocabWordId, skipHashSync: true });
      }
      return true;
    }
    if (/^#\/en\/papers\/featured(?:\/|$)/.test(h)) {
      if (window.MyPapersModule && typeof window.MyPapersModule.setActiveTab === 'function') {
        window.MyPapersModule.setActiveTab('featured', { skipRender: true });
      }
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('english', { targetView: 'myPapers', skipHashSync: true, silent: true });
      }
      return true;
    }
    if (/^#\/en\/papers(?:\/|$)/.test(h)) {
      if (window.MyPapersModule && typeof window.MyPapersModule.setActiveTab === 'function') {
        window.MyPapersModule.setActiveTab('mine', { skipRender: true });
      }
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('english', { targetView: 'myPapers', skipHashSync: true, silent: true });
      }
      return true;
    }
    if (/^#\/en\/paper(?:\/|$)/.test(h)) {
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('english', { targetView: 'paper', skipHashSync: true, silent: true });
      }
      return true;
    }
    if (/^#\/en\/bank(?:\/|$)/.test(h) || h === '#/en') {
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('english', { targetView: 'bank', skipHashSync: true, silent: true });
      }
      return true;
    }
    if (/^#\/phy\/papers\/featured(?:\/|$)/.test(h)) {
      if (window.MyPapersModule && typeof window.MyPapersModule.setActiveTab === 'function') {
        window.MyPapersModule.setActiveTab('featured', { skipRender: true });
      }
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('physics', { targetView: 'myPapers', skipHashSync: true, silent: true });
      }
      return true;
    }
    if (/^#\/phy\/papers(?:\/|$)/.test(h)) {
      if (window.MyPapersModule && typeof window.MyPapersModule.setActiveTab === 'function') {
        window.MyPapersModule.setActiveTab('mine', { skipRender: true });
      }
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('physics', { targetView: 'myPapers', skipHashSync: true, silent: true });
      }
      return true;
    }
    if (/^#\/phy\/paper(?:\/|$)/.test(h)) {
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('physics', { targetView: 'paper', skipHashSync: true, silent: true });
      }
      return true;
    }
    if (/^#\/phy\/graph(?:\/|$)/.test(h)) {
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('physics', { targetView: 'graph', skipHashSync: true, silent: true });
      }
      return true;
    }
    if (/^#\/phy\/procedural(?:\/|$)/.test(h)) {
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('physics', { targetView: 'procedural', skipHashSync: true, silent: true });
      }
      return true;
    }
    if (/^#\/phy\/bank(?:\/|$)/.test(h) || h === '#/phy') {
      if (typeof window.switchSubject === 'function') {
        window.switchSubject('physics', { targetView: 'bank', skipHashSync: true, silent: true });
      }
      return true;
    }
    const goMathView = (targetView) => {
      if (state.currentSubject !== 'math' && typeof window.switchSubject === 'function') {
        window.switchSubject('math', { targetView, skipHashSync: true, silent: true });
      } else {
        switchView(targetView, { skipHashSync: true });
      }
    };
    if (/^#\/procedural(?:\/|$)/.test(h)) {
      goMathView('procedural');
      return true;
    }
    if (/^#\/papers\/featured(?:\/|$)/.test(h)) {
      if (window.MyPapersModule && typeof window.MyPapersModule.setActiveTab === 'function') {
        window.MyPapersModule.setActiveTab('featured', { skipRender: true });
      }
      goMathView('myPapers');
      return true;
    }
    if (/^#\/papers(?:\/|$)/.test(h)) {
      if (window.MyPapersModule && typeof window.MyPapersModule.setActiveTab === 'function') {
        window.MyPapersModule.setActiveTab('mine', { skipRender: true });
      }
      goMathView('myPapers');
      return true;
    }
    if (/^#\/paper(?:\/|$)/.test(h)) {
      goMathView('paper');
      return true;
    }
    if (/^#\/graph(?:\/|$)/.test(h)) {
      goMathView('graph');
      return true;
    }
    if (/^#\/bank(?:\/|$)/.test(h)) {
      goMathView('bank');
      return true;
    }
    return false;
  }

  const initialHashHandled = (typeof location !== 'undefined') && applyRouteFromHash(location.hash, { silent: false });
  if (!initialHashHandled) {
    switchView(state.currentView);
  }
  setTimeout(renderMath, 80);

  // 首屏数学 30 题与全站目录渲染完成后，延迟到 window.load 之后再后台静默加载题库（除非当前有激活的非默认筛选条件需要立即拉取）
  if (state.currentSubject === 'math' && !window.__MATH_FULL_BANK_LOADED__ && typeof window.ensureFullMathBankLoaded === 'function') {
    const startBgFullBank = () => {
      if (state.currentSubject === 'math' && !window.__MATH_FULL_BANK_LOADED__) {
        window.ensureFullMathBankLoaded().catch(() => {});
      }
    };
    const needsImmediateFullBank = (
      state.currentView !== 'bank' ||
      state.chapterFilter !== 'all' ||
      state.typeFilter !== 'all' ||
      state.diffFilter !== 'all' ||
      Boolean(String(state.searchKeyword || '').trim()) ||
      state.currentPage > 1
    );
    if (needsImmediateFullBank || document.readyState === 'complete') {
      setTimeout(startBgFullBank, 0);
    } else {
      window.addEventListener('load', () => setTimeout(startBgFullBank, 120), { once: true });
    }
  }

  if (!window._appHashRouterBound) {
    window._appHashRouterBound = true;
    window.addEventListener('hashchange', () => {
      if (window._suppressAppHashChange) return;
      applyRouteFromHash(window.location.hash, { silent: false });
    });
  }

  // Restore scroll position if saved
  if (state.savedScrollY > 0) {
    setTimeout(() => {
      window.scrollTo({ top: state.savedScrollY, behavior: 'auto' });
    }, 120);
  }

  // Periodic and beforeunload scroll position tracking
  let scrollSaveTimer = null;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(saveUiPreferences, 250);
  }, { passive: true });
  window.addEventListener('beforeunload', saveUiPreferences);

  tourInstance = new HandInHandTour();
}

bootstrapApp();
document.addEventListener('DOMContentLoaded', bootstrapApp);
window.addEventListener('load', () => {
  bootstrapApp();
  renderMath();
});
