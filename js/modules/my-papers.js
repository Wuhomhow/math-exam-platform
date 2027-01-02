// ==========================================================================
// 题典网 · 我的组卷管理中心 v2
// 支持：单层文件夹归档（增删改色 / 拖拽归档 / 安全删目录）、精简卡片与 ⋯ 更多菜单、
// 零后端 URL 分享联动、卷面题目速览抽屉（单题挑入试题篮）、批量整理模式与 v2 备份兼容
// ==========================================================================
(function () {
  const PRESET_GRADES = ['六年级', '初一', '初二', '初三', '高一', '高二', '高三', '综合'];
  const PRESET_TAGS = ['周测', '单元测试', '期中复习', '期末复习', '专题训练', '错题专练', '压轴巩固', '同步作业'];
  const FOLDER_COLORS = [
    { id: '#0071E3', name: '苹果蓝' },
    { id: '#10B981', name: '翠绿' },
    { id: '#F59E0B', name: '琥珀' },
    { id: '#EF4444', name: '珊瑚红' },
    { id: '#8B5CF6', name: '紫罗兰' },
    { id: '#EC4899', name: '玫红' },
    { id: '#64748B', name: '石板灰' }
  ];

  const mpState = {
    activeTab: 'mine', // 'mine' | 'featured'
    subjectFilter: 'all', // 'all' | 'math' | 'english'
    activeFolderId: 'all', // 'all' | 'unfiled' | <folderId>
    searchKeyword: '',
    gradeFilter: 'all',
    tagFilter: 'all',
    sortBy: 'updatedAt', // 'updatedAt' | 'createdAt' | 'count'
    batchMode: false,
    selectedPaperIds: new Set(),
    openMenuPaperId: null,
    backupMenuOpen: false
  };

  function normSubject(s) {
    return s === 'english' ? 'english' : (s === 'physics' ? 'physics' : 'math');
  }

  let _questionByIdCache = null;
  let _questionByIdCacheSrc = null;
  let _physicsByIdCache = null;
  let _physicsByIdCacheLen = -1;

  function getQuestionByIdMap() {
    const src = (window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
      ? window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
      : (Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK : []);
    if (!_questionByIdCache || _questionByIdCacheSrc !== src || _questionByIdCache.size !== src.length) {
      _questionByIdCache = new Map(src.map(q => [q.id, q]));
      _questionByIdCacheSrc = src;
    }
    return _questionByIdCache;
  }

  function getPhysicsByIdMap() {
    const src = Array.isArray(window.PHYSICS_QUESTION_BANK) ? window.PHYSICS_QUESTION_BANK : [];
    if (!_physicsByIdCache || _physicsByIdCacheLen !== src.length) {
      _physicsByIdCache = new Map(src.map(q => [q.id, q]));
      _physicsByIdCacheLen = src.length;
    }
    return _physicsByIdCache;
  }

  function getByIdMapForSubject(subject) {
    const sub = normSubject(subject);
    if (sub === 'physics') return getPhysicsByIdMap();
    return getQuestionByIdMap();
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

  function generateFolderId() {
    return `fld_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function getFolders() {
    return Array.isArray(state.paperFolders) ? state.paperFolders : [];
  }

  function getFolderById(fid) {
    if (!fid) return null;
    return getFolders().find(f => f.id === fid) || null;
  }

  function isEnPaperObj(paper) {
    return Boolean(paper && paper.subject === 'english');
  }

  function getActivePaper(subjectOverride = null) {
    const isEn = subjectOverride ? subjectOverride === 'english' : (typeof isEnglishSubject === 'function' && isEnglishSubject());
    const aid = isEn ? state.englishActivePaperId : state.activePaperId;
    if (!aid) return null;
    return (state.myPapers || []).find(p => p.id === aid) || null;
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

  function isCurrentBasketDirty(subjectOverride = null) {
    const isEn = subjectOverride ? subjectOverride === 'english' : (typeof isEnglishSubject === 'function' && isEnglishSubject());
    const active = getActivePaper(isEn ? 'english' : 'math');
    const curIds = [...(isEn ? state.englishSelectedIds : state.selectedIds)];
    if (!active) return curIds.length > 0;
    if (!isEn) {
      const curIsAb = Boolean(state.activeAbConfig && state.activeAbConfig.sheets);
      const savedIsAb = active.paperType === 'ab_spaced' && Boolean(active.abConfig);
      if (curIsAb !== savedIsAb) return true;
      if (curIsAb && savedIsAb) {
        if ((state.paperTitle || '').trim() !== (active.title || '').trim()) return true;
        if ((state.paperSubtitle || '').trim() !== (active.subtitle || '').trim()) return true;
        return JSON.stringify(state.activeAbConfig) !== JSON.stringify(active.abConfig);
      }
    }
    if (!isSameIdSequence(curIds, active.questionIds || [])) return true;
    const curTitle = isEn ? state.englishPaperTitle : state.paperTitle;
    const curSub = isEn ? state.englishPaperSubtitle : state.paperSubtitle;
    const curOrder = isEn ? state.englishPaperOrderMode : state.paperOrderMode;
    const curView = isEn ? state.englishPaperViewMode : state.paperViewMode;
    const curDouble = isEn ? state.englishIsDoubleColumn : state.isDoubleColumn;
    if ((curTitle || '').trim() !== (active.title || '').trim()) return true;
    if ((curSub || '').trim() !== (active.subtitle || '').trim()) return true;
    if ((curOrder || 'added') !== (active.paperOrderMode || 'added')) return true;
    if ((curView || 'student') !== (active.paperViewMode || 'student')) return true;
    if (Boolean(curDouble) !== Boolean(active.isDoubleColumn)) return true;
    if (typeof active.showPaperKp === 'boolean' && typeof window.isPaperKpVisible === 'function') {
      if (window.isPaperKpVisible(curOrder, isEn ? 'english' : 'math') !== active.showPaperKp) return true;
    }
    if (!isEn) {
      const curHeights = extractAnswerHeightsForIds(curIds);
      const savedHeights = active.answerSpaceHeights || {};
      const allKeys = new Set([...Object.keys(curHeights), ...Object.keys(savedHeights)]);
      for (const k of allKeys) {
        if (curHeights[k] !== savedHeights[k]) return true;
      }
    }
    return false;
  }

  function analyzePaperQuestions(questionIds, subject = 'math') {
    if (subject === 'english') {
      const enBank = Array.isArray(window.ENGLISH_QUESTION_BANK) ? window.ENGLISH_QUESTION_BANK : [];
      const bankLoaded = enBank.length > 0;
      const enMap = new Map(enBank.map(it => [it.id, it]));
      const validQuestions = [];
      let missingCount = 0;
      let totalSubs = 0;
      const enTypeMap = new Map();
      const diffCounts = { easy: 0, medium: 0, hard: 0 };
      const kpFreq = new Map();
      (questionIds || []).forEach(id => {
        const it = enMap.get(id);
        if (!it) {
          if (bankLoaded) missingCount++;
          else validQuestions.push({ id });
          return;
        }
        validQuestions.push(it);
        totalSubs += Array.isArray(it.qs) ? it.qs.length : 0;
        enTypeMap.set(it.type, (enTypeMap.get(it.type) || 0) + 1);
        if (it.difficulty === '易') diffCounts.easy++;
        else if (it.difficulty === '难') diffCounts.hard++;
        else diffCounts.medium++;
        (it.kp || []).filter(k => k && !/^[七八九]年级/.test(k)).forEach(k => kpFreq.set(k, (kpFreq.get(k) || 0) + 1));
      });
      const topKps = [...kpFreq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(e => e[0]);
      const enTypeParts = [...enTypeMap.entries()].map(([t, c]) => `${t} ${c}`);
      return { validQuestions, missingCount, totalSubs, enTypeParts, bankLoaded, typeCounts: { choice: 0, blank: 0, judge: 0, calc: 0 }, diffCounts, topKps };
    }
    const sub = normSubject(subject);
    const byId = getByIdMapForSubject(sub);
    const bankLoaded = sub === 'physics' ? byId.size > 0 : true;
    const validQuestions = [];
    let missingCount = 0;
    const typeCounts = { choice: 0, blank: 0, judge: 0, draw: 0, experiment: 0, calc: 0, comprehensive: 0 };
    const diffCounts = { easy: 0, medium: 0, hard: 0 };
    const kpFreq = new Map();

    (questionIds || []).forEach(id => {
      const q = byId.get(id);
      if (!q) {
        if (bankLoaded) missingCount++;
        else validQuestions.push({ id });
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

    return { validQuestions, missingCount, bankLoaded, typeCounts, diffCounts, topKps };
  }

  function inferDefaultPaperMeta(questionIds, subject = 'math') {
    const sub = normSubject(subject);
    if (sub === 'english') {
      const gradeFreq = new Map();
      (questionIds || []).forEach(id => {
        const it = typeof getEnglishQuestionById === 'function' ? getEnglishQuestionById(id) : null;
        if (it && it.grade) gradeFreq.set(it.grade, (gradeFreq.get(it.grade) || 0) + 1);
      });
      const topGrade = [...gradeFreq.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || '初一';
      const autoTitle = typeof window.generatePaperTitleFromKps === 'function'
        ? window.generatePaperTitleFromKps(questionIds, 'english')
        : `${topGrade}英语专项组卷`;
      return {
        grade: PRESET_GRADES.includes(topGrade) ? topGrade : '综合',
        title: autoTitle
      };
    }
    const byId = getByIdMapForSubject(sub);
    const gradeFreq = new Map();
    (questionIds || []).forEach(id => {
      const q = byId.get(id);
      if (!q) return;
      const loc = typeof inferAcademicLocation === 'function' ? inferAcademicLocation(q.chapter) : { grade: sub === 'physics' ? '初二' : '初一', label: q.chapter || '' };
      if (loc.grade && loc.grade !== '其他年级') {
        gradeFreq.set(loc.grade, (gradeFreq.get(loc.grade) || 0) + 1);
      }
    });

    const topGrade = [...gradeFreq.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || (sub === 'physics' ? '初二' : '初一');
    const suggestedTitle = typeof window.generatePaperTitleFromKps === 'function'
      ? window.generatePaperTitleFromKps(questionIds, sub)
      : `${topGrade}${sub === 'physics' ? '物理' : '数学'}智能组卷`;

    return {
      grade: PRESET_GRADES.includes(topGrade) ? topGrade : '综合',
      title: suggestedTitle
    };
  }

  function syncSaveButtonState() {
    const active = getActivePaper();
    const dirty = isCurrentBasketDirty();

    const saveBtn = document.getElementById('btnSavePaperToolbar');
    const statusText = document.getElementById('paperSaveStatusText');
    if (statusText) {
      if (active && dirty) statusText.textContent = '● 有未保存修改';
      else if (active) {
        const updatedValue = active.updatedAt || active.createdAt || 0;
        const updated = typeof updatedValue === 'number' ? updatedValue : Date.parse(updatedValue);
        statusText.textContent = (updated && !Number.isNaN(updated))
          ? `上次保存：${formatDateTime(updated)}`
          : '';
      } else statusText.textContent = '';
    }
    if (saveBtn) {
      const textEl = saveBtn.querySelector('.save-paper-btn-text');
      const dotEl = saveBtn.querySelector('.save-paper-dirty-dot');
      const syncedDotEl = saveBtn.querySelector('.save-paper-synced-dot');
      if (textEl) {
        textEl.textContent = active ? (dirty ? '保存更新' : '已保存') : '保存组卷';
      }
      if (dotEl) {
        dotEl.classList.toggle('hidden', !(active && dirty));
      }
      if (syncedDotEl) {
        syncedDotEl.classList.toggle('hidden', !(active && !dirty));
      }
      saveBtn.classList.toggle('is-dirty', Boolean(active && dirty));
      saveBtn.classList.toggle('is-synced', Boolean(active && !dirty));
      saveBtn.title = active
        ? `当前卷：${active.title}（${dirty ? '有未保存修改，点击更新' : '已同步保存'}）`
        : '将当前试卷保存到我的组卷';
    }

    const activeBadge = document.getElementById('paperActiveMetaBadge');
    if (activeBadge && !state.sharedPaperSession) {
      activeBadge.classList.add('hidden');
    }

    const drawerSaveBtn = document.getElementById('btnSavePaperDrawer');
    if (drawerSaveBtn) {
      const activeSet = typeof getActiveSelectedIds === 'function' ? getActiveSelectedIds() : state.selectedIds;
      drawerSaveBtn.disabled = activeSet.size === 0;
    }
  }

  async function applyPaperToWorkspace(paper, options = {}) {
    const { targetView = 'paper', merge = false } = options;
    const isEn = isEnPaperObj(paper);

    if (isEn) {
      if (typeof window.ensureEnglishBankLoaded === 'function') {
        await window.ensureEnglishBankLoaded();
      }
      if (state.currentSubject !== 'english' && typeof window.switchSubject === 'function') {
        await window.switchSubject('english', { skipViewRefresh: true, silent: true });
      }
      const validIds = (paper.questionIds || []).filter(id => Boolean(getEnglishQuestionById(id)));
      const missingCount = (paper.questionIds || []).length - validIds.length;
      if (merge) {
        validIds.forEach(id => state.englishSelectedIds.add(id));
      } else {
        state.englishSelectedIds = new Set(validIds);
        state.englishActivePaperId = (paper.sourceType === 'featured' || paper.sourceType === 'shared') ? null : paper.id;
        state.englishPaperTitle = paper.title || '初中英语练习卷';
        state.englishPaperSubtitle = paper.subtitle || '';
        if (paper.paperOrderMode === 'added' || paper.paperOrderMode === 'type' || paper.paperOrderMode === 'kp') state.englishPaperOrderMode = paper.paperOrderMode;
        if (typeof paper.showPaperKp === 'boolean' && typeof window.setPaperKpVisible === 'function') {
          window.setPaperKpVisible(paper.showPaperKp, state.englishPaperOrderMode, 'english');
        }
        if (paper.paperViewMode === 'student' || paper.paperViewMode === 'teacher') state.englishPaperViewMode = paper.paperViewMode;
        if (typeof paper.isDoubleColumn === 'boolean') state.englishIsDoubleColumn = paper.isDoubleColumn;
      }
      saveUiPreferences();
      if (typeof updateStats === 'function') updateStats();
      if (typeof syncUiToState === 'function') syncUiToState();
      if (typeof renderBasketDrawer === 'function') renderBasketDrawer();
      if (typeof renderQuestionList === 'function') renderQuestionList();
      syncSaveButtonState();
      if (missingCount > 0 && typeof showToast === 'function') {
        showToast(`已载入英语卷「${paper.title}」（有 ${missingCount} 个题组自动跳过）`, 'warn');
      } else if (typeof showToast === 'function') {
        showToast(merge ? `已将「${paper.title}」合并至英语试题篮` : `已载入英语组卷「${paper.title}」`, 'success');
      }
      if (targetView && typeof switchView === 'function') switchView(targetView);
      return;
    }

    const nonEnTargetSub = paper && paper.subject === 'physics' ? 'physics' : 'math';
    if (state.currentSubject !== nonEnTargetSub && typeof window.switchSubject === 'function') {
      await window.switchSubject(nonEnTargetSub, { skipViewRefresh: true, silent: true });
    }
    if (paper && paper.paperType === 'ab_spaced' && !paper.abConfig && typeof window.ensureAbSpacedDataLoaded === 'function') {
      await window.ensureAbSpacedDataLoaded();
      const hydrated = (window.AB_SPACED_CURATED_PAPERS || []).find(p => p.id === paper.id);
      if (hydrated && hydrated.abConfig) {
        paper.abConfig = JSON.parse(JSON.stringify(hydrated.abConfig));
      }
    }
    if (!window.__MATH_FULL_BANK_LOADED__ && nonEnTargetSub === 'math' && typeof window.ensureFullMathBankLoaded === 'function') {
      await window.ensureFullMathBankLoaded();
    }
    const byId = getByIdMapForSubject(nonEnTargetSub);
    const validIds = (paper.questionIds || []).filter(id => byId.has(id));
    const missingCount = (paper.questionIds || []).length - validIds.length;

    if (merge) {
      validIds.forEach(id => state.selectedIds.add(id));
      if (nonEnTargetSub === 'math' && window.ABPaperModule && typeof window.ABPaperModule.reconcileWithSelectedIds === 'function') {
        window.ABPaperModule.reconcileWithSelectedIds();
      }
      if (paper.answerSpaceHeights && typeof paper.answerSpaceHeights === 'object') {
        Object.entries(paper.answerSpaceHeights).forEach(([qid, h]) => {
          if (Number.isFinite(h) && h >= 56 && h <= 600) state.answerSpaceHeights[qid] = h;
        });
      }
    } else {
      state.selectedIds = new Set(validIds);
      state.activePaperId = (paper.sourceType === 'featured' || paper.sourceType === 'shared') ? null : paper.id;
      state.paperTitle = paper.title || '';
      state.paperSubtitle = paper.subtitle || '';
      if (paper && paper.paperType === 'ab_spaced' && paper.abConfig) {
        state.activeAbConfig = JSON.parse(JSON.stringify(paper.abConfig));
        state.abActiveSheet = 'A';
      } else {
        state.activeAbConfig = null;
      }
      if (typeof window.saveActiveAbConfigToStorage === 'function') {
        window.saveActiveAbConfigToStorage();
      }
      if (paper.paperOrderMode === 'added' || paper.paperOrderMode === 'type' || paper.paperOrderMode === 'kp') {
        state.paperOrderMode = paper.paperOrderMode;
      }
      if (typeof paper.showPaperKp === 'boolean' && typeof window.setPaperKpVisible === 'function') {
        window.setPaperKpVisible(paper.showPaperKp, state.paperOrderMode, 'math');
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
      showToast(`已载入「${paper.title}」（跳过 ${missingCount} 道已下架旧题）`, 'warn');
    } else if (typeof showToast === 'function') {
      showToast(merge ? `已将「${paper.title}」的题目合并至试题篮` : `已载入组卷「${paper.title}」`, 'success');
    }

    if (targetView && typeof switchView === 'function') {
      switchView(targetView);
    }
  }

  function loadPaperWithConflictCheck(paper, targetView = 'paper') {
    const isEn = isEnPaperObj(paper);
    const curSet = isEn ? state.englishSelectedIds : state.selectedIds;
    const curIds = [...curSet];
    const targetIds = paper.questionIds || [];
    const activeId = isEn ? state.englishActivePaperId : state.activePaperId;

    const sameAsTarget = isSameIdSequence(curIds, targetIds) &&
      (paper.sourceType === 'featured' || paper.sourceType === 'shared' || activeId === paper.id);
    const hasUnsavedWork = curIds.length > 0 && !sameAsTarget && isCurrentBasketDirty(isEn ? 'english' : 'math');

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
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-md w-full overflow-hidden">
        <div class="px-5 py-3.5 bg-[#F5F5F7] border-b border-black/10 flex items-center justify-between">
          <h3 class="text-sm font-bold text-[#1D1D1F]">试题篮有未保存题目</h3>
          <button type="button" class="mp-modal-close text-[#6E6E73] hover:text-[#6E6E73] text-lg leading-none px-1">✕</button>
        </div>
        <div class="p-5 space-y-3 text-xs sm:text-sm text-[#6E6E73]">
          <p>${isEnPaperObj(paper) ? "英语" : ""}试题篮中有 <b class="text-[#0071E3]">${(isEnPaperObj(paper) ? state.englishSelectedIds.size : state.selectedIds.size)}</b> ${isEnPaperObj(paper) ? "个题组" : "道题"}未保存，载入「<b class="text-[#1D1D1F]">${escapeHtml(paper.title)}</b>」前请选择：</p>
        </div>
        <div class="px-5 py-3.5 bg-[#F5F5F7] border-t border-black/10 flex flex-col sm:flex-row justify-end gap-2">
          <button type="button" id="mpConflictSaveFirst" class="btn-primary px-3.5 py-2 rounded-lg text-xs font-semibold transition">保存后再载入</button>
          <button type="button" id="mpConflictMerge" class="btn-secondary px-3.5 py-2 rounded-lg text-xs font-semibold transition">合并到试题篮</button>
          <button type="button" id="mpConflictReplace" class="btn-danger-outline px-3.5 py-2 rounded-lg text-xs font-semibold transition">直接替换</button>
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
        subject: isEnPaperObj(paper) ? 'english' : 'math',
        onSaved: () => applyPaperToWorkspace(paper, { targetView, merge: false })
      });
    });
  }

  // =========================================================================
  // 文件夹管理（新建 / 重命名换色 / 安全删除 / 移入文件夹）
  // =========================================================================
  function createFolder(name, color) {
    const trimmed = String(name || '').trim().slice(0, 24);
    if (!trimmed) return null;
    const folders = getFolders();
    const dup = folders.find(f => f.name === trimmed);
    if (dup) return dup;
    const newFolder = {
      id: generateFolderId(),
      name: trimmed,
      color: color || FOLDER_COLORS[folders.length % FOLDER_COLORS.length].id,
      order: folders.length,
      createdAt: Date.now()
    };
    state.paperFolders = [...folders, newFolder];
    if (typeof savePaperFoldersToStorage === 'function') savePaperFoldersToStorage();
    return newFolder;
  }

  function movePapersToFolder(paperIds, targetFolderId) {
    const idSet = new Set(Array.isArray(paperIds) ? paperIds : [paperIds]);
    if (idSet.size === 0) return;
    const validFolder = targetFolderId ? getFolderById(targetFolderId) : null;
    const finalFid = validFolder ? validFolder.id : null;
    let movedCount = 0;
    (state.myPapers || []).forEach(p => {
      if (idSet.has(p.id)) {
        p.folderId = finalFid;
        movedCount++;
      }
    });
    if (movedCount > 0) {
      saveMyPapersToStorage();
      render();
      if (typeof showToast === 'function') {
        showToast(
          finalFid
            ? `已将 ${movedCount} 份试卷移入「${validFolder.name}」`
            : `已将 ${movedCount} 份试卷移至「未归档」`,
          'success'
        );
      }
    }
  }

  function openFolderModal(options = {}) {
    const mode = options.mode || 'create'; // 'create' | 'edit'
    const folder = mode === 'edit' ? getFolderById(options.folderId) : null;
    if (mode === 'edit' && !folder) return;

    document.getElementById('mpFolderModal')?.remove();
    const initialName = folder ? folder.name : '';
    let selectedColor = folder ? (folder.color || FOLDER_COLORS[0].id) : FOLDER_COLORS[getFolders().length % FOLDER_COLORS.length].id;

    const modal = document.createElement('div');
    modal.id = 'mpFolderModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-sm w-full overflow-hidden">
        <div class="px-5 py-3.5 border-b border-black/5 flex items-center justify-between">
          <h3 class="text-sm font-bold text-[#1D1D1F]">${mode === 'edit' ? '编辑文件夹' : '新建文件夹'}</h3>
          <button type="button" class="mp-modal-close text-[#6E6E73] hover:text-[#6E6E73] text-lg leading-none px-1">✕</button>
        </div>
        <form id="mpFolderForm" class="p-5 space-y-4">
          <div class="space-y-1.5">
            <label class="block text-xs font-semibold text-[#1D1D1F]">文件夹名称 <span class="text-red-500">*</span></label>
            <input type="text" id="mpFolderNameInput" required maxlength="24" value="${escapeHtml(initialName)}" placeholder="例如：八上整式专题、初三一模冲刺" class="w-full px-3 py-2 rounded-lg border border-black/10 text-sm focus:outline-none focus:border-[#0071E3]">
          </div>
          <div class="space-y-1.5">
            <label class="block text-xs font-semibold text-[#1D1D1F]">标记颜色</label>
            <div class="flex items-center gap-2.5" id="mpFolderColorPicker">
              ${FOLDER_COLORS.map(c => `
                <button type="button" class="mp-color-dot w-7 h-7 rounded-full flex items-center justify-center transition ${c.id === selectedColor ? 'ring-2 ring-offset-2 ring-slate-800 scale-105' : 'hover:scale-105'}" data-color="${c.id}" style="background-color:${c.id}" title="${c.name}">
                  ${c.id === selectedColor ? '<svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>' : ''}
                </button>
              `).join('')}
            </div>
          </div>
          <div class="flex items-center justify-end gap-2 pt-2 border-t border-black/5">
            <button type="button" class="mp-modal-close btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-semibold">取消</button>
            <button type="submit" class="btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold">${mode === 'edit' ? '保存修改' : '创建文件夹'}</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelectorAll('.mp-modal-close').forEach(b => b.addEventListener('click', close));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    modal.querySelectorAll('.mp-color-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        selectedColor = dot.getAttribute('data-color');
        modal.querySelectorAll('.mp-color-dot').forEach(d => {
          const active = d.getAttribute('data-color') === selectedColor;
          d.className = `mp-color-dot w-7 h-7 rounded-full flex items-center justify-center transition ${active ? 'ring-2 ring-offset-2 ring-slate-800 scale-105' : 'hover:scale-105'}`;
          d.innerHTML = active ? '<svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>' : '';
        });
      });
    });

    const inputEl = modal.querySelector('#mpFolderNameInput');
    setTimeout(() => { inputEl?.focus(); inputEl?.select(); }, 30);

    modal.querySelector('#mpFolderForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const name = (inputEl?.value || '').trim();
      if (!name) return;
      if (mode === 'edit' && folder) {
        folder.name = name.slice(0, 24);
        folder.color = selectedColor;
        if (typeof savePaperFoldersToStorage === 'function') savePaperFoldersToStorage();
        close();
        render();
        if (typeof showToast === 'function') showToast(`已更新文件夹「${folder.name}」`, 'success');
      } else {
        const created = createFolder(name, selectedColor);
        close();
        if (created) {
          if (typeof options.onCreated === 'function') {
            options.onCreated(created);
          } else {
            mpState.activeFolderId = created.id;
            render();
          }
          if (typeof showToast === 'function') showToast(`已创建文件夹「${created.name}」`, 'success');
        }
      }
    });
  }

  function openDeleteFolderModal(folder) {
    if (!folder) return;
    const countInside = (state.myPapers || []).filter(p => p.folderId === folder.id).length;
    document.getElementById('mpDeleteFolderModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'mpDeleteFolderModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-sm w-full overflow-hidden">
        <div class="px-5 py-3.5 bg-[#F5F5F7] border-b border-black/10 flex items-center justify-between">
          <h3 class="text-sm font-bold text-[#1D1D1F]">删除文件夹</h3>
          <button type="button" class="mp-modal-close text-[#6E6E73] hover:text-[#6E6E73] text-lg leading-none px-1">✕</button>
        </div>
        <div class="p-5 text-xs sm:text-sm text-[#6E6E73] space-y-2">
          <p>确定删除文件夹「<b class="text-[#1D1D1F]">${escapeHtml(folder.name)}</b>」吗？</p>
          <p class="text-xs text-[#6E6E73]">${countInside > 0 ? `文件夹内的 <b class="text-[#0071E3]">${countInside}</b> 份试卷不会被删除，将自动移回「未归档」。` : '该文件夹当前为空，删除后不影响任何试卷。'}</p>
        </div>
        <div class="px-5 py-3 bg-[#F5F5F7] border-t border-black/10 flex justify-end gap-2">
          <button type="button" class="mp-modal-close btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-semibold">取消</button>
          <button type="button" id="mpConfirmDeleteFolderBtn" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition">确认删除</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelectorAll('.mp-modal-close').forEach(b => b.addEventListener('click', close));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    modal.querySelector('#mpConfirmDeleteFolderBtn')?.addEventListener('click', () => {
      state.paperFolders = getFolders().filter(f => f.id !== folder.id);
      (state.myPapers || []).forEach(p => {
        if (p.folderId === folder.id) p.folderId = null;
      });
      if (mpState.activeFolderId === folder.id) mpState.activeFolderId = 'all';
      if (typeof savePaperFoldersToStorage === 'function') savePaperFoldersToStorage();
      saveMyPapersToStorage();
      close();
      render();
      if (typeof showToast === 'function') {
        showToast(countInside > 0 ? `已删除文件夹「${folder.name}」，${countInside} 份试卷已移回未归档` : `已删除文件夹「${folder.name}」`, 'info');
      }
    });
  }

  function openMoveFolderModal(paperIds) {
    const ids = Array.isArray(paperIds) ? paperIds : [paperIds];
    if (ids.length === 0) return;
    const folders = getFolders();
    const firstPaper = (state.myPapers || []).find(p => p.id === ids[0]);
    const currentFid = ids.length === 1 && firstPaper ? (firstPaper.folderId || '') : '';

    document.getElementById('mpMoveFolderModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'mpMoveFolderModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-sm w-full overflow-hidden">
        <div class="px-5 py-3.5 border-b border-black/5 flex items-center justify-between">
          <h3 class="text-sm font-bold text-[#1D1D1F]">移入文件夹（共 ${ids.length} 份）</h3>
          <button type="button" class="mp-modal-close text-[#6E6E73] hover:text-[#6E6E73] text-lg leading-none px-1">✕</button>
        </div>
        <div class="p-4 space-y-1.5 max-h-[320px] overflow-y-auto">
          <button type="button" class="mp-move-target w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-medium transition ${currentFid === '' ? 'bg-[#F2F7FF] border-[#C7E0FF] text-[#0071E3]' : 'bg-white border-black/10 text-[#1D1D1F] hover:bg-[#F5F5F7]'}" data-folder-id="">
            <span class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span><span>未归档</span></span>
            ${currentFid === '' ? '<span class="text-xs font-semibold">当前</span>' : ''}
          </button>
          ${folders.map(f => {
            const active = currentFid === f.id;
            const cnt = (state.myPapers || []).filter(p => p.folderId === f.id).length;
            return `
              <button type="button" class="mp-move-target w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-medium transition ${active ? 'bg-[#F2F7FF] border-[#C7E0FF] text-[#0071E3]' : 'bg-white border-black/10 text-[#1D1D1F] hover:bg-[#F5F5F7]'}" data-folder-id="${escapeHtml(f.id)}">
                <span class="flex items-center gap-2 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color:${escapeHtml(f.color || '#0071E3')}"></span>
                  <span class="truncate">${escapeHtml(f.name)}</span>
                </span>
                <span class="text-xs opacity-60 shrink-0">${active ? '当前' : `${cnt} 份`}</span>
              </button>
            `;
          }).join('')}
        </div>
        <div class="px-4 py-3 bg-[#F5F5F7] border-t border-black/5 flex items-center justify-between">
          <button type="button" id="mpMoveCreateFolderBtn" class="text-xs font-semibold text-[#0071E3] hover:underline">+ 新建文件夹并移入</button>
          <button type="button" class="mp-modal-close btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-semibold">取消</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelectorAll('.mp-modal-close').forEach(b => b.addEventListener('click', close));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    modal.querySelectorAll('.mp-move-target').forEach(btn => {
      btn.addEventListener('click', () => {
        const fid = btn.getAttribute('data-folder-id') || null;
        close();
        movePapersToFolder(ids, fid);
        if (mpState.batchMode) {
          mpState.selectedPaperIds.clear();
          render();
        }
      });
    });

    modal.querySelector('#mpMoveCreateFolderBtn')?.addEventListener('click', () => {
      close();
      openFolderModal({
        mode: 'create',
        onCreated: (newFolder) => {
          movePapersToFolder(ids, newFolder.id);
          if (mpState.batchMode) {
            mpState.selectedPaperIds.clear();
            render();
          }
        }
      });
    });
  }

  // =========================================================================
  // 保存 / 编辑 / 转存分享试卷弹窗（支持选择所属文件夹）
  // =========================================================================
  async function openSavePaperModal(options = {}) {
    const mode = options.mode || 'save'; // 'save' | 'edit' | 'importShared'
    const sharedPaper = mode === 'importShared' ? options.sharedPaper : null;
    const _normSub = (s) => (s === 'english' ? 'english' : (s === 'physics' ? 'physics' : 'math'));
    const targetSubject = mode === 'importShared'
      ? _normSub(sharedPaper && sharedPaper.subject)
      : (mode === 'edit'
          ? _normSub((state.myPapers || []).find(p => p.id === options.paperId)?.subject)
          : (options.subject ? _normSub(options.subject) : _normSub(state.currentSubject)));
    const isEn = targetSubject === 'english';
    if (isEn && typeof window.ensureEnglishBankLoaded === 'function') {
      await window.ensureEnglishBankLoaded();
    } else if (targetSubject === 'physics' && typeof window.ensurePhysicsDataLoaded === 'function') {
      await window.ensurePhysicsDataLoaded();
    }
    const activeBasketSet = isEn ? state.englishSelectedIds : state.selectedIds;

    const editingPaper = mode === 'edit'
      ? (state.myPapers || []).find(p => p.id === options.paperId)
      : (mode === 'save' ? getActivePaper(targetSubject) : null);

    if (mode === 'save' && activeBasketSet.size === 0) {
      if (typeof showToast === 'function') showToast('试题篮为空，请先选题', 'warn');
      return;
    }
    if (mode === 'edit' && !editingPaper) return;
    if (mode === 'importShared' && !sharedPaper) return;

    document.getElementById('savePaperModal')?.remove();

    const curIds = mode === 'edit'
      ? (editingPaper.questionIds || [])
      : (mode === 'importShared' ? (sharedPaper.questionIds || []) : [...activeBasketSet]);
    const inferred = inferDefaultPaperMeta(curIds, targetSubject);
    const canOverwrite = mode === 'save' && Boolean(editingPaper);

    const curStateTitle = isEn ? state.englishPaperTitle : state.paperTitle;
    const curStateSub = isEn ? state.englishPaperSubtitle : state.paperSubtitle;
    const initialTitle = mode === 'edit'
      ? (editingPaper.title || '')
      : (mode === 'importShared'
          ? (sharedPaper.title || inferred.title)
          : ((curStateTitle || '').trim() || (editingPaper ? editingPaper.title : inferred.title)));
    const initialSubtitle = mode === 'edit'
      ? (editingPaper.subtitle || '')
      : (mode === 'importShared'
          ? (sharedPaper.subtitle || '')
          : ((curStateSub || '').trim() || (editingPaper ? (editingPaper.subtitle || '') : '')));
    const initialGrade = (mode === 'importShared' && sharedPaper.grade)
      ? sharedPaper.grade
      : ((editingPaper && editingPaper.grade) ? editingPaper.grade : inferred.grade);
    const initialTags = new Set(
      mode === 'importShared'
        ? (Array.isArray(sharedPaper.tags) ? sharedPaper.tags.filter(t => t !== '平台精选') : [])
        : (editingPaper && Array.isArray(editingPaper.tags) ? editingPaper.tags : [])
    );
    const initialFolderId = editingPaper
      ? (editingPaper.folderId || '')
      : (mpState.activeFolderId !== 'all' && mpState.activeFolderId !== 'unfiled' ? mpState.activeFolderId : '');

    const renderFolderSelectOptions = (selectedId) => {
      const folders = getFolders();
      return `
        <option value="" ${!selectedId ? 'selected' : ''}>未归档</option>
        ${folders.map(f => `<option value="${escapeHtml(f.id)}" ${f.id === selectedId ? 'selected' : ''}>${escapeHtml(f.name)}</option>`).join('')}
      `;
    };

    const modalTitle = mode === 'edit'
      ? '修改组卷信息'
      : (mode === 'importShared' ? '保存分享试卷到我的组卷' : '保存到我的组卷');

    const modal = document.createElement('div');
    modal.id = 'savePaperModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-lg w-full overflow-hidden">
        <div class="bg-[#0071E3] px-5 py-3.5 flex items-center justify-between text-white">
          <div class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path></svg>
            <h3 class="text-sm sm:text-base font-bold">${modalTitle}</h3>
          </div>
          <button type="button" class="mp-modal-close text-white/80 hover:text-white text-lg leading-none px-1">✕</button>
        </div>

        <form id="mpSavePaperForm" class="p-5 space-y-4 text-xs sm:text-sm">
          ${canOverwrite ? `
            <div class="p-2.5 rounded-lg bg-[#F2F7FF] border border-[#E8F2FF] flex flex-wrap items-center gap-4 text-xs">
              <label class="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-[#005BB5]">
                <input type="radio" name="mpSaveAction" value="new" checked>
                <span>另存为新卷</span>
              </label>
              <label class="inline-flex items-center gap-1.5 cursor-pointer text-[#1D1D1F]">
                <input type="radio" name="mpSaveAction" value="overwrite">
                <span>覆盖「${escapeHtml(editingPaper.title)}」</span>
              </label>
            </div>
          ` : ''}

          <div class="space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <label class="block text-xs font-semibold text-[#1D1D1F]">试卷主标题 <span class="text-red-500">*</span></label>
              <button type="button" id="mpBtnAutoNameByKp" class="text-xs font-semibold text-[#0071E3] hover:underline">✨ 按考点自动命名</button>
            </div>
            <input type="text" id="mpInputTitle" required maxlength="80" value="${escapeHtml(initialTitle)}" placeholder="例如：圆的周长（20261206）" class="w-full px-3 py-2 rounded-lg border border-black/10 text-sm focus:outline-none focus:border-[#0071E3]">
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-semibold text-[#1D1D1F]">副标题 / 备注（选填）</label>
            <input type="text" id="mpInputSubtitle" maxlength="100" value="${escapeHtml(initialSubtitle)}" placeholder="例如：满分 100 分 · 建议用时 45 分钟 / 八(3)班周末巩固" class="w-full px-3 py-2 rounded-lg border border-black/10 text-xs sm:text-sm focus:outline-none focus:border-[#0071E3]">
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="block text-xs font-semibold text-[#1D1D1F]">适用年级</label>
              <select id="mpInputGrade" class="w-full px-3 py-2 rounded-lg border border-black/10 text-xs sm:text-sm bg-white focus:outline-none focus:border-[#0071E3]">
                ${PRESET_GRADES.map(g => `<option value="${escapeHtml(g)}" ${g === initialGrade ? 'selected' : ''}>${escapeHtml(g)}</option>`).join('')}
              </select>
            </div>
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <label class="block text-xs font-semibold text-[#1D1D1F]">所属文件夹</label>
                <button type="button" id="mpInlineNewFolderBtn" class="text-xs font-semibold text-[#0071E3] hover:underline">+ 新建</button>
              </div>
              <select id="mpInputFolder" class="w-full px-3 py-2 rounded-lg border border-black/10 text-xs sm:text-sm bg-white focus:outline-none focus:border-[#0071E3]">
                ${renderFolderSelectOptions(initialFolderId)}
              </select>
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-semibold text-[#1D1D1F]">自定义标签（空格或逗号分隔）</label>
            <input type="text" id="mpInputCustomTags" value="${escapeHtml([...initialTags].filter(t => !PRESET_TAGS.includes(t)).join(' '))}" placeholder="例如：一模、A卷" class="w-full px-3 py-2 rounded-lg border border-black/10 text-xs sm:text-sm focus:outline-none focus:border-[#0071E3]">
          </div>

          <div class="space-y-1.5">
            <label class="block text-xs font-semibold text-[#1D1D1F]">常用用途标签</label>
            <div class="flex flex-wrap gap-1.5" id="mpTagChipGroup">
              ${PRESET_TAGS.map(t => {
                const active = initialTags.has(t);
                return `<button type="button" class="mp-tag-chip px-2.5 py-1 rounded-full text-xs border transition ${active ? 'bg-[#0071E3] text-white border-[#0071E3]' : 'bg-[#F5F5F7] text-[#6E6E73] border-black/10 hover:border-[#0071E3]'}" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="pt-3 border-t border-black/5 flex items-center justify-between">
            <span class="text-xs text-[#6E6E73]">包含 <b class="text-[#0071E3]">${curIds.length}</b> 道题目</span>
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

    modal.querySelector('#mpInlineNewFolderBtn')?.addEventListener('click', () => {
      openFolderModal({
        mode: 'create',
        onCreated: (created) => {
          const sel = modal.querySelector('#mpInputFolder');
          if (sel) sel.innerHTML = renderFolderSelectOptions(created.id);
        }
      });
    });

    const selectedTags = new Set(initialTags);
    modal.querySelectorAll('.mp-tag-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const tag = btn.getAttribute('data-tag');
        if (selectedTags.has(tag)) {
          selectedTags.delete(tag);
          btn.className = 'mp-tag-chip px-2.5 py-1 rounded-full text-xs border transition bg-[#F5F5F7] text-[#6E6E73] border-black/10 hover:border-[#0071E3]';
        } else {
          selectedTags.add(tag);
          btn.className = 'mp-tag-chip px-2.5 py-1 rounded-full text-xs border transition bg-[#0071E3] text-white border-[#0071E3]';
        }
      });
    });

    const titleInput = modal.querySelector('#mpInputTitle');
    setTimeout(() => { titleInput?.focus(); titleInput?.select(); }, 30);

    modal.querySelector('#mpBtnAutoNameByKp')?.addEventListener('click', () => {
      if (!titleInput || typeof window.generatePaperTitleFromKps !== 'function') return;
      const generated = window.generatePaperTitleFromKps(curIds, targetSubject);
      titleInput.value = generated;
      titleInput.focus();
      titleInput.select();
    });

    modal.querySelector('#mpSavePaperForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const title = (modal.querySelector('#mpInputTitle')?.value || '').trim();
      if (!title) {
        if (typeof showToast === 'function') showToast('请输入试卷主标题', 'warn');
        return;
      }
      const subtitle = (modal.querySelector('#mpInputSubtitle')?.value || '').trim();
      const grade = modal.querySelector('#mpInputGrade')?.value || '综合';
      const folderId = modal.querySelector('#mpInputFolder')?.value || null;
      const customRaw = (modal.querySelector('#mpInputCustomTags')?.value || '').trim();
      const customList = customRaw ? customRaw.split(/[\s,，、;；]+/).map(s => s.trim()).filter(Boolean) : [];
      const finalTags = [...new Set([...[...selectedTags].filter(t => PRESET_TAGS.includes(t)), ...customList])].slice(0, 8);
      const now = Date.now();

      if (mode === 'edit' && editingPaper) {
        editingPaper.title = title;
        editingPaper.subtitle = subtitle;
        editingPaper.grade = grade;
        editingPaper.folderId = folderId;
        editingPaper.tags = finalTags;
        editingPaper.updatedAt = now;
        if (isEn && state.englishActivePaperId === editingPaper.id) {
          state.englishPaperTitle = title;
          state.englishPaperSubtitle = subtitle;
        } else if (!isEn && state.activePaperId === editingPaper.id) {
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

      if (mode === 'importShared' && sharedPaper) {
        const isSharedAb = sharedPaper.paperType === 'ab_spaced' && Boolean(sharedPaper.abConfig);
        const newPaper = {
          id: generatePaperId(),
          subject: targetSubject,
          ...(isSharedAb ? {
            paperType: 'ab_spaced',
            sectionId: sharedPaper.sectionId || sharedPaper.abConfig?.sectionId || '',
            sectionCode: sharedPaper.sectionCode || sharedPaper.abConfig?.sectionCode || '',
            abConfig: JSON.parse(JSON.stringify(sharedPaper.abConfig))
          } : {}),
          title,
          subtitle,
          grade,
          folderId,
          tags: finalTags,
          pinned: false,
          questionIds: (sharedPaper.questionIds || []).slice(),
          paperOrderMode: sharedPaper.paperOrderMode || 'added',
          paperViewMode: sharedPaper.paperViewMode || 'student',
          isDoubleColumn: Boolean(sharedPaper.isDoubleColumn),
          answerSpaceHeights: { ...(sharedPaper.answerSpaceHeights || {}) },
          createdAt: now,
          updatedAt: now
        };
        state.myPapers = [newPaper, ...(state.myPapers || [])];
        saveMyPapersToStorage();
        close();
        if (typeof showToast === 'function') showToast(`已将分享试卷「${title}」保存到我的组卷！`, 'success');
        if (typeof options.onSaved === 'function') options.onSaved(newPaper);
        return;
      }

      const saveAction = canOverwrite
        ? (modal.querySelector('input[name="mpSaveAction"]:checked')?.value || 'new')
        : 'new';

      const questionIds = [...activeBasketSet];
      const answerSpaceHeights = isEn ? {} : extractAnswerHeightsForIds(questionIds);
      const curOrder = isEn ? (state.englishPaperOrderMode || 'type') : (state.paperOrderMode || 'added');
      const curView = isEn ? (state.englishPaperViewMode || 'student') : (state.paperViewMode || 'student');
      const curDouble = isEn ? Boolean(state.englishIsDoubleColumn) : Boolean(state.isDoubleColumn);
      const curShowKp = typeof window.isPaperKpVisible === 'function'
        ? window.isPaperKpVisible(curOrder, targetSubject)
        : (curOrder === 'kp');

      const isSavingAb = !isEn && targetSubject === 'math' && Boolean(state.activeAbConfig && state.activeAbConfig.sheets);
      const finalTagsWithAb = isSavingAb && !finalTags.includes('A/B 间隔双卷')
        ? ['A/B 间隔双卷', ...finalTags].slice(0, 8)
        : finalTags;

      if (saveAction === 'overwrite' && editingPaper) {
        editingPaper.subject = targetSubject;
        editingPaper.title = title;
        editingPaper.subtitle = subtitle;
        editingPaper.grade = grade;
        editingPaper.folderId = folderId;
        editingPaper.tags = finalTagsWithAb;
        editingPaper.questionIds = questionIds;
        editingPaper.paperOrderMode = curOrder;
        editingPaper.paperViewMode = curView;
        editingPaper.isDoubleColumn = curDouble;
        editingPaper.showPaperKp = curShowKp;
        editingPaper.answerSpaceHeights = answerSpaceHeights;
        if (isSavingAb) {
          editingPaper.paperType = 'ab_spaced';
          editingPaper.sectionId = state.activeAbConfig.sectionId || '';
          editingPaper.sectionCode = state.activeAbConfig.sectionCode || '';
          editingPaper.abConfig = JSON.parse(JSON.stringify(state.activeAbConfig));
        } else {
          delete editingPaper.paperType;
          delete editingPaper.abConfig;
        }
        editingPaper.updatedAt = now;
        if (isEn) state.englishActivePaperId = editingPaper.id;
        else state.activePaperId = editingPaper.id;
      } else {
        const newPaper = {
          id: generatePaperId(),
          subject: targetSubject,
          ...(isSavingAb ? {
            paperType: 'ab_spaced',
            sectionId: state.activeAbConfig.sectionId || '',
            sectionCode: state.activeAbConfig.sectionCode || '',
            abConfig: JSON.parse(JSON.stringify(state.activeAbConfig))
          } : {}),
          title,
          subtitle,
          grade,
          folderId,
          tags: finalTagsWithAb,
          pinned: false,
          questionIds,
          paperOrderMode: curOrder,
          paperViewMode: curView,
          isDoubleColumn: curDouble,
          showPaperKp: curShowKp,
          answerSpaceHeights,
          createdAt: now,
          updatedAt: now
        };
        state.myPapers = [newPaper, ...(state.myPapers || [])];
        if (isEn) state.englishActivePaperId = newPaper.id;
        else state.activePaperId = newPaper.id;
      }

      if (isEn) {
        state.englishPaperTitle = title;
        state.englishPaperSubtitle = subtitle;
      } else {
        state.paperTitle = title;
        state.paperSubtitle = subtitle;
      }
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

  function openDeleteConfirmModal(papers) {
    const list = Array.isArray(papers) ? papers : [papers];
    if (list.length === 0) return;
    document.getElementById('deletePaperConfirmModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'deletePaperConfirmModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-sm w-full overflow-hidden">
        <div class="px-5 py-3.5 bg-[#F5F5F7] border-b border-black/10 flex items-center justify-between">
          <h3 class="text-sm font-bold text-[#1D1D1F]">${list.length > 1 ? `批量删除 ${list.length} 份组卷` : '删除组卷确认'}</h3>
          <button type="button" class="mp-modal-close text-[#6E6E73] hover:text-[#6E6E73] text-lg leading-none px-1">✕</button>
        </div>
        <div class="p-5 text-xs sm:text-sm text-[#6E6E73] space-y-2">
          <p>${list.length > 1
            ? `确定删除已选中的 <b class="text-red-600">${list.length}</b> 份组卷吗？`
            : `确定删除组卷「<b class="text-[#1D1D1F]">${escapeHtml(list[0].title)}</b>」吗？`
          }</p>
          <p class="text-xs text-[#6E6E73]">删除后无法撤销（不影响原题库题目）。</p>
        </div>
        <div class="px-5 py-3 bg-[#F5F5F7] border-t border-black/10 flex justify-end gap-2">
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
      const delIds = new Set(list.map(p => p.id));
      state.myPapers = (state.myPapers || []).filter(p => !delIds.has(p.id));
      if (state.activePaperId && delIds.has(state.activePaperId)) {
        state.activePaperId = null;
      }
      if (state.englishActivePaperId && delIds.has(state.englishActivePaperId)) {
        state.englishActivePaperId = null;
      }
      delIds.forEach(id => mpState.selectedPaperIds.delete(id));
      saveMyPapersToStorage();
      saveUiPreferences();
      close();
      syncSaveButtonState();
      render();
      if (typeof showToast === 'function') {
        showToast(list.length > 1 ? `已删除 ${list.length} 份组卷` : `已删除组卷「${list[0].title}」`, 'info');
      }
    });
  }

  async function clonePaperToMine(sourcePaper, isFromFeatured = false) {
    if (sourcePaper && sourcePaper.paperType === 'ab_spaced' && !sourcePaper.abConfig && typeof window.ensureAbSpacedDataLoaded === 'function') {
      await window.ensureAbSpacedDataLoaded();
      const hydrated = (window.AB_SPACED_CURATED_PAPERS || []).find(p => p.id === sourcePaper.id);
      if (hydrated && hydrated.abConfig) sourcePaper.abConfig = JSON.parse(JSON.stringify(hydrated.abConfig));
    }
    const now = Date.now();
    const copyTitle = isFromFeatured
      ? `${sourcePaper.title}（我的副本）`
      : `${sourcePaper.title}（副本）`;
    const copyTags = Array.isArray(sourcePaper.tags)
      ? sourcePaper.tags.filter(t => t !== '平台精选')
      : [];
    const isAb = sourcePaper && sourcePaper.paperType === 'ab_spaced' && Boolean(sourcePaper.abConfig);
    const newPaper = {
      id: generatePaperId(),
      subject: normSubject(sourcePaper.subject),
      ...(isAb ? {
        paperType: 'ab_spaced',
        sectionId: sourcePaper.sectionId || sourcePaper.abConfig?.sectionId || '',
        sectionCode: sourcePaper.sectionCode || sourcePaper.abConfig?.sectionCode || '',
        abConfig: JSON.parse(JSON.stringify(sourcePaper.abConfig))
      } : {}),
      title: copyTitle,
      subtitle: sourcePaper.subtitle || '',
      grade: sourcePaper.grade || '初一',
      folderId: isFromFeatured ? null : (sourcePaper.folderId || null),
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

  // =========================================================================
  // 卷面题目速览抽屉（免载入看题 + 单题挑入试题篮）
  // =========================================================================
  async function openQuickPeekDrawer(paper, isFeatured = false) {
    if (!paper) return;
    const pSub = normSubject(paper.subject);
    const isEn = pSub === 'english';
    if (isEn && typeof window.ensureEnglishBankLoaded === 'function') {
      await window.ensureEnglishBankLoaded();
    } else if (pSub === 'physics' && typeof window.ensurePhysicsDataLoaded === 'function') {
      await window.ensurePhysicsDataLoaded();
    } else if (pSub === 'math' && !window.__MATH_FULL_BANK_LOADED__ && typeof window.ensureFullMathBankLoaded === 'function') {
      await window.ensureFullMathBankLoaded();
    }
    document.getElementById('mpQuickPeekDrawerWrap')?.remove();

    const analysis = analyzePaperQuestions(paper.questionIds, pSub);
    let showAnswers = false;

    const wrap = document.createElement('div');
    wrap.id = 'mpQuickPeekDrawerWrap';
    wrap.className = 'fixed inset-0 z-[75] flex justify-end no-print';
    wrap.innerHTML = `
      <div id="mpQuickPeekOverlay" class="fixed inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      <div class="relative z-10 w-full max-w-xl bg-[#F5F5F7] h-full shadow-2xl border-l border-black/10 flex flex-col">
        <!-- Drawer Header -->
        <div class="px-5 py-4 bg-white border-b border-black/5 shrink-0 space-y-2">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <div class="flex items-center flex-wrap gap-1.5 mb-1">
                <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-[#F2F7FF] text-[#0071E3] border border-[#E8F2FF]">${analysis.validQuestions.length} 题速览</span>
                <span class="px-2 py-0.5 rounded text-xs font-semibold bg-[#F5F5F7] text-[#1D1D1F]">${escapeHtml(paper.grade || '综合')}</span>
                ${isFeatured ? '<span class="px-2 py-0.5 rounded text-xs bg-emerald-50 text-emerald-700 border border-emerald-200">平台精选</span>' : ''}
              </div>
              <h3 class="text-base font-bold text-[#1D1D1F] leading-snug break-words">${escapeHtml(paper.title)}</h3>
            </div>
            <button type="button" id="mpQuickPeekClose" class="text-[#6E6E73] hover:text-[#1D1D1F] p-1.5 rounded-lg hover:bg-[#F5F5F7] transition text-lg leading-none shrink-0" title="关闭 (Esc)">✕</button>
          </div>
          <div class="flex items-center justify-between gap-2 pt-1 text-xs">
            <span class="text-[#6E6E73]">速览不影响当前试题篮，可单题加入</span>
            <label class="inline-flex items-center gap-1.5 text-[#1D1D1F] font-medium cursor-pointer select-none shrink-0">
              <input type="checkbox" id="mpQuickPeekAnswerToggle" class="rounded border-black/15">
              <span>显示答案与解析</span>
            </label>
          </div>
        </div>

        <!-- Question List Body -->
        <div id="mpQuickPeekBody" class="flex-1 overflow-y-auto p-4 space-y-3"></div>

        <!-- Drawer Footer -->
        <div class="px-5 py-3 bg-white border-t border-black/5 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div class="flex items-center gap-1.5">
            <button type="button" id="mpQuickPeekShareBtn" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium transition">分享试卷</button>
            <button type="button" id="mpQuickPeekSpotlightBtn" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0071E3] transition">课堂投屏</button>
          </div>
          <button type="button" id="mpQuickPeekPreviewBtn" class="btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold transition">排版预览 &rarr;</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const bodyEl = wrap.querySelector('#mpQuickPeekBody');
    const close = () => {
      document.removeEventListener('keydown', onKeyDown);
      wrap.remove();
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown);

    const renderQuestions = () => {
      if (!bodyEl) return;
      if (analysis.validQuestions.length === 0) {
        bodyEl.innerHTML = '<div class="py-12 text-center text-xs text-[#6E6E73]">该组卷暂无有效题目</div>';
        return;
      }
      if (isEn && window.EnglishBank) {
        let subRun = 1;
        bodyEl.innerHTML = analysis.validQuestions.map((it, idx) => {
          const startNo = subRun;
          subRun += window.EnglishBank.getSubCount(it);
          const inBasket = state.englishSelectedIds.has(it.id);
          const bodyHtml = window.EnglishBank.renderPassageHtml(it, startNo) + window.EnglishBank.renderSubQuestionsHtml(it, startNo);
          const ansHtml = showAnswers ? `<div class="mt-2.5 p-2.5 rounded-lg bg-[#F5F5F7] border border-black/5">${window.EnglishBank.renderAnalysisHtml(it, startNo)}</div>` : '';
          return `
            <div class="bg-white rounded-xl border border-black/[0.06] p-3.5 shadow-sm space-y-2">
              <div class="flex items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold">题组 ${idx + 1}</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#F5F5F7] text-[#1D1D1F] font-medium">${escapeHtml(it.sectionTitle || it.type || '')}</span>
                  <span class="text-[#6E6E73]">${window.EnglishBank.getSubCount(it)} 小题</span>
                </div>
                <button type="button" class="mp-peek-toggle-basket px-2.5 py-1 rounded-full text-xs font-semibold transition ${inBasket ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-[#F5F5F7] hover:bg-emerald-600 hover:text-white text-[#1D1D1F]'}" data-qid="${escapeHtml(it.id)}">
                  ${inBasket ? '✓ 已在英语篮' : '+ 挑入英语篮'}
                </button>
              </div>
              <div class="en-passage-wrap text-xs sm:text-[13px] text-[#1D1D1F] leading-relaxed">${bodyHtml}</div>
              ${ansHtml}
            </div>
          `;
        }).join('');
      } else {
        bodyEl.innerHTML = analysis.validQuestions.map((q, idx) => {
          const inBasket = state.selectedIds.has(q.id);
          const qType = typeof normalizeQuestionType === 'function' ? normalizeQuestionType(q) : (q.type || 'calc');
          const stemHtml = typeof formatMathHtml === 'function' ? formatMathHtml(q.stem) : escapeHtml(q.stem);
          const optsHtml = (qType === 'choice' && Array.isArray(q.options) && q.options.length > 0)
            ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2 text-xs text-[#1D1D1F]">${q.options.map(o => `<div>${typeof formatMathHtml === 'function' ? formatMathHtml(o) : escapeHtml(o)}</div>`).join('')}</div>`
            : '';
          const imgHtml = q.image ? `<div class="mt-2"><img src="${escapeHtml(q.image)}" class="max-h-28 max-w-[200px] object-contain rounded border border-black/5"></div>` : '';
          const ansHtml = showAnswers ? `
            <div class="mt-2.5 p-2.5 rounded-lg bg-[#F5F5F7] border border-black/5 text-xs text-[#1D1D1F] space-y-1">
              ${q.answer ? `<div><b>【答案】</b><span class="text-[#0071E3] font-semibold">${typeof formatMathHtml === 'function' ? formatMathHtml(q.answer) : escapeHtml(q.answer)}</span></div>` : ''}
              ${q.analysis || q.explanation ? `<div class="leading-relaxed text-[#6E6E73]"><b>【解析】</b>${typeof formatMathHtml === 'function' ? formatMathHtml(q.analysis || q.explanation) : escapeHtml(q.analysis || q.explanation)}</div>` : ''}
            </div>
          ` : '';

          return `
            <div class="bg-white rounded-xl border border-black/[0.06] p-3.5 shadow-sm space-y-2">
              <div class="flex items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="px-1.5 py-0.5 rounded bg-[#F2F7FF] text-[#0071E3] font-bold">#${idx + 1}</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#F5F5F7] text-[#1D1D1F] font-medium">${escapeHtml(q.typeName || '')}</span>
                  <span class="text-[#6E6E73]">${escapeHtml(q.difficulty || '')}</span>
                </div>
                <button type="button" class="mp-peek-toggle-basket px-2.5 py-1 rounded-full text-xs font-semibold transition ${inBasket ? 'bg-[#E8F2FF] text-[#0071E3] border border-[#C7E0FF]' : 'bg-[#F5F5F7] hover:bg-[#0071E3] hover:text-white text-[#1D1D1F]'}" data-qid="${escapeHtml(q.id)}">
                  ${inBasket ? '✓ 已在试题篮' : '+ 挑入试题篮'}
                </button>
              </div>
              <div class="text-xs sm:text-[13px] text-[#1D1D1F] leading-relaxed">${stemHtml}${imgHtml}${optsHtml}</div>
              ${ansHtml}
            </div>
          `;
        }).join('');
      }

      bodyEl.querySelectorAll('.mp-peek-toggle-basket').forEach(btn => {
        btn.addEventListener('click', async () => {
          const qid = btn.getAttribute('data-qid');
          if (!qid) return;
          const targetSub = pSub;
          if (state.currentSubject !== targetSub && typeof window.switchSubject === 'function') {
            await window.switchSubject(targetSub, { skipViewRefresh: true, silent: true });
          }
          if (typeof toggleCartItem === 'function') {
            toggleCartItem(qid);
          }
          const activeSet = isEn ? state.englishSelectedIds : state.selectedIds;
          const nowIn = activeSet.has(qid);
          if (isEn) {
            btn.className = `mp-peek-toggle-basket px-2.5 py-1 rounded-full text-xs font-semibold transition ${nowIn ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-[#F5F5F7] hover:bg-emerald-600 hover:text-white text-[#1D1D1F]'}`;
            btn.textContent = nowIn ? '✓ 已在英语篮' : '+ 挑入英语篮';
          } else {
            btn.className = `mp-peek-toggle-basket px-2.5 py-1 rounded-full text-xs font-semibold transition ${nowIn ? 'bg-[#E8F2FF] text-[#0071E3] border border-[#C7E0FF]' : 'bg-[#F5F5F7] hover:bg-[#0071E3] hover:text-white text-[#1D1D1F]'}`;
            btn.textContent = nowIn ? '✓ 已在试题篮' : '+ 挑入试题篮';
          }
        });
      });

      if (!isEn && typeof renderMath === 'function') renderMath();
    };

    renderQuestions();

    wrap.querySelector('#mpQuickPeekOverlay')?.addEventListener('click', close);
    wrap.querySelector('#mpQuickPeekClose')?.addEventListener('click', close);
    wrap.querySelector('#mpQuickPeekAnswerToggle')?.addEventListener('change', async e => {
      showAnswers = Boolean(e.target.checked);
      if (showAnswers && pSub === 'math' && !window.__MATH_EXPLANATIONS_LOADED__ && typeof window.ensureMathExplanationsLoaded === 'function') {
        try { await window.ensureMathExplanationsLoaded(); } catch (_) {}
      }
      renderQuestions();
    });
    wrap.querySelector('#mpQuickPeekShareBtn')?.addEventListener('click', () => {
      if (window.PaperShareModule) window.PaperShareModule.openShareModal(paper, isFeatured);
    });
    wrap.querySelector('#mpQuickPeekSpotlightBtn')?.addEventListener('click', () => {
      const validIds = analysis.validQuestions.map(q => q.id);
      if (!validIds.length) return;
      close();
      if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
        const scopeKey = isFeatured ? `featured:${paper.id}` : `paper:${paper.id}`;
        window.ClassroomSpotlight.open(validIds[0], validIds, { scopeKey, subject: pSub });
      }
    });
    wrap.querySelector('#mpQuickPeekPreviewBtn')?.addEventListener('click', () => {
      close();
      loadPaperWithConflictCheck(paper, 'paper');
    });
  }

  // =========================================================================
  // 备份导出与导入（v2 含文件夹，向下兼容 v1）
  // =========================================================================
  function exportPapersJson(papers, filename, includeFolders = true) {
    if (!papers || papers.length === 0) {
      if (typeof showToast === 'function') showToast('暂无可导出的组卷', 'warn');
      return;
    }
    const usedFolderIds = new Set(papers.map(p => p.folderId).filter(Boolean));
    const exportFolders = includeFolders
      ? getFolders().filter(f => usedFolderIds.size === 0 || usedFolderIds.has(f.id) || papers.length === (state.myPapers || []).length)
      : [];
    const payload = {
      app: 'math-exam-platform',
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      folders: exportFolders,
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
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const list = Array.isArray(parsed)
          ? parsed
          : (Array.isArray(parsed?.papers) ? parsed.papers : (parsed?.id && Array.isArray(parsed?.questionIds) ? [parsed] : []));
        if (!list.length) {
          if (typeof showToast === 'function') showToast('未在 JSON 文件中识别到有效组卷数据', 'warn');
          return;
        }

        // Restore folders if present in v2 backup
        const folderIdMap = new Map();
        if (Array.isArray(parsed?.folders)) {
          parsed.folders.forEach(rawF => {
            if (!rawF || !rawF.name) return;
            const existing = getFolders().find(f => f.id === rawF.id || f.name === rawF.name);
            if (existing) {
              folderIdMap.set(rawF.id, existing.id);
            } else {
              const created = createFolder(rawF.name, rawF.color);
              if (created) folderIdMap.set(rawF.id, created.id);
            }
          });
        }

        const hasEnglishPaper = list.some(raw => raw && raw.subject === 'english');
        const hasPhysicsPaper = list.some(raw => raw && raw.subject === 'physics');
        const hasMathPaper = list.some(raw => !raw || (raw.subject !== 'english' && raw.subject !== 'physics'));
        if (hasMathPaper && !window.__MATH_FULL_BANK_LOADED__ && typeof window.ensureFullMathBankLoaded === 'function') {
          await window.ensureFullMathBankLoaded();
        }
        if (hasEnglishPaper && typeof window.ensureEnglishBankLoaded === 'function') {
          await window.ensureEnglishBankLoaded();
        }
        if (hasPhysicsPaper && typeof window.ensurePhysicsDataLoaded === 'function') {
          await window.ensurePhysicsDataLoaded();
        }
        const byId = getQuestionByIdMap();
        const phyById = getPhysicsByIdMap();
        const enById = new Map((window.ENGLISH_QUESTION_BANK || []).map(it => [it.id, it]));
        const existingIds = new Set((state.myPapers || []).map(p => p.id));
        const imported = [];
        const now = Date.now();
        list.forEach((raw, idx) => {
          if (!raw || !Array.isArray(raw.questionIds)) return;
          const pSub = normSubject(raw.subject);
          const lookupMap = pSub === 'english' ? enById : (pSub === 'physics' ? phyById : byId);
          const validIds = raw.questionIds.filter(id => typeof id === 'string' && lookupMap.has(id));
          if (!validIds.length) return;
          const newId = (!raw.id || existingIds.has(raw.id)) ? `${generatePaperId()}_${idx}` : String(raw.id);
          existingIds.add(newId);
          const mappedFolderId = raw.folderId ? (folderIdMap.get(raw.folderId) || (getFolderById(raw.folderId) ? raw.folderId : null)) : null;
          const isAbImport = pSub === 'math' && raw.paperType === 'ab_spaced' && raw.abConfig && raw.abConfig.sheets;
          imported.push({
            id: newId,
            subject: pSub,
            ...(isAbImport ? {
              paperType: 'ab_spaced',
              sectionId: String(raw.sectionId || raw.abConfig.sectionId || ''),
              sectionCode: String(raw.sectionCode || raw.abConfig.sectionCode || ''),
              abConfig: raw.abConfig
            } : {}),
            title: String(raw.title || '导入组卷').trim().slice(0, 80),
            subtitle: String(raw.subtitle || '').trim().slice(0, 100),
            grade: String(raw.grade || '综合'),
            folderId: mappedFolderId,
            tags: Array.isArray(raw.tags) ? raw.tags.map(t => String(t).trim()).filter(Boolean).slice(0, 8) : [],
            pinned: Boolean(raw.pinned),
            questionIds: validIds,
            paperOrderMode: (raw.paperOrderMode === 'type' || raw.paperOrderMode === 'kp') ? raw.paperOrderMode : 'added',
            paperViewMode: raw.paperViewMode === 'teacher' ? 'teacher' : 'student',
            isDoubleColumn: Boolean(raw.isDoubleColumn),
            showPaperKp: typeof raw.showPaperKp === 'boolean' ? raw.showPaperKp : (raw.paperOrderMode === 'kp'),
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

  // =========================================================================
  // 卡片渲染（精简底部 4 按钮 + 右上角 ⋯ 更多菜单 + 可拖拽归档 + 速览徽章）
  // =========================================================================
  function renderPaperCardHtml(paper, isFeatured) {
    const pSub = normSubject(paper && paper.subject);
    const isEn = pSub === 'english';
    const isPhy = pSub === 'physics';
    const analysis = analyzePaperQuestions(paper.questionIds, pSub);
    const isActive = !isFeatured && (pSub === state.currentSubject) && ((isEn ? state.englishActivePaperId : state.activePaperId) === paper.id);
    const isSelected = !isFeatured && mpState.batchMode && mpState.selectedPaperIds.has(paper.id);
    const folder = !isFeatured && paper.folderId ? getFolderById(paper.folderId) : null;
    const isMenuOpen = !isFeatured && mpState.openMenuPaperId === paper.id;

    const typeParts = isEn
      ? (analysis.enTypeParts && analysis.enTypeParts.length ? analysis.enTypeParts : [`${(paper.questionIds || []).length} 个大题组`])
      : (!analysis.bankLoaded
          ? [`共 ${(paper.questionIds || []).length} 题（加载详情中...）`]
          : (() => {
              const p = [];
              if (analysis.typeCounts.choice) p.push(`单选 ${analysis.typeCounts.choice}`);
              if (analysis.typeCounts.blank) p.push(`填空 ${analysis.typeCounts.blank}`);
              if (analysis.typeCounts.judge) p.push(`判断 ${analysis.typeCounts.judge}`);
              if (analysis.typeCounts.draw) p.push(`作图 ${analysis.typeCounts.draw}`);
              if (analysis.typeCounts.experiment) p.push(`实验探究 ${analysis.typeCounts.experiment}`);
              if (analysis.typeCounts.calc) p.push(`${isPhy ? '计算' : '解答'} ${analysis.typeCounts.calc}`);
              if (analysis.typeCounts.comprehensive) p.push(`综合能力 ${analysis.typeCounts.comprehensive}`);
              return p;
            })());
    const subjectBadgeHtml = isEn
      ? '<span class="mp-subject-meta"><i class="is-english"></i>英语</span>'
      : (paper && paper.subject === 'physics'
          ? '<span class="mp-subject-meta"><i class="is-physics"></i>物理</span>'
          : '<span class="mp-subject-meta"><i></i>数学</span>');

    const tags = Array.isArray(paper.tags) ? paper.tags : [];
    const canDrag = !isFeatured && !mpState.batchMode;
    const isAbCard = paper && paper.paperType === 'ab_spaced';
    const abCounts = isAbCard
      ? (paper.abConfig && typeof window.countAbConfigSlots === 'function'
          ? window.countAbConfigSlots(paper.abConfig)
          : { countA: paper.sheetACount || 0, countB: paper.sheetBCount || 0 })
      : null;

    return `
      <div class="mp-paper-card ui-card relative p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-all hover:border-[#C7E0FF] ${isSelected ? 'ring-2 ring-[#0071E3] border-[#0071E3] bg-[#F8FBFF]' : (isActive ? 'ring-2 ring-[#0071E3]/25 border-[#0071E3]' : '')} ${mpState.batchMode && !isFeatured ? 'cursor-pointer select-none' : ''}"
           data-paper-card-id="${escapeHtml(paper.id)}"
           ${canDrag ? 'draggable="true"' : ''}>
        <div class="space-y-2.5">
          <!-- Card Header -->
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex items-center flex-wrap gap-1.5">
                ${mpState.batchMode && !isFeatured ? `
                  <input type="checkbox" class="mp-batch-checkbox w-4 h-4 rounded border-black/15 text-[#0071E3] cursor-pointer mr-0.5" data-id="${escapeHtml(paper.id)}" ${isSelected ? 'checked' : ''}>
                ` : ''}
                ${subjectBadgeHtml}
                ${isAbCard ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/10 text-indigo-600 border border-indigo-400/30">A/B 间隔双卷</span>' : ''}
                ${!isFeatured && paper.pinned ? '<span class="px-1.5 py-0.5 rounded text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">置顶</span>' : ''}
                ${isActive ? '<span class="px-1.5 py-0.5 rounded text-xs font-bold bg-[#0071E3] text-white">当前编辑中</span>' : ''}
                ${folder && mpState.activeFolderId === 'all' ? `
                  <button type="button" class="mp-card-folder-pill inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-[#F5F5F7] hover:bg-black/[0.06] text-[#1D1D1F] transition" data-folder-id="${escapeHtml(folder.id)}" title="点击筛选此文件夹">
                    <span class="w-1.5 h-1.5 rounded-full" style="background-color:${escapeHtml(folder.color || '#0071E3')}"></span>
                    <span class="truncate max-w-[90px]">${escapeHtml(folder.name)}</span>
                  </button>
                ` : ''}
                <span class="mp-paper-type-meta">${escapeHtml(tags.find(t => t !== '平台精选') || paper.grade || '综合')}</span>
              </div>
              <h3 class="text-sm sm:text-base font-bold text-[#1D1D1F] leading-snug break-words">${escapeHtml(paper.title)}</h3>
              ${paper.subtitle ? `<p class="text-xs text-[#6E6E73] line-clamp-1">${escapeHtml(paper.subtitle)}</p>` : ''}
            </div>

            <div class="shrink-0 flex items-center gap-1">
              <button type="button" class="mp-btn-quick-peek mp-paper-count-meta" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}" title="速览本卷题目">
                ${isAbCard && abCounts && (abCounts.countA || abCounts.countB)
                  ? `A卷 ${abCounts.countA} · B卷 ${abCounts.countB}`
                  : (isEn ? `${analysis.validQuestions.length} 题组${analysis.totalSubs ? ` · ${analysis.totalSubs}题` : ''}` : `${analysis.validQuestions.length} 题`)}
              </button>
              ${!isFeatured && !mpState.batchMode ? `
                <button type="button" class="mp-btn-pin p-1.5 rounded-lg border border-transparent hover:border-black/10 hover:bg-[#F5F5F7] transition ${paper.pinned ? 'text-amber-500' : 'text-[#6E6E73] hover:text-amber-500'}" data-id="${escapeHtml(paper.id)}" title="${paper.pinned ? '取消置顶' : '置顶组卷'}">
                  <svg class="w-4 h-4" fill="${paper.pinned ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
                </button>
                <div class="relative">
                  <button type="button" class="mp-btn-more-menu p-1.5 rounded-lg border border-transparent hover:border-black/10 hover:bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] transition ${isMenuOpen ? 'bg-[#F5F5F7] text-[#1D1D1F]' : ''}" data-id="${escapeHtml(paper.id)}" title="更多操作">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
                  </button>
                  <div class="mp-card-more-popover ${isMenuOpen ? '' : 'hidden'} absolute right-0 top-full mt-1 w-52 rounded-xl bg-white border border-black/10 shadow-xl py-1.5 z-30 text-xs">
                    <button type="button" class="mp-btn-spotlight w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F]" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}">课堂投屏</button>
                    <button type="button" class="mp-btn-export-pdf w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F]" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}">导出 PDF / 打印</button>
                    ${isFeatured ? `<button type="button" class="mp-btn-clone-featured w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F]" data-id="${escapeHtml(paper.id)}">复制为我的组卷</button>` : `<button type="button" class="mp-btn-continue-bank w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F]" data-id="${escapeHtml(paper.id)}">继续选题</button>`}
                    <button type="button" class="mp-btn-share w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F]" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}">分享</button>
                    <div class="my-1 border-t border-black/5"></div>
                    <button type="button" class="mp-menu-peek w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F] flex items-center gap-2" data-id="${escapeHtml(paper.id)}">速览题目</button>
                    <button type="button" class="mp-menu-edit w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F] flex items-center gap-2" data-id="${escapeHtml(paper.id)}">修改标题与标签</button>
                    <button type="button" class="mp-menu-move-folder w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F] flex items-center gap-2" data-id="${escapeHtml(paper.id)}">移入文件夹...</button>
                    <button type="button" class="mp-menu-duplicate w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F] flex items-center gap-2" data-id="${escapeHtml(paper.id)}">复制副本</button>
                    <button type="button" class="mp-menu-export-json w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F] flex items-center gap-2" data-id="${escapeHtml(paper.id)}">导出单卷备份</button>
                    <div class="my-1 border-t border-black/5"></div>
                    <button type="button" class="mp-menu-delete w-full text-left px-3.5 py-2 hover:bg-red-50 text-red-600 font-medium flex items-center gap-2" data-id="${escapeHtml(paper.id)}">删除组卷</button>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>

          <!-- Stats & Knowledge Points -->
          <div class="p-2.5 rounded-lg bg-[#F5F5F7] border border-black/5 space-y-1.5 text-xs text-[#6E6E73]">
            <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span><b>题型：</b>${typeParts.length ? typeParts.join(' · ') : '暂无有效题'}</span>
              <span class="text-[#6E6E73]">基础 ${analysis.diffCounts.easy} / 中等 ${analysis.diffCounts.medium} / 较难 ${analysis.diffCounts.hard}</span>
            </div>
            ${analysis.topKps.length ? `
              <div class="truncate text-[#6E6E73]" title="${escapeHtml(analysis.topKps.join('、'))}">
                <b class="text-[#6E6E73]">核心考点：</b>${escapeHtml(analysis.topKps.join('、'))}
              </div>
            ` : ''}
            ${analysis.missingCount > 0 ? `
              <div class="text-amber-600 font-medium">含 ${analysis.missingCount} 道已下架旧题，载入时自动跳过</div>
            ` : ''}
          </div>
        </div>

        <!-- Card Footer (精简为 4 个高频核心操作) -->
        <div class="pt-2.5 border-t border-black/5 flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs text-[#6E6E73]">
            ${isFeatured ? '' : `更新于 ${formatDateTime(paper.updatedAt)}`}
          </div>
          ${!mpState.batchMode ? `
            <div class="flex flex-wrap items-center gap-1.5">
              ${isAbCard ? `
                <button type="button" class="mp-btn-export-ab-html btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#0071E3] transition" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}" title="导出零依赖单文件交互式 HTML">
                  导出 HTML
                </button>
              ` : `
                <button type="button" class="mp-btn-export-pdf btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-medium transition" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}" title="导出本卷 PDF">
                  导出 PDF
                </button>
              `}
              <button type="button" class="mp-btn-preview btn-primary px-3 py-1.5 rounded-lg text-xs font-semibold transition" data-id="${escapeHtml(paper.id)}" data-featured="${isFeatured ? '1' : '0'}">
                ${isAbCard ? '打开双卷' : '预览排版'}
              </button>
            </div>
          ` : `
            <span class="text-xs font-medium ${isSelected ? 'text-[#0071E3]' : 'text-[#6E6E73]'}">${isSelected ? '已选中' : '点击卡片勾选'}</span>
          `}
        </div>
      </div>
    `;
  }

  function filterAndSortPapers(list, isFeatured) {
    const kw = (mpState.searchKeyword || '').trim().toLowerCase();
    const kwTokens = kw ? kw.split(/\s+/).filter(Boolean) : [];
    const filtered = (list || []).filter(p => {
      const pSub = isEnPaperObj(p) ? 'english' : (p && p.subject === 'physics' ? 'physics' : 'math');
      if (mpState.subjectFilter !== 'all' && pSub !== mpState.subjectFilter) return false;
      if (!isFeatured) {
        if (mpState.activeFolderId === 'unfiled' && p.folderId && getFolderById(p.folderId)) return false;
        if (mpState.activeFolderId !== 'all' && mpState.activeFolderId !== 'unfiled' && p.folderId !== mpState.activeFolderId) return false;
      }
      if (mpState.gradeFilter !== 'all' && p.grade !== mpState.gradeFilter) return false;
      if (mpState.tagFilter !== 'all' && !(Array.isArray(p.tags) && p.tags.includes(mpState.tagFilter))) return false;
      if (kwTokens.length) {
        const metaHay = [p.title, p.subtitle, p.grade, ...(p.tags || [])].join(' ').toLowerCase();
        const missing = kwTokens.filter(tok => !metaHay.includes(tok));
        if (missing.length === 0) return true;
        const kpsHay = analyzePaperQuestions(p.questionIds, pSub).topKps.join(' ').toLowerCase();
        return missing.every(tok => kpsHay.includes(tok));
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

  function renderFolderBarHtml(myPapers) {
    const folders = getFolders();
    const validFolderIds = new Set(folders.map(f => f.id));
    const unfiledCount = myPapers.filter(p => !p.folderId || !validFolderIds.has(p.folderId)).length;
    const activeCustomFolder = (mpState.activeFolderId !== 'all' && mpState.activeFolderId !== 'unfiled')
      ? getFolderById(mpState.activeFolderId)
      : null;

    return `
      <div class="pt-2.5 border-t border-black/5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap items-center gap-1.5 min-w-0">
          <button type="button" class="mp-folder-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition border ${mpState.activeFolderId === 'all' ? 'bg-[#0071E3] text-white border-[#0071E3] shadow-sm' : 'bg-[#F5F5F7] hover:bg-[#F5F5F7] text-[#1D1D1F] border-black/10'}" data-folder-id="all">
            <span>全部试卷</span>
            <span class="opacity-75 text-xs">${myPapers.length}</span>
          </button>

          <button type="button" class="mp-folder-tab mp-folder-dropzone inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition border ${mpState.activeFolderId === 'unfiled' ? 'bg-[#0071E3] text-white border-[#0071E3] shadow-sm' : 'bg-[#F5F5F7] hover:bg-[#F5F5F7] text-[#1D1D1F] border-black/10'}" data-folder-id="unfiled" title="可拖拽试卷卡片至此移出文件夹">
            <span>未归档</span>
            <span class="opacity-75 text-xs">${unfiledCount}</span>
          </button>

          ${folders.map(f => {
            const cnt = myPapers.filter(p => p.folderId === f.id).length;
            const active = mpState.activeFolderId === f.id;
            return `
              <button type="button" class="mp-folder-tab mp-folder-dropzone inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition border ${active ? 'bg-[#0071E3] text-white border-[#0071E3] shadow-sm' : 'bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] border-black/10'}" data-folder-id="${escapeHtml(f.id)}" title="点击筛选，或将试卷卡片拖拽至此归档">
                <span class="w-2 h-2 rounded-full shrink-0" style="background-color:${active ? '#FFFFFF' : escapeHtml(f.color || '#0071E3')}"></span>
                <span class="max-w-[140px] truncate">${escapeHtml(f.name)}</span>
                <span class="opacity-75 text-xs">${cnt}</span>
              </button>
            `;
          }).join('')}

          <button type="button" id="mpBtnNewFolder" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-semibold text-[#0071E3] bg-[#F2F7FF] hover:bg-[#E1EFFF] border border-dashed border-[#A8D1FF] transition">
            <span>+ 新建文件夹</span>
          </button>
        </div>

        ${activeCustomFolder ? `
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="mpBtnEditActiveFolder" class="px-2.5 py-1 rounded-lg text-xs font-medium text-[#6E6E73] hover:text-[#0071E3] hover:bg-[#F5F5F7] transition">重命名 / 换色</button>
            <button type="button" id="mpBtnDeleteActiveFolder" class="px-2.5 py-1 rounded-lg text-xs font-medium text-[#6E6E73] hover:text-red-600 hover:bg-red-50 transition">删除文件夹</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function render() {
    const root = document.getElementById('myPapersWorkspace');
    if (!root) return;

    const myPapers = state.myPapers || [];
    const featuredPapers = typeof window.getAllFeaturedPapers === 'function' ? window.getAllFeaturedPapers() : [];
    const isFeaturedTab = mpState.activeTab === 'featured';
    if (isFeaturedTab && mpState.batchMode) {
      mpState.batchMode = false;
      mpState.selectedPaperIds.clear();
    }
    if (mpState.activeFolderId !== 'all' && mpState.activeFolderId !== 'unfiled' && !getFolderById(mpState.activeFolderId)) {
      mpState.activeFolderId = 'all';
    }

    const sourceList = isFeaturedTab ? featuredPapers : myPapers;
    const displayed = filterAndSortPapers(sourceList, isFeaturedTab);

    if (displayed.some(p => p && p.subject === 'physics') && !window._physicsDataLoaded && typeof window.ensurePhysicsDataLoaded === 'function') {
      window.ensurePhysicsDataLoaded().then(() => {
        if (state.currentView === 'myPapers') render();
      }).catch(() => {});
    }

    const allGrades = [...new Set(sourceList.map(p => p.grade).filter(Boolean))];
    const allTags = [...new Set(sourceList.flatMap(p => (p.tags || []).filter(t => t !== '平台精选')))];
    const selectedCount = mpState.selectedPaperIds.size;

    root.innerHTML = `
      <!-- 页头：标题与主操作 -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-[22px] sm:text-[26px] font-semibold tracking-tight text-[#1D1D1F] leading-tight">我的组卷</h2>
          <p class="text-xs text-[#6E6E73] mt-0.5">个人组卷归档与平台精选套卷</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" id="mpBtnNewAbPaper" class="btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-[13px] font-semibold text-[#0071E3]">
            <span>✨ A/B 间隔组卷</span>
          </button>
          <button type="button" onclick="document.getElementById('navBankBtn')?.click()" class="btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-[13px] font-semibold">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
            <span>去题库选题</span>
          </button>
        </div>
      </div>

      <!-- 主分类切换 + 文件夹导航 + 分享/批量/备份工具栏 -->
      <div class="ui-card p-4 sm:p-5 space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <div class="inline-flex apple-seg-track text-xs">
              <button type="button" id="mpTabMine" class="seg-btn px-3.5 py-1.5 rounded-[8px] font-semibold transition ${!isFeaturedTab ? 'is-active' : ''}">
                我的组卷 (${myPapers.length})
              </button>
              <button type="button" id="mpTabFeatured" class="seg-btn px-3.5 py-1.5 rounded-[8px] font-semibold transition ${isFeaturedTab ? 'is-active' : ''}">
                平台精选 (${featuredPapers.length})
              </button>
            </div>
            ${isFeaturedTab ? '<p class="w-full basis-full text-xs text-[#6E6E73]">精选卷只读，复制后可改题。</p>' : ''}
            <div class="inline-flex apple-seg-track text-xs" role="tablist" aria-label="按学科筛选组卷">
              <button type="button" class="mp-subject-filter-btn seg-btn px-2.5 py-1 rounded-[8px] font-medium transition ${mpState.subjectFilter === 'all' ? 'is-active' : ''}" data-mp-subject="all">全部学科</button>
              <button type="button" class="mp-subject-filter-btn seg-btn px-2.5 py-1 rounded-[8px] font-medium transition ${mpState.subjectFilter === 'math' ? 'is-active' : ''}" data-mp-subject="math">数学</button>
              <button type="button" class="mp-subject-filter-btn seg-btn px-2.5 py-1 rounded-[8px] font-medium transition ${mpState.subjectFilter === 'physics' ? 'is-active' : ''}" data-mp-subject="physics">物理</button>
              <button type="button" class="mp-subject-filter-btn seg-btn px-2.5 py-1 rounded-[8px] font-medium transition ${mpState.subjectFilter === 'english' ? 'is-active' : ''}" data-mp-subject="english">英语</button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 text-xs">
            <input type="file" id="mpImportFileInput" accept=".json,application/json" class="hidden">

            <button type="button" id="mpBtnOpenShareLink" class="btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-[#0071E3] transition" title="粘贴好友发来的分享链接或微信文案直接预览">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
              <span>打开分享链接</span>
            </button>

            ${!isFeaturedTab ? `
              <button type="button" id="mpBtnBatchImportShare" class="btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition" title="批量粘贴题典网分享链接或微信文案，直接导入到我的组卷并计入题目引用">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"/></svg>
                <span>批量导入链接</span>
              </button>
            ` : ''}

            ${!isFeaturedTab && myPapers.length > 0 ? `
              <button type="button" id="mpBtnToggleBatch" class="px-3 py-1.5 rounded-lg font-medium transition border ${mpState.batchMode ? 'bg-[#0071E3] text-white border-[#0071E3]' : 'btn-secondary border-black/10'}">
                ${mpState.batchMode ? '退出批量管理' : '批量管理'}
              </button>
            ` : ''}

            <div class="relative">
              <button type="button" id="mpBtnBackupMenu" class="btn-secondary inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium transition">
                <span>数据备份</span>
                <svg class="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>
              </button>
              <div id="mpBackupPopover" class="${mpState.backupMenuOpen ? '' : 'hidden'} absolute right-0 top-full mt-1.5 w-44 rounded-xl bg-white border border-black/10 shadow-xl py-1.5 z-30 text-xs">
                <button type="button" id="mpBtnImportJson" class="w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F] font-medium">导入备份 (.json)</button>
                ${!isFeaturedTab ? `
                  <button type="button" id="mpBtnExportAllJson" class="w-full text-left px-3.5 py-2 hover:bg-[#F5F5F7] text-[#1D1D1F] font-medium disabled:opacity-40" ${myPapers.length === 0 ? 'disabled' : ''}>导出全部备份 (.json)</button>
                ` : ''}
              </div>
            </div>
          </div>
        </div>

        ${!isFeaturedTab ? renderFolderBarHtml(myPapers) : ''}

        <!-- 搜索与筛选行 -->
        <div class="pt-2.5 border-t border-black/5 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-2.5 text-xs">
          <div class="relative flex-1 min-w-[200px] max-w-md">
            <input type="text" id="mpSearchInput" value="${escapeHtml(mpState.searchKeyword)}" placeholder="搜索试卷标题、备注、标签或核心考点..." class="w-full pl-8 pr-3 py-1.5 rounded-lg border border-black/10 text-xs focus:outline-none focus:border-[#0071E3]">
            <svg class="w-4 h-4 text-[#6E6E73] absolute left-2.5 top-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <select id="mpFilterGrade" class="tidian-select text-xs">
              <option value="all">全部年级</option>
              ${allGrades.map(g => `<option value="${escapeHtml(g)}" ${mpState.gradeFilter === g ? 'selected' : ''}>${escapeHtml(g)}</option>`).join('')}
            </select>
            ${allTags.length ? `
              <select id="mpFilterTag" class="tidian-select text-xs">
                <option value="all">全部标签</option>
                ${allTags.map(t => `<option value="${escapeHtml(t)}" ${mpState.tagFilter === t ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('')}
              </select>
            ` : ''}
            <select id="mpSortBy" class="tidian-select text-xs">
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

      <!-- 批量整理操作条 -->
      ${!isFeaturedTab && mpState.batchMode ? `
        <div class="ui-card px-4 py-3 bg-[#F2F7FF] border-[#C7E0FF] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-3">
            <span class="font-semibold text-[#005BB5]">已选择 <b>${selectedCount}</b> 份试卷</span>
            <button type="button" id="mpBatchSelectAll" class="text-[#0071E3] hover:underline font-medium">全选当前 (${displayed.length})</button>
            ${selectedCount > 0 ? '<button type="button" id="mpBatchClearSel" class="text-[#6E6E73] hover:text-[#1D1D1F]">清空选择</button>' : ''}
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="mpBatchMoveFolder" class="btn-primary px-3 py-1.5 rounded-lg font-semibold disabled:opacity-40" ${selectedCount === 0 ? 'disabled' : ''}>移入文件夹</button>
            <button type="button" id="mpBatchExportJson" class="btn-secondary px-3 py-1.5 rounded-lg font-medium disabled:opacity-40" ${selectedCount === 0 ? 'disabled' : ''}>导出所选备份</button>
            <button type="button" id="mpBatchDelete" class="px-3 py-1.5 rounded-lg font-semibold text-red-600 bg-white border border-red-200 hover:bg-red-50 disabled:opacity-40 transition" ${selectedCount === 0 ? 'disabled' : ''}>批量删除</button>
          </div>
        </div>
      ` : ''}

      <!-- 组卷卡片列表 -->
      ${displayed.length > 0 ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${displayed.map(p => renderPaperCardHtml(p, isFeaturedTab)).join('')}
        </div>
      ` : `
        <div class="ui-card py-14 px-6 text-center space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-[#F2F7FF] border border-[#E8F2FF] text-[#0071E3] flex items-center justify-center mx-auto">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>
          </div>
          <div class="text-sm font-semibold text-[#1D1D1F]">
            ${sourceList.length === 0 ? '暂无个人组卷' : '暂无匹配试卷'}
          </div>
          <p class="text-xs text-[#6E6E73] max-w-md mx-auto">
            ${sourceList.length === 0
              ? '从题库选题后在试题篮保存，或前往「平台精选」复制套卷。'
              : (mpState.activeFolderId !== 'all' ? '该文件夹暂无匹配试卷，可切换至「全部试卷」或拖拽卡片归档。' : '可尝试清空关键词或调整筛选条件。')}
          </p>
          <div class="pt-1 flex flex-wrap items-center justify-center gap-2">
            ${!isFeaturedTab && mpState.activeFolderId !== 'all' ? '<button type="button" id="mpEmptyShowAllFolders" class="btn-primary px-4 py-2 rounded-lg text-xs font-semibold">查看全部试卷</button>' : ''}
            ${sourceList.length === 0 && state.selectedIds.size > 0 ? '<button type="button" id="mpEmptySaveNow" class="btn-primary px-4 py-2 rounded-lg text-xs font-semibold">保存当前试题篮</button>' : ''}
            ${sourceList.length === 0 ? `<button type="button" id="mpEmptySwitchFeatured" class="btn-secondary px-4 py-2 rounded-lg text-xs font-semibold">平台精选 (${featuredPapers.length})</button>` : ''}
          </div>
        </div>
      `}
    `;

    bindWorkspaceEvents(root, featuredPapers, displayed);
    syncSaveButtonState();
  }

  function bindWorkspaceEvents(root, featuredPapers, displayed) {
    const findPaper = (id, isFeatured) => {
      if (isFeatured) return featuredPapers.find(p => p.id === id);
      return (state.myPapers || []).find(p => p.id === id);
    };

    root.querySelector('#mpBtnNewAbPaper')?.addEventListener('click', () => {
      if (window.ABPaperModule && typeof window.ABPaperModule.openGeneratorModal === 'function') {
        window.ABPaperModule.openGeneratorModal();
      }
    });

    root.querySelectorAll('.mp-btn-export-ab-html').forEach(btn => {
      btn.addEventListener('click', async () => {
        const isFeatured = btn.getAttribute('data-featured') === '1';
        const paper = findPaper(btn.getAttribute('data-id'), isFeatured);
        if (!paper || !window.ABPaperModule) return;
        if (!paper.abConfig && typeof window.ensureAbSpacedDataLoaded === 'function') {
          await window.ensureAbSpacedDataLoaded();
          const hydrated = (window.AB_SPACED_CURATED_PAPERS || []).find(p => p.id === paper.id);
          if (hydrated && hydrated.abConfig) paper.abConfig = JSON.parse(JSON.stringify(hydrated.abConfig));
        }
        await window.ABPaperModule.exportStandaloneHtml(paper);
      });
    });

    root.querySelector('#mpEmptySaveNow')?.addEventListener('click', () => openSavePaperModal({ mode: 'save' }));
    root.querySelector('#mpEmptyShowAllFolders')?.addEventListener('click', () => {
      mpState.activeFolderId = 'all';
      render();
    });
    root.querySelector('#mpEmptySwitchFeatured')?.addEventListener('click', () => {
      setActiveTab('featured');
    });

    root.querySelector('#mpTabMine')?.addEventListener('click', () => setActiveTab('mine'));
    root.querySelector('#mpTabFeatured')?.addEventListener('click', () => setActiveTab('featured'));
    root.querySelectorAll('.mp-subject-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        mpState.subjectFilter = btn.getAttribute('data-mp-subject') || 'all';
        render();
      });
    });

    root.querySelector('#mpBtnOpenShareLink')?.addEventListener('click', () => {
      if (window.PaperShareModule) window.PaperShareModule.openReceiveShareModal();
    });

    root.querySelector('#mpBtnBatchImportShare')?.addEventListener('click', () => {
      openBatchImportShareModal();
    });

    root.querySelector('#mpBtnToggleBatch')?.addEventListener('click', () => {
      mpState.batchMode = !mpState.batchMode;
      mpState.openMenuPaperId = null;
      if (!mpState.batchMode) mpState.selectedPaperIds.clear();
      render();
    });

    // Backup dropdown shares the same outside-click and Escape behavior as paper tools.
    const backupTrigger = root.querySelector('#mpBtnBackupMenu');
    const backupPanel = root.querySelector('#mpBackupPopover');
    const backupPopover = window.TidianPopover?.bind(backupTrigger, backupPanel, {
      onOpen: () => { mpState.backupMenuOpen = true; mpState.openMenuPaperId = null; },
      onClose: () => { mpState.backupMenuOpen = false; }
    });
    if (backupPopover && mpState.backupMenuOpen) backupPopover.open();

    const fileInput = root.querySelector('#mpImportFileInput');
    root.querySelector('#mpBtnImportJson')?.addEventListener('click', () => {
      backupPopover?.close();
      fileInput?.click();
    });
    fileInput?.addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      if (f) handleImportJsonFile(f);
      e.target.value = '';
    });

    root.querySelector('#mpBtnExportAllJson')?.addEventListener('click', () => {
      backupPopover?.close();
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      const fname = `题典网_我的组卷备份_${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.json`;
      exportPapersJson(state.myPapers || [], fname, true);
    });

    // Folder bar tabs & drag-drop targets
    root.querySelectorAll('.mp-folder-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const fid = btn.getAttribute('data-folder-id') || 'all';
        mpState.activeFolderId = fid;
        mpState.openMenuPaperId = null;
        render();
      });
    });

    root.querySelectorAll('.mp-folder-dropzone').forEach(zone => {
      zone.addEventListener('dragover', e => {
        e.preventDefault();
        zone.classList.add('ring-2', 'ring-[#0071E3]', 'scale-105');
      });
      zone.addEventListener('dragleave', () => {
        zone.classList.remove('ring-2', 'ring-[#0071E3]', 'scale-105');
      });
      zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('ring-2', 'ring-[#0071E3]', 'scale-105');
        const draggedPaperId = e.dataTransfer?.getData('text/plain');
        if (!draggedPaperId) return;
        const targetFid = zone.getAttribute('data-folder-id');
        movePapersToFolder([draggedPaperId], targetFid === 'unfiled' ? null : targetFid);
      });
    });

    root.querySelector('#mpBtnNewFolder')?.addEventListener('click', () => openFolderModal({ mode: 'create' }));
    root.querySelector('#mpBtnEditActiveFolder')?.addEventListener('click', () => {
      openFolderModal({ mode: 'edit', folderId: mpState.activeFolderId });
    });
    root.querySelector('#mpBtnDeleteActiveFolder')?.addEventListener('click', () => {
      const f = getFolderById(mpState.activeFolderId);
      if (f) openDeleteFolderModal(f);
    });

    // Search & filters
    const searchInput = root.querySelector('#mpSearchInput');
    if (searchInput) {
      let timer = null;
      let isMpComposing = false;
      const commitMpSearch = () => {
        const rawVal = searchInput.value;
        const prevTrimmed = String(mpState.searchKeyword || '').trim();
        const nextTrimmed = rawVal.trim();
        mpState.searchKeyword = rawVal;
        if (prevTrimmed !== nextTrimmed) {
          const selStart = typeof searchInput.selectionStart === 'number' ? searchInput.selectionStart : rawVal.length;
          const selEnd = typeof searchInput.selectionEnd === 'number' ? searchInput.selectionEnd : rawVal.length;
          render();
          const newInput = document.getElementById('mpSearchInput');
          if (newInput) {
            newInput.focus();
            newInput.setSelectionRange(Math.min(selStart, newInput.value.length), Math.min(selEnd, newInput.value.length));
          }
        }
      };
      searchInput.addEventListener('keydown', e => {
        if (e.key === ' ' || e.code === 'Space') {
          e.stopPropagation();
        }
      });
      searchInput.addEventListener('compositionstart', () => {
        isMpComposing = true;
        clearTimeout(timer);
      });
      searchInput.addEventListener('compositionend', () => {
        isMpComposing = false;
        clearTimeout(timer);
        timer = setTimeout(commitMpSearch, 200);
      });
      searchInput.addEventListener('input', e => {
        if (isMpComposing || e.isComposing) return;
        clearTimeout(timer);
        timer = setTimeout(commitMpSearch, 200);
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

    // Batch actions
    root.querySelector('#mpBatchSelectAll')?.addEventListener('click', () => {
      displayed.forEach(p => mpState.selectedPaperIds.add(p.id));
      render();
    });
    root.querySelector('#mpBatchClearSel')?.addEventListener('click', () => {
      mpState.selectedPaperIds.clear();
      render();
    });
    root.querySelector('#mpBatchMoveFolder')?.addEventListener('click', () => {
      openMoveFolderModal([...mpState.selectedPaperIds]);
    });
    root.querySelector('#mpBatchExportJson')?.addEventListener('click', () => {
      const chosen = (state.myPapers || []).filter(p => mpState.selectedPaperIds.has(p.id));
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      exportPapersJson(chosen, `题典网_批量组卷备份_${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.json`, true);
    });
    root.querySelector('#mpBatchDelete')?.addEventListener('click', () => {
      const chosen = (state.myPapers || []).filter(p => mpState.selectedPaperIds.has(p.id));
      if (chosen.length) openDeleteConfirmModal(chosen);
    });

    // Card drag & batch selection
    root.querySelectorAll('.mp-paper-card').forEach(card => {
      const pid = card.getAttribute('data-paper-card-id');
      if (card.getAttribute('draggable') === 'true') {
        card.addEventListener('dragstart', e => {
          e.dataTransfer?.setData('text/plain', pid);
          card.classList.add('opacity-60');
        });
        card.addEventListener('dragend', () => {
          card.classList.remove('opacity-60');
        });
      }
      if (mpState.batchMode && mpState.activeTab === 'mine') {
        card.addEventListener('click', e => {
          if (e.target.closest('button')) return;
          if (mpState.selectedPaperIds.has(pid)) mpState.selectedPaperIds.delete(pid);
          else mpState.selectedPaperIds.add(pid);
          render();
        });
      }
    });

    root.querySelectorAll('.mp-batch-checkbox').forEach(cb => {
      cb.addEventListener('click', e => e.stopPropagation());
      cb.addEventListener('change', () => {
        const pid = cb.getAttribute('data-id');
        if (cb.checked) mpState.selectedPaperIds.add(pid);
        else mpState.selectedPaperIds.delete(pid);
        render();
      });
    });

    // Folder pill on card header
    root.querySelectorAll('.mp-card-folder-pill').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const fid = btn.getAttribute('data-folder-id');
        if (fid) {
          mpState.activeFolderId = fid;
          render();
        }
      });
    });

    // Quick peek drawer on "23 题" badge
    root.querySelectorAll('.mp-btn-quick-peek').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const paper = findPaper(btn.getAttribute('data-id'), btn.getAttribute('data-featured') === '1');
        if (paper) openQuickPeekDrawer(paper, btn.getAttribute('data-featured') === '1');
      });
    });

    // Card "⋯" more menu
    root.querySelectorAll('.mp-btn-more-menu').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const pid = btn.getAttribute('data-id');
        mpState.openMenuPaperId = mpState.openMenuPaperId === pid ? null : pid;
        mpState.backupMenuOpen = false;
        render();
      });
    });
    root.querySelectorAll('.mp-card-more-popover').forEach(pop => {
      pop.addEventListener('click', e => e.stopPropagation());
    });
    root.querySelectorAll('.mp-menu-peek').forEach(btn => {
      btn.addEventListener('click', () => {
        mpState.openMenuPaperId = null;
        const paper = findPaper(btn.getAttribute('data-id'), false);
        render();
        if (paper) openQuickPeekDrawer(paper, false);
      });
    });
    root.querySelectorAll('.mp-menu-edit').forEach(btn => {
      btn.addEventListener('click', () => {
        mpState.openMenuPaperId = null;
        render();
        openSavePaperModal({ mode: 'edit', paperId: btn.getAttribute('data-id') });
      });
    });
    root.querySelectorAll('.mp-menu-move-folder').forEach(btn => {
      btn.addEventListener('click', () => {
        mpState.openMenuPaperId = null;
        render();
        openMoveFolderModal([btn.getAttribute('data-id')]);
      });
    });
    root.querySelectorAll('.mp-menu-duplicate').forEach(btn => {
      btn.addEventListener('click', () => {
        mpState.openMenuPaperId = null;
        const paper = findPaper(btn.getAttribute('data-id'), false);
        if (paper) clonePaperToMine(paper, false);
      });
    });
    root.querySelectorAll('.mp-menu-export-json').forEach(btn => {
      btn.addEventListener('click', () => {
        mpState.openMenuPaperId = null;
        render();
        const paper = findPaper(btn.getAttribute('data-id'), false);
        if (!paper) return;
        const safeName = String(paper.title || '组卷').replace(/[\\/:*?"<>|]+/g, '_').slice(0, 40);
        exportPapersJson([paper], `${safeName}.json`, true);
      });
    });
    root.querySelectorAll('.mp-menu-delete').forEach(btn => {
      btn.addEventListener('click', () => {
        mpState.openMenuPaperId = null;
        render();
        const paper = findPaper(btn.getAttribute('data-id'), false);
        if (paper) openDeleteConfirmModal(paper);
      });
    });

    root.querySelectorAll('.mp-btn-export-pdf').forEach(btn => {
      btn.addEventListener('click', () => {
        mpState.openMenuPaperId = null;
        const isFeatured = btn.getAttribute('data-featured') === '1';
        const paper = findPaper(btn.getAttribute('data-id'), isFeatured);
        if (!paper) return;
        if (window.PaperPdfExporter && typeof window.PaperPdfExporter.exportSavedPaperToPdf === 'function') {
          window.PaperPdfExporter.exportSavedPaperToPdf(paper, { openModal: true });
        } else {
          loadPaperWithConflictCheck(paper, 'paper');
        }
      });
    });

    // Core 4 card footer buttons
    root.querySelectorAll('.mp-btn-preview').forEach(btn => {
      btn.addEventListener('click', () => {
        const paper = findPaper(btn.getAttribute('data-id'), btn.getAttribute('data-featured') === '1');
        if (paper) loadPaperWithConflictCheck(paper, 'paper');
      });
    });

    root.querySelectorAll('.mp-btn-spotlight').forEach(btn => {
      btn.addEventListener('click', async () => {
        const isFeatured = btn.getAttribute('data-featured') === '1';
        const paper = findPaper(btn.getAttribute('data-id'), isFeatured);
        if (!paper || !Array.isArray(paper.questionIds) || paper.questionIds.length === 0) return;
        const pSub = normSubject(paper.subject);
        const isEn = pSub === 'english';
        if (isEn && typeof window.ensureEnglishBankLoaded === 'function') {
          await window.ensureEnglishBankLoaded();
        } else if (pSub === 'physics' && typeof window.ensurePhysicsDataLoaded === 'function') {
          await window.ensurePhysicsDataLoaded();
        } else if (pSub === 'math' && !window.__MATH_FULL_BANK_LOADED__ && typeof window.ensureFullMathBankLoaded === 'function') {
          await window.ensureFullMathBankLoaded();
        }
        const validIds = isEn
          ? paper.questionIds.filter(id => Boolean(getEnglishQuestionById(id)))
          : paper.questionIds.filter(id => getByIdMapForSubject(pSub).has(id));
        if (validIds.length === 0) {
          if (typeof showToast === 'function') showToast('该组卷暂无有效题目可供投屏', 'warn');
          return;
        }
        if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
          const scopeKey = isFeatured ? `featured:${paper.id}` : `paper:${paper.id}`;
          window.ClassroomSpotlight.open(validIds[0], validIds, { scopeKey, subject: pSub });
        }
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

    root.querySelectorAll('.mp-btn-share').forEach(btn => {
      btn.addEventListener('click', () => {
        const isFeat = btn.getAttribute('data-featured') === '1';
        const paper = findPaper(btn.getAttribute('data-id'), isFeat);
        if (paper && window.PaperShareModule) {
          window.PaperShareModule.openShareModal(paper, isFeat);
        }
      });
    });

    root.querySelectorAll('.mp-btn-pin').forEach(btn => {
      btn.addEventListener('click', () => togglePinPaper(btn.getAttribute('data-id')));
    });

    // Global click-outside dismissal for card ⋯ menu and backup popover
    if (!document.body.dataset.mpOutsideDismissBound) {
      document.body.dataset.mpOutsideDismissBound = '1';
      document.addEventListener('click', () => {
        if (mpState.openMenuPaperId || mpState.backupMenuOpen) {
          mpState.openMenuPaperId = null;
          mpState.backupMenuOpen = false;
          if (state.currentView === 'myPapers') render();
        }
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && (mpState.openMenuPaperId || mpState.backupMenuOpen)) {
          mpState.openMenuPaperId = null;
          mpState.backupMenuOpen = false;
          if (state.currentView === 'myPapers') render();
        }
      });
    }
  }

  function openBatchImportShareModal() {
    document.getElementById('mpBatchImportShareModal')?.remove();
    const folders = getFolders();
    const defaultFolderId = (mpState.activeFolderId !== 'all' && mpState.activeFolderId !== 'unfiled' && getFolderById(mpState.activeFolderId))
      ? mpState.activeFolderId
      : '';

    const modal = document.createElement('div');
    modal.id = 'mpBatchImportShareModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-lg w-full overflow-hidden">
        <div class="px-5 py-4 border-b border-black/5 flex items-center justify-between">
          <div class="min-w-0">
            <h3 class="text-sm sm:text-base font-bold text-[#1D1D1F]">批量导入分享链接</h3>
            <p class="text-xs text-[#6E6E73] mt-0.5">粘贴分享链接或微信文案，批量存入「我的组卷」</p>
          </div>
          <button type="button" class="mp-modal-close text-[#6E6E73] hover:text-[#1D1D1F] p-1 rounded-lg hover:bg-[#F5F5F7] transition text-lg leading-none shrink-0">✕</button>
        </div>
        <form id="mpBatchShareForm" class="p-5 space-y-4 text-xs">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <label class="font-semibold text-[#1D1D1F]">分享链接或文案</label>
              <span id="mpBatchShareCount" class="text-[#6E6E73]">已识别 <b class="text-[#0071E3]">0</b> 条链接</span>
            </div>
            <textarea id="mpBatchShareInput" rows="6" required placeholder="粘贴 1 条或多条 #/share/... 链接或分享文案，自动提取并去重..." class="w-full px-3 py-2 rounded-xl border border-black/10 text-xs leading-relaxed focus:outline-none focus:border-[#0071E3] resize-y"></textarea>
          </div>
          <div class="space-y-1.5">
            <label class="block font-semibold text-[#1D1D1F]">导入到文件夹</label>
            <select id="mpBatchShareFolder" class="w-full px-3 py-2 rounded-lg border border-black/10 text-xs bg-white focus:outline-none focus:border-[#0071E3]">
              <option value="" ${!defaultFolderId ? 'selected' : ''}>未归档</option>
              ${folders.map(f => `<option value="${escapeHtml(f.id)}" ${f.id === defaultFolderId ? 'selected' : ''}>${escapeHtml(f.name)}</option>`).join('')}
            </select>
          </div>
          <div class="pt-2 border-t border-black/5 flex items-center justify-end gap-2">
            <button type="button" class="mp-modal-close btn-secondary px-4 py-1.5 rounded-lg text-xs font-semibold">取消</button>
            <button type="submit" id="mpBatchShareSubmit" class="btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold">开始批量导入</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelectorAll('.mp-modal-close').forEach(btn => btn.addEventListener('click', close));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    const inputEl = modal.querySelector('#mpBatchShareInput');
    const countEl = modal.querySelector('#mpBatchShareCount');
    const submitBtn = modal.querySelector('#mpBatchShareSubmit');
    const updateCount = () => {
      const hashes = (window.PaperShareModule && typeof window.PaperShareModule.extractAllShareHashesFromText === 'function')
        ? window.PaperShareModule.extractAllShareHashesFromText(inputEl?.value || '')
        : [];
      if (countEl) countEl.innerHTML = `已识别 <b class="text-[#0071E3]">${hashes.length}</b> 条链接`;
      return hashes;
    };
    inputEl?.addEventListener('input', updateCount);
    setTimeout(() => inputEl?.focus(), 30);

    modal.querySelector('#mpBatchShareForm')?.addEventListener('submit', async e => {
      e.preventDefault();
      const hashes = updateCount();
      if (!hashes.length) {
        if (typeof showToast === 'function') showToast('未识别到有效的题典网分享链接（需包含 #/share/...）', 'warn');
        return;
      }
      if (!window.PaperShareModule || typeof window.PaperShareModule.decodeShareHash !== 'function') {
        if (typeof showToast === 'function') showToast('分享解析模块未就绪', 'warn');
        return;
      }

      const folderId = modal.querySelector('#mpBatchShareFolder')?.value || null;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '正在解析导入...';
      }

      const existingPapers = (state.myPapers || []).slice();
      const newlyImported = [];
      let skippedDup = 0;
      let failedCount = 0;
      const baseTs = Date.now();

      for (let i = 0; i < hashes.length; i++) {
        try {
          const decoded = await window.PaperShareModule.decodeShareHash(hashes[i]);
          if (!decoded || !Array.isArray(decoded.questionIds) || !decoded.questionIds.length) {
            failedCount++;
            continue;
          }
          const pSub = normSubject(decoded.subject);
          const isDup = existingPapers.some(p => normSubject(p.subject) === pSub && isSameIdSequence(p.questionIds, decoded.questionIds))
            || newlyImported.some(p => normSubject(p.subject) === pSub && isSameIdSequence(p.questionIds, decoded.questionIds));
          if (isDup) {
            skippedDup++;
            continue;
          }
          const ts = baseTs + (hashes.length - i);
          newlyImported.push({
            id: `${generatePaperId()}_${i}`,
            subject: pSub,
            title: String(decoded.title || '导入组卷').trim().slice(0, 80),
            subtitle: String(decoded.subtitle || '').trim().slice(0, 100),
            grade: String(decoded.grade || '综合'),
            folderId,
            tags: Array.isArray(decoded.tags) ? decoded.tags.filter(t => t && t !== '平台精选').slice(0, 8) : [],
            pinned: false,
            questionIds: decoded.questionIds.slice(),
            paperOrderMode: (decoded.paperOrderMode === 'type' || decoded.paperOrderMode === 'kp') ? decoded.paperOrderMode : 'added',
            paperViewMode: decoded.paperViewMode === 'teacher' ? 'teacher' : 'student',
            isDoubleColumn: Boolean(decoded.isDoubleColumn),
            showPaperKp: typeof decoded.showPaperKp === 'boolean' ? decoded.showPaperKp : (decoded.paperOrderMode === 'kp'),
            answerSpaceHeights: { ...(decoded.answerSpaceHeights || {}) },
            createdAt: ts,
            updatedAt: ts
          });
        } catch (_) {
          failedCount++;
        }
      }

      if (newlyImported.length > 0) {
        state.myPapers = [...newlyImported, ...(state.myPapers || [])];
        saveMyPapersToStorage();
        mpState.activeTab = 'mine';
        render();
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '开始批量导入';
      }

      const parts = [];
      if (newlyImported.length > 0) parts.push(`成功导入 ${newlyImported.length} 份`);
      if (skippedDup > 0) parts.push(`跳过重复 ${skippedDup} 份`);
      if (failedCount > 0) parts.push(`解析失败 ${failedCount} 份`);
      if (newlyImported.length > 0 || skippedDup > 0) close();
      if (typeof showToast === 'function') {
        showToast(parts.join('，') || '未能导入任何试卷', newlyImported.length > 0 ? 'success' : 'warn');
      }
    });
  }

  function setActiveTab(tab, options = {}) {
    const next = tab === 'featured' ? 'featured' : 'mine';
    if (mpState.activeTab === next && !options.force) return;
    mpState.activeTab = next;
    mpState.gradeFilter = 'all';
    mpState.tagFilter = 'all';
    mpState.openMenuPaperId = null;
    mpState.backupMenuOpen = false;
    if (next === 'featured') {
      mpState.batchMode = false;
      mpState.selectedPaperIds.clear();
    }
    if (!options.skipRender) {
      render();
      if (state.currentView === 'myPapers' && typeof window.syncAppUrlHash === 'function') {
        window.syncAppUrlHash('myPapers');
      }
    }
  }

  window.MyPapersModule = {
    render,
    openSavePaperModal,
    openBatchImportShareModal,
    applyPaperToWorkspace,
    loadPaperWithConflictCheck,
    openQuickPeekDrawer,
    syncSaveButtonState,
    isCurrentBasketDirty,
    getActivePaper,
    getActiveTab: () => mpState.activeTab,
    setActiveTab
  };
})();
