    // Ensure every choice question option carries an A./B./C./D. prefix across all views & exports.
    (function normalizeMissingOptionLetters() {
      if (!Array.isArray(window.QUESTION_BANK)) return;
      const prefixRe = /^\s*(?:<[^>]+>\s*)*[A-H]\s*[.．、:：)）]/;
      window.QUESTION_BANK.forEach(q => {
        if (!q || !Array.isArray(q.options) || q.options.length === 0) return;
        q.options = q.options.map((opt, idx) => {
          const text = String(opt == null ? '' : opt);
          if (prefixRe.test(text)) return text;
          const letter = String.fromCharCode(65 + idx);
          return `${letter}. ${text.trim()}`;
        });
      });
    })();

    // Build a unified grade -> semester -> imported-topic navigation from question data.
    function escapeNavText(value) {
      return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    }

    function inferAcademicLocation(chapter) {
      const value = String(chapter || '').trim();

      const m = value.match(/^(六年级|小学六年级|初一|初二|初三|高一|高二|高三|七年级|八年级|九年级)\s*(上册|下册)?\s*(.*)$/);
      if (m) {
        const gradeMap = { '小学六年级': '六年级', '七年级': '初一', '八年级': '初二', '九年级': '初三' };
        return {
          grade: gradeMap[m[1]] || m[1],
          semester: m[2] || '上册',
          label: (m[3] || value).trim()
        };
      }

      if (/^(13|14|15|16|17|18)\./.test(value) || /^第十[三四五六七八]章/.test(value)) {
        return { grade: '初二', semester: '上册', label: value };
      }
      if (/^(25|26|27|28|29|30)\./.test(value) || /^(第二十[五六七八九]章|第三十章)/.test(value)) {
        return { grade: '初三', semester: '上册', label: value };
      }

      const legacyGrade7 = /^[123456]\./.test(value) || /^第[一二三四五六]章/.test(value);
      if (legacyGrade7) {
        return { grade: '初一', semester: '上册', label: value };
      }
      if (/^(7|8|9|10|11|12)\./.test(value) || /^第(?:七|八|九|十|十一|十二)章/.test(value)) {
        return { grade: '初一', semester: '下册', label: value };
      }

      // Keep any future imported topic visible instead of silently dropping it.
      return { grade: '其他年级', semester: '未分类', label: value || '未命名专题' };
    }

    function getGradeSemesterTagClass(chapter) {
      const { grade, semester } = inferAcademicLocation(chapter);
      const gradeSemesterColors = {
        '六年级': { '上册': 'bg-amber-50/80 text-amber-800 border border-amber-200/70', '下册': 'bg-amber-50/80 text-amber-800 border border-amber-200/70' },
        '初一': { '上册': 'bg-[#F2F7FF] text-[#0071E3] border border-[#C7E0FF]', '下册': 'bg-[#F2F7FF] text-[#0071E3] border border-[#C7E0FF]' },
        '初二': { '上册': 'bg-indigo-50/80 text-indigo-700 border border-indigo-200/70', '下册': 'bg-indigo-50/80 text-indigo-700 border border-indigo-200/70' },
        '初三': { '上册': 'bg-purple-50/80 text-purple-700 border border-purple-200/70', '下册': 'bg-purple-50/80 text-purple-700 border border-purple-200/70' },
        '高一': { '上册': 'bg-rose-50 text-rose-800 border border-rose-200', '下册': 'bg-pink-50 text-pink-800 border border-pink-200' },
        '高二': { '上册': 'bg-emerald-50 text-emerald-800 border border-emerald-200', '下册': 'bg-green-50 text-green-800 border border-green-200' },
        '高三': { '上册': 'bg-[#F2F7FF] text-[#0071E3] border border-[#C7E0FF]', '下册': 'bg-[#F2F7FF] text-[#0071E3] border border-[#C7E0FF]' }
      };
      return gradeSemesterColors[grade]?.[semester] || 'bg-[#F5F5F7] text-[#6E6E73] border border-black/5';
    }

    function getChapterDisplayLabel(chapter) {
      const loc = inferAcademicLocation(chapter);
      return loc?.label || chapter;
    }

    const FINISHED_PAPER_CHAPTERS = new Set([
      // 六年级成品卷
      '六年级上册 第一章 确定位置单元测试（A卷）',
      '六年级上册 第一章 确定位置单元测试（B卷）',
      // 初一成品卷
      '2.3.1 有理数的加法',
      '2.3.2 有理数的减法',
      '2.3.2 科学记数法',
      '第二章单元测试',
      '初一上册 广东珠海市文园中学2026-2027学年七年级上学期11月期中数学试题',
      // 初二成品卷
      '13.1三角形单元测试卷',
      '14.2全等三角形性质',
      '14.3三角形全等的判定（SAS）',
      '14.4三角形全等的判定（ASA）',
      '14.5三角形全等的判定（AAS）',
      '14.6三角形全等的判定（SSS）',
      '14.7 角平分线',
      '15.8等边对等角',
      '15.9三线合一',
      '初二上册 广东珠海市文园中学2026-2027学年上学期 八年级数学期中试卷',
      '初二上册 成品卷：将军饮马',
      // 初三成品卷
      '初三上册 广东珠海市文园中学2026-2027学年九年级上学期数学期中试卷'
    ]);

    function isFinishedPaperChapter(chapter) {
      return FINISHED_PAPER_CHAPTERS.has(String(chapter || '').trim());
    }

    // 自定义成品试卷配置（原题库索引模式：零重复题目、保留原知识点）
    window.CUSTOM_FINISHED_PAPERS = [
      {
        id: 'algebra_part1_foundation_paper',
        title: '初一代数式前半部分（基础与巩固·34题）',
        grade: '初一',
        semester: '上册',
        questionIds: [
          'ch3_1_1_1', 'ch3_1_1_2', 'ch3_1_1_12', 'ch3_1_1_13',
          'ch3_1_2_1', 'ch3_1_2_2', 'ch3_1_2_6', 'ch3_1_3_3', 'ch3_1_3_4', 'ch3_2_1_1',
          'alg_oct30_20', 'ch3_1_3_10', 'ch3_2_1_5', 'alg_oct30_10',
          'ch3_1_1_4', 'ch3_1_2_11', 'ch3_1_2_12', 'ch3_1_3_1', 'ch3_1_3_2', 'ch3_2_1_7', 'ch3_2_1_8',
          'alg_oct30_9', 'ch3_1_2_20', 'alg_oct30_24',
          'ch3_1_1_18', 'ch3_1_1_20', 'alg_oct30_7', 'alg_oct30_13', 'g7_2_9',
          'ch3_1_2_16', 'alg_oct30_17', 'op_oct30_13', 'ch3_2_1_14', 'alg_oct30_11'
        ]
      },
      {
        id: 'algebra_part1_paper',
        title: '初一代数式前半部分（中等与中上强化·34题）',
        grade: '初一',
        semester: '上册',
        questionIds: [
          'alg_oct30_9', 'alg_oct30_20', 'ch3_1_2_16', 'ch3_1_2_17', 'ch3_1_2_20',
          'ch3_1_2_21', 'ch3_1_2_23', 'alg_oct30_6', 'alg_oct30_15', 'alg_oct30_17',
          'alg_oct30_21', 'alg_oct30_24', 'alg_oct30_27', 'alg_oct30_30', 'alg_oct30_32',
          'ch3_1_3_10', 'ch3_1_3_15', 'op_oct30_13', 'alg_oct30_5', 'ch3_2_1_5',
          'ch3_2_1_6', 'ch3_2_1_14', 'ch3_2_1_15', 'op_oct30_21', 'op_oct30_26',
          'alg_oct30_1', 'alg_oct30_10', 'alg_oct30_11', 'alg_oct30_14', 'alg_oct30_16',
          'alg_oct30_22', 'alg_oct30_31', 'alg_oct30_34', 'g7_2_40'
        ]
      },
      {
        id: 'div_pow_paper',
        title: '有理数除法和乘方',
        grade: '初一',
        semester: '上册',
        questionIds: [
          'div_2', 'div_3', 'div_4', 'div_8', 'div_10', 'div_11',
          'op_oct30_3', 'op_oct30_34', 'op_oct30_43',
          'exp_1', 'exp_2', 'exp_3', 'exp_4', 'exp_8', 'exp_10', 'exp_13', 'exp_14',
          'op_oct30_28', 'op_oct30_29',
          'mix_2', 'mix_6', 'mix_9', 'mix_11', 'mix_12', 'mix_13', 'mix_14',
          'op_oct30_10', 'op_oct30_17', 'op_oct30_22', 'op_oct30_50'
        ]
      }
    ];

    function getCustomPaperById(id) {
      return (window.CUSTOM_FINISHED_PAPERS || []).find(p => p.id === id);
    }

    function getChapterGroup(grade, chapter) {
      const ch = String(chapter || '').trim();
      if (grade === '六年级') {
        const loc = inferAcademicLocation(ch);
        const label = String(loc.label || ch).trim();
        if (
          label.includes('圆') ||
          (label.includes('扇形') && !label.includes('统计图')) ||
          label.startsWith('4.') ||
          label.includes('第四章')
        ) {
          return '第四章 圆';
        }
        if (
          label.startsWith('7.') ||
          label.includes('第七章') ||
          label.includes('负数')
        ) {
          return '第七章 生活中的负数';
        }
      } else if (grade === '初一') {
        if (ch.startsWith('1.') || ch.includes('第一章')) return '第一章 有理数';
        if (ch.startsWith('2.') || ch.includes('第二章')) return '第二章 有理数的运算';
        if (ch.startsWith('3.') || ch.includes('第三章')) return '第三章 代数式';
        if (ch.startsWith('4.') || ch.includes('第四章')) return '第四章 整式的加减';
        if (ch.startsWith('5.') || ch.includes('第五章')) return '第五章 一元一次方程';
        if (ch.startsWith('6.') || ch.includes('第六章')) return '第六章 几何图形初步';
        if (ch.startsWith('7.') || ch.includes('第七章')) return '第七章 相交线与平行线';
        if (ch.startsWith('8.') || ch.includes('第八章')) return '第八章 实数';
        if (ch.startsWith('9.') || ch.includes('第九章')) return '第九章 平面直角坐标系';
      } else if (grade === '初二') {
        if (ch.startsWith('13.') || ch.includes('第十三')) return '第十三章 三角形';
        if (ch.startsWith('14.') || ch.includes('第十四')) return '第十四章 全等三角形';
        if (ch.startsWith('15.') || ch.includes('第十五')) return '第十五章 轴对称';
        if (ch.startsWith('16.') || ch.includes('第十六')) return '第十六章 整式的乘法';
        if (ch.startsWith('17.') || ch.includes('第十七')) return '第十七章 因式分解';
        if (ch.startsWith('18.') || ch.includes('第十八')) return '第十八章 分式';
      } else if (grade === '初三') {
        if (ch.startsWith('25.') || ch.includes('第二十五')) return '第二十五章 一元二次方程';
        if (ch.startsWith('26.') || ch.includes('第二十六')) return '第二十六章 二次函数';
        if (ch.startsWith('27.') || ch.includes('第二十七')) return '第二十七章 反比例函数';
        if (ch.startsWith('28.') || ch.includes('第二十八')) return '第二十八章 旋转';
        if (ch.startsWith('29.') || ch.includes('第二十九')) return '第二十九章 圆';
        if (ch.startsWith('30.') || ch.includes('第三十')) return '第三十章 直线与圆的位置关系';
      }
      return null;
    }

    function getChapterParent(grade, chapter) {
      return null;
    }

    window._bankChapterGroupMap = new Map();
    const _expandedChapterGroupKeys = new Set();

    function buildChapterNavigation() {
      const container = document.getElementById('chapterNavigationTree');
      if (!container) return;

      const gradeOrder = ['六年级', '初一', '初二', '初三', '高一', '高二', '高三', '其他年级'];
      const semesterOrder = ['上册', '下册', '未分类'];
      const graphGradeToNav = { '六年级': '六年级', '七年级': '初一', '八年级': '初二', '九年级': '初三' };
      const gradeMap = new Map();
      window._bankChapterGroupMap.clear();

      function ensureGradeEntry(g) {
        if (!gradeMap.has(g)) {
          gradeMap.set(g, {
            finishedPapers: new Map(),
            semesters: new Map(),
            uniqueIds: new Set()
          });
        }
        return gradeMap.get(g);
      }

      const procQuestionIdSet = new Set();
      (Array.isArray(window.QUESTION_PROCEDURES) ? window.QUESTION_PROCEDURES : []).forEach(r => {
        if (r && r.questionId) procQuestionIdSet.add(r.questionId);
      });

      if (window.GraphData) {
        if (!window.GraphData.initialized) window.GraphData.init();
        const l2Nodes = (window.GraphData.allNodes || []).filter(n => n.level === 2);
        l2Nodes.forEach((mod, modIdx) => {
          const rawGrade = Array.isArray(mod.grade) && mod.grade.length ? mod.grade[0] : '其他年级';
          const navGrade = graphGradeToNav[rawGrade] || rawGrade;
          const sem = (Array.isArray(mod.semester) && mod.semester.length ? mod.semester[0] : '上册') || '上册';
          const kps = window.GraphData.getChildren(mod.id)
            .map(kp => {
              const qs = window.GraphData.getPrimaryQuestionsForNode(kp.id, true);
              const hasProcedural = qs.some(q => procQuestionIdSet.has(q.id));
              return { node: kp, count: qs.length, questions: qs, hasProcedural };
            })
            .filter(item => item.count > 0);
          if (kps.length === 0) return;

          const gradeEntry = ensureGradeEntry(navGrade);
          if (!gradeEntry.semesters.has(sem)) {
            gradeEntry.semesters.set(sem, { chapters: new Map(), uniqueIds: new Set() });
          }
          const semEntry = gradeEntry.semesters.get(sem);
          const baseTitle = String(mod.name || '').replace(/\s*综合与实践$/, '').trim() || mod.name;
          const groupKey = `chapgroup:${navGrade}|${sem}|${baseTitle}`;
          if (!semEntry.chapters.has(baseTitle)) {
            semEntry.chapters.set(baseTitle, {
              groupKey,
              grade: navGrade,
              semester: sem,
              title: baseTitle,
              kps: [],
              kpIdSet: new Set(),
              uniqueIds: new Set(),
              questionMap: new Map(),
              firstOrder: modIdx
            });
          }
          const chEntry = semEntry.chapters.get(baseTitle);
          kps.forEach(item => {
            if (!chEntry.kpIdSet.has(item.node.id)) {
              chEntry.kpIdSet.add(item.node.id);
              chEntry.kps.push(item);
            }
            item.questions.forEach(q => {
              chEntry.uniqueIds.add(q.id);
              chEntry.questionMap.set(q.id, q);
              semEntry.uniqueIds.add(q.id);
              gradeEntry.uniqueIds.add(q.id);
            });
          });
        });
      }

      // Register all whole-chapter groups globally for filtering & badge display
      gradeMap.forEach((gEntry) => {
        gEntry.semesters.forEach((sEntry) => {
          sEntry.chapters.forEach((chEntry) => {
            window._bankChapterGroupMap.set(chEntry.groupKey, {
              key: chEntry.groupKey,
              grade: chEntry.grade,
              semester: chEntry.semester,
              title: chEntry.title,
              kpIds: [...chEntry.kpIdSet],
              questions: [...chEntry.questionMap.values()],
              count: chEntry.uniqueIds.size
            });
          });
        });
      });

      const orderedGrades = [...gradeMap.keys()].sort((a, b) => {
        const ai = gradeOrder.indexOf(a) < 0 ? 999 : gradeOrder.indexOf(a);
        const bi = gradeOrder.indexOf(b) < 0 ? 999 : gradeOrder.indexOf(b);
        return ai - bi || a.localeCompare(b, 'zh-CN');
      });

      function getChapterSortKey(str) {
        const s = String(str || '').trim();
        const numM = s.match(/^(\d+)(?:\.(\d+))?/);
        if (numM) {
          return parseInt(numM[1], 10) * 100 + (numM[2] ? parseInt(numM[2], 10) : 0);
        }
        const cnNums = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10 };
        const cnM = s.match(/^第([一二三四五六七八九十0-9]+)(?:章|单元)/);
        if (cnM) {
          const raw = cnM[1];
          if (/^\d+$/.test(raw)) return parseInt(raw, 10) * 100;
          if (raw.startsWith('十')) {
            const unit = cnNums[raw.slice(1)] || 0;
            return (10 + unit) * 100;
          }
          if (raw.includes('十')) {
            const parts = raw.split('十');
            const tens = cnNums[parts[0]] || 1;
            const unit = cnNums[parts[1]] || 0;
            return (tens * 10 + unit) * 100;
          }
          return (cnNums[raw] || 99) * 100;
        }
        if (s.startsWith('综合与实践')) return 9500;
        return 9999;
      }

      const activeFilter = state.chapterFilter || 'all';
      const searchKw = String(state.sidebarSearch || '').trim().toLowerCase();
      const selectedGradePill = state.sidebarGrade || '初一';

      // Sync grade pills active state
      document.querySelectorAll('.bank-grade-pill').forEach(pill => {
        const g = pill.getAttribute('data-bank-grade');
        pill.classList.toggle('is-active', !searchKw && g === selectedGradePill);
      });

      // Determine visible grades: search queries across all grades; otherwise filter by selectedGradePill
      const visibleGrades = searchKw
        ? orderedGrades
        : (selectedGradePill === 'all' ? orderedGrades : orderedGrades.filter(g => g === selectedGradePill));

      let totalRenderedChapters = 0;

      const htmlParts = visibleGrades.map(grade => {
        const { semesters } = gradeMap.get(grade);
        const orderedSemesters = [...semesters.keys()].sort((a, b) => {
          const ai = semesterOrder.indexOf(a) < 0 ? 999 : semesterOrder.indexOf(a);
          const bi = semesterOrder.indexOf(b) < 0 ? 999 : semesterOrder.indexOf(b);
          return ai - bi || a.localeCompare(b, 'zh-CN');
        });

        const semesterBlocks = [];

        orderedSemesters.forEach(semester => {
          const semEntry = semesters.get(semester);
          const chapterList = [...semEntry.chapters.values()].sort((a, b) => {
            const ka = getChapterSortKey(a.title);
            const kb = getChapterSortKey(b.title);
            if (ka !== kb) return ka - kb;
            return a.firstOrder - b.firstOrder;
          });

          const chapterCards = [];
          chapterList.forEach(ch => {
            const chapMatches = !searchKw || ch.title.toLowerCase().includes(searchKw);
            const visibleKps = searchKw && !chapMatches
              ? ch.kps.filter(item => item.node.name.toLowerCase().includes(searchKw))
              : ch.kps;

            if (searchKw && !chapMatches && visibleKps.length === 0) return;

            totalRenderedChapters++;
            const hasActiveChild = visibleKps.some(item => `kp:${item.node.id}` === activeFilter);
            const isGroupActive = activeFilter === ch.groupKey;
            const isExpanded = Boolean(searchKw) || isGroupActive || hasActiveChild || _expandedChapterGroupKeys.has(ch.groupKey);

            chapterCards.push(`
              <div class="nav-chapter-group-card ${isGroupActive ? 'is-group-selected' : ''}" data-group-key="${escapeNavText(ch.groupKey)}">
                <div class="nav-chapter-header-row">
                  <button type="button" class="chapter-tree-btn nav-chapter-select-btn ${isGroupActive ? 'is-active' : ''}" data-chapter="${escapeNavText(ch.groupKey)}" title="点击筛选「${escapeNavText(ch.title)}」整章共 ${ch.uniqueIds.size} 题">
                    <span class="truncate">${escapeNavText(ch.title)}</span>
                    <span class="nav-chapter-group-badge">${ch.uniqueIds.size} 题</span>
                  </button>
                  <button type="button" class="nav-chapter-expand-btn" data-toggle-group="${escapeNavText(ch.groupKey)}" aria-label="展开或收起考点" title="展开/收起本章 ${ch.kps.length} 个考点">
                    <svg class="w-3.5 h-3.5 transition-transform duration-150 ${isExpanded ? '' : '-rotate-90'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                </div>
                <div class="nav-chapter-group-content space-y-0.5 ${isExpanded ? '' : 'hidden'}">
                  ${visibleKps.map(item => {
                    const kpVal = `kp:${item.node.id}`;
                    const isKpActive = activeFilter === kpVal;
                    return `
                      <button type="button" class="chapter-tree-btn nav-topic-button ${isKpActive ? 'is-active' : ''}" data-chapter="${escapeNavText(kpVal)}" title="${escapeNavText(item.node.name)}${item.hasProcedural ? '（含程序性知识）' : ''}">
                        <span class="nav-topic-label flex items-center gap-1.5 min-w-0">
                          <span class="truncate">${escapeNavText(item.node.name)}</span>
                          ${item.hasProcedural ? '<span class="shrink-0 px-1.5 py-0.2 rounded-full text-[10px] font-semibold bg-[#F2F7FF] text-[#0071E3]">程序性</span>' : ''}
                        </span>
                        <span class="nav-topic-count">${item.count}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `);
          });

          if (chapterCards.length > 0) {
            const semHeader = (searchKw || selectedGradePill === 'all')
              ? `${escapeNavText(grade)} · ${escapeNavText(semester)}`
              : `${escapeNavText(semester)}`;
            semesterBlocks.push(`
              <div class="mb-3 last:mb-0">
                <div class="nav-semester-label"><span>${semHeader}</span><span>${semEntry.uniqueIds.size} 题</span></div>
                <div class="space-y-1.5">${chapterCards.join('')}</div>
              </div>
            `);
          }
        });

        return semesterBlocks.join('');
      }).filter(Boolean);

      if (totalRenderedChapters === 0) {
        container.innerHTML = `
          <div class="py-8 text-center text-xs text-[#86868B]">
            未找到匹配的章节或考点
          </div>
        `;
        return;
      }

      container.innerHTML = htmlParts.join('');
    }

    // Restore the basket on this browser; keep the built-in selection for first-time visitors.
    const BASKET_STORAGE_KEY = 'mathQuestionBank:selectedIds:v3';
    const ANSWER_SPACE_STORAGE_KEY = 'mathQuestionBank:answerSpaceHeights:v1';
    const LAST_VIEW_STORAGE_KEY = 'mathQuestionBank:lastView:v1';
    const UI_PREFS_STORAGE_KEY = 'mathQuestionBank:uiPreferences:v2';
    const MY_PAPERS_STORAGE_KEY = 'mathQuestionBank:myPapers:v1';
    const MY_FOLDERS_STORAGE_KEY = 'mathQuestionBank:myPaperFolders:v1';

    function getAllFeaturedPapers() {
      const result = [];
      const seenIds = new Set();

      // 1. 内置索引型成品卷 (CUSTOM_FINISHED_PAPERS)
      (window.CUSTOM_FINISHED_PAPERS || []).forEach((p, idx) => {
        const fid = `featured_custom_${p.id}`;
        if (seenIds.has(fid)) return;
        seenIds.add(fid);
        result.push({
          id: fid,
          sourceType: 'featured',
          title: p.title,
          subtitle: `${p.grade || ''}${p.semester || ''} · 平台精选专题卷`.trim(),
          grade: p.grade || '初一',
          semester: p.semester || '上册',
          tags: ['平台精选', '专题训练'],
          questionIds: Array.isArray(p.questionIds) ? p.questionIds.slice() : [],
          paperOrderMode: 'type',
          paperViewMode: 'student',
          isDoubleColumn: false,
          answerSpaceHeights: {},
          order: idx
        });
      });

      // 2. 题库章节型成品卷 (FINISHED_PAPER_CHAPTERS)
      const chapterMap = new Map();
      (Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK : []).forEach((q, idx) => {
        const ch = String(q.chapter || '').trim();
        if (!isFinishedPaperChapter(ch)) return;
        if (!chapterMap.has(ch)) {
          const loc = inferAcademicLocation(ch);
          const cleanLabel = String(loc.label || ch).replace(/^成品卷[：:]\s*/, '').trim();
          const isMidterm = /期中|期末|月考/.test(cleanLabel);
          const isUnit = /单元测试|测试卷/.test(cleanLabel);
          chapterMap.set(ch, {
            id: `featured_ch_${chapterMap.size + 1}_${encodeURIComponent(ch).slice(0, 24)}`,
            sourceType: 'featured',
            chapterKey: ch,
            title: cleanLabel,
            subtitle: `${loc.grade || ''}${loc.semester || ''} · 平台精选成品卷`.trim(),
            grade: loc.grade || '初一',
            semester: loc.semester || '上册',
            tags: isMidterm ? ['平台精选', '期中真题'] : (isUnit ? ['平台精选', '单元测试'] : ['平台精选', '同步专练']),
            questionIds: [],
            paperOrderMode: 'type',
            paperViewMode: 'student',
            isDoubleColumn: false,
            answerSpaceHeights: {},
            order: 100 + idx
          });
        }
        chapterMap.get(ch).questionIds.push(q.id);
      });

      const gradeOrder = ['六年级', '初一', '初二', '初三', '高一', '高二', '高三', '其他年级'];
      const chapterPapers = [...chapterMap.values()].filter(p => p.questionIds.length > 0);
      result.push(...chapterPapers);

      return result.sort((a, b) => {
        const ga = gradeOrder.indexOf(a.grade) < 0 ? 999 : gradeOrder.indexOf(a.grade);
        const gb = gradeOrder.indexOf(b.grade) < 0 ? 999 : gradeOrder.indexOf(b.grade);
        if (ga !== gb) return ga - gb;
        return (a.order || 0) - (b.order || 0);
      });
    }
    window.getAllFeaturedPapers = getAllFeaturedPapers;

    function restoreMyPapersFromStorage() {
      try {
        const saved = localStorage.getItem(MY_PAPERS_STORAGE_KEY);
        if (!saved) return [];
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(p => p && typeof p === 'object' && typeof p.id === 'string' && Array.isArray(p.questionIds));
      } catch (error) {
        return [];
      }
    }

    function saveMyPapersToStorage() {
      try {
        localStorage.setItem(MY_PAPERS_STORAGE_KEY, JSON.stringify(state.myPapers || []));
        return true;
      } catch (error) {
        if (typeof showToast === 'function') {
          showToast('浏览器本地存储空间不足或受限，建议导出 JSON 备份以防丢失', 'warn');
        }
        return false;
      }
    }

    function restorePaperFoldersFromStorage() {
      try {
        const saved = localStorage.getItem(MY_FOLDERS_STORAGE_KEY);
        if (!saved) return [];
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(f => f && typeof f === 'object' && typeof f.id === 'string' && typeof f.name === 'string');
      } catch (error) {
        return [];
      }
    }

    function savePaperFoldersToStorage() {
      try {
        localStorage.setItem(MY_FOLDERS_STORAGE_KEY, JSON.stringify(state.paperFolders || []));
        return true;
      } catch (error) {
        return false;
      }
    }

    function saveUiPreferences() {
      try {
        const prefs = {
          currentView: state.currentView,
          sidebarGrade: state.sidebarGrade || '初一',
          chapterFilter: state.chapterFilter,
          pedagogyFilter: state.pedagogyFilter || 'all',
          typeFilter: state.typeFilter,
          diffFilter: state.diffFilter,
          searchKeyword: state.searchKeyword || '',
          currentPage: state.currentPage || 1,
          paperViewMode: state.paperViewMode,
          paperOrderMode: state.paperOrderMode || 'added',
          isDoubleColumn: Boolean(state.isDoubleColumn),
          activePaperId: state.activePaperId || null,
          paperTitle: state.paperTitle || '',
          paperSubtitle: state.paperSubtitle || '',
          scrollY: Math.round(window.scrollY || 0)
        };
        localStorage.setItem(UI_PREFS_STORAGE_KEY, JSON.stringify(prefs));
        localStorage.setItem(LAST_VIEW_STORAGE_KEY, state.currentView);
      } catch (error) {
        // Continue if storage is restricted
      }
    }

    function restoreUiPreferences() {
      try {
        const saved = localStorage.getItem(UI_PREFS_STORAGE_KEY);
        if (!saved) return;
        const p = JSON.parse(saved);
        if (!p || typeof p !== 'object') return;
        if (p.currentView === 'bank' || p.currentView === 'paper' || p.currentView === 'myPapers' || p.currentView === 'graph' || p.currentView === 'procedural') state.currentView = p.currentView;
        if (typeof p.sidebarGrade === 'string' && ['all', '六年级', '初一', '初二', '初三'].includes(p.sidebarGrade)) {
          state.sidebarGrade = p.sidebarGrade;
        }
        if (typeof p.chapterFilter === 'string') {
          const isValidKp = p.chapterFilter.startsWith('kp:') &&
            Array.isArray(window.KNOWLEDGE_NODES) &&
            window.KNOWLEDGE_NODES.some(n => n && n.id === p.chapterFilter.slice(3));
          const isValidSection = p.chapterFilter.startsWith('section:') &&
            Boolean(window.CurriculumCatalogService && window.CurriculumCatalogService.getSectionById(p.chapterFilter.slice(8)));
          const isValidChapGroup = p.chapterFilter.startsWith('chapgroup:') && p.chapterFilter.split('|').length === 3;
          const isValidChapter = p.chapterFilter === 'all' ||
            p.chapterFilter === '2.3' ||
            isValidKp ||
            isValidSection ||
            isValidChapGroup ||
            (!isFinishedPaperChapter(p.chapterFilter) && Array.isArray(window.QUESTION_BANK) && window.QUESTION_BANK.some(q => q.chapter === p.chapterFilter));
          state.chapterFilter = isValidChapter ? p.chapterFilter : 'all';
        }
        if (typeof p.pedagogyFilter === 'string' && ['all', 'procedural_featured', 'procedural_bank', 'comprehensive'].includes(p.pedagogyFilter)) {
          state.pedagogyFilter = (state.chapterFilter.startsWith('kp:') || state.chapterFilter.startsWith('section:')) ? p.pedagogyFilter : 'all';
        }
        if (typeof p.typeFilter === 'string') state.typeFilter = p.typeFilter;
        if (typeof p.diffFilter === 'string') state.diffFilter = p.diffFilter;
        if (typeof p.searchKeyword === 'string') state.searchKeyword = p.searchKeyword;
        if (Number.isInteger(p.currentPage) && p.currentPage >= 1) state.currentPage = p.currentPage;
        if (p.paperViewMode === 'student' || p.paperViewMode === 'teacher') state.paperViewMode = p.paperViewMode;
        if (p.paperOrderMode === 'added' || p.paperOrderMode === 'type') state.paperOrderMode = p.paperOrderMode;
        if (typeof p.isDoubleColumn === 'boolean') state.isDoubleColumn = p.isDoubleColumn;
        if (typeof p.activePaperId === 'string' && p.activePaperId) state.activePaperId = p.activePaperId;
        if (typeof p.paperTitle === 'string') state.paperTitle = p.paperTitle;
        if (typeof p.paperSubtitle === 'string') state.paperSubtitle = p.paperSubtitle;
        if (Number.isFinite(p.scrollY)) state.savedScrollY = Math.max(0, p.scrollY);
      } catch (error) {
        // Keep defaults if storage read fails
      }
    }

    function restoreBasketFromStorage() {
      try {
        const saved = localStorage.getItem(BASKET_STORAGE_KEY);
        if (saved === null) return;
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) return;
        const validIds = new Set(QUESTION_BANK.map(question => question.id));
        state.selectedIds = new Set(parsed.filter(id => typeof id === 'string' && validIds.has(id)));
      } catch (error) {
        // Storage can be unavailable for local files or private browsing; keep the in-memory basket.
      }
    }

    function saveBasketToStorage() {
      try {
        localStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify([...state.selectedIds]));
      } catch (error) {
        // The basket remains usable for this session if browser storage is blocked or full.
      }
    }

    function restoreAnswerSpaceHeights() {
      try {
        const saved = localStorage.getItem(ANSWER_SPACE_STORAGE_KEY);
        if (saved === null) return;
        const parsed = JSON.parse(saved);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return;
        state.answerSpaceHeights = Object.fromEntries(
          Object.entries(parsed).filter(([, height]) => Number.isFinite(height) && height >= 56 && height <= 600)
        );
      } catch (error) {
        // Keep default answer-space sizes if browser storage is unavailable.
      }
    }

    function saveAnswerSpaceHeights() {
      try {
        localStorage.setItem(ANSWER_SPACE_STORAGE_KEY, JSON.stringify(state.answerSpaceHeights));
      } catch (error) {
        // Resizing remains available for the current page if storage is blocked or full.
      }
    }

    // Application State (Cold-start empty basket; featured papers live in 我的组卷 -> 平台精选)
    const state = {
      currentView: 'bank', // 'bank' | 'myPapers' | 'paper' | 'graph' | 'procedural'
      selectedIds: new Set(),
      myPapers: [],
      paperFolders: [],
      sharedPaperSession: null,
      activePaperId: null,
      paperTitle: '',
      paperSubtitle: '',
      answerSpaceHeights: {},
      sidebarGrade: '初一',
      sidebarSearch: '',
      chapterFilter: 'all',
      pedagogyFilter: 'all',
      typeFilter: 'all',
      diffFilter: 'all',
      searchKeyword: '',
      pageAnalysisExpanded: false,
      paperViewMode: 'student', // 'student' | 'teacher'
      paperOrderMode: 'added', // 'added' | 'type'
      isDoubleColumn: false,
      currentPage: 1,
      pageSize: 15,
      quizAnswers: {},
      quizSubmitted: false,
      quizStartTime: null,
      quizTimerInterval: null,
    };
    state.myPapers = restoreMyPapersFromStorage();
    state.paperFolders = restorePaperFoldersFromStorage();
    restoreBasketFromStorage();
    restoreAnswerSpaceHeights();
    restoreUiPreferences();
    if (state.activePaperId && !state.myPapers.some(p => p.id === state.activePaperId)) {
      state.activePaperId = null;
    }
    try {
      const lastView = localStorage.getItem(LAST_VIEW_STORAGE_KEY);
      if (lastView === 'bank' || lastView === 'paper' || lastView === 'myPapers' || lastView === 'graph' || lastView === 'procedural') state.currentView = lastView;
    } catch (error) {
      // Open the default question bank when browser storage is unavailable.
    }

    function getSelectedQuestions() {
      const byId = new Map(QUESTION_BANK.map(question => [question.id, question]));
      return [...state.selectedIds].map(id => byId.get(id)).filter(Boolean);
    }

    function _getNormQType(q) {
      if (typeof normalizeQuestionType === 'function') return normalizeQuestionType(q);
      if (!q) return 'calc';
      if (q.type === 'choice' || q.type === 'blank' || q.type === 'judge' || q.type === 'calc') return q.type;
      if (q.typeName === '单选题') return 'choice';
      if (q.typeName === '填空题') return 'blank';
      if (q.typeName === '判断题') return 'judge';
      return 'calc';
    }

    function moveSelectedQuestion(id, offset) {
      const orderedIds = [...state.selectedIds];
      const index = orderedIds.indexOf(id);
      if (index < 0) return;
      let targetIndex = -1;
      if (state.paperOrderMode === 'added') {
        targetIndex = index + offset;
        if (targetIndex < 0 || targetIndex >= orderedIds.length) return;
      } else {
        const questionById = new Map(QUESTION_BANK.map(question => [question.id, question]));
        const movingType = _getNormQType(questionById.get(id));
        if (!movingType) return;
        const sameTypePositions = orderedIds
          .map((questionId, position) => _getNormQType(questionById.get(questionId)) === movingType ? position : -1)
          .filter(position => position >= 0);
        const typePosition = sameTypePositions.indexOf(index);
        const targetTypePosition = typePosition + offset;
        if (targetTypePosition < 0 || targetTypePosition >= sameTypePositions.length) return;
        targetIndex = sameTypePositions[targetTypePosition];
      }
      [orderedIds[index], orderedIds[targetIndex]] = [orderedIds[targetIndex], orderedIds[index]];
      state.selectedIds = new Set(orderedIds);
      updateStats();
      renderBasketDrawer();
      if (state.currentView === 'paper') renderPaper();
    }

    function reorderSelectedQuestion(draggedId, targetId, placeAfter = false) {
      if (!draggedId || !targetId || draggedId === targetId) return;
      const orderedIds = [...state.selectedIds];
      const fromIdx = orderedIds.indexOf(draggedId);
      if (fromIdx < 0) return;
      orderedIds.splice(fromIdx, 1);
      const toIdx = orderedIds.indexOf(targetId);
      if (toIdx < 0) return;
      orderedIds.splice(placeAfter ? toIdx + 1 : toIdx, 0, draggedId);
      state.selectedIds = new Set(orderedIds);
      updateStats();
      renderBasketDrawer();
      if (state.currentView === 'paper') renderPaper();
    }

    function replaceSelectedQuestion(oldId, newId) {
      if (!oldId || !newId || oldId === newId) return null;
      const prevIds = [...state.selectedIds];
      const idx = prevIds.indexOf(oldId);
      if (idx < 0) return null;
      const nextIds = prevIds.filter(id => id !== newId);
      const targetIdx = nextIds.indexOf(oldId);
      if (targetIdx < 0) return null;
      nextIds[targetIdx] = newId;
      state.selectedIds = new Set(nextIds);
      updateStats();
      renderBasketDrawer();
      if (typeof syncQuestionCardCartDom === 'function') {
        syncQuestionCardCartDom(oldId);
        syncQuestionCardCartDom(newId);
      }
      if (state.currentView === 'paper') renderPaper();
      return prevIds;
    }

    // Helper: Toast notification
