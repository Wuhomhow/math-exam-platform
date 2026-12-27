// ==========================================================================
// 题典网 · 初中英语题库、名校真题卷、智能随机组卷与卷面排版模块
// ==========================================================================
(function () {
  const TYPES = ['语法选择', '完形填空', '阅读理解', '配对阅读', '选词填空', '读写综合', '书面表达'];
  const CN_NUMS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const GRADES = ['初一', '初二', '初三'];
  const SEMESTERS = ['上册', '下册'];
  const DIFFS = ['易', '中', '难'];
  const LETTERS = 'ABCDEFGH';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function stripHtml(s) {
    if (!s || typeof s !== 'string') return '';
    return s
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getSubCount(it) {
    return it && Array.isArray(it.qs) ? it.qs.length : 0;
  }

  function getTotalSubCount(items) {
    return (items || []).reduce((sum, it) => sum + getSubCount(it), 0);
  }

  function shortTitle(it) {
    if (!it) return '';
    return String(it.title || '').replace(/^[七八九][上下][^·]*·\s*/, '') || it.sectionTitle || it.type || '';
  }

  function shiftBlanks(s, start, isHtml) {
    if (!s || !start || start === 1) return s || '';
    return isHtml
      ? s.replace(/<u>((?:\s|&nbsp;)*)(\d+)((?:\s|&nbsp;)*)<\/u>/g, (_, a, d, b) => `<u>${a}${start + parseInt(d, 10) - 1}${b}</u>`)
      : s.replace(/___(\d+)___/g, (_, d) => `___${start + parseInt(d, 10) - 1}___`);
  }

  function isEmbeddedBlankOpts(it) {
    if (!it) return false;
    return it.type === '配对阅读' || (
      it.type !== '选词填空' &&
      Array.isArray(it.qs) &&
      it.qs.length > 0 &&
      it.qs.every(q => (!q.opts || !q.opts.length) && (!q.q || /^\(?\d+\)?$/.test(String(q.q).trim())))
    );
  }

  function isSentenceTrans(it) {
    if (!it) return false;
    return it.type === '选词填空' && /句子翻译|完成句子/.test((it.sectionTitle || '') + (it.title || ''));
  }

  function fmtQ(s) {
    const str = String(s == null ? '' : s);
    return (str.includes('<img') || str.includes('<br>') || str.includes('<div') || str.includes('<u>'))
      ? str
      : esc(str);
  }

  function renderPassageHtml(it, start = 1) {
    if (!it) return '';
    if (it.passageHtml) {
      return `<div class="source-art">${shiftBlanks(it.passageHtml, start, true)}</div>`;
    }
    if (it.passage) {
      return `<div class="pass">${esc(shiftBlanks(it.passage, start, false))}</div>`;
    }
    return '';
  }

  function renderSubQuestionsHtml(it, start = 1) {
    if (!it || !Array.isArray(it.qs) || it.qs.length === 0) return '';
    if (isSentenceTrans(it)) {
      return it.qs.map((_, i) => `<div class="en-q"><b>${start + i}.</b><div class="en-rw-ans-line"></div></div>`).join('');
    }
    if (it.type === '选词填空') {
      return `<div class="en-cloze-ans-lines">${it.qs.map((_, i) => `<span>${start + i}. __________</span>`).join('')}</div>`;
    }
    if (isEmbeddedBlankOpts(it)) {
      return '';
    }
    const isInline = it.type === '语法选择' || it.type === '完形填空';
    return it.qs.map((q, i) => {
      const qText = String(q.q || '');
      const isWriting = (it.type === '读写综合' && (qText.includes('B．书面表达') || qText.includes('B. 书面表达') || qText.includes('B.书面表达'))) || it.type === '书面表达';
      if (isInline || !qText || /^\(?\d+\)?$/.test(qText.trim())) {
        const optsHtml = (q.opts || []).map((o, j) => {
          const optStr = String(o == null ? '' : o);
          return `<span>${LETTERS[j] || ''}. ${(optStr.includes('<img') || optStr.includes('<u>')) ? optStr : esc(optStr)}</span>`;
        }).join('');
        return `<div class="en-q en-grammar-q"><b>${start + i}.</b><div class="en-opts">${optsHtml}</div></div>`;
      }
      const rwLine = (it.type === '读写综合' && !isWriting) ? '<div class="en-rw-ans-line"></div>' : '';
      const essayLines = isWriting ? `<div class="en-essay-lines">${Array(10).fill('<div class="en-essay-line"></div>').join('')}</div>` : '';
      const optsBlock = (q.opts && q.opts.length)
        ? `<div class="en-opts">${q.opts.map((o, j) => {
            const optStr = String(o == null ? '' : o);
            return `<span>${LETTERS[j] || ''}. ${(optStr.includes('<img') || optStr.includes('<u>')) ? optStr : esc(optStr)}</span>`;
          }).join('')}</div>`
        : '';
      return `<div class="en-q">${isWriting ? '' : `<b>${start + i}.</b> `}${fmtQ(qText)}${rwLine}${essayLines}${optsBlock}</div>`;
    }).join('');
  }

  function renderAnalysisHtml(it, start = 1) {
    if (!it || !Array.isArray(it.qs)) return '';
    const multi = it.qs.length > 1;
    const isLong = it.type === '读写综合' || it.type === '书面表达';
    const ansLine = it.qs.map((q, i) => {
      const prefix = multi ? `【小题${start + i}】` : '';
      return `${prefix}${esc(q.ans || '').replace(/\n/g, '<br>')}`;
    }).join(isLong ? '<br>' : '  ');
    const expLine = it.qs.map((q, i) => {
      const prefix = multi ? `【小题${start + i}】` : '';
      return `${prefix}${esc(q.exp || '').replace(/\n/g, '<br>')}`;
    }).join('<br>');
    return `
      <div class="space-y-1.5 text-xs sm:text-sm leading-relaxed text-[#1D1D1F]">
        <div><b class="text-[#0071E3]">【答案】</b><span class="font-medium text-[#1D1D1F]">${ansLine}</span></div>
        ${it.intro ? `<div><b class="text-[#0071E3]">【导语】</b><span>${esc(it.intro)}</span></div>` : ''}
        <div><b class="text-[#0071E3]">【详解】</b><div>${expLine}</div></div>
      </div>
    `;
  }

  function getSearchText(it) {
    if (!it) return '';
    if (it._enSearchText) return it._enSearchText;
    const parts = [
      it.title || '', it.paperTitle || '', it.sectionTitle || '', it.id || '',
      it.type || '', it.grade || '', it.semester || '', it.fullSemester || '',
      it.difficulty || '', (it.kp || []).join(' '), it.intro || '',
      it.passage || '', stripHtml(it.passageHtml || '')
    ];
    (it.qs || []).forEach(q => {
      parts.push(stripHtml(q.q || ''));
      (q.opts || []).forEach(o => parts.push(stripHtml(o || '')));
      parts.push(stripHtml(q.exp || ''), q.ans || '');
    });
    it._enSearchText = parts.join(' ').toLowerCase();
    return it._enSearchText;
  }

  function getMainBank() {
    return (typeof getEnglishBank === 'function' ? getEnglishBank() : []).filter(it => it && !it.paperOnly);
  }

  function getFamousPapers() {
    return typeof getEnglishFamousPapers === 'function' ? getEnglishFamousPapers() : [];
  }

  function getDiffBadgeClass(diff) {
    if (diff === '易') return 'q-meta-diff is-easy';
    if (diff === '难') return 'q-meta-diff is-hard';
    return 'q-meta-diff is-medium';
  }

  // Build English Paper Groups (preserves original famous paper sections when all items come from 1 famous paper)
  function getEnglishPaperGroups(items, orderMode = 'type') {
    const list = (items || []).filter(Boolean);
    if (!list.length) return [];
    if (orderMode === 'added') {
      return [['英语综合试题', list]];
    }
    if (orderMode === 'kp') {
      const diffRank = (it) => (it && it.difficulty === '易') ? 1 : ((it && it.difficulty === '难') ? 3 : 2);
      const manualKeys = (state.englishKpManualOrderKeys instanceof Set) ? state.englishKpManualOrderKeys : new Set();
      const map = new Map();
      list.forEach((it, idx) => {
        const tags = (it.kp || []).filter(k => k && !/^[六七八九]年级/.test(k));
        const key = (tags[0] || it.type || '综合考点').trim();
        if (!map.has(key)) map.set(key, { key, entries: [], firstIdx: idx });
        map.get(key).entries.push({ it, idx, rank: diffRank(it) });
      });
      return [...map.values()].map(g => {
        const sorted = manualKeys.has(g.key)
          ? g.entries
          : g.entries.slice().sort((a, b) => (a.rank - b.rank) || (a.idx - b.idx));
        return [g.key, sorted.map(e => e.it)];
      });
    }
    const pids = new Set(list.map(i => i.paperId).filter(Boolean));
    if (pids.size === 1 && list.every(i => i.paperId)) {
      const groups = [];
      list.forEach(it => {
        const secName = String(it.sectionTitle || it.type || '综合题').replace(/^[一二三四五六七八九十]+[、．.]\s*/, '');
        if (!groups.length || groups[groups.length - 1][0] !== secName) {
          groups.push([secName, [it]]);
        } else {
          groups[groups.length - 1][1].push(it);
        }
      });
      return groups;
    }
    const groups = [];
    const extraTypes = [...new Set(list.map(i => i.type))].filter(t => !TYPES.includes(t));
    TYPES.concat(extraTypes).forEach(t => {
      const arr = list.filter(i => i.type === t);
      if (arr.length) groups.push([t, arr]);
    });
    return groups;
  }

  // Sync grade pills in English mode (hide 六年级, adjust grid to 4 cols)
  function syncGradePillsForEnglish() {
    const pillsWrap = document.getElementById('bankGradePills');
    if (!pillsWrap) return;
    pillsWrap.classList.remove('grid-cols-5');
    pillsWrap.classList.add('grid-cols-4');
    const selected = state.englishSidebarGrade || '初一';
    const kw = String(state.englishSidebarSearch || '').trim();
    pillsWrap.querySelectorAll('.bank-grade-pill').forEach(btn => {
      const g = btn.getAttribute('data-bank-grade');
      if (g === '六年级') {
        btn.classList.add('hidden');
      } else {
        btn.classList.remove('hidden');
        btn.classList.toggle('is-active', !kw && g === selected);
      }
    });
  }

  function restoreGradePillsForMath() {
    const pillsWrap = document.getElementById('bankGradePills');
    if (!pillsWrap) return;
    pillsWrap.classList.remove('grid-cols-4');
    pillsWrap.classList.add('grid-cols-5');
    pillsWrap.querySelectorAll('.bank-grade-pill').forEach(btn => {
      btn.classList.remove('hidden');
    });
  }

  // Build Left Sidebar Catalog Tree for English (Grade -> Semester -> 7 Types + Famous Papers)
  function buildCatalogTree() {
    const container = document.getElementById('chapterNavigationTree');
    if (!container) return;

    syncGradePillsForEnglish();
    const mainItems = getMainBank();
    const famousPapers = getFamousPapers();

    const allCountEl = document.getElementById('allQuestionCount');
    if (allCountEl) allCountEl.textContent = `${mainItems.length} 题组`;

    const allBtn = document.getElementById('treeChapterAll');
    if (allBtn) {
      allBtn.classList.toggle('is-active', (state.englishCatalogFilter || 'all') === 'all');
    }

    const catSearchEl = document.getElementById('bankCatalogSearchInput');
    const targetCatSearch = state.englishSidebarSearch || '';
    if (catSearchEl) {
      catSearchEl.placeholder = '搜题型、话题或名校卷...';
      if (document.activeElement !== catSearchEl && catSearchEl.value !== targetCatSearch) {
        if (!targetCatSearch || catSearchEl.value.trim() !== targetCatSearch.trim()) {
          catSearchEl.value = targetCatSearch;
        }
      }
    }
    document.getElementById('btnClearBankCatalogSearch')?.classList.toggle('hidden', !(catSearchEl ? catSearchEl.value : targetCatSearch));

    const kw = String(state.englishSidebarSearch || '').trim().toLowerCase();
    const kwTokens = kw ? kw.split(/\s+/).filter(Boolean) : [];
    const activeGrade = state.englishSidebarGrade || '初一';
    const visibleGrades = kw ? GRADES : (activeGrade === 'all' ? GRADES : GRADES.filter(g => g === activeGrade));
    const activeFilter = state.englishCatalogFilter || 'all';

    let renderedCount = 0;
    const html = visibleGrades.map(grade => {
      const gradeItems = mainItems.filter(it => it.grade === grade);
      const gradePapers = famousPapers.filter(p => p.grade === grade);
      const semBlocks = [];

      SEMESTERS.forEach(sem => {
        const semItems = gradeItems.filter(it => it.semester === sem);
        const semPapers = gradePapers.filter(p => p.semester === sem);
        if (!semItems.length && !semPapers.length) return;

        const typeCounts = new Map();
        semItems.forEach(it => typeCounts.set(it.type, (typeCounts.get(it.type) || 0) + 1));
        const orderedTypes = TYPES.filter(t => typeCounts.has(t));

        const visibleTypes = kwTokens.length
          ? orderedTypes.filter(t => {
              const typeHay = `${t} ${grade}${sem} ${grade} ${sem}`.toLowerCase();
              return kwTokens.every(tok => typeHay.includes(tok));
            })
          : orderedTypes;

        const visiblePapers = kwTokens.length
          ? semPapers.filter(p => {
              const paperHay = [p.title, p.shortTitle, p.school, p.city, p.paperType, p.grade, p.semester].join(' ').toLowerCase();
              return kwTokens.every(tok => paperHay.includes(tok));
            })
          : semPapers;

        if (!visibleTypes.length && !visiblePapers.length) return;
        renderedCount++;

        const semKey = `sem:${grade}|${sem}`;
        const semHeader = (kw || activeGrade === 'all') ? `${grade} · ${sem}` : sem;
        const isSemActive = activeFilter === semKey;

        const typesHtml = visibleTypes.map(t => {
          const tKey = `type:${grade}|${sem}|${t}`;
          const isAct = activeFilter === tKey;
          return `
            <button type="button" class="chapter-tree-btn nav-topic-button ${isAct ? 'is-active' : ''}" data-en-cat="${esc(tKey)}">
              <span class="nav-topic-label truncate">${esc(t)}</span>
              <span class="nav-topic-count">${typeCounts.get(t)}</span>
            </button>
          `;
        }).join('');

        const papersHtml = visiblePapers.length ? `
          <div class="mt-2 pt-2 border-t border-black/5 space-y-1">
            <div class="px-1.5 text-xs font-semibold text-emerald-700 flex items-center justify-between">
              <span>🏫 名校真题套卷</span>
              <span>${visiblePapers.length} 份</span>
            </div>
            ${visiblePapers.map(p => {
              const pKey = `famous:${p.id}`;
              const isAct = activeFilter === pKey;
              return `
                <button type="button" class="chapter-tree-btn nav-topic-button ${isAct ? 'is-active' : ''}" data-en-cat="${esc(pKey)}" title="${esc(p.title)}">
                  <span class="nav-topic-label truncate">${esc(p.shortTitle || p.title)}</span>
                  <span class="nav-topic-count">${(p.itemIds || []).length}组</span>
                </button>
              `;
            }).join('')}
          </div>
        ` : '';

        semBlocks.push(`
          <div class="mb-3 last:mb-0">
            <button type="button" class="chapter-tree-btn nav-semester-label w-full text-left ${isSemActive ? 'is-active' : ''}" data-en-cat="${esc(semKey)}" title="查看${esc(grade + sem)}全部题组">
              <span>${esc(semHeader)}</span>
              <span>${semItems.length} 题组</span>
            </button>
            <div class="space-y-0.5 mt-1">${typesHtml}</div>
            ${papersHtml}
          </div>
        `);
      });

      return semBlocks.join('');
    }).filter(Boolean).join('');

    container.innerHTML = renderedCount > 0
      ? html
      : '<div class="py-8 text-center text-xs text-[#86868B]">未找到匹配的英语题型或名校套卷</div>';
  }

  function getCatalogPool() {
    const filter = state.englishCatalogFilter || 'all';
    if (filter.startsWith('famous:')) {
      const pid = filter.slice(7);
      const paper = getFamousPapers().find(p => p.id === pid);
      if (!paper) return [];
      return (paper.itemIds || []).map(id => getEnglishQuestionById(id)).filter(Boolean);
    }
    const main = getMainBank();
    if (filter.startsWith('sem:')) {
      const [g, s] = filter.slice(4).split('|');
      return main.filter(it => it.grade === g && it.semester === s);
    }
    if (filter.startsWith('type:')) {
      const [g, s, t] = filter.slice(5).split('|');
      return main.filter(it => it.grade === g && it.semester === s && it.type === t);
    }
    return main;
  }

  function getFilteredItems() {
    const kw = String(state.englishSearchKeyword || '').trim().toLowerCase();
    const tokens = kw ? kw.split(/\s+/).filter(Boolean) : [];
    const pool = getCatalogPool();
    return pool.filter(it => {
      if (state.englishTypeFilter !== 'all' && it.type !== state.englishTypeFilter) return false;
      if (state.englishDiffFilter !== 'all' && it.difficulty !== state.englishDiffFilter) return false;
      if (tokens.length) {
        const hay = getSearchText(it);
        if (!tokens.every(tok => hay.includes(tok))) return false;
      }
      return true;
    });
  }

  function getPageItems() {
    const filtered = getFilteredItems();
    const sortMode = document.getElementById('bankSortSelect')?.value || 'default';
    const diffRank = { '易': 1, '中': 2, '难': 3 };
    const ordered = (sortMode === 'diff-asc' || sortMode === 'diff-desc')
      ? [...filtered].sort((a, b) => {
          const delta = (diffRank[a.difficulty] ?? 99) - (diffRank[b.difficulty] ?? 99);
          return sortMode === 'diff-asc' ? delta : -delta;
        })
      : filtered;
    const isFamous = (state.englishCatalogFilter || '').startsWith('famous:');
    const pageSize = isFamous ? Math.max(filtered.length, 20) : (state.englishPageSize || 10);
    const totalCount = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    if (state.englishCurrentPage > totalPages) state.englishCurrentPage = totalPages;
    if (state.englishCurrentPage < 1) state.englishCurrentPage = 1;
    const startIndex = (state.englishCurrentPage - 1) * pageSize;
    return {
      isFamous,
      filtered,
      totalCount,
      totalPages,
      startIndex,
      pageItems: ordered.slice(startIndex, startIndex + pageSize)
    };
  }

  function syncFilterToolbar() {
    const pool = getCatalogPool();
    const typeCounts = { all: pool.length };
    TYPES.forEach(t => { typeCounts[t] = 0; });
    const diffCounts = { all: pool.length, '易': 0, '中': 0, '难': 0 };
    pool.forEach(it => {
      if (typeCounts[it.type] !== undefined) typeCounts[it.type]++;
      if (diffCounts[it.difficulty] !== undefined) diffCounts[it.difficulty]++;
    });

    const typeWrap = document.getElementById('typeFilters');
    if (typeWrap) {
      const curType = state.englishTypeFilter || 'all';
      typeWrap.innerHTML = [
        `<button class="filter-type-btn ${curType === 'all' ? 'is-active' : ''}" data-en-type="all">全部 (${typeCounts.all})</button>`,
        ...TYPES.map(t => `<button class="filter-type-btn ${curType === t ? 'is-active' : ''}" data-en-type="${esc(t)}">${esc(t)} (${typeCounts[t] || 0})</button>`)
      ].join('');
    }

    const diffWrap = document.getElementById('diffFilters');
    if (diffWrap) {
      const curDiff = state.englishDiffFilter || 'all';
      diffWrap.innerHTML = [
        `<button class="filter-diff-btn px-3 py-1 ${curDiff === 'all' ? 'is-active' : ''}" data-en-diff="all" data-diff-level="all">全部 (${diffCounts.all})</button>`,
        ...DIFFS.map((d, i) => `<button class="filter-diff-btn px-3 py-1 ${curDiff === d ? 'is-active' : ''}" data-en-diff="${esc(d)}" data-diff-level="${d === '易' ? 'easy' : d === '难' ? 'hard' : 'medium'}" ${diffCounts[d] ? '' : 'disabled'}>${esc(d)} (${diffCounts[d] || 0})</button>`)
      ].join('');
    }

    document.getElementById('pedagogyFilterRow')?.classList.add('hidden');
    document.getElementById('btnOpenEnglishAutoPaper')?.classList.remove('hidden');

    const searchInp = document.getElementById('searchInput');
    const targetEnSearch = state.englishSearchKeyword || '';
    if (searchInp) {
      searchInp.placeholder = '搜索英语篇章、题干、词汇、名校卷（按 / 快捷聚焦）...';
      if (document.activeElement !== searchInp && searchInp.value !== targetEnSearch) {
        if (!targetEnSearch || searchInp.value.trim() !== targetEnSearch.trim()) {
          searchInp.value = targetEnSearch;
        }
      }
    }
    document.getElementById('btnClearSearchInput')?.classList.toggle('hidden', !(searchInp ? searchInp.value : targetEnSearch));

    const toggleText = document.getElementById('togglePageAnalysisText');
    if (toggleText) {
      toggleText.textContent = state.englishPageAnalysisExpanded ? '收起本页解析' : '展开本页解析';
    }
  }

  function restoreFilterToolbarForMath() {
    const typeWrap = document.getElementById('typeFilters');
    if (typeWrap) {
      typeWrap.innerHTML = `
        <button class="filter-type-btn ${state.typeFilter === 'all' ? 'is-active' : ''}" data-type="all">全部</button>
        <button class="filter-type-btn ${state.typeFilter === 'choice' ? 'is-active' : ''}" data-type="choice">单选题</button>
        <button class="filter-type-btn ${state.typeFilter === 'blank' ? 'is-active' : ''}" data-type="blank">填空题</button>
        <button class="filter-type-btn ${state.typeFilter === 'judge' ? 'is-active' : ''}" data-type="judge">判断题</button>
        <button class="filter-type-btn ${state.typeFilter === 'calc' ? 'is-active' : ''}" data-type="calc">解答题</button>
      `;
    }
    const diffWrap = document.getElementById('diffFilters');
    if (diffWrap) {
      diffWrap.innerHTML = `
        <button class="filter-diff-btn px-3 py-1 ${state.diffFilter === 'all' ? 'is-active' : ''}" data-diff="all">全部</button>
        <button class="filter-diff-btn px-3 py-1 ${state.diffFilter === '容易' ? 'is-active' : ''}" data-diff="容易">容易</button>
        <button class="filter-diff-btn px-3 py-1 ${state.diffFilter === '较易' ? 'is-active' : ''}" data-diff="较易">较易</button>
        <button class="filter-diff-btn px-3 py-1 ${state.diffFilter === '中等' ? 'is-active' : ''}" data-diff="中等">中等</button>
        <button class="filter-diff-btn px-3 py-1 ${state.diffFilter === '较难' ? 'is-active' : ''}" data-diff="较难">较难</button>
      `;
    }
    document.getElementById('btnOpenEnglishAutoPaper')?.classList.add('hidden');
    const searchInp = document.getElementById('searchInput');
    if (searchInp) {
      searchInp.placeholder = '搜索题干、公式、考点标签（按 / 快捷聚焦）...';
      searchInp.value = state.searchKeyword || '';
    }
    const catSearch = document.getElementById('bankCatalogSearchInput');
    if (catSearch) {
      catSearch.placeholder = '搜章节或考点名称...';
      catSearch.value = state.sidebarSearch || '';
    }
    restoreGradePillsForMath();
  }

  function renderActiveFilterBar(matchCount) {
    const bar = document.getElementById('activeFilterBar');
    if (!bar) return;
    const tags = [];
    const cf = state.englishCatalogFilter || 'all';
    if (cf !== 'all') {
      if (cf.startsWith('famous:')) {
        const p = getFamousPapers().find(x => x.id === cf.slice(7));
        tags.push({ label: `名校卷：${p ? (p.shortTitle || p.title) : cf.slice(7)}`, resetKey: 'cat' });
      } else if (cf.startsWith('sem:')) {
        tags.push({ label: cf.slice(4).replace('|', ' · '), resetKey: 'cat' });
      } else if (cf.startsWith('type:')) {
        tags.push({ label: cf.slice(5).replace(/\|/g, ' · '), resetKey: 'cat' });
      }
    }
    if (state.englishTypeFilter !== 'all') tags.push({ label: `题型：${state.englishTypeFilter}`, resetKey: 'type' });
    if (state.englishDiffFilter !== 'all') tags.push({ label: `难度：${state.englishDiffFilter}`, resetKey: 'diff' });
    const enSearchTrimmed = String(state.englishSearchKeyword || '').trim();
    if (enSearchTrimmed) tags.push({ label: `搜索：“${enSearchTrimmed}”`, resetKey: 'search' });

    if (!tags.length) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
      return;
    }
    bar.classList.remove('hidden');
    bar.innerHTML = `
      <div class="flex flex-wrap items-center gap-1.5 min-w-0">
        <span class="text-[#86868B]">当前筛选（共 <b class="text-[#1D1D1F]">${matchCount}</b> 题组）：</span>
        ${tags.map(t => `
          <button type="button" class="en-remove-filter-chip inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-medium transition" data-reset-key="${t.resetKey}">
            <span class="truncate max-w-[200px]">${esc(t.label)}</span>
            <span class="text-xs leading-none opacity-75">×</span>
          </button>
        `).join('')}
      </div>
      <button type="button" id="btnResetAllEnFilters" class="text-[#0071E3] hover:underline font-medium shrink-0">重置全部</button>
    `;
    bar.querySelectorAll('.en-remove-filter-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-reset-key');
        if (key === 'cat') state.englishCatalogFilter = 'all';
        else if (key === 'type') state.englishTypeFilter = 'all';
        else if (key === 'diff') state.englishDiffFilter = 'all';
        else if (key === 'search') {
          state.englishSearchKeyword = '';
          const inp = document.getElementById('searchInput');
          if (inp) inp.value = '';
        }
        state.englishCurrentPage = 1;
        saveUiPreferences();
        buildCatalogTree();
        renderQuestionList();
      });
    });
    bar.querySelector('#btnResetAllEnFilters')?.addEventListener('click', () => {
      state.englishCatalogFilter = 'all';
      state.englishTypeFilter = 'all';
      state.englishDiffFilter = 'all';
      state.englishSearchKeyword = '';
      state.englishCurrentPage = 1;
      const inp = document.getElementById('searchInput');
      if (inp) inp.value = '';
      saveUiPreferences();
      buildCatalogTree();
      renderQuestionList();
    });
  }

  function updateMobileCatalogBadge() {
    const badge = document.getElementById('mobileActiveChapterBadge');
    if (!badge) return;
    const cf = state.englishCatalogFilter || 'all';
    if (cf === 'all') {
      badge.textContent = '全部英语题组';
    } else if (cf.startsWith('famous:')) {
      const p = getFamousPapers().find(x => x.id === cf.slice(7));
      badge.textContent = p ? (p.shortTitle || p.title).slice(0, 12) : '名校真题卷';
    } else if (cf.startsWith('type:')) {
      badge.textContent = cf.slice(5).split('|').pop();
    } else if (cf.startsWith('sem:')) {
      badge.textContent = cf.slice(4).replace('|', '');
    }
  }

  function renderQuestionList() {
    const container = document.getElementById('questionList');
    const emptyState = document.getElementById('emptyQuestionState');
    const pagEl = document.getElementById('questionPagination');
    if (!container) return;
    container.classList.add('is-updating');
    requestAnimationFrame(() => requestAnimationFrame(() => container.classList.remove('is-updating')));

    syncFilterToolbar();
    updateMobileCatalogBadge();

    const { isFamous, filtered, totalPages, startIndex, pageItems } = getPageItems();
    const summary = document.getElementById('bankResultSummary');
    if (summary) {
      summary.removeAttribute('aria-busy');
      summary.innerHTML = filtered.length
      ? `共 <b class="text-[#1D1D1F]">${filtered.length.toLocaleString()}</b> 题组 · 第 <b class="text-[#1D1D1F]">${state.englishCurrentPage}</b>/${totalPages} 页`
      : '共 <b class="text-[#1D1D1F]">0</b> 题组';
    }
    renderActiveFilterBar(filtered.length);

    let famousBannerHtml = '';
    if (isFamous) {
      const pid = state.englishCatalogFilter.slice(7);
      const paper = getFamousPapers().find(p => p.id === pid);
      if (paper) {
        const paperItems = (paper.itemIds || []).map(id => getEnglishQuestionById(id)).filter(Boolean);
        const totalSubs = getTotalSubCount(paperItems);
        const allIn = paperItems.length > 0 && paperItems.every(it => state.englishSelectedIds.has(it.id));
        famousBannerHtml = `
          <div class="ui-card p-4 sm:p-5 border-l-4 border-l-emerald-500 space-y-3">
            <div class="flex flex-wrap items-center gap-1.5 text-xs">
              <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">${esc(paper.grade)} · ${esc(paper.semester)}</span>
              <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-semibold">${esc(paper.paperType)}</span>
              <span class="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-medium">${esc(paper.city)} · ${esc(paper.school)}</span>
              <span class="text-[#86868B]">${esc(paper.year)}</span>
            </div>
            <h2 class="text-base sm:text-lg font-bold text-[#1D1D1F] leading-snug">${esc(paper.title)}</h2>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/5 text-xs">
              <span class="text-[#6E6E73]">整卷共 <b class="text-[#1D1D1F]">${paperItems.length}</b> 个大题组 / <b class="text-[#1D1D1F]">${totalSubs}</b> 小题（按原卷连续编排）</span>
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" id="btnEnFamousAddAll" data-pid="${esc(paper.id)}" class="btn-secondary px-3 py-1.5 font-semibold text-emerald-700 transition">${allIn ? '✓ 移出整卷题目' : '➕ 整卷一键入篮'}</button>
                <button type="button" id="btnEnFamousUseNow" data-pid="${esc(paper.id)}" class="btn-primary px-3.5 py-1.5 font-semibold transition">⚡ 一键排版 / 导出Word</button>
              </div>
            </div>
          </div>
        `;
      }
    }

    if (filtered.length === 0) {
      container.innerHTML = famousBannerHtml;
      if (emptyState) emptyState.classList.remove('hidden');
      if (pagEl) pagEl.classList.add('hidden');
      return;
    }
    if (emptyState) emptyState.classList.add('hidden');

    // Pagination
    if (pagEl) {
      if (totalPages <= 1) {
        pagEl.classList.add('hidden');
      } else {
        pagEl.classList.remove('hidden');
        const maxVisible = 5;
        let sp = Math.max(1, state.englishCurrentPage - Math.floor(maxVisible / 2));
        let ep = Math.min(totalPages, sp + maxVisible - 1);
        if (ep - sp + 1 < maxVisible) sp = Math.max(1, ep - maxVisible + 1);
        let btns = '';
        if (sp > 1) {
          btns += '<button class="page-nav-btn px-2.5 py-1 rounded font-medium" data-en-page="1">1</button>';
          if (sp > 2) btns += '<span class="px-1 text-[#6E6E73]">...</span>';
        }
        for (let p = sp; p <= ep; p++) {
          btns += `<button class="page-nav-btn px-2.5 py-1 rounded font-medium ${p === state.englishCurrentPage ? 'is-active' : ''}" data-en-page="${p}">${p}</button>`;
        }
        if (ep < totalPages) {
          if (ep < totalPages - 1) btns += '<span class="px-1 text-[#6E6E73]">...</span>';
          btns += `<button class="page-nav-btn px-2.5 py-1 rounded font-medium" data-en-page="${totalPages}">${totalPages}</button>`;
        }
        pagEl.innerHTML = `
          <div class="flex items-center space-x-1.5">
            <button id="btnEnPrevPage" class="px-2.5 py-1 rounded border border-black/10 text-[#1D1D1F] hover:bg-[#F5F5F7] disabled:opacity-30 disabled:pointer-events-none font-medium" ${state.englishCurrentPage <= 1 ? 'disabled' : ''}>&larr; 上一页</button>
            <div class="flex items-center space-x-1">${btns}</div>
            <button id="btnEnNextPage" class="px-2.5 py-1 rounded border border-black/10 text-[#1D1D1F] hover:bg-[#F5F5F7] disabled:opacity-30 disabled:pointer-events-none font-medium" ${state.englishCurrentPage >= totalPages ? 'disabled' : ''}>下一页 &rarr;</button>
          </div>
        `;
        pagEl.querySelectorAll('[data-en-page]').forEach(btn => {
          btn.addEventListener('click', () => {
            const p = parseInt(btn.getAttribute('data-en-page'), 10);
            if (p && p !== state.englishCurrentPage) {
              state.englishCurrentPage = p;
              saveUiPreferences();
              renderQuestionList();
              window.scrollTo({ top: Math.max(0, document.getElementById('viewQuestionBank').offsetTop - 60), behavior: 'smooth' });
            }
          });
        });
        pagEl.querySelector('#btnEnPrevPage')?.addEventListener('click', () => {
          if (state.englishCurrentPage > 1) {
            state.englishCurrentPage--;
            saveUiPreferences();
            renderQuestionList();
            window.scrollTo({ top: Math.max(0, document.getElementById('viewQuestionBank').offsetTop - 60), behavior: 'smooth' });
          }
        });
        pagEl.querySelector('#btnEnNextPage')?.addEventListener('click', () => {
          if (state.englishCurrentPage < totalPages) {
            state.englishCurrentPage++;
            saveUiPreferences();
            renderQuestionList();
            window.scrollTo({ top: Math.max(0, document.getElementById('viewQuestionBank').offsetTop - 60), behavior: 'smooth' });
          }
        });
      }
    }

    let runningSubNum = 1;
    container.innerHTML = famousBannerHtml + pageItems.map((it, idx) => {
      const qNum = startIndex + idx + 1;
      const startNo = isFamous ? runningSubNum : 1;
      runningSubNum += getSubCount(it);
      const isSelected = state.englishSelectedIds.has(it.id);
      const diffCls = getDiffBadgeClass(it.difficulty);
      const subCnt = getSubCount(it);
      const kpTags = (it.kp || []).filter(k => k && !/^[七八九]年级/.test(k)).slice(0, 3);

      const enRefBadgeHtml = window.PaperRefIndex ? window.PaperRefIndex.renderBadgeHtml('english', it.id, { excludePaperId: state.englishActivePaperId }) : '';
      return `
        <div class="question-card ${isSelected ? 'is-selected' : ''}" data-id="${esc(it.id)}">
          <div class="q-card-header flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="q-meta-num">题组 ${qNum}</span>
              <span class="q-meta-type">${esc(it.sectionTitle || it.type)}</span>
              <span class="q-meta-chapter">${esc(it.grade)} · ${esc(it.semester)}</span>
              <span class="${diffCls}">难度：${esc(it.difficulty)}</span>
              <span class="text-xs text-[#86868B]">共 ${subCnt} 小题</span>
              ${enRefBadgeHtml}
            </div>
            <div class="q-meta-kp">
              <span class="q-meta-kp-text">${esc(shortTitle(it))}${kpTags.length ? ' · ' + esc(kpTags.join(' / ')) : ''}</span>
            </div>
          </div>

          <div class="q-card-body en-passage-wrap text-sm leading-relaxed text-[#1D1D1F]">
            ${renderPassageHtml(it, startNo)}
            ${renderSubQuestionsHtml(it, startNo)}
          </div>

          <div id="analysis_${esc(it.id)}" class="${state.englishPageAnalysisExpanded ? '' : 'hidden'} q-analysis-panel">
            ${renderAnalysisHtml(it, startNo)}
          </div>

          <div data-html2canvas-ignore="true" class="q-card-footer flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1 sm:gap-1.5 text-xs">
              <button class="btn-toggle-analysis q-aux-btn" data-id="${esc(it.id)}">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                <span class="analysis-btn-text">${state.englishPageAnalysisExpanded ? '收起答案解析' : '查看答案解析'}</span>
              </button>
              <button class="btn-spotlight-question q-aux-btn" data-id="${esc(it.id)}" title="全屏课堂投屏讲题（默认左文右板分栏）">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <span>课堂投屏</span>
              </button>
              <button class="btn-screenshot-question q-aux-btn" data-id="${esc(it.id)}" data-label="${esc(shortTitle(it))}">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"></path></svg>
                <span class="screenshot-btn-text">截图复制</span>
              </button>
            </div>

            <button class="btn-toggle-cart ${isSelected ? 'is-remove' : ''} px-4 py-1.5 text-xs font-semibold transition-all flex items-center space-x-1.5" data-id="${esc(it.id)}">
              ${isSelected ? `
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                <span>已加入试题篮</span>
              ` : `
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                <span>加入试题篮</span>
              `}
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Bind famous paper banner actions
    container.querySelector('#btnEnFamousAddAll')?.addEventListener('click', (e) => {
      const pid = e.currentTarget.getAttribute('data-pid');
      const paper = getFamousPapers().find(p => p.id === pid);
      if (!paper) return;
      const ids = (paper.itemIds || []).filter(id => Boolean(getEnglishQuestionById(id)));
      const allIn = ids.length > 0 && ids.every(id => state.englishSelectedIds.has(id));
      if (allIn) {
        ids.forEach(id => state.englishSelectedIds.delete(id));
        if (typeof showToast === 'function') showToast(`已将《${paper.shortTitle || paper.title}》移出英语试题篮`, 'info');
      } else {
        ids.forEach(id => state.englishSelectedIds.add(id));
        state.englishPaperTitle = paper.title;
        if (typeof showToast === 'function') showToast(`已将《${paper.shortTitle || paper.title}》全卷 ${ids.length} 个题组加入英语试题篮`, 'success');
      }
      updateStats({ bump: !allIn });
      renderBasketDrawer();
      renderQuestionList();
    });

    container.querySelector('#btnEnFamousUseNow')?.addEventListener('click', (e) => {
      const pid = e.currentTarget.getAttribute('data-pid');
      const paper = getFamousPapers().find(p => p.id === pid);
      if (!paper) return;
      const ids = (paper.itemIds || []).filter(id => Boolean(getEnglishQuestionById(id)));
      state.englishSelectedIds = new Set(ids);
      state.englishPaperTitle = paper.title;
      state.englishPaperSubtitle = `${paper.city || ''} · ${paper.school || ''} · ${paper.year || ''}`.replace(/^ · | · $/g, '');
      state.englishPaperOrderMode = 'type';
      state.englishPaperViewMode = 'student';
      state.englishActivePaperId = null;
      saveUiPreferences();
      updateStats({ bump: true });
      renderBasketDrawer();
      switchView('paper');
      if (typeof showToast === 'function') showToast(`已载入《${paper.shortTitle || paper.title}》整卷，可直接导出 Word 或打印`, 'success');
    });

    // Bind card interactions
    container.querySelectorAll('.question-card').forEach(card => {
      card.addEventListener('dblclick', (event) => {
        if (event.target.closest('button, a, input, select, textarea, img')) return;
        card.querySelector('.btn-toggle-analysis')?.click();
      });
    });

    container.querySelectorAll('.btn-toggle-analysis').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const panel = document.getElementById(`analysis_${id}`);
        const textSpan = btn.querySelector('.analysis-btn-text');
        if (!panel) return;
        const isHidden = panel.classList.contains('hidden');
        panel.classList.toggle('hidden', !isHidden);
        if (textSpan) textSpan.textContent = isHidden ? '收起答案解析' : '查看答案解析';
      });
    });

    container.querySelectorAll('.btn-spotlight-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
          const catVal = state.englishCatFilter || 'all';
          const spScope = catVal.startsWith('famous:') ? `en:${catVal}` : 'en:bank';
          window.ClassroomSpotlight.open(id, filtered.map(item => item.id), { scopeKey: spScope, subject: 'english' });
        }
      });
    });

    container.querySelectorAll('.btn-screenshot-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.question-card');
        const label = btn.getAttribute('data-label') || '英语题组';
        if (card && typeof window.captureElementScreenshot === 'function') {
          const panel = card.querySelector('.q-analysis-panel');
          const hasAnalysis = Boolean(panel && !panel.classList.contains('hidden'));
          window.captureElementScreenshot(card, btn, {
            label,
            modeLabel: hasAnalysis ? '（含答案解析）' : '',
            fileName: `${label.replace(/[\\/:*?"<>|\s]+/g, '')}${hasAnalysis ? '_含解析' : ''}.png`
          });
        }
      });
    });

    container.querySelectorAll('.btn-toggle-cart').forEach(btn => {
      btn.addEventListener('click', () => {
        toggleCartItem(btn.getAttribute('data-id'));
      });
    });
  }

  // Render English Basket Drawer
  function renderEnglishBasketDrawer() {
    const container = document.getElementById('basketItemsList');
    if (!container) return;

    const selected = getSelectedEnglishQuestions();
    const totalSubs = getTotalSubCount(selected);
    const summaryWrap = document.getElementById('drawerSummaryCount')?.parentElement;
    if (summaryWrap) {
      summaryWrap.innerHTML = `已选 <b id="drawerSummaryCount" class="text-emerald-600">${selected.length}</b> 个题组（共 <b>${totalSubs}</b> 小题）`;
    }

    if (selected.length === 0) {
      container.innerHTML = `
        <div class="py-14 px-4 text-center space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-white shadow-sm border border-black/5 text-[#86868B] flex items-center justify-center mx-auto">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
          </div>
          <div class="text-sm font-semibold text-[#1D1D1F]">英语试题篮还是空的</div>
          <p class="text-xs text-[#86868B] leading-relaxed">在题库点击「加入试题篮」，或使用「⚡ 智能组卷」一键随机抽题组卷。</p>
          <div class="pt-1 flex items-center justify-center gap-2">
            <button type="button" id="btnEnEmptyDrawerAuto" class="btn-primary px-3.5 py-1.5 text-xs font-semibold">⚡ 智能组卷</button>
            <button type="button" id="btnEnEmptyDrawerFeatured" class="btn-secondary px-3.5 py-1.5 text-xs font-medium text-[#0071E3]">浏览名校精选卷</button>
          </div>
        </div>
      `;
      container.querySelector('#btnEnEmptyDrawerAuto')?.addEventListener('click', () => {
        if (typeof closeDrawerGlobal === 'function') closeDrawerGlobal();
        openAutoPaperModal();
      });
      container.querySelector('#btnEnEmptyDrawerFeatured')?.addEventListener('click', () => {
        if (typeof closeDrawerGlobal === 'function') closeDrawerGlobal();
        switchView('myPapers');
        setTimeout(() => document.getElementById('mpTabFeatured')?.click(), 30);
      });
      return;
    }

    const orderMode = (state.englishPaperOrderMode === 'added' || state.englishPaperOrderMode === 'kp') ? state.englishPaperOrderMode : 'type';
    const isAddedOrder = orderMode === 'added';
    document.getElementById('btnDrawerOrderByAdded')?.classList.toggle('is-active', orderMode === 'added');
    document.getElementById('btnDrawerOrderByType')?.classList.toggle('is-active', orderMode === 'type');
    document.getElementById('btnDrawerOrderByKp')?.classList.toggle('is-active', orderMode === 'kp');
    let draggedId = null;
    let draggedType = null;

    const renderItemCard = (it, num, isFirst, isLast, groupType = 'all') => `
      <div class="basket-drag-item p-3 space-y-1.5" draggable="true" data-basket-id="${esc(it.id)}" data-basket-type="${esc(groupType)}">
        <div class="flex items-center justify-between text-xs gap-1.5">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="basket-drag-handle shrink-0" title="按住上下拖拽调序">⋮⋮</span>
            <span class="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold shrink-0">#${num}</span>
            <span class="px-1.5 py-0.5 rounded-md bg-[#F5F5F7] text-[#1D1D1F] text-xs font-medium shrink-0">${esc(it.grade)}${esc(it.semester === '下册' ? '下' : '上')}</span>
            <span class="font-medium text-[#1D1D1F] shrink-0">${esc(it.type)}</span>
            <span class="text-xs text-[#86868B] shrink-0">${getSubCount(it)}小题</span>
          </div>
          <div class="flex items-center gap-0.5 shrink-0">
            <button class="drawer-move-btn text-[#86868B] hover:text-[#0071E3] p-1 disabled:opacity-25" data-id="${esc(it.id)}" data-offset="-1" title="上移" ${isFirst ? 'disabled' : ''}>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19V5m-7 7 7-7 7 7"></path></svg>
            </button>
            <button class="drawer-move-btn text-[#86868B] hover:text-[#0071E3] p-1 disabled:opacity-25" data-id="${esc(it.id)}" data-offset="1" title="下移" ${isLast ? 'disabled' : ''}>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m7-7-7 7-7-7"></path></svg>
            </button>
            <button class="drawer-remove-btn text-[#86868B] hover:text-[#D70015] p-1 ml-0.5" data-id="${esc(it.id)}" title="移出试题篮">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>
        <div class="text-xs text-[#6E6E73] line-clamp-1 pl-4">${esc(shortTitle(it))}</div>
      </div>
    `;

    if (isAddedOrder) {
      container.innerHTML = selected.map((it, idx) => renderItemCard(it, idx + 1, idx === 0, idx === selected.length - 1, 'all')).join('');
    } else {
      const groups = getEnglishPaperGroups(selected, orderMode);
      let runningIdx = 1;
      container.innerHTML = groups.map(([secName, list], gi) => {
        const cn = CN_NUMS[gi] || String(gi + 1);
        const cards = list.map((it, i) => renderItemCard(it, runningIdx++, i === 0, i === list.length - 1, secName)).join('');
        const heading = orderMode === 'kp' ? `考点${cn}：${esc(secName)}` : `${cn}、${esc(secName)}`;
        return `
          <details class="basket-type-group" open>
            <summary>
              <span class="truncate pr-2">${heading}</span>
              <span class="shrink-0 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mr-1">${list.length} 组 · ${getTotalSubCount(list)} 小题</span>
            </summary>
            <div class="p-2 pt-0 space-y-2">${cards}</div>
          </details>
        `;
      }).join('');
    }

    container.querySelectorAll('.drawer-move-btn').forEach(btn => {
      btn.addEventListener('click', () => moveSelectedQuestion(btn.getAttribute('data-id'), Number(btn.getAttribute('data-offset'))));
    });
    container.querySelectorAll('.drawer-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => toggleCartItem(btn.getAttribute('data-id')));
    });

    container.querySelectorAll('.basket-drag-item').forEach(itemEl => {
      itemEl.addEventListener('dragstart', (e) => {
        draggedId = itemEl.getAttribute('data-basket-id');
        draggedType = itemEl.getAttribute('data-basket-type');
        itemEl.classList.add('is-dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          try { e.dataTransfer.setData('text/plain', draggedId); } catch (_) {}
        }
      });
      itemEl.addEventListener('dragover', (e) => {
        if (!draggedId) return;
        const targetId = itemEl.getAttribute('data-basket-id');
        const targetType = itemEl.getAttribute('data-basket-type');
        if (targetId === draggedId || (!isAddedOrder && targetType !== draggedType)) return;
        e.preventDefault();
        const rect = itemEl.getBoundingClientRect();
        const isBottom = (e.clientY - rect.top) > rect.height / 2;
        itemEl.classList.toggle('drag-over-top', !isBottom);
        itemEl.classList.toggle('drag-over-bottom', isBottom);
      });
      itemEl.addEventListener('dragleave', () => itemEl.classList.remove('drag-over-top', 'drag-over-bottom'));
      itemEl.addEventListener('drop', (e) => {
        e.preventDefault();
        const targetId = itemEl.getAttribute('data-basket-id');
        const targetType = itemEl.getAttribute('data-basket-type');
        const placeAfter = itemEl.classList.contains('drag-over-bottom');
        itemEl.classList.remove('drag-over-top', 'drag-over-bottom');
        if (!draggedId || draggedId === targetId || (!isAddedOrder && targetType !== draggedType)) return;
        reorderSelectedQuestion(draggedId, targetId, placeAfter);
      });
      itemEl.addEventListener('dragend', () => {
        draggedId = null;
        draggedType = null;
        container.querySelectorAll('.basket-drag-item').forEach(el => el.classList.remove('is-dragging', 'drag-over-top', 'drag-over-bottom'));
      });
    });
  }

  // Render English A4 Exam Paper Preview
  function renderEnglishPaper(container, { selected, isTeacher, isDouble, orderMode = 'type', showPaperKp = false, isAddedOrder, isShared }) {
    if (!container) return;
    const effOrderMode = (orderMode === 'added' || orderMode === 'kp') ? orderMode : (isAddedOrder ? 'added' : 'type');
    const effShowKp = typeof showPaperKp === 'boolean' ? showPaperKp : (effOrderMode === 'kp');
    if (!selected || !selected.length) {
      container.innerHTML = `
        <div class="py-16 text-center space-y-3 font-sans">
          <div class="text-sm font-medium text-[#6E6E73]">${isShared ? '该分享英语试卷中暂无有效题组' : '英语试题篮中暂无题组'}</div>
          <div class="flex items-center justify-center gap-2">
            <button type="button" id="btnEnEmptyPaperGoBank" class="btn-primary px-4 py-1.5 rounded-full text-xs font-semibold">去英语题库选题</button>
            <button type="button" id="btnEnEmptyPaperAuto" class="btn-secondary px-4 py-1.5 rounded-full text-xs font-semibold text-emerald-700">⚡ 智能随机组卷</button>
          </div>
        </div>
      `;
      container.querySelector('#btnEnEmptyPaperGoBank')?.addEventListener('click', () => switchView('bank'));
      container.querySelector('#btnEnEmptyPaperAuto')?.addEventListener('click', () => openAutoPaperModal());
      return;
    }

    const groups = getEnglishPaperGroups(selected, effOrderMode);
    const orderedIds = groups.flatMap(([, list]) => list.map(it => it.id));
    let runningSubNum = 1;

    const renderActionBar = (qid, label, isFirst, isLast) => isShared ? `
      <div data-html2canvas-ignore="true" class="paper-q-action-bar no-print opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto transition-opacity absolute -top-6 right-0 z-20 inline-flex items-center gap-0.5">
        <button type="button" class="paper-q-act-btn btn-en-paper-spotlight" data-id="${esc(qid)}" title="课堂投屏讲解本题组">投屏</button>
        <button type="button" class="paper-q-act-btn btn-en-paper-screenshot" data-label="${esc(label)}" title="截图复制本题组"><span class="screenshot-btn-text">截图</span></button>
      </div>
    ` : `
      <div data-html2canvas-ignore="true" class="paper-q-action-bar no-print opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto transition-opacity absolute -top-6 right-0 z-20 inline-flex items-center gap-0.5">
        <button type="button" class="paper-q-act-btn btn-en-paper-move" data-id="${esc(qid)}" data-offset="-1" title="上移" ${isFirst ? 'disabled' : ''}>↑</button>
        <button type="button" class="paper-q-act-btn btn-en-paper-move" data-id="${esc(qid)}" data-offset="1" title="下移" ${isLast ? 'disabled' : ''}>↓</button>
        <button type="button" class="paper-q-act-btn btn-en-paper-spotlight" data-id="${esc(qid)}" title="课堂投屏讲解本题组">投屏</button>
        <button type="button" class="paper-q-act-btn btn-en-paper-screenshot" data-label="${esc(label)}" title="截图复制本题组"><span class="screenshot-btn-text">截图</span></button>
        <button type="button" class="paper-q-act-btn is-danger btn-en-paper-remove" data-id="${esc(qid)}" title="从本卷移出">✕</button>
      </div>
    `;

    const renderWordEnglishPassageBlocks = (it, start) => {
      if (!it) return '';
      if (it.passageHtml) {
        return `<div class="source-art">${shiftBlanks(it.passageHtml, start, true)}</div>`;
      }
      if (it.passage) {
        const shifted = shiftBlanks(it.passage, start, false);
        return shifted.split('\n').filter(l => l.trim()).map(line => {
          const isHeading = /^(A．|B．|Dear |Yours,|\||【)/.test(line);
          return `<div class="pass-para${isHeading ? ' is-heading' : ''}">${esc(line)}</div>`;
        }).join('');
      }
      return '';
    };

    const renderWordEnglishAnalysisBlocks = (it, start) => {
      if (!it || !Array.isArray(it.qs)) return '';
      const multi = it.qs.length > 1;
      const isLong = it.type === '读写综合' || it.type === '书面表达';
      const out = [];
      if (isLong) {
        out.push('<div class="word-teacher-line is-answer"><span class="word-t-label is-teal">【答案】</span></div>');
        it.qs.forEach((q, i) => {
          String(q.ans || '').split('\n').filter(Boolean).forEach((ln, li) => {
            const prefix = (li === 0 && multi) ? `【小题${start + i}】` : '';
            out.push(`<div class="word-teacher-line">${esc(prefix + ln)}</div>`);
          });
        });
      } else {
        const ansJoined = it.qs.map((q, i) => `${multi ? `【小题${start + i}】` : ''}${q.ans || ''}`).join('  ');
        out.push(`<div class="word-teacher-line is-answer"><span class="word-t-label is-teal">【答案】</span><span class="word-t-val-teal">${esc(ansJoined)}</span></div>`);
      }
      if (it.intro) {
        out.push(`<div class="word-teacher-line"><span class="word-t-label">【导语】</span><span>${esc(it.intro)}</span></div>`);
      }
      if (isLong) {
        out.push('<div class="word-teacher-line is-detail"><span class="word-t-label">【详解】</span></div>');
        it.qs.forEach((q, i) => {
          String(q.exp || '').split('\n').filter(Boolean).forEach((ln, li) => {
            const prefix = (li === 0 && multi) ? `【小题${start + i}】` : '';
            out.push(`<div class="word-teacher-line is-detail">${esc(prefix + ln)}</div>`);
          });
        });
      } else {
        const expJoined = it.qs.map((q, i) => `${multi ? `【小题${start + i}】` : ''}${q.exp || ''}`).join(' ');
        out.push(`<div class="word-teacher-line is-detail"><span class="word-t-label">【详解】</span><span>${esc(expJoined)}</span></div>`);
      }
      return out.join('');
    };

    const partsHtml = groups.map(([secName, items], gi) => {
      const partNo = CN_NUMS[gi] || String(gi + 1);
      const itemsHtml = items.map((it, idx) => {
        const startNo = runningSubNum;
        const subCnt = getSubCount(it);
        runningSubNum += subCnt;
        const rangeLabel = subCnt > 1 ? `${startNo}-${startNo + subCnt - 1}题` : `第${startNo}题`;
        const ansHtml = isTeacher ? renderWordEnglishAnalysisBlocks(it, startNo) : '';
        return `
          <div class="question-item en-paper-group group relative rounded hover:bg-black/[0.015] transition-colors" data-paper-qid="${esc(it.id)}">
            ${renderActionBar(it.id, `${secName}_${rangeLabel}`, idx === 0, idx === items.length - 1)}
            <div class="word-q-flow">
              ${renderWordEnglishPassageBlocks(it, startNo)}
              ${renderSubQuestionsHtml(it, startNo)}
              ${ansHtml}
            </div>
          </div>
        `;
      }).join('');

      const showSectionHeader = effOrderMode === 'type' || (effOrderMode === 'kp' && effShowKp);
      const secHeadingText = effOrderMode === 'kp'
        ? `考点${partNo}：${esc(secName)}`
        : `${partNo}、${esc(secName)}`;
      return `
        <div class="question-part">
          ${showSectionHeader ? `
            <h3 class="word-section-heading">
              <span>${secHeadingText}</span>
            </h3>
          ` : ''}
          <div>
            ${itemsHtml}
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = partsHtml;

    container.querySelectorAll('.btn-en-paper-move').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        moveSelectedQuestion(btn.getAttribute('data-id'), Number(btn.getAttribute('data-offset')));
      });
    });
    container.querySelectorAll('.btn-en-paper-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCartItem(btn.getAttribute('data-id'));
      });
    });
    container.querySelectorAll('.btn-en-paper-spotlight').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qid = btn.getAttribute('data-id');
        if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
          const scopeKey = typeof window.ClassroomSpotlight.resolvePaperScopeKey === 'function'
            ? window.ClassroomSpotlight.resolvePaperScopeKey(orderedIds)
            : 'en:draft:paper';
          window.ClassroomSpotlight.open(qid, orderedIds, { scopeKey, subject: 'english' });
        }
      });
    });
    container.querySelectorAll('.btn-en-paper-screenshot').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const itemEl = btn.closest('.question-item');
        const label = btn.getAttribute('data-label') || '英语题组';
        if (!itemEl || typeof window.captureElementScreenshot !== 'function') return;
        const shotOpts = {
          label,
          modeLabel: isTeacher ? '（教师解析版）' : '',
          fileName: `${label}${isTeacher ? '_教师版' : ''}.png`,
          padding: '14px 18px',
          backgroundColor: '#ffffff'
        };
        const qid = itemEl.getAttribute('data-paper-qid') || '';
        const contEls = qid
          ? Array.from(document.querySelectorAll(`#printArea .word-question-cont[data-cont-of="${qid}"]`))
          : [];
        if (contEls.length === 0) {
          window.captureElementScreenshot(itemEl, btn, shotOpts);
          return;
        }
        const pageEl = itemEl.closest('.word-page');
        const host = document.createElement('div');
        host.className = pageEl ? pageEl.className : 'word-page is-english-paper font-serif-sc text-[#111111]';
        host.style.cssText = `position:fixed;left:-99999px;top:0;width:${Math.ceil(itemEl.offsetWidth || 674)}px;min-height:0;height:auto;padding:0;border:none;box-shadow:none;background:#ffffff;`;
        const mergedItem = itemEl.cloneNode(true);
        const mergedFlow = mergedItem.querySelector(':scope > .word-q-flow') || mergedItem;
        contEls.forEach(cEl => {
          const cFlow = cEl.querySelector(':scope > .word-q-flow');
          if (cFlow) {
            Array.from(cFlow.children).forEach(ch => mergedFlow.appendChild(ch.cloneNode(true)));
          }
        });
        host.appendChild(mergedItem);
        document.body.appendChild(host);
        try {
          await window.captureElementScreenshot(mergedItem, btn, shotOpts);
        } finally {
          host.remove();
        }
      });
    });
  }

  // Smart Random Paper Generator Modal
  function openAutoPaperModal() {
    const modal = document.getElementById('englishAutoPaperModal');
    const body = document.getElementById('englishAutoModalBody');
    if (!modal || !body) return;

    const defaultGrade = (state.englishSidebarGrade && state.englishSidebarGrade !== 'all') ? state.englishSidebarGrade : '';
    body.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <label class="space-y-1">
          <span class="font-semibold text-[#1D1D1F]">所属年级</span>
          <select id="enAutoGrade" class="w-full px-2.5 py-1.5 rounded-lg border border-black/10 bg-white text-xs">
            <option value="">不限年级</option>
            ${GRADES.map(g => `<option value="${g}" ${defaultGrade === g ? 'selected' : ''}>${g}</option>`).join('')}
          </select>
        </label>
        <label class="space-y-1">
          <span class="font-semibold text-[#1D1D1F]">所属册次</span>
          <select id="enAutoSemester" class="w-full px-2.5 py-1.5 rounded-lg border border-black/10 bg-white text-xs">
            <option value="">不限册次</option>
            <option value="上册">上册</option>
            <option value="下册">下册</option>
          </select>
        </label>
        <label class="space-y-1">
          <span class="font-semibold text-[#1D1D1F]">难易程度</span>
          <select id="enAutoDiff" class="w-full px-2.5 py-1.5 rounded-lg border border-black/10 bg-white text-xs">
            <option value="">不限难度</option>
            ${DIFFS.map(d => `<option value="${d}">${d}</option>`).join('')}
          </select>
        </label>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/5 text-xs">
        <span class="font-semibold text-[#1D1D1F]">按题型设置抽取题组数</span>
        <div class="flex items-center gap-2">
          <button type="button" id="btnEnAutoPresetStd" class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 font-semibold transition">✨ 标准套卷配比</button>
          <button type="button" id="btnEnAutoPresetClear" class="px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[#6E6E73] hover:bg-black/[0.06] font-medium transition">清零</button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs" id="enAutoTypeInputs">
        ${TYPES.map(t => `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-black/5">
            <div class="min-w-0">
              <div class="font-semibold text-[#1D1D1F]">${esc(t)}</div>
              <div class="text-xs text-[#86868B]" data-max-wrap="${esc(t)}">未用 <span class="en-auto-max font-semibold text-emerald-700" data-max-type="${esc(t)}">0</span> 组</div>
            </div>
            <input type="number" min="0" max="20" value="0" data-en-auto-type="${esc(t)}" class="w-16 text-center py-1 rounded-lg border border-black/10 text-xs font-semibold">
          </div>
        `).join('')}
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/5 text-xs">
        <div class="flex flex-wrap items-center gap-4">
          <label class="inline-flex items-center gap-1.5 cursor-pointer">
            <input type="radio" name="enAutoMode" value="replace" checked>
            <span class="font-medium text-[#1D1D1F]">替换当前英语试题篮</span>
          </label>
          <label class="inline-flex items-center gap-1.5 cursor-pointer">
            <input type="radio" name="enAutoMode" value="append">
            <span class="font-medium text-[#1D1D1F]">追加到英语试题篮</span>
          </label>
        </div>
        <label class="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" id="enAutoIncludeUsed">
          <span class="font-medium text-[#1D1D1F]">包含已组试卷中的题目（我的组卷）</span>
        </label>
      </div>
    `;

    const refreshMaxCounts = () => {
      const g = document.getElementById('enAutoGrade')?.value || '';
      const s = document.getElementById('enAutoSemester')?.value || '';
      const d = document.getElementById('enAutoDiff')?.value || '';
      const includeUsed = Boolean(document.getElementById('enAutoIncludeUsed')?.checked);
      const usedSet = window.PaperRefIndex
        ? window.PaperRefIndex.getUsedQuestionIds('english', { includeFeatured: false })
        : new Set();
      const pool = getMainBank().filter(it =>
        (!g || it.grade === g) &&
        (!s || it.semester === s) &&
        (!d || it.difficulty === d)
      );
      let totalPicked = 0;
      TYPES.forEach(t => {
        const typeItems = pool.filter(it => it.type === t);
        const avail = typeItems.length;
        const unusedAvail = typeItems.filter(it => !usedSet.has(it.id)).length;
        const inp = body.querySelector(`[data-en-auto-type="${t}"]`);
        let val = 0;
        if (inp) {
          inp.max = String(avail);
          val = parseInt(inp.value, 10) || 0;
          if (val > avail) {
            val = avail;
            inp.value = String(val);
          }
          totalPicked += val;
        }
        const maxWrap = body.querySelector(`[data-max-wrap="${t}"]`);
        if (maxWrap) {
          if (includeUsed) {
            maxWrap.innerHTML = `共 <span class="en-auto-max font-semibold text-emerald-700" data-max-type="${esc(t)}">${avail}</span> 组`;
          } else {
            const cls = unusedAvail < val ? 'text-amber-600' : 'text-emerald-700';
            maxWrap.innerHTML = `未用 <span class="en-auto-max font-semibold ${cls}" data-max-type="${esc(t)}">${unusedAvail}</span> / 共 ${avail} 组`;
          }
        }
      });
      const sumEl = document.getElementById('englishAutoModalSummary');
      if (sumEl) {
        sumEl.innerHTML = totalPicked > 0
          ? `预计随机抽取 <b class="text-emerald-700">${totalPicked}</b> 个题组${includeUsed ? '' : '（默认排除我的组卷已用题）'}`
          : '请设置至少 1 个题组数量，或点击「标准套卷配比」';
      }
    };

    ['enAutoGrade', 'enAutoSemester', 'enAutoDiff', 'enAutoIncludeUsed'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', refreshMaxCounts);
    });
    body.querySelectorAll('[data-en-auto-type]').forEach(inp => {
      inp.addEventListener('input', refreshMaxCounts);
    });
    document.getElementById('btnEnAutoPresetStd')?.addEventListener('click', () => {
      const preset = { '语法选择': 1, '完形填空': 1, '阅读理解': 2, '配对阅读': 1, '选词填空': 1, '读写综合': 1, '书面表达': 0 };
      TYPES.forEach(t => {
        const inp = body.querySelector(`[data-en-auto-type="${t}"]`);
        if (inp) inp.value = String(preset[t] || 0);
      });
      refreshMaxCounts();
    });
    document.getElementById('btnEnAutoPresetClear')?.addEventListener('click', () => {
      TYPES.forEach(t => {
        const inp = body.querySelector(`[data-en-auto-type="${t}"]`);
        if (inp) inp.value = '0';
      });
      refreshMaxCounts();
    });

    refreshMaxCounts();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeAutoPaperModal() {
    document.getElementById('enAutoShortageModal')?.remove();
    const modal = document.getElementById('englishAutoPaperModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function shuffleCopy(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function commitAutoPickedIds(pickedIds, mode, g, s) {
    if (!pickedIds.length) {
      if (typeof showToast === 'function') showToast('未抽取到符合条件的英语题组，请调整数量或筛选条件', 'warn');
      return;
    }
    if (mode === 'replace') {
      state.englishSelectedIds = new Set(pickedIds);
      state.englishActivePaperId = null;
      const gradeLabel = g || '初中';
      const semLabel = s || '';
      state.englishPaperTitle = `${gradeLabel}${semLabel}英语智能练习卷`;
    } else {
      pickedIds.forEach(id => state.englishSelectedIds.add(id));
    }
    state.englishPaperOrderMode = 'type';
    state.englishPaperViewMode = 'student';
    saveUiPreferences();
    updateStats({ bump: true });
    renderBasketDrawer();
    closeAutoPaperModal();
    switchView('paper');
    if (typeof showToast === 'function') {
      showToast(`已智能抽取 ${pickedIds.length} 个英语题组，可自由调整顺序或导出 Word`, 'success');
    }
  }

  function openAutoShortageModal(shortages, plan, { mode, g, s }) {
    document.getElementById('enAutoShortageModal')?.remove();
    const totalUnusedCanPick = plan.reduce((acc, item) => acc + Math.min(item.count, item.unusedCandidates.length), 0);
    const modal = document.createElement('div');
    modal.id = 'enAutoShortageModal';
    modal.className = 'fixed inset-0 z-[70] flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-md w-full overflow-hidden">
        <div class="px-5 py-3.5 bg-amber-50 border-b border-amber-200/70 flex items-center justify-between">
          <h3 class="text-sm font-bold text-amber-900">未用题数量不足</h3>
          <button type="button" class="en-shortage-close text-amber-800/70 hover:text-amber-900 text-lg leading-none px-1">✕</button>
        </div>
        <div class="p-5 space-y-3 text-xs sm:text-sm text-[#424245]">
          <p>当前未勾选「包含已组试卷中的题目」，以下题型的未用题数量少于设定值：</p>
          <ul class="space-y-1.5 bg-[#F5F5F7] rounded-xl p-3 text-xs">
            ${shortages.map(item => `
              <li class="flex items-center justify-between gap-2">
                <span class="font-semibold text-[#1D1D1F]">${esc(item.type)}</span>
                <span class="text-[#6E6E73]">需 <b class="text-[#1D1D1F]">${item.count}</b> 组，剩余未用 <b class="text-amber-600">${item.unusedCandidates.length}</b> 组（共 ${item.allCandidates.length} 组）</span>
              </li>
            `).join('')}
          </ul>
          <p class="text-xs text-[#6E6E73]">请选择处理方式：</p>
        </div>
        <div class="px-5 py-3.5 bg-[#F5F5F7] border-t border-black/10 flex flex-col sm:flex-row justify-end gap-2">
          <button type="button" id="btnEnShortageBack" class="btn-secondary px-3 py-2 rounded-lg text-xs font-semibold">返回调整</button>
          <button type="button" id="btnEnShortageUnusedOnly" class="btn-secondary px-3 py-2 rounded-lg text-xs font-semibold text-emerald-700 disabled:opacity-40" ${totalUnusedCanPick === 0 ? 'disabled' : ''}>按现有未用题生成 (${totalUnusedCanPick})</button>
          <button type="button" id="btnEnShortageFillUsed" class="btn-primary px-3.5 py-2 rounded-lg text-xs font-semibold">改用已用题补足</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeShortage = () => modal.remove();
    modal.querySelector('.en-shortage-close')?.addEventListener('click', closeShortage);
    modal.querySelector('#btnEnShortageBack')?.addEventListener('click', closeShortage);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeShortage(); });

    modal.querySelector('#btnEnShortageUnusedOnly')?.addEventListener('click', () => {
      const pickedIds = [];
      plan.forEach(item => {
        shuffleCopy(item.unusedCandidates).slice(0, item.count).forEach(it => pickedIds.push(it.id));
      });
      closeShortage();
      commitAutoPickedIds(pickedIds, mode, g, s);
    });

    modal.querySelector('#btnEnShortageFillUsed')?.addEventListener('click', () => {
      const pickedIds = [];
      plan.forEach(item => {
        const chosen = shuffleCopy(item.unusedCandidates).slice(0, item.count);
        const remain = item.count - chosen.length;
        if (remain > 0) {
          shuffleCopy(item.usedCandidates).slice(0, remain).forEach(it => chosen.push(it));
        }
        chosen.forEach(it => pickedIds.push(it.id));
      });
      closeShortage();
      commitAutoPickedIds(pickedIds, mode, g, s);
    });
  }

  function runAutoPaperGenerate() {
    const body = document.getElementById('englishAutoModalBody');
    if (!body) return;
    const g = document.getElementById('enAutoGrade')?.value || '';
    const s = document.getElementById('enAutoSemester')?.value || '';
    const d = document.getElementById('enAutoDiff')?.value || '';
    const mode = body.querySelector('input[name="enAutoMode"]:checked')?.value || 'replace';
    const includeUsed = Boolean(document.getElementById('enAutoIncludeUsed')?.checked);
    const usedSet = window.PaperRefIndex
      ? window.PaperRefIndex.getUsedQuestionIds('english', { includeFeatured: false })
      : new Set();

    const pool = getMainBank().filter(it =>
      (!g || it.grade === g) &&
      (!s || it.semester === s) &&
      (!d || it.difficulty === d)
    );

    const existingSet = mode === 'append' ? new Set(state.englishSelectedIds) : new Set();
    const plan = [];

    TYPES.forEach(t => {
      const inp = body.querySelector(`[data-en-auto-type="${t}"]`);
      const count = parseInt(inp?.value, 10) || 0;
      if (count <= 0) return;
      const allCandidates = pool.filter(it => it.type === t && !existingSet.has(it.id));
      const unusedCandidates = allCandidates.filter(it => !usedSet.has(it.id));
      const usedCandidates = allCandidates.filter(it => usedSet.has(it.id));
      plan.push({ type: t, count, allCandidates, unusedCandidates, usedCandidates });
    });

    if (!plan.length) {
      if (typeof showToast === 'function') showToast('请先设置至少 1 个题组数量', 'warn');
      return;
    }

    if (!includeUsed) {
      const shortages = plan.filter(item => item.count > item.unusedCandidates.length);
      if (shortages.length > 0) {
        openAutoShortageModal(shortages, plan, { mode, g, s });
        return;
      }
    }

    const pickedIds = [];
    plan.forEach(item => {
      const source = includeUsed ? item.allCandidates : item.unusedCandidates;
      shuffleCopy(source).slice(0, item.count).forEach(it => pickedIds.push(it.id));
    });
    commitAutoPickedIds(pickedIds, mode, g, s);
  }

  // Bind English modal & delegated filter/catalog events once
  (function initEnglishBankEvents() {
    document.addEventListener('click', (e) => {
      const modal = document.getElementById('englishAutoPaperModal');
      if (modal && !modal.classList.contains('hidden')) {
        if (e.target === modal || e.target.closest('#btnCloseEnglishAutoModal') || e.target.closest('#btnCancelEnglishAutoModal')) {
          closeAutoPaperModal();
          return;
        }
        if (e.target.closest('#btnGenerateEnglishAutoPaper')) {
          runAutoPaperGenerate();
          return;
        }
      }

      if (e.target.closest('#btnOpenEnglishAutoPaper')) {
        openAutoPaperModal();
        return;
      }

      if (!isEnglishSubject()) return;

      // Delegated English catalog clicks
      const enCatBtn = e.target.closest('[data-en-cat]');
      if (enCatBtn) {
        state.englishCatalogFilter = enCatBtn.getAttribute('data-en-cat') || 'all';
        state.englishTypeFilter = 'all';
        state.englishCurrentPage = 1;
        saveUiPreferences();
        buildCatalogTree();
        renderQuestionList();
        const catalogBody = document.getElementById('catalogBodyContainer');
        if (window.innerWidth < 1024 && catalogBody && catalogBody.classList.contains('is-open')) {
          catalogBody.classList.remove('is-open');
          document.getElementById('mobileCatalogChevron')?.classList.add('-rotate-90');
        }
        return;
      }

      // Delegated English type filter clicks
      const enTypeBtn = e.target.closest('[data-en-type]');
      if (enTypeBtn) {
        state.englishTypeFilter = enTypeBtn.getAttribute('data-en-type') || 'all';
        state.englishCurrentPage = 1;
        saveUiPreferences();
        renderQuestionList();
        return;
      }

      // Delegated English diff filter clicks
      const enDiffBtn = e.target.closest('[data-en-diff]');
      if (enDiffBtn) {
        state.englishDiffFilter = enDiffBtn.getAttribute('data-en-diff') || 'all';
        state.englishCurrentPage = 1;
        saveUiPreferences();
        renderQuestionList();
        return;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = document.getElementById('englishAutoPaperModal');
        if (modal && !modal.classList.contains('hidden')) closeAutoPaperModal();
      }
    });
  })();

  window.EnglishBank = {
    TYPES,
    CN_NUMS,
    GRADES,
    SEMESTERS,
    DIFFS,
    LETTERS,
    esc,
    stripHtml,
    getSubCount,
    getTotalSubCount,
    shortTitle,
    shiftBlanks,
    isEmbeddedBlankOpts,
    isSentenceTrans,
    renderPassageHtml,
    renderSubQuestionsHtml,
    renderAnalysisHtml,
    getEnglishPaperGroups,
    getMainBank,
    getFamousPapers,
    buildCatalogTree,
    syncFilterToolbar,
    restoreFilterToolbarForMath,
    getFilteredItems,
    getPageItems,
    renderQuestionList,
    renderEnglishBasketDrawer,
    renderEnglishPaper,
    openAutoPaperModal,
    closeAutoPaperModal
  };
})();
