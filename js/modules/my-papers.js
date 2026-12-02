(function () {
  const PRESET_GRADES = ['六年级', '初一', '初二', '初三', '高一', '高二', '高三', '综合'];
  const PRESET_TAGS = ['周测', '单元测试', '期中复习', '期末复习', '专题训练', '错题专练', '压轴巩固', '同步作业'];

  const mpState = {
    activeTab: 'mine', // 'mine' | 'featured'
    searchKeyword: '',
    gradeFilter: 'all',
    tagFilter: 'all',
    sortBy: 'updatedAt' // 'updatedAt' | 'createdAt' | 'count'
  };

  let _questionByIdCache = null;
  function getQuestionByIdMap() {
    if (!_questionByIdCache || _questionByIdCache.size !== (window.QUESTION_BANK || []).length) {
      _questionByIdCache = new Map((window.QUESTION_BANK || []).map(q => [q.id, q]));
    }
    return _questionByIdCache;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function formatDateTime(ts) {
    if (!ts) return '刚刚';
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '刚刚';
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function generatePaperId() {
    return `mp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function getActivePaper() {
    if (!state.activePaperId) return null;
    return (state.myPapers || []).find(p => p.id === state.activePaperId) || null;
  }

  function extractAnswerHeightsForIds(ids) {
    const out = {};
    const src = state.answerSpaceHeights || {};
    (ids || []).forEach(id => {
      if (Number.isFinite(src[id])) out[id] = src[id];
    });
    return out;
  }

  function isSameIdSequence(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  function isCurrentBasketDirty() {
    const active = getActivePaper();
    const curIds = [...state.selectedIds];
    if (!active) return curIds.length > 0;
    if (!isSameIdSequence(curIds, active.questionIds || [])) return true;
    if ((state.paperTitle || '').trim() !== (active.title || '').trim()) return true;
    if ((state.paperSubtitle || '').trim() !== (active.subtitle || '').trim()) return true;
    if ((state.paperOrderMode || 'added') !== (active.paperOrderMode || 'added')) return true;
    if ((state.paperViewMode || 'student') !== (active.paperViewMode || 'student')) return true;
    if (Boolean(state.isDoubleColumn) !== Boolean(active.isDoubleColumn)) return true;
    const curHeights = extractAnswerHeightsForIds(curIds);
    const savedHeights = active.answerSpaceHeights || {};
    const allKeys = new Set([...Object.keys(curHeights), ...Object.keys(savedHeights)]);
    for (const k of allKeys) {
      if (curHeights[k] !== savedHeights[k]) return true;
    }
    return false;
  }

  function analyzePaperQuestions(questionIds) {
    const byId = getQuestionByIdMap();
    const validQuestions = [];
    let missingCount = 0;
    const typeCounts = { choice: 0, blank: 0, judge: 0, calc: 0 };
    const diffCounts = { easy: 0, medium: 0, hard: 0 };
    const kpFreq = new Map();

    (questionIds || []).forEach(id => {
      const q = byId.get(id);
      if (!q) {
        missingCount++;
        return;
      }
      validQuestions.push(q);
      const t = typeof normalizeQuestionType === 'function' ? normalizeQuestionType(q) : (q.type || 'calc');
      if (typeCounts[t] !== undefined) typeCounts[t]++;
      const d = typeof normalizeDifficulty === 'function' ? normalizeDifficulty(q.difficulty) : (q.difficulty || '');
      if (d === '容易' || d === '较易') diffCounts.easy++;
      else if (d === '较难' || d === '困难') diffCounts.hard++;
      else diffCounts.medium++;

      const kpRaw = typeof getDisplayKnowledgeName === 'function' ? getDisplayKnowledgeName(q) : String(q.knowledge || '').trim();
      if (kpRaw) {
        kpRaw.split(/[、；;，,]/).map(s => s.trim()).filter(Boolean).forEach(kp => {
          kpFreq.set(kp, (kpFreq.get(kp) || 0) + 1);
        });
      }
    });

    const topKps = [...kpFreq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(entry => entry[0]);

    return { validQuestions, missingCount, typeCounts, diffCounts, topKps };
  }

  function inferDefaultPaperMeta(questionIds) {
    const byId = getQuestionByIdMap();
    const gradeFreq = new Map();
    const chapterFreq = new Map();
    (questionIds || []).forEach(id => {
      const q = byId.get(id);
      if (!q) return;
      const loc = typeof inferAcademicLocation === 'function' ? inferAcademicLocation(q.chapter) : { grade: '初一', label: q.chapter || '' };
      if (loc.grade && loc.grade !== '其他年级') {
        gradeFreq.set(loc.grade, (gradeFreq.get(loc.grade) || 0) + 1);
      }
      const chLabel = String(loc.label || q.chapter || '').replace(/^[0-9.]+\s*/, '').trim();
      if (chLabel) {
        chapterFreq.set(chLabel, (chapterFreq.get(chLabel) || 0) + 1);
      }
    });

    const topGrade = [...gradeFreq.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || '初一';
    const topChapter = [...chapterFreq.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || '';
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const dateTag = `${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

    const suggestedTitle = topChapter
      ? `${topGrade}${topChapter.slice(0, 14)}专项组卷（${dateTag}）`
      : `${topGrade}数学智能组卷（${dateTag}）`;

    return {
      grade: PRESET_GRADES.includes(topGrade) ? topGrade : '综合',
      title: suggestedTitle
    };
  }

  function syncSaveButtonState() {
    const active = getActivePaper();
    const dirty = isCurrentBasketDirty();

    const saveBtn = document.getElementById('btnSavePaperToolbar');
    if (saveBtn) {
      const textEl = saveBtn.querySelector('.save-paper-btn-text');
      const dotEl = saveBtn.querySelector('.save-paper-dirty-dot');
      if (textEl) {
        textEl.textContent = active ? (dirty ? '保存更新' : '已保存') : '保存组卷';
      }
      if (dotEl) {
        dotEl.classList.toggle('hidden', !(active && dirty));
      }
    }

    const activeBadge = document.getElementById('paperActiveMetaBadge');
    if (activeBadge) {
      if (active) {
        activeBadge.classList.remove('hidden');
        activeBadge.innerHTML = `
          <span class="truncate max-w-[180px] sm:max-w-[260px]" title="${escapeHtml(active.title)}">当前卷：${escapeHtml(active.title)}</span>
          ${dirty ? '<span class="shrink-0 text-amber-600 font-semibold">· 未保存</span>' : '<span class="shrink-0 text-[#0071E3]">· 已同步</span>'}
        `;
      } else {
        activeBadge.classList.add('hidden');
      }
    }

    const drawerSaveBtn = document.getElementById('btnSavePaperDrawer');
    if (drawerSaveBtn) {
      drawerSaveBtn.disabled = state.selectedIds.size === 0;
    }
  }

  function applyPaperToWorkspace(paper, options = {}) {
    const { targetView = 'paper', merge = false } = options;
    const byId = getQuestionByIdMap();
    const validIds = (paper.questionIds || []).filter(id => byId.has(id));
    const missingCount = (paper.questionIds || []).length - validIds.length;

    if (merge) {
      validIds.forEach(id => state.selectedIds.add(id));
      if (paper.answerSpaceHeights && typeof paper.answerSpaceHeights === 'object') {
        Object.entries(paper.answerSpaceHeights).forEach(([qid, h]) => {
          if (Number.isFinite(h) && h >= 56 && h <= 600) state.answerSpaceHeights[qid] = h;
        });
      }
    } else {
      state.selectedIds = new Set(validIds);
      state.activePaperId = paper.sourceType === 'featured' ? null : paper.id;
      state.paperTitle = paper.title || '';
      state.paperSubtitle = paper.subtitle || '';
      if (paper.paperOrderMode === 'added' || paper.paperOrderMode === 'type') {
        state.paperOrderMode = paper.paperOrderMode;
      }
      if (paper.paperViewMode === 'student' || paper.paperViewMode === 'teacher') {
        state.paperViewMode = paper.paperViewMode;
      }
      if (typeof paper.isDoubleColumn === 'boolean') {
        state.isDoubleColumn = paper.isDoubleColumn;
      }
      if (paper.answerSpaceHeights && typeof paper.answerSpaceHeights === 'object') {
        Object.entries(paper.answerSpaceHeights).forEach(([qid, h]) => {
          if (Number.isFinite(h) && h >= 56 && h <= 600) state.answerSpaceHeights[qid] = h;
        });
      }
    }

    saveAnswerSpaceHeights();
    saveUiPreferences();
    if (typeof updateStats === 'function') updateStats();
    if (typeof syncUiToState === 'function') syncUiToState();
    if (typeof renderBasketDrawer === 'function') renderBasketDrawer();
    if (typeof renderQuestionList === 'function') renderQuestionList();
    syncSaveButtonState();

    if (missingCount > 0 && typeof showToast === 'function') {
      showToast(`已载入「${paper.title}」（有 ${missingCount} 题已从题库下架并自动跳过）`, 'warn');
    } else if (typeof showToast === 'function') {
      showToast(merge ? `已将「${paper.title}」的题目合并至试题篮` : `已载入组卷「${paper.title}」`, 'success');
    }

    if (targetView && typeof switchView === 'function') {
      switchView(targetView);
    }
  }

  function loadPaperWithConflictCheck(paper, targetView = 'paper') {
    const curIds = [...state.selectedIds];
    const targetIds = paper.questionIds || [];

    // 无冲突：试题篮为空 / 题目完全相同且无未保存改动 / 当前已保存且无脏改
    const sameAsTarget = isSameIdSequence(curIds, targetIds) &&
      (paper.sourceType === 'featured' || state.activePaperId === paper.id);
    const hasUnsavedWork = curIds.length > 0 && !sameAsTarget && isCurrentBasketDirty();

    if (!hasUnsavedWork) {
      applyPaperToWorkspace(paper, { targetView, merge: false });
      return;
    }

    openLoadConflictModal(paper, targetView);
  }

  function openLoadConflictModal(paper, targetView) {
    document.getElementById('loadPaperConflictModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'loadPaperConflictModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 shadow-xl max-w-md w-full overflow-hidden">
        <div class="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 class="text-sm font-bold text-slate-900">当前试题篮有未保存的选题</h3>
          <button type="button" class="mp-modal-close text-slate-400 hover:text-slate-600 text-lg leading-none px-1">✕</button>
        </div>
        <div class="p-5 space-y-3 text-xs sm:text-sm text-slate-600">
          <p>当前试题篮中已有 <b class="text-[#0071E3]">${state.selectedIds.size}</b> 道题尚未保存，载入「<b class="text-slate-900">${escapeHtml(paper.title)}</b>」前请选择处理方式：</p>
        </div>
        <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row justify-end gap-2">
          <button type="button" id="mpConflictSaveFirst" class="btn-primary px-3.5 py-2 rounded-lg text-xs font-semibold transition">先保存当前再切换</button>
          <button type="button" id="mpConflictMerge" class="btn-secondary px-3.5 py-2 rounded-lg text-xs font-semibold transition">合并追加到试题篮</button>
          <button type="button" id="mpConflictReplace" class="btn-danger-outline px-3.5 py-2 rounded-lg text-xs font-semibold transition">直接替换试题篮</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelector('.mp-modal-close')?.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    modal.querySelector('#mpConflictReplace')?.addEventListener('click', () => {
      close();
      applyPaperToWorkspace(paper, { targetView, merge: false });
    });
    modal.querySelector('#mpConflictMerge')?.addEventListener('click', () => {
      close();
      applyPaperToWorkspace(paper, { targetView, merge: true });
    });
    modal.querySelector('#mpConflictSaveFirst')?.addEventListener('click', () => {
      close();
      openSavePaperModal({
        mode: 'save',
        onSaved: () => applyPaperToWorkspace(paper, { targetView, merge: false })
      });
    });
  }

  function openSavePaperModal(options = {}) {
    const mode = options.mode || 'save'; // 'save' | 'edit'
    const editingPaper = mode === 'edit'
      ? (state.myPapers || []).find(p => p.id === options.paperId)
      : getActivePaper();

    if (mode === 'save' && state.selectedIds.size === 0) {
      if (typeof showToast === 'function') showToast('试题篮为空，请先选择题目后再保存组卷', 'warn');
      return;
    }
    if (mode === 'edit' && !editingPaper) return;

    document.getElementById('savePaperModal')?.remove();

    const curIds = mode === 'edit' ? (editingPaper.questionIds || []) : [...state.selectedIds];
    const inferred = inferDefaultPaperMeta(curIds);
    const canOverwrite = mode === 'save' && Boolean(editingPaper);

    const initialTitle = mode === 'edit'
      ? (editingPaper.title || '')
      : ((state.paperTitle || '').trim() || (editingPaper ? editingPaper.title : inferred.title));
    const initialSubtitle = mode === 'edit'
      ? (editingPaper.subtitle || '')
      : ((state.paperSubtitle || '').trim() || (editingPaper ? (editingPaper.subtitle || '') : ''));
    const initialGrade = (editingPaper && editingPaper.grade) ? editingPaper.grade : inferred.grade;
    const initialTags = new Set(editingPaper && Array.isArray(editingPaper.tags) ? editingPaper.tags : []);

    const modal = document.createElement('div');
    modal.id = 'savePaperModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 shadow-xl max-w-lg w-full overflow-hidden">
        <div class="bg-[#0071E3] px-5 py-3.5 flex items-center justify-between text-white">
          <div class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path></svg>
            <h3 class="text-sm sm:text-base font-bold">${mode === 'edit' ? '编辑组卷信息' : '保存到我的组卷'}</h3>
          </div>
          <button type="button" class="mp-modal-close text-white/80 hover:text-white text-lg leading-none px-1">✕</button>
        </div>

        <form id="mpSavePaperForm" class="p-5 space-y-4 text-xs sm:text-sm">
          ${canOverwrite ? `
            <div class="p-2.5 rounded-lg bg-[#F2F7FF] border border-[#E8F2FF] flex flex-wrap items-center gap-4 text-xs">
              <label class="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-[#005BB5]">
                <input type="radio" name="mpSaveAction" value="overwrite" checked>
                <span>覆盖更新「${escapeHtml(editingPaper.title)}」</span>
              </label>
              <label class="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
                <input type="radio" name="mpSaveAction" value="new">
                <span>另存为新组卷</span>
              </label>
            </div>
          ` : ''}

          <div class="space-y-1.5">
            <label class="block text-xs font-semibold text-slate-700">试卷主标题 <span class="text-red-500">*</span></label>
            <input type="text" id="mpInputTitle" required maxlength="80" value="${escapeHtml(initialTitle)}" placeholder="例如：八年级上册整式乘法周测卷（A卷）" class="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#0071E3]">
            <p class="text-[11px] text-slate-400">主标题将同步显示在试卷预览卷首，并作为 Word 导出标题和默认文件名</p>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-semibold text-slate-700">副标题 / 备注（选填）</label>
            <input type="text" id="mpInputSubtitle" maxlength="100" value="${escapeHtml(initialSubtitle)}" placeholder="例如：满分 100 分 · 建议用时 45 分钟 / 八(3)班周末巩固" class="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0071E3]">
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="block text-xs font-semibold text-slate-700">适用年级</label>
              <select id="mpInputGrade" class="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-[#0071E3]">
                ${PRESET_GRADES.map(g => `<option value="${escapeHtml(g)}" ${g === initialGrade ? 'selected' : ''}>${escapeHtml(g)}</option>`).join('')}
              </select>
            </div>
            <div class="space-y-1.5">
              <label class="block text-xs font-semibold text-slate-700">自定义标签（空格或逗号分隔）</label>
              <input type="text" id="mpInputCustomTags" value="${escapeHtml([...initialTags].filter(t => !PRESET_TAGS.includes(t)).join(' '))}" placeholder="例如：一模、A卷" class="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0071E3]">
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-semibold text-slate-700">常用用途标签</label>
            <div class="flex flex-wrap gap-1.5" id="mpTagChipGroup">
              ${PRESET_TAGS.map(t => {
                const active = initialTags.has(t);
                return `<button type="button" class="mp-tag-chip px-2.5 py-1 rounded-full text-xs border transition ${active ? 'bg-[#0071E3] text-white border-[#0071E3]' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-[#0071E3]'}" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span class="text-xs text-slate-500">包含 <b class="text-[#0071E3]">${curIds.length}</b> 道题目</span>
            <div class="flex items-center gap-2">
              <button type="button" class="mp-modal-close btn-secondary px-4 py-1.5 rounded-lg text-xs font-semibold">取消</button>
              <button type="submit" class="btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold">${mode === 'edit' ? '保存修改' : '确认保存'}</button>
            </div>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelectorAll('.mp-modal-close').forEach(btn => btn.addEventListener('click', close));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    const selectedTags = new Set(initialTags);
    modal.querySelectorAll('.mp-tag-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const tag = btn.getAttribute('data-tag');
        if (selectedTags.has(tag)) {
          selectedTags.delete(tag);
          btn.className = 'mp-tag-chip px-2.5 py-1 rounded-full text-xs border transition bg-slate-50 text-slate-600 border-slate-200 hover:border-[#0071E3]';
        } else {
          selectedTags.add(tag);
          btn.className = 'mp-tag-chip px-2.5 py-1 rounded-full text-xs border transition bg-[#0071E3] text-white border-[#0071E3]';
        }
      });
    });

    const titleInput = modal.querySelector('#mpInputTitle');
    setTimeout(() => { titleInput?.focus(); titleInput?.select(); }, 30);

    modal.querySelector('#mpSavePaperForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const title = (modal.querySelector('#mpInputTitle')?.value || '').trim();
      if (!title) {
        if (typeof showToast === 'function') showToast('请输入试卷主标题', 'warn');
        return;
      }
      const subtitle = (modal.querySelector('#mpInputSubtitle')?.value || '').trim();
      const grade = modal.querySelector('#mpInputGrade')?.value || '综合';
      const customRaw = (modal.querySelector('#mpInputCustomTags')?.value || '').trim();
      const customList = customRaw ? customRaw.split(/[\s,，、;；]+/).map(s => s.trim()).filter(Boolean) : [];
      const finalTags = [...new Set([...[...selectedTags].filter(t => PRESET_TAGS.includes(t)), ...customList])].slice(0, 8);
      const now = Date.now();

      if (mode === 'edit' && editingPaper) {
        editingPaper.title = title;
        editingPaper.subtitle = subtitle;
        editingPaper.grade = grade;
        editingPaper.tags = finalTags;
        editingPaper.updatedAt = now;
        if (state.activePaperId === editingPaper.id) {
          state.paperTitle = title;
          state.paperSubtitle = subtitle;
        }
        saveMyPapersToStorage();
        saveUiPreferences();
        close();
        if (typeof showToast === 'function') showToast(`已更新组卷信息「${title}」`, 'success');
        render();
        if (state.currentView === 'paper' && typeof renderPaper === 'function') renderPaper();
        syncSaveButtonState();
        return;
      }

      const saveAction = canOverwrite
        ? (modal.querySelector('input[name="mpSaveAction"]:checked')?.value || 'overwrite')
        : 'new';

      const questionIds = [...state.selectedIds];
      const answerSpaceHeights = extractAnswerHeightsForIds(questionIds);

      if (saveAction === 'overwrite' && editingPaper) {
        editingPaper.title = title;
        editingPaper.subtitle = subtitle;
        editingPaper.grade = grade;
        editingPaper.tags = finalTags;
        editingPaper.questionIds = questionIds;
        editingPaper.paperOrderMode = state.paperOrderMode || 'added';
        editingPaper.paperViewMode = state.paperViewMode || 'student';
        editingPaper.isDoubleColumn = Boolean(state.isDoubleColumn);
        editingPaper.answerSpaceHeights = answerSpaceHeights;
        editingPaper.updatedAt = now;
        state.activePaperId = editingPaper.id;
      } else {
        const newPaper = {
          id: generatePaperId(),
          title,
          subtitle,
          grade,
          tags: finalTags,
          pinned: false,
          questionIds,
          paperOrderMode: state.paperOrderMode || 'added',
          paperViewMode: state.paperViewMode || 'student',
          isDoubleColumn: Boolean(state.isDoubleColumn),
          answerSpaceHeights,
          createdAt: now,
          updatedAt: now
        };
        state.myPapers = [newPaper, ...(state.myPapers || [])];
        state.activePaperId = newPaper.id;
      }

      state.paperTitle = title;
      state.paperSubtitle = subtitle;
      saveMyPapersToStorage();
      saveUiPreferences();
      close();
      syncSaveButtonState();
      if (state.currentView === 'paper' && typeof renderPaper === 'function') renderPaper();
      if (state.currentView === 'myPapers') render();
      if (typeof showToast === 'function') {
        showToast(saveAction === 'overwrite' ? `已更新组卷「${title}」` : `已保存到我的组卷「${title}」`, 'success');
      }
      if (typeof options.onSaved === 'function') options.onSaved();
    });
  }

  function openDeleteConfirmModal(paper) {
    document.getElementById('deletePaperConfirmModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'deletePaperConfirmModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 shadow-xl max-w-sm w-full overflow-hidden">
        <div class="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 class="text-sm font-bold text-slate-900">删除组卷确认</h3>
          <button type="button" class="mp-modal-close text-slate-400 hover:text-slate-600 text-lg leading-none px-1">✕</button>
        </div>
        <div class="p-5 text-xs sm:text-sm text-slate-600 space-y-2">
          <p>确定删除组卷「<b class="text-slate-900">${escapeHtml(paper.title)}</b>」吗？</p>
          <p class="text-xs text-slate-400">删除后无法撤销（不影响原题库题目）。</p>
        </div>
        <div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
          <button type="button" class="mp-modal-close btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-semibold">取消</button>
          <button type="button" id="mpConfirmDeleteBtn" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition">确认删除</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelectorAll('.mp-modal-close').forEach(btn => btn.addEventListener('click', close));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    modal.querySelector('#mpConfirmDeleteBtn')?.addEventListener('click', () => {
      state.myPapers = (state.myPapers || []).filter(p => p.id !== paper.id);
      if (state.activePaperId === paper.id) {
        state.activePaperId = null;
      }
      saveMyPapersToStorage();
      saveUiPreferences();
      close();
      syncSaveButtonState();
      render();
      if (typeof showToast === 'function') showToast(`已删除组卷「${paper.title}」`, 'info');
    });
  }

  function clonePaperToMine(sourcePaper, isFromFeatured = false) {
    const now = Date.now();
    const copyTitle = isFromFeatured
      ? `${sourcePaper.title}（我的副本）`
      : `${sourcePaper.title}（副本）`;
    const copyTags = Array.isArray(sourcePaper.tags)
      ? sourcePaper.tags.filter(t => t !== '平台精选')
      : [];
    const newPaper = {
      id: generatePaperId(),
      title: copyTitle,
      subtitle: sourcePaper.subtitle || '',
      grade: sourcePaper.grade || '初一',
      tags: copyTags,
      pinned: false,
      questionIds: Array.isArray(sourcePaper.questionIds) ? sourcePaper.questionIds.slice() : [],
      paperOrderMode: sourcePaper.paperOrderMode || 'added',
      paperViewMode: sourcePaper.paperViewMode || 'student',
      isDoubleColumn: Boolean(sourcePaper.isDoubleColumn),
      answerSpaceHeights: { ...(sourcePaper.answerSpaceHeights || {}) },
      createdAt: now,
      updatedAt: now
    };
    state.myPapers = [newPaper, ...(state.myPapers || [])];
    saveMyPapersToStorage();
    mpState.activeTab = 'mine';
    render();
    if (typeof showToast === 'function') {
      showToast(isFromFeatured ? `已复制「${sourcePaper.title}」到我的组卷` : `已创建副本「${copyTitle}」`, 'success');
    }
  }

  function togglePinPaper(paperId) {
    const target = (state.myPapers || []).find(p => p.id === paperId);
    if (!target) return;
    target.pinned = !target.pinned;
    saveMyPapersToStorage();
    render();
  }

  async function directExportWordForPaper(paper) {
    try {
      if (typeof exportWordDoc !== 'function' && typeof window.ensureDocxExportLoaded === 'function') {
        await window.ensureDocxExportLoaded();
      }
      if (typeof exportWordDoc === 'function') {
        await exportWordDoc(paper);
      }
    } catch (err) {
      console.error('Direct export word failed:', err);
      if (typeof showToast === 'function') showToast('Word 导出失败，请稍后重试', 'warn');
    }
  }

  function exportPapersJson(papers, filename) {
    if (!papers || papers.length === 0) {
      if (typeof showToast === 'function') showToast('暂无可导出的组卷', 'warn');
      return;
    }
    const payload = {
      app: 'math-exam-platform',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      papers
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (typeof showToast === 'function') showToast(`已导出 ${papers.length} 份组卷备份 (.json)`, 'success');
  }

  function handleImportJsonFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const list = Array.isArray(parsed)
          ? parsed
          : (Array.isArray(parsed?.papers) ? parsed.papers : (parsed?.id && Array.isArray(parsed?.questionIds) ? [parsed] : []));
        if (!list.length) {
          if (typeof showToast === 'function') showToast('未在 JSON 文件中识别到有效组卷数据', 'warn');
          return;
        }
        const byId = getQuestionByIdMap();
        const existingIds = new Set((state.myPapers || []).map(p => p.id));
        const imported = [];
        const now = Date.now();
        list.forEach((raw, idx) => {
          if (!raw || !Array.isArray(raw.questionIds)) return;
          const validIds = raw.questionIds.filter(id => typeof id === 'string' && byId.has(id));
          if (!validIds.length) return;
          const newId = (!raw.id || existingIds.has(raw.id)) ? `${generatePaperId()}_${idx}` : String(raw.id);
          existingIds.add(newId);
          imported.push({
            id: newId,
            title: String(raw.title || '导入组卷').trim().slice(0, 80),
            subtitle: String(raw.subtitle || '').trim().slice(0, 100),
            grade: String(raw.grade || '综合'),
            tags: Array.isArray(raw.tags) ? raw.tags.map(t => String(t).trim()).filter(Boolean).slice(0, 8) : [],
            pinned: Boolean(raw.pinned),
            questionIds: validIds,
            paperOrderMode: raw.paperOrderMode === 'type' ? 'type' : 'added',
            paperViewMode: raw.paperViewMode === 'teacher' ? 'teacher' : 'student',
            isDoubleColumn: Boolean(raw.isDoubleColumn),
            answerSpaceHeights: (raw.answerSpaceHeights && typeof raw.answerSpaceHeights === 'object') ? raw.answerSpaceHeights : {},
            createdAt: Number(raw.createdAt) || now,
            updatedAt: Number(raw.updatedAt) || now
          });
        });
        if (!imported.length) {
          if (typeof showToast === 'function') showToast('导入文件中的题目均不在当前题库中，未能导入', 'warn');
          return;
        }
        state.myPapers = [...imported, ...(state.myPapers || [])];
        saveMyPapersToStorage();
        mpState.activeTab = 'mine';
        render();
        if (typeof showToast === 'function') showToast(`成功导入 ${imported.length} 份组卷！`, 'success');
      } catch (err) {
        console.error('Import JSON failed:', err);
        if (typeof showToast === 'function') showToast('JSON 文件解析失败，请检查文件格式', 'warn');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  function renderPaperCardHtml(paper, isFeatured) {
    const analysis = analyzePaperQuestions(paper.questionIds);
    const isActive = !isFeatured && state.activePaperId === paper.id;
    const typeParts = [];
    if (analysis.typeCounts.choice) typeParts.push(`单选 ${analysis.typeCounts.choice}`);
    if (analysis.typeCounts.blank) typeParts.push(`填空 ${analysis.typeCounts.blank}`);
    if (analysis.typeCounts.judge) typeParts.push(`判断 ${analysis.typeCounts.judge}`);
    if (analysis.typeCounts.calc) typeParts.push(`解答 ${analysis.typeCounts.calc}`);

    const tags = Array.isArray(paper.tags) ? paper.tags : [];

    return `
      <div class="ui-card p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-all hover:border-[#C7E0FF] ${isActive ? 'ring-2 ring-[#0071E3]/25 border-[#0071E3]' : ''}" data-paper-card-id="${escapeHtml(paper.id)}">
        <div class="space-y-2.5">
          <!-- Card Header -->
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex items-center flex-wrap gap-1.5">
                ${!isFeatured && paper.pinned ? '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">置顶</span>' : ''}
                ${isFeatured ? '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#F2F7FF] text-[#0071E3] border border-[#C7E0FF]">平台精选</span>' : ''}
                ${isActive ? '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#0071E3] text-white">当前编辑中</span>' : ''}
                <span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700">${escapeHtml(paper.grade || '综合')}</span>
                ${tags.filter(t => t !== '平台精选').map(t => `<span class="px-2 py-0.5 rounded text-[11px] bg-[#F2F7FF] text-[#005BB5] border border-[#E8F2FF]">${escapeHtml(t)}</span>`).join('')}
              </div>
              <h3 class="text-sm sm:text-base font-bold text-slate-900 leading-snug break-words">${escapeHtml(paper.title)}</h3>
              ${paper.subtitle ? `<p class="text-xs text-slate-500 line-clamp-1">${escapeHtml(paper.subtitle)}</p>` : ''}
            </div>

            <div class="shrink-0 flex items-center gap-1">
              <span class="px-2.5 py-1 rounded-lg bg-[#F2F7FF] border border-[#E8F2FF] text-xs font-bold text-[#0071E3] whitespace-nowrap">
                ${analysis.validQuestions.length} 题
              </span>
              ${!isFeatured ? `
                <button type="button" class="mp-btn-pin p-1.5 rounded-lg border border-transparent hover:border-slate-200 hover:bg-slate-50 transition ${paper.pinned ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'}" data-id="${escapeHtml(paper.id)}" title="${paper.pinned ? '取消置顶' : '置顶组卷'}">
                  <svg class="w-4 h-4" fill="${paper.pinned ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
                </button>
              ` : ''}
            </div>
          </div>

          <!-- Stats & Knowledge Points -->
          <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100 space-y-1.5 text-[11px] text-slate-600">
            <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span><b>题型：</b>${typeParts.length ? typeParts.join(' · ') : '暂无有效题'}</span>
              <span class="text-slate-500">基础 ${analysis.diffCounts.easy} / 中等 ${analysis.diffCounts.medium} / 较难 ${analysis.diffCounts.hard}</span>
            </div>
            ${analysis.topKps.length ? `
              <div class="truncate text-slate-500" title="${escapeHtml(analysis.topKps.join('、'))}">
                <b class="text-slate-600">核心考点：</b>${escapeHtml(analysis.topKps.join('、'))}
              </div>
            ` : ''}
            ${analysis.missingCount > 0 ? `
              <div class="text-amber-600 font-medium">提示：有 ${analysis.missingCount} 道旧题已从题库下架，载入时将自动跳过</div>
            ` : ''}
          </div>
        </div>

        <!-- Card Footer -->
        <div class="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div class="text-[11px] text-slate-400">
            ${isFeatured ? '只读精选卷 · 支持复制后自由改题' : `更新于 ${formatDateTime(paper.updatedAt)}`}
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" class="mp-btn-preview btn-primary px-3 py-1.5 rounded-lg text-xs font-semibold transition" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}">
              预览排版
            </button>
            <button type="button" class="mp-btn-spotlight btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#0071E3] transition" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}" title="直接进入全屏课堂投屏讲题模式">
              课堂投屏
            </button>
            <button type="button" class="mp-btn-export-word btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-medium transition" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}" title="直接导出该组卷为 Word 文档">
              导出 Word
            </button>
            ${isFeatured ? `
              <button type="button" class="mp-btn-clone-featured btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#0071E3] transition" data-id="${escapeHtml(paper.id)}">
                复制为我的组卷
              </button>
            ` : `
              <button type="button" class="mp-btn-continue-bank btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-medium transition" data-id="${escapeHtml(paper.id)}" title="载入试题篮并返回题库继续增删题目">
                继续选题
              </button>
              <button type="button" class="mp-btn-edit-meta px-2 py-1.5 rounded-lg text-xs text-slate-500 hover:text-[#0071E3] hover:bg-slate-100 transition" data-id="${escapeHtml(paper.id)}" title="编辑标题与标签">
                编辑
              </button>
              <button type="button" class="mp-btn-duplicate px-2 py-1.5 rounded-lg text-xs text-slate-500 hover:text-[#0071E3] hover:bg-slate-100 transition" data-id="${escapeHtml(paper.id)}" title="复制一份副本（如制作 A/B 卷）">
                复制
              </button>
              <button type="button" class="mp-btn-export-json px-2 py-1.5 rounded-lg text-xs text-slate-500 hover:text-[#0071E3] hover:bg-slate-100 transition" data-id="${escapeHtml(paper.id)}" title="导出单卷 JSON 备份">
                备份
              </button>
              <button type="button" class="mp-btn-delete px-2 py-1.5 rounded-lg text-xs text-slate-400 hover:text-red-600 hover:bg-red-50 transition" data-id="${escapeHtml(paper.id)}" title="删除组卷">
                删除
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }

  function filterAndSortPapers(list, isFeatured) {
    const kw = (mpState.searchKeyword || '').trim().toLowerCase();
    const filtered = (list || []).filter(p => {
      if (mpState.gradeFilter !== 'all' && p.grade !== mpState.gradeFilter) return false;
      if (mpState.tagFilter !== 'all' && !(Array.isArray(p.tags) && p.tags.includes(mpState.tagFilter))) return false;
      if (kw) {
        const inMeta = [p.title, p.subtitle, p.grade, ...(p.tags || [])].join(' ').toLowerCase().includes(kw);
        if (inMeta) return true;
        const kps = analyzePaperQuestions(p.questionIds).topKps.join(' ').toLowerCase();
        return kps.includes(kw);
      }
      return true;
    });

    if (isFeatured) {
      if (mpState.sortBy === 'count') {
        return filtered.slice().sort((a, b) => (b.questionIds?.length || 0) - (a.questionIds?.length || 0));
      }
      return filtered;
    }

    return filtered.slice().sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      if (mpState.sortBy === 'count') return (b.questionIds?.length || 0) - (a.questionIds?.length || 0);
      if (mpState.sortBy === 'createdAt') return (b.createdAt || 0) - (a.createdAt || 0);
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
  }

  function render() {
    const root = document.getElementById('myPapersWorkspace');
    if (!root) return;

    const myPapers = state.myPapers || [];
    const featuredPapers = typeof window.getAllFeaturedPapers === 'function' ? window.getAllFeaturedPapers() : [];
    const activePaper = getActivePaper();
    const dirty = isCurrentBasketDirty();
    const isFeaturedTab = mpState.activeTab === 'featured';
    const sourceList = isFeaturedTab ? featuredPapers : myPapers;
    const displayed = filterAndSortPapers(sourceList, isFeaturedTab);

    const allGrades = [...new Set(sourceList.map(p => p.grade).filter(Boolean))];
    const allTags = [...new Set(sourceList.flatMap(p => (p.tags || []).filter(t => t !== '平台精选')))];

    root.innerHTML = `
      <!-- 顶部当前试题篮工作条 -->
      <div class="ui-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#F2F7FF] to-white border-[#E8F2FF]">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-[#0071E3] text-white flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          </div>
          <div class="min-w-0">
            <div class="flex items-center flex-wrap gap-2">
              <h2 class="text-sm sm:text-base font-bold text-slate-900 truncate">
                ${activePaper ? escapeHtml(activePaper.title) : (state.paperTitle ? escapeHtml(state.paperTitle) : '当前试题篮（未命名草稿）')}
              </h2>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white border border-[#C7E0FF] text-[#0071E3]">${state.selectedIds.size} 题</span>
              ${activePaper && dirty ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">有未保存修改</span>' : ''}
            </div>
            <p class="text-xs text-slate-500 mt-0.5">
              ${state.selectedIds.size > 0 ? '可直接进入排版预览、修改主副标题并导出 Word，或保存为我的组卷长期复用' : '试题篮暂无题目，可去题库选题或直接载入下方任意组卷'}
            </p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button type="button" id="mpBtnGoPaperPreview" class="btn-primary px-3.5 py-2 rounded-lg text-xs font-semibold transition" ${state.selectedIds.size === 0 ? 'disabled' : ''}>
            进入排版与预览 &rarr;
          </button>
          <button type="button" id="mpBtnSaveCurrentDraft" class="btn-secondary px-3.5 py-2 rounded-lg text-xs font-semibold transition" ${state.selectedIds.size === 0 ? 'disabled' : ''}>
            ${activePaper ? '保存更新' : '保存为我的组卷'}
          </button>
          <button type="button" id="mpBtnGoBank" class="btn-secondary px-3 py-2 rounded-lg text-xs font-medium transition">
            去题库选题
          </button>
        </div>
      </div>

      <!-- 主分类切换 + 筛选工具栏 -->
      <div class="ui-card p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="inline-flex rounded-lg bg-slate-100 border border-slate-200 p-1 text-xs">
            <button type="button" id="mpTabMine" class="seg-btn px-3.5 py-1.5 rounded-md font-semibold transition ${!isFeaturedTab ? 'is-active' : ''}">
              我的组卷 (${myPapers.length})
            </button>
            <button type="button" id="mpTabFeatured" class="seg-btn px-3.5 py-1.5 rounded-md font-semibold transition ${isFeaturedTab ? 'is-active' : ''}">
              平台精选 (${featuredPapers.length})
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-2 text-xs">
            <input type="file" id="mpImportFileInput" accept=".json,application/json" class="hidden">
            <button type="button" id="mpBtnImportJson" class="btn-secondary px-3 py-1.5 rounded-lg font-medium transition">
              导入备份 (.json)
            </button>
            ${!isFeaturedTab ? `
              <button type="button" id="mpBtnExportAllJson" class="btn-secondary px-3 py-1.5 rounded-lg font-medium transition" ${myPapers.length === 0 ? 'disabled' : ''}>
                导出全部备份
              </button>
            ` : ''}
          </div>
        </div>

        <div class="pt-2.5 border-t border-slate-100 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-2.5 text-xs">
          <div class="relative flex-1 min-w-[200px] max-w-md">
            <input type="text" id="mpSearchInput" value="${escapeHtml(mpState.searchKeyword)}" placeholder="搜索试卷标题、备注、标签或核心考点..." class="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#0071E3]">
            <svg class="w-4 h-4 text-slate-400 absolute left-2.5 top-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <select id="mpFilterGrade" class="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs bg-white">
              <option value="all">全部年级</option>
              ${allGrades.map(g => `<option value="${escapeHtml(g)}" ${mpState.gradeFilter === g ? 'selected' : ''}>${escapeHtml(g)}</option>`).join('')}
            </select>
            ${allTags.length ? `
              <select id="mpFilterTag" class="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs bg-white">
                <option value="all">全部标签</option>
                ${allTags.map(t => `<option value="${escapeHtml(t)}" ${mpState.tagFilter === t ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('')}
              </select>
            ` : ''}
            <select id="mpSortBy" class="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs bg-white">
              ${isFeaturedTab ? `
                <option value="updatedAt" ${mpState.sortBy !== 'count' ? 'selected' : ''}>默认排序</option>
                <option value="count" ${mpState.sortBy === 'count' ? 'selected' : ''}>题量最多</option>
              ` : `
                <option value="updatedAt" ${mpState.sortBy === 'updatedAt' ? 'selected' : ''}>最近修改</option>
                <option value="createdAt" ${mpState.sortBy === 'createdAt' ? 'selected' : ''}>创建时间</option>
                <option value="count" ${mpState.sortBy === 'count' ? 'selected' : ''}>题量最多</option>
              `}
            </select>
          </div>
        </div>
      </div>

      <!-- 组卷卡片列表 -->
      ${displayed.length > 0 ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${displayed.map(p => renderPaperCardHtml(p, isFeaturedTab)).join('')}
        </div>
      ` : `
        <div class="ui-card py-14 px-6 text-center space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-[#F2F7FF] border border-[#E8F2FF] text-[#0071E3] flex items-center justify-center mx-auto text-2xl">
            ${isFeaturedTab ? '📚' : '🗂️'}
          </div>
          <div class="text-sm font-semibold text-slate-800">
            ${sourceList.length === 0 ? '还没有保存过个人组卷' : '没有符合当前筛选条件的组卷'}
          </div>
          <p class="text-xs text-slate-500 max-w-md mx-auto">
            ${sourceList.length === 0
              ? '在题库挑好题后，点击顶部「保存为我的组卷」即可永久保存；也可以先去「平台精选」复制现成好卷进行二次修改。'
              : '试试清空搜索关键词或切换年级、标签筛选条件。'}
          </p>
          ${sourceList.length === 0 ? `
            <div class="pt-1 flex items-center justify-center gap-2">
              ${state.selectedIds.size > 0 ? '<button type="button" id="mpEmptySaveNow" class="btn-primary px-4 py-2 rounded-lg text-xs font-semibold">保存当前试题篮</button>' : ''}
              <button type="button" id="mpEmptySwitchFeatured" class="btn-secondary px-4 py-2 rounded-lg text-xs font-semibold">看看平台精选 (${featuredPapers.length})</button>
            </div>
          ` : ''}
        </div>
      `}
    `;

    bindWorkspaceEvents(root, featuredPapers);
    syncSaveButtonState();
  }

  function bindWorkspaceEvents(root, featuredPapers) {
    const findPaper = (id, isFeatured) => {
      if (isFeatured) return featuredPapers.find(p => p.id === id);
      return (state.myPapers || []).find(p => p.id === id);
    };

    root.querySelector('#mpBtnGoPaperPreview')?.addEventListener('click', () => {
      if (typeof switchView === 'function') switchView('paper');
    });
    root.querySelector('#mpBtnSaveCurrentDraft')?.addEventListener('click', () => openSavePaperModal({ mode: 'save' }));
    root.querySelector('#mpBtnGoBank')?.addEventListener('click', () => {
      if (typeof switchView === 'function') switchView('bank');
    });
    root.querySelector('#mpEmptySaveNow')?.addEventListener('click', () => openSavePaperModal({ mode: 'save' }));
    root.querySelector('#mpEmptySwitchFeatured')?.addEventListener('click', () => {
      mpState.activeTab = 'featured';
      mpState.gradeFilter = 'all';
      mpState.tagFilter = 'all';
      render();
    });

    root.querySelector('#mpTabMine')?.addEventListener('click', () => {
      if (mpState.activeTab === 'mine') return;
      mpState.activeTab = 'mine';
      mpState.gradeFilter = 'all';
      mpState.tagFilter = 'all';
      render();
    });
    root.querySelector('#mpTabFeatured')?.addEventListener('click', () => {
      if (mpState.activeTab === 'featured') return;
      mpState.activeTab = 'featured';
      mpState.gradeFilter = 'all';
      mpState.tagFilter = 'all';
      render();
    });

    const searchInput = root.querySelector('#mpSearchInput');
    if (searchInput) {
      let timer = null;
      searchInput.addEventListener('input', e => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          mpState.searchKeyword = e.target.value;
          render();
          const newInput = document.getElementById('mpSearchInput');
          if (newInput) {
            newInput.focus();
            newInput.setSelectionRange(newInput.value.length, newInput.value.length);
          }
        }, 200);
      });
    }

    root.querySelector('#mpFilterGrade')?.addEventListener('change', e => {
      mpState.gradeFilter = e.target.value;
      render();
    });
    root.querySelector('#mpFilterTag')?.addEventListener('change', e => {
      mpState.tagFilter = e.target.value;
      render();
    });
    root.querySelector('#mpSortBy')?.addEventListener('change', e => {
      mpState.sortBy = e.target.value;
      render();
    });

    const fileInput = root.querySelector('#mpImportFileInput');
    root.querySelector('#mpBtnImportJson')?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      if (f) handleImportJsonFile(f);
      e.target.value = '';
    });

    root.querySelector('#mpBtnExportAllJson')?.addEventListener('click', () => {
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      const fname = `题典网_我的组卷备份_${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.json`;
      exportPapersJson(state.myPapers || [], fname);
    });

    root.querySelectorAll('.mp-btn-preview').forEach(btn => {
      btn.addEventListener('click', () => {
        const paper = findPaper(btn.getAttribute('data-id'), btn.getAttribute('data-featured') === '1');
        if (paper) loadPaperWithConflictCheck(paper, 'paper');
      });
    });

    root.querySelectorAll('.mp-btn-spotlight').forEach(btn => {
      btn.addEventListener('click', () => {
        const paper = findPaper(btn.getAttribute('data-id'), btn.getAttribute('data-featured') === '1');
        if (!paper || !Array.isArray(paper.questionIds) || paper.questionIds.length === 0) return;
        const byId = getQuestionByIdMap();
        const validIds = paper.questionIds.filter(id => byId.has(id));
        if (validIds.length === 0) {
          if (typeof showToast === 'function') showToast('该组卷暂无有效题目可供投屏', 'warn');
          return;
        }
        if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
          window.ClassroomSpotlight.open(validIds[0], validIds);
        }
      });
    });

    root.querySelectorAll('.mp-btn-export-word').forEach(btn => {
      btn.addEventListener('click', () => {
        const paper = findPaper(btn.getAttribute('data-id'), btn.getAttribute('data-featured') === '1');
        if (paper) directExportWordForPaper(paper);
      });
    });

    root.querySelectorAll('.mp-btn-clone-featured').forEach(btn => {
      btn.addEventListener('click', () => {
        const paper = findPaper(btn.getAttribute('data-id'), true);
        if (paper) clonePaperToMine(paper, true);
      });
    });

    root.querySelectorAll('.mp-btn-continue-bank').forEach(btn => {
      btn.addEventListener('click', () => {
        const paper = findPaper(btn.getAttribute('data-id'), false);
        if (paper) loadPaperWithConflictCheck(paper, 'bank');
      });
    });

    root.querySelectorAll('.mp-btn-edit-meta').forEach(btn => {
      btn.addEventListener('click', () => {
        openSavePaperModal({ mode: 'edit', paperId: btn.getAttribute('data-id') });
      });
    });

    root.querySelectorAll('.mp-btn-duplicate').forEach(btn => {
      btn.addEventListener('click', () => {
        const paper = findPaper(btn.getAttribute('data-id'), false);
        if (paper) clonePaperToMine(paper, false);
      });
    });

    root.querySelectorAll('.mp-btn-export-json').forEach(btn => {
      btn.addEventListener('click', () => {
        const paper = findPaper(btn.getAttribute('data-id'), false);
        if (!paper) return;
        const safeName = String(paper.title || '组卷').replace(/[\\/:*?"<>|]+/g, '_').slice(0, 40);
        exportPapersJson([paper], `${safeName}.json`);
      });
    });

    root.querySelectorAll('.mp-btn-delete').forEach(btn => {
      btn.addEventListener('click', () => {
        const paper = findPaper(btn.getAttribute('data-id'), false);
        if (paper) openDeleteConfirmModal(paper);
      });
    });

    root.querySelectorAll('.mp-btn-pin').forEach(btn => {
      btn.addEventListener('click', () => togglePinPaper(btn.getAttribute('data-id')));
    });
  }

  window.MyPapersModule = {
    render,
    openSavePaperModal,
    syncSaveButtonState,
    isCurrentBasketDirty,
    getActivePaper
  };
})();
