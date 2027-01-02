// 题典网「程序性知识」独立模块视图控制器 (procedural-view.js)
// 双栏直达动态演示工作台架构：
// 1. 左侧章节目录（仅到小节层级）+ 年级筛选联动 + 带清空按钮的搜索框 + 移动端抽屉
// 2. 右侧直达工作台：吸顶工具条（教材小节号、返回上一知识点、锚点）+ 同小节多知识点 Tab + 前置知识（已做可跳/未做置灰）+ 默认展开 60fps 互动演算白板 + 跟着操作 + 关联题目（题型筛选、分批展开、右侧原题抽屉预览）
// 3. URL Hash 路由（#/procedural/<id>）与 localStorage 上次浏览记忆
(function () {
  const MATH_LAST_PROC_STORAGE_KEY = 'math_exam_last_procedural_id';
  const PHYSICS_LAST_PROC_STORAGE_KEY = 'physics_exam_last_procedural_id';
  const RELATED_PAGE_SIZE = 8;

  function isPhyProcMode() {
    return typeof isPhysicsSubject === 'function' && isPhysicsSubject();
  }

  function getLastProcStorageKey() {
    return isPhyProcMode() ? PHYSICS_LAST_PROC_STORAGE_KEY : MATH_LAST_PROC_STORAGE_KEY;
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function renderMathText(str) {
    if (typeof formatMathHtml === 'function') {
      return formatMathHtml(str);
    }
    return escapeHtml(str);
  }

  // AI 逐字流式演示速度参数：板书自然书写，底部讲解流畅同步
  const STREAM_BASE_FLOW_SCALE = 0.85;
  const STREAM_CHARS_PER_SEC = 5.5;
  const SUBTITLE_CHARS_PER_SEC = 20;

  // 将含 $...$ 公式的文本安全拆分为「单字 + 完整公式原子」流式单元（KaTeX 一次性预渲染，播放期零重排）
  function renderStreamUnitsHtml(str, mode = 'board') {
    const raw = String(str || '');
    if (!raw) return '';
    const parts = raw.split(/(\$[^$]+\$)/g);
    const isSub = mode === 'subtitle';
    const initStyle = isSub ? 'display:none; opacity:0;' : 'opacity:0;';
    const out = [];
    for (const seg of parts) {
      if (!seg) continue;
      if (seg.length >= 2 && seg.startsWith('$') && seg.endsWith('$')) {
        out.push(`<span class="proc-stream-unit is-math-unit" data-w="2.4" style="${initStyle}">${renderMathText(seg)}</span>`);
      } else {
        for (const ch of Array.from(seg)) {
          if (ch === '\n') {
            out.push('<br>');
          } else {
            const w = /\s/.test(ch) ? '0.3' : '1';
            out.push(`<span class="proc-stream-unit" data-w="${w}" style="${initStyle}">${escapeHtml(ch)}</span>`);
          }
        }
      }
    }
    if (isSub) {
      out.push('<span class="proc-stream-cursor hidden" aria-hidden="true"></span>');
    }
    return out.join('');
  }

  function extractSectionCode(chapterStr) {
    const raw = String(chapterStr || '').trim();
    const m = raw.match(/^([0-9]+(?:\.[0-9]+)*(?:[–—-][0-9]+(?:\.[0-9]+)*)?)/);
    return m ? m[1] : raw;
  }

  // 80 个程序性知识与「题目图谱」三级核心考点的精准对齐映射表
  const PROC_TO_GRAPH_NODE_ID = {
    // 七年级
    P54: 'cnm_007', P55: 'cnm_008', P56: 'cnm_008', P33: 'cnm_009',
    P39: 'cnm_013', P40: 'cnm_018', P32: 'cnm_021',
    P04: 'cnm_026', P05: 'cnm_027', P06: 'cnm_030', P46: 'cnm_028', P07: 'cnm_028', P08: 'cnm_029', P09: 'cnm_029',
    P34: 'cnm_031', P47: 'cnm_032', P48: 'cnm_032', P49: 'cnm_033', P51: 'cnm_034', P28: 'cnm_035', P50: 'cnm_036', P45: 'cnm_038',
    P29: 'cnm_040', P22: 'cnm_043',
    // 八年级
    P42: 'cnm_121', P43: 'cnm_126', P44: 'cnm_128',
    P41: 'cnm_133', P37: 'cnm_137', P10: 'cnm_137', P38: 'cnm_139',
    P30: 'cnm_143', P27: 'cnm_145', P26: 'cnm_147', P23: 'cnm_148',
    P24: 'cnm_151', P25: 'cnm_154',
    P31: 'cnm_157', P35: 'cnm_160', P36: 'cnm_162',
    // 九年级
    P19: 'cnm_219', P20: 'cnm_219', P01: 'cnm_220', P02: 'cnm_221', P03: 'cnm_221', P16: 'cnm_223', P17: 'cnm_222', P18: 'cnm_224', P21: 'cnm_226',
    P67: 'cnm_229', P68: 'cnm_230', P69: 'cnm_231', P70: 'cnm_231',
    P71: 'cnm_232', P72: 'cnm_232', P73: 'cnm_235', P74: 'cnm_233',
    P75: 'cnm_234', P76: 'cnm_234', P77: 'cnm_234',
    P78: 'cnm_236', P79: 'cnm_236', P80: 'cnm_236',
    P81: 'cnm_265', P82: 'cnm_265',
    P83: 'cnm_251', P84: 'cnm_251',
    P85: 'cnm_252',
    P86: 'cnm_253', P87: 'cnm_254', P88: 'cnm_255',
    P89: 'cnm_256', P90: 'cnm_257', P91: 'cnm_258',
    P11: 'cnm_237', P58: 'cnm_237', P12: 'cnm_240',
    P57: 'cnm_238', P13: 'cnm_238', P14: 'cnm_238', P59: 'cnm_238', P60: 'cnm_238',
    P61: 'cnm_239', P62: 'cnm_239',
    P15: 'cnm_241', P63: 'cnm_241', P64: 'cnm_241', P65: 'cnm_241',
    P66: 'cnm_242',
    P52: 'cnm_250', P53: 'cnm_259'
  };

  let _graphNodeOrderCache = null;
  function getGraphNodeOrderIndex(nodeId) {
    if (!_graphNodeOrderCache) {
      _graphNodeOrderCache = new Map();
      const rawNodes = Array.isArray(window.KNOWLEDGE_NODES) ? window.KNOWLEDGE_NODES : [];
      rawNodes.forEach((n, idx) => {
        if (n && n.id) _graphNodeOrderCache.set(n.id, idx);
      });
    }
    return _graphNodeOrderCache.has(nodeId) ? _graphNodeOrderCache.get(nodeId) : 99999;
  }

  function getGraphAlignment(proc) {
    if (!proc) return { nodeId: '', nodeName: '', chapterId: '', chapterName: '', chapterOrder: 99999, nodeOrder: 99999 };
    if (window.GraphData && !window.GraphData.initialized) {
      window.GraphData.init();
    }
    let nodeId = proc.graphNodeId || PROC_TO_GRAPH_NODE_ID[proc.id] || '';
    if (!nodeId && window.GraphData && proc.exampleQuestionId) {
      const primaryNode = window.GraphData.getPrimaryKnowledgeNode(proc.exampleQuestionId);
      if (primaryNode) nodeId = primaryNode.id;
    }
    const kpNode = (nodeId && window.GraphData) ? window.GraphData.getNode(nodeId) : null;
    const parentMod = (kpNode && window.GraphData) ? window.GraphData.getParent(kpNode.id) : null;
    if (kpNode) {
      return {
        nodeId: kpNode.id,
        nodeName: kpNode.name,
        chapterId: parentMod ? parentMod.id : (proc.chapterGroup || ''),
        chapterName: parentMod ? parentMod.name : (proc.chapterGroup || proc.chapter || '未分组章节'),
        chapterOrder: parentMod ? getGraphNodeOrderIndex(parentMod.id) : 99999,
        nodeOrder: getGraphNodeOrderIndex(kpNode.id)
      };
    }
    return {
      nodeId: proc.chapter || proc.id,
      nodeName: proc.chapter || proc.name,
      chapterId: proc.chapterGroup || '',
      chapterName: proc.chapterGroup || proc.chapter || '未分组章节',
      chapterOrder: 99999,
      nodeOrder: 99999
    };
  }

  let _catalogProcMapCache = null;
  function getCatalogAlignment(proc) {
    if (!proc) return null;
    if (!_catalogProcMapCache) {
      _catalogProcMapCache = new Map();
      const catalog = Array.isArray(window.CURRICULUM_CATALOG) ? window.CURRICULUM_CATALOG : [];
      catalog.forEach((ch, chIdx) => {
        const numMatch = String(ch.id || '').match(/_c(\d+)/);
        const chapterOrder = numMatch ? parseInt(numMatch[1], 10) : (1000 + chIdx);
        const semOrder = ch.semester === '下册' ? 1 : 0;
        (ch.sections || []).forEach((sec, secIdx) => {
          (sec.procedureIds || []).forEach((pid, pIdx) => {
            if (!_catalogProcMapCache.has(pid)) {
              _catalogProcMapCache.set(pid, {
                chapterId: ch.id,
                chapterName: ch.chapterGroup,
                chapterOrder: semOrder * 100 + chapterOrder,
                semester: ch.semester || '上册',
                procGrade: ch.procGrade || '',
                sectionId: sec.id,
                sectionCode: sec.code || '',
                sectionTitle: sec.title || sec.code || '',
                sectionOrder: secIdx,
                procOrderInSection: pIdx,
                sectionProcIds: Array.isArray(sec.procedureIds) ? sec.procedureIds : []
              });
            }
          });
        });
      });
    }
    const hit = _catalogProcMapCache.get(proc.id);
    if (hit) return hit;
    const ga = getGraphAlignment(proc);
    return {
      chapterId: ga.chapterId,
      chapterName: ga.chapterName,
      chapterOrder: 90000 + ga.chapterOrder,
      semester: '上册',
      procGrade: proc.grade || '九年级',
      sectionId: ga.nodeId,
      sectionCode: extractSectionCode(proc.chapter),
      sectionTitle: proc.chapter || ga.nodeName,
      sectionOrder: ga.nodeOrder,
      procOrderInSection: 0,
      sectionProcIds: [proc.id]
    };
  }

  function normalizeQuestionType(q) {
    if (!q) return 'calc';
    if (['choice', 'blank', 'judge', 'draw', 'experiment', 'calc', 'comprehensive'].includes(q.type)) return q.type;
    if (q.type === 'answer' || q.type === 'solution') return 'calc';
    if (q.typeName === '单选题') return 'choice';
    if (q.typeName === '填空题') return 'blank';
    if (q.typeName === '判断题') return 'judge';
    if (q.typeName === '作图题') return 'draw';
    if (q.typeName === '实验探究题') return 'experiment';
    if (q.typeName === '综合能力题') return 'comprehensive';
    return 'calc';
  }

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function easeOutCubic(x) {
    const t = clamp01(x);
    return 1 - Math.pow(1 - t, 3);
  }

  function formatTimeSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    const tenths = Math.floor((Math.max(0, sec) % 1) * 10);
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}.${tenths}`;
  }

  let _publishedColsCache = null;
  let _publishedColsCacheKey = null;

  function getPublishedCollections() {
    const raw = window.ProceduralKnowledgeService?.getAllCollections();
    const key = (isPhyProcMode() ? 'phy' : 'math') + ':' + (Array.isArray(raw) ? raw.length : 0) + ':' + (raw && raw[0]?.procedure?.id || '');
    if (_publishedColsCache && _publishedColsCacheKey === key) {
      return _publishedColsCache;
    }
    _publishedColsCache = (raw || []).filter(
      c => c.procedure && (c.procedure.status === 'published' || c.procedure.status === 'reviewed')
    );
    _publishedColsCacheKey = key;
    return _publishedColsCache;
  }

  function getPublishedProcedureById(id) {
    if (!id) return null;
    const p = window.ProceduralKnowledgeService?.getProcedureById(id);
    if (!p) return null;
    if (p.status !== 'published' && p.status !== 'reviewed') return null;
    return p;
  }

  function parseProceduralHash() {
    const h = String(window.location.hash || '');
    const phyM = h.match(/^#\/phy\/procedural(?:\/([^/?#]+))?$/);
    if (phyM) return { matched: true, subject: 'physics', procedureId: phyM[1] ? decodeURIComponent(phyM[1]) : null };
    const m = h.match(/^#\/procedural(?:\/([^/?#]+))?$/);
    if (!m) return null;
    return { matched: true, subject: 'math', procedureId: m[1] ? decodeURIComponent(m[1]) : null };
  }

  const ProceduralState = {
    subView: 'detail', // 双栏工作台常驻直达详情
    selectedProcedureId: '',
    searchKeyword: '',
    gradeFilter: 'all',
    subjectFilter: 'all',
    chapterFilter: 'all',
    // 60fps 网课互动白板时间轴状态（默认展开）
    dynamicDemoOpen: true,
    dynamicStep: 1,
    currentTime: 0.0,
    targetStopTime: 6.5,
    playbackRate: 1.0,
    isPlaying: false,
    isContinuousMode: false,
    rafId: null,
    lastFrameTs: 0,
    activeTimelineRenderFn: null,
    practiceVisible: true,
    // 关联题目筛选、展开与原题抽屉状态
    relatedTypeFilter: 'all',
    relatedSubTypeFilter: 'all',
    relatedExpanded: false,
    previewQuestionId: null,
    // 详情页内部访问历史栈与跨模块返回挂起快照
    detailHistoryStack: [],
    suspendedDetailSnapshot: null,
    expandedAnalysisIds: [],
    prac1SelectedKey: null,
    prac2InputX: '',
    prac2InputMin: '',
    prac2Submitted: false,
    _suppressHashChange: false
  };

  function saveLastProcedureId(pid) {
    if (!pid) return;
    try {
      localStorage.setItem(getLastProcStorageKey(), pid);
    } catch (_) {}
  }

  function loadLastProcedureId() {
    try {
      return localStorage.getItem(getLastProcStorageKey()) || '';
    } catch (_) {
      return '';
    }
  }

  function syncHashToProcedure(pid) {
    if (!pid) return;
    if (window.state && window.state.currentView !== 'procedural') return;
    const prefix = isPhyProcMode() ? '#/phy/procedural/' : '#/procedural/';
    const targetHash = `${prefix}${encodeURIComponent(pid)}`;
    if (window.location.hash === targetHash) return;
    ProceduralState._suppressHashChange = true;
    window._suppressAppHashChange = true;
    try {
      window.location.hash = targetHash;
    } finally {
      setTimeout(() => {
        ProceduralState._suppressHashChange = false;
        window._suppressAppHashChange = false;
      }, 0);
    }
  }

  function resolveInitialProcedureId() {
    const hashInfo = parseProceduralHash();
    if (hashInfo && hashInfo.procedureId && getPublishedProcedureById(hashInfo.procedureId)) {
      return hashInfo.procedureId;
    }
    const savedId = loadLastProcedureId();
    if (savedId && getPublishedProcedureById(savedId)) {
      return savedId;
    }
    const allCols = getPublishedCollections();
    return allCols.length > 0 ? allCols[0].procedure.id : '';
  }

  function stopDynamicPlayback() {
    if (ProceduralState.rafId) {
      cancelAnimationFrame(ProceduralState.rafId);
      ProceduralState.rafId = null;
    }
    ProceduralState.isPlaying = false;
    ProceduralState.lastFrameTs = 0;
    const playBtnText = document.getElementById('procDynPlayBtnText');
    const playBtnIcon = document.getElementById('procDynPlayBtnIcon');
    if (playBtnText) {
      if (ProceduralState.currentTime <= 0.05) {
        playBtnText.textContent = '开始';
      } else {
        playBtnText.textContent = '继续播放';
      }
    }
    if (playBtnIcon) playBtnIcon.textContent = '▶';
  }

  function resetDynamicDemoState(keepOpen = true) {
    stopDynamicPlayback();
    ProceduralState.dynamicDemoOpen = Boolean(keepOpen);
    ProceduralState.dynamicStep = 1;
    ProceduralState.currentTime = 0.0;
    ProceduralState.targetStopTime = 6.5;
    ProceduralState.playbackRate = 1.0;
    ProceduralState.isContinuousMode = false;
    ProceduralState.practiceVisible = true;
    ProceduralState.relatedTypeFilter = 'all';
    ProceduralState.relatedSubTypeFilter = 'all';
    ProceduralState.relatedExpanded = false;
    ProceduralState.expandedAnalysisIds = [];
    ProceduralState.prac1SelectedKey = null;
    ProceduralState.prac2InputX = '';
    ProceduralState.prac2InputMin = '';
    ProceduralState.prac2Submitted = false;
  }

  function captureCurrentDetailSnapshot() {
    if (!ProceduralState.selectedProcedureId) return null;
    const inputXEl = document.getElementById('prac2InputX');
    const inputMinEl = document.getElementById('prac2InputMin');
    return {
      procedureId: ProceduralState.selectedProcedureId,
      scrollY: typeof window.scrollY === 'number' ? window.scrollY : (window.pageYOffset || 0),
      dynamicDemoOpen: true,
      dynamicStep: ProceduralState.dynamicStep || 1,
      currentTime: Number(ProceduralState.currentTime || 0.0),
      targetStopTime: Number(ProceduralState.targetStopTime || 6.5),
      playbackRate: Number(ProceduralState.playbackRate || 1.0),
      isContinuousMode: Boolean(ProceduralState.isContinuousMode),
      practiceVisible: true,
      relatedTypeFilter: ProceduralState.relatedTypeFilter || 'all',
      relatedExpanded: Boolean(ProceduralState.relatedExpanded),
      expandedAnalysisIds: Array.isArray(ProceduralState.expandedAnalysisIds)
        ? [...ProceduralState.expandedAnalysisIds]
        : [],
      prac1SelectedKey: ProceduralState.prac1SelectedKey || null,
      prac2InputX: inputXEl ? inputXEl.value : (ProceduralState.prac2InputX || ''),
      prac2InputMin: inputMinEl ? inputMinEl.value : (ProceduralState.prac2InputMin || ''),
      prac2Submitted: Boolean(ProceduralState.prac2Submitted)
    };
  }

  function pushDetailHistorySnapshot(snapshot, targetProcedureId) {
    if (!snapshot || !snapshot.procedureId) return;
    if (snapshot.procedureId === targetProcedureId) return;
    const stack = ProceduralState.detailHistoryStack;
    const existingTargetIdx = stack.findIndex(item => item.procedureId === targetProcedureId);
    if (existingTargetIdx !== -1) {
      stack.length = existingTargetIdx;
    }
    if (stack.length > 0 && stack[stack.length - 1].procedureId === snapshot.procedureId) {
      stack[stack.length - 1] = snapshot;
    } else {
      stack.push(snapshot);
    }
    if (stack.length > 20) {
      stack.shift();
    }
  }

  // 页面隐藏或切换标签页时自动暂停 60fps 时间轴
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && ProceduralState.isPlaying) {
      stopDynamicPlayback();
    }
  });

  window.addEventListener('resize', () => {
    if (ProceduralState.dynamicDemoOpen && typeof ProceduralState.activeTimelineRenderFn === 'function') {
      ProceduralState.activeTimelineRenderFn(ProceduralState.currentTime);
    }
  });

  ['navBankBtn', 'navGraphBtn', 'navPaperBtn', 'mobileNavBank', 'mobileNavGraph', 'mobileNavPaper'].forEach(btnId => {
    document.getElementById(btnId)?.addEventListener('click', () => {
      stopDynamicPlayback();
    });
  });

  // =========================================================================
  // 原题侧边抽屉（Drawer）与悬浮返回顶部按钮（延迟单例挂载到 body）
  // =========================================================================
  function ensureQuestionDrawerDom() {
    if (document.getElementById('procQuestionDrawer')) return;
    const wrapper = document.createElement('div');
    wrapper.id = 'procQuestionDrawerRoot';
    wrapper.className = 'no-print';
    wrapper.innerHTML = `
      <div id="procQuestionDrawerOverlay" class="fixed inset-0 bg-slate-900/45 z-50 hidden transition-opacity"></div>
      <aside id="procQuestionDrawer" class="fixed top-0 right-0 bottom-0 w-full sm:max-w-xl bg-white z-50 border-l border-black/10 shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col">
        <div class="px-5 py-3.5 border-b border-black/10 bg-[#F2F7FF] flex items-center justify-between gap-2 shrink-0">
          <div class="flex items-center gap-2 min-w-0">
            <span class="px-2 py-0.5 rounded bg-[#0071E3] text-white text-xs font-bold shrink-0">原题预览</span>
            <h3 id="procDrawerTitle" class="text-sm font-bold text-[#1D1D1F] truncate">题目详情与解析</h3>
          </div>
          <button type="button" id="btnProcCloseQuestionDrawer" class="p-1.5 rounded-lg text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-white/80 transition" aria-label="关闭原题抽屉" title="关闭 (Esc)">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div id="procDrawerBody" class="flex-1 overflow-y-auto p-5 space-y-4"></div>
        <div id="procDrawerFooter" class="px-5 py-3.5 border-t border-black/10 bg-[#F5F5F7] flex flex-wrap items-center justify-between gap-2 shrink-0"></div>
      </aside>
      <button type="button" id="btnProcScrollTop" class="hidden fixed bottom-6 right-6 z-30 px-3 py-2 rounded-full bg-white border border-black/10 shadow-md text-xs font-bold text-[#0071E3] hover:bg-[#F2F7FF] hover:border-[#C7E0FF] transition flex items-center gap-1" title="返回顶部">
        <span>↑</span>
        <span>顶部</span>
      </button>
    `;
    document.body.appendChild(wrapper);

    document.getElementById('procQuestionDrawerOverlay')?.addEventListener('click', () => ProceduralView.closeQuestionDrawer());
    document.getElementById('btnProcCloseQuestionDrawer')?.addEventListener('click', () => ProceduralView.closeQuestionDrawer());
    document.getElementById('btnProcScrollTop')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (document.getElementById('spProcDemoOverlayHost')) {
          e.preventDefault();
          e.stopPropagation();
          ProceduralView.closeFullscreenDemoOverlay();
          return;
        }
        const wbStage = document.getElementById('procWhiteboardStage');
        if (wbStage && wbStage.classList.contains('is-fullscreen')) {
          wbStage.classList.remove('is-fullscreen');
          document.body.style.overflow = '';
          const fsText = document.getElementById('procWbFullscreenText');
          if (fsText) fsText.textContent = '全屏投屏';
          if (typeof ProceduralState.activeTimelineRenderFn === 'function') {
            requestAnimationFrame(() => ProceduralState.activeTimelineRenderFn(ProceduralState.currentTime));
          }
          return;
        }
        const drawer = document.getElementById('procQuestionDrawer');
        if (drawer && !drawer.classList.contains('translate-x-full')) {
          ProceduralView.closeQuestionDrawer();
        }
        ProceduralView.closeMobileSidebar();
        return;
      }

      // 仅在程序性知识视图或投屏内嵌动态演示浮层且未聚焦输入框时响应白板快捷键
      const overlayHost = document.getElementById('spProcDemoOverlayHost');
      const isProcView = Boolean(overlayHost) || !document.getElementById('viewProceduralKnowledge')?.classList.contains('hidden');
      if (!isProcView) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const scopeRoot = overlayHost || document;
      if (e.code === 'Space') {
        const playBtn = scopeRoot.querySelector('#btnProcDynPlayPause');
        if (playBtn) {
          e.preventDefault();
          playBtn.click();
        }
      } else if (e.key === 'ArrowLeft') {
        const prevBtn = scopeRoot.querySelector('#btnProcDynPrev');
        if (prevBtn && !prevBtn.disabled) {
          e.preventDefault();
          prevBtn.click();
        }
      } else if (e.key === 'ArrowRight') {
        const nextBtn = scopeRoot.querySelector('#btnProcDynNext');
        if (nextBtn && !nextBtn.disabled) {
          e.preventDefault();
          nextBtn.click();
        }
      } else if (e.key === 'r' || e.key === 'R') {
        const replayBtn = scopeRoot.querySelector('#btnProcDynReplayStep');
        if (replayBtn) {
          e.preventDefault();
          replayBtn.click();
        }
      }
    });

    window.addEventListener('scroll', () => {
      const topBtn = document.getElementById('btnProcScrollTop');
      if (!topBtn) return;
      const isProcView = !document.getElementById('viewProceduralKnowledge')?.classList.contains('hidden');
      const show = isProcView && (window.scrollY || window.pageYOffset || 0) > 400;
      topBtn.classList.toggle('hidden', !show);
    }, { passive: true });
  }

  const ProceduralView = {
    init(options = {}) {
      ensureQuestionDrawerDom();
      this.bindSidebarEvents();
      this.bindHashRouting();
      const initialId = resolveInitialProcedureId();
      if (initialId) {
        ProceduralState.selectedProcedureId = initialId;
        ProceduralState.subView = 'detail';
        ProceduralState.dynamicDemoOpen = true;
      }
      if (!options || !options.skipInitialRender) {
        this.render();
      }
    },

    bindHashRouting() {
      if (window.__procHashBound) return;
      window.__procHashBound = true;
      window.addEventListener('hashchange', () => {
        if (ProceduralState._suppressHashChange) return;
        const hashInfo = parseProceduralHash();
        if (!hashInfo) return;
        const curSub = isPhyProcMode() ? 'physics' : 'math';
        if (hashInfo.subject && hashInfo.subject !== curSub) return;
        const targetId = (hashInfo.procedureId && getPublishedProcedureById(hashInfo.procedureId))
          ? hashInfo.procedureId
          : resolveInitialProcedureId();
        if (!targetId) return;

        if (typeof switchView === 'function' && window.state && window.state.currentView !== 'procedural') {
          ProceduralState.selectedProcedureId = targetId;
          ProceduralState.suspendedDetailSnapshot = null;
          switchView('procedural');
          return;
        }
        if (targetId !== ProceduralState.selectedProcedureId) {
          this.openDetail(targetId, true, { recordHistory: false, skipHashSync: true });
        }
      });
    },

    openMobileSidebar() {
      const panel = document.getElementById('procSidebarPanel');
      const overlay = document.getElementById('procSidebarDrawerOverlay');
      if (panel) panel.classList.add('is-mobile-open');
      if (overlay) overlay.classList.remove('hidden');
    },

    closeMobileSidebar() {
      const panel = document.getElementById('procSidebarPanel');
      const overlay = document.getElementById('procSidebarDrawerOverlay');
      if (panel) panel.classList.remove('is-mobile-open');
      if (overlay) overlay.classList.add('hidden');
    },

    bindSidebarEvents() {
      const searchInput = document.getElementById('procSearchInput');
      const clearBtn = document.getElementById('btnProcClearSearch');

      const syncClearBtn = () => {
        if (!clearBtn || !searchInput) return;
        clearBtn.classList.toggle('hidden', !searchInput.value);
      };

      if (searchInput && !searchInput.dataset.bound) {
        searchInput.dataset.bound = '1';
        let timer = null;
        searchInput.addEventListener('input', (e) => {
          syncClearBtn();
          clearTimeout(timer);
          timer = setTimeout(() => {
            ProceduralState.searchKeyword = e.target.value.trim();
            this.renderSidebar();
          }, 150);
        });
      }

      if (clearBtn && !clearBtn.dataset.bound) {
        clearBtn.dataset.bound = '1';
        clearBtn.addEventListener('click', () => {
          ProceduralState.searchKeyword = '';
          if (searchInput) {
            searchInput.value = '';
            searchInput.focus();
          }
          syncClearBtn();
          this.renderSidebar();
        });
      }

      const gradePills = document.getElementById('procGradePills');
      if (gradePills && !gradePills.dataset.bound) {
        gradePills.dataset.bound = '1';
        gradePills.querySelectorAll('.proc-grade-pill').forEach(btn => {
          btn.addEventListener('click', () => {
            ProceduralState.gradeFilter = btn.getAttribute('data-grade') || 'all';
            ProceduralState.chapterFilter = 'all';
            gradePills.querySelectorAll('.proc-grade-pill').forEach(b => {
              b.classList.toggle('is-active', (b.getAttribute('data-grade') || 'all') === ProceduralState.gradeFilter);
            });
            this.renderSidebar();
          });
        });
      }

      document.getElementById('btnProcMobileDrawerOpen')?.addEventListener('click', () => this.openMobileSidebar());
      document.getElementById('btnProcMobileDrawerClose')?.addEventListener('click', () => this.closeMobileSidebar());
      document.getElementById('procSidebarDrawerOverlay')?.addEventListener('click', () => this.closeMobileSidebar());
    },

    onSubjectChange(subject) {
      stopDynamicPlayback();
      _graphNodeOrderCache = null;
      _catalogProcMapCache = null;
      _publishedColsCache = null;
      _publishedColsCacheKey = null;
      this._lastSidebarSignature = '';
      ProceduralState.detailHistoryStack = [];
      ProceduralState.suspendedDetailSnapshot = null;
      ProceduralState.relatedTypeFilter = 'all';
      ProceduralState.relatedSubTypeFilter = 'all';
      ProceduralState.relatedExpanded = false;
      ProceduralState.expandedAnalysisIds = [];
      if (subject === 'physics' && (ProceduralState.gradeFilter === '六年级' || ProceduralState.gradeFilter === '七年级')) {
        ProceduralState.gradeFilter = 'all';
      }
      document.querySelectorAll('#procGradePills .proc-grade-pill').forEach(b => {
        b.classList.toggle('is-active', (b.getAttribute('data-grade') || 'all') === ProceduralState.gradeFilter);
      });
      ProceduralState.selectedProcedureId = resolveInitialProcedureId();
    },

    resetFilters() {
      ProceduralState.searchKeyword = '';
      ProceduralState.gradeFilter = 'all';
      ProceduralState.subjectFilter = 'all';
      ProceduralState.chapterFilter = 'all';
      const searchInput = document.getElementById('procSearchInput');
      const clearBtn = document.getElementById('btnProcClearSearch');
      if (searchInput) searchInput.value = '';
      if (clearBtn) clearBtn.classList.add('hidden');
      document.querySelectorAll('#procGradePills .proc-grade-pill').forEach(b => {
        b.classList.toggle('is-active', b.getAttribute('data-grade') === 'all');
      });
      this.renderSidebar();
    },

    openHome(chapter = undefined) {
      // 兼容旧调用：定位到该章节第 1 个知识点并直达工作台
      const allCols = getPublishedCollections();
      if (chapter && chapter !== 'all') {
        const match = allCols.find(c => c.procedure.chapter === chapter);
        if (match) {
          this.openDetail(match.procedure.id, true, { clearHistory: false });
          return;
        }
      }
      const fallbackId = resolveInitialProcedureId();
      if (fallbackId) this.openDetail(fallbackId, true, { clearHistory: false });
    },

    openDetail(procedureId, autoOpenDemo = true, options = {}) {
      const proc = getPublishedProcedureById(procedureId);
      if (!proc) return;
      const { recordHistory = false, clearHistory = false, skipHashSync = false, keepScroll = false } = options;

      if (clearHistory) {
        ProceduralState.detailHistoryStack = [];
      } else if (
        recordHistory &&
        ProceduralState.selectedProcedureId &&
        ProceduralState.selectedProcedureId !== procedureId
      ) {
        const snap = captureCurrentDetailSnapshot();
        pushDetailHistorySnapshot(snap, procedureId);
      }

      ProceduralState.suspendedDetailSnapshot = null;
      resetDynamicDemoState(true);
      ProceduralState.selectedProcedureId = procedureId;
      ProceduralState.subView = 'detail';
      saveLastProcedureId(procedureId);
      if (!skipHashSync) {
        syncHashToProcedure(procedureId);
      }
      this.closeQuestionDrawer();
      this.render();
      if (!keepScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },

    restoreDetailSnapshot(snapshot) {
      if (!snapshot || !snapshot.procedureId) return false;
      const proc = getPublishedProcedureById(snapshot.procedureId);
      if (!proc) return false;

      stopDynamicPlayback();
      ProceduralState.selectedProcedureId = snapshot.procedureId;
      ProceduralState.subView = 'detail';
      ProceduralState.dynamicDemoOpen = true;
      ProceduralState.dynamicStep = snapshot.dynamicStep || 1;
      ProceduralState.currentTime = Number(snapshot.currentTime || 0.0);
      ProceduralState.targetStopTime = Number(snapshot.targetStopTime || 6.5);
      ProceduralState.playbackRate = Number(snapshot.playbackRate || 1.0);
      ProceduralState.isContinuousMode = Boolean(snapshot.isContinuousMode);
      ProceduralState.isPlaying = false;
      ProceduralState.practiceVisible = true;
      ProceduralState.relatedTypeFilter = snapshot.relatedTypeFilter || 'all';
      ProceduralState.relatedExpanded = Boolean(snapshot.relatedExpanded);
      ProceduralState.expandedAnalysisIds = Array.isArray(snapshot.expandedAnalysisIds)
        ? [...snapshot.expandedAnalysisIds]
        : [];
      ProceduralState.prac1SelectedKey = snapshot.prac1SelectedKey || null;
      ProceduralState.prac2InputX = snapshot.prac2InputX || '';
      ProceduralState.prac2InputMin = snapshot.prac2InputMin || '';
      ProceduralState.prac2Submitted = Boolean(snapshot.prac2Submitted);

      saveLastProcedureId(snapshot.procedureId);
      syncHashToProcedure(snapshot.procedureId);
      this.render();

      const detailContainer = document.getElementById('procDetailSection');
      if (detailContainer) {
        if (ProceduralState.expandedAnalysisIds.length > 0) {
          ProceduralState.expandedAnalysisIds.forEach(qid => {
            const panel = document.getElementById(`proc_q_analysis_${qid}`);
            const btn = detailContainer.querySelector(`.btn-proc-toggle-analysis[data-id="${qid}"]`);
            const txt = btn?.querySelector('.analysis-btn-text');
            if (panel) panel.classList.remove('hidden');
            if (txt) txt.textContent = '收起答案';
          });
        }

        if (ProceduralState.prac1SelectedKey) {
          const optBtn = detailContainer.querySelector(`.prac1-opt-btn[data-opt-key="${ProceduralState.prac1SelectedKey}"]`);
          if (optBtn) optBtn.click();
        }
        const inputXEl = detailContainer.querySelector('#prac2InputX');
        const inputMinEl = detailContainer.querySelector('#prac2InputMin');
        if (inputXEl && ProceduralState.prac2InputX !== '') inputXEl.value = ProceduralState.prac2InputX;
        if (inputMinEl && ProceduralState.prac2InputMin !== '') inputMinEl.value = ProceduralState.prac2InputMin;
        if (ProceduralState.prac2Submitted) {
          const submitBtn = detailContainer.querySelector('#btnPrac2Submit');
          if (submitBtn) submitBtn.click();
        }
      }

      const syncWhiteboardAndScroll = () => {
        if (typeof ProceduralState.activeTimelineRenderFn === 'function') {
          ProceduralState.activeTimelineRenderFn(ProceduralState.currentTime);
          const playBtnText = document.getElementById('procDynPlayBtnText');
          const playBtnIcon = document.getElementById('procDynPlayBtnIcon');
          if (playBtnText) {
            playBtnText.textContent = ProceduralState.currentTime > 0.05 ? '继续播放' : '开始';
          }
          if (playBtnIcon) {
            playBtnIcon.textContent = '▶';
          }
        }
        const targetScrollY = Math.max(0, Number(snapshot.scrollY || 0));
        window.scrollTo({ top: targetScrollY, behavior: 'auto' });
      };

      syncWhiteboardAndScroll();
      requestAnimationFrame(syncWhiteboardAndScroll);
      return true;
    },

    goBackDetail() {
      if (!Array.isArray(ProceduralState.detailHistoryStack) || ProceduralState.detailHistoryStack.length === 0) {
        return false;
      }
      const prevSnapshot = ProceduralState.detailHistoryStack.pop();
      ProceduralState.suspendedDetailSnapshot = null;
      return this.restoreDetailSnapshot(prevSnapshot);
    },

    suspendCurrentDetailState() {
      if (ProceduralState.selectedProcedureId) {
        stopDynamicPlayback();
        ProceduralState.suspendedDetailSnapshot = captureCurrentDetailSnapshot();
      }
    },

    hasSuspendedDetailSnapshot() {
      return Boolean(ProceduralState.suspendedDetailSnapshot && ProceduralState.suspendedDetailSnapshot.procedureId);
    },

    resumeSuspendedDetail() {
      if (!this.hasSuspendedDetailSnapshot()) return false;
      const snap = ProceduralState.suspendedDetailSnapshot;
      ProceduralState.suspendedDetailSnapshot = null;
      return this.restoreDetailSnapshot(snap);
    },

    openDetailFromExternal(procedureId) {
      const proc = getPublishedProcedureById(procedureId);
      if (!proc) return;

      if (this.hasSuspendedDetailSnapshot()) {
        const snap = ProceduralState.suspendedDetailSnapshot;
        if (snap.procedureId === procedureId) {
          if (typeof switchView === 'function' && window.state && window.state.currentView !== 'procedural') {
            switchView('procedural');
          } else {
            this.resumeSuspendedDetail();
          }
          return;
        }
        ProceduralState.suspendedDetailSnapshot = null;
        pushDetailHistorySnapshot(snap, procedureId);
      } else if (
        ProceduralState.selectedProcedureId &&
        ProceduralState.selectedProcedureId !== procedureId
      ) {
        pushDetailHistorySnapshot(captureCurrentDetailSnapshot(), procedureId);
      }

      if (typeof switchView === 'function' && window.state && window.state.currentView !== 'procedural') {
        ProceduralState.selectedProcedureId = procedureId;
        switchView('procedural');
      }
      this.openDetail(procedureId, true, { recordHistory: false, clearHistory: false });
    },

    openQuestionDrawer(questionId) {
      ensureQuestionDrawerDom();
      const q = (window.QUESTION_BANK || []).find(item => item.id === questionId);
      if (!q) return;
      ProceduralState.previewQuestionId = questionId;

      const drawer = document.getElementById('procQuestionDrawer');
      const overlay = document.getElementById('procQuestionDrawerOverlay');
      const titleEl = document.getElementById('procDrawerTitle');
      const bodyEl = document.getElementById('procDrawerBody');
      const footerEl = document.getElementById('procDrawerFooter');
      if (!drawer || !overlay || !bodyEl || !footerEl) return;

      const isSelected = state.selectedIds.has(q.id);
      const diffColor = typeof getDifficultyBadgeClass === 'function' ? getDifficultyBadgeClass(q.difficulty) : 'q-meta-diff';
      const curCol = window.ProceduralKnowledgeService?.getQuestionCollectionByProcedure(ProceduralState.selectedProcedureId);
      const matchedRelItem = (curCol?.items || []).find(it => it.question && it.question.id === q.id);
      const drawerPartBadgeHtml = matchedRelItem?.partId
        ? `<span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold">聚焦第 ${escapeHtml(matchedRelItem.partId)} 问</span>`
        : '';
      const drawerOpSummaryHtml = matchedRelItem?.operationSummary
        ? `<div class="p-3 rounded-lg bg-[#F2F7FF] border border-[#C7E0FF] text-xs text-[#005BB5] leading-relaxed"><span class="font-bold text-[#0071E3] mr-1">操作拆解：</span>${renderMathText(matchedRelItem.operationSummary)}</div>`
        : '';
      const optionsHtml = (q.options && q.options.length > 0) ? `
        <div class="q-options-grid ${typeof getQuestionOptionsGridClass === 'function' ? getQuestionOptionsGridClass(q.options) : 'is-cols-2'} grid gap-x-4 gap-y-2 mt-3 text-sm text-[#1D1D1F]">
          ${q.options.map(opt => `<div class="answer-option ${typeof getOptionLayoutClass === 'function' ? getOptionLayoutClass(opt) : ''}">${renderMathText(opt)}</div>`).join('')}
        </div>
      ` : '';
      const imgHtml = q.image ? `<div class="my-2"><img src="${q.image}" class="max-h-52 max-w-full h-auto rounded object-contain border border-black/5"></div>` : '';

      if (titleEl) {
        titleEl.textContent = `${q.chapter || ''} · ${q.typeName || '原题'}`;
      }

      bodyEl.innerHTML = `
        <div id="procDrawerCaptureCard" class="space-y-4 bg-white rounded-xl">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="q-meta-chapter">${escapeHtml(q.chapter)}</span>
            ${drawerPartBadgeHtml}
            <span class="q-meta-type">${escapeHtml(q.typeName)}</span>
            <span class="${diffColor}">${escapeHtml(q.difficulty)}</span>
            <span class="text-[#6E6E73]">编号：${escapeHtml(q.id)}</span>
          </div>

          ${(window.GraphData ? window.GraphData.getDisplayKnowledgeName(q) : q.knowledge) ? `
            <div class="text-xs text-[#6E6E73] bg-[#F5F5F7] px-3 py-2 rounded-lg border border-black/5">
              <span class="font-semibold text-[#6E6E73]">考点：</span>${escapeHtml(window.GraphData ? window.GraphData.getDisplayKnowledgeName(q) : q.knowledge)}
            </div>
          ` : ''}

          <div class="p-4 rounded-xl bg-white border border-black/10 text-sm leading-relaxed text-[#1D1D1F] space-y-2">
            <div class="q-stem-content">${renderMathText(q.stem)}</div>
            ${imgHtml}
            ${optionsHtml}
          </div>

          <div class="q-analysis-panel text-sm space-y-2">
            ${drawerOpSummaryHtml}
            ${typeof window.renderQuestionAnalysisBoxHtml === 'function' ? window.renderQuestionAnalysisBoxHtml(q) : `
              <div class="flex items-baseline gap-2 font-bold text-[#1D1D1F]">
                <span class="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0"></span>
                <span class="whitespace-nowrap shrink-0">参考答案：</span>
                <span class="text-[#0071E3] font-semibold text-sm">${renderMathText(q.answer)}</span>
              </div>
              ${q.analysis ? `<div class="text-[#6E6E73]"><b class="text-[#1D1D1F]">【分析】</b>${renderMathText(q.analysis)}</div>` : ''}
              ${q.detail && q.detail !== '略' ? `<div class="text-[#1D1D1F] pt-1.5 border-t border-black/10 leading-relaxed"><b class="text-[#1D1D1F]">【详解】</b>${renderMathText(q.detail)}</div>` : ''}
            `}
          </div>
        </div>
      `;

      footerEl.innerHTML = `
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" id="btnProcDrawerLocateBank" class="btn-secondary px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5">
            <span>在题库中定位 &rarr;</span>
          </button>
          <button type="button" id="btnProcDrawerScreenshot" class="btn-secondary px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5 text-[#0071E3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"></path></svg>
            <span class="screenshot-btn-text">截图</span>
          </button>
        </div>
        <button type="button" id="btnProcDrawerToggleCart" class="btn-toggle-cart ${isSelected ? 'is-remove' : ''} px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5">
          ${isSelected ? `
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            <span>已加入试题篮</span>
          ` : `
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            <span>加入试题篮</span>
          `}
        </button>
      `;

      footerEl.querySelector('#btnProcDrawerLocateBank')?.addEventListener('click', () => {
        this.closeQuestionDrawer();
        this.openQuestionInBankDetail(q.id, q.chapter);
      });

      footerEl.querySelector('#btnProcDrawerScreenshot')?.addEventListener('click', (e) => {
        const captureCard = document.getElementById('procDrawerCaptureCard');
        const btn = e.currentTarget;
        if (captureCard && typeof window.captureElementScreenshot === 'function') {
          window.captureElementScreenshot(captureCard, btn, {
            label: `原题 ${q.id}`,
            modeLabel: '（含答案解析）',
            fileName: `原题_${q.id}_含解析.png`,
            padding: '16px 20px',
            backgroundColor: '#ffffff'
          });
        }
      });

      footerEl.querySelector('#btnProcDrawerToggleCart')?.addEventListener('click', () => {
        if (typeof toggleCartItem === 'function') toggleCartItem(q.id);
        this.openQuestionDrawer(q.id);
        this.renderRelatedQuestionsBlock();
      });

      overlay.classList.remove('hidden');
      drawer.classList.remove('translate-x-full');
      if (typeof renderMath === 'function') renderMath(bodyEl);
    },

    closeQuestionDrawer() {
      const drawer = document.getElementById('procQuestionDrawer');
      const overlay = document.getElementById('procQuestionDrawerOverlay');
      if (drawer) drawer.classList.add('translate-x-full');
      if (overlay) overlay.classList.add('hidden');
      ProceduralState.previewQuestionId = null;
    },

    openQuestionInBankDetail(questionId, chapter) {
      this.suspendCurrentDetailState();
      if (typeof switchView === 'function') {
        switchView('bank');
      }
      state.chapterFilter = chapter || 'all';
      state.typeFilter = 'all';
      state.diffFilter = 'all';
      state.searchKeyword = '';
      state.currentPage = 1;

      const pool = (window.QUESTION_BANK || []).filter(q => state.chapterFilter === 'all' ? true : q.chapter === state.chapterFilter);
      const qIdx = pool.findIndex(q => q.id === questionId);
      const pageSize = state.pageSize || 15;
      if (qIdx >= 0) {
        state.currentPage = Math.floor(qIdx / pageSize) + 1;
      }

      if (typeof syncUiToState === 'function') syncUiToState();
      if (typeof saveUiPreferences === 'function') saveUiPreferences();
      if (typeof renderQuestionList === 'function') renderQuestionList();

      setTimeout(() => {
        const card = document.querySelector(`#questionList .question-card[data-id="${questionId}"]`);
        if (card) {
          const panel = document.getElementById(`analysis_${questionId}`);
          const toggleBtn = card.querySelector('.btn-toggle-analysis');
          if (panel && panel.classList.contains('hidden') && toggleBtn) {
            toggleBtn.click();
          }
          card.classList.add('ring-2', 'ring-[#0071E3]');
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => card.classList.remove('ring-2', 'ring-[#0071E3]'), 2600);
        }
      }, 80);
    },

    getFilteredCollections() {
      const allCols = getPublishedCollections();
      return allCols.filter(col => {
        const p = col.procedure;
        if (ProceduralState.gradeFilter !== 'all' && p.grade !== ProceduralState.gradeFilter) return false;
        if (ProceduralState.subjectFilter !== 'all' && p.subject !== ProceduralState.subjectFilter) return false;
        if (ProceduralState.searchKeyword) {
          const kw = ProceduralState.searchKeyword.toLowerCase();
          const align = getGraphAlignment(p);
          const catAlign = getCatalogAlignment(p);
          const nameMatch = (p.name || '').toLowerCase().includes(kw);
          const graphMatch = (align.nodeName || '').toLowerCase().includes(kw) || (align.chapterName || '').toLowerCase().includes(kw);
          const catMatch = Boolean(catAlign) && (
            (catAlign.sectionTitle || '').toLowerCase().includes(kw) ||
            (catAlign.sectionCode || '').toLowerCase().includes(kw) ||
            (catAlign.chapterName || '').toLowerCase().includes(kw)
          );
          const descMatch = (p.description || '').toLowerCase().includes(kw);
          const chapMatch = (p.chapter || '').toLowerCase().includes(kw) || (p.chapterGroup || '').toLowerCase().includes(kw);
          const secCodeMatch = extractSectionCode(p.chapter).toLowerCase().includes(kw);
          const stepMatch = Array.isArray(p.steps) && p.steps.some(st =>
            (st.title || '').toLowerCase().includes(kw) ||
            (st.description || '').toLowerCase().includes(kw)
          );
          if (!nameMatch && !graphMatch && !catMatch && !descMatch && !chapMatch && !secCodeMatch && !stepMatch) return false;
        }
        return true;
      });
    },

    render() {
      const detailContainer = document.getElementById('procDetailSection');
      if (!detailContainer) return;

      if (!ProceduralState.selectedProcedureId || !getPublishedProcedureById(ProceduralState.selectedProcedureId)) {
        ProceduralState.selectedProcedureId = resolveInitialProcedureId();
      }
      if (ProceduralState.selectedProcedureId) {
        saveLastProcedureId(ProceduralState.selectedProcedureId);
        syncHashToProcedure(ProceduralState.selectedProcedureId);
      }

      this.renderSidebar();
      this.renderDetailView(detailContainer);

      if (typeof renderMath === 'function') {
        renderMath(detailContainer);
      }
    },

    // =========================================================================
    // 左侧章节目录（与共享 curriculum-catalog.js 教材标准小节目录 100% 对齐）
    // =========================================================================
    _lastSidebarSignature: '',

    renderSidebar() {
      const chapterNavEl = document.getElementById('procChapterSidebar');
      const totalBadgeEl = document.getElementById('procSidebarTotalBadge');
      const mobileBadgeEl = document.getElementById('procMobileActiveSectionBadge');
      if (!chapterNavEl) return;

      const currentProc = getPublishedProcedureById(ProceduralState.selectedProcedureId);
      const currentCat = currentProc ? getCatalogAlignment(currentProc) : null;
      const currentSectionId = currentCat ? currentCat.sectionId : '';
      if (mobileBadgeEl && currentCat) {
        mobileBadgeEl.textContent = currentCat.sectionTitle || currentProc.name;
      }

      const filteredCols = this.getFilteredCollections();
      if (totalBadgeEl) {
        const uniqueSections = new Set(filteredCols.map(c => getCatalogAlignment(c.procedure).sectionId));
        totalBadgeEl.textContent = `${uniqueSections.size} 节`;
      }

      // 性能优化：学科、年级、搜索词均未变化且目录 DOM 已构建时，原地切换高亮，零重建！
      const sig = `${isPhyProcMode() ? 'phy' : 'math'}|${ProceduralState.gradeFilter || 'all'}|${ProceduralState.searchKeyword || ''}|${filteredCols.length}`;
      if (this._lastSidebarSignature === sig && chapterNavEl.querySelector('.proc-sec-btn')) {
        let activeBtn = null;
        chapterNavEl.querySelectorAll('.proc-sec-btn').forEach((btn) => {
          const isAct = btn.getAttribute('data-proc-section') === currentSectionId;
          btn.classList.toggle('is-active', isAct);
          if (isAct) activeBtn = btn;
        });
        if (activeBtn) {
          let parent = activeBtn.parentElement;
          while (parent && parent !== chapterNavEl) {
            if (parent.tagName === 'DETAILS') parent.open = true;
            parent = parent.parentElement;
          }
          requestAnimationFrame(() => {
            activeBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          });
        }
        return;
      }
      this._lastSidebarSignature = sig;

      if (filteredCols.length === 0) {
        chapterNavEl.innerHTML = `
          <div class="py-10 px-3 text-center space-y-3">
            <p class="text-xs text-[#6E6E73] leading-relaxed">未找到匹配的章节或知识点，请调整年级或搜索词。</p>
            <button type="button" id="btnProcResetFilters" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0071E3]">
              重置全部筛选
            </button>
          </div>
        `;
        chapterNavEl.querySelector('#btnProcResetFilters')?.addEventListener('click', () => this.resetFilters());
        return;
      }

      const gradeDisplayMap = {
        '六年级': { title: '六年级' },
        '七年级': { title: '初一' },
        '八年级': { title: '初二' },
        '九年级': { title: '初三' }
      };
      const gradeOrder = ['六年级', '七年级', '八年级', '九年级'];

      const byGrade = new Map();
      filteredCols.forEach(c => {
        const g = c.procedure.grade || '九年级';
        if (!byGrade.has(g)) byGrade.set(g, []);
        byGrade.get(g).push(c);
      });

      const isSearching = Boolean(ProceduralState.searchKeyword);

      const gradeCardsHtml = gradeOrder
        .filter(g => byGrade.has(g))
        .map(g => {
          const gCols = byGrade.get(g);
          const gMeta = gradeDisplayMap[g] || { title: g };
          const byChapter = new Map();
          gCols.forEach(c => {
            const cat = getCatalogAlignment(c.procedure);
            const chKey = cat.chapterName;
            if (!byChapter.has(chKey)) {
              byChapter.set(chKey, {
                name: chKey,
                order: cat.chapterOrder,
                semester: cat.semester,
                sections: new Map()
              });
            }
            const chObj = byChapter.get(chKey);
            if (!chObj.sections.has(cat.sectionId)) {
              chObj.sections.set(cat.sectionId, {
                id: cat.sectionId,
                title: cat.sectionTitle,
                order: cat.sectionOrder,
                procs: []
              });
            }
            chObj.sections.get(cat.sectionId).procs.push({
              proc: c.procedure,
              inSecOrder: cat.procOrderInSection
            });
          });

          const orderedChapters = Array.from(byChapter.values()).sort((a, b) => a.order - b.order);
          const gradeHasActive = gCols.some(c => getCatalogAlignment(c.procedure).sectionId === currentSectionId);
          const defaultOpenGrade = isPhyProcMode() ? '八年级' : '七年级';
          const shouldOpenGrade = isSearching || ProceduralState.gradeFilter !== 'all' || gradeHasActive || g === defaultOpenGrade;

          const groupCardsHtml = orderedChapters.map(chObj => {
            const orderedSections = Array.from(chObj.sections.values()).sort((a, b) => a.order - b.order);
            const groupHasActive = orderedSections.some(sec => sec.id === currentSectionId);
            const shouldOpenGroup = isSearching || groupHasActive || ProceduralState.gradeFilter !== 'all';

            return `
              <details class="nav-chapter-group-card" ${shouldOpenGroup ? 'open' : ''}>
                <summary>
                  <span class="min-w-0 flex-1 truncate" title="${escapeHtml(chObj.name)}">${escapeHtml(chObj.name)}</span>
                  <span class="inline-flex items-center gap-1.5 shrink-0">
                    <span class="nav-chapter-group-badge">${orderedSections.length} 节</span>
                    <svg class="proc-nav-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </span>
                </summary>
                <div class="nav-chapter-group-content">
                  ${orderedSections.map(sec => {
                    sec.procs.sort((a, b) => a.inSecOrder - b.inSecOrder);
                    const active = sec.id === currentSectionId;
                    const firstPid = sec.procs[0]?.proc?.id || '';
                    return `
                      <button type="button" class="proc-sec-btn chapter-tree-btn nav-topic-button ${active ? 'is-active' : ''}" data-proc-section="${escapeHtml(sec.id)}" data-first-pid="${escapeHtml(firstPid)}" title="${escapeHtml(sec.title)}">
                        <span class="nav-topic-label">${escapeHtml(sec.title)}</span>
                        ${sec.procs.length > 1 ? `<span class="nav-topic-count" title="该小节包含 ${sec.procs.length} 个程序性知识">${sec.procs.length}</span>` : ''}
                      </button>
                    `;
                  }).join('')}
                </div>
              </details>
            `;
          }).join('');

          const gradeSectionCount = orderedChapters.reduce((sum, ch) => sum + ch.sections.size, 0);
          return `
            <details class="nav-grade-card" ${shouldOpenGrade ? 'open' : ''}>
              <summary>
                <span class="inline-flex items-center gap-1.5 min-w-0">
                  <svg class="proc-nav-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                  <span class="truncate">${escapeHtml(gMeta.title)}</span>
                </span>
                <span class="proc-nav-count-badge shrink-0">${gradeSectionCount} 节</span>
              </summary>
              <div class="nav-grade-content">
                ${groupCardsHtml}
              </div>
            </details>
          `;
        }).join('');

      chapterNavEl.innerHTML = `<div class="space-y-3">${gradeCardsHtml}</div>`;

      chapterNavEl.querySelectorAll('.proc-sec-btn').forEach(btn => {
        btn.addEventListener('pointerenter', () => {
          const firstPid = btn.getAttribute('data-first-pid');
          if (firstPid && typeof window.loadProceduralDemoById === 'function') {
            window.loadProceduralDemoById(firstPid);
          }
        }, { passive: true });
        btn.addEventListener('click', () => {
          const firstPid = btn.getAttribute('data-first-pid');
          if (!firstPid) return;
          this.closeMobileSidebar();
          if (firstPid === ProceduralState.selectedProcedureId) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          this.openDetail(firstPid, true, { recordHistory: true });
        });
      });

      // 确保当前激活小节滚动到目录可视区
      const activeBtn = chapterNavEl.querySelector('.proc-sec-btn.is-active');
      if (activeBtn) {
        requestAnimationFrame(() => {
          activeBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        });
      }
    },

    // =========================================================================
    // 60fps 网课级互动演算白板（默认直接展开，含单步精准停止与防重叠排版）
    // =========================================================================
    buildDiagramOverlayHtml(overlay) {
      if (!overlay || !overlay.imageSrc) return '';
      const strokes = Array.isArray(overlay.strokes) ? overlay.strokes : [];
      const svgParts = [];
      const labelParts = [];

      strokes.forEach((s) => {
        if (!s || !s.kind) return;
        const appearAt = Number(s.appearAt || 0);
        const dur = Number(s.dur || 0.5);
        const color = escapeHtml(s.color || '#EF4444');

        if (s.kind === 'circle') {
          const cx = (Number(s.cx || 0) * 1000).toFixed(1);
          const cy = (Number(s.cy || 0) * 1000).toFixed(1);
          const rxVal = Number(s.rx || 0) * 1000;
          const ryVal = Number(s.ry || 0) * 1000;
          const perim = Math.max(40, Math.PI * (3 * (rxVal + ryVal) - Math.sqrt(Math.max(1, (3 * rxVal + ryVal) * (rxVal + 3 * ryVal)))) + 12);
          const sw = Number(s.width || 8);
          svgParts.push(`<ellipse class="proc-geo-anim" cx="${cx}" cy="${cy}" rx="${rxVal.toFixed(1)}" ry="${ryVal.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" data-appear-at="${appearAt}" data-dur="${dur}" data-dash-len="${perim.toFixed(1)}" style="opacity:0;" />`);
        } else if (s.kind === 'dot') {
          const x = (Number(s.x || 0) * 1000).toFixed(1);
          const y = (Number(s.y || 0) * 1000).toFixed(1);
          const r = Number(s.r || 12);
          svgParts.push(`<circle class="proc-geo-anim" cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#FFFFFF" stroke-width="4" data-appear-at="${appearAt}" data-dur="${dur}" style="opacity:0;" />`);
        } else if (s.kind === 'pen' && Array.isArray(s.points) && s.points.length >= 2) {
          let len = 0;
          const dParts = s.points.map((pt, idx) => {
            const px = Number(pt[0] || 0) * 1000;
            const py = Number(pt[1] || 0) * 1000;
            if (idx > 0) {
              const prev = s.points[idx - 1];
              len += Math.hypot(px - Number(prev[0] || 0) * 1000, py - Number(prev[1] || 0) * 1000);
            }
            return `${idx === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
          });
          const dashLen = Math.max(24, len + 10);
          const sw = Number(s.width || 9);
          svgParts.push(`<path class="proc-geo-anim" d="${dParts.join(' ')}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" data-appear-at="${appearAt}" data-dur="${dur}" data-dash-len="${dashLen.toFixed(1)}" style="opacity:0;" />`);
        } else if (s.kind === 'line' || s.kind === 'dashed') {
          const x1 = Number(s.x1 || 0) * 1000;
          const y1 = Number(s.y1 || 0) * 1000;
          const x2 = Number(s.x2 || 0) * 1000;
          const y2 = Number(s.y2 || 0) * 1000;
          const sw = Number(s.width || 8);
          if (s.kind === 'dashed') {
            svgParts.push(`<line class="proc-geo-anim" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${sw}" stroke-dasharray="18 12" stroke-linecap="round" data-appear-at="${appearAt}" data-dur="${dur}" style="opacity:0;" />`);
          } else {
            const dashLen = Math.max(20, Math.hypot(x2 - x1, y2 - y1) + 8);
            svgParts.push(`<line class="proc-geo-anim" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" data-appear-at="${appearAt}" data-dur="${dur}" data-dash-len="${dashLen.toFixed(1)}" style="opacity:0;" />`);
          }
        } else if (s.kind === 'label' && s.text) {
          const lx = (Number(s.x || 0) * 100).toFixed(2);
          const ly = (Number(s.y || 0) * 100).toFixed(2);
          labelParts.push(`<div class="proc-geo-anim proc-diagram-label" style="left:${lx}%; top:${ly}%; color:${color}; border:1px solid ${color}; opacity:0;" data-appear-at="${appearAt}" data-dur="${dur}">${renderMathText(s.text)}</div>`);
        }
      });

      return `
        <div class="p-3.5 rounded-xl bg-white border border-[#C7E0FF] shadow-sm space-y-2">
          <div class="flex items-center justify-between pb-1.5 border-b border-teal-100">
            <span class="text-xs font-bold text-[#0071E3] inline-flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-[#0071E3]"></span>
              <span>${renderMathText(overlay.title || '原图动态辅助线')}</span>
            </span>
            <span class="px-1.5 py-0.5 rounded bg-[#F2F7FF] text-[#0071E3] text-xs font-bold">原图叠加联动</span>
          </div>
          <div class="proc-diagram-stage">
            <div class="proc-diagram-canvas">
              <img src="${escapeHtml(overlay.imageSrc)}" alt="原题几何图" class="proc-diagram-img">
              <svg class="proc-diagram-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                ${svgParts.join('')}
              </svg>
              <div class="proc-diagram-labels">
                ${labelParts.join('')}
              </div>
            </div>
          </div>
          ${overlay.caption ? `<div class="text-xs text-[#6E6E73] text-center leading-relaxed">${renderMathText(overlay.caption)}</div>` : ''}
        </div>
      `;
    },

    buildDynamicTeachingModuleHtml(demoData) {
      if (!demoData) return '';
      const totalSteps = demoData.steps.length;
      const curStep = ProceduralState.dynamicStep || 1;
      const hasPractices = Boolean(demoData.practices && demoData.practices.practice1 && demoData.practices.practice2);
      const prac1 = hasPractices ? demoData.practices.practice1 : null;
      const prac2 = hasPractices ? demoData.practices.practice2 : null;

      const totalDur = demoData.totalDuration || 30.0;
      const allRows = demoData.boardRows || [];
      const findStepEndAfter = (tVal) => {
        const st = (demoData.steps || []).find(s => tVal >= s.tStart - 0.05 && tVal < s.tEnd - 0.05);
        return st ? st.tEnd : totalDur;
      };

      const boardRowsHtml = allRows.map((row, rIdx) => {
        const nextRowAppear = rIdx + 1 < allRows.length ? allRows[rIdx + 1].appearAt : totalDur;
        const tokensHtml = (row.tokens || []).map((tk, tIdx) => {
          const nextTk = row.tokens[tIdx + 1];
          const stepEnd = findStepEndAfter(tk.appearAt);
          const boundEnd = nextTk
            ? nextTk.appearAt
            : Math.min(nextRowAppear > tk.appearAt + 0.2 ? nextRowAppear : totalDur, stepEnd);
          const maxWin = Math.max(tk.dur || 0.4, boundEnd - tk.appearAt - 0.35);
          return `
            <span class="proc-wb-token" id="proc_tk_${escapeHtml(tk.id)}" data-token-id="${escapeHtml(tk.id)}" data-appear-at="${tk.appearAt}" data-dur="${tk.dur || 0.4}" data-stream-window="${maxWin.toFixed(2)}">
              ${renderStreamUnitsHtml(tk.math, 'board')}
            </span>
          `;
        }).join('');

        return `
          <div class="proc-wb-row ${row.isConclusion ? 'is-row-conclusion' : ''}" id="proc_${escapeHtml(row.rowId)}" data-row-appear="${row.appearAt}" style="opacity:0; pointer-events:none;">
            <div class="proc-wb-row-expr text-base sm:text-[17px] font-semibold text-[#1D1D1F] leading-relaxed flex flex-wrap items-baseline gap-x-0.5">
              ${tokensHtml}
            </div>
            <span class="proc-wb-row-badge px-2 py-0.5 rounded text-xs font-semibold bg-white text-[#6E6E73] border border-black/10">
              ${escapeHtml(row.stepBadge)}
            </span>
          </div>
        `;
      }).join('');

      const scratchpadCardsHtml = (demoData.scratchpadCards || []).map(sp => {
        const spTokens = sp.tokens || [];
        const spTokensHtml = spTokens.map((tk, tIdx) => {
          const nextTk = spTokens[tIdx + 1];
          const boundEnd = nextTk ? nextTk.appearAt : (sp.showEnd || totalDur);
          const maxWin = Math.max(tk.dur || 0.4, boundEnd - tk.appearAt - 0.35);
          return `
            <div class="proc-wb-token block py-0.5 text-sm sm:text-base font-bold text-[#1D1D1F]" id="proc_tk_${escapeHtml(tk.id)}" data-token-id="${escapeHtml(tk.id)}" data-appear-at="${tk.appearAt}" data-dur="${tk.dur || 0.4}" data-stream-window="${maxWin.toFixed(2)}">
              ${renderStreamUnitsHtml(tk.math, 'board')}
            </div>
          `;
        }).join('');

        return `
          <div class="proc-wb-scratchpad-card hidden space-y-2" id="proc_${escapeHtml(sp.id)}" data-show-start="${sp.showStart}" data-show-end="${sp.showEnd}">
            <div class="flex items-center justify-between pb-1.5 border-b border-teal-100">
              <span class="text-xs font-bold text-[#0071E3] inline-flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-[#0071E3]"></span>
                <span>${escapeHtml(sp.title)}</span>
              </span>
              <span class="px-1.5 py-0.5 rounded bg-[#F2F7FF] text-[#0071E3] text-xs font-bold">草稿演算</span>
            </div>
            <div class="space-y-1 pl-1">
              ${spTokensHtml}
            </div>
            <div class="pt-1.5 border-t border-black/5 text-xs text-[#6E6E73] leading-relaxed">
              ${renderMathText(sp.note)}
            </div>
          </div>
        `;
      }).join('');

      const rawSubtitles = (Array.isArray(demoData.subtitles) && demoData.subtitles.length > 0)
        ? demoData.subtitles
        : (Array.isArray(demoData.captions) ? demoData.captions : []);
      const subtitlesHtml = rawSubtitles.map((sub, idx) => `
        <span class="proc-wb-sub-item ${idx === 0 ? 'inline' : 'hidden'}" data-sub-idx="${idx}" data-t-start="${sub.tStart}" data-t-end="${sub.tEnd}" data-focus-token="${escapeHtml(sub.focusToken || '')}">
          ${renderStreamUnitsHtml(sub.text, 'subtitle')}
        </span>
      `).join('');

      const hasDiagramOverlay = Boolean(demoData.diagramOverlay && demoData.diagramOverlay.imageSrc);
      const hasGeoDiagram = Boolean(demoData.geometryDiagram && demoData.geometryDiagram.svgHtml);
      const hasScratchpads = Array.isArray(demoData.scratchpadCards) && demoData.scratchpadCards.length > 0;
      const hasRightPanel = hasDiagramOverlay || hasGeoDiagram || hasScratchpads;
      const idleFormulaHtml = renderMathText(demoData.exampleFormula || demoData.exampleTitle || '');
      const scratchpadHintText = demoData.scratchpadIdleHint || '演算草稿区';

      const stepExplanationsHtml = demoData.steps.map(st => `
        <span class="proc-wb-step-exp ${st.step === curStep ? 'inline' : 'hidden'}" data-exp-step="${st.step}">
          ${renderMathText(st.explanation)}
        </span>
      `).join('');

      return `
        <div id="procDynamicDemoModule" class="proc-demo-stack">
          <!-- 一体化「网课互动演算白板」工作台（步骤条 + 演算画布 + 字幕 + 本步原理 + 控制栏整合为一屏） -->
          <div id="procWhiteboardStage" class="proc-wb-stage proc-wb-grid-bg">
            <svg id="procBoardSvgOverlay" class="proc-wb-svg-overlay" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="procArrowTeal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0071E3"></path>
                </marker>
                <marker id="procArrowAmber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706"></path>
                </marker>
              </defs>
              <g id="procSvgDynamicGroup"></g>
            </svg>

            <div id="procBoardLabelLayer" class="proc-wb-label-layer"></div>
            <div id="procTeacherPen" class="proc-teacher-pen" style="left: 48px; top: 48px; opacity: 0;"></div>

            <!-- 顶栏：统一区块标题（图标 + 动态演示 · 例题） + 右侧纯图标工具组 -->
            <div class="proc-wb-topbar relative z-10">
              <div class="proc-block-title-group min-w-0">
                <svg class="proc-block-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span class="proc-block-title shrink-0">${escapeHtml(demoData.modeBadge || '动态演示')}</span>
                <span class="proc-wb-title-sep" aria-hidden="true">·</span>
                <span class="proc-wb-example-title truncate">${renderMathText(demoData.exampleTitle)}</span>
              </div>
              <div data-html2canvas-ignore="true" class="proc-icon-actions shrink-0">
                ${hasPractices ? `
                <button type="button" id="btnProcDynGoPractice" class="proc-icon-btn" title="跳转到下方跟做练习" aria-label="跳转到下方跟做练习">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                </button>` : ''}
                <button type="button" id="btnProcWbScreenshot" class="proc-icon-btn" title="高清截图并复制当前白板画面" aria-label="截图复制白板">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <span class="screenshot-btn-text sr-only">截图复制</span>
                </button>
                <button type="button" id="btnProcWbFullscreen" class="proc-icon-btn is-accent" title="全屏放大投屏演示（Esc 退出）" aria-label="全屏投屏">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>
                  <span id="procWbFullscreenText" class="sr-only">全屏投屏</span>
                </button>
              </div>
            </div>

            <!-- 步骤导航条（内嵌于白板顶部） -->
            <div data-html2canvas-ignore="true" class="relative z-10">
              <div class="proc-step-tabs-scroll" id="procStepTabsContainer">
                ${demoData.steps.map(st => {
                  const isAct = st.step === curStep;
                  return `
                    <button type="button" class="proc-dyn-step-tab ${isAct ? 'is-active' : ''}" data-step="${st.step}" title="${escapeHtml(st.name)}">
                      <span class="proc-dyn-step-num">${st.step}</span>
                      <span>${renderMathText(st.name)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- 主演算画布区（去除多余固定高度，空闲态居中展示，推演态自适应全宽或 8:4 双栏） -->
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-4 ${(hasDiagramOverlay || hasGeoDiagram) ? 'items-stretch' : 'items-start'} relative z-10" id="procWbCanvasGrid">
              <div id="procWbIdlePlaceholder" class="${(hasDiagramOverlay || hasGeoDiagram) ? 'xl:col-span-8 is-paired-diagram' : 'xl:col-span-12'} proc-wb-idle-box">
                <div class="proc-wb-idle-eyebrow">示范例题</div>
                <div class="proc-wb-idle-formula">${idleFormulaHtml}</div>
                <button type="button" id="btnProcIdleStart" class="btn-primary px-4 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 shadow-sm">
                  <span>▶</span>
                  <span>开始逐步推演</span>
                </button>
                <div class="proc-wb-idle-keys hidden sm:block">Space 播放/暂停 · ← / → 切换步骤 · R 重播本步</div>
              </div>

              <div class="${hasRightPanel ? 'xl:col-span-8' : 'xl:col-span-12'} space-y-2 relative hidden" id="procWbMainEquations">
                ${boardRowsHtml}
              </div>

              ${hasRightPanel ? `
                <div id="procWbRightColumn" class="xl:col-span-4 xl:sticky xl:top-4 space-y-2.5 ${(!hasDiagramOverlay && !hasGeoDiagram) ? 'hidden' : ''}">
                  ${hasDiagramOverlay ? this.buildDiagramOverlayHtml(demoData.diagramOverlay) : ''}
                  ${hasGeoDiagram ? `
                    <div class="p-3.5 rounded-xl bg-white border border-[#C7E0FF] shadow-sm space-y-2">
                      <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-black/5">
                        <span class="text-xs font-bold text-[#0071E3] inline-flex items-center gap-1.5 min-w-0">
                          <span class="w-2 h-2 rounded-full bg-[#0071E3] shrink-0"></span>
                          <span class="truncate" title="${escapeHtml(demoData.geometryDiagram.title || '动态几何图形')}">${renderMathText(demoData.geometryDiagram.title || '动态几何图形')}</span>
                        </span>
                        <span class="shrink-0 whitespace-nowrap px-1.5 py-0.5 rounded bg-[#F2F7FF] text-[#0071E3] text-xs font-semibold">几何联动</span>
                      </div>
                      <div class="flex justify-center items-center bg-[#F8FAFC] rounded-lg p-2 border border-black/5">
                        ${demoData.geometryDiagram.svgHtml}
                      </div>
                      ${demoData.geometryDiagram.caption ? `<div class="text-xs text-[#6E6E73] text-center leading-relaxed">${renderMathText(demoData.geometryDiagram.caption)}</div>` : ''}
                    </div>
                  ` : ''}
                  ${scratchpadCardsHtml}
                  ${hasScratchpads ? `
                    <div id="procScratchpadIdleHint" class="proc-scratchpad-note">
                      <span>${renderMathText(scratchpadHintText)}</span>
                    </div>
                  ` : ''}
                </div>
              ` : ''}
            </div>

            <!-- 底部讲解字幕条（空闲未播放时自动收起，避免重复例题） -->
            <div id="procWbSubtitleBar" class="proc-wb-subtitle-bar is-idle flex items-center gap-3 relative z-10">
              <span class="px-2 py-0.5 rounded bg-white/20 text-white text-xs font-bold shrink-0">讲解</span>
              <div class="text-xs sm:text-sm font-medium leading-relaxed flex-1">
                ${subtitlesHtml}
              </div>
            </div>

            <!-- 本步核心原理（内嵌于舞台底部，紧随步骤切换） -->
            <div class="proc-wb-principle relative z-10">
              <span class="proc-wb-principle-tag">本步原理</span>
              <p class="proc-wb-principle-text">
                ${stepExplanationsHtml}
              </p>
            </div>

            <!-- 底部两行控制栏：第 1 行进度轴，第 2 行左主控 + 右完整板书与倍速 -->
            <div data-html2canvas-ignore="true" class="proc-wb-controls relative z-10">
              <div class="flex items-center gap-3">
                <span id="procTimeCurrentLabel" class="text-xs font-mono font-bold text-[#0071E3] w-14 shrink-0">00:00.0</span>
                <div class="relative flex-1 flex items-center">
                  <input type="range" id="procTimelineRange" class="proc-timeline-range" min="0" max="${demoData.totalDuration}" step="0.05" value="0">
                </div>
                <span class="text-xs font-mono text-[#6E6E73] w-14 text-right shrink-0">${formatTimeSec(demoData.totalDuration)}</span>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  <button type="button" id="btnProcDynPlayPause" class="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5">
                    <span id="procDynPlayBtnIcon">▶</span>
                    <span id="procDynPlayBtnText">开始</span>
                  </button>
                  <button type="button" id="btnProcDynPrev" class="proc-dyn-ctrl-btn proc-ghost-ctrl px-2.5 py-1.5 rounded-lg text-xs font-semibold" disabled title="上一步 (←)">
                    ‹ 上一步
                  </button>
                  <button type="button" id="btnProcDynNext" class="proc-dyn-ctrl-btn proc-ghost-ctrl px-2.5 py-1.5 rounded-lg text-xs font-semibold" title="下一步 (→)">
                    下一步 ›
                  </button>
                  <button type="button" id="btnProcDynReplayStep" class="proc-ghost-ctrl proc-ctrl-icon-btn" title="重播当前步骤 (R)" aria-label="重播当前步骤">
                    ↻
                  </button>
                  <button type="button" id="btnProcDynRestart" class="proc-ghost-ctrl proc-ctrl-icon-btn" title="回到开头" aria-label="回到开头">
                    ↺
                  </button>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="btnProcDynExpandAll" class="proc-ghost-ctrl px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#0071E3]" title="一键展开完整板书（讲义模式）">
                    完整板书
                  </button>
                  <div class="inline-flex items-center apple-seg-track" role="group" aria-label="演示速度">
                    ${[0.75, 1.0, 1.5, 2.0].map(rate => `
                      <button type="button" class="proc-speed-btn seg-btn ${ProceduralState.playbackRate === rate ? 'is-active' : ''}" data-rate="${rate}">${rate}x</button>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          ${hasPractices ? `
          <!-- 跟做练习（单层卡片扁平化，去除灰底套白框多层嵌套） -->
          <section id="procDynPracticeSection" class="scroll-mt-20 ui-card proc-block-card">
            <div class="proc-block-head">
              <div class="proc-block-title-group">
                <svg class="proc-block-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
                <h3 class="proc-block-title">跟着操作</h3>
                <span class="proc-block-sub">${renderMathText(String(demoData.practiceSectionTitle || demoData.title || '').replace(/(?:关键动作)?跟做练习$/, ''))}</span>
              </div>
            </div>

            <div class="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
              <!-- 练习一 -->
              <div id="procPrac1Card" class="proc-prac-card">
                <div class="proc-prac-head">
                  <span class="proc-prac-title">${escapeHtml(prac1.title)}</span>
                  <div data-html2canvas-ignore="true" class="proc-icon-actions shrink-0">
                    <button type="button" id="btnPrac1Screenshot" class="proc-icon-btn" title="截图复制练习一" aria-label="截图复制练习一">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      <span class="screenshot-btn-text sr-only">截图复制</span>
                    </button>
                    <button type="button" id="btnPrac1Reset" class="proc-icon-btn" title="重新作答" aria-label="重新作答">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                    </button>
                  </div>
                </div>

                <div class="proc-prac-stem">
                  ${prac1.givenFormula ? `<div>${escapeHtml(prac1.givenLabel !== undefined ? prac1.givenLabel : '已知：')}${renderMathText(prac1.givenFormula)}</div>` : ''}
                  ${prac1.extractedFormula ? `<div>${escapeHtml(prac1.extractedLabel !== undefined ? prac1.extractedLabel : '整理变形后：')}${renderMathText(prac1.extractedFormula)}</div>` : ''}
                  ${prac1.questionText ? `<div class="proc-prac-question">${renderMathText(prac1.questionText)}</div>` : ''}
                  ${prac1.diagramSvg ? `<div class="proc-prac-diagram">${prac1.diagramSvg}</div>` : ''}
                  ${prac1.diagramImage ? `<div class="proc-prac-diagram"><img src="${escapeHtml(prac1.diagramImage)}" alt="练习配图" class="max-w-[260px] max-h-[180px] h-auto rounded"></div>` : ''}
                </div>

                <div class="space-y-2" id="prac1OptionsList">
                  ${prac1.options.map(opt => `
                    <button type="button" class="prac1-opt-btn proc-prac-opt" data-opt-key="${opt.key}">
                      <span>${renderMathText(opt.text)}</span>
                      <span class="prac1-opt-indicator text-xs font-bold text-[#6E6E73]"></span>
                    </button>
                  `).join('')}
                </div>

                <div id="prac1FeedbackCorrect" class="hidden p-3 rounded-lg bg-[#F2F7FF] border border-[#0071E3] space-y-1.5 text-xs sm:text-sm text-[#005BB5]">
                  <div class="font-bold text-[#0071E3]">✓ ${escapeHtml(prac1.correctFeedback.title)}</div>
                  <div class="pl-3 border-l-2 border-[#0071E3] space-y-1 font-semibold text-[#1D1D1F]">
                    ${prac1.correctFeedback.calcLines.map(line => `<div>${renderMathText(line)}</div>`).join('')}
                  </div>
                  <div class="text-xs text-[#1D1D1F] pt-0.5">${renderMathText(prac1.correctFeedback.summary)}</div>
                </div>

                <div id="prac1FeedbackWrong" class="hidden p-3 rounded-lg bg-amber-50 border border-amber-300 text-xs sm:text-sm text-amber-900 space-y-2">
                  <div class="font-bold">${escapeHtml(prac1.wrongTitle || '请留意本步法则')}</div>
                  <div>${renderMathText(prac1.wrongFeedback)}</div>
                  <button type="button" id="btnPrac1ReviewDemo" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-amber-300 text-amber-800 hover:bg-amber-100/70 text-xs font-semibold transition">
                    <span>↺ 回看白板演示</span>
                  </button>
                </div>
              </div>

              <!-- 练习二 -->
              <div id="procPrac2Card" class="proc-prac-card">
                <div class="proc-prac-head">
                  <span class="proc-prac-title">${escapeHtml(prac2.title)}</span>
                  <div data-html2canvas-ignore="true" class="proc-icon-actions shrink-0">
                    <button type="button" id="btnPrac2Screenshot" class="proc-icon-btn" title="截图复制练习二" aria-label="截图复制练习二">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      <span class="screenshot-btn-text sr-only">截图复制</span>
                    </button>
                    <button type="button" id="btnPrac2Reset" class="proc-icon-btn" title="重新作答" aria-label="重新作答">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                    </button>
                  </div>
                </div>

                <div class="proc-prac-stem">
                  ${prac2.givenFormula ? `<div>${escapeHtml(prac2.givenLabel !== undefined ? prac2.givenLabel : '给出条件：')}${renderMathText(prac2.givenFormula)}</div>` : ''}
                  ${prac2.questionText ? `<div class="proc-prac-question">${renderMathText(prac2.questionText)}</div>` : ''}
                  ${prac2.diagramSvg ? `<div class="proc-prac-diagram">${prac2.diagramSvg}</div>` : ''}
                  ${prac2.diagramImage ? `<div class="proc-prac-diagram"><img src="${escapeHtml(prac2.diagramImage)}" alt="练习配图" class="max-w-[260px] max-h-[180px] h-auto rounded"></div>` : ''}
                </div>

                <div class="proc-prac-answer-area">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-[#1D1D1F] font-medium">${renderMathText(prac2.input1Prefix !== undefined ? prac2.input1Prefix : '当 $x =$')}</span>
                    <input type="text" id="prac2InputX" placeholder="填写答案" autocomplete="off" class="proc-prac-input w-28 px-3 py-1.5 text-center font-bold text-sm">
                    ${prac2.singleInput
                      ? (prac2.input1Suffix ? `<span class="text-[#1D1D1F] font-medium">${renderMathText(prac2.input1Suffix)}</span>` : '')
                      : `<span class="text-[#1D1D1F] font-medium">${renderMathText(prac2.input2Prefix || '时，取得最小值')}</span>
                    <input type="text" id="prac2InputMin" placeholder="填写答案" autocomplete="off" class="proc-prac-input w-28 px-3 py-1.5 text-center font-bold text-sm">
                    ${prac2.input2Suffix ? `<span class="text-xs text-[#6E6E73]">${escapeHtml(prac2.input2Suffix)}</span>` : ''}`}
                  </div>

                  <div class="pt-1">
                    <button type="button" id="btnPrac2Submit" class="btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold">
                      提交答案
                    </button>
                  </div>
                </div>

                <div id="prac2FeedbackCorrect" class="hidden p-3 rounded-lg bg-[#F2F7FF] border border-[#0071E3] space-y-1.5 text-xs sm:text-sm text-[#005BB5]">
                  <div class="font-bold text-[#0071E3]">✓ 回答正确！${renderMathText(prac2.correctFeedback)}</div>
                  <div class="text-xs text-[#1D1D1F] leading-relaxed">${renderMathText(prac2.correctDetail)}</div>
                </div>

                <div id="prac2FeedbackWrong" class="hidden p-3 rounded-lg bg-amber-50 border border-amber-300 text-xs sm:text-sm text-amber-900 space-y-2">
                  <div class="font-bold">再检查一下</div>
                  <div id="prac2WrongHintText">${renderMathText(prac2.wrongFeedback)}</div>
                  <button type="button" id="btnPrac2ReviewDemo" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-amber-300 text-amber-800 hover:bg-amber-100/70 text-xs font-semibold transition">
                    <span>↺ 回看白板演示</span>
                  </button>
                </div>
              </div>
            </div>
          </section>` : ''}
        </div>
      `;
    },

    bindDynamicTeachingEvents(container, demoData) {
      if (!demoData) return;
      const totalSteps = demoData.steps.length;
      const totalDuration = demoData.totalDuration || 32.0;
      const wbStage = container.querySelector('#procWhiteboardStage');
      const svgGroup = container.querySelector('#procSvgDynamicGroup');
      const labelLayer = container.querySelector('#procBoardLabelLayer');
      const teacherPen = container.querySelector('#procTeacherPen');
      const timelineRange = container.querySelector('#procTimelineRange');
      const timeCurrentLabel = container.querySelector('#procTimeCurrentLabel');
      const idlePlaceholder = container.querySelector('#procWbIdlePlaceholder');
      const mainEquationsBox = container.querySelector('#procWbMainEquations');
      const rightColumnBox = container.querySelector('#procWbRightColumn');
      const subtitleBarEl = container.querySelector('#procWbSubtitleBar');
      const hasPersistentDiagram = Boolean((demoData.diagramOverlay && demoData.diagramOverlay.imageSrc) || (demoData.geometryDiagram && demoData.geometryDiagram.svgHtml));

      const annPillElsMap = new Map();
      if (labelLayer) {
        labelLayer.innerHTML = '';
        (demoData.svgAnnotations || []).forEach(ann => {
          if (!ann.label) return;
          const pillEl = document.createElement('div');
          const isBrace = ann.type === 'under-brace';
          pillEl.className = 'proc-svg-label-pill';
          pillEl.style.backgroundColor = isBrace ? '#F2F7FF' : '#FFFFFF';
          pillEl.style.border = `1.2px solid ${ann.color}`;
          pillEl.style.color = ann.color;
          pillEl.style.opacity = '0';
          pillEl.style.display = 'none';
          pillEl.innerHTML = renderMathText(ann.label);
          labelLayer.appendChild(pillEl);
          annPillElsMap.set(ann.id, pillEl);
        });
      }



      const buildUnitSchedule = (rootEl) => {
        const units = [];
        let acc = 0;
        rootEl.querySelectorAll('.proc-stream-unit').forEach(uEl => {
          const w = parseFloat(uEl.getAttribute('data-w') || '1') || 1;
          units.push({ el: uEl, startW: acc, endW: acc + w });
          acc += w;
        });
        return { units, totalWeight: Math.max(1, acc) };
      };

      const tokenElsMap = new Map();
      container.querySelectorAll('.proc-wb-token').forEach(el => {
        const tid = el.getAttribute('data-token-id');
        if (tid) {
          const appearAt = parseFloat(el.getAttribute('data-appear-at') || '0');
          const rawDur = parseFloat(el.getAttribute('data-dur') || '0.4');
          const maxWin = parseFloat(el.getAttribute('data-stream-window') || String(rawDur));
          const { units, totalWeight } = buildUnitSchedule(el);
          const idealDur = units.length > 1
            ? Math.max(rawDur, totalWeight / STREAM_CHARS_PER_SEC)
            : Math.max(rawDur, 0.55);
          const streamDur = Math.min(idealDur, Math.max(rawDur, maxWin));
          tokenElsMap.set(tid, {
            el,
            appearAt,
            dur: rawDur,
            streamDur,
            units,
            totalWeight
          });
        }
      });

      const rowElsList = Array.from(container.querySelectorAll('.proc-wb-row')).map(el => ({
        el,
        appearAt: parseFloat(el.getAttribute('data-row-appear') || '0')
      }));

      const scratchpadList = Array.from(container.querySelectorAll('.proc-wb-scratchpad-card')).map(el => ({
        el,
        showStart: parseFloat(el.getAttribute('data-show-start') || '0'),
        showEnd: parseFloat(el.getAttribute('data-show-end') || '0')
      }));
      const scratchpadIdleHint = container.querySelector('#procScratchpadIdleHint');

      const subtitleList = Array.from(container.querySelectorAll('.proc-wb-sub-item')).map(el => {
        const tStart = parseFloat(el.getAttribute('data-t-start') || '0');
        const tEnd = parseFloat(el.getAttribute('data-t-end') || '0');
        const { units, totalWeight } = buildUnitSchedule(el);
        const win = Math.max(0.6, tEnd - tStart);
        const idealDur = totalWeight / SUBTITLE_CHARS_PER_SEC;
        const typeDur = Math.min(Math.max(0.45, idealDur), Math.min(win * 0.52, 3.6));
        return {
          el,
          tStart,
          tEnd,
          typeDur,
          units,
          totalWeight,
          cursorEl: el.querySelector('.proc-stream-cursor'),
          focusToken: el.getAttribute('data-focus-token') || ''
        };
      });

      const geoAnimList = Array.from(container.querySelectorAll('.proc-geo-anim')).map(el => ({
        el,
        appearAt: parseFloat(el.getAttribute('data-appear-at') || '0'),
        dur: parseFloat(el.getAttribute('data-dur') || '0.5'),
        dashLen: parseFloat(el.getAttribute('data-dash-len') || '0')
      }));

      const getStepAtTime = (t) => {
        if (t <= 0.02) return 1;
        for (let i = demoData.steps.length - 1; i >= 0; i--) {
          const st = demoData.steps[i];
          if (t > st.tStart + 0.01) {
            return st.step;
          }
          if (Math.abs(t - st.tStart) <= 0.01) {
            if (
              i > 0 &&
              !ProceduralState.isContinuousMode &&
              (Math.abs(ProceduralState.targetStopTime - st.tStart) <= 0.05 ||
                (!ProceduralState.isPlaying && ProceduralState.dynamicStep === demoData.steps[i - 1].step))
            ) {
              return demoData.steps[i - 1].step;
            }
            return st.step;
          }
        }
        return 1;
      };

      const getTokenRectInStage = (tokenId) => {
        const item = tokenElsMap.get(tokenId);
        if (!item || !wbStage) return null;
        const stageRect = wbStage.getBoundingClientRect();
        const tkRect = item.el.getBoundingClientRect();
        if (tkRect.width === 0 && tkRect.height === 0) return null;
        return {
          left: tkRect.left - stageRect.left,
          right: tkRect.right - stageRect.left,
          top: tkRect.top - stageRect.top,
          bottom: tkRect.bottom - stageRect.top,
          cx: (tkRect.left + tkRect.right) / 2 - stageRect.left,
          cy: (tkRect.top + tkRect.bottom) / 2 - stageRect.top,
          width: tkRect.width,
          height: tkRect.height
        };
      };

      const renderSvgAnnotationsAt = (t) => {
        if (!svgGroup) return;
        const activeMarkup = [];
        const visibleLabelIds = new Set();
        const stageWidth = wbStage ? wbStage.getBoundingClientRect().width : 800;

        (demoData.svgAnnotations || []).forEach(ann => {
          if (t < ann.tStart || t > ann.tEnd) return;
          const drawP = easeOutCubic((t - ann.tStart) / Math.max(0.1, ann.tDrawEnd - ann.tStart));
          let alpha = 1;
          if (t > ann.tFadeStart) {
            alpha = 1 - clamp01((t - ann.tFadeStart) / Math.max(0.1, ann.tEnd - ann.tFadeStart));
          }

          const pillEl = annPillElsMap.get(ann.id);

          if (ann.type === 'arrow') {
            const rFrom = getTokenRectInStage(ann.fromToken);
            const rTo = getTokenRectInStage(ann.toToken);
            if (!rFrom || !rTo) return;

            const isSameRow = Math.abs(rFrom.cy - rTo.cy) < 22;
            const isCrossCol = Math.abs(rFrom.cx - rTo.cx) > 160;
            let x1, y1, x2, y2, mx, my;

            if (isSameRow && !isCrossCol) {
              x1 = rFrom.cx;
              y1 = rFrom.top - 2;
              x2 = rTo.cx;
              y2 = rTo.top - 3;
              mx = (x1 + x2) / 2;
              my = Math.min(y1, y2) - Math.abs(ann.curveOffset || 24);
            } else if (isCrossCol) {
              const goingRight = rTo.cx > rFrom.cx;
              x1 = goingRight ? rFrom.right + 4 : rFrom.left - 4;
              y1 = rFrom.cy;
              x2 = goingRight ? rTo.left - 4 : rTo.right + 4;
              y2 = rTo.cy;
              mx = (x1 + x2) / 2;
              my = Math.min(y1, y2) - Math.abs(ann.curveOffset || 26);
            } else {
              x1 = rFrom.cx;
              y1 = rFrom.bottom + 2;
              x2 = rTo.cx;
              y2 = rTo.top - 4;
              mx = (x1 + x2) / 2 + (ann.curveOffset || 0);
              my = (y1 + y2) / 2 - Math.abs(ann.curveOffset || 20) * 0.25;
            }

            const approxLen = Math.hypot(x2 - x1, y2 - y1) * 1.35 + 40;
            const dashOffset = approxLen * (1 - drawP);
            const markerId = ann.color === '#D97706' ? 'url(#procArrowAmber)' : 'url(#procArrowTeal)';
            const rawLabelX = (x1 + 2 * mx + x2) / 4;
            const clampedLabelX = Math.max(64, Math.min(stageWidth - 64, rawLabelX));
            const labelY = isSameRow ? ((y1 + 2 * my + y2) / 4 - 10) : ((y1 + 2 * my + y2) / 4);

            activeMarkup.push(`
              <g opacity="${alpha.toFixed(2)}">
                <path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"
                      fill="none" stroke="${ann.color}" stroke-width="2.2" stroke-linecap="round"
                      stroke-dasharray="${approxLen.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"
                      marker-end="${drawP > 0.85 ? markerId : ''}" />
              </g>
            `);

            if (pillEl && drawP > 0.35) {
              visibleLabelIds.add(ann.id);
              pillEl.style.display = 'block';
              pillEl.style.left = `${clampedLabelX.toFixed(1)}px`;
              pillEl.style.top = `${Math.max(18, labelY).toFixed(1)}px`;
              pillEl.style.opacity = (alpha * clamp01((drawP - 0.35) * 2)).toFixed(2);
            }
          } else if (ann.type === 'under-brace') {
            const rStart = getTokenRectInStage(ann.startToken);
            const rEnd = getTokenRectInStage(ann.endToken);
            if (!rStart || !rEnd) return;

            const x1 = Math.min(rStart.left, rEnd.left) - 1;
            const x2 = Math.max(rStart.right, rEnd.right) + 1;
            const y = Math.max(rStart.bottom, rEnd.bottom) + 2;
            const midX = (x1 + x2) / 2;
            const clampedMidX = Math.max(64, Math.min(stageWidth - 64, midX));
            const approxLen = (x2 - x1) + 32;
            const dashOffset = approxLen * (1 - drawP);

            activeMarkup.push(`
              <g opacity="${alpha.toFixed(2)}">
                <path d="M ${x1.toFixed(1)} ${y.toFixed(1)} Q ${x1.toFixed(1)} ${(y + 6).toFixed(1)} ${(x1 + 7).toFixed(1)} ${(y + 6).toFixed(1)} L ${(midX - 5).toFixed(1)} ${(y + 6).toFixed(1)} L ${midX.toFixed(1)} ${(y + 11).toFixed(1)} L ${(midX + 5).toFixed(1)} ${(y + 6).toFixed(1)} L ${(x2 - 7).toFixed(1)} ${(y + 6).toFixed(1)} Q ${x2.toFixed(1)} ${(y + 6).toFixed(1)} ${x2.toFixed(1)} ${y.toFixed(1)}"
                      fill="none" stroke="${ann.color}" stroke-width="2" stroke-linecap="round"
                      stroke-dasharray="${approxLen.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" />
              </g>
            `);

            if (pillEl && drawP > 0.4) {
              visibleLabelIds.add(ann.id);
              pillEl.style.display = 'block';
              pillEl.style.left = `${clampedMidX.toFixed(1)}px`;
              pillEl.style.top = `${(y + 27).toFixed(1)}px`;
              pillEl.style.opacity = (alpha * clamp01((drawP - 0.4) * 2)).toFixed(2);
            }
          }
        });

        annPillElsMap.forEach((pillEl, id) => {
          if (!visibleLabelIds.has(id)) {
            pillEl.style.display = 'none';
            pillEl.style.opacity = '0';
          }
        });

        svgGroup.innerHTML = activeMarkup.join('');
      };

      const renderTimelineAt = (rawTime, forceRefreshStepUI = false) => {
        const t = Math.max(0, Math.min(totalDuration, rawTime));
        ProceduralState.currentTime = t;
        const step = getStepAtTime(t);
        ProceduralState.dynamicStep = step;

        const isIdle = t <= 0.02;
        if (idlePlaceholder) {
          idlePlaceholder.classList.toggle('hidden', !isIdle);
        }
        if (mainEquationsBox) {
          mainEquationsBox.classList.toggle('hidden', isIdle);
        }
        if (rightColumnBox && !hasPersistentDiagram) {
          rightColumnBox.classList.toggle('hidden', isIdle);
        }
        if (subtitleBarEl) {
          subtitleBarEl.classList.toggle('is-idle', isIdle);
        }

        if (timelineRange && document.activeElement !== timelineRange) {
          timelineRange.value = String(t);
        }
        if (timeCurrentLabel) {
          timeCurrentLabel.textContent = formatTimeSec(t);
        }

        container.querySelectorAll('.proc-dyn-step-tab').forEach(tab => {
          const sNum = Number(tab.getAttribute('data-step'));
          const isAct = sNum === step;
          tab.classList.toggle('is-active', isAct);
          if (isAct && forceRefreshStepUI) {
            tab.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
          }
        });

        container.querySelectorAll('.proc-wb-step-exp').forEach(expEl => {
          const sNum = Number(expEl.getAttribute('data-exp-step'));
          expEl.classList.toggle('inline', sNum === step);
          expEl.classList.toggle('hidden', sNum !== step);
        });

        let latestActiveRow = null;
        rowElsList.forEach(rItem => {
          const isIdle = t <= 0.02;
          rItem.el.classList.toggle('hidden', isIdle);
          const visible = !isIdle && t >= rItem.appearAt;
          rItem.el.style.opacity = visible ? '1' : '0';
          rItem.el.style.pointerEvents = visible ? 'auto' : 'none';
          rItem.el.classList.remove('is-row-active');
          if (visible) latestActiveRow = rItem.el;
        });
        if (latestActiveRow && !latestActiveRow.classList.contains('is-row-conclusion')) {
          latestActiveRow.classList.add('is-row-active');
        }

        let anyScratchpadShown = false;
        scratchpadList.forEach(spItem => {
          const show = t > 0.02 && t >= spItem.showStart && t <= spItem.showEnd;
          spItem.el.classList.toggle('hidden', !show);
          if (show) anyScratchpadShown = true;
        });
        if (scratchpadIdleHint) {
          scratchpadIdleHint.classList.toggle('hidden', anyScratchpadShown);
        }

        const activeHlMap = new Map();
        (demoData.tokenHighlights || []).forEach(hl => {
          if (t >= hl.tStart && t <= hl.tEnd) {
            activeHlMap.set(hl.tokenId, hl.color);
          }
        });

        let writingTokenId = null;
        let activeWritingUnitEl = null;
        tokenElsMap.forEach((tkItem, tid) => {
          const dur = Math.max(0.12, tkItem.streamDur || tkItem.dur || 0.4);
          const progress = t <= 0.02 ? 0 : clamp01((t - tkItem.appearAt) / dur);
          const isStarted = t > 0.02 && t >= tkItem.appearAt;
          const curW = progress * tkItem.totalWeight;
          let lastVisibleUnit = null;

          if (tkItem.units && tkItem.units.length > 0) {
            for (let i = 0; i < tkItem.units.length; i++) {
              const u = tkItem.units[i];
              if (!isStarted || curW <= u.startW) {
                u.el.style.opacity = '0';
              } else if (curW >= u.endW || progress >= 0.999) {
                u.el.style.opacity = '1';
                lastVisibleUnit = u.el;
              } else {
                const up = easeOutCubic((curW - u.startW) / Math.max(0.05, u.endW - u.startW));
                u.el.style.opacity = up.toFixed(3);
                lastVisibleUnit = u.el;
              }
            }
          } else {
            tkItem.el.style.opacity = easeOutCubic(progress).toFixed(3);
          }

          if (isStarted && t <= tkItem.appearAt + dur + 0.15) {
            writingTokenId = tid;
            if (lastVisibleUnit) activeWritingUnitEl = lastVisibleUnit;
          }

          const hlColor = activeHlMap.get(tid);
          tkItem.el.classList.toggle('is-hl-teal', isStarted && hlColor === 'teal');
          tkItem.el.classList.toggle('is-hl-amber', isStarted && hlColor === 'amber');
          tkItem.el.classList.toggle('is-hl-rose', isStarted && hlColor === 'rose');
        });

        let activeFocusToken = writingTokenId;
        // 判定当前应显示的字幕索引：单步播完停在交界点 t == tEnd 时保留刚播完的本步完整字幕，避免字幕栏空白
        let activeSubIdx = -1;
        for (let idx = 0; idx < subtitleList.length; idx++) {
          const subItem = subtitleList[idx];
          const atStepEndPause = !ProceduralState.isPlaying && !ProceduralState.isContinuousMode && t > 0.02 && Math.abs(t - subItem.tEnd) <= 0.02;
          if (atStepEndPause && Math.abs(ProceduralState.targetStopTime - subItem.tEnd) <= 0.05) {
            activeSubIdx = idx;
            break;
          }
        }
        if (activeSubIdx === -1) {
          for (let idx = 0; idx < subtitleList.length; idx++) {
            const subItem = subtitleList[idx];
            if ((t >= subItem.tStart && t < subItem.tEnd) || (idx === subtitleList.length - 1 && t >= subItem.tStart)) {
              activeSubIdx = idx;
              break;
            }
          }
        }
        if (activeSubIdx === -1 && subtitleList.length > 0) {
          activeSubIdx = 0;
        }

        subtitleList.forEach((subItem, idx) => {
          const isCur = idx === activeSubIdx;
          subItem.el.classList.toggle('inline', isCur);
          subItem.el.classList.toggle('hidden', !isCur);
          if (isCur) {
            const rawProg = clamp01((t - subItem.tStart) / Math.max(0.2, subItem.typeDur));
            const subProgress = (t <= 0.02 || (!ProceduralState.isPlaying && rawProg <= 0.01)) ? 1 : rawProg;
            const subW = subProgress * subItem.totalWeight;
            let lastShownSubEl = null;
            for (let i = 0; i < subItem.units.length; i++) {
              const u = subItem.units[i];
              if (t <= 0.02 || subProgress >= 0.999 || subW >= u.endW) {
                u.el.style.display = u.el.classList.contains('is-math-unit') ? 'inline-block' : 'inline';
                u.el.style.opacity = '1';
                lastShownSubEl = u.el;
              } else if (subW > u.startW) {
                const up = easeOutCubic((subW - u.startW) / Math.max(0.05, u.endW - u.startW));
                u.el.style.display = u.el.classList.contains('is-math-unit') ? 'inline-block' : 'inline';
                u.el.style.opacity = up.toFixed(3);
                lastShownSubEl = u.el;
              } else {
                u.el.style.display = 'none';
                u.el.style.opacity = '0';
              }
            }
            if (subItem.cursorEl) {
              const showCursor = t > 0.02 && subProgress > 0 && subProgress < 0.995 && ProceduralState.isPlaying;
              subItem.cursorEl.classList.toggle('hidden', !showCursor);
              if (showCursor && lastShownSubEl && lastShownSubEl.nextSibling !== subItem.cursorEl) {
                lastShownSubEl.insertAdjacentElement('afterend', subItem.cursorEl);
              }
            }
            if (!activeFocusToken && subItem.focusToken) {
              activeFocusToken = subItem.focusToken;
            }
          } else if (subItem.cursorEl) {
            subItem.cursorEl.classList.add('hidden');
          }
        });

        if (teacherPen && t > 0.02 && ProceduralState.isPlaying) {
          let penRect = null;
          if (activeWritingUnitEl && wbStage) {
            const stRect = wbStage.getBoundingClientRect();
            const uRect = activeWritingUnitEl.getBoundingClientRect();
            if (uRect.width > 0 || uRect.height > 0) {
              penRect = { right: uRect.right - stRect.left, bottom: uRect.bottom - stRect.top };
            }
          }
          if (!penRect && activeFocusToken) {
            penRect = getTokenRectInStage(activeFocusToken);
          }
          if (penRect) {
            teacherPen.style.opacity = '1';
            teacherPen.style.left = `${(penRect.right - 1).toFixed(1)}px`;
            teacherPen.style.top = `${(penRect.bottom - 2).toFixed(1)}px`;
          } else {
            teacherPen.style.opacity = '0';
          }
        } else if (teacherPen) {
          teacherPen.style.opacity = '0';
        }

        renderSvgAnnotationsAt(t);
        geoAnimList.forEach(gItem => {
          const p = t <= 0.02 ? 0 : easeOutCubic((t - gItem.appearAt) / Math.max(0.08, gItem.dur));
          gItem.el.style.opacity = p.toFixed(3);
          if (gItem.dashLen > 0) {
            gItem.el.style.strokeDasharray = String(gItem.dashLen);
            gItem.el.style.strokeDashoffset = (gItem.dashLen * (1 - p)).toFixed(1);
          }
        });

        // 更新上一步/下一步按钮状态：在 00:00.0 时允许点「下一步 →」进入第 1 步
        const prevBtn = container.querySelector('#btnProcDynPrev');
        const nextBtn = container.querySelector('#btnProcDynNext');
        if (prevBtn) prevBtn.disabled = t <= 0.05 || step <= 1;
        if (nextBtn) nextBtn.disabled = step >= totalSteps && t >= (demoData.steps[totalSteps - 1]?.tEnd || totalDuration) - 0.1;

        const beats = demoData.microBeats || [];
        const prevBeatBtn = container.querySelector('#btnProcDynPrevBeat');
        const nextBeatBtn = container.querySelector('#btnProcDynNextBeat');
        if (prevBeatBtn) {
          prevBeatBtn.disabled = !beats.some(b => b.time < t - 0.15);
        }
        if (nextBeatBtn) {
          nextBeatBtn.disabled = !beats.some(b => b.time > t + 0.15);
        }
      };

      ProceduralState.activeTimelineRenderFn = renderTimelineAt;

      // 启动 60fps 时间轴播放（连续播放或单步播放至 targetStopTime 自动停住）
      const playTimelineTo = (startTime, stopTime, isContinuous = false) => {
        stopDynamicPlayback();
        ProceduralState.currentTime = startTime;
        ProceduralState.targetStopTime = stopTime;
        ProceduralState.isContinuousMode = Boolean(isContinuous);
        ProceduralState.isPlaying = true;
        ProceduralState.lastFrameTs = performance.now();

        const playBtnText = document.getElementById('procDynPlayBtnText');
        const playBtnIcon = document.getElementById('procDynPlayBtnIcon');
        if (isContinuous) {
          if (playBtnText) playBtnText.textContent = '暂停';
          if (playBtnIcon) playBtnIcon.textContent = '⏸';
        } else {
          // 单步推进时不把主播放按钮变成“暂停”，避免让用户误以为进入了连续播放
          if (playBtnText) playBtnText.textContent = '继续播放';
          if (playBtnIcon) playBtnIcon.textContent = '▶';
        }

        renderTimelineAt(startTime, true);

        const tick = (now) => {
          if (!ProceduralState.isPlaying) return;
          const dt = Math.min(0.06, Math.max(0, (now - ProceduralState.lastFrameTs) / 1000));
          ProceduralState.lastFrameTs = now;
          const nextT = ProceduralState.currentTime + dt * (ProceduralState.playbackRate || 1.0) * STREAM_BASE_FLOW_SCALE;

          if (nextT >= ProceduralState.targetStopTime) {
            const stopT = ProceduralState.targetStopTime;
            ProceduralState.isContinuousMode = false;
            stopDynamicPlayback();
            renderTimelineAt(stopT, true);
            return;
          }

          renderTimelineAt(nextT);
          ProceduralState.rafId = requestAnimationFrame(tick);
        };

        ProceduralState.rafId = requestAnimationFrame(tick);
      };

      // 单步推进指定步骤：平滑演播该步骤后严格停在该步结尾（不自动连播）
      const playSingleStep = (stepNum) => {
        const sIdx = Math.max(0, Math.min(totalSteps - 1, stepNum - 1));
        const stObj = demoData.steps[sIdx];
        ProceduralState.dynamicStep = stObj.step;
        playTimelineTo(stObj.tStart, stObj.tEnd, false);
      };

      // 点击顶部步骤标签：单步推演该步并停在该步结尾
      container.querySelectorAll('.proc-dyn-step-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          const s = Number(tab.getAttribute('data-step')) || 1;
          playSingleStep(s);
        });
      });

      // 拖拽时间轴滑块
      timelineRange?.addEventListener('input', (e) => {
        stopDynamicPlayback();
        const val = parseFloat(e.target.value || '0');
        renderTimelineAt(val, true);
      });

      // 上一步：回到上一步单步演播并停住
      container.querySelector('#btnProcDynPrev')?.addEventListener('click', () => {
        const curStep = ProceduralState.dynamicStep || getStepAtTime(ProceduralState.currentTime);
        if (curStep <= 1) return;
        playSingleStep(curStep - 1);
      });

      // 下一步：在 00:00.0 初始态点下一步先推演第 1 步并停住；之后依次单步推进到下一步并停住
      container.querySelector('#btnProcDynNext')?.addEventListener('click', () => {
        if (ProceduralState.currentTime <= 0.05) {
          playSingleStep(1);
          return;
        }
        const curStep = ProceduralState.dynamicStep || getStepAtTime(ProceduralState.currentTime);
        if (curStep >= totalSteps) return;
        playSingleStep(curStep + 1);
      });

      // 上一节点 / 下一节点
      container.querySelector('#btnProcDynPrevBeat')?.addEventListener('click', () => {
        stopDynamicPlayback();
        const beats = demoData.microBeats || [];
        if (beats.length === 0) return;
        let targetBeat = null;
        for (let i = beats.length - 1; i >= 0; i--) {
          if (beats[i].time < ProceduralState.currentTime - 0.15) {
            targetBeat = beats[i];
            break;
          }
        }
        if (!targetBeat) return;
        ProceduralState.dynamicStep = targetBeat.step || getStepAtTime(targetBeat.time);
        ProceduralState.targetStopTime = demoData.steps[Math.max(0, ProceduralState.dynamicStep - 1)]?.tEnd || totalDuration;
        renderTimelineAt(targetBeat.time, true);
      });

      container.querySelector('#btnProcDynNextBeat')?.addEventListener('click', () => {
        stopDynamicPlayback();
        const beats = demoData.microBeats || [];
        if (beats.length === 0) return;
        let targetBeat = null;
        for (let i = 0; i < beats.length; i++) {
          if (beats[i].time > ProceduralState.currentTime + 0.15) {
            targetBeat = beats[i];
            break;
          }
        }
        if (!targetBeat) return;
        ProceduralState.dynamicStep = targetBeat.step || getStepAtTime(targetBeat.time);
        ProceduralState.targetStopTime = demoData.steps[Math.max(0, ProceduralState.dynamicStep - 1)]?.tEnd || totalDuration;
        renderTimelineAt(targetBeat.time, true);
      });

      // 开始演示 / 连续播放 / 暂停（唯一连续播放入口）
      container.querySelector('#btnProcDynPlayPause')?.addEventListener('click', () => {
        if (ProceduralState.isPlaying && ProceduralState.isContinuousMode) {
          stopDynamicPlayback();
        } else {
          const startT = ProceduralState.currentTime >= totalDuration - 0.2 ? 0 : ProceduralState.currentTime;
          playTimelineTo(startT, totalDuration, true);
        }
      });

      // 首屏引导卡与底栏快捷入口：开始逐步推演 / 展开完整板书 / 全屏投屏
      container.querySelector('#btnProcIdleStart')?.addEventListener('click', () => {
        playSingleStep(1);
      });
      const expandFullBoard = () => {
        stopDynamicPlayback();
        ProceduralState.dynamicStep = totalSteps;
        ProceduralState.targetStopTime = totalDuration;
        renderTimelineAt(totalDuration, true);
      };
      container.querySelector('#btnProcIdleExpandAll')?.addEventListener('click', expandFullBoard);
      container.querySelector('#btnProcDynExpandAll')?.addEventListener('click', expandFullBoard);

      // 课堂全屏投屏模式切换
      container.querySelector('#btnProcWbFullscreen')?.addEventListener('click', () => {
        if (!wbStage) return;
        const nextFs = !wbStage.classList.contains('is-fullscreen');
        wbStage.classList.toggle('is-fullscreen', nextFs);
        document.body.style.overflow = nextFs ? 'hidden' : '';
        const fsText = container.querySelector('#procWbFullscreenText');
        if (fsText) fsText.textContent = nextFs ? '退出全屏' : '全屏投屏';
        requestAnimationFrame(() => renderTimelineAt(ProceduralState.currentTime, false));
      });

      // 长公式横向滚动时同步重绘 SVG 批注坐标，防止箭头错位
      container.querySelectorAll('.proc-wb-row-expr').forEach(exprEl => {
        exprEl.addEventListener('scroll', () => {
          renderSvgAnnotationsAt(ProceduralState.currentTime);
        }, { passive: true });
      });

      // 重播本步
      container.querySelector('#btnProcDynReplayStep')?.addEventListener('click', () => {
        const curStep = ProceduralState.dynamicStep || getStepAtTime(ProceduralState.currentTime);
        playSingleStep(curStep);
      });

      // 回到开头
      container.querySelector('#btnProcDynRestart')?.addEventListener('click', () => {
        stopDynamicPlayback();
        ProceduralState.dynamicStep = 1;
        ProceduralState.targetStopTime = demoData.steps[0]?.tEnd || 6.5;
        renderTimelineAt(0.0, true);
        const playBtnText = document.getElementById('procDynPlayBtnText');
        if (playBtnText) playBtnText.textContent = '开始';
      });

      // 倍速切换
      container.querySelectorAll('.proc-speed-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const rate = parseFloat(btn.getAttribute('data-rate') || '1.0');
          ProceduralState.playbackRate = rate;
          container.querySelectorAll('.proc-speed-btn').forEach(b => {
            const r = parseFloat(b.getAttribute('data-rate') || '1.0');
            b.className = `proc-speed-btn seg-btn ${r === rate ? 'is-active' : ''}`;
          });
        });
      });

      container.querySelector('#btnProcDynGoPractice')?.addEventListener('click', () => {
        stopDynamicPlayback();
        const pracSection = container.querySelector('#procDynPracticeSection');
        if (pracSection) {
          pracSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });

      if (demoData.practices && demoData.practices.practice1 && demoData.practices.practice2) {
      // 练习一交互
      const prac1CorrectEl = container.querySelector('#prac1FeedbackCorrect');
      const prac1WrongEl = container.querySelector('#prac1FeedbackWrong');
      const prac1Btns = container.querySelectorAll('.prac1-opt-btn');

      prac1Btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-opt-key');
          const optObj = demoData.practices.practice1.options.find(o => o.key === key);
          if (!optObj) return;
          ProceduralState.prac1SelectedKey = key;

          prac1Btns.forEach(b => {
            const bKey = b.getAttribute('data-opt-key');
            const ind = b.querySelector('.prac1-opt-indicator');
            b.classList.remove('is-correct', 'is-wrong');
            if (bKey === key) {
              if (optObj.isCorrect) {
                b.classList.add('is-correct');
                if (ind) { ind.textContent = '✓ 正确'; ind.className = 'prac1-opt-indicator text-xs font-bold text-[#0071E3]'; }
              } else {
                b.classList.add('is-wrong');
                if (ind) { ind.textContent = '请再试一次'; ind.className = 'prac1-opt-indicator text-xs font-bold text-amber-700'; }
              }
            } else {
              if (ind) { ind.textContent = ''; ind.className = 'prac1-opt-indicator text-xs font-bold text-[#6E6E73]'; }
            }
          });

          if (optObj.isCorrect) {
            prac1CorrectEl?.classList.remove('hidden');
            prac1WrongEl?.classList.add('hidden');
          } else {
            prac1WrongEl?.classList.remove('hidden');
            prac1CorrectEl?.classList.add('hidden');
          }
        });
      });

      container.querySelector('#btnPrac1Reset')?.addEventListener('click', () => {
        ProceduralState.prac1SelectedKey = null;
        prac1CorrectEl?.classList.add('hidden');
        prac1WrongEl?.classList.add('hidden');
        prac1Btns.forEach(b => {
          b.classList.remove('is-correct', 'is-wrong');
          const ind = b.querySelector('.prac1-opt-indicator');
          if (ind) { ind.textContent = ''; ind.className = 'prac1-opt-indicator text-xs font-bold text-[#6E6E73]'; }
        });
      });

      // 练习二交互
      const inputX = container.querySelector('#prac2InputX');
      const inputMin = container.querySelector('#prac2InputMin');
      const prac2CorrectEl = container.querySelector('#prac2FeedbackCorrect');
      const prac2WrongEl = container.querySelector('#prac2FeedbackWrong');
      const prac2WrongHintText = container.querySelector('#prac2WrongHintText');

      const normalizeNumStr = (val) => {
        let s = String(val || '').trim()
          .replace(/\s+/g, '')
          .replace(/[−﹣－]/g, '-')
          .replace(/／/g, '/')
          .replace(/＜/g, '<')
          .replace(/＞/g, '>')
          .replace(/＝/g, '=')
          .replace(/，/g, ',')
          .replace(/°|度/g, '');
        // 容错去掉前导变量赋值如 "x=3" -> "3"
        const assignM = s.match(/^[a-zA-Z][0-9₀-₉]*=(.+)$/);
        if (assignM) s = assignM[1];
        return s.replace(/^\+/, '');
      };

      const parseNumericValue = (str) => {
        const s = normalizeNumStr(str);
        if (!s) return NaN;
        if (/^[+-]?\d+(?:\.\d+)?$/.test(s)) return parseFloat(s);
        const fracM = s.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
        if (fracM) {
          const den = parseFloat(fracM[2]);
          if (den !== 0) return parseFloat(fracM[1]) / den;
        }
        return NaN;
      };

      const isEquivalentMathAnswer = (rawInput, rawExpected) => {
        const a = normalizeNumStr(rawInput);
        const b = normalizeNumStr(rawExpected);
        if (!a || !b) return false;
        if (a === b) return true;
        const na = parseNumericValue(a);
        const nb = parseNumericValue(b);
        if (Number.isFinite(na) && Number.isFinite(nb)) {
          return Math.abs(na - nb) < 1e-6;
        }
        return false;
      };

      inputX?.addEventListener('input', () => { ProceduralState.prac2InputX = inputX.value; });
      inputMin?.addEventListener('input', () => { ProceduralState.prac2InputMin = inputMin.value; });

      const checkPrac2 = () => {
        ProceduralState.prac2InputX = inputX?.value || '';
        ProceduralState.prac2InputMin = inputMin?.value || '';
        ProceduralState.prac2Submitted = true;
        const xVal = normalizeNumStr(inputX?.value);
        const minVal = normalizeNumStr(inputMin?.value);
        const p2Cfg = demoData.practices.practice2;
        const expX = p2Cfg.expectedX;
        const expMin = p2Cfg.expectedMin;
        const isMatch = p2Cfg.singleInput
          ? isEquivalentMathAnswer(xVal, expX)
          : ((isEquivalentMathAnswer(xVal, expX) && isEquivalentMathAnswer(minVal, expMin)) ||
            (Boolean(p2Cfg.allowOrderSwap) && isEquivalentMathAnswer(xVal, expMin) && isEquivalentMathAnswer(minVal, expX)));

        if (isMatch) {
          prac2CorrectEl?.classList.remove('hidden');
          prac2WrongEl?.classList.add('hidden');
        } else {
          prac2CorrectEl?.classList.add('hidden');
          prac2WrongEl?.classList.remove('hidden');
          if (prac2WrongHintText) {
            let customHint = '';
            if (Array.isArray(p2Cfg.specificWrongHints)) {
              for (const rule of p2Cfg.specificWrongHints) {
                if (rule.checkType === 'firstVal' && xVal === rule.val) { customHint = rule.hint; break; }
                if (rule.checkType === 'secondVal' && minVal === rule.val) { customHint = rule.hint; break; }
                if (rule.checkType === 'sameVal' && xVal === rule.val && (minVal === rule.val || !minVal)) { customHint = rule.hint; break; }
                if (rule.checkType === 'anyVal' && (xVal === rule.val || minVal === rule.val)) { customHint = rule.hint; break; }
              }
            }
            prac2WrongHintText.innerHTML = renderMathText(customHint || p2Cfg.wrongFeedback);
          }
        }
      };

      container.querySelector('#btnPrac2Submit')?.addEventListener('click', checkPrac2);
      inputX?.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkPrac2(); });
      inputMin?.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkPrac2(); });

      container.querySelector('#btnPrac2Reset')?.addEventListener('click', () => {
        if (inputX) inputX.value = '';
        if (inputMin) inputMin.value = '';
        ProceduralState.prac2InputX = '';
        ProceduralState.prac2InputMin = '';
        ProceduralState.prac2Submitted = false;
        prac2CorrectEl?.classList.add('hidden');
        prac2WrongEl?.classList.add('hidden');
      });

      // 错题提示一键回看白板演示
      const reviewDemoFromPractice = () => {
        const demoAnchor = document.getElementById('procDemoAnchor');
        if (demoAnchor) demoAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        playSingleStep(1);
      };
      container.querySelector('#btnPrac1ReviewDemo')?.addEventListener('click', reviewDemoFromPractice);
      container.querySelector('#btnPrac2ReviewDemo')?.addEventListener('click', reviewDemoFromPractice);

      container.querySelector('#btnPrac1Screenshot')?.addEventListener('click', (e) => {
        const card = container.querySelector('#procPrac1Card');
        if (card && typeof window.captureElementScreenshot === 'function') {
          window.captureElementScreenshot(card, e.currentTarget, {
            label: demoData.practices.practice1.title || '跟做练习一',
            fileName: `${demoData.practices.practice1.title || '跟做练习一'}.png`
          });
        }
      });
      container.querySelector('#btnPrac2Screenshot')?.addEventListener('click', (e) => {
        const card = container.querySelector('#procPrac2Card');
        if (card && typeof window.captureElementScreenshot === 'function') {
          window.captureElementScreenshot(card, e.currentTarget, {
            label: demoData.practices.practice2.title || '跟做练习二',
            fileName: `${demoData.practices.practice2.title || '跟做练习二'}.png`
          });
        }
      });
      }

      // 白板一键截图复制
      container.querySelector('#btnProcWbScreenshot')?.addEventListener('click', (e) => {
        if (wbStage && typeof window.captureElementScreenshot === 'function') {
          window.captureElementScreenshot(wbStage, e.currentTarget, {
            label: '演示白板',
            fileName: `演示白板_${demoData.title || '步骤'}.png`
          });
        }
      });

      // 默认展开初始化到当前时间帧（首次为 00:00.0）
      renderTimelineAt(ProceduralState.currentTime || 0.0, true);
      requestAnimationFrame(() => {
        renderTimelineAt(ProceduralState.currentTime || 0.0, true);
      });
    },

    // =========================================================================
    // 关联题目区块独立渲染（支持题型筛选、默认 8 题展开、加入试题篮后局部刷新不重置白板）
    // =========================================================================
    renderRelatedQuestionsBlock() {
      const blockEl = document.getElementById('procRelatedQuestionsBlock');
      if (!blockEl) return;
      const col = window.ProceduralKnowledgeService?.getQuestionCollectionByProcedure(ProceduralState.selectedProcedureId);
      if (!col) return;

      const allItems = col.items || [];
      const typeCounts = { all: allItems.length, choice: 0, blank: 0, judge: 0, draw: 0, experiment: 0, calc: 0, comprehensive: 0 };
      const subTypeGroups = [];
      const subTypeMap = new Map();
      allItems.forEach(it => {
        const t = normalizeQuestionType(it.question);
        if (typeCounts[t] !== undefined) typeCounts[t]++;
        const stKey = it.subType || '';
        if (stKey) {
          if (!subTypeMap.has(stKey)) {
            const gObj = { key: stKey, idx: subTypeGroups.length + 1, count: 0 };
            subTypeMap.set(stKey, gObj);
            subTypeGroups.push(gObj);
          }
          subTypeMap.get(stKey).count++;
        }
      });

      const activeType = ProceduralState.relatedTypeFilter || 'all';
      const activeSubType = (ProceduralState.relatedSubTypeFilter && subTypeMap.has(ProceduralState.relatedSubTypeFilter))
        ? ProceduralState.relatedSubTypeFilter
        : 'all';

      const filteredItems = allItems.filter(it => {
        if (activeType !== 'all' && normalizeQuestionType(it.question) !== activeType) return false;
        if (activeSubType !== 'all' && (it.subType || '') !== activeSubType) return false;
        return true;
      });

      const visibleItems = ProceduralState.relatedExpanded
        ? filteredItems
        : filteredItems.slice(0, RELATED_PAGE_SIZE);

      const typeLabelMap = isPhyProcMode()
        ? [
            { key: 'all', label: '全部' },
            { key: 'choice', label: '单选题' },
            { key: 'blank', label: '填空题' },
            { key: 'draw', label: '作图题' },
            { key: 'experiment', label: '实验探究题' },
            { key: 'calc', label: '计算题' },
            { key: 'comprehensive', label: '综合能力题' }
          ]
        : [
            { key: 'all', label: '全部' },
            { key: 'choice', label: '单选题' },
            { key: 'blank', label: '填空题' },
            { key: 'judge', label: '判断题' },
            { key: 'calc', label: '解答题' }
          ];

      const filterPillsHtml = typeLabelMap
        .filter(t => t.key === 'all' || typeCounts[t.key] > 0)
        .map(t => `
          <button type="button" class="proc-q-filter-pill ${activeType === t.key ? 'is-active' : ''}" data-rel-type="${t.key}">
            ${t.label} (${typeCounts[t.key]})
          </button>
        `).join('');

      const subTypePillsHtml = subTypeGroups.length >= 2 ? `
        <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-black/5">
          <span class="text-xs font-semibold text-[#6E6E73] mr-0.5">题型变式：</span>
          <button type="button" class="proc-subtype-pill ${activeSubType === 'all' ? 'is-active' : ''}" data-rel-subtype="all">
            全部变式 (${allItems.length})
          </button>
          ${subTypeGroups.map(g => `
            <button type="button" class="proc-subtype-pill ${activeSubType === g.key ? 'is-active' : ''}" data-rel-subtype="${escapeHtml(g.key)}" title="${escapeHtml(g.key)}">
              变式 ${g.idx} (${g.count})
            </button>
          `).join('')}
        </div>
      ` : '';

      const cardsHtml = visibleItems.map((item) => {
        const q = item.question;
        const seqNum = allItems.indexOf(item) + 1;
        const isSelected = state.selectedIds.has(q.id);
        const diffColor = typeof getDifficultyBadgeClass === 'function' ? getDifficultyBadgeClass(q.difficulty) : 'q-meta-diff';
        const isAnalysisOpen = ProceduralState.expandedAnalysisIds.includes(q.id);
        const partBadgeHtml = item.partId
          ? `<span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold">聚焦第 ${escapeHtml(item.partId)} 问</span>`
          : '';
        const opSummaryHtml = item.operationSummary
          ? `<div class="mb-2 p-2.5 rounded-lg bg-[#F2F7FF] border border-[#C7E0FF] text-xs text-[#005BB5] leading-relaxed"><span class="font-bold text-[#0071E3] mr-1">操作拆解：</span>${renderMathText(item.operationSummary)}</div>`
          : '';

        const optionsHtml = (q.options && q.options.length > 0) ? `
          <div class="q-options-grid ${typeof getQuestionOptionsGridClass === 'function' ? getQuestionOptionsGridClass(q.options) : 'is-cols-2'} grid gap-x-4 gap-y-2 mt-2 text-sm text-[#1D1D1F]">
            ${q.options.map(opt => `<div class="answer-option ${typeof getOptionLayoutClass === 'function' ? getOptionLayoutClass(opt) : ''}">${renderMathText(opt)}</div>`).join('')}
          </div>
        ` : '';
        const imgHtml = q.image ? `<div class="my-1.5"><img src="${q.image}" class="max-h-40 max-w-xs h-auto rounded object-contain"></div>` : '';

        return `
          <div class="question-card ${isSelected ? 'is-selected' : ''}" data-id="${escapeHtml(q.id)}">
            <div class="q-card-header flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="proc-q-seq-num">#${seqNum}</span>
                ${partBadgeHtml}
                <span class="q-meta-type">${escapeHtml(q.typeName)}</span>
                <span class="${diffColor}">${escapeHtml(q.difficulty)}</span>
              </div>
            </div>

            <div class="q-card-body text-sm leading-relaxed text-[#1D1D1F]">
              <div class="q-stem-content">${renderMathText(q.stem)}</div>
              ${imgHtml}
              ${optionsHtml}
            </div>

            <div id="proc_q_analysis_${escapeHtml(q.id)}" class="${isAnalysisOpen ? '' : 'hidden'} q-analysis-panel text-sm space-y-1.5">
              ${opSummaryHtml}
              ${typeof window.renderQuestionAnalysisBoxHtml === 'function' ? window.renderQuestionAnalysisBoxHtml(q) : ''}
            </div>

            <div data-html2canvas-ignore="true" class="q-card-footer flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <button type="button" class="btn-proc-toggle-analysis q-aux-btn" data-id="${escapeHtml(q.id)}">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                  <span class="analysis-btn-text">${isAnalysisOpen ? '收起解析' : '答案解析'}</span>
                </button>
                <button type="button" class="btn-proc-spotlight q-aux-btn" data-id="${escapeHtml(q.id)}" title="全屏课堂投屏讲题（支持数位板批注与演算板）">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  <span>投屏</span>
                </button>
                <button type="button" class="btn-proc-screenshot q-aux-btn" data-id="${escapeHtml(q.id)}" data-number="${seqNum}">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"></path></svg>
                  <span class="screenshot-btn-text">截图</span>
                </button>
                ${(typeof window.hasSimilarQuestionsFor === 'function'
                  ? window.hasSimilarQuestionsFor(q.id)
                  : (typeof window.getSimilarQuestionsFor === 'function' && window.getSimilarQuestionsFor(q.id, 1).length > 0)) ? `
                <button type="button" class="btn-proc-similar btn-open-similar q-aux-btn" data-id="${escapeHtml(q.id)}" data-number="${seqNum}" title="查看使用相同程序性知识的相似变式题">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  <span>举一反三</span>
                </button>` : ''}
              </div>

              <button type="button" class="btn-proc-toggle-cart btn-toggle-cart ${isSelected ? 'is-remove' : ''} px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5" data-id="${escapeHtml(q.id)}">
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

      const remainingCount = filteredItems.length - visibleItems.length;
      const expandFooterHtml = filteredItems.length > RELATED_PAGE_SIZE ? `
        <div class="proc-related-more">
          <button type="button" id="btnProcToggleExpandRelated" class="btn-secondary px-5 py-2 rounded-lg text-xs font-semibold text-[#0071E3]">
            ${ProceduralState.relatedExpanded ? `收起至前 ${RELATED_PAGE_SIZE} 题` : `展开剩余 ${remainingCount} 题（共 ${filteredItems.length} 题）`}
          </button>
        </div>
      ` : '';

      blockEl.innerHTML = `
        <div class="ui-card proc-block-card proc-related-shell">
          <div class="proc-block-head">
            <div class="proc-block-title-group">
              <svg class="proc-block-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
              <h3 class="proc-block-title">精选代表题</h3>
              <span class="proc-block-count-pill">共 ${allItems.length} 题</span>
            </div>
            <button type="button" id="btnProcAddAllToBasket" class="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-semibold">
              + ${filteredItems.length < allItems.length ? `筛选 ${filteredItems.length} 题入篮` : '全部入篮'}
            </button>
          </div>

          <div class="proc-related-filters">
            <div class="flex flex-wrap items-center gap-1.5">
              ${filterPillsHtml}
            </div>
            ${subTypePillsHtml}
          </div>

          <div class="proc-related-list" id="procDetailQuestionList">
            ${cardsHtml || '<div class="py-10 text-center text-xs text-[#6E6E73]">当前筛选条件下暂无精选代表题</div>'}
          </div>
          ${expandFooterHtml}
        </div>
      `;

      blockEl.querySelectorAll('[data-rel-type]').forEach(btn => {
        btn.addEventListener('click', () => {
          ProceduralState.relatedTypeFilter = btn.getAttribute('data-rel-type') || 'all';
          ProceduralState.relatedExpanded = false;
          this.renderRelatedQuestionsBlock();
        });
      });

      blockEl.querySelectorAll('[data-rel-subtype]').forEach(btn => {
        btn.addEventListener('click', () => {
          ProceduralState.relatedSubTypeFilter = btn.getAttribute('data-rel-subtype') || 'all';
          ProceduralState.relatedExpanded = false;
          this.renderRelatedQuestionsBlock();
        });
      });

      blockEl.querySelector('#btnProcToggleExpandRelated')?.addEventListener('click', () => {
        ProceduralState.relatedExpanded = !ProceduralState.relatedExpanded;
        this.renderRelatedQuestionsBlock();
      });

      blockEl.querySelector('#btnProcAddAllToBasket')?.addEventListener('click', () => {
        const targets = filteredItems.length > 0 ? filteredItems : allItems;
        targets.forEach(it => state.selectedIds.add(it.question.id));
        if (window.ABPaperModule && typeof window.ABPaperModule.reconcileWithSelectedIds === 'function') {
          window.ABPaperModule.reconcileWithSelectedIds();
        }
        if (typeof updateStats === 'function') updateStats();
        if (typeof renderBasketDrawer === 'function') renderBasketDrawer();
        this.renderRelatedQuestionsBlock();
        if (typeof showToast === 'function') {
          showToast(`已加入 ${targets.length} 道代表题`, 'success');
        }
      });

      blockEl.querySelectorAll('.btn-proc-toggle-analysis').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = btn.getAttribute('data-id');
          const panel = document.getElementById(`proc_q_analysis_${qid}`);
          const txt = btn.querySelector('.analysis-btn-text');
          if (!panel) return;
          const isHidden = panel.classList.contains('hidden');
          panel.classList.toggle('hidden', !isHidden);
          if (txt) txt.textContent = isHidden ? '收起解析' : '答案解析';
          if (qid) {
            if (isHidden) {
              if (!ProceduralState.expandedAnalysisIds.includes(qid)) {
                ProceduralState.expandedAnalysisIds.push(qid);
              }
            } else {
              ProceduralState.expandedAnalysisIds = ProceduralState.expandedAnalysisIds.filter(id => id !== qid);
            }
          }
        });
      });

      blockEl.querySelectorAll('.btn-proc-spotlight').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = btn.getAttribute('data-id');
          if (qid && window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
            window.ClassroomSpotlight.open(qid, filteredItems.map(it => it.question.id), { scopeKey: 'procedural' });
          }
        });
      });

      blockEl.querySelectorAll('.btn-proc-screenshot').forEach(btn => {
        btn.addEventListener('click', () => {
          const card = btn.closest('.question-card');
          const qNum = btn.getAttribute('data-number') || '';
          if (card && typeof window.captureQuestionCard === 'function') {
            window.captureQuestionCard(card, btn, qNum);
          }
        });
      });

      blockEl.querySelectorAll('.btn-proc-similar').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = btn.getAttribute('data-id');
          const qNum = btn.getAttribute('data-number') || '';
          if (qid && typeof openSimilarQuestionsModal === 'function') {
            openSimilarQuestionsModal(qid, qNum);
          }
        });
      });

      blockEl.querySelectorAll('.btn-proc-toggle-cart').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = btn.getAttribute('data-id');
          if (typeof toggleCartItem === 'function') toggleCartItem(qid);
          this.renderRelatedQuestionsBlock();
        });
      });

      if (typeof renderMath === 'function') renderMath(blockEl);
    },

    // =========================================================================
    // 右侧直达动态演示工作台
    // =========================================================================
    renderDetailView(container) {
      const col = window.ProceduralKnowledgeService?.getQuestionCollectionByProcedure(ProceduralState.selectedProcedureId);
      if (!col) {
        container.innerHTML = `<div class="ui-card py-14 text-center text-xs text-[#6E6E73]">暂无可展示的程序性知识</div>`;
        return;
      }

      const p = col.procedure;
      const curAlign = getGraphAlignment(p);
      const curCat = getCatalogAlignment(p);
      const hasDemoLoaded = Boolean(window.PROCEDURAL_DYNAMIC_DEMOS && Object.prototype.hasOwnProperty.call(window.PROCEDURAL_DYNAMIC_DEMOS, p.id));
      const demoData = hasDemoLoaded ? window.PROCEDURAL_DYNAMIC_DEMOS[p.id] : null;

      // 若该小节的 6.9KB 动态演示分片尚未加载，立即按需拉取并在到达后局部重绘
      if (!hasDemoLoaded && typeof window.loadProceduralDemoById === 'function') {
        const loadingId = p.id;
        window.loadProceduralDemoById(loadingId).then((loaded) => {
          if (loaded && ProceduralState.selectedProcedureId === loadingId && document.getElementById('procDetailSection') === container) {
            this.renderDetailView(container);
            if (typeof renderMath === 'function') renderMath(container);
          }
        }).catch(() => {});
      }

      // 查找同一教材标准小节下的全部已发布程序性知识（按 curriculum-catalog.js 顺序排列）
      const sameSectionProcs = getPublishedCollections()
        .map(c => c.procedure)
        .filter(item => getCatalogAlignment(item).sectionId === curCat.sectionId)
        .sort((a, b) => getCatalogAlignment(a).procOrderInSection - getCatalogAlignment(b).procOrderInSection);

      // 后台静默预取同小节内的其他 Tab 分片，切换时 0ms 秒开
      if (sameSectionProcs.length > 1 && typeof window.loadProceduralDemoById === 'function') {
        sameSectionProcs.forEach((sp) => {
          if (sp.id !== p.id) window.loadProceduralDemoById(sp.id);
        });
      }

      const sectionTabsHtml = sameSectionProcs.length > 1 ? `
        <div class="proc-hero-tabs-wrap">
          <div class="proc-section-tabs-scroll">
            ${sameSectionProcs.map((sp, idx) => {
              const isAct = sp.id === p.id;
              return `
                <button type="button" class="proc-sec-tab ${isAct ? 'is-active' : ''}" data-switch-proc="${escapeHtml(sp.id)}">
                  <span class="proc-sec-tab-num">${idx + 1}</span>
                  <span>${renderMathText(sp.name)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      ` : '';

      // 历史返回按钮（展示标准小节名称）
      const prevHistorySnap = Array.isArray(ProceduralState.detailHistoryStack) && ProceduralState.detailHistoryStack.length > 0
        ? ProceduralState.detailHistoryStack[ProceduralState.detailHistoryStack.length - 1]
        : null;
      const prevProcObj = prevHistorySnap ? getPublishedProcedureById(prevHistorySnap.procedureId) : null;
      const prevCat = prevProcObj ? getCatalogAlignment(prevProcObj) : null;

      // 学习路径条（内嵌于头卡：前置 chip × N → 本节 → 后续 chip；超 3 条折叠为 +N；同小节自动区分序号与简称）
      const formatLinkedProcChipLabel = (linkedProc) => {
        const linkedCat = getCatalogAlignment(linkedProc);
        if (linkedCat.sectionId && linkedCat.sectionId === curCat.sectionId && sameSectionProcs.length > 1) {
          const sIdx = sameSectionProcs.findIndex(item => item.id === linkedProc.id);
          const prefix = sIdx >= 0 ? `#${sIdx + 1} ` : '';
          return `${prefix}${linkedProc.name}`;
        }
        return linkedCat.sectionTitle || getGraphAlignment(linkedProc).nodeName || linkedProc.name;
      };

      const prereqs = Array.isArray(p.prerequisites) ? p.prerequisites : [];
      const MAX_VISIBLE_PREREQS = 3;
      const buildPrereqChip = (pr, idx) => {
        const linkedProc = pr.id ? getPublishedProcedureById(pr.id) : null;
        const hiddenCls = idx >= MAX_VISIBLE_PREREQS ? ' is-extra hidden' : '';
        if (linkedProc) {
          const targetLabel = formatLinkedProcChipLabel(linkedProc);
          const fullDesc = pr.name || linkedProc.name || targetLabel;
          return `
            <button type="button" class="proc-path-chip is-prereq${hiddenCls}" data-nav-proc="${escapeHtml(linkedProc.id)}" title="${escapeHtml(fullDesc)}">
              <span>${renderMathText(targetLabel)}</span>
            </button>
          `;
        }
        const rawText = String(pr.name || '');
        const shortText = rawText.replace(/\s*[（(][^）)]*[）)]\s*/g, '').trim() || rawText;
        return `
          <span class="proc-path-chip is-muted${hiddenCls}" title="${escapeHtml(rawText)}">
            <span>${renderMathText(shortText)}</span>
          </span>
        `;
      };
      const prereqChipsHtml = prereqs.map((pr, idx) => buildPrereqChip(pr, idx)).join('');
      const extraPrereqCount = Math.max(0, prereqs.length - MAX_VISIBLE_PREREQS);
      const prereqMoreBtnHtml = extraPrereqCount > 0 ? `
        <button type="button" id="btnProcExpandPrereqs" class="proc-path-more-btn" data-extra-count="${extraPrereqCount}" title="展开其余 ${extraPrereqCount} 项前置知识">
          +${extraPrereqCount}
        </button>
      ` : '';

      const subsequentProcs = (Array.isArray(p.subsequentProcedureIds) ? p.subsequentProcedureIds : [])
        .map(sid => getPublishedProcedureById(sid))
        .filter(Boolean);
      const subsequentChipsHtml = subsequentProcs.map(sp => {
        const nextLabel = formatLinkedProcChipLabel(sp);
        return `
          <button type="button" class="proc-path-chip is-next" data-nav-proc="${escapeHtml(sp.id)}" title="后续进阶：${escapeHtml(sp.name)}">
            <span>${renderMathText(nextLabel)}</span>
            <span aria-hidden="true">→</span>
          </button>
        `;
      }).join('');

      const hasPathBar = prereqs.length > 0 || subsequentProcs.length > 0;
      const curInSecIdx = sameSectionProcs.length > 1 ? sameSectionProcs.findIndex(item => item.id === p.id) : -1;
      const curSectionShort = curInSecIdx >= 0
        ? `#${curInSecIdx + 1} 本卡`
        : (curCat.sectionTitle || curAlign.nodeName || '本节');
      const learningPathHtml = hasPathBar ? `
        <div class="proc-path" aria-label="学习路径">
          ${prereqs.length > 0 ? `
            <span class="proc-path-label">前置</span>
            ${prereqChipsHtml}
            ${prereqMoreBtnHtml}
            <span class="proc-path-arrow" aria-hidden="true">→</span>
          ` : ''}
          <span class="proc-path-chip is-current" title="当前小节：${escapeHtml(p.name)}">${escapeHtml(curSectionShort)}</span>
          ${subsequentProcs.length > 0 ? `
            <span class="proc-path-arrow" aria-hidden="true">→</span>
            <span class="proc-path-label is-next-label">进阶</span>
            ${subsequentChipsHtml}
          ` : ''}
        </div>
      ` : '';

      const gradeShort = ({ '七年级': '初一', '八年级': '初二', '九年级': '初三' })[p.grade] || p.grade;

      container.innerHTML = `
        <!-- 区块 1：一体化头卡（小节标识 + 标题 + 描述 + 学习路径条 + 同小节 Tab） -->
        <section class="ui-card proc-hero-card">
          <div class="proc-hero-meta">
            <div class="proc-hero-badges">
              <span class="proc-hero-sec-badge">${escapeHtml(curCat.sectionTitle || curAlign.nodeName)}</span>
              <span class="proc-hero-grade-badge">${escapeHtml(gradeShort)}</span>
            </div>
            ${prevProcObj ? `
              <button type="button" id="btnProcBackPrevKnowledge" class="proc-hero-back-btn" title="返回上一个浏览的知识点：${escapeHtml(prevProcObj.name)}">
                <span>← 返回</span>
                <span class="hidden sm:inline">${escapeHtml(prevCat ? prevCat.sectionTitle : prevProcObj.name)}</span>
              </button>
            ` : ''}
          </div>

          <h2 class="proc-hero-title">${renderMathText(p.name)}</h2>
          ${p.description ? `<p class="proc-hero-desc">${renderMathText(p.description)}</p>` : ''}
          ${learningPathHtml}
          ${sectionTabsHtml}
        </section>

        <!-- 区块 2 & 3：默认展开的动态演示白板 + 跟着操作 -->
        <section id="procDemoAnchor" class="scroll-mt-24">
          ${demoData ? this.buildDynamicTeachingModuleHtml(demoData) : `
            <div id="procStaticStepsCard" class="ui-card proc-block-card">
              <div class="proc-block-head">
                <div class="proc-block-title-group">
                  <svg class="proc-block-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                  <h3 class="proc-block-title">核心操作步骤</h3>
                </div>
                <div data-html2canvas-ignore="true" class="flex items-center gap-2 shrink-0">
                  <button type="button" id="btnProcStaticStepsScreenshot" class="q-aux-btn" title="截图复制核心操作步骤">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"></path></svg>
                    <span class="screenshot-btn-text">截图复制</span>
                  </button>
                </div>
              </div>
              ${Array.isArray(p.steps) && p.steps.length > 0 ? `
                <ol class="space-y-2.5">
                  ${p.steps.map(st => `
                    <li class="proc-static-step-item">
                      <div class="flex items-center gap-2">
                        <span class="proc-static-step-num">${escapeHtml(st.step)}</span>
                        <span class="text-xs sm:text-sm font-semibold text-[#1D1D1F]">${renderMathText(st.title)}</span>
                      </div>
                      ${st.description ? `<p class="text-xs text-[#6E6E73] leading-relaxed pl-7">${renderMathText(st.description)}</p>` : ''}
                      ${st.formula ? `<div class="text-xs text-[#0071E3] font-medium pl-7">${renderMathText(st.formula)}</div>` : ''}
                    </li>
                  `).join('')}
                </ol>
              ` : ''}
              ${Array.isArray(p.pitfalls) && p.pitfalls.length > 0 ? `
                <div class="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1.5">
                  <div class="text-xs font-bold text-amber-900">教学强调与易错提醒</div>
                  <ul class="list-disc pl-5 space-y-1 text-xs text-amber-900/90 leading-relaxed">
                    ${p.pitfalls.map(pf => `<li>${renderMathText(pf)}</li>`).join('')}
                  </ul>
                </div>
              ` : ''}
            </div>
          `}
        </section>

        <!-- 区块 4：关联题目（标题筛选与列表一体化） -->
        <section id="procRelatedQuestionsBlock" class="scroll-mt-24"></section>
      `;

      if (demoData) {
        this.bindDynamicTeachingEvents(container, demoData);
      } else {
        container.querySelector('#btnProcStaticStepsScreenshot')?.addEventListener('click', (e) => {
          const card = container.querySelector('#procStaticStepsCard');
          if (card && typeof window.captureElementScreenshot === 'function') {
            window.captureElementScreenshot(card, e.currentTarget, {
              label: p.name || '核心操作步骤',
              fileName: `${p.name || '核心操作步骤'}_步骤指引.png`
            });
          }
        });
      }

      this.renderRelatedQuestionsBlock();

      // 绑定头卡返回、前置折叠展开与同小节/路径跳转事件
      container.querySelector('#btnProcBackPrevKnowledge')?.addEventListener('click', () => {
        this.goBackDetail();
      });

      const expandPrereqBtn = container.querySelector('#btnProcExpandPrereqs');
      if (expandPrereqBtn) {
        expandPrereqBtn.addEventListener('click', () => {
          const extras = container.querySelectorAll('.proc-path-chip.is-extra');
          const willShow = Array.from(extras).some(el => el.classList.contains('hidden'));
          extras.forEach(el => el.classList.toggle('hidden', !willShow));
          const extraCnt = expandPrereqBtn.getAttribute('data-extra-count') || '';
          expandPrereqBtn.textContent = willShow ? '收起' : `+${extraCnt}`;
        });
      }

      container.querySelectorAll('.proc-sec-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-switch-proc');
          if (targetId && targetId !== ProceduralState.selectedProcedureId) {
            this.openDetail(targetId, true, { recordHistory: true });
          }
        });
      });

      container.querySelectorAll('[data-nav-proc]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-nav-proc');
          if (targetId) this.openDetail(targetId, true, { recordHistory: true });
        });
      });
    },

    // =========================================================================
    // 投屏讲题内嵌「动态演示」全屏浮层（零销毁投屏现场、100% 复用原 60fps 引擎）
    // =========================================================================
    _overlayPrevState: null,
    _overlayOnClose: null,

    openFullscreenDemoOverlay(procedureId, onClose) {
      const demoData = window.PROCEDURAL_DYNAMIC_DEMOS ? window.PROCEDURAL_DYNAMIC_DEMOS[procedureId] : null;
      if (!demoData) return false;

      // 若已有打开的浮层，先清理
      if (document.getElementById('spProcDemoOverlayHost')) {
        this.closeFullscreenDemoOverlay(true);
      }

      stopDynamicPlayback();
      this._overlayPrevState = {
        dynamicStep: ProceduralState.dynamicStep,
        currentTime: ProceduralState.currentTime,
        targetStopTime: ProceduralState.targetStopTime,
        playbackRate: ProceduralState.playbackRate,
        isContinuousMode: ProceduralState.isContinuousMode,
        activeTimelineRenderFn: ProceduralState.activeTimelineRenderFn
      };
      this._overlayOnClose = typeof onClose === 'function' ? onClose : null;

      ProceduralState.dynamicStep = 1;
      ProceduralState.currentTime = 0.0;
      ProceduralState.targetStopTime = demoData.steps?.[0]?.tEnd || 6.5;
      ProceduralState.isContinuousMode = false;

      const host = document.createElement('div');
      host.id = 'spProcDemoOverlayHost';
      host.className = 'fixed inset-0 z-[9999] no-print';
      host.innerHTML = this.buildDynamicTeachingModuleHtml(demoData);
      // Prepend so getElementById resolves overlay's controls before any hidden #procDetailSection instance
      document.body.prepend(host);

      if (typeof renderMath === 'function') {
        renderMath();
      }
      this.bindDynamicTeachingEvents(host, demoData);

      const wbStage = host.querySelector('#procWhiteboardStage');
      if (wbStage) {
        wbStage.classList.add('is-fullscreen', 'is-spotlight-overlay');
      }

      // 替换右上角按钮为醒目的「← 返回讲题现场（Esc）」
      const fsBtn = host.querySelector('#btnProcWbFullscreen');
      if (fsBtn) {
        const cloned = fsBtn.cloneNode(false);
        cloned.id = 'btnProcWbFullscreen';
        cloned.className = 'px-3 py-1 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1';
        cloned.title = '返回投屏讲题现场（快捷键 Esc）';
        cloned.innerHTML = '<span id="procWbFullscreenText">← 返回讲题现场（Esc）</span>';
        fsBtn.replaceWith(cloned);
        cloned.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.closeFullscreenDemoOverlay();
        });
      }

      if (typeof ProceduralState.activeTimelineRenderFn === 'function') {
        requestAnimationFrame(() => ProceduralState.activeTimelineRenderFn(ProceduralState.currentTime, true));
      }
      return true;
    },

    openQuestionBoardDemoOverlay(questionId, options = {}) {
      ensureQuestionDrawerDom();
      const rawEntry = window.QUESTION_BOARD_DEMOS ? window.QUESTION_BOARD_DEMOS[questionId] : null;
      const demos = Array.isArray(rawEntry) ? rawEntry : (rawEntry ? [rawEntry] : []);
      if (demos.length === 0) return false;

      const rawIdx = Number(options.solutionIndex || 0);
      const activeIdx = Math.max(0, Math.min(demos.length - 1, Number.isFinite(rawIdx) ? rawIdx : 0));
      const demoData = Object.assign({ modeBadge: '动态板书' }, demos[activeIdx]);

      if (document.getElementById('spProcDemoOverlayHost')) {
        this.closeFullscreenDemoOverlay(true);
      }

      stopDynamicPlayback();
      this._overlayPrevState = {
        dynamicStep: ProceduralState.dynamicStep,
        currentTime: ProceduralState.currentTime,
        targetStopTime: ProceduralState.targetStopTime,
        playbackRate: ProceduralState.playbackRate,
        isContinuousMode: ProceduralState.isContinuousMode,
        activeTimelineRenderFn: ProceduralState.activeTimelineRenderFn
      };
      this._overlayOnClose = typeof options.onClose === 'function' ? options.onClose : null;

      ProceduralState.dynamicStep = 1;
      ProceduralState.currentTime = 0.0;
      ProceduralState.targetStopTime = demoData.steps?.[0]?.tEnd || 6.5;
      ProceduralState.isContinuousMode = false;

      const host = document.createElement('div');
      host.id = 'spProcDemoOverlayHost';
      host.className = 'fixed inset-0 z-[9999] no-print';
      host.innerHTML = this.buildDynamicTeachingModuleHtml(demoData);
      document.body.prepend(host);

      // 一题多解 Tab 切换栏（仅当该题存在 2 个及以上解法时渲染）
      if (demos.length > 1) {
        const stepNav = host.querySelector('#procStepTabsContainer')?.parentElement;
        if (stepNav && stepNav.parentElement) {
          const solBar = document.createElement('div');
          solBar.setAttribute('data-html2canvas-ignore', 'true');
          solBar.className = 'relative z-10 flex flex-wrap items-center gap-1.5 pb-1';
          solBar.innerHTML = `
            <span class="text-xs font-semibold text-[#6E6E73] mr-0.5">解法切换：</span>
            ${demos.map((d, idx) => `
              <button type="button" class="proc-board-sol-tab px-2.5 py-1 rounded-lg border text-xs transition ${idx === activeIdx ? 'bg-[#0071E3] text-white border-[#0071E3] font-bold shadow-sm' : 'bg-white/90 text-[#1D1D1F] border-black/10 hover:bg-[#F2F7FF] hover:border-[#C7E0FF]'}" data-sol-idx="${idx}">
                ${escapeHtml(d.title || `解法 ${idx + 1}`)}
              </button>
            `).join('')}
          `;
          stepNav.parentElement.insertBefore(solBar, stepNav);
          solBar.querySelectorAll('.proc-board-sol-tab').forEach((btn) => {
            btn.addEventListener('click', () => {
              const nextIdx = Number(btn.getAttribute('data-sol-idx') || '0');
              if (nextIdx !== activeIdx) {
                this.openQuestionBoardDemoOverlay(questionId, Object.assign({}, options, { solutionIndex: nextIdx }));
              }
            });
          });
        }
      }

      if (typeof renderMath === 'function') {
        renderMath(host);
      }
      this.bindDynamicTeachingEvents(host, demoData);

      const wbStage = host.querySelector('#procWhiteboardStage');
      if (wbStage) {
        wbStage.classList.add('is-fullscreen', 'is-spotlight-overlay');
      }

      const fsBtn = host.querySelector('#btnProcWbFullscreen');
      if (fsBtn) {
        const cloned = fsBtn.cloneNode(false);
        cloned.id = 'btnProcWbFullscreen';
        cloned.className = 'px-3 py-1 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1';
        cloned.title = '返回题库选题（快捷键 Esc）';
        cloned.innerHTML = '<span id="procWbFullscreenText">← 返回题库（Esc）</span>';
        fsBtn.replaceWith(cloned);
        cloned.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.closeFullscreenDemoOverlay();
        });
      }

      if (typeof ProceduralState.activeTimelineRenderFn === 'function') {
        requestAnimationFrame(() => ProceduralState.activeTimelineRenderFn(ProceduralState.currentTime, true));
      }
      return true;
    },

    closeFullscreenDemoOverlay(silent = false) {
      stopDynamicPlayback();
      const host = document.getElementById('spProcDemoOverlayHost');
      if (host) host.remove();

      if (this._overlayPrevState) {
        ProceduralState.dynamicStep = this._overlayPrevState.dynamicStep;
        ProceduralState.currentTime = this._overlayPrevState.currentTime;
        ProceduralState.targetStopTime = this._overlayPrevState.targetStopTime;
        ProceduralState.playbackRate = this._overlayPrevState.playbackRate;
        ProceduralState.isContinuousMode = this._overlayPrevState.isContinuousMode;
        ProceduralState.activeTimelineRenderFn = this._overlayPrevState.activeTimelineRenderFn;
        this._overlayPrevState = null;
      }

      const cb = this._overlayOnClose;
      this._overlayOnClose = null;
      if (!silent && typeof cb === 'function') {
        cb();
      }
    }
  };

  window.ProceduralState = ProceduralState;
  window.ProceduralView = ProceduralView;
})();
