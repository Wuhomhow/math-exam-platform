function updateMobileCatalogBadge() {
  const badge = document.getElementById('mobileActiveChapterBadge');
  if (!badge) return;
  if (!state.chapterFilter || state.chapterFilter === 'all') {
    badge.textContent = '已选题库';
  } else if (state.chapterFilter.startsWith('kp:')) {
    const node = window.GraphData && window.GraphData.getNode(state.chapterFilter.slice(3));
    badge.textContent = node ? node.name.slice(0, 10) : '知识点';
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

function syncUiToState() {
  updateMobileCatalogBadge();
  // 1. Chapter tree active state & expand parent details
  const activeChapter = state.chapterFilter || 'all';
  document.querySelectorAll('.chapter-tree-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-chapter') === activeChapter;
    btn.classList.toggle('is-active', isAct);
    if (isAct) {
      const parentCard = btn.closest('.nav-grade-card');
      if (parentCard) parentCard.open = true;
      const finishedCard = btn.closest('.nav-finished-paper-card');
      if (finishedCard) finishedCard.open = true;
      const chapterGroupCard = btn.closest('.nav-chapter-group-card');
      if (chapterGroupCard) chapterGroupCard.open = true;
    }
  });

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

  // 4. Search input
  const searchEl = document.getElementById('searchInput');
  if (searchEl && state.searchKeyword) {
    searchEl.value = state.searchKeyword;
  }

  // 5. Paper view mode
  const studentBtn = document.getElementById('viewModeStudent');
  const teacherBtn = document.getElementById('viewModeTeacher');
  if (studentBtn && teacherBtn) {
    const isTeacher = state.paperViewMode === 'teacher';
    studentBtn.classList.toggle('is-active', !isTeacher);
    teacherBtn.classList.toggle('is-active', isTeacher);
  }
  const teacherToggle = document.getElementById('toggleTeacherMode');
  if (teacherToggle) {
    teacherToggle.checked = state.paperViewMode === 'teacher';
  }

  // 6. Paper layout mode
  const layoutSingle = document.getElementById('btnLayoutSingle');
  const layoutDouble = document.getElementById('btnLayoutDouble');
  if (layoutSingle && layoutDouble) {
    layoutSingle.classList.toggle('is-active', !state.isDoubleColumn);
    layoutDouble.classList.toggle('is-active', Boolean(state.isDoubleColumn));
  }

  // 7. Paper order mode
  const isAddedOrder = state.paperOrderMode !== 'type';
  const orderAddedBtn = document.getElementById('btnOrderByAdded');
  const orderTypeBtn = document.getElementById('btnOrderByType');
  if (orderAddedBtn && orderTypeBtn) {
    orderAddedBtn.classList.toggle('is-active', isAddedOrder);
    orderTypeBtn.classList.toggle('is-active', !isAddedOrder);
  }
  const drawerOrderAddedBtn = document.getElementById('btnDrawerOrderByAdded');
  const drawerOrderTypeBtn = document.getElementById('btnDrawerOrderByType');
  if (drawerOrderAddedBtn && drawerOrderTypeBtn) {
    drawerOrderAddedBtn.classList.toggle('is-active', isAddedOrder);
    drawerOrderTypeBtn.classList.toggle('is-active', !isAddedOrder);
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
        target: '#typeFilters',
        title: '1. 筛选题目',
        desc: '按题型、难度或左侧知识点快速找题。',
        actionBefore: () => {
          switchView('bank');
          closeDrawerGlobal();
        }
      },
      {
        target: '#btnSelectAll',
        title: '2. 加入试卷',
        desc: '点击题目下方的【加入试题篮】或直接【全选入篮】。',
        actionBefore: () => {
          switchView('bank');
          closeDrawerGlobal();
        }
      },
      {
        target: '#btnOpenBasket',
        title: '3. 查看试题篮',
        desc: '点击此处打开抽屉，核对或删减已选题。',
        actionBefore: () => {
          switchView('bank');
          closeDrawerGlobal();
        }
      },
      {
        target: '#btnDrawerGoPaper',
        title: '4. 生成试卷',
        desc: '核对好题目后，点此自动完成试卷排版。',
        actionBefore: () => {
          switchView('bank');
          openDrawerGlobal();
        }
      },
      {
        target: '#btnPrintPaper',
        title: '5. 导出与打印',
        desc: '支持一键打印、另存为 PDF 或导出 Word。',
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
      border: 2px solid var(--color-primary, #0F766E);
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
          <span style="font-size: 11px; font-weight: 700; color: var(--color-primary, #0F766E);">${this.currentStep + 1} / ${this.steps.length}</span>
          <button id="tourBtnClose" style="background: transparent; border: none; font-size: 15px; color: var(--color-text-muted, #94A3B8); cursor: pointer; padding: 2px 4px; line-height: 1;">✕</button>
        </div>
        <h4 style="font-size: 14px; font-weight: 700; color: var(--color-text-main, #1E293B); margin: 0 0 4px 0;">${step.title}</h4>
        <p style="font-size: 12px; color: var(--color-text-secondary, #64748B); line-height: 1.45; margin: 0 0 12px 0;">${step.desc}</p>
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <button id="tourBtnSkip" style="font-size: 11px; color: var(--color-text-secondary, #64748B); background: transparent; border: none; cursor: pointer; padding: 2px 4px;">跳过</button>
          <div style="display: flex; gap: 6px;">
            ${this.currentStep > 0 ? '<button id="tourBtnPrev" style="padding: 4px 10px; font-size: 11px; color: var(--color-text-main, #1E293B); background: var(--color-card-bg, #FFFFFF); border: 1px solid var(--color-border, #E2E8F0); border-radius: 6px; cursor: pointer;">上一步</button>' : ''}
            <button id="tourBtnNext" style="padding: 4px 12px; font-size: 11px; font-weight: 600; color: #ffffff; background: var(--color-primary, #0F766E); border-radius: 6px; border: 1px solid var(--color-primary, #0F766E); cursor: pointer;">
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
function openDrawerGlobal() {
  const drawer = document.getElementById('basketDrawer');
  const overlay = document.getElementById('basketDrawerOverlay');
  if (drawer && overlay) {
    drawer.classList.remove('translate-x-full');
    overlay.classList.remove('hidden');
    renderBasketDrawer();
  }
}
function closeDrawerGlobal() {
  const drawer = document.getElementById('basketDrawer');
  const overlay = document.getElementById('basketDrawerOverlay');
  if (drawer && overlay) {
    drawer.classList.add('translate-x-full');
    overlay.classList.add('hidden');
  }
}

// ==========================================
// 3. 核心交互事件绑定
// ==========================================
function initEvents() {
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
  document.addEventListener('pointerup', () => {
    let changed = false;
    document.querySelectorAll('.answer-space-resizable').forEach(element => {
      const id = element.getAttribute('data-question-id');
      const height = Math.round(element.getBoundingClientRect().height);
      if (id && height >= 56 && height <= 600 && state.answerSpaceHeights[id] !== height) {
        state.answerSpaceHeights[id] = height;
        changed = true;
      }
    });
    if (changed) {
      saveAnswerSpaceHeights();
      if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
        window.MyPapersModule.syncSaveButtonState();
      }
    }
  });

  // Navigation
  document.getElementById('navBankBtn')?.addEventListener('click', () => switchView('bank'));
  document.getElementById('navGraphBtn')?.addEventListener('click', () => switchView('graph'));
  document.getElementById('navProceduralBtn')?.addEventListener('click', () => switchView('procedural'));
  document.getElementById('navPaperBtn')?.addEventListener('click', () => switchView('myPapers'));

  document.getElementById('mobileNavBank')?.addEventListener('click', () => switchView('bank'));
  document.getElementById('mobileNavGraph')?.addEventListener('click', () => switchView('graph'));
  document.getElementById('mobileNavProcedural')?.addEventListener('click', () => switchView('procedural'));
  document.getElementById('mobileNavPaper')?.addEventListener('click', () => switchView('myPapers'));

  // 返回按钮 & 保存组卷按钮
  document.getElementById('btnBackToMyPapers')?.addEventListener('click', () => switchView('myPapers'));
  const backBtn = document.getElementById('btnBackToBank');
  if (backBtn) backBtn.addEventListener('click', () => switchView('bank'));
  document.getElementById('btnSavePaperToolbar')?.addEventListener('click', () => {
    if (window.MyPapersModule) window.MyPapersModule.openSavePaperModal({ mode: 'save' });
  });
  document.getElementById('btnSavePaperDrawer')?.addEventListener('click', () => {
    closeDrawerGlobal();
    if (window.MyPapersModule) window.MyPapersModule.openSavePaperModal({ mode: 'save' });
  });

  // Drawer Open/Close
  document.getElementById('btnOpenBasket').addEventListener('click', openDrawerGlobal);
  document.getElementById('btnCloseBasket').addEventListener('click', closeDrawerGlobal);
  document.getElementById('basketDrawerOverlay').addEventListener('click', closeDrawerGlobal);
  document.getElementById('btnDrawerGoPaper').addEventListener('click', () => {
    closeDrawerGlobal();
    switchView('paper');
  });

  // Clear Basket
  const clearBasket = () => {
    state.selectedIds.clear();
    updateStats();
    renderQuestionList();
    renderBasketDrawer();
    showToast('试题篮已清空', 'info');
  };
  document.getElementById('btnClearBasket').addEventListener('click', clearBasket);
  document.getElementById('btnClearBasketDrawer').addEventListener('click', clearBasket);

  // Chapter filter
  function applyChapterFilter(chapVal) {
    state.chapterFilter = chapVal;
    state.pedagogyFilter = 'all';
    state.currentPage = 1;
    saveUiPreferences();
    updateMobileCatalogBadge();
    document.querySelectorAll('.chapter-tree-btn').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-chapter') === chapVal);
    });
    document.querySelectorAll('.filter-pedagogy-btn').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-pedagogy') === 'all');
    });
    renderQuestionList();
    const bankSection = document.getElementById('viewQuestionBank');
    if (bankSection) {
      window.scrollTo({ top: Math.max(0, bankSection.offsetTop - 60), behavior: 'smooth' });
    }
    if (window.innerWidth < 1024) {
      const catalogBody = document.getElementById('catalogBodyContainer');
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
  document.querySelectorAll('.chapter-tree-btn').forEach(btn => {
    btn.addEventListener('click', () => applyChapterFilter(btn.getAttribute('data-chapter')));
  });

  // Select All (Current Page Only)
  document.getElementById('btnSelectAll').addEventListener('click', () => {
    const { pageQuestions } = getCurrentPageQuestions();
    if (!pageQuestions.length) {
      showToast('当前页没有可加入的题目', 'info');
      return;
    }
    pageQuestions.forEach(q => state.selectedIds.add(q.id));
    updateStats();
    renderQuestionList();
    renderBasketDrawer();
    showToast(`已将本页 ${pageQuestions.length} 道题目加入试题篮！`, 'success');
  });

  // Filters: Type, Difficulty & Pedagogy
  document.querySelectorAll('#typeFilters .filter-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#typeFilters .filter-type-btn').forEach(b => {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      state.typeFilter = btn.getAttribute('data-type');
      state.currentPage = 1;
      saveUiPreferences();
      renderQuestionList();
    });
  });

  document.querySelectorAll('.filter-pedagogy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pedagogy-btn').forEach(b => {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      state.pedagogyFilter = btn.getAttribute('data-pedagogy') || 'all';
      state.currentPage = 1;
      saveUiPreferences();
      renderQuestionList();
    });
  });

  document.querySelectorAll('.filter-diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-diff-btn').forEach(b => {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      state.diffFilter = btn.getAttribute('data-diff');
      state.currentPage = 1;
      saveUiPreferences();
      renderQuestionList();
    });
  });

  // Search
  let searchDebounceTimer = null;
  document.getElementById('searchInput').addEventListener('input', (e) => {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      state.searchKeyword = e.target.value.trim();
      state.currentPage = 1;
      saveUiPreferences();
      renderQuestionList();
    }, 300);
  });

  // 教师解析模式（精简复选框交互）
  const teacherToggle = document.getElementById('toggleTeacherMode');
  if (teacherToggle) {
    teacherToggle.addEventListener('change', (e) => {
      state.paperViewMode = e.target.checked ? 'teacher' : 'student';
      saveUiPreferences();
      renderPaper();
    });
  }

  // 单双栏排版切换
  const layoutSingle = document.getElementById('btnLayoutSingle');
  const layoutDouble = document.getElementById('btnLayoutDouble');
  if (layoutSingle && layoutDouble) {
    layoutSingle.addEventListener('click', () => {
      state.isDoubleColumn = false;
      layoutSingle.classList.add('is-active');
      layoutDouble.classList.remove('is-active');
      saveUiPreferences();
      renderPaper();
    });
    layoutDouble.addEventListener('click', () => {
      state.isDoubleColumn = true;
      layoutDouble.classList.add('is-active');
      layoutSingle.classList.remove('is-active');
      saveUiPreferences();
      renderPaper();
    });
  }

  // 题目排列顺序切换（按加入顺序 / 按题型分组）
  function setPaperOrderMode(mode) {
    state.paperOrderMode = mode === 'type' ? 'type' : 'added';
    syncUiToState();
    saveUiPreferences();
    renderBasketDrawer();
    renderPaper();
    showToast(state.paperOrderMode === 'added' ? '已切换为：按加入顺序排列' : '已切换为：按题型分组排列', 'info');
  }
  document.getElementById('btnOrderByAdded')?.addEventListener('click', () => setPaperOrderMode('added'));
  document.getElementById('btnOrderByType')?.addEventListener('click', () => setPaperOrderMode('type'));
  document.getElementById('btnDrawerOrderByAdded')?.addEventListener('click', () => setPaperOrderMode('added'));
  document.getElementById('btnDrawerOrderByType')?.addEventListener('click', () => setPaperOrderMode('type'));

  // 整卷截图复制、打印与 Word 导出（Word 导出引擎按需加载）
  document.getElementById('btnScreenshotPaper')?.addEventListener('click', () => {
    const selected = typeof getSelectedQuestions === 'function' ? getSelectedQuestions() : [];
    if (!selected.length) {
      if (typeof showToast === 'function') showToast('试题篮为空，请先选题后再截图', 'warn');
      return;
    }
    const printArea = document.getElementById('printArea');
    const btn = document.getElementById('btnScreenshotPaper');
    const isTeacher = state.paperViewMode === 'teacher';
    const customTitle = (state.paperTitle || '').trim();
    const baseName = customTitle ? customTitle.replace(/[\\/:*?"<>|]+/g, '_').slice(0, 40) : '排版试卷';
    if (printArea && typeof window.captureElementScreenshot === 'function') {
      window.captureElementScreenshot(printArea, btn, {
        label: customTitle || '排版试卷',
        modeLabel: isTeacher ? '（教师解析版）' : '（学生版）',
        fileName: `${baseName}_${isTeacher ? '教师版' : '学生版'}.png`
      });
    }
  });
  document.getElementById('btnPrintPaper').addEventListener('click', () => {
    window.print();
  });
  document.getElementById('btnExportWord').addEventListener('click', async () => {
    try {
      if (typeof exportWordDoc !== 'function' && typeof window.ensureDocxExportLoaded === 'function') {
        await window.ensureDocxExportLoaded();
      }
      if (typeof exportWordDoc === 'function') {
        await exportWordDoc();
      }
    } catch (err) {
      console.error('Failed to run Word export:', err);
    }
  });

  // 引导按钮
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
  if (typeof location !== 'undefined' && /^#\/procedural(?:\/|$)/.test(location.hash || '')) {
    state.currentView = 'procedural';
  }
  switchView(state.currentView);
  setTimeout(renderMath, 80);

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

  let tourDone = false;
  try {
    tourDone = Boolean(localStorage.getItem('math_exam_tour_done'));
  } catch (error) {
    tourDone = true;
  }
  if (!tourDone) {
    setTimeout(() => {
      tourInstance.start();
    }, 450);
  }
}

bootstrapApp();
document.addEventListener('DOMContentLoaded', bootstrapApp);
window.addEventListener('load', () => {
  bootstrapApp();
  renderMath();
});
