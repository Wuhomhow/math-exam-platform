// 题典网「题目图谱」全局状态、搜索与多维筛选模块 (graph-filter.js)
(function () {
  const MATH_GRAPH_STATE_KEY = 'mathQuestionBank:graphState:v1';
  const PHYSICS_GRAPH_STATE_KEY = 'mathQuestionBank:physicsGraphState:v1';

  function getActiveGraphStateKey(subjectOverride) {
    const isPhy = subjectOverride
      ? subjectOverride === 'physics'
      : (typeof isPhysicsSubject === 'function' && isPhysicsSubject());
    return isPhy ? PHYSICS_GRAPH_STATE_KEY : MATH_GRAPH_STATE_KEY;
  }

  function getDefaultRootExpandedIds() {
    const roots = window.GraphData ? window.GraphData.getChildren(null) : [];
    if (roots.length > 0) return new Set(roots.map(r => r.id));
    const isPhy = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
    return isPhy
      ? new Set(['domain_phy_motion', 'domain_phy_matter', 'domain_phy_energy', 'domain_phy_interdisciplinary'])
      : new Set(['domain_algebra', 'domain_geometry', 'domain_stats', 'domain_synthesis']);
  }

  const GraphState = {
    viewMode: 'tree',         // 'tree' | 'network'
    userRoleMode: 'teacher',  // 'teacher' | 'student'
    selectedNodeId: 'cnm_232',
    expandedIds: new Set(['domain_algebra', 'domain_geometry', 'domain_stats', 'domain_synthesis']),
    searchQuery: '',
    gradeFilter: 'all',       // 'all' | '六年级' | '七年级' | '八年级' | '九年级'
    semesterFilter: 'all',    // 'all' | '上册' | '下册' | '全一册'
    domainFilter: 'all',      // 'all' | 学科知识领域
    onlyReviewedQuestions: false,
    networkHopDepth: 1,       // 1 = direct neighbors, 2 = extended 2-hop neighbors
    activeRelationEdge: null, // { source, target, relation, description }
    // Detail panel question filters
    qTypeFilter: 'all',       // 'all' | 'choice' | 'blank' | 'draw' | 'experiment' | 'calc' | 'comprehensive'
    qDiffFilter: 'all',       // 'all' | '容易' | '较易' | '中等' | '较难'
    qRoleFilter: 'all',       // legacy fallback
    qSelectedKpIds: [],       // Multi-select knowledge point IDs ([] = all)
    qPage: 1,
    qPageSize: 8,

    resetDefaultsForActiveSubject() {
      this.searchQuery = '';
      this.gradeFilter = 'all';
      this.semesterFilter = 'all';
      this.domainFilter = 'all';
      this.onlyReviewedQuestions = false;
      this.activeRelationEdge = null;
      this.qTypeFilter = 'all';
      this.qDiffFilter = 'all';
      this.qSelectedKpIds = [];
      this.qPage = 1;
      this.expandedIds = getDefaultRootExpandedIds();
      const firstLeaf = (window.GraphData?.allNodes || []).find(n => n.level === 3);
      this.selectedNodeId = firstLeaf ? firstLeaf.id : ((typeof isPhysicsSubject === 'function' && isPhysicsSubject()) ? 'cnp_001' : 'cnm_232');
    },

    loadPersisted(subjectOverride) {
      this.resetDefaultsForActiveSubject();
      try {
        const raw = localStorage.getItem(getActiveGraphStateKey(subjectOverride));
        if (!raw) return;
        const p = JSON.parse(raw);
        if (!p || typeof p !== 'object') return;
        if (p.viewMode === 'tree' || p.viewMode === 'network') this.viewMode = p.viewMode;
        if (p.userRoleMode === 'teacher' || p.userRoleMode === 'student') this.userRoleMode = p.userRoleMode;
        const migratedNodeMap = {
          'kp_g6_frac_mult_op': 'cnm_p178', 'kp_g6_frac_mult_app': 'cnm_p179',
          'kp_g6_pos_pair': 'cnm_p136', 'kp_g6_pos_angle_dist': 'cnm_p180',
          'kp_g6_reciprocal': 'cnm_p246', 'kp_g6_frac_div_op': 'cnm_p183',
          'kp_g6_frac_div_app': 'cnm_p184', 'kp_g6_ratio': 'cnm_p185',
          'kp_g6_circle_rec': 'cnm_p188', 'kp_g6_circle_circum': 'cnm_p190',
          'kp_g6_circle_area': 'cnm_p192', 'kp_g6_circle_combo': 'cnm_p192',
          'kp_g6_sector': 'cnm_p193', 'kp_g6_percent_conv': 'cnm_p195',
          'kp_g6_percent_app': 'cnm_p205', 'kp_g6_sector_chart': 'cnm_p199',
          'kp_g6_neg_basic': 'cnm_p201', 'kp_g7_num_line_abs': 'cnm_007',
          'kp_g7_rat_add_sub': 'cnm_013', 'kp_g7_rat_mul_div': 'cnm_014',
          'kp_g7_rat_pow_mix': 'cnm_021', 'kp_g7_sci_approx': 'cnm_022',
          'kp_g7_alg_expr': 'cnm_027', 'kp_g7_alg_eval': 'cnm_029',
          'kp_g7_mono_poly': 'cnm_031', 'kp_g7_like_terms': 'cnm_034',
          'kp_g7_poly_add_app': 'cnm_037', 'kp_g7_eq_concept_prop': 'cnm_040',
          'kp_g7_eq_solve': 'cnm_044', 'kp_g7_eq_param_app': 'cnm_045',
          'kp_g8_tri_side_line': 'cnm_111', 'kp_g8_tri_angle': 'cnm_115',
          'kp_g8_cong_prop': 'cnm_121', 'kp_g8_cong_sas': 'cnm_123',
          'kp_g8_cong_asa_aas': 'cnm_124', 'kp_g8_cong_sss_hl': 'cnm_122',
          'kp_g8_angle_bisector': 'cnm_128', 'kp_g8_perp_bisector': 'cnm_133',
          'kp_g8_iso_tri': 'cnm_137', 'kp_g8_equi_tri_30': 'cnm_139',
          'kp_g8_shortest_path': 'cnm_141', 'kp_g8_power_op': 'cnm_142',
          'kp_g8_poly_mul_div': 'cnm_146', 'kp_g8_mult_formula': 'cnm_148',
          'kp_g8_fac_common': 'cnm_151', 'kp_g8_fac_formula': 'cnm_154',
          'kp_g8_frac_def_prop': 'cnm_157', 'kp_g8_frac_mul_div': 'cnm_160',
          'kp_g8_frac_add_mix': 'cnm_162', 'kp_g9_qe_def_root': 'cnm_219',
          'kp_g9_qe_solve': 'cnm_225', 'kp_g9_qf_def': 'cnm_229',
          'kp_g9_qf_graph_prop': 'cnm_232', 'kp_g9_qf_eq_ineq': 'cnm_234',
          'kp_g9_qf_app': 'cnm_236', 'kp_g9_if_def_expr': 'cnm_237',
          'kp_g9_if_def_graph': 'cnm_237', 'kp_g9_if_graph_quad': 'cnm_238',
          'kp_g9_if_monotone_cmp': 'cnm_238', 'kp_g9_if_k_geom': 'cnm_239',
          'kp_g9_if_linear_comp': 'cnm_241', 'kp_g9_if_linear_app': 'cnm_241',
          'kp_g9_if_real_app': 'cnm_242', 'kp_g9_inv_func': 'cnm_238',
          'kp_syn_num_shape': 'cnm_p200', 'kp_syn_new_def': 'cnm_030'
        };
        const candidateNodeId = migratedNodeMap[p.selectedNodeId] || p.selectedNodeId;
        if (typeof candidateNodeId === 'string' && window.GraphData?.getNode(candidateNodeId)) {
          this.selectedNodeId = candidateNodeId;
        }
        if (Array.isArray(p.expandedIds)) {
          this.expandedIds = new Set(p.expandedIds);
        }
        if (typeof p.gradeFilter === 'string') this.gradeFilter = p.gradeFilter;
        if (typeof p.semesterFilter === 'string') this.semesterFilter = p.semesterFilter;
        if (typeof p.domainFilter === 'string') this.domainFilter = p.domainFilter;
        if (typeof p.onlyReviewedQuestions === 'boolean') this.onlyReviewedQuestions = p.onlyReviewedQuestions;
      } catch (_) {}
    },

    savePersisted(subjectOverride) {
      try {
        const payload = {
          viewMode: this.viewMode,
          userRoleMode: this.userRoleMode,
          selectedNodeId: this.selectedNodeId,
          expandedIds: Array.from(this.expandedIds),
          gradeFilter: this.gradeFilter,
          semesterFilter: this.semesterFilter,
          domainFilter: this.domainFilter,
          onlyReviewedQuestions: this.onlyReviewedQuestions
        };
        localStorage.setItem(getActiveGraphStateKey(subjectOverride), JSON.stringify(payload));
      } catch (_) {}
    }
  };

  const GraphFilter = {
    init() {
      if (window.GraphData) window.GraphData.init();
      GraphState.loadPersisted();
      // Ensure selectedNodeId and its ancestors are expanded
      if (GraphState.selectedNodeId) {
        const ancestors = window.GraphData.getAncestors(GraphState.selectedNodeId);
        ancestors.forEach(a => GraphState.expandedIds.add(a.id));
      }
      this.bindFilterEvents();
      this.syncToolbarUi();
    },

    // Check if a single node matches current filter criteria (or if any of its descendants match)
    nodeMatchesLeafCriteria(node) {
      if (!node) return false;

      // 1. Grade filter
      if (GraphState.gradeFilter !== 'all') {
        const grades = Array.isArray(node.grade) ? node.grade : [];
        if (!grades.includes(GraphState.gradeFilter)) return false;
      }

      // 2. Semester filter
      if (GraphState.semesterFilter !== 'all') {
        const sems = Array.isArray(node.semester) ? node.semester : ['上册'];
        if (!sems.includes(GraphState.semesterFilter)) return false;
      }

      // 3. Domain filter
      if (GraphState.domainFilter !== 'all') {
        if (node.domain !== GraphState.domainFilter) return false;
      }

      // 4. Only with reviewed questions
      if (GraphState.onlyReviewedQuestions) {
        const qList = window.GraphData.getQuestionsForNode(node.id, true);
        if (!qList || qList.length === 0) return false;
      }

      // 5. Keyword search
      if (GraphState.searchQuery) {
        const kw = GraphState.searchQuery.toLowerCase();
        const nameMatch = (node.name || '').toLowerCase().includes(kw);
        const chapMatch = (node.chapter || '').toLowerCase().includes(kw);
        const descMatch = (node.description || '').toLowerCase().includes(kw);
        const tagMatch = Array.isArray(node.tags) && node.tags.some(t => String(t).toLowerCase().includes(kw));
        if (!nameMatch && !chapMatch && !descMatch && !tagMatch) return false;
      }

      return true;
    },

    nodeOrDescendantMatches(node) {
      if (!node) return false;
      if (node.level === 3) {
        return this.nodeMatchesLeafCriteria(node);
      }
      const children = window.GraphData.getChildren(node.id);
      if (children.some(ch => this.nodeOrDescendantMatches(ch))) {
        return true;
      }
      return this.nodeMatchesLeafCriteria(node);
    },

    // Search matching nodes for dropdown/instant search results
    searchNodes(query) {
      const kw = String(query || '').trim().toLowerCase();
      if (!kw) return [];
      const all = window.GraphData.allNodes || [];
      return all
        .filter(n => {
          const nameMatch = (n.name || '').toLowerCase().includes(kw);
          const chapMatch = (n.chapter || '').toLowerCase().includes(kw);
          const tagMatch = Array.isArray(n.tags) && n.tags.some(t => String(t).toLowerCase().includes(kw));
          return nameMatch || chapMatch || tagMatch;
        })
        .sort((a, b) => (b.level || 0) - (a.level || 0))
        .slice(0, 12);
    },

    selectNode(nodeId, options = {}) {
      const node = window.GraphData.getNode(nodeId);
      if (!node) return;
      GraphState.selectedNodeId = nodeId;
      GraphState.activeRelationEdge = null;
      GraphState.qSelectedKpIds = [];
      GraphState.qPage = 1;

      // Expand all ancestors so tree shows selected node
      const ancestors = window.GraphData.getAncestors(nodeId);
      ancestors.forEach(a => GraphState.expandedIds.add(a.id));
      if (node.level < 3) {
        GraphState.expandedIds.add(node.id);
      }

      GraphState.savePersisted();
      this.refreshAllViews(options);
    },

    setViewMode(mode) {
      if (mode !== 'tree' && mode !== 'network') return;
      GraphState.viewMode = mode;
      GraphState.savePersisted();
      this.syncToolbarUi();
      this.refreshAllViews({ keepNetworkTransform: false });
    },

    setUserRoleMode(roleMode) {
      if (roleMode !== 'teacher' && roleMode !== 'student') return;
      GraphState.userRoleMode = roleMode;
      GraphState.savePersisted();
      this.syncToolbarUi();
      this.refreshAllViews({ keepNetworkTransform: true });
      if (typeof showToast === 'function') {
        showToast(roleMode === 'teacher' ? '已切换至【教师模式】：侧重考点分布与组卷选题' : '已切换至【学生模式】：侧重前置基础与学习路径', 'info');
      }
    },

    syncToolbarUi() {
      const treeBtn = document.getElementById('btnGraphViewTree');
      const netBtn = document.getElementById('btnGraphViewNetwork');
      if (treeBtn && netBtn) {
        treeBtn.classList.toggle('is-active', GraphState.viewMode === 'tree');
        netBtn.classList.toggle('is-active', GraphState.viewMode === 'network');
      }

      const teacherModeBtn = document.getElementById('btnGraphRoleTeacher');
      const studentModeBtn = document.getElementById('btnGraphRoleStudent');
      if (teacherModeBtn && studentModeBtn) {
        teacherModeBtn.classList.toggle('is-active', GraphState.userRoleMode === 'teacher');
        studentModeBtn.classList.toggle('is-active', GraphState.userRoleMode === 'student');
      }

      const treePanel = document.getElementById('graphMainTreeContainer');
      const netPanel = document.getElementById('graphMainNetworkContainer');
      if (treePanel && netPanel) {
        treePanel.classList.toggle('hidden', GraphState.viewMode !== 'tree');
        netPanel.classList.toggle('hidden', GraphState.viewMode !== 'network');
      }

      const gradeSelect = document.getElementById('graphFilterGrade');
      if (gradeSelect) gradeSelect.value = GraphState.gradeFilter;

      const semSelect = document.getElementById('graphFilterSemester');
      if (semSelect) semSelect.value = GraphState.semesterFilter;

      const domSelect = document.getElementById('graphFilterDomain');
      if (domSelect) domSelect.value = GraphState.domainFilter;

      const revCheck = document.getElementById('graphFilterReviewedOnly');
      if (revCheck) revCheck.checked = Boolean(GraphState.onlyReviewedQuestions);

      const searchInput = document.getElementById('graphSearchInput');
      if (searchInput && document.activeElement !== searchInput && searchInput.value !== GraphState.searchQuery) {
        if (!GraphState.searchQuery || searchInput.value.trim() !== GraphState.searchQuery) {
          searchInput.value = GraphState.searchQuery;
        }
      }
    },

    bindFilterEvents() {
      // View mode buttons
      document.getElementById('btnGraphViewTree')?.addEventListener('click', () => this.setViewMode('tree'));
      document.getElementById('btnGraphViewNetwork')?.addEventListener('click', () => this.setViewMode('network'));

      // Teacher / Student role buttons
      document.getElementById('btnGraphRoleTeacher')?.addEventListener('click', () => this.setUserRoleMode('teacher'));
      document.getElementById('btnGraphRoleStudent')?.addEventListener('click', () => this.setUserRoleMode('student'));

      // Filters
      document.getElementById('graphFilterGrade')?.addEventListener('change', (e) => {
        GraphState.gradeFilter = e.target.value;
        GraphState.savePersisted();
        this.ensureSelectedNodeVisible();
        this.refreshAllViews();
      });

      document.getElementById('graphFilterSemester')?.addEventListener('change', (e) => {
        GraphState.semesterFilter = e.target.value;
        GraphState.savePersisted();
        this.ensureSelectedNodeVisible();
        this.refreshAllViews();
      });

      document.getElementById('graphFilterDomain')?.addEventListener('change', (e) => {
        GraphState.domainFilter = e.target.value;
        GraphState.savePersisted();
        this.ensureSelectedNodeVisible();
        this.refreshAllViews();
      });

      document.getElementById('graphFilterReviewedOnly')?.addEventListener('change', (e) => {
        GraphState.onlyReviewedQuestions = e.target.checked;
        GraphState.savePersisted();
        this.refreshAllViews();
      });

      document.getElementById('btnGraphResetFilters')?.addEventListener('click', () => {
        GraphState.gradeFilter = 'all';
        GraphState.semesterFilter = 'all';
        GraphState.domainFilter = 'all';
        GraphState.searchQuery = '';
        GraphState.onlyReviewedQuestions = false;
        GraphState.savePersisted();
        this.syncToolbarUi();
        this.hideSearchDropdown();
        this.refreshAllViews();
      });

      // Search input & live dropdown
      const searchInput = document.getElementById('graphSearchInput');
      const dropdown = document.getElementById('graphSearchDropdown');
      if (searchInput) {
        let timer = null;
        let isGraphComposing = false;
        const commitGraphSearch = () => {
          const val = searchInput.value.trim();
          if (val !== GraphState.searchQuery) {
            GraphState.searchQuery = val;
            this.renderSearchDropdown(val);
            this.refreshAllViews({ keepNetworkTransform: true });
          } else {
            this.renderSearchDropdown(val);
          }
        };
        searchInput.addEventListener('keydown', (e) => {
          if (e.key === ' ' || e.code === 'Space') {
            e.stopPropagation();
          }
        });
        searchInput.addEventListener('compositionstart', () => {
          isGraphComposing = true;
          clearTimeout(timer);
        });
        searchInput.addEventListener('compositionend', () => {
          isGraphComposing = false;
          clearTimeout(timer);
          timer = setTimeout(commitGraphSearch, 180);
        });
        searchInput.addEventListener('input', (e) => {
          if (isGraphComposing || e.isComposing) return;
          clearTimeout(timer);
          timer = setTimeout(commitGraphSearch, 180);
        });
        searchInput.addEventListener('focus', (e) => {
          const val = e.target.value.trim();
          if (val) this.renderSearchDropdown(val);
        });
      }

      document.addEventListener('click', (e) => {
        if (!dropdown || dropdown.classList.contains('hidden')) return;
        if (!e.target.closest('#graphSearchBoxWrapper')) {
          this.hideSearchDropdown();
        }
      });
    },

    renderSearchDropdown(query) {
      const dropdown = document.getElementById('graphSearchDropdown');
      if (!dropdown) return;
      if (!query) {
        dropdown.classList.add('hidden');
        dropdown.innerHTML = '';
        return;
      }

      const matches = this.searchNodes(query);
      if (matches.length === 0) {
        dropdown.innerHTML = `
          <div class="px-4 py-3 text-xs text-[#6E6E73] text-center">未找到包含“${query.replace(/[<>&"']/g, '')}”的知识点</div>
        `;
        dropdown.classList.remove('hidden');
        return;
      }

      dropdown.innerHTML = matches.map(n => {
        const qCount = window.GraphData.getQuestionsForNode(n.id, true).length;
        const gradeStr = Array.isArray(n.grade) ? n.grade.map(g => window.GraphData.formatGradeDisplay(g)).join('/') : '';
        const levelLabel = n.level === 1 ? '知识领域' : n.level === 2 ? '章节板块' : '核心考点';
        return `
          <button type="button" class="graph-search-result-item w-full text-left px-3.5 py-2.5 hover:bg-[#F2F7FF] border-b border-black/5 last:border-b-0 flex items-center justify-between gap-2 transition" data-node-id="${n.id}">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-bold text-[#1D1D1F] truncate">${n.name}</span>
                <span class="text-xs px-1.5 py-0.5 rounded bg-[#F5F5F7] text-[#6E6E73] shrink-0">${levelLabel}</span>
              </div>
              <div class="text-xs text-[#6E6E73] truncate mt-0.5">${n.domain} · ${gradeStr} · ${n.chapter || ''}</div>
            </div>
            <span class="text-xs font-semibold text-[#0071E3] bg-[#F2F7FF] border border-[#E8F2FF] px-2 py-0.5 rounded-full shrink-0">${qCount} 题</span>
          </button>
        `;
      }).join('');

      dropdown.classList.remove('hidden');

      dropdown.querySelectorAll('.graph-search-result-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const nid = btn.getAttribute('data-node-id');
          this.hideSearchDropdown();
          this.selectNode(nid);
        });
      });
    },

    hideSearchDropdown() {
      const dropdown = document.getElementById('graphSearchDropdown');
      if (dropdown) dropdown.classList.add('hidden');
    },

    ensureSelectedNodeVisible() {
      const curr = window.GraphData.getNode(GraphState.selectedNodeId);
      if (curr && this.nodeOrDescendantMatches(curr)) return;
      // Pick first matching level 3 node
      const firstMatch = (window.GraphData.allNodes || []).find(n => n.level === 3 && this.nodeMatchesLeafCriteria(n));
      if (firstMatch) {
        GraphState.selectedNodeId = firstMatch.id;
        const ancestors = window.GraphData.getAncestors(firstMatch.id);
        ancestors.forEach(a => GraphState.expandedIds.add(a.id));
      }
    },

    refreshAllViews(options = {}) {
      this.syncToolbarUi();
      if (window.GraphTree) window.GraphTree.render();
      if (window.GraphNetwork && GraphState.viewMode === 'network') {
        window.GraphNetwork.render(options);
      }
      if (window.GraphDetail) window.GraphDetail.render();
    }
  };

  window.GraphState = GraphState;
  window.GraphFilter = GraphFilter;
})();
