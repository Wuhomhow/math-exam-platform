// ============================================================
// 试卷引用索引与题卡引用徽标 / 详情浮层 (PaperRefIndex)
// 覆盖：我的组卷 (state.myPapers) + 精选试卷 (getAllFeaturedPapers)
// 支持学科：math / physics / english
// ============================================================
(function () {
  const POPOVER_ID = 'qRefPopover';
  let _cache = null;
  let _activeAnchor = null;
  let _activeKey = '';

  function normSubject(subject) {
    if (subject === 'physics') return 'physics';
    if (subject === 'english') return 'english';
    return 'math';
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatShortDate(ts) {
    const n = Number(ts);
    if (!n || !Number.isFinite(n)) return '';
    const d = new Date(n);
    if (Number.isNaN(d.getTime())) return '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function buildIndex() {
    const index = {
      math: new Map(),
      physics: new Map(),
      english: new Map()
    };

    const folderMap = new Map();
    const folders = (typeof state !== 'undefined' && Array.isArray(state.paperFolders))
      ? state.paperFolders
      : [];
    folders.forEach((f) => {
      if (f && f.id) folderMap.set(f.id, f.name || '');
    });

    const addEntry = (subj, qid, entry) => {
      const map = index[subj];
      if (!map) return;
      const key = String(qid);
      let list = map.get(key);
      if (!list) {
        list = [];
        map.set(key, list);
      }
      list.push(entry);
    };

    // 1. 我的组卷（含手动组卷、分享链接保存、精选克隆、JSON 导入、批量分享链接导入）
    const myPapers = (typeof state !== 'undefined' && Array.isArray(state.myPapers))
      ? state.myPapers
      : [];
    myPapers.forEach((p) => {
      if (!p || !Array.isArray(p.questionIds) || !p.questionIds.length) return;
      const subj = normSubject(p.subject);
      const seen = new Set();
      const entry = {
        source: 'my',
        id: String(p.id || ''),
        title: p.title || '未命名试卷',
        folderName: p.folderId ? (folderMap.get(p.folderId) || '') : '',
        updatedAt: Number(p.updatedAt || p.createdAt || 0),
        subject: subj,
        paper: p
      };
      p.questionIds.forEach((qid) => {
        const key = String(qid || '');
        if (!key || seen.has(key)) return;
        seen.add(key);
        addEntry(subj, key, entry);
      });
    });

    // 2. 精选试卷
    const featuredPapers = (typeof window.getAllFeaturedPapers === 'function')
      ? (window.getAllFeaturedPapers() || [])
      : [];
    featuredPapers.forEach((p) => {
      if (!p || !Array.isArray(p.questionIds) || !p.questionIds.length) return;
      const subj = normSubject(p.subject);
      const seen = new Set();
      const entry = {
        source: 'featured',
        id: String(p.id || ''),
        title: p.title || p.shortTitle || '精选试卷',
        folderName: '',
        updatedAt: 0,
        subject: subj,
        paper: p
      };
      p.questionIds.forEach((qid) => {
        const key = String(qid || '');
        if (!key || seen.has(key)) return;
        seen.add(key);
        addEntry(subj, key, entry);
      });
    });

    // 排序：我的组卷按更新时间倒序在前，精选试卷在后
    Object.keys(index).forEach((subj) => {
      index[subj].forEach((list) => {
        list.sort((a, b) => {
          if (a.source !== b.source) return a.source === 'my' ? -1 : 1;
          if (a.source === 'my') return (b.updatedAt || 0) - (a.updatedAt || 0);
          return 0;
        });
      });
    });

    _cache = index;
    return _cache;
  }

  function ensureIndex() {
    if (!_cache) return buildIndex();
    return _cache;
  }

  function invalidate() {
    _cache = null;
    closePopover();
  }

  function getQuestionReferences(subject, qid, opts) {
    const subj = normSubject(subject);
    const key = String(qid || '');
    if (!key) return [];
    const idx = ensureIndex();
    const raw = idx[subj].get(key);
    if (!raw || !raw.length) return [];
    const excludeId = opts && opts.excludePaperId ? String(opts.excludePaperId) : '';
    if (!excludeId) return raw.slice();
    return raw.filter((item) => !(item.source === 'my' && item.id === excludeId));
  }

  function getUsedQuestionIds(subject, opts) {
    const subj = normSubject(subject);
    const includeFeatured = Boolean(opts && opts.includeFeatured);
    const excludeId = opts && opts.excludePaperId ? String(opts.excludePaperId) : '';
    const idx = ensureIndex();
    const used = new Set();
    idx[subj].forEach((list, qid) => {
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        if (item.source === 'featured' && !includeFeatured) continue;
        if (excludeId && item.source === 'my' && item.id === excludeId) continue;
        used.add(qid);
        break;
      }
    });
    return used;
  }

  function renderBadgeHtml(subject, qid, opts) {
    const subj = normSubject(subject);
    const excludeId = opts && opts.excludePaperId ? String(opts.excludePaperId) : '';
    const refs = getQuestionReferences(subj, qid, { excludePaperId: excludeId });
    if (!refs.length) return '';
    const hasMine = refs.some((r) => r.source === 'my');
    const variantCls = hasMine ? 'is-mine' : 'is-featured';
    return `<button type="button" class="q-ref-badge ${variantCls} no-print" data-html2canvas-ignore="true" data-ref-subject="${escHtml(subj)}" data-ref-qid="${escHtml(qid)}" data-ref-exclude="${escHtml(excludeId)}" title="已被 ${refs.length} 份试卷引用，点击查看详情" aria-label="已引用 ${refs.length} 次"><svg class="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg><span>已引用 ${refs.length} 次</span></button>`;
  }

  function closePopover() {
    const existing = document.getElementById(POPOVER_ID);
    if (existing) existing.remove();
    _activeAnchor = null;
    _activeKey = '';
  }

  function positionPopover(pop, anchor) {
    const rect = anchor.getBoundingClientRect();
    const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
    const vh = window.innerHeight || document.documentElement.clientHeight || 768;
    const pad = 12;

    pop.style.top = '0px';
    pop.style.left = '0px';
    const popRect = pop.getBoundingClientRect();
    const popW = popRect.width || 280;
    const popH = popRect.height || 180;

    let top = rect.bottom + 8;
    if (top + popH > vh - pad && rect.top - popH - 8 >= pad) {
      top = rect.top - popH - 8;
    } else if (top + popH > vh - pad) {
      top = Math.max(pad, vh - popH - pad);
    }

    let left = rect.left;
    if (left + popW > vw - pad) {
      left = Math.max(pad, rect.right - popW);
    }
    if (left < pad) left = pad;

    pop.style.top = `${Math.round(top)}px`;
    pop.style.left = `${Math.round(left)}px`;
  }

  function openPopoverForBadge(badge) {
    const subj = badge.getAttribute('data-ref-subject') || 'math';
    const qid = badge.getAttribute('data-ref-qid') || '';
    const excludeId = badge.getAttribute('data-ref-exclude') || '';
    const key = `${subj}::${qid}::${excludeId}`;

    if (_activeAnchor === badge && _activeKey === key && document.getElementById(POPOVER_ID)) {
      closePopover();
      return;
    }

    closePopover();
    const refs = getQuestionReferences(subj, qid, { excludePaperId: excludeId });
    if (!refs.length) return;

    const myRefs = refs.filter((r) => r.source === 'my');
    const featuredRefs = refs.filter((r) => r.source === 'featured');

    const pop = document.createElement('div');
    pop.id = POPOVER_ID;
    pop.className = 'q-ref-popover no-print';
    pop.setAttribute('data-html2canvas-ignore', 'true');
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', '试卷引用详情');

    const renderGroup = (label, items, startIdx) => {
      if (!items.length) return '';
      const rows = items.map((item, i) => {
        const flatIdx = startIdx + i;
        const metaParts = [];
        if (item.folderName) {
          metaParts.push(`<span class="q-ref-popover-folder">${escHtml(item.folderName)}</span>`);
        }
        const dateStr = formatShortDate(item.updatedAt);
        if (dateStr) {
          metaParts.push(`<span>${escHtml(dateStr)}</span>`);
        }
        const metaHtml = metaParts.length
          ? `<div class="q-ref-popover-meta">${metaParts.join('')}</div>`
          : '';
        return `<button type="button" class="q-ref-popover-item" data-ref-idx="${flatIdx}">
          <div class="min-w-0 flex-1 text-left">
            <div class="q-ref-popover-title">${escHtml(item.title)}</div>
            ${metaHtml}
          </div>
          <svg class="w-3.5 h-3.5 text-[#86868B] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>`;
      }).join('');
      return `<div class="q-ref-popover-group">
        <div class="q-ref-popover-group-title">${escHtml(label)} (${items.length})</div>
        <div class="q-ref-popover-list">${rows}</div>
      </div>`;
    };

    const orderedRefs = myRefs.concat(featuredRefs);
    pop.innerHTML = `
      <div class="q-ref-popover-header">
        <span>被 <strong>${refs.length}</strong> 份试卷引用</span>
        <button type="button" class="q-ref-popover-close" aria-label="关闭">×</button>
      </div>
      <div class="q-ref-popover-body">
        ${renderGroup('我的组卷', myRefs, 0)}
        ${renderGroup('精选试卷', featuredRefs, myRefs.length)}
      </div>
    `;

    document.body.appendChild(pop);
    _activeAnchor = badge;
    _activeKey = key;
    positionPopover(pop, badge);

    const closeBtn = pop.querySelector('.q-ref-popover-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        closePopover();
      });
    }

    pop.querySelectorAll('.q-ref-popover-item').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const idx = Number(btn.getAttribute('data-ref-idx'));
        const entry = orderedRefs[idx];
        closePopover();
        if (!entry || !entry.paper) return;
        if (window.MyPapersModule && typeof window.MyPapersModule.openQuickPeekDrawer === 'function') {
          window.MyPapersModule.openQuickPeekDrawer(entry.paper, entry.source === 'featured');
        }
      });
    });
  }

  // 全局事件委托（只绑定一次）
  document.addEventListener('click', (e) => {
    const badge = e.target && e.target.closest ? e.target.closest('.q-ref-badge') : null;
    if (badge) {
      e.preventDefault();
      e.stopPropagation();
      openPopoverForBadge(badge);
      return;
    }
    const pop = document.getElementById(POPOVER_ID);
    if (pop && !pop.contains(e.target)) {
      closePopover();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById(POPOVER_ID)) {
      closePopover();
    }
  });

  window.addEventListener('resize', () => {
    if (_activeAnchor && document.getElementById(POPOVER_ID)) {
      positionPopover(document.getElementById(POPOVER_ID), _activeAnchor);
    }
  });

  window.PaperRefIndex = {
    invalidate,
    getQuestionReferences,
    getUsedQuestionIds,
    renderBadgeHtml,
    closePopover
  };
})();
