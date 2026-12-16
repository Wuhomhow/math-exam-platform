/**
 * 题典网 · 全局命令面板 (⌘K)、学科下拉、键盘快捷键与加题飞入动效
 */
(function (global) {
  let activeIndex = 0;
  let currentItems = [];
  let focusedCardIndex = -1;

  function isEditableTarget(el) {
    if (!el) return false;
    const tag = (el.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
  }

  /* ========================================================================
     1. 学科下拉切换器交互
     ======================================================================== */
  function initSubjectDropdown() {
    const trigger = document.getElementById('btnSubjectDropdown');
    const menu = document.getElementById('subjectDropdownMenu');
    if (!trigger || !menu) return;

    const closeMenu = () => {
      menu.classList.add('hidden');
      trigger.setAttribute('aria-expanded', 'false');
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    menu.addEventListener('click', (e) => {
      if (e.target.closest('button[data-subject]')) {
        closeMenu();
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#subjectSwitcher')) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ========================================================================
     2. 飞入试题篮微动效
     ======================================================================== */
  function flyToBasket(sourceEl) {
    if (!sourceEl || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      return;
    }
    const fab = document.getElementById('btnOpenBasketFab');
    const headerBtn = document.getElementById('btnOpenBasket');
    const targetEl = (fab && fab.offsetParent !== null) ? fab : headerBtn;
    if (!targetEl) return;

    const from = sourceEl.getBoundingClientRect();
    const to = targetEl.getBoundingClientRect();
    const dot = document.createElement('div');
    dot.className = 'fly-to-basket-dot';
    dot.style.left = `${from.left + from.width / 2 - 7}px`;
    dot.style.top = `${from.top + from.height / 2 - 7}px`;
    document.body.appendChild(dot);

    requestAnimationFrame(() => {
      const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
      const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
      dot.style.transform = `translate(${dx}px, ${dy}px) scale(0.4)`;
      dot.style.opacity = '0.2';
    });

    setTimeout(() => {
      dot.remove();
      ['basketBadge', 'mobileBasketBadge'].forEach((id) => {
        const badge = document.getElementById(id);
        if (badge && !badge.classList.contains('hidden') && !badge.classList.contains('is-empty')) {
          badge.classList.remove('badge-pop');
          void badge.offsetWidth;
          badge.classList.add('badge-pop');
        }
      });
    }, 460);
  }
  global.flyToBasket = flyToBasket;

  /* ========================================================================
     3. ⌘K 全局命令面板
     ======================================================================== */
  function getStaticCommands() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return [
      { id: 'view-bank', label: '前往：题库选题', hint: '页面', icon: 'book', run: () => document.getElementById('navBankBtn')?.click() },
      { id: 'view-graph', label: '前往：题目图谱', hint: '页面', icon: 'network', run: () => document.getElementById('navGraphBtn')?.click() },
      { id: 'view-proc', label: '前往：程序性知识', hint: '页面', icon: 'play', run: () => document.getElementById('navProceduralBtn')?.click() },
      { id: 'view-papers', label: '前往：我的组卷', hint: '页面', icon: 'document', run: () => document.getElementById('navPaperBtn')?.click() },
      { id: 'view-paper-preview', label: '前往：试卷排版与预览中心', hint: '排版', icon: 'document', run: () => (typeof window.switchView === 'function' ? window.switchView('paper') : document.getElementById('btnDrawerGoPaper')?.click()) },
      { id: 'export-pdf', label: '导出当前试卷为 PDF / 打印试卷', hint: '导出', icon: 'print', run: () => (window.PaperPdfExporter ? window.PaperPdfExporter.openExportModal() : document.getElementById('btnPrintPaper')?.click()) },
      { id: 'export-word', label: '导出当前试卷为 Word (.docx)', hint: '导出', icon: 'download', run: () => { if (typeof window.switchView === 'function' && typeof state !== 'undefined' && state.currentView !== 'paper') window.switchView('paper'); setTimeout(() => document.getElementById('btnExportWord')?.click(), 60); } },
      { id: 'sub-math', label: '切换学科：初中数学', hint: '学科', icon: 'layers', run: () => document.getElementById('btnSubjectMath')?.click() },
      { id: 'sub-physics', label: '切换学科：初中物理', hint: '学科', icon: 'layers', run: () => document.getElementById('btnSubjectPhysics')?.click() },
      { id: 'sub-english', label: '切换学科：初中英语', hint: '学科', icon: 'layers', run: () => document.getElementById('btnSubjectEnglish')?.click() },
      { id: 'open-basket', label: '打开试题篮抽屉', hint: '操作', icon: 'cart', run: () => (typeof window.openDrawerGlobal === 'function' ? window.openDrawerGlobal() : document.getElementById('btnOpenBasket')?.click()) },
      { id: 'toggle-theme', label: isDark ? '切换为浅色模式' : '切换为深色模式', hint: '外观', icon: isDark ? 'sun' : 'moon', run: () => window.TidianTheme?.toggleTheme() }
    ];
  }

  function buildResults(query) {
    const q = (query || '').trim().toLowerCase();
    const items = [];
    const base = getStaticCommands();

    if (!q) {
      return base;
    }

    // 1. 匹配快捷命令
    base.forEach((cmd) => {
      if (cmd.label.toLowerCase().includes(q) || cmd.hint.toLowerCase().includes(q)) {
        items.push(cmd);
      }
    });

    // 2. 直接在题库搜索该关键词
    items.unshift({
      id: 'search-bank-query',
      label: `在题库中搜索「${query.trim()}」`,
      hint: '搜题',
      icon: 'search',
      run: () => {
        document.getElementById('navBankBtn')?.click();
        const input = document.getElementById('searchInput');
        if (input) {
          input.value = query.trim();
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.focus();
        }
      }
    });

    // 3. 匹配知识图谱节点（前 6 条）
    if (Array.isArray(window.KNOWLEDGE_NODES) && window.KNOWLEDGE_NODES.length > 0) {
      let matched = 0;
      for (const node of window.KNOWLEDGE_NODES) {
        if (!node || !node.name) continue;
        if (String(node.name).toLowerCase().includes(q) || String(node.chapter || '').toLowerCase().includes(q)) {
          items.push({
            id: `kp-${node.id}`,
            label: node.name,
            hint: node.chapter ? `考点 · ${node.chapter}` : '知识图谱',
            icon: 'network',
            run: () => {
              document.getElementById('navGraphBtn')?.click();
              setTimeout(() => {
                const gInput = document.getElementById('graphSearchInput');
                if (gInput) {
                  gInput.value = node.name;
                  gInput.dispatchEvent(new Event('input', { bubbles: true }));
                }
              }, 120);
            }
          });
          matched++;
          if (matched >= 6) break;
        }
      }
    }

    return items;
  }

  function renderPaletteResults(query) {
    const box = document.getElementById('cmdkResults');
    if (!box) return;
    currentItems = buildResults(query);
    activeIndex = 0;
    const renderIcon = typeof window.icon === 'function' ? window.icon : () => '';

    if (currentItems.length === 0) {
      box.innerHTML = `<div class="py-8 text-center text-xs text-[#6E6E73]">没有找到匹配的命令或考点</div>`;
      return;
    }

    box.innerHTML = currentItems.map((item, idx) => `
      <button type="button" class="cmdk-item${idx === activeIndex ? ' is-active' : ''}" data-cmdk-idx="${idx}">
        <span class="inline-flex items-center gap-2.5 min-w-0">
          ${renderIcon(item.icon, 16, 'opacity-75')}
          <span class="truncate font-medium">${item.label.replace(/</g, '&lt;')}</span>
        </span>
        <span class="text-xs opacity-60 shrink-0">${item.hint}</span>
      </button>
    `).join('');
  }

  function openPalette() {
    const modal = document.getElementById('commandPaletteModal');
    const input = document.getElementById('cmdkInput');
    if (!modal || !input) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    input.value = '';
    renderPaletteResults('');
    setTimeout(() => input.focus(), 20);
  }

  function closePalette() {
    const modal = document.getElementById('commandPaletteModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function executeIndex(idx) {
    const item = currentItems[idx];
    if (!item) return;
    closePalette();
    try {
      item.run();
    } catch (e) {
      console.error('[CommandPalette] run error:', e);
    }
  }

  function initCommandPalette() {
    const modal = document.getElementById('commandPaletteModal');
    const input = document.getElementById('cmdkInput');
    const box = document.getElementById('cmdkResults');
    const trigger = document.getElementById('btnOpenCmdK');
    if (!modal || !input || !box) return;

    trigger?.addEventListener('click', openPalette);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePalette();
    });

    input.addEventListener('input', () => {
      renderPaletteResults(input.value);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentItems.length) {
          activeIndex = (activeIndex + 1) % currentItems.length;
          updateActiveHighlight();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentItems.length) {
          activeIndex = (activeIndex - 1 + currentItems.length) % currentItems.length;
          updateActiveHighlight();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeIndex(activeIndex);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      }
    });

    box.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cmdk-idx]');
      if (!btn) return;
      executeIndex(Number(btn.dataset.cmdkIdx));
    });

    function updateActiveHighlight() {
      box.querySelectorAll('.cmdk-item').forEach((el, i) => {
        el.classList.toggle('is-active', i === activeIndex);
        if (i === activeIndex) el.scrollIntoView({ block: 'nearest' });
      });
    }
  }

  /* ========================================================================
     4. 题库键盘导航 (J/K 切题, A 加篮, E 解析) & ⌘K 全局热键
     ======================================================================== */
  function initGlobalShortcuts() {
    document.addEventListener('keydown', (e) => {
      // ⌘K / Ctrl+K 打开命令面板
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const modal = document.getElementById('commandPaletteModal');
        if (modal && !modal.classList.contains('hidden')) {
          closePalette();
        } else {
          openPalette();
        }
        return;
      }

      if (isEditableTarget(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;

      // 仅在题库视图且没有弹窗打开时响应 J/K/A/E
      const bankView = document.getElementById('viewQuestionBank');
      const cmdkOpen = !document.getElementById('commandPaletteModal')?.classList.contains('hidden');
      const simOpen = !document.getElementById('similarQuestionsModal')?.classList.contains('hidden');
      if (!bankView || bankView.classList.contains('hidden') || cmdkOpen || simOpen) return;

      const cards = Array.from(bankView.querySelectorAll('#questionList .question-card'));
      if (!cards.length) return;

      const key = e.key.toLowerCase();
      if (key === 'j' || key === 'k') {
        e.preventDefault();
        cards.forEach((c) => c.classList.remove('is-keyboard-focus'));
        if (key === 'j') {
          focusedCardIndex = Math.min(cards.length - 1, focusedCardIndex + 1);
        } else {
          focusedCardIndex = Math.max(0, focusedCardIndex <= 0 ? 0 : focusedCardIndex - 1);
        }
        const card = cards[focusedCardIndex];
        if (card) {
          card.classList.add('is-keyboard-focus');
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } else if (key === 'a' && focusedCardIndex >= 0 && cards[focusedCardIndex]) {
        const btn = cards[focusedCardIndex].querySelector('.btn-toggle-cart');
        if (btn) {
          e.preventDefault();
          btn.click();
        }
      } else if (key === 'e' && focusedCardIndex >= 0 && cards[focusedCardIndex]) {
        const btn = cards[focusedCardIndex].querySelector('.btn-toggle-analysis');
        if (btn) {
          e.preventDefault();
          btn.click();
        }
      }
    });
  }

  /* ========================================================================
     5. 移动端悬浮试题篮与空状态按钮绑定
     ======================================================================== */
  function initExtraBindings() {
    document.getElementById('btnOpenBasketFab')?.addEventListener('click', () => {
      if (typeof window.openDrawerGlobal === 'function') {
        window.openDrawerGlobal();
      } else {
        document.getElementById('btnOpenBasket')?.click();
      }
    });

    document.getElementById('btnEmptyResetFilters')?.addEventListener('click', () => {
      const clearBtn = document.querySelector('#activeFilterBar button[data-reset-all], #btnClearSearchInput');
      if (typeof window.resetAllBankFilters === 'function') {
        window.resetAllBankFilters();
      } else {
        const searchEl = document.getElementById('searchInput');
        if (searchEl) {
          searchEl.value = '';
          searchEl.dispatchEvent(new Event('input', { bubbles: true }));
        }
        document.querySelector('#typeFilters button[data-type="all"]')?.click();
        document.querySelector('#diffFilters button[data-diff="all"]')?.click();
        document.getElementById('treeChapterAll')?.click();
      }
    });

    document.getElementById('btnEmptyGoGraph')?.addEventListener('click', () => {
      document.getElementById('navGraphBtn')?.click();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSubjectDropdown();
    initCommandPalette();
    initGlobalShortcuts();
    initExtraBindings();
  });

  global.CommandPalette = { open: openPalette, close: closePalette };
})(window);
