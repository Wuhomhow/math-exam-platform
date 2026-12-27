function renderFallbackAnalysisBoxHtml(q) {
    const analysis = (q.analysis || '').trim();
    const detail = (q.detail || '').trim();
    const hasAnalysis = Boolean(analysis && analysis !== '略');
    const hasDetail = Boolean(detail && detail !== '略');
    const isBlockAns = /<table\b|<br\b/i.test(String(q.answer || ''));

    const answerHtml = isBlockAns
        ? `<div class="space-y-1.5">
            <div class="flex items-center space-x-2 font-bold text-[#1D1D1F]">
                <span class="w-1.5 h-1.5 rounded-full bg-[#0071E3]"></span>
                <span>参考答案：</span>
            </div>
            <div class="text-[#0071E3] font-semibold text-sm leading-relaxed pl-3.5">${formatMathHtml(q.answer)}</div>
          </div>`
        : `<div class="flex flex-wrap items-center gap-x-2 gap-y-1 font-bold text-[#1D1D1F]">
            <span class="w-1.5 h-1.5 rounded-full bg-[#0071E3]"></span>
            <span>参考答案：</span>
            <span class="text-[#0071E3] font-semibold text-sm tracking-wide">${formatMathHtml(q.answer)}</span>
          </div>`;

    return `
        ${answerHtml}
        ${hasAnalysis ? `<div class="text-[#6E6E73]"><b class="text-[#1D1D1F]">【分析】</b>${formatMathHtml(analysis)}</div>` : ''}
        ${hasDetail ? `<div class="text-[#1D1D1F] ${hasAnalysis ? 'pt-1.5 border-t border-black/10 ' : ''}leading-relaxed"><b class="text-[#1D1D1F]">【详解】</b>${formatMathHtml(detail)}</div>` : ''}
    `;
}
function getPreviewExplanation(q) {
    const detail = (q.detail || '').trim();
    if (detail && detail !== '略') return detail;
    const analysis = (q.analysis || '').trim();
    if (analysis && analysis !== '略') return analysis;
    return '';
}

function renderPreviewExplanationLine(q) {
    const exp = getPreviewExplanation(q);
    return exp ? `<div><b>【解析】</b>${formatMathHtml(exp)}</div>` : '';
}
function getDifficultyBadgeClass(diff) {
      switch (diff) {
        case '容易':
          return 'q-meta-diff is-easy';
        case '较易':
          return 'q-meta-diff is-fair';
        case '适中':
        case '中等':
          return 'q-meta-diff is-medium';
        case '较难':
          return 'q-meta-diff is-hard';
        case '困难':
          return 'q-meta-diff is-extreme';
        default:
          return 'q-meta-diff';
      }
    }
    // On-demand lazy module loader with caching (keeps initial page load light)
    const _lazyScriptCache = new Map();
    function withDataVersion(src) {
      if (!src || src.includes('?')) return src;
      if (src.startsWith('js/modules/')) {
        if (typeof location !== 'undefined' && location.protocol === 'file:') return src;
        const appVer = window.__TIDIAN_APP_VERSION__;
        return appVer ? `${src}?v=${appVer}` : src;
      }
      if (!src.startsWith('js/data/')) return src;
      const ver = src === 'js/data/ab-spaced-papers.js'
        ? (window.__AB_SPACED_VERSION__ || window.__TIDIAN_APP_VERSION__ || window.__MATH_DATA_VERSION__)
        : window.__MATH_DATA_VERSION__;
      if (!ver) return src;
      return `${src}?v=${ver}`;
    }
    function setLazyLoadingStatus(targetId, message, active) {
      const target = document.getElementById(targetId);
      if (!target) return;
      target.setAttribute('aria-busy', String(Boolean(active)));
      let note = target.querySelector(':scope > .lazy-loading-note');
      if (active) {
        if (!note) {
          note = document.createElement('p');
          note.className = 'lazy-loading-note';
          note.setAttribute('role', 'status');
          target.prepend(note);
        }
        note.textContent = message;
      } else {
        note?.remove();
      }
    }
    function loadScriptAssetOnce(src) {
      const effectiveSrc = withDataVersion(src);
      if (_lazyScriptCache.has(effectiveSrc)) return _lazyScriptCache.get(effectiveSrc);
      const existing = document.querySelector(`script[src="${effectiveSrc}"], script[src="${src}"]`);
      if (existing && existing.dataset.loaded === 'true') {
        const done = Promise.resolve();
        _lazyScriptCache.set(effectiveSrc, done);
        return done;
      }
      const promise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = effectiveSrc;
        script.async = true;
        script.onload = () => {
          script.dataset.loaded = 'true';
          resolve();
        };
        script.onerror = () => {
          _lazyScriptCache.delete(effectiveSrc);
          if (script.parentNode) script.parentNode.removeChild(script);
          reject(new Error(`Failed to load module: ${effectiveSrc}`));
        };
        document.body.appendChild(script);
      });
      _lazyScriptCache.set(effectiveSrc, promise);
      return promise;
    }

    let _mathExplanationsPromise = null;
    function ensureMathExplanationsLoaded() {
      if (window.__MATH_EXPLANATIONS_LOADED__) return Promise.resolve();
      if (typeof isPhysicsSubject === 'function' && isPhysicsSubject()) return Promise.resolve();
      if (typeof isEnglishSubject === 'function' && isEnglishSubject()) return Promise.resolve();
      if (_mathExplanationsPromise) return _mathExplanationsPromise;
      _mathExplanationsPromise = loadScriptAssetOnce('js/data/questions-explanations.js')
        .then(() => {
          window.__MATH_EXPLANATIONS_LOADED__ = true;
          if (typeof window.clearSimilarityCache === 'function') window.clearSimilarityCache();
        })
        .catch((err) => {
          _mathExplanationsPromise = null;
          console.error(err);
          throw err;
        });
      return _mathExplanationsPromise;
    }
    window.ensureMathExplanationsLoaded = ensureMathExplanationsLoaded;

    let _fullMathBankPromise = null;
    function ensureFullMathBankLoaded() {
      if (window.__MATH_FULL_BANK_LOADED__) return Promise.resolve();
      if (_fullMathBankPromise) return _fullMathBankPromise;
      const captured = {};
      const loadLiteOrFull = () => loadScriptAssetOnce('js/data/questions-lite.js').catch(() => {
        window.__MATH_EXPLANATIONS_LOADED__ = true;
        return loadScriptAssetOnce('js/data/questions.js');
      }).then(() => {
        if (window.QUESTION_BANK && window.QUESTION_BANK !== window.PHYSICS_QUESTION_BANK) {
          captured.QUESTION_BANK = window.QUESTION_BANK;
        }
        if (_activeDataSubject === 'physics' && window.PHYSICS_QUESTION_BANK) {
          window.QUESTION_BANK = window.PHYSICS_QUESTION_BANK;
        }
      });
      const loadQuestionKnowledge = () => loadScriptAssetOnce('js/data/question-knowledge.js').then(() => {
        if (window.QUESTION_KNOWLEDGE && window.QUESTION_KNOWLEDGE !== window.PHYSICS_QUESTION_KNOWLEDGE) {
          captured.QUESTION_KNOWLEDGE = window.QUESTION_KNOWLEDGE;
        }
        if (window.QUESTION_KNOWLEDGE_MAP && window.QUESTION_KNOWLEDGE_MAP !== window.PHYSICS_QUESTION_KNOWLEDGE_MAP && window.QUESTION_KNOWLEDGE_MAP !== window.PHYSICS_QUESTION_KNOWLEDGE) {
          captured.QUESTION_KNOWLEDGE_MAP = window.QUESTION_KNOWLEDGE_MAP;
        }
        if (_activeDataSubject === 'physics' && window.PHYSICS_QUESTION_KNOWLEDGE) {
          window.QUESTION_KNOWLEDGE = window.PHYSICS_QUESTION_KNOWLEDGE;
          window.QUESTION_KNOWLEDGE_MAP = window.PHYSICS_QUESTION_KNOWLEDGE_MAP || window.PHYSICS_QUESTION_KNOWLEDGE;
        }
      });
      const loadKnowledgeRelations = () => loadScriptAssetOnce('js/data/knowledge-relations.js').then(() => {
        if (window.KNOWLEDGE_RELATIONS && window.KNOWLEDGE_RELATIONS !== window.PHYSICS_KNOWLEDGE_RELATIONS) {
          captured.KNOWLEDGE_RELATIONS = window.KNOWLEDGE_RELATIONS;
        }
        if (_activeDataSubject === 'physics' && window.PHYSICS_KNOWLEDGE_RELATIONS) {
          window.KNOWLEDGE_RELATIONS = window.PHYSICS_KNOWLEDGE_RELATIONS;
        }
      });
      const loadQuestionCatalogMap = () => loadScriptAssetOnce('js/data/question-catalog-map.js').then(() => {
        if (window.QUESTION_CATALOG_MAP && window.QUESTION_CATALOG_MAP !== window.PHYSICS_QUESTION_CATALOG_MAP) {
          captured.QUESTION_CATALOG_MAP = window.QUESTION_CATALOG_MAP;
        }
        if (_activeDataSubject === 'physics' && window.PHYSICS_QUESTION_CATALOG_MAP) {
          window.QUESTION_CATALOG_MAP = window.PHYSICS_QUESTION_CATALOG_MAP;
        }
      });
      _fullMathBankPromise = Promise.all([
        loadLiteOrFull(),
        loadQuestionKnowledge(),
        loadKnowledgeRelations(),
        loadQuestionCatalogMap()
      ]).then(() => {
        window.__MATH_FULL_BANK_LOADED__ = true;
        const loadedBank = captured.QUESTION_BANK
          || (window.QUESTION_BANK !== window.PHYSICS_QUESTION_BANK ? window.QUESTION_BANK : null)
          || window.__MATH_DATA_SNAPSHOT__?.QUESTION_BANK;
        if (typeof window.normalizeMissingOptionLetters === 'function' && Array.isArray(loadedBank)) {
          window.normalizeMissingOptionLetters(loadedBank);
        }
        _ensureMathDataSnapshot();
        if (window.__MATH_DATA_SNAPSHOT__) {
          if (loadedBank) window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK = loadedBank;
          if (captured.QUESTION_KNOWLEDGE) window.__MATH_DATA_SNAPSHOT__.QUESTION_KNOWLEDGE = captured.QUESTION_KNOWLEDGE;
          if (captured.QUESTION_KNOWLEDGE_MAP) {
            window.__MATH_DATA_SNAPSHOT__.QUESTION_KNOWLEDGE_MAP = captured.QUESTION_KNOWLEDGE_MAP;
          } else if (captured.QUESTION_KNOWLEDGE) {
            window.__MATH_DATA_SNAPSHOT__.QUESTION_KNOWLEDGE_MAP = captured.QUESTION_KNOWLEDGE;
          }
          if (captured.KNOWLEDGE_RELATIONS) window.__MATH_DATA_SNAPSHOT__.KNOWLEDGE_RELATIONS = captured.KNOWLEDGE_RELATIONS;
          if (captured.QUESTION_CATALOG_MAP) window.__MATH_DATA_SNAPSHOT__.QUESTION_CATALOG_MAP = captured.QUESTION_CATALOG_MAP;
        }
        // Guard race: if user switched to physics while math scripts were downloading, restore physics globals
        if (_activeDataSubject === 'physics') {
          if (window.PHYSICS_QUESTION_BANK) window.QUESTION_BANK = window.PHYSICS_QUESTION_BANK;
          if (window.PHYSICS_QUESTION_KNOWLEDGE) {
            window.QUESTION_KNOWLEDGE = window.PHYSICS_QUESTION_KNOWLEDGE;
            window.QUESTION_KNOWLEDGE_MAP = window.PHYSICS_QUESTION_KNOWLEDGE_MAP || window.PHYSICS_QUESTION_KNOWLEDGE;
          }
          if (window.PHYSICS_KNOWLEDGE_RELATIONS) window.KNOWLEDGE_RELATIONS = window.PHYSICS_KNOWLEDGE_RELATIONS;
          if (window.PHYSICS_QUESTION_CATALOG_MAP) window.QUESTION_CATALOG_MAP = window.PHYSICS_QUESTION_CATALOG_MAP;
          return;
        }
        if (window.__MATH_DATA_SNAPSHOT__) {
          const snap = window.__MATH_DATA_SNAPSHOT__;
          if (snap.QUESTION_BANK) window.QUESTION_BANK = snap.QUESTION_BANK;
          if (snap.QUESTION_KNOWLEDGE) window.QUESTION_KNOWLEDGE = snap.QUESTION_KNOWLEDGE;
          if (snap.QUESTION_KNOWLEDGE_MAP) window.QUESTION_KNOWLEDGE_MAP = snap.QUESTION_KNOWLEDGE_MAP;
          if (snap.KNOWLEDGE_RELATIONS) window.KNOWLEDGE_RELATIONS = snap.KNOWLEDGE_RELATIONS;
          if (snap.QUESTION_CATALOG_MAP) window.QUESTION_CATALOG_MAP = snap.QUESTION_CATALOG_MAP;
        }
        _pedagogyTagCache = null;
        if (typeof window.clearSimilarityCache === 'function') window.clearSimilarityCache();
        if (window.GraphData && typeof window.GraphData.init === 'function') {
          window.GraphData.initialized = false;
          window.GraphData.init(true);
          window._graphDataInitialized = true;
        }
        if (window.CurriculumCatalogService && typeof window.CurriculumCatalogService.clearCache === 'function') {
          window.CurriculumCatalogService.clearCache();
        }
        if (typeof window.revalidateMathBasketIds === 'function') {
          window.revalidateMathBasketIds();
        }
        if (typeof isEnglishSubject !== 'function' || !isEnglishSubject()) {
          if (typeof buildChapterNavigation === 'function') buildChapterNavigation();
          if (typeof window.validateActiveSubjectFilters === 'function' && window.validateActiveSubjectFilters()) {
            if (typeof buildChapterNavigation === 'function') buildChapterNavigation();
          }
          if (typeof syncUiToState === 'function') syncUiToState();
          if (typeof updateStats === 'function') updateStats();
          if (typeof renderBasketDrawer === 'function') renderBasketDrawer();
          if (state.currentView === 'bank') {
            renderQuestionList();
          } else if (state.currentView === 'paper') {
            renderPaper();
          } else if (state.currentView === 'myPapers' && window.MyPapersModule && typeof window.MyPapersModule.render === 'function') {
            window.MyPapersModule.render();
          } else if (state.currentView === 'graph' && window.GraphFilter && window._graphModulesInitialized) {
            window.GraphFilter.refreshAllViews({ keepNetworkTransform: true });
            setTimeout(renderMath, 50);
          }
        }
        // Idle-warm procedural data & question board demos after full bank settles
        const warmProc = () => {
          if (!window.__MATH_PROCEDURAL_DATA_LOADED__) {
            ensureProceduralDataLoaded().catch(() => {});
          }
          if (!window.__MATH_BOARD_DEMOS_LOADED__) {
            ensureQuestionBoardDemosLoaded().catch(() => {});
          }
        };
        if (typeof window.requestIdleCallback === 'function') {
          window.requestIdleCallback(warmProc, { timeout: 3000 });
        } else {
          setTimeout(warmProc, 1500);
        }
      }).catch((err) => {
        _fullMathBankPromise = null;
        console.error(err);
        if (typeof showToast === 'function') showToast('完整题库加载失败，请刷新重试', 'warn');
        throw err;
      });
      return _fullMathBankPromise;
    }
    window.ensureFullMathBankLoaded = ensureFullMathBankLoaded;

    let _proceduralDataPromise = null;
    function ensureProceduralDataLoaded() {
      if (window.__MATH_PROCEDURAL_DATA_LOADED__) return Promise.resolve();
      if (_proceduralDataPromise) return _proceduralDataPromise;
      const captured = {};
      const loadProcKnowledge = () => loadScriptAssetOnce('js/data/procedural-knowledge.js').then(() => {
        if (window.PROCEDURAL_KNOWLEDGE && window.PROCEDURAL_KNOWLEDGE !== window.PHYSICS_PROCEDURAL_KNOWLEDGE) {
          captured.PROCEDURAL_KNOWLEDGE = window.PROCEDURAL_KNOWLEDGE;
        }
        if (_activeDataSubject === 'physics' && window.PHYSICS_PROCEDURAL_KNOWLEDGE) {
          window.PROCEDURAL_KNOWLEDGE = window.PHYSICS_PROCEDURAL_KNOWLEDGE;
        }
      });
      const loadQuestionProcs = () => loadScriptAssetOnce('js/data/question-procedures.js').then(() => {
        if (window.QUESTION_PROCEDURES && window.QUESTION_PROCEDURES !== window.PHYSICS_QUESTION_PROCEDURES) {
          captured.QUESTION_PROCEDURES = window.QUESTION_PROCEDURES;
        }
        if (_activeDataSubject === 'physics' && window.PHYSICS_QUESTION_PROCEDURES) {
          window.QUESTION_PROCEDURES = window.PHYSICS_QUESTION_PROCEDURES;
        }
      });
      _proceduralDataPromise = Promise.all([
        loadProcKnowledge(),
        loadQuestionProcs()
      ]).then(() => {
        window.__MATH_PROCEDURAL_DATA_LOADED__ = true;
        _ensureMathDataSnapshot();
        if (window.__MATH_DATA_SNAPSHOT__) {
          if (captured.PROCEDURAL_KNOWLEDGE) window.__MATH_DATA_SNAPSHOT__.PROCEDURAL_KNOWLEDGE = captured.PROCEDURAL_KNOWLEDGE;
          if (captured.QUESTION_PROCEDURES) window.__MATH_DATA_SNAPSHOT__.QUESTION_PROCEDURES = captured.QUESTION_PROCEDURES;
        }
        if (_activeDataSubject === 'physics') {
          if (window.PHYSICS_PROCEDURAL_KNOWLEDGE) window.PROCEDURAL_KNOWLEDGE = window.PHYSICS_PROCEDURAL_KNOWLEDGE;
          if (window.PHYSICS_QUESTION_PROCEDURES) window.QUESTION_PROCEDURES = window.PHYSICS_QUESTION_PROCEDURES;
          return;
        }
        if (window.__MATH_DATA_SNAPSHOT__) {
          if (window.__MATH_DATA_SNAPSHOT__.PROCEDURAL_KNOWLEDGE) window.PROCEDURAL_KNOWLEDGE = window.__MATH_DATA_SNAPSHOT__.PROCEDURAL_KNOWLEDGE;
          if (window.__MATH_DATA_SNAPSHOT__.QUESTION_PROCEDURES) window.QUESTION_PROCEDURES = window.__MATH_DATA_SNAPSHOT__.QUESTION_PROCEDURES;
        }
        _pedagogyTagCache = null;
        if (typeof window.clearSimilarityCache === 'function') window.clearSimilarityCache();
        if (window.CurriculumCatalogService && typeof window.CurriculumCatalogService.clearCache === 'function') {
          window.CurriculumCatalogService.clearCache();
        }
        if ((typeof isEnglishSubject !== 'function' || !isEnglishSubject()) && (typeof isPhysicsSubject !== 'function' || !isPhysicsSubject())) {
          if (typeof buildChapterNavigation === 'function') buildChapterNavigation();
          if (state.currentView === 'bank' && typeof state.chapterFilter === 'string' && (state.chapterFilter.startsWith('proc:') || state.chapterFilter.startsWith('section:') || state.chapterFilter.startsWith('kp:'))) {
            renderQuestionList();
          } else if (state.currentView === 'procedural' && window.ProceduralView && typeof window.ProceduralView.render === 'function') {
            window.ProceduralView.render();
          }
        }
      }).catch((err) => {
        _proceduralDataPromise = null;
        console.error(err);
        throw err;
      });
      return _proceduralDataPromise;
    }
    window.ensureProceduralDataLoaded = ensureProceduralDataLoaded;

    let _questionBoardDemosPromise = null;
    function ensureQuestionBoardDemosLoaded() {
      if (window.__MATH_BOARD_DEMOS_LOADED__) return Promise.resolve();
      if (typeof isPhysicsSubject === 'function' && isPhysicsSubject()) return Promise.resolve();
      if (typeof isEnglishSubject === 'function' && isEnglishSubject()) return Promise.resolve();
      if (_questionBoardDemosPromise) return _questionBoardDemosPromise;
      _questionBoardDemosPromise = loadScriptAssetOnce('js/data/question-board-demos.js').then(() => {
        window.__MATH_BOARD_DEMOS_LOADED__ = true;
        if (state.currentView === 'bank' && !(typeof isPhysicsSubject === 'function' && isPhysicsSubject()) && !(typeof isEnglishSubject === 'function' && isEnglishSubject())) {
          const hasVisibleMatch = Array.from(document.querySelectorAll('#questionList .question-card')).some(el => {
            const qid = el.getAttribute('data-id');
            return Boolean(qid && window.QUESTION_BOARD_DEMOS && Array.isArray(window.QUESTION_BOARD_DEMOS[qid]) && window.QUESTION_BOARD_DEMOS[qid].length > 0);
          });
          if (hasVisibleMatch) renderQuestionList();
        }
      }).catch((err) => {
        _questionBoardDemosPromise = null;
        console.error(err);
        throw err;
      });
      return _questionBoardDemosPromise;
    }
    window.ensureQuestionBoardDemosLoaded = ensureQuestionBoardDemosLoaded;

    async function openQuestionBoardDemo(questionId) {
      if (!questionId) return;
      try {
        await Promise.all([
          ensureQuestionBoardDemosLoaded(),
          window.ProceduralView ? Promise.resolve() : loadScriptAssetOnce('js/modules/procedural/procedural-view.js')
        ]);
        if (window.ProceduralView && typeof window.ProceduralView.openQuestionBoardDemoOverlay === 'function') {
          const opened = window.ProceduralView.openQuestionBoardDemoOverlay(questionId);
          if (!opened && typeof showToast === 'function') {
            showToast('该题暂未配置动态板书', 'info');
          }
        }
      } catch (err) {
        console.error(err);
        if (typeof showToast === 'function') showToast('动态板书模块加载失败，请重试', 'warn');
      }
    }
    window.openQuestionBoardDemo = openQuestionBoardDemo;

    let _spotlightPromise = null;
    function ensureSpotlightLoaded() {
      if (window.ClassroomSpotlight && !window.ClassroomSpotlight.__isLazyProxy) {
        return Promise.resolve(window.ClassroomSpotlight);
      }
      if (_spotlightPromise) return _spotlightPromise;
      _spotlightPromise = (async () => {
        const isMathSub = !(typeof isPhysicsSubject === 'function' && isPhysicsSubject()) && !(typeof isEnglishSubject === 'function' && isEnglishSubject());
        await Promise.all([
          loadScriptAssetOnce('js/modules/spotlight-ink.js?v=20261227c'),
          isMathSub ? ensureMathExplanationsLoaded().catch(() => {}) : Promise.resolve()
        ]);
        await loadScriptAssetOnce('js/modules/spotlight.js?v=20261227c');
        return window.ClassroomSpotlight;
      })().catch((err) => {
        _spotlightPromise = null;
        console.error(err);
        if (typeof showToast === 'function') showToast('课堂投屏模块加载失败，请重试', 'warn');
        throw err;
      });
      return _spotlightPromise;
    }
    window.ensureSpotlightLoaded = ensureSpotlightLoaded;

    if (!window.ClassroomSpotlight) {
      window.ClassroomSpotlight = {
        __isLazyProxy: true,
        open(...args) {
          return ensureSpotlightLoaded().then((mod) => {
            if (mod && !mod.__isLazyProxy && typeof mod.open === 'function') {
              return mod.open(...args);
            }
          });
        },
        resolvePaperScopeKey(paperId) {
          return paperId ? `paper:${paperId}` : 'paper:default';
        }
      };
    }

    let _graphModulesPromise = null;
    function ensureGraphModulesLoaded() {
      const needMathFull = !(typeof isPhysicsSubject === 'function' && isPhysicsSubject()) && !window.__MATH_FULL_BANK_LOADED__;
      if (window.GraphFilter && window._graphModulesInitialized && !needMathFull) return Promise.resolve();
      if (_graphModulesPromise) return _graphModulesPromise;
      setLazyLoadingStatus('viewKnowledgeGraph', '正在加载知识图谱…', true);
      _graphModulesPromise = (async () => {
        await Promise.all([
          needMathFull ? ensureFullMathBankLoaded() : Promise.resolve(),
          (async () => {
            await loadScriptAssetOnce('js/modules/knowledge-graph/graph-filter.js');
            await loadScriptAssetOnce('js/modules/knowledge-graph/graph-tree.js');
            await loadScriptAssetOnce('js/modules/knowledge-graph/graph-network.js');
          })()
        ]);
        if (!window._graphModulesInitialized) {
          if (window.GraphData && !window._graphDataInitialized) {
            window.GraphData.init();
            window._graphDataInitialized = true;
          }
          if (window.GraphFilter) window.GraphFilter.init();
          if (window.GraphDetail) window.GraphDetail.bindQuestionFilterBar();
          window._graphModulesInitialized = true;
        }
        setLazyLoadingStatus('viewKnowledgeGraph', '', false);
      })().catch((err) => {
        _graphModulesPromise = null;
        setLazyLoadingStatus('viewKnowledgeGraph', '', false);
        console.error(err);
        if (typeof showToast === 'function') showToast('知识图谱模块加载失败，请重试', 'warn');
        throw err;
      });
      return _graphModulesPromise;
    }
    window.ensureGraphModulesLoaded = ensureGraphModulesLoaded;

    const _procDemoFetchCache = new Map();
    let _fullProcDemosFallbackPromise = null;

    function resolvePreferredMathProcedureId() {
      try {
        const h = String(window.location.hash || '');
        const m = h.match(/^#\/procedural\/([^/?#]+)/);
        if (m && m[1]) return decodeURIComponent(m[1]);
        const saved = localStorage.getItem('math_exam_last_procedural_id_v1');
        if (saved) return saved;
      } catch (_) {}
      return 'P01';
    }

    function loadProceduralDemoById(procedureId) {
      if (!procedureId) return Promise.resolve(null);
      const isPhy = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
      if (isPhy) {
        const phyMap = window.PHYSICS_PROCEDURAL_DYNAMIC_DEMOS || window.PROCEDURAL_DYNAMIC_DEMOS || {};
        return Promise.resolve(phyMap[procedureId] || null);
      }
      if (!window.PROCEDURAL_DYNAMIC_DEMOS) window.PROCEDURAL_DYNAMIC_DEMOS = {};
      if (Object.prototype.hasOwnProperty.call(window.PROCEDURAL_DYNAMIC_DEMOS, procedureId)) {
        return Promise.resolve(window.PROCEDURAL_DYNAMIC_DEMOS[procedureId]);
      }
      if (_procDemoFetchCache.has(procedureId)) {
        return _procDemoFetchCache.get(procedureId);
      }
      const safeId = encodeURIComponent(String(procedureId).replace(/\//g, '_'));
      const p = (async () => {
        try {
          if (typeof fetch === 'function' && window.location.protocol !== 'file:') {
            const resp = await fetch(`js/data/procedural-demos/${safeId}.json`, { cache: 'force-cache' });
            if (resp.ok) {
              const data = await resp.json();
              window.PROCEDURAL_DYNAMIC_DEMOS[procedureId] = data;
              if (window.__MATH_DATA_SNAPSHOT__) {
                if (!window.__MATH_DATA_SNAPSHOT__.PROCEDURAL_DYNAMIC_DEMOS) {
                  window.__MATH_DATA_SNAPSHOT__.PROCEDURAL_DYNAMIC_DEMOS = {};
                }
                window.__MATH_DATA_SNAPSHOT__.PROCEDURAL_DYNAMIC_DEMOS[procedureId] = data;
              }
              return data;
            }
            if (resp.status === 404) {
              window.PROCEDURAL_DYNAMIC_DEMOS[procedureId] = null;
              return null;
            }
          }
        } catch (_) {}
        // file:// 协议或网络异常时自动无缝回退加载全量脚本
        if (!_fullProcDemosFallbackPromise) {
          _fullProcDemosFallbackPromise = loadScriptAssetOnce('js/data/procedural-dynamic-demos.js').then(() => {
            if (window.__MATH_DATA_SNAPSHOT__ && window.PROCEDURAL_DYNAMIC_DEMOS) {
              window.__MATH_DATA_SNAPSHOT__.PROCEDURAL_DYNAMIC_DEMOS = window.PROCEDURAL_DYNAMIC_DEMOS;
            }
          }).catch(() => {
            _fullProcDemosFallbackPromise = null;
          });
        }
        await _fullProcDemosFallbackPromise;
        return (window.PROCEDURAL_DYNAMIC_DEMOS && window.PROCEDURAL_DYNAMIC_DEMOS[procedureId]) || null;
      })();
      _procDemoFetchCache.set(procedureId, p);
      return p;
    }
    window.loadProceduralDemoById = loadProceduralDemoById;

    let _proceduralModulesPromise = null;
    function ensureProceduralModulesLoaded(targetProcedureId) {
      const isPhy = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
      const needMathData = !isPhy && (!window.__MATH_FULL_BANK_LOADED__ || !window.__MATH_PROCEDURAL_DATA_LOADED__);
      if (window.ProceduralView && window._proceduralModulesInitialized && !needMathData) {
        return targetProcedureId ? loadProceduralDemoById(targetProcedureId).then(() => {}) : Promise.resolve();
      }
      if (_proceduralModulesPromise) return _proceduralModulesPromise;
      setLazyLoadingStatus('viewProceduralKnowledge', '正在加载动态演示…', true);
      _proceduralModulesPromise = (async () => {
        const wasPhysics = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
        const pid = targetProcedureId || (wasPhysics ? null : resolvePreferredMathProcedureId());
        if (!wasPhysics && !window.PROCEDURAL_DYNAMIC_DEMOS) {
          window.PROCEDURAL_DYNAMIC_DEMOS = {};
        }
        if (wasPhysics && window.PHYSICS_PROCEDURAL_DYNAMIC_DEMOS) {
          window.PROCEDURAL_DYNAMIC_DEMOS = window.PHYSICS_PROCEDURAL_DYNAMIC_DEMOS;
        }
        // 并行加载：完整数学题库/程序性数据/详解包（如未就绪） + procedural-view.js + 当前小节 JSON 分片
        await Promise.all([
          !wasPhysics ? ensureFullMathBankLoaded() : Promise.resolve(),
          !wasPhysics ? ensureProceduralDataLoaded() : Promise.resolve(),
          !wasPhysics ? ensureMathExplanationsLoaded().catch(() => {}) : Promise.resolve(),
          loadScriptAssetOnce('js/modules/procedural/procedural-view.js'),
          pid ? loadProceduralDemoById(pid) : Promise.resolve()
        ]);
        if (!window._proceduralModulesInitialized && window.ProceduralView) {
          window.ProceduralView.init({ skipInitialRender: true });
          window._proceduralModulesInitialized = true;
        }
        setLazyLoadingStatus('viewProceduralKnowledge', '', false);
      })().catch((err) => {
        _proceduralModulesPromise = null;
        setLazyLoadingStatus('viewProceduralKnowledge', '', false);
        console.error(err);
        if (typeof showToast === 'function') showToast('程序性知识模块加载失败，请重试', 'warn');
        throw err;
      });
      return _proceduralModulesPromise;
    }
    window.ensureProceduralModulesLoaded = ensureProceduralModulesLoaded;

    // 悬停/触碰导航时预热程序性知识模块（不再用定时器与首屏完整题库抢带宽）
    function scheduleProceduralPrewarm() {
      const prewarm = () => {
        if (window._proceduralModulesInitialized || _proceduralModulesPromise) return;
        const pid = resolvePreferredMathProcedureId();
        loadProceduralDemoById(pid);
        ensureProceduralModulesLoaded(pid).catch(() => {});
      };
      document.getElementById('navProceduralBtn')?.addEventListener('pointerenter', prewarm, { once: true });
      document.getElementById('mobileNavProcedural')?.addEventListener('touchstart', prewarm, { once: true, passive: true });
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', scheduleProceduralPrewarm, { once: true });
    } else {
      scheduleProceduralPrewarm();
    }

    let _abSpacedDataPromise = null;
    function ensureAbSpacedDataLoaded() {
      if (Array.isArray(window.AB_SPACED_CURATED_PAPERS) && window.AB_SPACED_CURATED_PAPERS.length > 0) {
        return Promise.resolve(window.AB_SPACED_CURATED_PAPERS);
      }
      if (_abSpacedDataPromise) return _abSpacedDataPromise;
      _abSpacedDataPromise = loadScriptAssetOnce('js/data/ab-spaced-papers.js')
        .then(() => window.AB_SPACED_CURATED_PAPERS || [])
        .catch((err) => {
          _abSpacedDataPromise = null;
          console.error('Failed to load ab-spaced-papers.js:', err);
          throw err;
        });
      return _abSpacedDataPromise;
    }
    window.ensureAbSpacedDataLoaded = ensureAbSpacedDataLoaded;

    let _docxExportPromise = null;
    function ensureDocxExportLoaded() {
      const needMathExp = !(typeof isPhysicsSubject === 'function' && isPhysicsSubject()) && !(typeof isEnglishSubject === 'function' && isEnglishSubject()) && !window.__MATH_EXPLANATIONS_LOADED__;
      if ((typeof window.exportWordDoc === 'function' || typeof exportWordDoc === 'function') && !needMathExp) return Promise.resolve();
      if (_docxExportPromise) return _docxExportPromise;
      _docxExportPromise = Promise.all([
        loadScriptAssetOnce('js/modules/docx-export.js'),
        needMathExp ? ensureMathExplanationsLoaded().catch(() => {}) : Promise.resolve()
      ]).then(() => {}).catch((err) => {
        _docxExportPromise = null;
        console.error(err);
        if (typeof showToast === 'function') showToast('Word 导出模块加载失败，请重试', 'warn');
        throw err;
      });
      return _docxExportPromise;
    }
    window.ensureDocxExportLoaded = ensureDocxExportLoaded;

    let _englishBankPromise = null;
    function ensureEnglishBankLoaded() {
      if (Array.isArray(window.ENGLISH_QUESTION_BANK) && window.ENGLISH_QUESTION_BANK.length > 0) {
        return Promise.resolve();
      }
      if (_englishBankPromise) return _englishBankPromise;
      const summary = document.getElementById('bankResultSummary');
      if (summary) { summary.textContent = '正在加载英语题库…'; summary.setAttribute('aria-busy', 'true'); }
      _englishBankPromise = loadScriptAssetOnce('js/data/english-questions.js').then(() => {
        if (typeof restoreEnglishBasketFromStorage === 'function') {
          restoreEnglishBasketFromStorage();
        }
      }).catch((err) => {
        _englishBankPromise = null;
        console.error(err);
        if (typeof showToast === 'function') showToast('英语题库加载失败，请重试', 'warn');
        throw err;
      });
      return _englishBankPromise;
    }
    window.ensureEnglishBankLoaded = ensureEnglishBankLoaded;

    const _lazyStylesheetCache = new Map();
    function loadStylesheetAssetOnce(href) {
      if (_lazyStylesheetCache.has(href)) return _lazyStylesheetCache.get(href);
      const existing = document.querySelector(`link[rel="stylesheet"][href="${href}"]`);
      if (existing && existing.dataset.loaded === 'true') {
        const done = Promise.resolve();
        _lazyStylesheetCache.set(href, done);
        return done;
      }
      const promise = new Promise((resolve, reject) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = () => {
          link.dataset.loaded = 'true';
          resolve();
        };
        link.onerror = () => {
          _lazyStylesheetCache.delete(href);
          if (link.parentNode) link.parentNode.removeChild(link);
          reject(new Error(`Failed to load stylesheet: ${href}`));
        };
        document.head.appendChild(link);
      });
      _lazyStylesheetCache.set(href, promise);
      return promise;
    }

    let _englishVocabPromise = null;
    function ensureEnglishVocabLoaded() {
      if (window.EnglishVocabModule && window.SpotlightInk && Array.isArray(window.ENGLISH_VOCAB_WORDS) && window.ENGLISH_VOCAB_WORDS.length > 0) {
        return Promise.resolve();
      }
      if (_englishVocabPromise) return _englishVocabPromise;
      _englishVocabPromise = (async () => {
        await Promise.all([
          loadStylesheetAssetOnce('css/english-vocab.css?v=20261220'),
          loadScriptAssetOnce('js/data/english-vocab-words.js'),
          loadScriptAssetOnce('js/modules/spotlight-ink.js?v=20261227c')
        ]);
        await loadScriptAssetOnce('js/modules/english-vocab.js?v=20261227');
      })().catch((err) => {
        _englishVocabPromise = null;
        console.error(err);
        if (typeof showToast === 'function') showToast('高频词句模块加载失败，请重试', 'warn');
        throw err;
      });
      return _englishVocabPromise;
    }
    window.ensureEnglishVocabLoaded = ensureEnglishVocabLoaded;

    let _englishImageBase64Promise = null;
    function ensureEnglishImageBase64Loaded() {
      if (window._englishImageBase64Loaded) return Promise.resolve();
      if (_englishImageBase64Promise) return _englishImageBase64Promise;
      _englishImageBase64Promise = loadScriptAssetOnce('js/data/images-base64-en.js').then(() => {
        window._englishImageBase64Loaded = true;
      }).catch((err) => {
        _englishImageBase64Promise = null;
        console.error(err);
        throw err;
      });
      return _englishImageBase64Promise;
    }
    window.ensureEnglishImageBase64Loaded = ensureEnglishImageBase64Loaded;

    let _englishDocxExportPromise = null;
    function ensureEnglishDocxExportLoaded() {
      if (typeof window.exportEnglishWordDoc === 'function') return Promise.resolve();
      if (_englishDocxExportPromise) return _englishDocxExportPromise;
      _englishDocxExportPromise = (async () => {
        await ensureDocxExportLoaded();
        await loadScriptAssetOnce('js/modules/docx-export-english.js');
      })().catch((err) => {
        _englishDocxExportPromise = null;
        console.error(err);
        if (typeof showToast === 'function') showToast('英语 Word 导出模块加载失败，请重试', 'warn');
        throw err;
      });
      return _englishDocxExportPromise;
    }
    window.ensureEnglishDocxExportLoaded = ensureEnglishDocxExportLoaded;

    let _physicsDataPromise = null;
    function ensurePhysicsDataLoaded() {
      if (window._physicsDataLoaded && Array.isArray(window.PHYSICS_QUESTION_BANK)) {
        return Promise.resolve();
      }
      if (_physicsDataPromise) return _physicsDataPromise;
      const summary = document.getElementById('bankResultSummary');
      if (summary) { summary.textContent = '正在加载物理题库…'; summary.setAttribute('aria-busy', 'true'); }
      const assets = [
        'js/data/physics-questions.js',
        'js/data/physics-knowledge-nodes.js',
        'js/data/physics-knowledge-relations.js',
        'js/data/physics-question-knowledge.js',
        'js/data/physics-curriculum-catalog.js',
        'js/data/physics-question-catalog-map.js',
        'js/data/physics-procedural-knowledge.js',
        'js/data/physics-question-procedures.js',
        'js/data/physics-procedural-dynamic-demos.js'
      ];
      _physicsDataPromise = Promise.all(assets.map(src => loadScriptAssetOnce(src))).then(() => {
        window._physicsDataLoaded = true;
      }).catch((err) => {
        _physicsDataPromise = null;
        console.error(err);
        if (typeof showToast === 'function') showToast('物理题库数据加载失败，请重试', 'warn');
        throw err;
      });
      return _physicsDataPromise;
    }
    window.ensurePhysicsDataLoaded = ensurePhysicsDataLoaded;

    let _physicsImageBase64Promise = null;
    function ensurePhysicsImageBase64Loaded() {
      if (window._physicsImageBase64Loaded) return Promise.resolve();
      if (_physicsImageBase64Promise) return _physicsImageBase64Promise;
      _physicsImageBase64Promise = loadScriptAssetOnce('js/data/images-base64-phy.js').then(() => {
        window._physicsImageBase64Loaded = true;
      }).catch((err) => {
        _physicsImageBase64Promise = null;
        console.error(err);
        throw err;
      });
      return _physicsImageBase64Promise;
    }
    window.ensurePhysicsImageBase64Loaded = ensurePhysicsImageBase64Loaded;

    let _activeDataSubject = 'math';
    function _ensureMathDataSnapshot() {
      if (window.__MATH_DATA_SNAPSHOT__) return;
      window.__MATH_DATA_SNAPSHOT__ = {
        QUESTION_BANK: window.QUESTION_BANK,
        KNOWLEDGE_NODES: window.KNOWLEDGE_NODES,
        KNOWLEDGE_RELATIONS: window.KNOWLEDGE_RELATIONS,
        QUESTION_KNOWLEDGE: window.QUESTION_KNOWLEDGE,
        QUESTION_KNOWLEDGE_MAP: window.QUESTION_KNOWLEDGE_MAP,
        CURRICULUM_CATALOG: window.CURRICULUM_CATALOG,
        QUESTION_CATALOG_MAP: window.QUESTION_CATALOG_MAP,
        PROCEDURAL_KNOWLEDGE: window.PROCEDURAL_KNOWLEDGE,
        QUESTION_PROCEDURES: window.QUESTION_PROCEDURES,
        PROCEDURAL_DYNAMIC_DEMOS: window.PROCEDURAL_DYNAMIC_DEMOS
      };
    }

    function activateSubjectDataContext(subject) {
      const target = subject === 'physics' ? 'physics' : 'math';
      _ensureMathDataSnapshot();
      if (_activeDataSubject === target) return;
      if (window.GraphState && typeof window.GraphState.savePersisted === 'function') {
        window.GraphState.savePersisted(_activeDataSubject);
      }
      if (typeof window.swapMathPhysicsState === 'function') {
        window.swapMathPhysicsState(_activeDataSubject, target);
      }
      if (target === 'physics') {
        window.QUESTION_BANK = window.PHYSICS_QUESTION_BANK || [];
        window.KNOWLEDGE_NODES = window.PHYSICS_KNOWLEDGE_NODES || [];
        window.KNOWLEDGE_RELATIONS = window.PHYSICS_KNOWLEDGE_RELATIONS || [];
        window.QUESTION_KNOWLEDGE = window.PHYSICS_QUESTION_KNOWLEDGE || [];
        window.QUESTION_KNOWLEDGE_MAP = window.PHYSICS_QUESTION_KNOWLEDGE_MAP || window.QUESTION_KNOWLEDGE;
        window.CURRICULUM_CATALOG = window.PHYSICS_CURRICULUM_CATALOG || [];
        window.QUESTION_CATALOG_MAP = window.PHYSICS_QUESTION_CATALOG_MAP || {};
        window.PROCEDURAL_KNOWLEDGE = window.PHYSICS_PROCEDURAL_KNOWLEDGE || [];
        window.QUESTION_PROCEDURES = window.PHYSICS_QUESTION_PROCEDURES || [];
        window.PROCEDURAL_DYNAMIC_DEMOS = window.PHYSICS_PROCEDURAL_DYNAMIC_DEMOS || {};
      } else {
        const snap = window.__MATH_DATA_SNAPSHOT__;
        const isSafeMath = (val, phyVal) => val !== undefined && !(phyVal && val === phyVal);
        if (isSafeMath(snap.QUESTION_BANK, window.PHYSICS_QUESTION_BANK)) window.QUESTION_BANK = snap.QUESTION_BANK;
        if (isSafeMath(snap.KNOWLEDGE_NODES, window.PHYSICS_KNOWLEDGE_NODES)) window.KNOWLEDGE_NODES = snap.KNOWLEDGE_NODES;
        if (isSafeMath(snap.KNOWLEDGE_RELATIONS, window.PHYSICS_KNOWLEDGE_RELATIONS)) window.KNOWLEDGE_RELATIONS = snap.KNOWLEDGE_RELATIONS;
        const hasValidMathQK = isSafeMath(snap.QUESTION_KNOWLEDGE, window.PHYSICS_QUESTION_KNOWLEDGE)
          && Array.isArray(snap.QUESTION_KNOWLEDGE) && snap.QUESTION_KNOWLEDGE.length > 0;
        if (hasValidMathQK) {
          window.QUESTION_KNOWLEDGE = snap.QUESTION_KNOWLEDGE;
          window.QUESTION_KNOWLEDGE_MAP = isSafeMath(snap.QUESTION_KNOWLEDGE_MAP, window.PHYSICS_QUESTION_KNOWLEDGE_MAP)
            ? (snap.QUESTION_KNOWLEDGE_MAP || snap.QUESTION_KNOWLEDGE)
            : snap.QUESTION_KNOWLEDGE;
        } else {
          window.QUESTION_KNOWLEDGE = [];
          window.QUESTION_KNOWLEDGE_MAP = [];
          if (window.__MATH_FULL_BANK_LOADED__) {
            _fullMathBankPromise = null;
            window.__MATH_FULL_BANK_LOADED__ = false;
            const qkSrc = withDataVersion('js/data/question-knowledge.js');
            _lazyScriptCache.delete(qkSrc);
            document.querySelectorAll(`script[src="${qkSrc}"], script[src="js/data/question-knowledge.js"]`).forEach(el => el.remove());
          }
        }
        if (isSafeMath(snap.CURRICULUM_CATALOG, window.PHYSICS_CURRICULUM_CATALOG)) window.CURRICULUM_CATALOG = snap.CURRICULUM_CATALOG;
        if (isSafeMath(snap.QUESTION_CATALOG_MAP, window.PHYSICS_QUESTION_CATALOG_MAP)) window.QUESTION_CATALOG_MAP = snap.QUESTION_CATALOG_MAP;
        if (isSafeMath(snap.PROCEDURAL_KNOWLEDGE, window.PHYSICS_PROCEDURAL_KNOWLEDGE)) window.PROCEDURAL_KNOWLEDGE = snap.PROCEDURAL_KNOWLEDGE;
        if (isSafeMath(snap.QUESTION_PROCEDURES, window.PHYSICS_QUESTION_PROCEDURES)) window.QUESTION_PROCEDURES = snap.QUESTION_PROCEDURES;
        if (isSafeMath(snap.PROCEDURAL_DYNAMIC_DEMOS, window.PHYSICS_PROCEDURAL_DYNAMIC_DEMOS) && snap.PROCEDURAL_DYNAMIC_DEMOS) {
          window.PROCEDURAL_DYNAMIC_DEMOS = snap.PROCEDURAL_DYNAMIC_DEMOS;
        }
      }
      _activeDataSubject = target;
      _pedagogyTagCache = null;
      if (typeof window.clearSimilarityCache === 'function') {
        window.clearSimilarityCache();
      }
      if (window.CurriculumCatalogService && typeof window.CurriculumCatalogService.clearCache === 'function') {
        window.CurriculumCatalogService.clearCache();
      }
      if (window.GraphData) {
        window.GraphData.initialized = false;
        window.GraphData.init();
      }
      if (window.GraphState) {
        if (typeof window.GraphState.loadPersisted === 'function') {
          window.GraphState.loadPersisted(target);
        }
        if (window.GraphFilter && typeof window.GraphFilter.ensureSelectedNodeVisible === 'function') {
          window.GraphFilter.ensureSelectedNodeVisible();
        }
      }
      if (window.ProceduralView && typeof window.ProceduralView.onSubjectChange === 'function') {
        window.ProceduralView.onSubjectChange(target);
      }
    }
    window.activateSubjectDataContext = activateSubjectDataContext;

    function applySubjectFilterToolbar(subject) {
      const isPhy = subject === 'physics';
      const gradePillsEl = document.getElementById('bankGradePills');
      if (gradePillsEl) {
        gradePillsEl.classList.remove('grid-cols-3', 'grid-cols-4', 'grid-cols-5');
        gradePillsEl.classList.add(isPhy ? 'grid-cols-3' : 'grid-cols-5');
        gradePillsEl.innerHTML = isPhy
          ? '<button type="button" class="bank-grade-pill is-active" data-bank-grade="初二">初二</button><button type="button" class="bank-grade-pill" data-bank-grade="初三">初三</button><button type="button" class="bank-grade-pill" data-bank-grade="all">全部</button>'
          : '<button type="button" class="bank-grade-pill" data-bank-grade="六年级">六年级</button><button type="button" class="bank-grade-pill is-active" data-bank-grade="初一">初一</button><button type="button" class="bank-grade-pill" data-bank-grade="初二">初二</button><button type="button" class="bank-grade-pill" data-bank-grade="初三">初三</button><button type="button" class="bank-grade-pill" data-bank-grade="all">全部</button>';
      }
      const typeFiltersEl = document.getElementById('typeFilters');
      if (typeFiltersEl) {
        typeFiltersEl.innerHTML = isPhy
          ? '<button class="filter-type-btn is-active" data-type="all">全部</button><button class="filter-type-btn" data-type="choice">单选题</button><button class="filter-type-btn" data-type="blank">填空题</button><button class="filter-type-btn" data-type="draw">作图题</button><button class="filter-type-btn" data-type="experiment">实验探究题</button><button class="filter-type-btn" data-type="calc">计算题</button><button class="filter-type-btn" data-type="comprehensive">综合能力题</button>'
          : '<button class="filter-type-btn is-active" data-type="all">全部</button><button class="filter-type-btn" data-type="choice">单选题</button><button class="filter-type-btn" data-type="blank">填空题</button><button class="filter-type-btn" data-type="judge">判断题</button><button class="filter-type-btn" data-type="calc">解答题</button>';
      }
      const gTitle = document.getElementById('graphHeaderTitle');
      const gSub = document.getElementById('graphHeaderSubtitle');
      if (gTitle) gTitle.textContent = isPhy ? '物理题目知识图谱' : '数学题目知识图谱';
      if (gSub) {
        gSub.textContent = isPhy
          ? '覆盖人教版八至九年级 132 个知识节点（4 大领域 · 92 个核心考点）· 123 条先修关系 · 全 22 章双向关联'
          : '覆盖六至九年级 432 个知识节点（363 个核心考点）· 637 条先修关系 · 6,160 道题目双向关联';
      }
      const gGrade = document.getElementById('graphFilterGrade');
      if (gGrade) {
        gGrade.innerHTML = isPhy
          ? '<option value="all">全部年级</option><option value="八年级">初二</option><option value="九年级">初三</option>'
          : '<option value="all">全部年级</option><option value="六年级">六年级</option><option value="七年级">初一</option><option value="八年级">初二</option><option value="九年级">初三</option>';
      }
      const gSem = document.getElementById('graphFilterSemester');
      if (gSem) {
        gSem.innerHTML = isPhy
          ? '<option value="all">全部册次</option><option value="上册">上册</option><option value="下册">下册</option><option value="全一册">全一册</option>'
          : '<option value="all">全部学期</option><option value="上册">上册</option><option value="下册">下册</option>';
      }
      const gDom = document.getElementById('graphFilterDomain');
      if (gDom) {
        gDom.innerHTML = isPhy
          ? '<option value="all">全部领域</option><option value="运动和相互作用">运动和相互作用</option><option value="物质">物质</option><option value="能量">能量</option><option value="跨学科实践">跨学科实践</option>'
          : '<option value="all">全部领域</option><option value="数与代数">数与代数</option><option value="图形与几何">图形与几何</option><option value="统计与概率">统计与概率</option><option value="综合与实践">综合与实践</option>';
      }
      const procGrade6 = document.querySelector('#procGradePills [data-grade="六年级"]');
      if (procGrade6) procGrade6.classList.toggle('hidden', isPhy);
      const procGrade7 = document.querySelector('#procGradePills [data-grade="七年级"]');
      if (procGrade7) procGrade7.classList.toggle('hidden', isPhy);
      const procGradePillsEl = document.getElementById('procGradePills');
      if (procGradePillsEl) {
        procGradePillsEl.classList.remove('grid-cols-3', 'grid-cols-4', 'grid-cols-5');
        procGradePillsEl.classList.add(isPhy ? 'grid-cols-3' : 'grid-cols-5');
      }
      const firstGraphTypeBtn = document.querySelector('#graphRelatedQuestionsSection .graph-q-type-btn');
      const graphTypeWrap = firstGraphTypeBtn ? firstGraphTypeBtn.parentElement : null;
      if (graphTypeWrap) {
        graphTypeWrap.innerHTML = isPhy
          ? '<span class="text-[#6E6E73] font-medium">题型：</span><button type="button" class="graph-q-type-btn filter-type-btn is-active" data-q-type="all">全部</button><button type="button" class="graph-q-type-btn filter-type-btn" data-q-type="choice">单选题</button><button type="button" class="graph-q-type-btn filter-type-btn" data-q-type="blank">填空题</button><button type="button" class="graph-q-type-btn filter-type-btn" data-q-type="draw">作图题</button><button type="button" class="graph-q-type-btn filter-type-btn" data-q-type="experiment">实验探究题</button><button type="button" class="graph-q-type-btn filter-type-btn" data-q-type="calc">计算题</button><button type="button" class="graph-q-type-btn filter-type-btn" data-q-type="comprehensive">综合能力题</button>'
          : '<span class="text-[#6E6E73] font-medium">题型：</span><button type="button" class="graph-q-type-btn filter-type-btn is-active" data-q-type="all">全部</button><button type="button" class="graph-q-type-btn filter-type-btn" data-q-type="choice">单选题</button><button type="button" class="graph-q-type-btn filter-type-btn" data-q-type="blank">填空题</button><button type="button" class="graph-q-type-btn filter-type-btn" data-q-type="calc">解答题</button>';
      }
    }
    window.applySubjectFilterToolbar = applySubjectFilterToolbar;

    function syncSubjectSwitcherUi() {
      const sub = state.currentSubject || 'math';
      const isEn = sub === 'english';
      const isPhy = sub === 'physics';
      const mathBtn = document.getElementById('btnSubjectMath');
      const phyBtn = document.getElementById('btnSubjectPhysics');
      const enBtn = document.getElementById('btnSubjectEnglish');
      const labelEl = document.getElementById('currentSubjectLabel');
      if (labelEl) {
        labelEl.textContent = isEn ? '英语' : (isPhy ? '物理' : '数学');
      }
      if (mathBtn) {
        mathBtn.classList.toggle('is-active', !isEn && !isPhy);
        mathBtn.setAttribute('aria-selected', String(!isEn && !isPhy));
        mathBtn.querySelector('.subject-check')?.classList.toggle('hidden', isEn || isPhy);
      }
      if (phyBtn) {
        phyBtn.classList.toggle('is-active', isPhy);
        phyBtn.setAttribute('aria-selected', String(isPhy));
        phyBtn.querySelector('.subject-check')?.classList.toggle('hidden', !isPhy);
      }
      if (enBtn) {
        enBtn.classList.toggle('is-active', isEn);
        enBtn.setAttribute('aria-selected', String(isEn));
        enBtn.querySelector('.subject-check')?.classList.toggle('hidden', !isEn);
      }
      document.getElementById('navGraphBtn')?.classList.toggle('hidden', isEn);
      document.getElementById('navProceduralBtn')?.classList.toggle('hidden', isEn);
      document.getElementById('navVocabBtn')?.classList.toggle('hidden', !isEn);
      document.getElementById('mobileNavGraph')?.classList.toggle('hidden', isEn);
      document.getElementById('mobileNavProcedural')?.classList.toggle('hidden', isEn);
      document.getElementById('mobileNavVocab')?.classList.toggle('hidden', !isEn);
      document.getElementById('btnOpenMathAbGenerator')?.classList.toggle('hidden', isEn || isPhy);
    }
    window.syncSubjectSwitcherUi = syncSubjectSwitcherUi;

    let _subjectSwitchToken = 0;
    async function switchSubject(subject, options = {}) {
      const next = subject === 'english' ? 'english' : (subject === 'physics' ? 'physics' : 'math');
      const token = ++_subjectSwitchToken;
      const changed = state.currentSubject !== next;
      const isDirectEnglishVocab = next === 'english' && options.targetView === 'vocab';

      if (state.currentSubject === 'english' && next !== 'english' && state.currentView === 'vocab') {
        if (window.EnglishVocabModule && typeof window.EnglishVocabModule.onLeaveView === 'function') {
          window.EnglishVocabModule.onLeaveView();
        }
        state.currentView = 'bank';
      }

      if (next === 'english') {
        if (!isDirectEnglishVocab) {
          try {
            await ensureEnglishBankLoaded();
          } catch (err) {
            return;
          }
          if (token !== _subjectSwitchToken) return;
        }
      } else if (next === 'physics') {
        try {
          await ensurePhysicsDataLoaded();
        } catch (err) {
          return;
        }
        if (token !== _subjectSwitchToken) return;
      }

      if (next === 'math' || next === 'physics') {
        activateSubjectDataContext(next);
        if (next === 'math' && !window.__MATH_FULL_BANK_LOADED__ && typeof window.ensureFullMathBankLoaded === 'function') {
          window.ensureFullMathBankLoaded().catch(() => {});
        }
      }

      state.currentSubject = next;
      syncSubjectSwitcherUi();

      if (next === 'english') {
        if (state.currentView === 'graph' || state.currentView === 'procedural') {
          state.currentView = 'bank';
        }
        if (window.EnglishBank && Array.isArray(window.ENGLISH_QUESTION_BANK) && window.ENGLISH_QUESTION_BANK.length > 0) {
          window.EnglishBank.buildCatalogTree();
        }
      } else {
        if (window.EnglishBank && typeof window.EnglishBank.restoreFilterToolbarForMath === 'function') {
          window.EnglishBank.restoreFilterToolbarForMath();
        }
        applySubjectFilterToolbar(next);
        if (typeof buildChapterNavigation === 'function') {
          buildChapterNavigation();
        }
        if (typeof window.validateActiveSubjectFilters === 'function' && window.validateActiveSubjectFilters()) {
          if (typeof buildChapterNavigation === 'function') buildChapterNavigation();
        }
      }

      if (typeof syncUiToState === 'function') syncUiToState();
      updateStats();
      renderBasketDrawer();

      if (!options.skipViewRefresh) {
        const targetView = options.targetView || state.currentView || 'bank';
        switchView(targetView, {
          skipHashSync: Boolean(options.skipHashSync),
          keepSharedSession: Boolean(options.keepSharedSession),
          vocabWordId: options.vocabWordId
        });
        if (targetView === 'bank') {
          renderQuestionList();
        }
      } else if (state.currentView === 'bank') {
        renderQuestionList();
      }
      if (changed && !options.silent && typeof showToast === 'function') {
        const msgMap = { english: '已切换至初中英语题库', physics: '已切换至初中物理题库', math: '已切换至初中数学题库' };
        showToast(msgMap[next] || '已切换学科', 'info');
      }
    }
    window.switchSubject = switchSubject;

    // Switch Main Views (题库 / 题目图谱 / 程序性知识 / 我的组卷 / 试卷预览)
    function syncAppUrlHash(viewName, options = {}) {
      if (options.skipHashSync || typeof window === 'undefined' || !window.location) return;
      if (viewName === 'procedural') return; // ProceduralView manages #/procedural/<id>
      if (viewName === 'paper' && state.sharedPaperSession && state.sharedPaperSession.rawHash) {
        return; // Keep #/share/... while previewing shared paper
      }
      const isEn = isEnglishSubject();
      const isPhy = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
      const isFeat = window.MyPapersModule && typeof window.MyPapersModule.getActiveTab === 'function' && window.MyPapersModule.getActiveTab() === 'featured';
      const vocabWordId = window.EnglishVocabModule && typeof window.EnglishVocabModule.getCurrentWordId === 'function'
        ? window.EnglishVocabModule.getCurrentWordId()
        : null;
      const routeMap = isEn ? {
        bank: '#/en/bank',
        vocab: vocabWordId ? `#/en/vocab/${vocabWordId}` : '#/en/vocab',
        myPapers: isFeat ? '#/en/papers/featured' : '#/en/papers',
        paper: '#/en/paper'
      } : isPhy ? {
        bank: '#/phy/bank',
        graph: '#/phy/graph',
        myPapers: isFeat ? '#/phy/papers/featured' : '#/phy/papers',
        paper: '#/phy/paper'
      } : {
        bank: '#/bank',
        graph: '#/graph',
        myPapers: isFeat ? '#/papers/featured' : '#/papers',
        paper: '#/paper'
      };
      const targetHash = routeMap[viewName] || (isEn ? '#/en/bank' : (isPhy ? '#/phy/bank' : '#/bank'));
      if (window.location.hash === targetHash) return;
      window._suppressAppHashChange = true;
      try {
        window.location.hash = targetHash;
      } finally {
        setTimeout(() => { window._suppressAppHashChange = false; }, 0);
      }
    }
    window.syncAppUrlHash = syncAppUrlHash;

    function switchView(viewName, options = {}) {
      if (viewName !== 'paper' && viewName !== 'myPapers' && viewName !== 'graph' && viewName !== 'procedural' && viewName !== 'vocab') viewName = 'bank';
      if (viewName === 'vocab' && !isEnglishSubject()) viewName = 'bank';
      const prevView = state.currentView;
      if (prevView === 'procedural' && viewName !== 'procedural' && window.ProceduralView && typeof window.ProceduralView.suspendCurrentDetailState === 'function') {
        window.ProceduralView.suspendCurrentDetailState();
      }
      if (prevView === 'vocab' && viewName !== 'vocab' && window.EnglishVocabModule && typeof window.EnglishVocabModule.onLeaveView === 'function') {
        window.EnglishVocabModule.onLeaveView();
      }
      if (viewName !== 'paper' || !options.keepSharedSession) {
        state.sharedPaperSession = null;
      }
      state.currentView = viewName;
      document.body.classList.toggle('is-vocab-view', viewName === 'vocab');
      if (viewName !== 'vocab') {
        document.body.classList.remove('is-ev-fullscreen');
        if (typeof window.syncAppFullscreenUi === 'function') window.syncAppFullscreenUi();
      }
      try {
        localStorage.setItem(LAST_VIEW_STORAGE_KEY, viewName);
      } catch (error) {
        // The current view still switches normally if browser storage is unavailable.
      }
      if (!window._tidianViewScrollMap) window._tidianViewScrollMap = {};
      if (prevView && prevView !== viewName) {
        window._tidianViewScrollMap[prevView] = window.scrollY || 0;
      }

      const viewElMap = {
        bank: document.getElementById('viewQuestionBank'),
        graph: document.getElementById('viewKnowledgeGraph'),
        procedural: document.getElementById('viewProceduralKnowledge'),
        vocab: document.getElementById('viewEnglishVocab'),
        myPapers: document.getElementById('viewMyPapers'),
        paper: document.getElementById('viewPaperPreview')
      };
      Object.entries(viewElMap).forEach(([k, el]) => {
        if (!el) return;
        const isTarget = k === viewName;
        el.classList.toggle('hidden', !isTarget);
        if (isTarget) {
          el.classList.remove('view-fade-in');
          void el.offsetWidth;
          el.classList.add('view-fade-in');
        }
      });

      const isPaperFamily = viewName === 'myPapers' || viewName === 'paper';
      const setTabState = (el, active) => {
        if (!el) return;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-selected', String(active));
      };
      setTabState(document.getElementById('navBankBtn'), viewName === 'bank');
      setTabState(document.getElementById('navGraphBtn'), viewName === 'graph');
      setTabState(document.getElementById('navProceduralBtn'), viewName === 'procedural');
      setTabState(document.getElementById('navVocabBtn'), viewName === 'vocab');
      setTabState(document.getElementById('navPaperBtn'), isPaperFamily);

      setTabState(document.getElementById('mobileNavBank'), viewName === 'bank');
      setTabState(document.getElementById('mobileNavGraph'), viewName === 'graph');
      setTabState(document.getElementById('mobileNavProcedural'), viewName === 'procedural');
      setTabState(document.getElementById('mobileNavVocab'), viewName === 'vocab');
      setTabState(document.getElementById('mobileNavPaper'), isPaperFamily);

      const savedY = window._tidianViewScrollMap[viewName];
      if (typeof savedY === 'number' && prevView !== viewName) {
        requestAnimationFrame(() => window.scrollTo(0, savedY));
      }

      saveUiPreferences();
      syncAppUrlHash(viewName, options);
      if (viewName === 'vocab') {
        ensureEnglishVocabLoaded().then(() => {
          if (state.currentView === 'vocab' && window.EnglishVocabModule && typeof window.EnglishVocabModule.onEnterView === 'function') {
            window.EnglishVocabModule.onEnterView(options.vocabWordId);
          }
        }).catch(() => {});
      }
      if (isEnglishSubject() && (viewName === 'bank' || viewName === 'paper') && !(Array.isArray(window.ENGLISH_QUESTION_BANK) && window.ENGLISH_QUESTION_BANK.length > 0)) {
        ensureEnglishBankLoaded().then(() => {
          if (!isEnglishSubject()) return;
          if (window.EnglishBank && typeof window.EnglishBank.buildCatalogTree === 'function') {
            window.EnglishBank.buildCatalogTree();
          }
          if (typeof syncUiToState === 'function') syncUiToState();
          updateStats();
          renderBasketDrawer();
          if (state.currentView === 'bank') renderQuestionList();
          if (state.currentView === 'paper') renderPaper();
        }).catch(() => {});
      }
      if (!isEnglishSubject() && !isPhysicsSubject() && !window.__MATH_FULL_BANK_LOADED__ && (viewName === 'myPapers' || viewName === 'paper')) {
        if (typeof window.ensureFullMathBankLoaded === 'function') {
          window.ensureFullMathBankLoaded().catch(() => {});
        }
      }
      if (viewName === 'myPapers' && window.MyPapersModule && typeof window.MyPapersModule.render === 'function') {
        window.MyPapersModule.render();
      }
      if (viewName === 'paper') renderPaper();
      if (viewName === 'graph') {
        if (window.GraphFilter && window._graphModulesInitialized) {
          window.GraphFilter.refreshAllViews({ keepNetworkTransform: true });
        } else {
          ensureGraphModulesLoaded().then(() => {
            if (state.currentView === 'graph' && window.GraphFilter) {
              window.GraphFilter.refreshAllViews({ keepNetworkTransform: true });
              setTimeout(renderMath, 50);
            }
          }).catch(() => {});
        }
      }
      let restoredProceduralScroll = false;
      if (viewName === 'procedural') {
        if (window.ProceduralView && window._proceduralModulesInitialized) {
          if (typeof window.ProceduralView.hasSuspendedDetailSnapshot === 'function' && window.ProceduralView.hasSuspendedDetailSnapshot()) {
            restoredProceduralScroll = Boolean(window.ProceduralView.resumeSuspendedDetail());
          } else {
            window.ProceduralView.render();
          }
        } else {
          const procDetail = document.getElementById('procDetailSection');
          if (procDetail && !procDetail.innerHTML.trim()) {
            procDetail.innerHTML = `
              <div class="ui-card p-6 space-y-4" aria-hidden="true">
                <div class="skeleton-block h-6 w-56"></div>
                <div class="skeleton-block h-4 w-80"></div>
                <div class="skeleton-block h-64 w-full rounded-xl"></div>
                <div class="grid grid-cols-2 gap-3"><div class="skeleton-block h-20"></div><div class="skeleton-block h-20"></div></div>
              </div>
            `;
          }
          ensureProceduralModulesLoaded().then(() => {
            if (state.currentView === 'procedural' && window.ProceduralView) {
              window.ProceduralView.render();
            }
          }).catch(() => {});
        }
      }
      if (!restoredProceduralScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (viewName !== 'procedural') {
        const activeViewEl = viewElMap[viewName];
        setTimeout(() => renderMath(activeViewEl), 50);
      }
    }
    function normalizeDifficulty(diff) {
      if (diff === '适中') return '中等';
      if (diff === '困难') return '较难';
      return diff || '';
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

    function getDisplayKnowledgeName(q) {
      if (!q) return '';
      if (window.GraphData && typeof window.GraphData.getDisplayKnowledgeName === 'function') {
        return window.GraphData.getDisplayKnowledgeName(q);
      }
      return String(q.knowledge || '').trim();
    }

    let _pedagogyTagCache = null;
    function getQuestionPedagogyTag(questionId) {
      if (!_pedagogyTagCache) {
        _pedagogyTagCache = new Map();
        const catalogMap = (window.QUESTION_CATALOG_MAP && typeof window.QUESTION_CATALOG_MAP === 'object')
          ? window.QUESTION_CATALOG_MAP
          : {};
        Object.keys(catalogMap).forEach(qid => {
          const entry = catalogMap[qid];
          if (entry && (entry.pedagogyTag === 'procedural_bank' || entry.pedagogyTag === 'comprehensive')) {
            _pedagogyTagCache.set(qid, entry.pedagogyTag);
          }
        });
        const qps = Array.isArray(window.QUESTION_PROCEDURES) ? window.QUESTION_PROCEDURES : [];
        qps.forEach(r => {
          if (!r || !r.questionId) return;
          if (r.visibility === 'bank_only') {
            if (_pedagogyTagCache.get(r.questionId) !== 'procedural_featured') {
              _pedagogyTagCache.set(r.questionId, 'procedural_bank');
            }
          } else {
            _pedagogyTagCache.set(r.questionId, 'procedural_featured');
          }
        });
      }
      if (_pedagogyTagCache.has(questionId)) {
        return _pedagogyTagCache.get(questionId);
      }
      // 尚未在 QUESTION_PROCEDURES 或 QUESTION_CATALOG_MAP 显式标注的题，
      // 一律归入综合拓展，避免未建程序性精选的知识点出现“精选0、扩充>0”的倒挂现象。
      _pedagogyTagCache.set(questionId, 'comprehensive');
      return 'comprehensive';
    }

    function getKpSectionData(kpId) {
      if (!window.GraphData) return null;
      const qs = window.GraphData.getPrimaryQuestionsForNode(kpId, true);
      const counts = { all: qs.length, procedural_featured: 0, procedural_bank: 0, comprehensive: 0 };
      const tagByQuestionId = new Map();
      const items = qs.map(q => {
        const tag = getQuestionPedagogyTag(q.id);
        tagByQuestionId.set(q.id, tag);
        if (counts[tag] !== undefined) counts[tag]++;
        return { question: q, pedagogyTag: tag };
      });
      // 防倒挂红线：当前知识点若“程序性精选”为 0，则不允许展示“程序性扩充”，统一归入综合拓展
      if (counts.procedural_featured === 0 && counts.procedural_bank > 0) {
        items.forEach(it => {
          if (it.pedagogyTag === 'procedural_bank') {
            it.pedagogyTag = 'comprehensive';
            tagByQuestionId.set(it.question.id, 'comprehensive');
          }
        });
        counts.comprehensive += counts.procedural_bank;
        counts.procedural_bank = 0;
      }
      return { items, counts, tagByQuestionId };
    }

    function matchesSearchKeyword(q, keyword) {
      if (!keyword) return true;
      const kw = String(keyword).trim().toLowerCase();
      if (!kw) return true;
      const matchStem = String(q.stem || '').toLowerCase().includes(kw);
      const matchGraphKp = getDisplayKnowledgeName(q).toLowerCase().includes(kw);
      const matchKp = String(q.knowledge || '').toLowerCase().includes(kw);
      const matchAnswer = String(q.answer || '').toLowerCase().includes(kw);
      const matchChap = String(q.chapter || '').toLowerCase().includes(kw);
      return matchStem || matchGraphKp || matchKp || matchAnswer || matchChap;
    }

    function getCurrentFilteredQuestions() {
      const isChapGroupFilter = typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('chapgroup:');
      if (isChapGroupFilter) {
        if ((!window._bankChapterGroupMap || window._bankChapterGroupMap.size === 0) && typeof buildChapterNavigation === 'function') {
          buildChapterNavigation();
        }
        const grp = window._bankChapterGroupMap ? window._bankChapterGroupMap.get(state.chapterFilter) : null;
        const list = grp ? grp.questions : [];
        return list.filter(q => {
          if (!q) return false;
          if (state.typeFilter !== 'all' && normalizeQuestionType(q) !== state.typeFilter) return false;
          if (state.diffFilter !== 'all' && normalizeDifficulty(q.difficulty) !== state.diffFilter) return false;
          if (state.searchKeyword && !matchesSearchKeyword(q, state.searchKeyword)) return false;
          return true;
        });
      }

      const isKpFilter = typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('kp:');
      if (isKpFilter && window.GraphData) {
        const kpData = getKpSectionData(state.chapterFilter.slice(3));
        const items = kpData ? kpData.items : [];
        return items.filter(it => {
          const q = it && it.question;
          if (!q) return false;
          if (state.pedagogyFilter && state.pedagogyFilter !== 'all' && it.pedagogyTag !== state.pedagogyFilter) return false;
          if (state.typeFilter !== 'all' && normalizeQuestionType(q) !== state.typeFilter) return false;
          if (state.diffFilter !== 'all' && normalizeDifficulty(q.difficulty) !== state.diffFilter) return false;
          if (state.searchKeyword && !matchesSearchKeyword(q, state.searchKeyword)) return false;
          return true;
        }).map(it => it.question);
      }

      const isSectionFilter = typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('section:');
      if (isSectionFilter && window.CurriculumCatalogService) {
        const secId = state.chapterFilter.slice(8);
        const secData = window.CurriculumCatalogService.getSectionItems(secId);
        const items = secData ? secData.items : [];
        return items.filter(it => {
          const q = it && it.question;
          if (!q) return false;
          if (state.pedagogyFilter && state.pedagogyFilter !== 'all' && it.pedagogyTag !== state.pedagogyFilter) return false;
          if (state.typeFilter !== 'all' && normalizeQuestionType(q) !== state.typeFilter) return false;
          if (state.diffFilter !== 'all' && normalizeDifficulty(q.difficulty) !== state.diffFilter) return false;
          if (state.searchKeyword && !matchesSearchKeyword(q, state.searchKeyword)) return false;
          return true;
        }).map(it => it.question);
      }

      const isProcFilter = typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('proc:');
      const activeProcId = isProcFilter ? state.chapterFilter.slice(5) : null;
      const activeProcCollection = (activeProcId && window.ProceduralKnowledgeService)
        ? window.ProceduralKnowledgeService.getQuestionCollectionByProcedure(activeProcId)
        : null;

      if (isProcFilter) {
        const orderedList = activeProcCollection ? activeProcCollection.items.map(it => it.question) : [];
        return orderedList.filter(q => {
          if (!q) return false;
          if (state.typeFilter !== 'all' && normalizeQuestionType(q) !== state.typeFilter) return false;
          if (state.diffFilter !== 'all' && normalizeDifficulty(q.difficulty) !== state.diffFilter) return false;
          if (state.searchKeyword && !matchesSearchKeyword(q, state.searchKeyword)) return false;
          return true;
        });
      }
      if (typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('custom:')) {
        const paper = typeof getCustomPaperById === 'function' ? getCustomPaperById(state.chapterFilter.slice(7)) : null;
        if (paper) {
          const byId = new Map(QUESTION_BANK.map(q => [q.id, q]));
          return paper.questionIds.map(id => byId.get(id)).filter(q => {
            if (!q) return false;
            if (state.typeFilter !== 'all' && normalizeQuestionType(q) !== state.typeFilter) return false;
            if (state.diffFilter !== 'all' && normalizeDifficulty(q.difficulty) !== state.diffFilter) return false;
            if (state.searchKeyword && !matchesSearchKeyword(q, state.searchKeyword)) return false;
            return true;
          });
        }
      }
      return QUESTION_BANK.filter(q => {
        if (state.chapterFilter !== 'all') {
          if (state.chapterFilter === '2.3') {
            if (!String(q.chapter || '').startsWith('2.3')) return false;
          } else if (q.chapter !== state.chapterFilter) {
            return false;
          }
        }
        if (state.typeFilter !== 'all' && normalizeQuestionType(q) !== state.typeFilter) return false;
        if (state.diffFilter !== 'all' && normalizeDifficulty(q.difficulty) !== state.diffFilter) return false;
        if (state.searchKeyword && !matchesSearchKeyword(q, state.searchKeyword)) return false;
        return true;
      });
    }

    function getCurrentPageQuestions() {
      const isProcFilter = typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('proc:');
      const filtered = getCurrentFilteredQuestions();
      const totalCount = filtered.length;
      const pageSize = isProcFilter ? 20 : (state.pageSize || 15);
      const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
      if (state.currentPage > totalPages) state.currentPage = totalPages;
      if (state.currentPage < 1) state.currentPage = 1;
      const startIndex = (state.currentPage - 1) * pageSize;
      const endIndex = Math.min(startIndex + pageSize, totalCount);
      return {
        isProcFilter,
        filtered,
        totalCount,
        pageSize,
        totalPages,
        startIndex,
        endIndex,
        pageQuestions: filtered.slice(startIndex, endIndex)
      };
    }

    function renderActiveFilterSummaryBar(matchCount) {
      const bar = document.getElementById('activeFilterBar');
      if (!bar) return;

      const tags = [];
      if (state.chapterFilter && state.chapterFilter !== 'all') {
        let chName = state.chapterFilter;
        if (state.chapterFilter.startsWith('kp:')) {
          const n = window.GraphData && window.GraphData.getNode(state.chapterFilter.slice(3));
          chName = n ? `考点：${n.name}` : '指定考点';
        } else if (state.chapterFilter.startsWith('chapgroup:')) {
          const grp = window._bankChapterGroupMap && window._bankChapterGroupMap.get(state.chapterFilter);
          chName = grp ? `${grp.grade} · ${grp.title}` : state.chapterFilter.split('|').pop();
        } else if (state.chapterFilter.startsWith('section:')) {
          const found = window.CurriculumCatalogService && window.CurriculumCatalogService.getSectionById(state.chapterFilter.slice(8));
          chName = found ? found.section.title : '标准小节';
        } else if (state.chapterFilter.startsWith('proc:')) {
          chName = `程序性知识 ${state.chapterFilter.slice(5)}`;
        }
        tags.push({ label: chName, resetKey: 'chapter' });
      }
      if (state.pedagogyFilter && state.pedagogyFilter !== 'all') {
        const pMap = { procedural_featured: '程序性精选', procedural_bank: '程序性扩充', comprehensive: '综合拓展' };
        tags.push({ label: pMap[state.pedagogyFilter] || state.pedagogyFilter, resetKey: 'pedagogy' });
      }
      if (state.typeFilter && state.typeFilter !== 'all') {
        const isPhy = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
        const tMap = {
          choice: '单选题',
          blank: '填空题',
          judge: '判断题',
          draw: '作图题',
          experiment: '实验探究题',
          calc: isPhy ? '计算题' : '解答题',
          comprehensive: '综合能力题'
        };
        tags.push({ label: tMap[state.typeFilter] || state.typeFilter, resetKey: 'type' });
      }
      if (state.diffFilter && state.diffFilter !== 'all') {
        tags.push({ label: `难度：${state.diffFilter}`, resetKey: 'diff' });
      }
      const trimmedSearchKw = String(state.searchKeyword || '').trim();
      if (trimmedSearchKw) {
        tags.push({ label: `搜索：“${trimmedSearchKw}”`, resetKey: 'search' });
      }

      if (tags.length === 0) {
        bar.classList.add('hidden');
        bar.innerHTML = '';
        return;
      }

      bar.classList.remove('hidden');
      bar.innerHTML = `
        <div class="flex flex-wrap items-center gap-1.5 min-w-0">
          <span class="text-[#86868B]">当前筛选（共 <b class="text-[#1D1D1F]">${matchCount}</b> 题）：</span>
          ${tags.map(t => `
            <button type="button" class="btn-remove-filter-chip inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F2F7FF] text-[#0071E3] hover:bg-[#E8F2FF] font-medium transition" data-reset-key="${t.resetKey}" title="点击移除该条件">
              <span class="truncate max-w-[180px]">${escapeNavText(t.label)}</span>
              <span class="text-xs leading-none opacity-75">×</span>
            </button>
          `).join('')}
        </div>
        <button type="button" id="btnResetAllBankFilters" class="text-[#0071E3] hover:underline font-medium shrink-0">重置全部</button>
      `;

      bar.querySelectorAll('.btn-remove-filter-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-reset-key');
          if (key === 'chapter') {
            state.chapterFilter = 'all';
            state.pedagogyFilter = 'all';
            if (typeof buildChapterNavigation === 'function') buildChapterNavigation();
          } else if (key === 'pedagogy') {
            state.pedagogyFilter = 'all';
          } else if (key === 'type') {
            state.typeFilter = 'all';
          } else if (key === 'diff') {
            state.diffFilter = 'all';
          } else if (key === 'search') {
            state.searchKeyword = '';
            const inp = document.getElementById('searchInput');
            if (inp) inp.value = '';
          }
          state.currentPage = 1;
          saveUiPreferences();
          if (typeof syncUiToState === 'function') syncUiToState();
          renderQuestionList();
        });
      });

      bar.querySelector('#btnResetAllBankFilters')?.addEventListener('click', () => {
        state.chapterFilter = 'all';
        state.pedagogyFilter = 'all';
        state.typeFilter = 'all';
        state.diffFilter = 'all';
        state.searchKeyword = '';
        state.currentPage = 1;
        const inp = document.getElementById('searchInput');
        if (inp) inp.value = '';
        saveUiPreferences();
        if (typeof buildChapterNavigation === 'function') buildChapterNavigation();
        if (typeof syncUiToState === 'function') syncUiToState();
        renderQuestionList();
      });
    }

    // Render Question Bank Cards
    function renderQuestionList() {
      if (isEnglishSubject() && window.EnglishBank) {
        window.EnglishBank.renderQuestionList();
        return;
      }
      const container = document.getElementById('questionList');
      const emptyState = document.getElementById('emptyQuestionState');
      if (container) {
        container.classList.add('is-updating');
        requestAnimationFrame(() => requestAnimationFrame(() => container.classList.remove('is-updating')));
      }

      // Dynamically update type & difficulty filter counts based on selected chapter
      const allQuestionCountEl = document.getElementById('allQuestionCount');
      if (allQuestionCountEl) {
        const isPhyCount = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
        const metaTotal = (!isPhyCount && !window.__MATH_FULL_BANK_LOADED__ && window.__MATH_BOOTSTRAP_META__)
          ? window.__MATH_BOOTSTRAP_META__.totalCount
          : QUESTION_BANK.length;
        allQuestionCountEl.textContent = `${metaTotal} 题`;
      }

      if ((!window._bankChapterGroupMap || window._bankChapterGroupMap.size === 0) && typeof buildChapterNavigation === 'function') {
        buildChapterNavigation();
      }
      if (typeof window.validateActiveSubjectFilters === 'function' && window.validateActiveSubjectFilters()) {
        if (typeof buildChapterNavigation === 'function') buildChapterNavigation();
        if (typeof syncUiToState === 'function') syncUiToState();
      }

      const isKpFilter = typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('kp:');
      const isSectionFilter = typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('section:');
      const hasPedagogyCatalog = isKpFilter || isSectionFilter;
      const activeSectionData = isKpFilter
        ? getKpSectionData(state.chapterFilter.slice(3))
        : ((isSectionFilter && window.CurriculumCatalogService)
            ? window.CurriculumCatalogService.getSectionItems(state.chapterFilter.slice(8))
            : null);
      const pedagogyRowEl = document.getElementById('pedagogyFilterRow');
      if (pedagogyRowEl) {
        pedagogyRowEl.classList.toggle('hidden', !hasPedagogyCatalog);
      }
      if (hasPedagogyCatalog && activeSectionData) {
        const pedLabels = {
          all: '全部',
          procedural_featured: '程序性精选',
          procedural_bank: '程序性扩充',
          comprehensive: '综合拓展'
        };
        document.querySelectorAll('.filter-pedagogy-btn').forEach(b => {
          const key = b.getAttribute('data-pedagogy');
          if (pedLabels[key]) {
            const cnt = activeSectionData.counts[key] !== undefined ? activeSectionData.counts[key] : 0;
            b.textContent = `${pedLabels[key]} (${cnt})`;
          }
          b.classList.toggle('is-active', key === (state.pedagogyFilter || 'all'));
        });
      }

      const isProcFilter = typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('proc:');
      const activeProcId = isProcFilter ? state.chapterFilter.slice(5) : null;
      const activeProcCollection = (activeProcId && window.ProceduralKnowledgeService)
        ? window.ProceduralKnowledgeService.getQuestionCollectionByProcedure(activeProcId)
        : null;

      const isChapGroupFilter = typeof state.chapterFilter === 'string' && state.chapterFilter.startsWith('chapgroup:');
      const activeChapGroup = isChapGroupFilter && window._bankChapterGroupMap
        ? window._bankChapterGroupMap.get(state.chapterFilter)
        : null;

      const chapPool = hasPedagogyCatalog
        ? (activeSectionData
            ? activeSectionData.items
                .filter(it => !state.pedagogyFilter || state.pedagogyFilter === 'all' || it.pedagogyTag === state.pedagogyFilter)
                .map(it => it.question)
            : [])
        : isChapGroupFilter
          ? (activeChapGroup ? activeChapGroup.questions : [])
          : isProcFilter
            ? (activeProcCollection ? activeProcCollection.items.map(it => it.question) : [])
            : QUESTION_BANK.filter(q => {
                if (state.chapterFilter === 'all') return true;
                if (state.chapterFilter === '2.3') return String(q.chapter || '').startsWith('2.3');
                if (state.chapterFilter.startsWith('custom:')) {
                  const paper = typeof getCustomPaperById === 'function' ? getCustomPaperById(state.chapterFilter.slice(7)) : null;
                  return paper ? paper.questionIds.includes(q.id) : false;
                }
                return q.chapter === state.chapterFilter;
              });
      const isPhySub = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
      if (!isPhySub && !window.__MATH_BOARD_DEMOS_LOADED__) {
        ensureQuestionBoardDemosLoaded().catch(() => {});
      }
      const bootstrapMeta = (!isPhySub && !window.__MATH_FULL_BANK_LOADED__ && window.__MATH_BOOTSTRAP_META__)
        ? window.__MATH_BOOTSTRAP_META__
        : null;
      const typeMap = { all: chapPool.length, choice: 0, blank: 0, judge: 0, draw: 0, experiment: 0, calc: 0, comprehensive: 0 };
      const diffMap = { all: chapPool.length, '容易': 0, '较易': 0, '中等': 0, '较难': 0 };
      if (bootstrapMeta && state.chapterFilter === 'all' && bootstrapMeta.typeCounts && bootstrapMeta.diffCounts) {
        Object.assign(typeMap, bootstrapMeta.typeCounts);
        Object.assign(diffMap, bootstrapMeta.diffCounts);
      } else {
        chapPool.forEach(q => {
          const qt = normalizeQuestionType(q);
          q.type = qt;
          if (typeMap[qt] !== undefined) typeMap[qt]++;
          const d = normalizeDifficulty(q.difficulty);
          if (diffMap[d] !== undefined) diffMap[d]++;
        });
      }
      const typeLabels = isPhySub
        ? { all: '全部', choice: '单选题', blank: '填空题', draw: '作图题', experiment: '实验探究题', calc: '计算题', comprehensive: '综合能力题' }
        : { all: '全部', choice: '单选题', blank: '填空题', judge: '判断题', calc: '解答题' };
      document.querySelectorAll('.filter-type-btn').forEach(b => {
        const t = b.getAttribute('data-type');
        if (typeLabels[t]) b.textContent = `${typeLabels[t]} (${typeMap[t]})`;
      });
      const diffLabels = { all: '全部', '容易': '容易', '较易': '较易', '中等': '中等', '较难': '较难' };
      document.querySelectorAll('.filter-diff-btn').forEach(b => {
        const d = b.getAttribute('data-diff');
        if (diffLabels[d]) b.textContent = `${diffLabels[d]} (${diffMap[d] !== undefined ? diffMap[d] : 0})`;
      });

      const pageData = getCurrentPageQuestions();
      const filtered = pageData.filtered;
      const sortMode = document.getElementById('bankSortSelect')?.value || 'default';
      const diffRank = { '容易': 1, '较易': 2, '中等': 3, '较难': 4, '困难': 5 };
      const sortedQuestions = (sortMode === 'diff-asc' || sortMode === 'diff-desc')
        ? [...filtered].sort((a, b) => {
            const da = diffRank[a.difficulty] ?? 99;
            const db = diffRank[b.difficulty] ?? 99;
            return sortMode === 'diff-asc' ? da - db : db - da;
          })
        : filtered;
      const { totalPages, startIndex } = pageData;
      const pageQuestions = sortedQuestions.slice(startIndex, startIndex + pageData.pageSize);

      const isDefaultBootstrapPage = Boolean(
        bootstrapMeta &&
        state.chapterFilter === 'all' &&
        state.typeFilter === 'all' &&
        state.diffFilter === 'all' &&
        !String(state.searchKeyword || '').trim() &&
        state.currentPage === 1 &&
        sortMode === 'default'
      );

      const summaryEl = document.getElementById('bankResultSummary');
      if (summaryEl) {
        if (bootstrapMeta) {
          if (isDefaultBootstrapPage) {
            summaryEl.removeAttribute('aria-busy');
            summaryEl.innerHTML = `共 <b class="text-[#1D1D1F]">${bootstrapMeta.totalCount.toLocaleString()}</b> 题 · 首屏已就绪，完整题库后台加载中…`;
          } else {
            summaryEl.setAttribute('aria-busy', 'true');
            summaryEl.innerHTML = '正在同步完整题库以匹配筛选条件…';
          }
          if (typeof window.ensureFullMathBankLoaded === 'function') {
            window.ensureFullMathBankLoaded().catch(() => {});
          }
        } else {
          summaryEl.removeAttribute('aria-busy');
          summaryEl.innerHTML = filtered.length > 0
            ? `共 <b class="text-[#1D1D1F]">${filtered.length.toLocaleString()}</b> 题 · 第 <b class="text-[#1D1D1F]">${state.currentPage}</b>/${Math.max(1, totalPages)} 页`
            : '共 <b class="text-[#1D1D1F]">0</b> 题';
        }
      }

      const pagEl = document.getElementById('questionPagination');
      const procBannerHtml = (isProcFilter && typeof window.renderProceduralCollectionBannerHtml === 'function')
        ? window.renderProceduralCollectionBannerHtml(activeProcId)
        : '';

      // Sync search clear button & page analysis button label & active filter bar
      const clearSearchBtn = document.getElementById('btnClearSearchInput');
      const searchInputDom = document.getElementById('searchInput');
      if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !(searchInputDom ? searchInputDom.value : state.searchKeyword));
      const toggleAnaText = document.getElementById('togglePageAnalysisText');
      if (toggleAnaText) toggleAnaText.textContent = state.pageAnalysisExpanded ? '收起本页解析' : '展开本页解析';
      renderActiveFilterSummaryBar(bootstrapMeta && isDefaultBootstrapPage ? bootstrapMeta.totalCount : filtered.length);

      if (filtered.length === 0) {
        if (bootstrapMeta) {
          container.innerHTML = `
            <div class="tidian-skeleton-card" aria-hidden="true"><div class="tidian-skeleton-head"><span class="tidian-skeleton-bar is-badge"></span><span class="tidian-skeleton-bar is-action"></span></div><div class="tidian-skeleton-bar is-line"></div><div class="tidian-skeleton-bar is-line-short"></div></div>
            <div class="tidian-skeleton-card" aria-hidden="true"><div class="tidian-skeleton-head"><span class="tidian-skeleton-bar is-badge"></span><span class="tidian-skeleton-bar is-action"></span></div><div class="tidian-skeleton-bar is-line"></div><div class="tidian-skeleton-bar is-line-short"></div></div>
            <div class="tidian-skeleton-card" aria-hidden="true"><div class="tidian-skeleton-head"><span class="tidian-skeleton-bar is-badge"></span><span class="tidian-skeleton-bar is-action"></span></div><div class="tidian-skeleton-bar is-line"></div><div class="tidian-skeleton-bar is-line-short"></div></div>
          `;
          emptyState.classList.add('hidden');
          if (pagEl) pagEl.classList.add('hidden');
          if (typeof window.ensureFullMathBankLoaded === 'function') {
            window.ensureFullMathBankLoaded().catch(() => {});
          }
          return;
        }
        container.innerHTML = procBannerHtml;
        emptyState.classList.remove('hidden');
        if (pagEl) pagEl.classList.add('hidden');
        container.querySelectorAll('[data-proc-col]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (typeof window.jumpToProceduralCollection === 'function') {
              window.jumpToProceduralCollection(btn.getAttribute('data-proc-col'));
            }
          });
        });
        return;
      }
      emptyState.classList.add('hidden');

      // Render pagination toolbar
      if (pagEl) {
        if (totalPages <= 1) {
          pagEl.classList.add('hidden');
        } else {
          pagEl.classList.remove('hidden');
          let pageBtnsHtml = '';
          const maxVisiblePages = 5;
          let startPage = Math.max(1, state.currentPage - Math.floor(maxVisiblePages / 2));
          let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
          if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
          }

          if (startPage > 1) {
            pageBtnsHtml += `<button class="page-nav-btn tidian-page-btn" data-page="1">1</button>`;
            if (startPage > 2) pageBtnsHtml += `<span class="px-1 text-[#6E6E73]">…</span>`;
          }

          for (let p = startPage; p <= endPage; p++) {
            const isActive = p === state.currentPage;
            pageBtnsHtml += `<button class="page-nav-btn tidian-page-btn ${isActive ? 'is-active' : ''}" data-page="${p}" ${isActive ? 'aria-current="page"' : ''}>${p}</button>`;
          }

          if (endPage < totalPages) {
            if (endPage < totalPages - 1) pageBtnsHtml += `<span class="px-1 text-[#6E6E73]">…</span>`;
            pageBtnsHtml += `<button class="page-nav-btn tidian-page-btn" data-page="${totalPages}">${totalPages}</button>`;
          }

          pagEl.innerHTML = `
            <div class="flex flex-wrap items-center justify-center gap-1.5">
              <button id="btnPrevPage" class="tidian-page-btn px-3 gap-1" ${state.currentPage <= 1 ? 'disabled' : ''} aria-label="上一页">
                <span>‹</span><span class="hidden sm:inline">上一页</span>
              </button>
              <div class="flex items-center gap-1">
                ${pageBtnsHtml}
              </div>
              <button id="btnNextPage" class="tidian-page-btn px-3 gap-1" ${state.currentPage >= totalPages ? 'disabled' : ''} aria-label="下一页">
                <span class="hidden sm:inline">下一页</span><span>›</span>
              </button>
              <form id="pageJumpForm" class="hidden sm:inline-flex items-center gap-1.5 ml-2 pl-2.5 border-l border-black/10 text-xs text-[#6E6E73]">
                <span>跳至</span>
                <input id="pageJumpInput" type="number" min="1" max="${totalPages}" value="${state.currentPage}" class="w-14 h-8 px-2 text-center rounded-[8px] border border-black/10 text-xs" aria-label="跳转页码">
                <span>页</span>
              </form>
            </div>
          `;

          pagEl.querySelector('#pageJumpForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = parseInt(pagEl.querySelector('#pageJumpInput')?.value, 10);
            if (val >= 1 && val <= totalPages && val !== state.currentPage) {
              state.currentPage = val;
              saveUiPreferences();
              renderQuestionList();
              window.scrollTo({ top: Math.max(0, document.getElementById('viewQuestionBank').offsetTop - 60), behavior: 'smooth' });
            }
          });

          // Event listeners for pagination
          pagEl.querySelectorAll('.page-nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              const p = parseInt(btn.getAttribute('data-page'), 10);
              if (p && p !== state.currentPage) {
                state.currentPage = p;
                saveUiPreferences();
                renderQuestionList();
                window.scrollTo({ top: Math.max(0, document.getElementById('viewQuestionBank').offsetTop - 60), behavior: 'smooth' });
              }
            });
          });

          pagEl.querySelector('#btnPrevPage')?.addEventListener('click', () => {
            if (state.currentPage > 1) {
              state.currentPage--;
              saveUiPreferences();
              renderQuestionList();
              window.scrollTo({ top: Math.max(0, document.getElementById('viewQuestionBank').offsetTop - 60), behavior: 'smooth' });
            }
          });

          pagEl.querySelector('#btnNextPage')?.addEventListener('click', () => {
            if (state.currentPage < totalPages) {
              state.currentPage++;
              saveUiPreferences();
              renderQuestionList();
              window.scrollTo({ top: Math.max(0, document.getElementById('viewQuestionBank').offsetTop - 60), behavior: 'smooth' });
            }
          });
        }
      }

      container.innerHTML = procBannerHtml + pageQuestions.map((q, pageIdx) => {
        const qNumber = startIndex + pageIdx + 1;
        const isSelected = state.selectedIds.has(q.id);
        const diffColor = getDifficultyBadgeClass(q.difficulty);
        
        let optionsHtml = '';
        if (q.options && q.options.length > 0) {
          optionsHtml = `
            <div class="q-options-grid ${typeof getQuestionOptionsGridClass === 'function' ? getQuestionOptionsGridClass(q.options) : 'is-cols-2'} grid gap-x-4 gap-y-2 mt-2.5 text-sm text-[#1D1D1F]">
              ${q.options.map(opt => `<div class="answer-option ${getOptionLayoutClass(opt)}">${formatMathHtml(opt)}</div>`).join('')}
            </div>
          `;
        }

        const imgHtml = q.image ? `<div class="my-1.5"><img src="${q.image}" loading="lazy" decoding="async" class="max-h-40 max-w-xs h-auto rounded object-contain"></div>` : '';

        // 举一反三按钮：首屏极速态或未加载程序性索引前跳过 O(N) 全库扫描；加载完后精确展示
        const isMathUnreadyForSim = !isPhySub && (!window.__MATH_FULL_BANK_LOADED__ || !window.__MATH_PROCEDURAL_DATA_LOADED__);
        const hasSimilar = isMathUnreadyForSim
          ? Boolean(window.__MATH_BOOTSTRAP_META__?.navIndex)
          : (typeof window.hasSimilarQuestionsFor === 'function'
              ? window.hasSimilarQuestionsFor(q.id)
              : (typeof window.getSimilarQuestionsFor === 'function' && window.getSimilarQuestionsFor(q.id, 1).length > 0));
        const similarBtnHtml = hasSimilar ? `
          <button class="btn-open-similar q-aux-btn" data-id="${q.id}" data-number="${qNumber}">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            <span>举一反三</span>
          </button>
        ` : '';

        const pedagogyTag = (hasPedagogyCatalog && activeSectionData) ? activeSectionData.tagByQuestionId.get(q.id) : null;
        const pedagogyBadgeHtml = (pedagogyTag && window.CurriculumCatalogService)
          ? window.CurriculumCatalogService.renderPedagogyBadgeHtml(pedagogyTag)
          : '';

        const boardDemos = (!isPhySub && window.QUESTION_BOARD_DEMOS && Array.isArray(window.QUESTION_BOARD_DEMOS[q.id]))
          ? window.QUESTION_BOARD_DEMOS[q.id]
          : null;
        const boardDemoBtnHtml = (boardDemos && boardDemos.length > 0) ? `
          <button class="btn-board-demo-question q-aux-btn text-[#0071E3] font-semibold" data-id="${q.id}" title="观看本题动态板书演示${boardDemos.length > 1 ? `（含 ${boardDemos.length} 种解法）` : ''}">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>动态板书${boardDemos.length > 1 ? ` (${boardDemos.length})` : ''}</span>
          </button>
        ` : '';

        const refSub = (typeof isPhysicsSubject === 'function' && isPhysicsSubject()) ? 'physics' : 'math';
        const refBadgeHtml = window.PaperRefIndex ? window.PaperRefIndex.renderBadgeHtml(refSub, q.id, { excludePaperId: state.activePaperId }) : '';
        return `
          <div class="question-card ${isSelected ? 'is-selected' : ''}" data-id="${q.id}">
            <!-- Header Row -->
            <div class="q-card-header flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="q-meta-num">第 ${qNumber} 题</span>
                <span class="q-meta-chapter ${state.chapterFilter !== 'all' && !String(state.searchKeyword || '').trim() ? 'hidden' : ''}">${typeof getUnifiedChapterDisplayLabel === 'function' ? getUnifiedChapterDisplayLabel(q) : getChapterDisplayLabel(q.chapter)}</span>
                <span class="q-meta-kp-inline" title="考点：${getDisplayKnowledgeName(q)}">· ${getDisplayKnowledgeName(q)}</span>
                ${pedagogyBadgeHtml}
                <span class="q-meta-type">${q.typeName}</span>
                <span class="${diffColor}">${q.difficulty}</span>
              </div>
              ${refBadgeHtml}
            </div>

            <!-- Stem & Options -->
            <div class="q-card-body text-sm leading-relaxed text-[#1D1D1F]">
              <div class="q-stem-content">${formatMathHtml(q.stem)}</div>
              ${imgHtml}
              ${optionsHtml}
            </div>

            <!-- Analysis Accordion Drawer -->
            <div id="analysis_${q.id}" class="${state.pageAnalysisExpanded ? '' : 'hidden'} q-analysis-panel text-sm space-y-1.5" data-rendered="${state.pageAnalysisExpanded ? '1' : '0'}">
              ${state.pageAnalysisExpanded
                ? (typeof window.renderQuestionAnalysisBoxHtml === 'function' ? window.renderQuestionAnalysisBoxHtml(q) : renderFallbackAnalysisBoxHtml(q))
                : ''}
            </div>

            <!-- Bottom Actions -->
            <div data-html2canvas-ignore="true" class="q-card-footer flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1 sm:gap-1.5 text-xs">
                <button class="btn-toggle-analysis q-aux-btn" data-id="${q.id}">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                  <span class="analysis-btn-text">${state.pageAnalysisExpanded ? '收起答案解析' : '查看答案解析'}</span>
                </button>
                <button class="btn-spotlight-question q-aux-btn" data-id="${q.id}" title="全屏课堂投屏讲题（支持白板/黑板切换）">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  <span>投屏讲题</span>
                </button>
                ${boardDemoBtnHtml}
                <button class="btn-screenshot-question q-aux-btn" data-id="${q.id}" data-number="${qNumber}">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"></path></svg>
                  <span class="screenshot-btn-text">截图复制</span>
                </button>
                ${similarBtnHtml}
              </div>

              <!-- Cart Toggle Button -->
              <button class="btn-toggle-cart ${isSelected ? 'is-remove' : ''} px-4 py-1.5 text-xs font-semibold transition-all flex items-center space-x-1.5" data-id="${q.id}">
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

      // Double-clicking a question card toggles its existing answer/analysis panel.
      container.querySelectorAll('.question-card').forEach(card => {
        card.addEventListener('dblclick', event => {
          if (event.target.closest('button, a, input, select, textarea, img')) return;
          card.querySelector('.btn-toggle-analysis')?.click();
        });
      });

      if (state.pageAnalysisExpanded && !isPhySub && !window.__MATH_EXPLANATIONS_LOADED__ && typeof window.ensureMathExplanationsLoaded === 'function') {
        window.ensureMathExplanationsLoaded().then(() => {
          if (state.currentView === 'bank' && state.pageAnalysisExpanded) renderQuestionList();
        }).catch(() => {});
      }

      // Attach event listeners
      container.querySelectorAll('.btn-toggle-analysis').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const panel = document.getElementById(`analysis_${id}`);
          const textSpan = btn.querySelector('.analysis-btn-text');
          if (!panel) return;
          const isHidden = panel.classList.contains('hidden');
          const renderOnePanel = () => {
            const qObj = QUESTION_BANK.find(item => item.id === id);
            if (!qObj) return;
            panel.innerHTML = typeof window.renderQuestionAnalysisBoxHtml === 'function'
              ? window.renderQuestionAnalysisBoxHtml(qObj)
              : renderFallbackAnalysisBoxHtml(qObj);
            panel.setAttribute('data-rendered', '1');
            renderMath(panel);
          };
          if (isHidden) {
            const needExp = !(typeof isPhysicsSubject === 'function' && isPhysicsSubject())
              && !window.__MATH_EXPLANATIONS_LOADED__
              && typeof window.ensureMathExplanationsLoaded === 'function';
            if (needExp) {
              const qObj = QUESTION_BANK.find(item => item.id === id);
              if (qObj && !qObj.analysis && !qObj.detail) {
                panel.innerHTML = `<div class="text-xs text-[#6E6E73]">参考答案：<b class="text-[#0071E3]">${formatMathHtml(qObj.answer || '')}</b> · 正在加载详解…</div>`;
                panel.classList.remove('hidden');
                if (textSpan) textSpan.textContent = '收起答案解析';
                renderMath(panel);
                window.ensureMathExplanationsLoaded().then(() => {
                  if (!panel.classList.contains('hidden')) renderOnePanel();
                }).catch(() => {
                  renderOnePanel();
                });
                return;
              }
            }
            if (panel.getAttribute('data-rendered') !== '1') {
              renderOnePanel();
            }
          }
          panel.classList.toggle('hidden', !isHidden);
          if (textSpan) textSpan.textContent = isHidden ? '收起答案解析' : '查看答案解析';
        });
      });

      container.querySelectorAll('.btn-spotlight-question').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
            window.ClassroomSpotlight.open(id, filtered.map(item => item.id), { scopeKey: 'bank' });
          }
        });
      });

      container.querySelectorAll('.btn-board-demo-question').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          if (id) openQuestionBoardDemo(id);
        });
      });

      container.querySelectorAll('.btn-screenshot-question').forEach(btn => {
        btn.addEventListener('click', () => {
          const card = btn.closest('.question-card');
          const qNum = btn.getAttribute('data-number') || '';
          if (card) captureQuestionCard(card, btn, qNum);
        });
      });

      container.querySelectorAll('.btn-open-similar').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const qNum = btn.getAttribute('data-number') || '';
          openSimilarQuestionsModal(id, qNum);
        });
      });

      container.querySelectorAll('.btn-toggle-cart').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          toggleCartItem(id);
        });
      });

      container.querySelectorAll('[data-jump-graph-node]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nid = btn.getAttribute('data-jump-graph-node');
          if (typeof window.jumpToKnowledgeGraphNode === 'function') {
            window.jumpToKnowledgeGraphNode(nid);
          }
        });
      });

      container.querySelectorAll('[data-jump-proc], [data-proc-col]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pid = btn.getAttribute('data-jump-proc') || btn.getAttribute('data-proc-col');
          if (pid && typeof window.jumpToProceduralCollection === 'function') {
            window.jumpToProceduralCollection(pid);
          }
        });
      });

      renderMath();
    }

    // Open Similar Questions Modal ("举一反三" & Paper "换一题" Replace Mode)
    let currentSimilarOriginId = null;
    let currentSimilarOriginNumber = '';
    let currentSimilarReplaceTargetId = null;

    function openSimilarQuestionsModal(questionId, qNumber = '', options = {}) {
      const modal = document.getElementById('similarQuestionsModal');
      if (!modal) return;
      const isPhy = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
      if (!isPhy && (!window.__MATH_FULL_BANK_LOADED__ || !window.__MATH_PROCEDURAL_DATA_LOADED__ || !window.__MATH_EXPLANATIONS_LOADED__)) {
        if (typeof showToast === 'function') showToast('正在加载完整题库与变式索引…', 'info');
        Promise.all([
          typeof window.ensureFullMathBankLoaded === 'function' ? window.ensureFullMathBankLoaded() : Promise.resolve(),
          typeof window.ensureProceduralDataLoaded === 'function' ? window.ensureProceduralDataLoaded() : Promise.resolve(),
          typeof window.ensureMathExplanationsLoaded === 'function' ? window.ensureMathExplanationsLoaded() : Promise.resolve()
        ]).then(() => {
          if (typeof isPhysicsSubject === 'function' && isPhysicsSubject()) return;
          openSimilarQuestionsModal(questionId, qNumber, options);
        }).catch(() => {});
        return;
      }
      const originQ = QUESTION_BANK.find(q => q.id === questionId);
      if (!originQ) return;

      currentSimilarOriginId = questionId;
      currentSimilarOriginNumber = qNumber || originQ.number || '';
      currentSimilarReplaceTargetId = options && options.replaceTargetId ? options.replaceTargetId : null;

      const similarItems = typeof window.getSimilarQuestionsFor === 'function'
        ? window.getSimilarQuestionsFor(questionId, 3)
        : [];
      if (similarItems.length === 0) {
        if (typeof showToast === 'function') showToast('当前题目暂无使用完全相同程序性知识的变式题', 'info');
        return;
      }

      const cogProfile = typeof window.getQuestionCognitiveProfile === 'function'
        ? window.getQuestionCognitiveProfile(questionId)
        : null;

      // Update Header
      const titleEl = document.getElementById('similarModalTitle');
      if (titleEl) {
        titleEl.textContent = currentSimilarReplaceTargetId
          ? `换一题 · 替换第 ${currentSimilarOriginNumber} 题`
          : '举一反三';
      }

      // Render Origin Cognitive Banner
      const bannerEl = document.getElementById('similarModalOriginBanner');
      if (bannerEl) {
        if (cogProfile && (cogProfile.condTitle || cogProfile.procChain)) {
          bannerEl.classList.remove('hidden');
          bannerEl.innerHTML = `
            <div class="flex items-start gap-2">
              <span class="shrink-0 whitespace-nowrap font-semibold text-[#86868B] leading-5">原题考法</span>
              <span class="inline-block px-2.5 py-0.5 rounded-md bg-[#E8F2FF]/80 text-[#0071E3] font-semibold leading-5">${cogProfile.condTitle || ''}</span>
            </div>
            ${cogProfile.procChain ? `<div class="text-xs text-[#6E6E73] leading-relaxed">${cogProfile.procChain}</div>` : ''}
          `;
        } else {
          bannerEl.classList.add('hidden');
          bannerEl.innerHTML = '';
        }
      }

      // Render Similar Question Cards
      renderSimilarModalCards(similarItems, originQ);

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      renderMath();
    }

    function renderSimilarModalCards(similarItems, originQ) {
      const bodyEl = document.getElementById('similarModalBody');
      if (!bodyEl) return;

      bodyEl.innerHTML = similarItems.map((item, idx) => {
        const sq = item.question;
        const isSelected = state.selectedIds.has(sq.id);
        const diffColor = getDifficultyBadgeClass(sq.difficulty);

        let optionsHtml = '';
        if (sq.options && sq.options.length > 0) {
          optionsHtml = `
            <div class="q-options-grid ${typeof getQuestionOptionsGridClass === 'function' ? getQuestionOptionsGridClass(sq.options) : 'is-cols-2'} grid gap-x-4 gap-y-2 mt-2.5 text-sm text-[#1D1D1F]">
              ${sq.options.map(opt => `<div class="answer-option ${getOptionLayoutClass(opt)}">${formatMathHtml(opt)}</div>`).join('')}
            </div>
          `;
        }

        const imgHtml = sq.image ? `<div class="my-1.5"><img src="${sq.image}" class="max-h-40 max-w-xs h-auto rounded object-contain"></div>` : '';

        const primaryActionHtml = currentSimilarReplaceTargetId ? `
          <button class="btn-sim-replace-target btn-primary px-4 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-1.5" data-id="${sq.id}">
            <span>⇄ 替换原第 ${escapeNavText(currentSimilarOriginNumber)} 题</span>
          </button>
        ` : `
          <button class="btn-sim-toggle-cart ${isSelected ? 'is-remove' : ''} px-4 py-1.5 text-xs font-semibold transition-all flex items-center space-x-1.5" data-id="${sq.id}">
            ${isSelected ? `
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>已加入试题篮</span>
            ` : `
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
              <span>加入试题篮</span>
            `}
          </button>
        `;

        const isExactProcedural = item.matchType === 'exact_procedural';
        const simPct = Number.isFinite(item.similarityPercent) ? item.similarityPercent : 100;
        const simBadgeHtml = isExactProcedural
          ? `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-[#E8F2FF] text-[#0071E3] border border-[#C7E0FF]" title="${escapeNavText(item.triggerDesc || '100% 相同程序性知识')}">同程序 100%</span>`
          : `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-[#FFF7E6] text-[#B25E09] border border-[#F5D099]" title="${escapeNavText(item.triggerDesc || '同考点近似匹配')}">近似 ${simPct}%</span>`;

        const simRefSub = (typeof isPhysicsSubject === 'function' && isPhysicsSubject()) ? 'physics' : 'math';
        const simRefBadgeHtml = window.PaperRefIndex ? window.PaperRefIndex.renderBadgeHtml(simRefSub, sq.id, { excludePaperId: state.activePaperId }) : '';
        return `
          <div class="similar-question-card ${isSelected ? 'is-selected' : ''}" data-id="${sq.id}">
            <!-- Card Top Meta -->
            <div class="q-card-header flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="q-meta-num">变式 ${idx + 1}</span>
                ${simBadgeHtml}
                <span class="q-meta-chapter">${typeof getUnifiedChapterDisplayLabel === 'function' ? getUnifiedChapterDisplayLabel(sq) : getChapterDisplayLabel(sq.chapter)}</span>
                <span class="q-meta-type">${sq.typeName}</span>
                <span class="${diffColor}">${sq.difficulty}</span>
                ${simRefBadgeHtml}
              </div>
              <div class="q-meta-kp">
                <span>考点：</span><span class="q-meta-kp-text">${getDisplayKnowledgeName(sq)}</span>
              </div>
            </div>

            <!-- Question Stem & Options -->
            <div class="q-card-body text-sm leading-relaxed text-[#1D1D1F]">
              <div class="q-stem-content">${formatMathHtml(sq.stem)}</div>
              ${imgHtml}
              ${optionsHtml}
            </div>

            <!-- Analysis Accordion -->
            <div id="sim_analysis_${sq.id}" class="hidden q-analysis-panel text-sm space-y-1.5">
             ${typeof window.renderQuestionAnalysisBoxHtml === 'function' ? window.renderQuestionAnalysisBoxHtml(sq) : renderFallbackAnalysisBoxHtml(sq)}
            </div>

            <!-- Card Footer Actions -->
            <div data-html2canvas-ignore="true" class="q-card-footer flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1 sm:gap-2 text-xs">
                <button class="btn-sim-toggle-analysis q-aux-btn" data-id="${sq.id}">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                  <span class="sim-analysis-btn-text">查看答案解析</span>
                </button>
                <button class="btn-sim-spotlight q-aux-btn" data-id="${sq.id}" title="全屏课堂投屏讲题（支持数位板批注与演算板）">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  <span>投屏讲题</span>
                </button>
                <button class="btn-sim-screenshot q-aux-btn" data-id="${sq.id}" data-label="变式 ${idx + 1}">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"></path></svg>
                  <span class="screenshot-btn-text">截图复制</span>
                </button>
              </div>

              <div class="flex items-center space-x-2">
                ${primaryActionHtml}
              </div>
            </div>
          </div>
        `;
      }).join('');

      // Attach listeners inside modal
      bodyEl.querySelectorAll('.btn-sim-toggle-analysis').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const panel = document.getElementById(`sim_analysis_${id}`);
          const textSpan = btn.querySelector('.sim-analysis-btn-text');
          if (!panel) return;
          const isHidden = panel.classList.contains('hidden');
          panel.classList.toggle('hidden', !isHidden);
          if (textSpan) textSpan.textContent = isHidden ? '收起答案解析' : '查看答案解析';
        });
      });

      bodyEl.querySelectorAll('.btn-sim-spotlight').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const listIds = similarItems.map(it => (it.question ? it.question.id : it.id)).filter(Boolean);
          closeSimilarQuestionsModal();
          if (id && window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
            window.ClassroomSpotlight.open(id, listIds.length ? listIds : [id], { scopeKey: 'bank' });
          }
        });
      });

      bodyEl.querySelectorAll('.btn-sim-screenshot').forEach(btn => {
        btn.addEventListener('click', () => {
          const card = btn.closest('.similar-question-card');
          const label = btn.getAttribute('data-label') || '变式题';
          if (!card) return;
          const hasAnalysis = !card.querySelector('.q-analysis-panel')?.classList.contains('hidden');
          captureElementScreenshot(card, btn, {
            label,
            fileName: `${label.replace(/\s+/g, '')}截图${hasAnalysis ? '_含解析' : ''}.png`,
            modeLabel: hasAnalysis ? '（含答案解析）' : ''
          });
        });
      });

      bodyEl.querySelectorAll('.btn-sim-replace-target').forEach(btn => {
        btn.addEventListener('click', () => {
          const newId = btn.getAttribute('data-id');
          const oldId = currentSimilarReplaceTargetId;
          const numLabel = currentSimilarOriginNumber;
          if (!oldId || !newId) return;
          if (window.ABPaperModule && typeof window.ABPaperModule.handleSimilarQuestionReplacement === 'function') {
            if (window.ABPaperModule.handleSimilarQuestionReplacement(oldId, newId)) {
              closeSimilarQuestionsModal();
              return;
            }
          }
          if (typeof replaceSelectedQuestion !== 'function') return;
          const prevIds = replaceSelectedQuestion(oldId, newId);
          closeSimilarQuestionsModal();
          if (prevIds) {
            showToast(`已替换试卷第 ${numLabel} 题`, 'success', {
              actionText: '撤销',
              onAction: () => {
                state.selectedIds = new Set(prevIds);
                syncQuestionCardCartDom(oldId);
                syncQuestionCardCartDom(newId);
                updateStats();
                renderBasketDrawer();
                if (state.currentView === 'paper') renderPaper();
              }
            });
          }
        });
      });

      bodyEl.querySelectorAll('.btn-sim-toggle-cart').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          toggleCartItem(id);
          if (currentSimilarOriginId) {
            const originQ = QUESTION_BANK.find(q => q.id === currentSimilarOriginId);
            const similarItems = window.getSimilarQuestionsFor(currentSimilarOriginId, 3);
            if (originQ && similarItems.length) {
              renderSimilarModalCards(similarItems, originQ);
              renderMath();
            }
          }
        });
      });
    }

    function closeSimilarQuestionsModal() {
      const modal = document.getElementById('similarQuestionsModal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      currentSimilarOriginId = null;
      currentSimilarReplaceTargetId = null;
    }

    // Bind global modal close events once
    (function initSimilarModalEvents() {
      document.addEventListener('click', (e) => {
        const modal = document.getElementById('similarQuestionsModal');
        if (!modal || modal.classList.contains('hidden')) return;
        if (e.target === modal || e.target.closest('#closeSimilarModalBtn') || e.target.closest('#closeSimilarModalFooterBtn')) {
          closeSimilarQuestionsModal();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const modal = document.getElementById('similarQuestionsModal');
          if (modal && !modal.classList.contains('hidden')) {
            closeSimilarQuestionsModal();
          }
        }
      });
    })();

    // Inline any local images on the card on demand (direct fetch/canvas first, Base64 chunks only as fallback)
    async function inlineCardImagesWithBase64(rootEl) {
      if (!rootEl) return;
      const imgs = Array.from(rootEl.querySelectorAll('img'));
      if (imgs.length === 0) return;

      const isFileProtocol = typeof location !== 'undefined' && location.protocol === 'file:';
      window.IMAGE_BASE64_MAP = window.IMAGE_BASE64_MAP || {};

      function lookupBase64Map(rawSrc) {
        const map = window.IMAGE_BASE64_MAP || {};
        const cleanKey = rawSrc.replace(/^\.?\//, '').split('?')[0].split('#')[0];
        const baseName = cleanKey.split('/').pop();
        return map[cleanKey] || map[rawSrc] || (baseName ? map[`assets/images/${baseName}`] : null) || null;
      }

      const unresolvedImgs = [];

      await Promise.all(imgs.map(async (img) => {
        const rawSrc = img.getAttribute('src') || '';
        if (!rawSrc || rawSrc.startsWith('data:')) return;

        // 1. Wait for original image element to finish loading if not yet complete
        if (!img.complete) {
          await new Promise(res => {
            img.addEventListener('load', res, { once: true });
            img.addEventListener('error', res, { once: true });
            setTimeout(res, 3000);
          });
        }

        let dataUrl = lookupBase64Map(rawSrc);

        // 2. Direct fetch of this single image first (avoids 95MB Base64 chunks on http/https)
        if (!dataUrl && !isFileProtocol) {
          try {
            const resp = await fetch(img.src || rawSrc);
            if (resp.ok) {
              const blob = await resp.blob();
              dataUrl = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.onerror = () => resolve(null);
                reader.readAsDataURL(blob);
              });
              if (dataUrl) {
                const cleanKey = rawSrc.replace(/^\.?\//, '').split('?')[0].split('#')[0];
                window.IMAGE_BASE64_MAP[cleanKey] = dataUrl;
              }
            }
          } catch (_) {}
        }

        // 3. Fallback: draw loaded <img> onto an offscreen canvas to extract data URL
        if (!dataUrl && img.complete && img.naturalWidth > 0) {
          try {
            const c = document.createElement('canvas');
            c.width = img.naturalWidth;
            c.height = img.naturalHeight;
            const ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0);
            dataUrl = c.toDataURL('image/png');
          } catch (_) {}
        }

        if (!dataUrl) {
          unresolvedImgs.push({ img, rawSrc });
          return;
        }

        if (img.getAttribute('src') !== dataUrl) {
          await new Promise(res => {
            img.onload = res;
            img.onerror = res;
            img.setAttribute('src', dataUrl);
            setTimeout(res, 1500);
          });
        }
        if (typeof img.decode === 'function') {
          try { await img.decode(); } catch (_) {}
        }
      }));

      // 4. Only load Base64 chunks if some images still could not be inlined (e.g. file:// protocol)
      if (unresolvedImgs.length > 0) {
        const loadMathB64 = async () => {
          if (typeof window.ensureImageBase64Loaded !== 'function' && typeof window.ensureDocxExportLoaded === 'function') {
            try { await window.ensureDocxExportLoaded(); } catch (_) {}
          }
          if (typeof window.ensureImageBase64Loaded === 'function') {
            try { await window.ensureImageBase64Loaded(); } catch (_) {}
          }
        };
        const loadEnglishB64 = async () => {
          if (typeof window.ensureEnglishImageBase64Loaded === 'function') {
            try { await window.ensureEnglishImageBase64Loaded(); } catch (_) {}
          }
        };
        const loadPhysicsB64 = async () => {
          if (typeof window.ensurePhysicsImageBase64Loaded === 'function') {
            try { await window.ensurePhysicsImageBase64Loaded(); } catch (_) {}
          }
        };
        const preferEnglishB64 = isEnglishSubject() || unresolvedImgs.some(u => /(?:^|\/)jr_/.test(u.rawSrc));
        const preferPhysicsB64 = (typeof isPhysicsSubject === 'function' && isPhysicsSubject())
          || unresolvedImgs.some(u => /(?:^|\/)physics\/|(?:^|\/)phy_/.test(u.rawSrc));
        if (preferPhysicsB64) {
          await loadPhysicsB64();
        } else if (preferEnglishB64) {
          await loadEnglishB64();
        } else {
          await loadMathB64();
        }
        if (unresolvedImgs.some(u => !lookupBase64Map(u.rawSrc))) {
          if (!preferPhysicsB64) await loadPhysicsB64();
        }
        if (unresolvedImgs.some(u => !lookupBase64Map(u.rawSrc))) {
          if (preferEnglishB64 || preferPhysicsB64) await loadMathB64();
          else await loadEnglishB64();
        }
        await Promise.all(unresolvedImgs.map(async ({ img, rawSrc }) => {
          const dataUrl = lookupBase64Map(rawSrc);
          if (dataUrl && img.getAttribute('src') !== dataUrl) {
            await new Promise(res => {
              img.onload = res;
              img.onerror = res;
              img.setAttribute('src', dataUrl);
              setTimeout(res, 1500);
            });
          }
          if (typeof img.decode === 'function') {
            try { await img.decode(); } catch (_) {}
          }
        }));
      }
    }

    const SCREENSHOT_IGNORE_SELECTOR = '[data-html2canvas-ignore], .katex-mathml, .q-card-footer, .proc-teacher-pen, .proc-stream-cursor';

    // Create an offscreen clean clone with ignored elements removed BEFORE measuring or capturing,
    // so the screenshot wraps tightly around actual content with no bottom blank space
    function createCleanScreenshotClone(targetEl, options = {}) {
      const origRect = targetEl.getBoundingClientRect();
      // 使用 offsetWidth 避免祖先元素（如 #printArea 的缩放 transform: scale(...)）导致截图宽度缩水或左右裁切
      const width = Math.ceil(targetEl.offsetWidth || origRect.width);
      const extraSelectors = Array.isArray(options.extraIgnoreSelectors) ? options.extraIgnoreSelectors : [];
      const ignoreSelector = [SCREENSHOT_IGNORE_SELECTOR, ...extraSelectors].filter(Boolean).join(', ');

      const host = document.createElement('div');
      host.setAttribute('data-screenshot-clone-host', 'true');
      host.style.cssText = [
        'position: fixed',
        'left: -99999px',
        'top: 0',
        `width: ${width}px`,
        'margin: 0',
        'padding: 0',
        'pointer-events: none',
        'z-index: -1',
        'background: transparent'
      ].join(';');

      const clone = targetEl.cloneNode(true);
      clone.querySelectorAll(ignoreSelector).forEach(el => el.remove());

      clone.style.margin = '0';
      clone.style.width = `${width}px`;
      clone.style.height = 'auto';
      clone.style.minHeight = '0';
      clone.style.maxHeight = 'none';
      clone.style.overflow = 'visible';
      clone.style.transform = 'none';
      clone.style.boxShadow = 'none';
      clone.style.boxSizing = 'border-box';
      if (options.padding) {
        clone.style.padding = options.padding;
      }
      if (options.backgroundColor) {
        clone.style.backgroundColor = options.backgroundColor;
      }

      host.appendChild(clone);
      document.body.appendChild(host);

      const measuredHeight = Math.ceil(clone.getBoundingClientRect().height);

      return {
        host,
        clone,
        width,
        height: measuredHeight > 0 ? measuredHeight : Math.ceil(origRect.height),
        ignoreSelector,
        cleanup: () => {
          if (host.parentNode) host.parentNode.removeChild(host);
        }
      };
    }

    // Zero-dependency native SVG foreignObject -> Canvas renderer (fallback if CDN libraries fail)
    async function renderCardViaNativeSvg(targetEl, scale = 2.5, options = {}) {
      await inlineCardImagesWithBase64(targetEl);
      const bgColor = options.backgroundColor || '#ffffff';
      const { clone, width, height, cleanup } = createCleanScreenshotClone(targetEl, options);

      try {
        const cloneRect = clone.getBoundingClientRect();

        // Explicitly lock rendered dimensions on cloned images so SVG foreignObject never collapses them
        const cloneImgs = Array.from(clone.querySelectorAll('img'));
        cloneImgs.forEach((cImg) => {
          const r = cImg.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            cImg.setAttribute('width', Math.round(r.width));
            cImg.setAttribute('height', Math.round(r.height));
            cImg.style.width = Math.round(r.width) + 'px';
            cImg.style.height = Math.round(r.height) + 'px';
          }
        });

        // Pre-compute visible image overlays relative to the trimmed clone before removing host
        const visibleCloneImgs = cloneImgs.map((cImg) => {
          const r = cImg.getBoundingClientRect();
          const style = window.getComputedStyle(cImg);
          const visible = r.width > 0 && r.height > 0 && style.display !== 'none' && style.visibility !== 'hidden' && !cImg.closest('.hidden, [data-html2canvas-ignore], .q-card-footer');
          if (!visible) return null;
          return {
            src: cImg.getAttribute('src') || cImg.src,
            x: r.left - cloneRect.left,
            y: r.top - cloneRect.top,
            width: r.width,
            height: r.height
          };
        }).filter(Boolean);

        clone.style.height = height + 'px';
        if (!clone.style.backgroundColor) clone.style.backgroundColor = bgColor;
        clone.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');

        // Collect all active document stylesheets to embed into SVG
        let cssRulesText = '';
        try {
          for (const sheet of document.styleSheets) {
            try {
              const rules = sheet.cssRules || sheet.rules;
              if (rules) {
                for (const rule of rules) {
                  cssRulesText += rule.cssText + '\n';
                }
              }
            } catch (_) {}
          }
        } catch (_) {}

        // Extra CSS patch for fraction lines and SVG alignment
        cssRulesText += `
          * { box-sizing: border-box; }
          .katex .frac-line {
            display: block !important;
            min-height: 1.5px !important;
            height: 1.5px !important;
            background-color: currentColor !important;
            border: none !important;
            margin: 2px 0 !important;
          }
          .katex .sqrt > .sqrt-line {
            display: block !important;
            min-height: 1.5px !important;
            height: 1.5px !important;
            background-color: currentColor !important;
            border: none !important;
          }
        `;

        const serialized = new XMLSerializer().serializeToString(clone);
        const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><style type="text/css"><![CDATA[${cssRulesText}]]></style></defs><foreignObject width="100%" height="100%">${serialized}</foreignObject></svg>`;
        const svgDataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);

        const img = new Image();
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = svgDataUrl;
        });

        const canvas = document.createElement('canvas');
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0);
        ctx.restore();

        // Explicitly composite all visible card images onto the 2D canvas as well
        for (const item of visibleCloneImgs) {
          if (!item.src) continue;
          await new Promise(resolve => {
            const im = new Image();
            im.onload = () => {
              try {
                const x = Math.round(item.x * scale);
                const y = Math.round(item.y * scale);
                const w = Math.round(item.width * scale);
                const h = Math.round(item.height * scale);
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(x, y, w, h);
                ctx.drawImage(im, x, y, w, h);
              } catch (_) {}
              resolve();
            };
            im.onerror = () => resolve();
            im.src = item.src;
          });
        }

        return await new Promise((resolve, reject) => {
          canvas.toBlob(b => b ? resolve(b) : reject(new Error('Native SVG canvas toBlob failed')), 'image/png');
        });
      } finally {
        cleanup();
      }
    }

    // Load screenshot CDN engines on demand (primary -> fallback CDN)
    function loadScriptUrlWithFallback(globalName, urls) {
      if (window[globalName]) return Promise.resolve();
      window._fallbackScriptPromises = window._fallbackScriptPromises || {};
      if (window._fallbackScriptPromises[globalName]) {
        return window._fallbackScriptPromises[globalName];
      }
      const list = Array.isArray(urls) ? urls.filter(Boolean) : [];
      window._fallbackScriptPromises[globalName] = (async () => {
        for (const url of list) {
          if (window[globalName]) return;
          await new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = url;
            script.async = true;
            const timer = setTimeout(resolve, 6000);
            script.onload = () => { clearTimeout(timer); resolve(); };
            script.onerror = () => { clearTimeout(timer); resolve(); };
            document.head.appendChild(script);
          });
          if (window[globalName]) return;
        }
      })();
      return window._fallbackScriptPromises[globalName];
    }

    async function ensureScreenshotEnginesReady() {
      await Promise.all([
        loadScriptUrlWithFallback('htmlToImage', [
          'https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js',
          'https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js'
        ]),
        loadScriptUrlWithFallback('html2canvas', [
          'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
          'https://cdn.bootcdn.net/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
        ])
      ]);
    }

    // Generate PNG Blob of any card/panel across 3 fallback engines (html-to-image primary)
    async function generateQuestionCardBlob(targetEl, options = {}) {
      await ensureScreenshotEnginesReady();
      // Ensure all images in the element are inlined as base64 data URIs and fully decoded before capture
      await inlineCardImagesWithBase64(targetEl);

      // Give the browser a layout frame to settle image dimensions if any src was updated
      await new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res)));

      // Pre-warm fonts to avoid KaTeX font blanking
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch (_) {}
      }

      const bgColor = options.backgroundColor || '#ffffff';
      const extraSelectors = Array.isArray(options.extraIgnoreSelectors) ? options.extraIgnoreSelectors : [];
      const filterFn = (node) => {
        if (!node) return true;
        if (node.hasAttribute && (node.hasAttribute('data-html2canvas-ignore') || node.getAttribute('data-html2canvas-ignore') === 'true')) return false;
        if (node.classList && (node.classList.contains('katex-mathml') || node.classList.contains('q-card-footer') || node.classList.contains('proc-teacher-pen') || node.classList.contains('proc-stream-cursor'))) return false;
        if (extraSelectors.length > 0 && typeof node.matches === 'function') {
          for (const sel of extraSelectors) {
            try { if (node.matches(sel)) return false; } catch (_) {}
          }
        }
        return true;
      };

      // Build an offscreen clean clone with footer & ignored elements already stripped so measured height has zero bottom blank space
      const { clone, width, height: initialHeight, ignoreSelector, cleanup } = createCleanScreenshotClone(targetEl, options);

      try {
        await new Promise(res => requestAnimationFrame(res));
        const cloneRect = clone.getBoundingClientRect();
        const targetHeight = Math.ceil(cloneRect.height) || initialHeight;

        // Cap scale slightly for very tall full-paper captures to avoid exceeding browser canvas pixel limits
        const baseDpr = Math.max(window.devicePixelRatio || 2, 2.5);
        const dpr = targetHeight > 3200 ? Math.min(baseDpr, 1.8) : baseDpr;

        // Pre-compute rendered rects & base64 data URLs of all visible images inside the trimmed clone
        // so we can composite them directly onto the 2D canvas if SVG foreignObject omits external/base64 <img> tags (WebKit/Safari quirk)
        const imageOverlays = Array.from(clone.querySelectorAll('img')).map(img => {
          const r = img.getBoundingClientRect();
          const style = window.getComputedStyle(img);
          const visible = r.width > 0 && r.height > 0 && style.display !== 'none' && style.visibility !== 'hidden' && !img.closest('.hidden, [data-html2canvas-ignore], .q-card-footer');
          if (!visible) return null;
          return {
            src: img.getAttribute('src') || img.src,
            x: r.left - cloneRect.left,
            y: r.top - cloneRect.top,
            width: r.width,
            height: r.height
          };
        }).filter(Boolean);

        // Helper: explicitly stamp all card images onto a rendered canvas and return a PNG Blob
        async function compositeImagesAndToBlob(baseCanvas) {
          if (imageOverlays.length > 0) {
            const ctx = baseCanvas.getContext('2d');
            await Promise.all(imageOverlays.map(item => new Promise(resolve => {
              if (!item.src) return resolve();
              const im = new Image();
              im.onload = () => {
                try {
                  // Clear white behind the image rect first so transparent PNGs look crisp and never double-blend
                  ctx.fillStyle = '#ffffff';
                  ctx.fillRect(
                    Math.round(item.x * dpr),
                    Math.round(item.y * dpr),
                    Math.round(item.width * dpr),
                    Math.round(item.height * dpr)
                  );
                  ctx.drawImage(
                    im,
                    Math.round(item.x * dpr),
                    Math.round(item.y * dpr),
                    Math.round(item.width * dpr),
                    Math.round(item.height * dpr)
                  );
                } catch (_) {}
                resolve();
              };
              im.onerror = () => resolve();
              im.src = item.src;
            })));
          }
          return await new Promise((resolve, reject) => {
            baseCanvas.toBlob(b => b ? resolve(b) : reject(new Error('Canvas toBlob returned null')), 'image/png');
          });
        }

        // Engine 1: html-to-image -> toCanvas on trimmed clone + direct 2D image compositing (100% pixel-perfect KaTeX + guaranteed images on Safari/Chrome)
        if (typeof window.htmlToImage === 'object' && typeof window.htmlToImage.toCanvas === 'function') {
          const htiStyle = {
            margin: '0',
            width: `${width}px`,
            height: `${targetHeight}px`,
            minHeight: '0',
            transform: 'none',
            boxShadow: 'none'
          };
          if (options.padding) htiStyle.padding = options.padding;
          try {
            // Warm up font cache first to prevent blank glyphs on KaTeX WebFonts
            try {
              await window.htmlToImage.toCanvas(clone, {
                backgroundColor: bgColor,
                width,
                height: targetHeight,
                pixelRatio: 1,
                cacheBust: false,
                filter: filterFn
              });
            } catch (_) {}

            const canvas = await window.htmlToImage.toCanvas(clone, {
              backgroundColor: bgColor,
              width,
              height: targetHeight,
              pixelRatio: dpr,
              cacheBust: false,
              filter: filterFn,
              style: htiStyle
            });
            if (canvas) {
              const blob = await compositeImagesAndToBlob(canvas);
              if (blob) return blob;
            }
          } catch (err1) {
            console.warn('Engine 1 (html-to-image with fonts) failed, trying skipFonts:', err1);
            try {
              const canvas = await window.htmlToImage.toCanvas(clone, {
                backgroundColor: bgColor,
                width,
                height: targetHeight,
                pixelRatio: dpr,
                skipFonts: true,
                cacheBust: false,
                filter: filterFn,
                style: htiStyle
              });
              if (canvas) {
                const blob = await compositeImagesAndToBlob(canvas);
                if (blob) return blob;
              }
            } catch (err1b) {
              console.warn('Engine 1b (html-to-image skipFonts) failed, falling back to Engine 2:', err1b);
            }
          }
        }

        // Engine 2: html2canvas with explicit trimmed height, KaTeX CSS repair + direct 2D image compositing
        if (typeof window.html2canvas === 'function') {
          try {
            const canvas = await window.html2canvas(targetEl, {
              scale: dpr,
              width,
              height: targetHeight,
              backgroundColor: bgColor,
              useCORS: true,
              allowTaint: true,
              logging: false,
              imageTimeout: 8000,
              onclone: (clonedDoc, clonedTarget) => {
                clonedDoc.querySelectorAll('[data-screenshot-clone-host]').forEach(el => el.remove());
                const clonedPrintArea = clonedDoc.getElementById('printArea');
                if (clonedPrintArea) clonedPrintArea.style.transform = 'none';
                if (clonedTarget) {
                  clonedTarget.querySelectorAll(ignoreSelector).forEach(el => el.remove());
                  clonedTarget.style.width = `${width}px`;
                  clonedTarget.style.height = 'auto';
                  clonedTarget.style.minHeight = '0';
                  clonedTarget.style.maxHeight = 'none';
                  clonedTarget.style.transform = 'none';
                  clonedTarget.style.boxShadow = 'none';
                  if (options.padding) clonedTarget.style.padding = options.padding;
                }
                const fixStyle = clonedDoc.createElement('style');
                fixStyle.textContent = `
                  img { display: inline-block !important; }
                  /* KaTeX horizontal line and radical fixes for html2canvas */
                  .katex .frac-line {
                    display: block !important;
                    min-height: 1.5px !important;
                    height: 1.5px !important;
                    background-color: currentColor !important;
                    border: none !important;
                    margin: 2px 0 !important;
                  }
                  .katex .sqrt > .sqrt-line {
                    display: block !important;
                    min-height: 1.5px !important;
                    height: 1.5px !important;
                    background-color: currentColor !important;
                    border: none !important;
                  }
                  .katex .sqrt > .sqrt-sign {
                    display: inline-block !important;
                    vertical-align: baseline !important;
                  }
                  .katex .sqrt > .sqrt-sign svg {
                    display: inline-block !important;
                    vertical-align: baseline !important;
                  }
                  .katex .vlist-t, .katex .vlist-r {
                    display: inline-table !important;
                    vertical-align: middle !important;
                  }
                `;
                clonedDoc.head.appendChild(fixStyle);
              },
              ignoreElements: (el) => {
                if (!el || !el.classList) return false;
                return el.classList.contains('katex-mathml') || el.hasAttribute('data-html2canvas-ignore') || el.classList.contains('q-card-footer') || el.classList.contains('proc-teacher-pen') || el.classList.contains('proc-stream-cursor');
              }
            });
            if (canvas) {
              const blob = await compositeImagesAndToBlob(canvas);
              if (blob) return blob;
            }
          } catch (err2) {
            console.warn('Engine 2 (html2canvas) failed, falling back to Engine 3:', err2);
          }
        }
      } finally {
        cleanup();
      }

      // Engine 3: Zero-dependency native SVG foreignObject renderer
      return await renderCardViaNativeSvg(targetEl, Math.max(window.devicePixelRatio || 2, 2.5), options);
    }

    // Show interactive screenshot preview modal with 1-click clipboard copy
    function showScreenshotPreviewModal(blob, titleText, fileName) {
      const old = document.getElementById('screenshotPreviewModal');
      if (old) old.remove();

      const safeTitle = titleText || '高清截图预览';
      const safeFileName = fileName || '题典网截图.png';
      const url = URL.createObjectURL(blob);
      const modal = document.createElement('div');
      modal.id = 'screenshotPreviewModal';
      modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 no-print';
      modal.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-black/10">
          <div class="px-5 py-3.5 bg-[#F5F5F7] border-b border-black/10 flex items-center justify-between">
            <div class="text-sm font-bold text-[#1D1D1F]">${safeTitle}</div>
            <button id="closeScreenshotModalBtn" class="text-[#6E6E73] hover:text-[#6E6E73] text-lg leading-none px-2 py-1">✕</button>
          </div>
          <div class="p-5 max-h-[70vh] overflow-y-auto bg-[#F5F5F7] flex justify-center">
            <img src="${url}" alt="${safeTitle}" class="max-w-full h-auto rounded-lg shadow-sm border border-black/10 bg-white">
          </div>
          <div class="px-5 py-3 bg-[#F5F5F7] border-t border-black/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73]">
            <span>提示：点击右侧【复制到剪贴板】或在图片上右键选择【复制图片】</span>
            <div class="flex items-center gap-2">
              <button id="copyModalImageBtn" class="px-3.5 py-1.5 rounded-lg border border-black/15 bg-white hover:bg-[#F5F5F7] font-semibold text-[#1D1D1F] transition flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-[#6E6E73]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                <span>复制到剪贴板</span>
              </button>
              <a href="${url}" download="${safeFileName}" class="btn-primary px-3.5 py-1.5 rounded-lg font-semibold transition">下载保存图片</a>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const close = () => {
        modal.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      };
      modal.querySelector('#closeScreenshotModalBtn')?.addEventListener('click', close);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
      });

      // Direct user gesture clipboard copy inside modal
      modal.querySelector('#copyModalImageBtn')?.addEventListener('click', async () => {
        const copyBtn = modal.querySelector('#copyModalImageBtn');
        try {
          if (navigator.clipboard && typeof window.ClipboardItem !== 'undefined') {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob })
            ]);
            showToast('已复制高清截图到剪贴板！可直接粘贴至微信或文档', 'success');
            if (copyBtn) copyBtn.innerHTML = '<span>✓ 已复制</span>';
          } else {
            showToast('当前浏览器限制剪贴板，请直接右键图片选择“复制图片”', 'info');
          }
        } catch (clipErr) {
          console.warn('Modal manual copy failed:', clipErr);
          showToast('复制受限，请在图片上右键选择【复制图片】', 'info');
        }
      });
    }

    // Universal screenshot-and-copy helper for any question card, whiteboard, practice card, drawer, or exam paper
    async function captureElementScreenshot(targetEl, btnEl, options = {}) {
      if (!targetEl) return;
      if (btnEl && btnEl.disabled) return;
      const textSpan = btnEl ? btnEl.querySelector('.screenshot-btn-text') : null;
      const origText = textSpan ? textSpan.textContent : '截图复制';
      if (btnEl) btnEl.disabled = true;
      if (textSpan) textSpan.textContent = '截图中...';

      const label = options.label || '内容';
      const modeLabel = options.modeLabel || '';
      const fileName = options.fileName || `${label.replace(/[\\/:*?"<>|\s]+/g, '')}截图.png`;

      try {
        // Start generating the Blob promise immediately (preserves user gesture in Safari/WebKit)
        const blobPromise = generateQuestionCardBlob(targetEl, options);

        let copied = false;

        // 1. Try writing Promise<Blob> synchronously while user gesture is active (Safari & modern Chromium)
        if (navigator.clipboard && typeof window.ClipboardItem !== 'undefined') {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blobPromise })
            ]);
            copied = true;
          } catch (syncClipErr) {
            console.warn('Sync Promise ClipboardItem write failed, trying resolved Blob write:', syncClipErr);
          }
        }

        const blob = await blobPromise;

        // 2. If sync Promise write didn't succeed, try writing the resolved Blob directly
        if (!copied && navigator.clipboard && typeof window.ClipboardItem !== 'undefined') {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob })
            ]);
            copied = true;
          } catch (resolvedClipErr) {
            console.warn('Resolved Blob ClipboardItem write failed:', resolvedClipErr);
          }
        }

        if (copied) {
          showToast(`${label}高清截图${modeLabel}已成功复制到剪贴板！可直接粘贴`, 'success');
        } else {
          // If browser blocks clipboard API (e.g. strict file:// restriction), open preview modal for 1-click right-click copy & download
          showScreenshotPreviewModal(blob, `${label}高清截图预览`, fileName);
          showToast(`已生成${label}高清截图，右键图片即可复制或下载！`, 'info');
        }
      } catch (err) {
        console.error('Screenshot capture failed:', err);
        showToast(`截图失败：${err && err.message ? err.message : '请刷新页面后重试'}`, 'warn');
      } finally {
        if (btnEl) btnEl.disabled = false;
        if (textSpan) textSpan.textContent = origText;
      }
    }
    window.captureElementScreenshot = captureElementScreenshot;

    // Capture Question Card as PNG and Copy to Clipboard (used by Question Bank, Knowledge Graph & Procedural Views)
    async function captureQuestionCard(cardEl, btnEl, qNumber) {
      if (!cardEl) return;
      const analysisEl = cardEl.querySelector('.q-analysis-panel, [id^="analysis_"], [id^="graph_analysis_"], [id^="sim_analysis_"], [id^="proc_q_analysis_"]');
      const hasAnalysis = Boolean(analysisEl && !analysisEl.classList.contains('hidden'));
      const numText = String(qNumber || '').trim();
      const label = numText ? `第 ${numText} 题` : '题目';
      return captureElementScreenshot(cardEl, btnEl, {
        label,
        modeLabel: hasAnalysis ? '（含答案解析）' : '',
        fileName: `${label.replace(/\s+/g, '')}截图${hasAnalysis ? '_含解析' : ''}.png`
      });
    }
    window.captureQuestionCard = captureQuestionCard;

    function syncQuestionCardCartDom(id) {
      if (!id) return;
      const activeSet = getActiveSelectedIds();
      const isSelected = activeSet.has(id);
      const safeSelectorId = (typeof CSS !== 'undefined' && typeof CSS.escape === 'function')
        ? CSS.escape(id)
        : String(id).replace(/["\\]/g, '\\$&');
      document.querySelectorAll(`.question-card[data-id="${safeSelectorId}"]`).forEach(card => {
        card.classList.toggle('is-selected', isSelected);
        const btn = card.querySelector('.btn-toggle-cart');
        if (btn) {
          btn.classList.toggle('is-remove', isSelected);
          btn.innerHTML = isSelected ? `
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            <span>已加入试题篮</span>
          ` : `
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            <span>加入试题篮</span>
          `;
        }
      });
    }
    window.syncQuestionCardCartDom = syncQuestionCardCartDom;

    // Toggle Cart Item (In-place DOM update: preserves open analysis panels & scroll position!)
    function toggleCartItem(id) {
      if (!id) return;
      const isEn = isEnglishSubject();
      const activeSet = isEn ? state.englishSelectedIds : state.selectedIds;
      const unitLabel = isEn ? '个题组' : '道题';
      if (activeSet.has(id)) {
        const prevIds = [...activeSet];
        const prevAb = (!isEn && state.activeAbConfig) ? JSON.parse(JSON.stringify(state.activeAbConfig)) : null;
        activeSet.delete(id);
        if (!isEn && state.activeAbConfig && state.activeAbConfig.sheets) {
          ['A', 'B'].forEach(sk => {
            (state.activeAbConfig.sheets[sk]?.parts || []).forEach(p => {
              if (Array.isArray(p.items)) p.items = p.items.filter(it => it.questionId !== id);
            });
          });
          if (activeSet.size === 0 && window.ABPaperModule) {
            window.ABPaperModule.clearActiveAbConfig();
          } else if (window.ABPaperModule) {
            window.ABPaperModule.syncWorkspaceFromActiveAbConfig();
          }
        }
        syncQuestionCardCartDom(id);
        updateStats();
        renderBasketDrawer();
        if (state.currentView === 'paper') renderPaper();
        showToast(`已从试题篮移出 1 ${unitLabel}`, 'info', {
          actionText: '撤销',
          onAction: () => {
            if (isEn) state.englishSelectedIds = new Set(prevIds);
            else {
              state.selectedIds = new Set(prevIds);
              if (prevAb) {
                state.activeAbConfig = prevAb;
                if (typeof window.saveActiveAbConfigToStorage === 'function') window.saveActiveAbConfigToStorage();
              }
            }
            syncQuestionCardCartDom(id);
            updateStats({ bump: true });
            renderBasketDrawer();
            if (state.currentView === 'paper') renderPaper();
          }
        });
      } else {
        activeSet.add(id);
        if (!isEn && state.activeAbConfig && state.activeAbConfig.sheets) {
          const existingAbIds = typeof window.extractQuestionIdsFromAbConfig === 'function'
            ? window.extractQuestionIdsFromAbConfig(state.activeAbConfig)
            : [];
          if (!existingAbIds.includes(id)) {
            const targetSk = state.abActiveSheet === 'B' ? 'B' : 'A';
            const parts = state.activeAbConfig.sheets[targetSk]?.parts;
            if (Array.isArray(parts) && parts.length > 0) {
              const lastPart = parts[parts.length - 1];
              const qObj = (window.QUESTION_BANK || []).find(x => x.id === id);
              const isCalc = qObj && (qObj.type === 'calc' || qObj.typeName === '解答题');
              lastPart.items = lastPart.items || [];
              lastPart.items.push({
                slotCode: '',
                questionId: id,
                partLabel: '',
                procTag: '',
                role: targetSk === 'B' ? 'extension' : 'transfer',
                badge: targetSk === 'B' ? '' : '补充选入',
                researchBadge: qObj?.difficulty || '',
                writeSpace: isCalc ? { headHtml: '独立规范书写解题过程：', lines: 4 } : null
              });
              if (window.ABPaperModule) window.ABPaperModule.syncWorkspaceFromActiveAbConfig();
            }
          }
        }
        syncQuestionCardCartDom(id);
        updateStats({ bump: true });
        renderBasketDrawer();
        if (state.currentView === 'paper') renderPaper();
        if (typeof window.flyToBasket === 'function') {
          window.flyToBasket(document.activeElement);
        }
        showToast(isEn ? '已加入英语试题篮' : '已加入试题篮', 'success');
      }
    }

    // Update Basket & Header Badges
    function updateStats(opts = {}) {
      saveBasketToStorage();
      if (typeof saveEnglishBasketToStorage === 'function') saveEnglishBasketToStorage();
      const isEn = isEnglishSubject();
      const count = (isEn ? state.englishSelectedIds : state.selectedIds).size;
      const badgeEl = document.getElementById('basketBadge');
      if (badgeEl) {
        badgeEl.textContent = count;
        badgeEl.classList.toggle('hidden', count === 0);
        if (opts && opts.bump && count > 0) {
          badgeEl.classList.remove('badge-bump', 'badge-pop');
          void badgeEl.offsetWidth;
          badgeEl.classList.add('badge-pop');
        }
      }
      const mobileBadgeEl = document.getElementById('mobileBasketBadge');
      if (mobileBadgeEl) {
        mobileBadgeEl.textContent = count;
        mobileBadgeEl.classList.toggle('is-empty', count === 0);
        if (opts && opts.bump && count > 0) {
          mobileBadgeEl.classList.remove('badge-pop');
          void mobileBadgeEl.offsetWidth;
          mobileBadgeEl.classList.add('badge-pop');
        }
      }
      const typeStatsBar = document.getElementById('drawerTypeStatsBar');
      if (typeStatsBar) {
        if (!isEn && count > 0) {
          const qs = getSelectedQuestions();
          const counts = {};
          qs.forEach((q) => {
            const label = q.typeName || '其他';
            counts[label] = (counts[label] || 0) + 1;
          });
          typeStatsBar.innerHTML = Object.entries(counts)
            .map(([label, n]) => `<span class="px-2 py-0.5 rounded-full bg-black/[0.04] text-[#6E6E73] font-medium">${escapeNavText(label)} <b class="text-[#1D1D1F]">${n}</b></span>`)
            .join('');
          typeStatsBar.classList.remove('hidden');
        } else {
          typeStatsBar.classList.add('hidden');
          typeStatsBar.innerHTML = '';
        }
      }
      const dCount = document.getElementById('drawerCount');
      if (dCount) dCount.textContent = count;
      const summaryWrap = document.getElementById('drawerSummaryCount')?.parentElement;
      if (summaryWrap) {
        if (isEn && window.EnglishBank) {
          const subs = window.EnglishBank.getTotalSubCount(getSelectedEnglishQuestions());
          summaryWrap.innerHTML = `已选 <b id="drawerSummaryCount" class="text-emerald-600">${count}</b> 个题组（共 <b>${subs}</b> 小题）`;
        } else {
          summaryWrap.innerHTML = `已选共 <b id="drawerSummaryCount" class="text-[#0071E3]">${count}</b> 题`;
        }
      }
      if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
        window.MyPapersModule.syncSaveButtonState();
      }
    }

    // Render Drawer Content (Supports Drag-and-Drop Reordering & Collapsible Type Grouping)
    let _draggedBasketId = null;
    let _draggedBasketType = null;

    function renderBasketDrawer() {
      const container = document.getElementById('basketItemsList');
      if (!container) return;
      if (isEnglishSubject() && window.EnglishBank) {
        window.EnglishBank.renderEnglishBasketDrawer();
        return;
      }

      if (state.selectedIds.size === 0) {
        container.innerHTML = `
          <div class="py-14 px-4 text-center space-y-3">
            <div class="w-12 h-12 rounded-2xl bg-white shadow-sm border border-black/5 text-[#86868B] flex items-center justify-center mx-auto">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            </div>
            <div class="text-sm font-semibold text-[#1D1D1F]">试题篮还是空的</div>
            <p class="text-xs text-[#86868B] leading-relaxed">在题库点击「加入试题篮」，或直接前往「我的组卷 → 平台精选」复用现成好卷。</p>
            <div class="pt-1 flex items-center justify-center gap-2">
              <button type="button" id="btnEmptyDrawerGoBank" class="btn-primary px-3.5 py-1.5 text-xs font-semibold">去题库选题</button>
              <button type="button" id="btnEmptyDrawerGoFeatured" class="btn-secondary px-3.5 py-1.5 text-xs font-medium text-[#0071E3]">浏览平台精选卷</button>
            </div>
          </div>
        `;
        container.querySelector('#btnEmptyDrawerGoBank')?.addEventListener('click', () => {
          if (typeof closeDrawerGlobal === 'function') closeDrawerGlobal();
          switchView('bank');
        });
        container.querySelector('#btnEmptyDrawerGoFeatured')?.addEventListener('click', () => {
          if (typeof closeDrawerGlobal === 'function') closeDrawerGlobal();
          switchView('myPapers');
          setTimeout(() => {
            document.getElementById('mpTabFeatured')?.click();
          }, 30);
        });
        return;
      }

      const selectedQuestions = getSelectedQuestions();
      const isAddedOrder = state.paperOrderMode !== 'type';

      function renderDrawerItemCard(q, displayNum, isFirst, isLast, groupType = '') {
        const chapShort = String(q.chapter || '').replace(/^(?:六年级|小学六年级|初一|初二|初三|高一|高二|高三)?\s*(?:上册|下册)?\s*[0-9.]*\s*/, '').slice(0, 7) || q.chapter;
        const chapBadgeCls = getGradeSemesterTagClass(q.chapter);
        return `
          <div class="basket-drag-item p-3 space-y-1.5" draggable="true" data-basket-id="${q.id}" data-basket-type="${groupType || normalizeQuestionType(q)}">
            <div class="flex items-center justify-between text-xs gap-1.5">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="basket-drag-handle shrink-0" title="按住上下拖拽调序" aria-hidden="true">⋮⋮</span>
                <span class="px-1.5 py-0.5 rounded-md bg-[#F2F7FF] text-[#0071E3] text-xs font-semibold shrink-0">#${displayNum}</span>
                <span class="px-1.5 py-0.5 rounded-md text-xs font-medium truncate max-w-[96px] ${chapBadgeCls}">${escapeNavText(chapShort)}</span>
                <span class="font-medium text-[#1D1D1F] shrink-0">${escapeNavText(q.typeName)}</span>
              </div>
              <div class="flex items-center gap-0.5 shrink-0">
                <button class="drawer-move-btn text-[#86868B] hover:text-[#0071E3] p-1 disabled:opacity-25" data-id="${q.id}" data-offset="-1" aria-label="上移题目" title="上移" ${isFirst ? 'disabled' : ''}>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19V5m-7 7 7-7 7 7"></path></svg>
                </button>
                <button class="drawer-move-btn text-[#86868B] hover:text-[#0071E3] p-1 disabled:opacity-25" data-id="${q.id}" data-offset="1" aria-label="下移题目" title="下移" ${isLast ? 'disabled' : ''}>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m7-7-7 7-7-7"></path></svg>
                </button>
                <button class="drawer-remove-btn text-[#86868B] hover:text-[#D70015] p-1 ml-0.5" data-id="${q.id}" title="移出试题篮">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>
            </div>
            <div class="text-xs text-[#6E6E73] line-clamp-2 pl-4">${stripHtmlPreserveMath(q.stem)}</div>
          </div>
        `;
      }

      if (isAddedOrder) {
        container.innerHTML = selectedQuestions.map((q, index) =>
          renderDrawerItemCard(q, index + 1, index === 0, index === selectedQuestions.length - 1, 'all')
        ).join('');
      } else {
        const isPhySub = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
        const typeDefs = isPhySub
          ? [
              { key: 'choice', label: '单选题' },
              { key: 'blank', label: '填空题' },
              { key: 'draw', label: '作图题' },
              { key: 'experiment', label: '实验探究题' },
              { key: 'calc', label: '计算题' },
              { key: 'comprehensive', label: '综合能力题' }
            ]
          : [
              { key: 'choice', label: '单选题' },
              { key: 'blank', label: '填空题' },
              { key: 'judge', label: '判断题' },
              { key: 'calc', label: '解答题' }
            ];
        const cnNums = ['一', '二', '三', '四', '五', '六'];
        let secCounter = 0;
        let runningQNum = 1;

        container.innerHTML = typeDefs.map(td => {
          const groupQs = selectedQuestions.filter(q => normalizeQuestionType(q) === td.key);
          if (groupQs.length === 0) return '';
          const cn = cnNums[secCounter++] || String(secCounter);
          const cardsHtml = groupQs.map((q, gIdx) => {
            const num = runningQNum++;
            return renderDrawerItemCard(q, num, gIdx === 0, gIdx === groupQs.length - 1, td.key);
          }).join('');
          return `
            <details class="basket-type-group" open>
              <summary>
                <span>${cn}、${td.label}</span>
                <span class="text-xs font-semibold text-[#0071E3] bg-[#F2F7FF] px-2 py-0.5 rounded-full mr-1">${groupQs.length} 题</span>
              </summary>
              <div class="p-2 pt-0 space-y-2">
                ${cardsHtml}
              </div>
            </details>
          `;
        }).filter(Boolean).join('');
      }

      // Bind ↑ / ↓ & Remove buttons
      container.querySelectorAll('.drawer-move-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          moveSelectedQuestion(btn.getAttribute('data-id'), Number(btn.getAttribute('data-offset')));
        });
      });

      container.querySelectorAll('.drawer-remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          toggleCartItem(btn.getAttribute('data-id'));
        });
      });

      // Bind HTML5 Drag-and-Drop Reordering
      container.querySelectorAll('.basket-drag-item').forEach(itemEl => {
        itemEl.addEventListener('dragstart', (e) => {
          _draggedBasketId = itemEl.getAttribute('data-basket-id');
          _draggedBasketType = itemEl.getAttribute('data-basket-type');
          itemEl.classList.add('is-dragging');
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'move';
            try { e.dataTransfer.setData('text/plain', _draggedBasketId); } catch (_) {}
          }
        });

        itemEl.addEventListener('dragover', (e) => {
          if (!_draggedBasketId) return;
          const targetId = itemEl.getAttribute('data-basket-id');
          const targetType = itemEl.getAttribute('data-basket-type');
          if (targetId === _draggedBasketId) return;
          if (!isAddedOrder && targetType !== _draggedBasketType) return;
          e.preventDefault();
          const rect = itemEl.getBoundingClientRect();
          const isBottomHalf = (e.clientY - rect.top) > rect.height / 2;
          itemEl.classList.toggle('drag-over-top', !isBottomHalf);
          itemEl.classList.toggle('drag-over-bottom', isBottomHalf);
        });

        itemEl.addEventListener('dragleave', () => {
          itemEl.classList.remove('drag-over-top', 'drag-over-bottom');
        });

        itemEl.addEventListener('drop', (e) => {
          e.preventDefault();
          const targetId = itemEl.getAttribute('data-basket-id');
          const targetType = itemEl.getAttribute('data-basket-type');
          const placeAfter = itemEl.classList.contains('drag-over-bottom');
          itemEl.classList.remove('drag-over-top', 'drag-over-bottom');
          if (!_draggedBasketId || _draggedBasketId === targetId) return;
          if (!isAddedOrder && targetType !== _draggedBasketType) return;
          if (typeof reorderSelectedQuestion === 'function') {
            reorderSelectedQuestion(_draggedBasketId, targetId, placeAfter);
          }
        });

        itemEl.addEventListener('dragend', () => {
          _draggedBasketId = null;
          _draggedBasketType = null;
          container.querySelectorAll('.basket-drag-item').forEach(el => {
            el.classList.remove('is-dragging', 'drag-over-top', 'drag-over-bottom');
          });
        });
      });

      renderMath();
    }

    function renderSharedPaperBanner(shared) {
      const bannerEl = document.getElementById('sharedPaperBanner');
      if (!bannerEl) return;
      if (!shared) {
        bannerEl.classList.add('hidden');
        bannerEl.innerHTML = '';
        return;
      }
      const tagsHtml = (shared.tags || []).filter(t => t && t !== '平台精选').map(t =>
        `<span class="px-2 py-0.5 rounded-full text-xs bg-white/80 text-[#005BB5] border border-[#C7E0FF]">${escapeNavText(t)}</span>`
      ).join('');
      bannerEl.classList.remove('hidden');
      bannerEl.innerHTML = `
        <div class="ui-card px-4 py-3.5 bg-gradient-to-r from-[#EEF6FF] via-[#F5F9FF] to-white border-[#C7E0FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-start sm:items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-xl bg-[#0071E3] text-white flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>
            </div>
            <div class="min-w-0">
              <div class="flex items-center flex-wrap gap-1.5">
                <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-[#0071E3] text-white">收到分享试卷 · 只读预览</span>
                <span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-white border border-[#C7E0FF] text-[#0071E3]">${(shared.questionIds || []).length} ${shared.subject === 'english' ? '个题组' : '题'}</span>
                ${shared.grade ? `<span class="px-2 py-0.5 rounded-full text-xs font-medium bg-white border border-black/10 text-[#1D1D1F]">${escapeNavText(shared.grade)}</span>` : ''}
                ${tagsHtml}
              </div>
              <p class="text-xs text-[#6E6E73] mt-1">
                当前处于独立只读预览态，不会覆盖您本地${shared.subject === 'english' ? '英语' : (shared.subject === 'physics' ? '物理' : '')}试题篮（现有 ${shared.subject === 'english' ? state.englishSelectedIds.size : (shared.subject === 'physics' ? (typeof window.getPhysicsBasketCount === 'function' ? window.getPhysicsBasketCount() : 0) : (typeof window.getMathBasketCount === 'function' ? window.getMathBasketCount() : state.selectedIds.size))} ${shared.subject === 'english' ? '个题组' : '题'}）。可直接投屏、导出 Word、打印，或一键存入「我的组卷」。
              </p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" id="btnSharedSaveToMine" class="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-semibold transition">保存到我的组卷</button>
            <button type="button" id="btnSharedLoadToBasket" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0071E3] transition">载入试题篮改题</button>
            <button type="button" id="btnSharedExitPreview" class="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/5 transition">退出预览</button>
          </div>
        </div>
      `;

      bannerEl.querySelector('#btnSharedSaveToMine')?.addEventListener('click', () => {
        if (window.MyPapersModule && typeof window.MyPapersModule.openSavePaperModal === 'function') {
          window.MyPapersModule.openSavePaperModal({
            mode: 'importShared',
            sharedPaper: state.sharedPaperSession
          });
        }
      });
      bannerEl.querySelector('#btnSharedLoadToBasket')?.addEventListener('click', () => {
        const cur = state.sharedPaperSession;
        if (!cur) return;
        state.sharedPaperSession = null;
        if (window.MyPapersModule && typeof window.MyPapersModule.loadPaperWithConflictCheck === 'function') {
          window.MyPapersModule.loadPaperWithConflictCheck(cur, 'paper');
        }
      });
      bannerEl.querySelector('#btnSharedExitPreview')?.addEventListener('click', () => {
        state.sharedPaperSession = null;
        switchView('myPapers');
      });
    }

    function renderPaperHeader(isTeacher, sharedPaper = null) {
      const headerEl = document.getElementById('paperHeaderSection');
      if (!headerEl) return;
      const isShared = Boolean(sharedPaper);
      const isEnPaper = isShared ? (sharedPaper.subject === 'english') : isEnglishSubject();
      const isPhyPaper = isShared ? (sharedPaper.subject === 'physics') : (typeof isPhysicsSubject === 'function' && isPhysicsSubject());
      const paperSub = isEnPaper ? 'english' : (isPhyPaper ? 'physics' : 'math');
      const rawTitle = (isShared ? (sharedPaper.title || '') : (isEnPaper ? (state.englishPaperTitle || '') : (state.paperTitle || ''))).trim();
      const rawSubtitle = (isShared ? (sharedPaper.subtitle || '') : (isEnPaper ? (state.englishPaperSubtitle || '') : (state.paperSubtitle || ''))).trim();
      const autoTitle = typeof window.resolveEffectivePaperTitle === 'function'
        ? window.resolveEffectivePaperTitle({ sharedPaper, subject: paperSub })
        : (isEnPaper ? '初中英语练习卷' : (isPhyPaper ? '初中物理练习卷' : '题典网智能组卷'));
      const displayTitle = rawTitle || autoTitle;
      const safeTitle = escapeNavText(displayTitle);
      const safeSubtitle = escapeNavText(rawSubtitle);
      const hasAnyQuestions = isShared
        ? ((sharedPaper.questionIds || []).length > 0)
        : ((isEnPaper ? state.englishSelectedIds.size : state.selectedIds.size) > 0);

      headerEl.innerHTML = `
        <div class="relative group">
          <div class="inline-flex items-center justify-center gap-2 max-w-full flex-wrap">
            <h1 id="paperEditableTitle" ${isShared ? '' : 'contenteditable="true"'} spellcheck="false" title="${isShared ? '分享试卷只读预览（存入我的组卷后可自由编辑）' : '点击可直接修改试卷主标题（同步应用于打印和 Word 导出）'}" class="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-wide outline-none rounded-lg px-2 py-0.5 ${isShared ? '' : 'hover:bg-black/[0.03] focus:bg-[#F2F7FF] focus:ring-1 focus:ring-[#0071E3]/40 transition cursor-text'}">${safeTitle}</h1>
            ${(!isShared && hasAnyQuestions) ? `
              <button type="button" id="btnAutoNamePaperByKp" data-html2canvas-ignore="true" class="no-print inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-sans font-medium bg-[#F2F7FF] hover:bg-[#E1EFFF] text-[#0071E3] border border-[#D8E8FF] transition opacity-75 group-hover:opacity-100" title="根据当前试题的考点自动生成试卷名称">
                <span>✨ 按考点命名</span>
              </button>
            ` : ''}
          </div>
          <p id="paperEditableSubtitle" ${isShared ? '' : 'contenteditable="true"'} spellcheck="false" data-placeholder="点击添加副标题或考试说明（如：满分100分 · 45分钟，留空则不打印）" title="${isShared ? '' : '点击可直接修改副标题'}" class="mt-1 text-xs sm:text-sm text-[#6E6E73] outline-none rounded-lg px-2 py-0.5 ${isShared ? '' : 'hover:bg-black/[0.03] focus:bg-[#F2F7FF] focus:ring-1 focus:ring-[#0071E3]/40 transition cursor-text'} empty:before:content-[attr(data-placeholder)] empty:before:text-[#8E8E93] ${rawSubtitle ? '' : 'no-print'}" ${rawSubtitle ? '' : 'data-html2canvas-ignore="true"'}>${safeSubtitle}</p>
        </div>
        <div class="paper-student-info-row pt-1.5 text-xs sm:text-sm text-[#1D1D1F] tracking-wider font-sans">
          学校：___________　姓名：___________　班级：___________　考号：___________
        </div>
        ${isTeacher ? '<div class="text-xs font-bold text-[#0071E3] font-sans">（教师解析版）</div>' : ''}
      `;

      if (isShared) return;

      const titleEl = headerEl.querySelector('#paperEditableTitle');
      const subtitleEl = headerEl.querySelector('#paperEditableSubtitle');

      const syncTitleFromDom = () => {
        const val = (titleEl?.textContent || '').replace(/[\r\n]+/g, ' ').trim();
        if (isEnPaper) state.englishPaperTitle = val;
        else state.paperTitle = val;
        saveUiPreferences();
        if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
          window.MyPapersModule.syncSaveButtonState();
        }
        if (window.PaperWordPaginator && typeof window.PaperWordPaginator.syncHeaderTitles === 'function') {
          window.PaperWordPaginator.syncHeaderTitles(val || autoTitle);
        }
      };
      const syncSubtitleFromDom = () => {
        const val = (subtitleEl?.textContent || '').replace(/[\r\n]+/g, ' ').trim();
        if (isEnPaper) state.englishPaperSubtitle = val;
        else state.paperSubtitle = val;
        if (subtitleEl) {
          subtitleEl.classList.toggle('no-print', !val);
          if (val) subtitleEl.removeAttribute('data-html2canvas-ignore');
          else subtitleEl.setAttribute('data-html2canvas-ignore', 'true');
        }
        saveUiPreferences();
        if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
          window.MyPapersModule.syncSaveButtonState();
        }
      };

      titleEl?.addEventListener('input', syncTitleFromDom);
      titleEl?.addEventListener('blur', () => {
        if (!(titleEl.textContent || '').trim()) {
          if (isEnPaper) state.englishPaperTitle = '';
          else state.paperTitle = '';
          const fallback = typeof window.resolveEffectivePaperTitle === 'function'
            ? window.resolveEffectivePaperTitle({ subject: paperSub })
            : autoTitle;
          titleEl.textContent = fallback;
          saveUiPreferences();
          if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
            window.MyPapersModule.syncSaveButtonState();
          }
          if (window.PaperWordPaginator && typeof window.PaperWordPaginator.syncHeaderTitles === 'function') {
            window.PaperWordPaginator.syncHeaderTitles(fallback);
          }
        }
      });
      titleEl?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); titleEl.blur(); } });

      headerEl.querySelector('#btnAutoNamePaperByKp')?.addEventListener('click', () => {
        if (typeof window.generatePaperTitleFromKps !== 'function') return;
        const generated = window.generatePaperTitleFromKps(null, isEnPaper ? 'english' : 'math');
        if (isEnPaper) state.englishPaperTitle = generated;
        else state.paperTitle = generated;
        if (titleEl) titleEl.textContent = generated;
        saveUiPreferences();
        if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
          window.MyPapersModule.syncSaveButtonState();
        }
        if (window.PaperWordPaginator && typeof window.PaperWordPaginator.syncHeaderTitles === 'function') {
          window.PaperWordPaginator.syncHeaderTitles(generated);
        }
        if (typeof showToast === 'function') {
          showToast(`已按考点命名为「${generated}」`, 'success');
        }
      });

      subtitleEl?.addEventListener('input', syncSubtitleFromDom);
      subtitleEl?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); subtitleEl.blur(); } });
    }

    // Render Paper View (supports both standard A4 paginated exam papers and A/B Spaced Dual Papers)
    function renderPaper() {
      const shared = state.sharedPaperSession || null;
      const isShared = Boolean(shared);
      const isAbMode = Boolean(window.ABPaperModule && window.ABPaperModule.isAbModeActive(shared));

      document.getElementById('btnConvertAbToStandard')?.classList.toggle('hidden', !isAbMode || isShared);

      if (isAbMode) {
        renderSharedPaperBanner(shared);
        const saveToolbarBtn = document.getElementById('btnSavePaperToolbar');
        if (saveToolbarBtn) saveToolbarBtn.classList.toggle('hidden', isShared);
        document.getElementById('paperSaveNavSep')?.classList.toggle('hidden', isShared);
        if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
          window.MyPapersModule.syncSaveButtonState();
        }
        if (isShared) {
          const activeBadge = document.getElementById('paperActiveMetaBadge');
          if (activeBadge) {
            activeBadge.classList.remove('hidden');
            activeBadge.innerHTML = `<span class="truncate max-w-[200px]" title="${escapeNavText(shared.title)}">分享预览：${escapeNavText(shared.title)}</span><span class="shrink-0 text-[#0071E3] font-semibold">· 双卷只读</span>`;
          }
        }
        window.ABPaperModule.renderInPaperPreview(shared);
        return;
      }

      if (window.ABPaperModule && typeof window.ABPaperModule.syncToolbarForAbMode === 'function') {
        window.ABPaperModule.syncToolbarForAbMode(false);
      }
      if (window.PaperWordPaginator && typeof window.PaperWordPaginator.prepareForRender === 'function') {
        window.PaperWordPaginator.prepareForRender();
      }
      const container = document.getElementById('paperContentContainer');
      const isEnPaper = isShared ? (shared.subject === 'english') : isEnglishSubject();
      const isTeacher = (isShared ? shared.paperViewMode : (isEnPaper ? state.englishPaperViewMode : state.paperViewMode)) === 'teacher';
      const isDouble = Boolean(isShared ? shared.isDoubleColumn : (isEnPaper ? state.englishIsDoubleColumn : state.isDoubleColumn));
      const rawOrderMode = isShared ? shared.paperOrderMode : (isEnPaper ? state.englishPaperOrderMode : state.paperOrderMode);
      const orderMode = (rawOrderMode === 'type' || rawOrderMode === 'kp') ? rawOrderMode : 'added';
      const showPaperKp = typeof window.isPaperKpVisible === 'function'
        ? window.isPaperKpVisible(orderMode, isEnPaper ? 'english' : 'math', shared)
        : (orderMode === 'kp');
      const answerHeights = (isShared ? (shared.answerSpaceHeights || {}) : state.answerSpaceHeights) || {};
      const effectiveHeaderTitle = typeof window.resolveEffectivePaperTitle === 'function'
        ? window.resolveEffectivePaperTitle({ sharedPaper: shared, subject: isEnPaper ? 'english' : 'math' })
        : (((isShared ? shared.title : (isEnPaper ? state.englishPaperTitle : state.paperTitle)) || '').trim() || (isEnPaper ? '初中英语练习卷' : '题典网智能组卷'));
      const runWordPaginate = (questionCount, isEmpty = false) => {
        if (window.PaperWordPaginator && typeof window.PaperWordPaginator.paginate === 'function') {
          window.PaperWordPaginator.paginate({
            isDouble,
            showBindingLine: Boolean(state.showBindingLine),
            paperTitle: effectiveHeaderTitle,
            questionCount,
            isEnglish: isEnPaper,
            isEmpty
          });
        }
      };

      const isPhyPaper = !isEnPaper && (isShared ? (shared.subject === 'physics') : (typeof isPhysicsSubject === 'function' && isPhysicsSubject()));
      if (isTeacher && !isEnPaper && !isPhyPaper && !window.__MATH_EXPLANATIONS_LOADED__ && typeof window.ensureMathExplanationsLoaded === 'function') {
        window.ensureMathExplanationsLoaded().then(() => {
          if (state.currentView === 'paper') renderPaper();
        }).catch(() => {});
      }

      renderSharedPaperBanner(shared);
      renderPaperHeader(isTeacher, shared);

      // Sync toolbar toggles to active session (shared or local)
      document.getElementById('btnLayoutSingle')?.classList.toggle('is-active', !isDouble);
      document.getElementById('btnLayoutDouble')?.classList.toggle('is-active', isDouble);
      document.getElementById('btnOrderByAdded')?.classList.toggle('is-active', orderMode === 'added');
      document.getElementById('btnOrderByType')?.classList.toggle('is-active', orderMode === 'type');
      document.getElementById('btnOrderByKp')?.classList.toggle('is-active', orderMode === 'kp');
      const showKpToggle = document.getElementById('toggleShowPaperKp');
      if (showKpToggle) showKpToggle.checked = showPaperKp;
      const teacherToggle = document.getElementById('toggleTeacherMode');
      if (teacherToggle) teacherToggle.checked = isTeacher;
      const bindingToggle = document.getElementById('togglePaperBindingLine');
      if (bindingToggle) bindingToggle.checked = Boolean(state.showBindingLine);
      document.getElementById('paperLayoutTeacherBadge')?.classList.toggle('hidden', !isTeacher);

      const saveToolbarBtn = document.getElementById('btnSavePaperToolbar');
      if (saveToolbarBtn) saveToolbarBtn.classList.toggle('hidden', isShared);
      document.getElementById('paperSaveNavSep')?.classList.toggle('hidden', isShared);

      if (window.MyPapersModule && typeof window.MyPapersModule.syncSaveButtonState === 'function') {
        window.MyPapersModule.syncSaveButtonState();
      }
      if (isShared) {
        const activeBadge = document.getElementById('paperActiveMetaBadge');
        if (activeBadge) {
          activeBadge.classList.remove('hidden');
          activeBadge.innerHTML = `<span class="truncate max-w-[200px]" title="${escapeNavText(shared.title)}">分享预览：${escapeNavText(shared.title)}</span><span class="shrink-0 text-[#0071E3] font-semibold">· 只读</span>`;
        }
      }

      if (isEnPaper && window.EnglishBank) {
        const enSelected = isShared
          ? (shared.questionIds || []).map(id => getEnglishQuestionById(id)).filter(Boolean)
          : getSelectedEnglishQuestions();
        window.EnglishBank.renderEnglishPaper(container, {
          selected: enSelected,
          isTeacher,
          isDouble,
          orderMode,
          showPaperKp,
          isAddedOrder: orderMode === 'added',
          isShared
        });
        runWordPaginate(enSelected.length, enSelected.length === 0);
        return;
      }

      const selected = isShared
        ? (() => {
            const srcBank = shared.subject === 'physics'
              ? (window.PHYSICS_QUESTION_BANK || window.QUESTION_BANK || [])
              : ((window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
                  ? window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
                  : (window.QUESTION_BANK || []));
            const byId = new Map(srcBank.map(q => [q.id, q]));
            return (shared.questionIds || []).map(id => byId.get(id)).filter(Boolean);
          })()
        : getSelectedQuestions();

      if (selected.length === 0) {
        container.innerHTML = `
          <div class="py-16 text-center space-y-3 font-sans">
            <div class="text-sm font-medium text-[#6E6E73]">${isShared ? '该分享试卷中暂无有效题目' : '试题篮中暂无题目'}</div>
            <div class="flex items-center justify-center gap-2">
              <button type="button" id="btnEmptyPaperGoBank" class="btn-primary px-4 py-1.5 rounded-full text-xs font-semibold">去题库选题</button>
              <button type="button" id="btnEmptyPaperGoFeatured" class="btn-secondary px-4 py-1.5 rounded-full text-xs font-medium text-[#0071E3]">选用平台精选卷</button>
            </div>
          </div>
        `;
        container.querySelector('#btnEmptyPaperGoBank')?.addEventListener('click', () => switchView('bank'));
        container.querySelector('#btnEmptyPaperGoFeatured')?.addEventListener('click', () => {
          switchView('myPapers');
          setTimeout(() => document.getElementById('mpTabFeatured')?.click(), 30);
        });
        runWordPaginate(0, true);
        return;
      }

      const renderPaperQActionBar = (qid, idx, isFirst, isLast) => isShared ? `
        <div data-html2canvas-ignore="true" class="paper-q-action-bar no-print opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto transition-opacity absolute -top-6 right-0 z-20 inline-flex items-center gap-0.5">
          <button type="button" class="paper-q-act-btn btn-paper-q-spotlight" data-id="${qid}" title="全屏投屏讲解第 ${idx} 题">投屏</button>
          <button type="button" class="paper-q-act-btn btn-paper-q-screenshot" data-paper-q-idx="${idx}" title="截图复制第 ${idx} 题"><span class="screenshot-btn-text">截图</span></button>
        </div>
      ` : `
        <div data-html2canvas-ignore="true" class="paper-q-action-bar no-print opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto transition-opacity absolute -top-6 right-0 z-20 inline-flex items-center gap-0.5">
          <button type="button" class="paper-q-act-btn btn-paper-q-move" data-id="${qid}" data-offset="-1" title="上移" ${isFirst ? 'disabled' : ''}>↑</button>
          <button type="button" class="paper-q-act-btn btn-paper-q-move" data-id="${qid}" data-offset="1" title="下移" ${isLast ? 'disabled' : ''}>↓</button>
          <button type="button" class="paper-q-act-btn btn-paper-q-replace text-[#0071E3]" data-id="${qid}" data-paper-q-idx="${idx}" title="用相似变式题原位替换本题">⇄ 换一题</button>
          <button type="button" class="paper-q-act-btn btn-paper-q-spotlight" data-id="${qid}" title="全屏投屏讲解第 ${idx} 题">投屏</button>
          <button type="button" class="paper-q-act-btn btn-paper-q-screenshot" data-paper-q-idx="${idx}" title="截图复制第 ${idx} 题"><span class="screenshot-btn-text">截图</span></button>
          <button type="button" class="paper-q-act-btn is-danger btn-paper-q-remove" data-id="${qid}" title="从本卷移出">✕</button>
        </div>
      `;

      const renderInlineKpBadge = (q) => {
        if (!showPaperKp) return '';
        const kpName = (typeof window.getQuestionPrimaryKpMeta === 'function')
          ? window.getQuestionPrimaryKpMeta(q).kpName
          : (getDisplayKnowledgeName(q) || '');
        if (!kpName) return '';
        return `<span class="inline-block text-xs font-sans font-medium text-[#0071E3] bg-[#F2F7FF] border border-[#D8E8FF] px-1.5 py-0 rounded mr-1.5 align-baseline">考点：${escapeNavText(kpName)}</span>`;
      };

      const SAFE_WORD_PREVIEW_TAG_RE = /<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s+[^<>]*?)?\s*\/?>/g;

      // 与 js/modules/docx-export.js 完全一致的选项列数估算（4 列 / 2 列 / 1 列）
      const estimateWordOptionWidth = (raw) => {
        const plain = String(raw || '')
          .replace(/<img\b[^>]*>/gi, ' image ')
          .replace(SAFE_WORD_PREVIEW_TAG_RE, '')
          .replace(/\$([^$]+)\$/g, (_, tex) => tex
            .replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, (__, a, b) => (a.length >= b.length ? a : b))
            .replace(/\\(?:overset\{\\frown\}|wideparen|overline|text|mathrm|mathbf)\{([^{}]*)\}/g, '$1')
            .replace(/\\(?:times|div|cdot|pm|mp|leq?|geq?|neq?|approx|circ|pi|angle|triangle|odot|parallel|perp|cong|sim|backsim)(?![a-zA-Z])\s*/g, 'x')
            .replace(/\\[a-zA-Z]+/g, 'x')
            .replace(/[{}_^]/g, ''));
        let width = 0;
        for (const ch of plain) {
          width += /[\u2E80-\u9FFF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF]/.test(ch) ? 2 : 1;
        }
        return width;
      };

      const extractWordOptionCellsFromTableHtml = (tableHtml) => {
        const trMatches = [...String(tableHtml || "").matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
        if (trMatches.length === 0) return null;
        const cells = [];
        for (const trM of trMatches) {
          const tds = [...trM[1].matchAll(/<t([hd])([^>]*)>([\s\S]*?)<\/t\1>/gi)];
          for (const tdM of tds) {
            const raw = tdM[3].trim();
            if (!raw) continue;
            cells.push(raw);
          }
        }
        if (cells.length < 2 || cells.length > 6) return null;
        const optionLabelRe = /^\s*(?:<[^>]+>\s*)*([A-F])[.．、]/;
        const labels = [];
        for (const c of cells) {
          const m = c.match(optionLabelRe);
          if (!m) return null;
          labels.push(m[1]);
        }
        if (labels[0] !== "A" || labels[1] !== "B") return null;
        return cells;
      };

      const isWordOptionTableInHtml = (htmlStr) => {
        const tables = [...String(htmlStr || "").matchAll(/<table[\s\S]*?<\/table>/gi)];
        return tables.some(m => Boolean(extractWordOptionCellsFromTableHtml(m[0])));
      };

      const renderWordOptionsHtml = (options) => {
        if (!Array.isArray(options) || options.length === 0) return "";
        const normOptions = options.map(o => String(o || "").replace(/^(\s*(?:<[^>]+>\s*)*[A-F])[.．、]\s*/, "$1. "));
        const hasImg = normOptions.some(o => /<img/i.test(o));
        const hasTall = hasImg || normOptions.some(o => /\\(?:dfrac|tfrac|frac)\b/.test(o));
        const maxVisualW = Math.max(...normOptions.map(estimateWordOptionWidth));
        const fourColLimit = isDouble ? 13 : 18;
        const oneColLimit = isDouble ? 26 : 38;
        const rawCols = (!hasImg && maxVisualW <= fourColLimit) ? 4 : (maxVisualW > oneColLimit ? 1 : 2);
        const cols = Math.max(1, Math.min(rawCols, normOptions.length));
        const indentPx = isDouble ? 16 : 24;
        return `
          <div class="word-options-grid is-cols-${cols}${hasTall ? " is-has-tall" : ""}" style="padding-left:${indentPx}px">
            ${normOptions.map(opt => `<div class="answer-option">${formatMathHtml(opt)}</div>`).join("")}
          </div>
        `;
      };

      const tryRenderWordMultiExprGridHtml = (line) => {
        const trimmed = String(line || "").trim();
        if (!trimmed || /<img/i.test(trimmed)) return "";
        const exprRe = /^\$([^$]+)\$(?:[ \t\u00A0\u3000]+\$([^$]+)\$){1,3}$/;
        if (!exprRe.test(trimmed)) return "";
        const exprs = [...trimmed.matchAll(/\$([^$]+)\$/g)].map(m => m[0]);
        if (exprs.length < 2 || exprs.length > 4) return "";
        if (!exprs.every(e => /[+\-×÷=]|\\(?:times|div|cdot)/.test(e))) return "";
        const maxW = Math.max(...exprs.map(estimateWordOptionWidth));
        const cols = isDouble ? (maxW > 18 ? 1 : 2) : (exprs.length <= 3 && maxW <= 26 ? exprs.length : 2);
        const indentPx = isDouble ? 16 : 24;
        return `
          <div class="word-multi-expr-grid is-cols-${cols}" style="padding-left:${indentPx}px">
            ${exprs.map(e => `<div class="word-multi-expr-cell">${formatMathHtml(e)}</div>`).join("")}
          </div>
        `;
      };

      // 与 docx-export.js 完全一致的解答题留白高度换算（默认 168 -> 7 行 × 22.7px ≈ 159px）
      const getWordCalcHeightPx = (qid) => {
        const raw = answerHeights[qid] || 168;
        const blankLines = Math.max(3, Math.round((raw * 15) / 360));
        return Math.round(blankLines * 22.7);
      };

      const normalizeWordUnlinedSpaceBlanks = (plainSeg, isChoiceQ = false) => {
        let s = String(plainSeg || "");
        if (isChoiceQ) {
          s = s.replace(/ {3,}(?=[（(][\s\u00A0\u3000]*[）)])/g, "");
        }
        const protectedTokens = [];
        s = s.replace(/[（(][ \t]*[①-⑳][ \t]*[）)]/g, (m) => {
          const idx = protectedTokens.length;
          protectedTokens.push(m);
          return `@@PAREN_CIRC_${idx}@@`;
        });
        s = s.replace(/ {4,}/g, (spaces, offset, full) => {
          const after = full.slice(offset + spaces.length).trimStart();
          if (/^(?:[①-⑳]|[乙丙丁戊己][：:]|[A-F][.．、]|（[2-9]）|\([2-9]\)|[\u4e00-\u9fff]{2,6}集合[：:])/.test(after)) {
            return spaces;
          }
          return "______";
        });
        s = s.replace(/(?<![A-Za-z0-9_])[_＿]{1,2}(?=\s*[（(](?:选填|填))/g, "______");
        if (protectedTokens.length > 0) {
          s = s.replace(/@@PAREN_CIRC_(\d+)@@/g, (_, idx) => protectedTokens[Number(idx)] || "");
        }
        return s;
      };

      const wordSubLineNeedsWrittenSteps = (lineStr, blankToLine = false) => {
        const plain = String(lineStr || "").replace(/<img\b[^>]*>/gi, "").replace(SAFE_WORD_PREVIEW_TAG_RE, "").trim();
        if (!/^[（(]\s*[1-9]\s*[）)]/.test(plain)) return false;
        const normalized = normalizeWordUnlinedSpaceBlanks(plain, false);
        const hasFillSlot = /[_＿]{3,}/.test(normalized) || (blankToLine && /[（(][\s\u00A0\u3000_＿]*[）)]/.test(normalized));
        if (!hasFillSlot) return true;
        return /求|计算|解答|证明|解方程|化简|简述|说明理由|为什么|推导/.test(normalized);
      };

      // 与 docx-export.js 一致的题干文本规范化：填空题括号/多空格转下划线，选择题空括号统一宽度，比大小圆圈放大
      const normalizeWordStemChunk = (rawChunk, blankToLine, isChoiceQ = false) => {
        const normalizedChunk = String(rawChunk || "")
          .replace(/\$\s*\^\s*(?:\{\s*(?:\\circ|°)\s*\}|\\circ|°)\s*\$/g, "°")
          .replace(/\$([^$]+)\$[ \t]*=([ \t]*(?:[（(]|_{2,}))/g, (_, inner, tail) => `$${inner}=$${tail}`);
        const parts = normalizedChunk.split(/\$([^$]+)\$/g);
        return parts.map((part, idx) => {
          if (idx % 2 === 1) return "$" + part + "$";
          let seg = normalizeWordUnlinedSpaceBlanks(part, isChoiceQ);
          if (blankToLine) {
            seg = seg
              .replace(/[（(][\s\u00A0\u3000_＿]*[）)]/g, "______")
              .replace(/([\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF])[ \t]+(_{3,})/g, "$1$2")
              .replace(/(_{3,})[ \t]+([\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF])/g, "$1$2");
          } else {
            seg = seg
              .replace(/（[\s\u00A0\u3000]*）/g, "（\u2060\u3000\u3000\u2060）")
              .replace(/\([\s\u00A0\u3000]+\)/g, "（\u2060\u3000\u3000\u2060）");
          }
          seg = seg.replace(/([ \t\u00A0\u3000]+)([○◯])([ \t\u00A0\u3000]+)/g, '<span class="word-cmp-circle">○</span>');
          return seg;
        }).join("");
      };

      // 与 docx-export.js 一致的题干按 <br> / <table> 拆段，次行（如 (1)(2) 小问）强制左缩进
      const renderWordStemBlocksHtml = (rawStem, prefixHtml, blankToLine, subSpaceHeightPx = 0, isChoiceQ = false) => {
        const src = String(rawStem || "").trim();
        const tokens = [];
        const tableRe = /<table\b[\s\S]*?<\/table>/gi;
        let lastIdx = 0;
        let m;
        while ((m = tableRe.exec(src)) !== null) {
          const before = src.slice(lastIdx, m.index);
          if (before) tokens.push({ type: "text", val: before });
          tokens.push({ type: "table", val: m[0] });
          lastIdx = tableRe.lastIndex;
        }
        if (lastIdx < src.length) tokens.push({ type: "text", val: src.slice(lastIdx) });

        const blocks = [];
        let firstLineDone = false;
        tokens.forEach(tok => {
          if (tok.type === "table") {
            if (!firstLineDone && prefixHtml) {
              blocks.push(`<div class="word-stem-line is-first">${prefixHtml}</div>`);
              firstLineDone = true;
            }
            const optCells = extractWordOptionCellsFromTableHtml(tok.val);
            if (optCells) {
              blocks.push(renderWordOptionsHtml(optCells));
            } else {
              blocks.push(`<div class="word-stem-table-wrap">${formatMathHtml(tok.val)}</div>`);
            }
            return;
          }
          const subLines = tok.val.split(/<br\s*\/?>|\r?\n/i).map(s => s.trim()).filter(Boolean);
          subLines.forEach(line => {
            if (!firstLineDone) {
              const formatted = formatMathHtml(normalizeWordStemChunk(line, blankToLine, isChoiceQ));
              blocks.push(`<div class="word-stem-line is-first">${prefixHtml}${formatted}</div>`);
              firstLineDone = true;
            } else {
              const multiGrid = tryRenderWordMultiExprGridHtml(line);
              if (multiGrid) {
                blocks.push(multiGrid);
              } else {
                const formatted = formatMathHtml(normalizeWordStemChunk(line, blankToLine, isChoiceQ));
                blocks.push(`<div class="word-stem-line is-sub">${formatted}</div>`);
              }
            }
            if (subSpaceHeightPx > 0 && wordSubLineNeedsWrittenSteps(line, blankToLine)) {
              blocks.push(`<div class="word-sub-answer-space" style="height:${subSpaceHeightPx}px"></div>`);
            }
          });
        });
        if (!firstLineDone) {
          blocks.push(`<div class="word-stem-line is-first">${prefixHtml}</div>`);
        }
        return blocks.join("");
      };

      // 与 docx-export.js 完全一致的教师版无底框五段式输出（【答案】【难度】【知识点】【分析】【详解】）
      const renderWordTeacherLinesHtml = (q) => {
        const out = [];
        const pushSectionLines = (rawText, labelHtml, lineClass) => {
          const src = String(rawText || "").trim();
          if (!src || src === "略") return;
          const tokens = [];
          const tableRe = /<table\b[\s\S]*?<\/table>/gi;
          let lastIdx = 0;
          let m;
          while ((m = tableRe.exec(src)) !== null) {
            const before = src.slice(lastIdx, m.index);
            if (before) tokens.push({ type: "text", val: before });
            tokens.push({ type: "table", val: m[0] });
            lastIdx = tableRe.lastIndex;
          }
          if (lastIdx < src.length) tokens.push({ type: "text", val: src.slice(lastIdx) });

          let labelUsed = false;
          tokens.forEach(tok => {
            if (tok.type === "table") {
              if (!labelUsed && labelHtml) {
                out.push(`<div class="${lineClass}">${labelHtml}</div>`);
                labelUsed = true;
              }
              out.push(`<div class="word-stem-table-wrap">${formatMathHtml(tok.val)}</div>`);
              return;
            }
            const subLines = tok.val.split(/<br\s*\/?>|\r?\n/i).map(s => s.trim()).filter(Boolean);
            subLines.forEach(ln => {
              const prefix = !labelUsed ? labelHtml : "";
              labelUsed = true;
              out.push(`<div class="${lineClass}">${prefix}${formatMathHtml(ln)}</div>`);
            });
          });
        };

        const ans = String(q.answer || "").trim();
        if (ans) {
          if (/<table\b/i.test(ans)) {
            pushSectionLines(ans, `<span class="word-t-label is-teal">【答案】</span>`, "word-teacher-line is-answer");
          } else {
            out.push(`<div class="word-teacher-line is-answer"><span class="word-t-label is-teal">【答案】</span><span class="word-t-val-teal">${formatMathHtml(ans)}</span></div>`);
          }
        }
        if (q.difficulty) {
          out.push(`<div class="word-teacher-line"><span class="word-t-label">【难度】</span><span>${escapeNavText(q.difficulty)}</span></div>`);
        }
        if (q.knowledge) {
          out.push(`<div class="word-teacher-line"><span class="word-t-label">【知识点】</span><span>${escapeNavText(q.knowledge)}</span></div>`);
        }
        pushSectionLines(q.analysis, `<span class="word-t-label">【分析】</span>`, "word-teacher-line");
        pushSectionLines(q.detail, `<span class="word-t-label">【详解】</span>`, "word-teacher-line is-detail");
        return out.join("");
      };

      const renderFlatPaperItem = (q, idx, isFirst, isLast) => {
        const qType = normalizeQuestionType(q);
        const stemStr = String(q.stem || "");
        const hasOptTblInStem = isWordOptionTableInHtml(stemStr);
        const hasCustomH = Boolean(answerHeights[q.id]);
        const hasStemImg = Boolean(q.image || /<img\b/i.test(stemStr));
        const hasStemTbl = /<table\b/i.test(stemStr);
        const qIsChoice = qType === "choice" || hasOptTblInStem;
        const isBlankSlotToLine = (qType === "blank" || qType === "experiment") && !hasOptTblInStem && !/^[√×对错✓✗]$/.test(String(q.answer || "").trim());
        const stemPlainNoTbl = stemStr.replace(/<table[\s\S]*?<\/table>/gi, "").replace(/<img\b[^>]*>/gi, "").replace(SAFE_WORD_PREVIEW_TAG_RE, "");
        const normStemForBlankCheck = normalizeWordUnlinedSpaceBlanks(stemPlainNoTbl, qIsChoice);
        const isPureFillInCalc = !hasCustomH
          && (qType === "calc" || qType === "comprehensive")
          && /[_＿]{3,}/.test(normStemForBlankCheck)
          && !/求|计算|解答|证明|解方程|化简|画出|作图|简述|说明理由|为什么|推导/.test(normStemForBlankCheck);
        const isInPlaceTask = !hasCustomH && (
          isPureFillInCalc ||
          ((hasStemImg || hasStemTbl) && /用阴影表示|按要求涂阴影|涂出对应|涂(?:色|阴影|一涂)|连一连/.test(stemStr)) ||
          (hasStemTbl && !hasOptTblInStem && /把表格补充完整|补全表格|填表|完成下表|填写下表/.test(stemStr)) ||
          (!hasStemImg && !/[？?]/.test(stemStr) && /选择合适的.*填入|填入下列/.test(stemStr) && /[（(][\s\u00A0\u3000_＿]+[）)]/.test(stemStr))
        );
        const needDrawBox = qType === "draw" && (!hasStemImg || hasCustomH);
        const needCalcSpace = !isTeacher && !isInPlaceTask && (qType === "calc" || qType === "comprehensive" || needDrawBox);

        let subSpaceHeightPx = 0;
        if (needCalcSpace) {
          const stemLinesForSub = stemStr
            .replace(/<table[\s\S]*?<\/table>/gi, "")
            .split(/<br\s*\/?>|\r?\n/i)
            .map(s => s.trim())
            .filter(Boolean);
          const subQLines = stemLinesForSub.filter(l => /^[（(]\s*[1-9]\s*[）)]/.test(l));
          const writtenSubCount = subQLines.filter(l => wordSubLineNeedsWrittenSteps(l, isBlankSlotToLine)).length;
          if (subQLines.length >= 2 && writtenSubCount >= 1) {
            const totalLines = Math.max(3, Math.round(((answerHeights[q.id] || 168) * 15) / 360));
            const perSubLines = Math.max(2, Math.round(totalLines / writtenSubCount));
            subSpaceHeightPx = Math.round(perSubLines * 22.7);
          }
        }

        const prefixHtml = `<span class="font-bold mr-1">${idx}．</span>${orderMode !== "kp" ? renderInlineKpBadge(q) : ""}`;
        const stemBlocksHtml = renderWordStemBlocksHtml(q.stem, prefixHtml, isBlankSlotToLine, subSpaceHeightPx, qIsChoice);
        const imgHtml = q.image ? `<div class="word-stem-img-wrap"><img src="${q.image}" class="word-stem-img"></div>` : "";
        const optsHtml = (qIsChoice && q.options && q.options.length > 0) ? renderWordOptionsHtml(q.options) : "";

        let bottomHtml = "";
        if (isTeacher) {
          bottomHtml = renderWordTeacherLinesHtml(q);
        } else if (needCalcSpace && subSpaceHeightPx === 0) {
          bottomHtml = `
            <div class="answer-space-resizable border border-dashed border-black/10 rounded mt-1.5 p-2 pr-4 text-xs text-[#8E8E93] flex items-end justify-start" data-question-id="${q.id}" title="拖动答题框底边调整高度" style="height:${getWordCalcHeightPx(q.id)}px">
              ${qType === "draw" ? "请在此空白区域内规范作图" : "请在此空白区域内书写解题过程与答案"}
            </div>
          `;
        }

        return `
          <div class="question-item group relative rounded hover:bg-black/[0.015] transition-colors" data-paper-q-idx="${idx}" data-paper-qid="${q.id}">
            ${renderPaperQActionBar(q.id, idx, isFirst, isLast)}
            <div class="word-q-flow">
              ${stemBlocksHtml}
              ${imgHtml}
              ${optsHtml}
              ${bottomHtml}
            </div>
          </div>
        `;
      };

      let html = "";

      if (orderMode === "added") {
        const paperIds = selected.map(q => q.id);
        html += `
          <div class="question-part">
            <div>
              ${selected.map((q, index) => renderFlatPaperItem(q, index + 1, index === 0, index === selected.length - 1)).join("")}
            </div>
          </div>
        `;

        container.innerHTML = html;
        bindPaperQuestionActions(container, isTeacher, paperIds);
        renderMath();
        runWordPaginate(selected.length, false);
        return;
      }

      if (orderMode === "kp") {
        const kpGroups = typeof window.getMathKnowledgePaperGroups === "function"
          ? window.getMathKnowledgePaperGroups(selected)
          : [{ kpKey: "raw:综合考点", kpName: "综合考点", questions: selected }];
        const paperOrderedIds = kpGroups.flatMap(g => g.questions.map(q => q.id));

        if (!showPaperKp) {
          const orderedList = kpGroups.flatMap(g => g.questions);
          html += `
            <div class="question-part">
              <div>
                ${orderedList.map((q, index) => renderFlatPaperItem(q, index + 1, index === 0, index === orderedList.length - 1)).join("")}
              </div>
            </div>
          `;
        } else {
          let runningIdx = 1;
          html += kpGroups.map((grp, grpIdx) => {
            const cn = typeof window.toChineseSectionNum === "function"
              ? window.toChineseSectionNum(grpIdx + 1)
              : String(grpIdx + 1);
            const itemsHtml = grp.questions.map((q, gIdx) => {
              const idx = runningIdx++;
              return renderFlatPaperItem(q, idx, gIdx === 0, gIdx === grp.questions.length - 1);
            }).join("");
            return `
              <div class="question-part">
                <h3 class="word-section-heading">
                  <span>考点${cn}：${escapeNavText(grp.kpName)}（共 ${grp.questions.length} 题）</span>
                </h3>
                <div>
                  ${itemsHtml}
                </div>
              </div>
            `;
          }).join("");
        }

        container.innerHTML = html;
        bindPaperQuestionActions(container, isTeacher, paperOrderedIds);
        renderMath();
        runWordPaginate(selected.length, false);
        return;
      }

      // Group by Part (与 docx-export.js 完全一致的题型大题标题与统一题块渲染)
      const isPhySub = isShared ? (shared.subject === 'physics') : (typeof isPhysicsSubject === 'function' && isPhysicsSubject());
      const choices = selected.filter(q => normalizeQuestionType(q) === "choice");
      const blanks = selected.filter(q => normalizeQuestionType(q) === "blank");
      const judges = selected.filter(q => normalizeQuestionType(q) === "judge");
      const draws = selected.filter(q => normalizeQuestionType(q) === "draw");
      const exps = selected.filter(q => normalizeQuestionType(q) === "experiment");
      const calcs = selected.filter(q => normalizeQuestionType(q) === "calc");
      const comps = selected.filter(q => normalizeQuestionType(q) === "comprehensive");
      const paperOrderedIds = [...choices, ...blanks, ...judges, ...draws, ...exps, ...calcs, ...comps].map(q => q.id);
      const cnPartNums = ["一", "二", "三", "四", "五", "六"];
      let partCounter = 0;
      let runningQIdx = 1;

      const typeSections = isPhySub
        ? [
            { list: choices, title: "单选题" },
            { list: blanks, title: "填空题" },
            { list: draws, title: "作图题" },
            { list: exps, title: "实验探究题" },
            { list: calcs, title: "计算题" },
            { list: comps, title: "综合能力题" }
          ]
        : [
            { list: choices, title: "单选题" },
            { list: blanks, title: "填空题" },
            { list: judges, title: "判断题" },
            { list: calcs, title: "解答题" }
          ];

      typeSections.forEach(sec => {
        if (!sec.list.length) return;
        const partNo = cnPartNums[partCounter++] || String(partCounter);
        const itemsHtml = sec.list.map((q, gIdx) => {
          const idx = runningQIdx++;
          return renderFlatPaperItem(q, idx, gIdx === 0, gIdx === sec.list.length - 1);
        }).join("");
        html += `
          <div class="question-part">
            <h3 class="word-section-heading">
              <span>${partNo}、${sec.title}</span>
            </h3>
            <div>
              ${itemsHtml}
            </div>
          </div>
        `;
      });

      container.innerHTML = html;
      bindPaperQuestionActions(container, isTeacher, paperOrderedIds);
      renderMath();
      runWordPaginate(selected.length, false);
    }

    function bindPaperQuestionActions(container, isTeacher, paperOrderedIds = []) {
      if (!container) return;

      container.querySelectorAll('.btn-paper-q-move').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          moveSelectedQuestion(btn.getAttribute('data-id'), Number(btn.getAttribute('data-offset')));
        });
      });

      container.querySelectorAll('.btn-paper-q-replace').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const qid = btn.getAttribute('data-id');
          const idx = btn.getAttribute('data-paper-q-idx') || '';
          openSimilarQuestionsModal(qid, idx, { replaceTargetId: qid });
        });
      });

      container.querySelectorAll('.btn-paper-q-spotlight').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const qid = btn.getAttribute('data-id');
          if (window.ClassroomSpotlight && typeof window.ClassroomSpotlight.open === 'function') {
            const scopeKey = typeof window.ClassroomSpotlight.resolvePaperScopeKey === 'function'
              ? window.ClassroomSpotlight.resolvePaperScopeKey(paperOrderedIds)
              : 'draft:paper';
            window.ClassroomSpotlight.open(qid, paperOrderedIds, { scopeKey });
          }
        });
      });

      container.querySelectorAll('.btn-paper-q-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleCartItem(btn.getAttribute('data-id'));
        });
      });

      container.querySelectorAll('.btn-paper-q-screenshot').forEach(btn => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          const itemEl = btn.closest('.question-item');
          const idx = btn.getAttribute('data-paper-q-idx') || '';
          if (!itemEl) return;
          const qid = itemEl.getAttribute('data-paper-qid') || '';
          const contEls = qid
            ? Array.from(document.querySelectorAll(`#printArea .word-question-cont[data-cont-of="${qid}"]`))
            : [];
          const splitAns = itemEl.querySelector('.answer-space-resizable[data-full-height]');
          const shotOpts = {
            label: idx ? `试卷第 ${idx} 题` : '试卷题目',
            modeLabel: isTeacher ? '（含答案解析）' : '',
            fileName: `试卷第${idx || ''}题截图${isTeacher ? '_含解析' : ''}.png`,
            padding: '14px 18px',
            backgroundColor: '#ffffff'
          };
          if (contEls.length === 0 && !splitAns) {
            captureElementScreenshot(itemEl, btn, shotOpts);
            return;
          }
          // 若该题被跨页拆分，合并首段与所有续页段落到临时同宽容器中完整截图
          const pageEl = itemEl.closest('.word-page');
          const host = document.createElement('div');
          host.className = pageEl ? pageEl.className : 'word-page font-serif-sc text-[#111111]';
          host.style.cssText = `position:fixed;left:-99999px;top:0;width:${Math.ceil(itemEl.offsetWidth || 642)}px;min-height:0;height:auto;padding:0;border:none;box-shadow:none;background:#ffffff;`;
          const mergedItem = itemEl.cloneNode(true);
          const mergedFlow = mergedItem.querySelector(':scope > .word-q-flow') || mergedItem;
          mergedItem.querySelectorAll('.answer-space-resizable[data-full-height]').forEach(box => {
            box.style.height = `${box.dataset.fullHeight}px`;
          });
          contEls.forEach(cEl => {
            const cFlow = cEl.querySelector(':scope > .word-q-flow');
            if (cFlow) {
              Array.from(cFlow.children).forEach(ch => mergedFlow.appendChild(ch.cloneNode(true)));
            }
          });
          host.appendChild(mergedItem);
          document.body.appendChild(host);
          try {
            await captureElementScreenshot(mergedItem, btn, shotOpts);
          } finally {
            host.remove();
          }
        });
      });
    }

    // Global Image Zoom Lightbox (click any question/option/analysis/paper/spotlight image)
    (function initImageLightbox() {
      if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;
      let zoomed = false;

      function closeLightbox() {
        const modal = document.getElementById('imageLightboxModal');
        const img = document.getElementById('imageLightboxTarget');
        const zBtn = document.getElementById('btnLightboxZoomToggle');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        zoomed = false;
        if (img) img.style.transform = 'scale(1)';
        if (zBtn) zBtn.textContent = '放大 1.6×';
      }

      document.addEventListener('click', (e) => {
        const modal = document.getElementById('imageLightboxModal');
        if (modal && !modal.classList.contains('hidden')) {
          if (e.target === modal || e.target.closest('#btnLightboxClose')) {
            closeLightbox();
            return;
          }
          if (e.target.closest('#btnLightboxZoomToggle') || e.target.id === 'imageLightboxTarget') {
            zoomed = !zoomed;
            const img = document.getElementById('imageLightboxTarget');
            const zBtn = document.getElementById('btnLightboxZoomToggle');
            if (img) img.style.transform = zoomed ? 'scale(1.6)' : 'scale(1)';
            if (zBtn) zBtn.textContent = zoomed ? '还原 1×' : '放大 1.6×';
            return;
          }
        }

        const clickedImg = e.target && e.target.tagName === 'IMG'
          ? e.target
          : null;
        if (!clickedImg) return;
        if (!clickedImg.closest('.question-card, .similar-question-card, .paper-sheet, .spotlight-stage-card, #mpQuickPeekDrawerWrap')) return;
        if (clickedImg.classList.contains('spotlight-ink-export-mirror') || clickedImg.closest('#classroomSpotlightModal.is-drawing-mode')) return;
        const src = clickedImg.getAttribute('src');
        if (!src) return;

        const lbModal = document.getElementById('imageLightboxModal');
        const lbImg = document.getElementById('imageLightboxTarget');
        if (!lbModal || !lbImg) return;
        e.stopPropagation();
        lbImg.src = src;
        zoomed = false;
        lbImg.style.transform = 'scale(1)';
        const zBtn = document.getElementById('btnLightboxZoomToggle');
        if (zBtn) zBtn.textContent = '放大 1.6×';
        lbModal.classList.remove('hidden');
        lbModal.classList.add('flex');
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const modal = document.getElementById('imageLightboxModal');
          if (modal && !modal.classList.contains('hidden')) {
            closeLightbox();
          }
        }
      });
    })();
