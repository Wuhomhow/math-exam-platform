    // Ensure every choice question option carries an A./B./C./D. prefix across all views & exports.
    function normalizeMissingOptionLetters(bank) {
      const list = Array.isArray(bank) ? bank : window.QUESTION_BANK;
      if (!Array.isArray(list)) return;
      const prefixRe = /^\s*(?:<[^>]+>\s*)*[A-H]\s*[.．、:：)）]/;
      list.forEach(q => {
        if (!q || !Array.isArray(q.options) || q.options.length === 0) return;
        q.options = q.options.map((opt, idx) => {
          const text = String(opt == null ? '' : opt);
          if (prefixRe.test(text)) return text;
          const letter = String.fromCharCode(65 + idx);
          return `${letter}. ${text.trim()}`;
        });
      });
    }
    window.normalizeMissingOptionLetters = normalizeMissingOptionLetters;
    normalizeMissingOptionLetters();

    // Build a unified grade -> semester -> imported-topic navigation from question data.
    function escapeNavText(value) {
      return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    }

    const PHYSICS_CHAPTER_TITLE_RE = /机械运动|声现象|物态变化|光现象|透镜|质量与密度|运动和力|压强|浮力|功和机械能|简单机械|内能|电流和电路|电压[·•\s]*电阻|欧姆定律|电功率|生活用电|电与磁|电磁波|信息的传递|能源与可持续发展/;

    function inferAcademicLocation(chapter) {
      const value = String(chapter || '').trim();

      const m = value.match(/^(六年级|小学六年级|初一|初二|初三|高一|高二|高三|七年级|八年级|九年级)\s*(上册|下册|全一册)?\s*(.*)$/);
      if (m) {
        const gradeMap = { '小学六年级': '六年级', '七年级': '初一', '八年级': '初二', '九年级': '初三' };
        return {
          grade: gradeMap[m[1]] || m[1],
          semester: m[2] || '上册',
          label: (m[3] || value).trim()
        };
      }

      const isPhyCtx = (typeof isPhysicsSubject === 'function' && isPhysicsSubject()) || PHYSICS_CHAPTER_TITLE_RE.test(value);
      if (isPhyCtx) {
        if (/^[1-6]\./.test(value) || /^第[一二三四五六]章/.test(value)) {
          return { grade: '初二', semester: '上册', label: value };
        }
        if (/^(?:7|8|9|10|11|12)\./.test(value) || /^第(?:七|八|九|十|十一|十二)章/.test(value)) {
          return { grade: '初二', semester: '下册', label: value };
        }
        if (/^(?:1[3-9]|2[0-2])\./.test(value) || /^第(?:十[三四五六七八九]|二十[一二]?)章/.test(value)) {
          return { grade: '初三', semester: '全一册', label: value };
        }
      }

      if (/^(13|14|15|16|17|18)\./.test(value) || /^第十[三四五六七八]章/.test(value)) {
        return { grade: '初二', semester: '上册', label: value };
      }
      if (/^(19|20|21|22|23|24)\./.test(value) || /^(第十九章|第二十[一二三四]?章)/.test(value)) {
        return { grade: '初二', semester: '下册', label: value };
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
        '初三': { '上册': 'bg-purple-50/80 text-purple-700 border border-purple-200/70', '下册': 'bg-purple-50/80 text-purple-700 border border-purple-200/70', '全一册': 'bg-purple-50/80 text-purple-700 border border-purple-200/70' },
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

    function getUnifiedChapterDisplayLabel(questionOrChapter) {
      const q = (questionOrChapter && typeof questionOrChapter === 'object') ? questionOrChapter : null;
      const rawChapter = q ? q.chapter : questionOrChapter;
      if (q && q.id && window.GraphData && typeof window.GraphData.getPrimaryKnowledgeNode === 'function') {
        if (!window.GraphData.initialized && typeof window.GraphData.init === 'function') {
          window.GraphData.init();
        }
        let cur = window.GraphData.getPrimaryKnowledgeNode(q.id);
        let guard = 0;
        while (cur && cur.level > 2 && cur.parentId && guard++ < 6) {
          cur = window.GraphData.nodeMap ? window.GraphData.nodeMap.get(cur.parentId) : null;
        }
        if (cur && cur.level === 2 && cur.name) {
          return String(cur.name).replace(/\s*综合与实践$/, '').trim() || cur.name;
        }
      }
      const loc = inferAcademicLocation(rawChapter);
      const grouped = loc && loc.grade ? getChapterGroup(loc.grade, rawChapter) : null;
      return grouped || getChapterDisplayLabel(rawChapter);
    }
    window.getUnifiedChapterDisplayLabel = getUnifiedChapterDisplayLabel;

    const FINISHED_PAPER_CHAPTERS = new Set([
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
    window.CUSTOM_FINISHED_PAPERS = [];

    function getCustomPaperById(id) {
      return (window.CUSTOM_FINISHED_PAPERS || []).find(p => p.id === id);
    }

    function getChapterGroup(grade, chapter) {
      const ch = String(chapter || '').trim();
      const isPhyCtx = (typeof isPhysicsSubject === 'function' && isPhysicsSubject()) || PHYSICS_CHAPTER_TITLE_RE.test(ch);
      if (isPhyCtx) {
        const phyMap = [
          [/^1\.|第一章|机械运动/, '第一章 机械运动'],
          [/^2\.|第二章|声现象/, '第二章 声现象'],
          [/^3\.|第三章|物态变化/, '第三章 物态变化'],
          [/^4\.|第四章|光现象/, '第四章 光现象'],
          [/^5\.|第五章|透镜/, '第五章 透镜及其应用'],
          [/^6\.|第六章|质量与密度/, '第六章 质量与密度'],
          [/^7\.|第七章(?!.*运动)/, '第七章 力'],
          [/^8\.|第八章|运动和力/, '第八章 运动和力'],
          [/^9\.|第九章|压强/, '第九章 压强'],
          [/^10\.|第十章|浮力/, '第十章 浮力'],
          [/^11\.|第十一章|功和机械能/, '第十一章 功和机械能'],
          [/^12\.|第十二章|简单机械/, '第十二章 简单机械'],
          [/^13\.|第十三章|内能(?!的利用)/, '第十三章 内能'],
          [/^14\.|第十四章|内能的利用/, '第十四章 内能的利用'],
          [/^15\.|第十五章|电流和电路/, '第十五章 电流和电路'],
          [/^16\.|第十六章|电压\s*电阻/, '第十六章 电压 电阻'],
          [/^17\.|第十七章|欧姆定律/, '第十七章 欧姆定律'],
          [/^18\.|第十八章|电功率/, '第十八章 电功率'],
          [/^19\.|第十九章|生活用电/, '第十九章 生活用电'],
          [/^20\.|第二十章|电与磁/, '第二十章 电与磁'],
          [/^21\.|第二十一章|电磁波|信息的传递/, '第二十一章 电磁波及其应用'],
          [/^22\.|第二十二章|能源与可持续发展/, '第二十二章 能源与可持续发展']
        ];
        for (const [re, name] of phyMap) {
          if (re.test(ch)) return name;
        }
        return null;
      }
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
          label.startsWith('5.') ||
          label.includes('第五章') ||
          label.includes('第5单元') ||
          label.includes('百分数')
        ) {
          return '第五章 百分数';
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
        if (ch.startsWith('10.') || ch.includes('第十章')) return '第十章 二元一次方程组';
        if (ch.startsWith('11.') || ch.includes('第十一章')) return '第十一章 不等式与不等式组';
        if (ch.startsWith('12.') || ch.includes('第十二章')) return '第十二章 数据的收集、整理与描述';
      } else if (grade === '初二') {
        if (ch.startsWith('13.') || ch.includes('第十三')) return '第十三章 三角形';
        if (ch.startsWith('14.') || ch.includes('第十四')) return '第十四章 全等三角形';
        if (ch.startsWith('15.') || ch.includes('第十五')) return '第十五章 轴对称';
        if (ch.startsWith('16.') || ch.includes('第十六')) return '第十六章 整式的乘法';
        if (ch.startsWith('17.') || ch.includes('第十七')) return '第十七章 因式分解';
        if (ch.startsWith('18.') || ch.includes('第十八')) return '第十八章 分式';
        if (ch.startsWith('19.') || ch.includes('第十九')) return '第十九章 二次根式';
        if (ch.startsWith('20.') || ch.includes('第二十章')) return '第二十章 勾股定理';
        if (ch.startsWith('21.') || ch.includes('第二十一章')) return '第二十一章 四边形';
        if (ch.startsWith('22.') || ch.includes('第二十二章')) return '第二十二章 函数';
        if (ch.startsWith('23.') || ch.includes('第二十三章')) return '第二十三章 一次函数';
        if (ch.startsWith('24.') || ch.includes('第二十四章')) return '第二十四章 数据的分析';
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
      const semesterOrder = ['上册', '下册', '全一册', '未分类'];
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

      const isPhyNav = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
      if (window.GraphData && typeof window.GraphData.init === 'function') {
        const needForceInit = !window.GraphData.initialized
          || ((window.GraphData.allNodes || []).length === 0 && Array.isArray(window.KNOWLEDGE_NODES) && window.KNOWLEDGE_NODES.length > 0)
          || (window.GraphData.knowledgeByQuestion && window.GraphData.knowledgeByQuestion.size === 0
              && Array.isArray(window.QUESTION_KNOWLEDGE) && window.QUESTION_KNOWLEDGE.length > 0
              && Array.isArray(window.QUESTION_BANK) && window.QUESTION_BANK.length > 0);
        if (needForceInit) {
          window.GraphData.init(true);
        }
      }
      const hasMappedQuestions = Boolean(window.GraphData && window.GraphData.knowledgeByQuestion && window.GraphData.knowledgeByQuestion.size > 0);
      const bootstrapNavIndex = (!isPhyNav && window.__MATH_BOOTSTRAP_META__ && window.__MATH_BOOTSTRAP_META__.navIndex
        && ((window.__MATH_BOOTSTRAP_MODE__ && !window.__MATH_FULL_BANK_LOADED__) || !hasMappedQuestions))
        ? window.__MATH_BOOTSTRAP_META__.navIndex
        : null;

      const procQuestionIdSet = new Set();
      (Array.isArray(window.QUESTION_PROCEDURES) ? window.QUESTION_PROCEDURES : []).forEach(r => {
        if (r && r.questionId) procQuestionIdSet.add(r.questionId);
      });

      if (window.GraphData) {
        const l2Nodes = (window.GraphData.allNodes || []).filter(n => n.level === 2);
        l2Nodes.forEach((mod, modIdx) => {
          const rawGrade = Array.isArray(mod.grade) && mod.grade.length ? mod.grade[0] : '其他年级';
          const navGrade = graphGradeToNav[rawGrade] || rawGrade;
          const sem = (Array.isArray(mod.semester) && mod.semester.length ? mod.semester[0] : '上册') || '上册';
          const kps = window.GraphData.getChildren(mod.id)
            .map(kp => {
              if (bootstrapNavIndex && bootstrapNavIndex.kp) {
                const stat = bootstrapNavIndex.kp[kp.id];
                const cnt = Array.isArray(stat) ? stat[0] : 0;
                const hasProc = Array.isArray(stat) ? Boolean(stat[1]) : false;
                return { node: kp, count: cnt, questions: [], hasProcedural: hasProc };
              }
              const qs = window.GraphData.getPrimaryQuestionsForNode(kp.id, true);
              const hasProcedural = qs.some(q => procQuestionIdSet.has(q.id))
                || Boolean(window.__MATH_BOOTSTRAP_META__?.navIndex?.kp?.[kp.id]?.[1]);
              return { node: kp, count: qs.length, questions: qs, hasProcedural };
            })
            .filter(item => item.count > 0);
          if (kps.length === 0) return;

          const gradeEntry = ensureGradeEntry(navGrade);
          if (!gradeEntry.semesters.has(sem)) {
            gradeEntry.semesters.set(sem, { chapters: new Map(), uniqueIds: new Set(), semKey: `${navGrade}|${sem}` });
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
            const effectiveChapCount = (bootstrapNavIndex && bootstrapNavIndex.chap && bootstrapNavIndex.chap[chEntry.groupKey])
              ? bootstrapNavIndex.chap[chEntry.groupKey]
              : chEntry.uniqueIds.size;
            chEntry.displayCount = effectiveChapCount;
            window._bankChapterGroupMap.set(chEntry.groupKey, {
              key: chEntry.groupKey,
              grade: chEntry.grade,
              semester: chEntry.semester,
              title: chEntry.title,
              kpIds: [...chEntry.kpIdSet],
              questions: [...chEntry.questionMap.values()],
              count: effectiveChapCount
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
                  <button type="button" class="chapter-tree-btn nav-chapter-select-btn ${isGroupActive ? 'is-active' : ''}" data-chapter="${escapeNavText(ch.groupKey)}" title="点击筛选「${escapeNavText(ch.title)}」整章共 ${ch.displayCount ?? ch.uniqueIds.size} 题">
                    <span class="truncate">${escapeNavText(ch.title)}</span>
                    <span class="nav-chapter-group-badge">${ch.displayCount ?? ch.uniqueIds.size} 题</span>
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
            const effectiveSemCount = (bootstrapNavIndex && bootstrapNavIndex.sem && semEntry.semKey && bootstrapNavIndex.sem[semEntry.semKey])
              ? bootstrapNavIndex.sem[semEntry.semKey]
              : semEntry.uniqueIds.size;
            semesterBlocks.push(`
              <div class="mb-3 last:mb-0">
                <div class="nav-semester-label"><span>${semHeader}</span><span>${effectiveSemCount} 题</span></div>
                <div class="space-y-1.5">${chapterCards.join('')}</div>
              </div>
            `);
          }
        });

        return semesterBlocks.join('');
      }).filter(Boolean);

      if (totalRenderedChapters === 0) {
        if (window.__MATH_BOOTSTRAP_MODE__ && !window.__MATH_FULL_BANK_LOADED__ && !searchKw) {
          container.innerHTML = `
            <div class="py-4 space-y-2" aria-hidden="true">
              <div class="skeleton-block h-7 w-full rounded-lg"></div>
              <div class="skeleton-block h-7 w-11/12 rounded-lg"></div>
              <div class="skeleton-block h-7 w-5/6 rounded-lg"></div>
              <div class="pt-1 text-center text-[11px] text-[#86868B]">正在同步完整章节目录…</div>
            </div>
          `;
          return;
        }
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
    const PHYSICS_BASKET_STORAGE_KEY = 'mathQuestionBank:physicsSelectedIds:v1';
    const PHYSICS_UI_PREFS_STORAGE_KEY = 'mathQuestionBank:physicsUiPreferences:v1';
    const ENGLISH_BASKET_STORAGE_KEY = 'mathQuestionBank:englishSelectedIds:v1';
    const ENGLISH_UI_PREFS_STORAGE_KEY = 'mathQuestionBank:englishUiPreferences:v1';
    const ANSWER_SPACE_STORAGE_KEY = 'mathQuestionBank:answerSpaceHeights:v1';
    const LAST_VIEW_STORAGE_KEY = 'mathQuestionBank:lastView:v1';
    const UI_PREFS_STORAGE_KEY = 'mathQuestionBank:uiPreferences:v2';
    const MY_PAPERS_STORAGE_KEY = 'mathQuestionBank:myPapers:v1';
    const MY_FOLDERS_STORAGE_KEY = 'mathQuestionBank:myPaperFolders:v1';
    const AB_ACTIVE_CONFIG_STORAGE_KEY = 'mathQuestionBank:activeAbConfig:v1';

    // Lightweight metadata index of curated A/B spaced dual papers so "平台精选" renders them instantly on cold start
    window.AB_FEATURED_PAPERS_META = [
      {
        id: 'featured_ab_g7_5_1_2',
        paperType: 'ab_spaced',
        subject: 'math',
        sourceType: 'featured',
        sectionId: 'g7_c5_s1',
        sectionCode: '5.1.2',
        grade: '初一',
        semester: '上册',
        title: '七年级 5.1.2 等式的性质 · A/B 间隔双卷',
        subtitle: 'A 卷新授立模（10 题） + B 卷隔日混练与拓展（8 题）',
        tags: ['平台精选', 'A/B 间隔双卷', '新授+巩固', '同步学案'],
        sheetACount: 10,
        sheetBCount: 8,
        questionIds: [
          'ch5_1_2_g_q3', 'ch5_1_2_b_q14', 'ch5_1_2_b_q6', 'ch5_1_2_b_q9',
          'ch5_1_2_q13', 'ch5_1_2_b_q13', 'ch5_1_2_b_q1', 'ch5_1_2_b_q15', 'ch5_1_2_g_q14',
          'ch5_1_2_q1', 'ch5_1_2_q8', 'ch5_1_2_t_q6', 'ch5_1_2_q4', 'ch5_1_2_g_q13',
          'ch5_1_2_b_q12', 'ch5_1_2_g_q15', 'ch5_1_2_t_q12'
        ]
      },
      {
        id: 'featured_ab_g7_5_2_2',
        paperType: 'ab_spaced',
        subject: 'math',
        sourceType: 'featured',
        sectionId: 'g7_c5_s2',
        sectionCode: '5.2',
        grade: '初一',
        semester: '上册',
        title: '七年级 5.2 含括号的一元一次方程 · A/B 间隔双卷',
        subtitle: 'A 卷双路径立模（10 题） + B 卷隔日混练与拓展（8 题）',
        tags: ['平台精选', 'A/B 间隔双卷', '新授+巩固', '同步学案'],
        sheetACount: 10,
        sheetBCount: 8,
        questionIds: [
          'ch5_2_l2_b_q1', 'ch5_2_l2_b_q12', 'ch5_2_2_q12', 'ch5_2_l2_g_q1', 'ch5_2_l2_b_q13',
          'ch5_2_l2_b_q9', 'ch5_2_l2_b_q11', 'ch5_2_l2_b_q6', 'ch5_2_l2_b_q3', 'ch5_2_l2_b_q14',
          'ch5_2_l2_t_q2', 'ch5_2_2_q1', 'ch5_2_2_q6', 'ch5_2_l2_t_q9', 'ch5_2_2_q4',
          'ch5_2_2_q2', 'ch5_2_2_q5', 'ch5_2_l2_t_q15'
        ]
      },
      {
        id: 'featured_ab_g7_5_3',
        paperType: 'ab_spaced',
        subject: 'math',
        sourceType: 'featured',
        sectionId: 'g7_c5_s3',
        sectionCode: '5.3',
        grade: '初一',
        semester: '上册',
        title: '七年级 5.3 实际问题与一元一次方程 · A/B 间隔双卷',
        subtitle: 'A 卷三类建模立模（10 题） + B 卷隔日混练与拓展（9 题）',
        tags: ['平台精选', 'A/B 间隔双卷', '新授+巩固', '同步学案'],
        sheetACount: 10,
        sheetBCount: 9,
        questionIds: [
          'ch5_3_l1_b_q10', 'ch5_3_l1_b_q11', 'ch5_3_l1_b_q3', 'ch5_3_l1_b_q4',
          'ch5_3_l2_b_q1', 'ch5_3_l2_b_q5', 'ch5_3_l2_g_q4',
          'ch5_3_l3_b_q1', 'ch5_3_l3_b_q13', 'ch5_3_l3_b_q6',
          'ch5_3_l1_b_q9', 'ch5_3_l2_b_q3', 'ch3_1_1_b_q7', 'ch5_3_l3_b_q7', 'ch5_3_l4_g_q1', 'ch5_3_l1_g_q5',
          'ch5_3_l2_g_q13', 'ch5_3_l2_t_q15', 'ch5_3_l3_g_q10'
        ]
      },
      {
        id: 'featured_ab_g9_30_1_2',
        paperType: 'ab_spaced',
        subject: 'math',
        sourceType: 'featured',
        sectionId: 'g9_c30_s1_2',
        sectionCode: '30.1.2',
        grade: '初三',
        semester: '上册',
        title: '九年级 30.1.2 切线的性质 · A/B 间隔双卷',
        subtitle: 'A 卷连半径双路径（10 题） + B 卷隔日混练与拓展（8 题）',
        tags: ['平台精选', 'A/B 间隔双卷', '新授+巩固', '同步学案'],
        sheetACount: 10,
        sheetBCount: 8,
        questionIds: [
          'ch30_1_2_l1_g_q14', 'ch30_1_2_l1_b_q2', 'ch30_1_2_l1_b_q13', 'ch30_1_2_l1_b_q4', 'ch30_1_2_l1_b_q5',
          'ch30_1_2_l1_b_q3', 'ch30_1_2_l1_b_q6', 'ch30_1_2_l1_g_q5', 'ch30_1_2_l1_g_q2', 'ch30_1_2_l1_t_q5',
          'ch30_1_2_l1_t_q14', 'ch30_1_2_l1_b_q14', 'ch30_1_2_l1_t_q4', 'ch30_1_2_l1_t_q3', 'ch30_1_2_l1_t_q6',
          'ch30_1_2_l1_t_q13', 'ch30_1_2_l1_g_q13', 'ch30_1_2_l1_g_q6'
        ]
      },
      {
        id: 'featured_ab_g9_30_1_2_judge',
        paperType: 'ab_spaced',
        subject: 'math',
        sourceType: 'featured',
        sectionId: 'g9_c30_s1_2',
        sectionCode: '30.1.2',
        grade: '初三',
        semester: '上册',
        title: '九年级 30.1.2 切线的判定 · A/B 间隔双卷',
        subtitle: 'A 卷两种判定立模（10 题） + B 卷隔日混练与拓展（8 题）',
        tags: ['平台精选', 'A/B 间隔双卷', '新授+巩固', '同步学案'],
        sheetACount: 10,
        sheetBCount: 8,
        questionIds: [
          'ch30_1_2_l1_b_q12', 'ch30_1_2_l1_b_q15', 'ch30_1_2_l1_t_q15', 'ch30_1_2_l1_g_q11', 'ch30_1_2_l1_t_q12',
          'ch30_1_1_g_q7', 'ch30_1_1_g_q3', 'ch30_1_2_l1_g_q15', 'ch30_1_2_l1_b_q1', 'ch30_1_2_l1_b_q9',
          'ch30_1_2_l1_t_q1', 'ch30_1_2_l1_b_q8', 'ch30_1_1_g_q13', 'ch30_1_2_l1_b_q7', 'ch30_1_2_l1_t_q8',
          'ch30_1_2_l1_g_q9', 'ch30_1_2_l1_g_q12', 'ch30_1_2_l1_t_q11'
        ]
      },
      {
        id: 'featured_ab_g9_30_2',
        paperType: 'ab_spaced',
        subject: 'math',
        sourceType: 'featured',
        sectionId: 'g9_c30_s2',
        sectionCode: '30.2',
        grade: '初三',
        semester: '上册',
        title: '九年级 30.2 三角形的内切圆 · A/B 间隔双卷',
        subtitle: 'A 卷半径与内心求角（10 题） + B 卷隔日混练与拓展（9 题）',
        tags: ['平台精选', 'A/B 间隔双卷', '新授+巩固', '同步学案'],
        sheetACount: 10,
        sheetBCount: 9,
        questionIds: [
          'ch30_2_b_q4', 'ch30_2_b_q8', 'ch30_2_g_q5', 'ch30_2_b_q7',
          'ch30_2_b_q1', 'ch30_2_b_q6', 'ch30_2_g_q2',
          'ch30_2_b_q9', 'ch30_2_b_q12', 'ch30_2_b_q13',
          'ch30_2_g_q3', 'ch30_2_b_q3', 'ch30_1_2_l2_b_q6', 'ch30_2_b_q2', 'ch30_2_b_q11', 'ch30_2_b_q5',
          'ch30_2_b_q10', 'ch30_2_b_q14', 'ch30_2_b_q15'
        ]
      }
    ];

    function extractQuestionIdsFromAbConfig(abConfig) {
      if (!abConfig || !abConfig.sheets) return [];
      const seen = new Set();
      const out = [];
      ['A', 'B'].forEach(sheetKey => {
        const sheet = abConfig.sheets[sheetKey];
        if (!sheet || !Array.isArray(sheet.parts)) return;
        sheet.parts.forEach(part => {
          (part.items || []).forEach(it => {
            const qid = it && typeof it.questionId === 'string' ? it.questionId.trim() : '';
            if (qid && !seen.has(qid)) {
              seen.add(qid);
              out.push(qid);
            }
          });
        });
      });
      return out;
    }
    window.extractQuestionIdsFromAbConfig = extractQuestionIdsFromAbConfig;

    function countAbConfigSlots(abConfig) {
      if (!abConfig || !abConfig.sheets) return { countA: 0, countB: 0, total: 0 };
      const countSheet = (sk) => ((abConfig.sheets[sk] && abConfig.sheets[sk].parts) || [])
        .reduce((sum, p) => sum + ((p && Array.isArray(p.items)) ? p.items.length : 0), 0);
      const countA = countSheet('A');
      const countB = countSheet('B');
      return { countA, countB, total: countA + countB };
    }
    window.countAbConfigSlots = countAbConfigSlots;

    function getAbCuratedFeaturedPapers() {
      const fullList = Array.isArray(window.AB_SPACED_CURATED_PAPERS) ? window.AB_SPACED_CURATED_PAPERS : [];
      const fullMap = new Map(fullList.map(p => [p.id, p]));
      const metaList = Array.isArray(window.AB_FEATURED_PAPERS_META) ? window.AB_FEATURED_PAPERS_META : [];
      const merged = metaList.map(m => fullMap.get(m.id) ? { ...m, ...fullMap.get(m.id) } : m);
      fullList.forEach(p => {
        if (!merged.some(m => m.id === p.id)) merged.push(p);
      });
      return merged;
    }
    window.getAbCuratedFeaturedPapers = getAbCuratedFeaturedPapers;

    // Lightweight metadata index of the 8 Guangdong famous English exam papers
    // so "平台精选卷" can display them immediately without eagerly loading the 2.8MB English bank.
    window.ENGLISH_FAMOUS_PAPERS_META = [
      {
        id: 'paper_hy_gm_7a',
        title: '广东河源市源城区光明学校2026-2027学年第一学期第一次学情调研七年级英语试题',
        shortTitle: '河源光明学校 2026-2027 七上第一次学情调研',
        school: '河源市源城区光明学校', city: '河源市', year: '2026-2027学年',
        grade: '初一', gradeLabel: '七年级', semester: '上册', fullSemester: '七年级上册',
        paperType: '月考', subject: 'english',
        itemIds: ['paper_hy_gm_7a_1','paper_hy_gm_7a_2','paper_hy_gm_7a_3','paper_hy_gm_7a_4','paper_hy_gm_7a_5','paper_hy_gm_7a_6','paper_hy_gm_7a_7','paper_hy_gm_7a_8']
      },
      {
        id: 'paper_zh_wy_8a',
        title: '广东珠海市文园中学（集团）2026-2027年度第一学期阶段学情自测八年级英语试卷',
        shortTitle: '珠海文园中学 2026-2027 八上阶段学情自测',
        school: '珠海市文园中学（集团）', city: '珠海市', year: '2026-2027学年',
        grade: '初二', gradeLabel: '八年级', semester: '上册', fullSemester: '八年级上册',
        paperType: '阶段检测', subject: 'english',
        itemIds: ['paper_zh_wy_8a_1','paper_zh_wy_8a_2','paper_zh_wy_8a_3','paper_zh_wy_8a_4','paper_zh_wy_8a_5','paper_zh_wy_8a_6','paper_zh_wy_8a_7','paper_zh_wy_8a_8','paper_zh_wy_8a_9']
      },
      {
        id: 'paper_st_lh_8a',
        title: '广东汕头市龙湖实验中学2026-2027学年上学期阶段质量检测卷初二英语',
        shortTitle: '汕头龙湖实验中学 2026-2027 八上阶段质量检测',
        school: '汕头市龙湖实验中学', city: '汕头市', year: '2026-2027学年',
        grade: '初二', gradeLabel: '八年级', semester: '上册', fullSemester: '八年级上册',
        paperType: '阶段检测', subject: 'english',
        itemIds: ['paper_st_lh_8a_1','paper_st_lh_8a_2','paper_st_lh_8a_3','paper_st_lh_8a_4','paper_st_lh_8a_5','paper_st_lh_8a_6','paper_st_lh_8a_7']
      },
      {
        id: 'paper_zh_jz_8a',
        title: '广东珠海市九洲中学教育集团2026-2027学年第一学期阶段学情自测八年级英语试卷',
        shortTitle: '珠海九洲中学 2026-2027 八上阶段学情自测',
        school: '珠海市九洲中学教育集团', city: '珠海市', year: '2026-2027学年',
        grade: '初二', gradeLabel: '八年级', semester: '上册', fullSemester: '八年级上册',
        paperType: '阶段检测', subject: 'english',
        itemIds: ['paper_zh_jz_8a_1','paper_zh_jz_8a_2','paper_zh_jz_8a_3','paper_zh_jz_8a_4','paper_zh_jz_8a_5','paper_zh_jz_8a_6','paper_zh_jz_8a_7','paper_zh_jz_8a_8']
      },
      {
        id: 'paper_dg_hm_8a',
        title: '广东东莞市虎门第三中学等校2026-2027学年第一学期阶段学情质量自查八年级英语科目',
        shortTitle: '东莞虎门三中等校 2026-2027 八上阶段质量自查',
        school: '东莞市虎门第三中学等校', city: '东莞市', year: '2026-2027学年',
        grade: '初二', gradeLabel: '八年级', semester: '上册', fullSemester: '八年级上册',
        paperType: '阶段检测', subject: 'english',
        itemIds: ['paper_dg_hm_8a_1','paper_dg_hm_8a_2','paper_dg_hm_8a_3','paper_dg_hm_8a_4','paper_dg_hm_8a_5','paper_dg_hm_8a_6','paper_dg_hm_8a_7','paper_dg_hm_8a_8']
      },
      {
        id: 'paper_dg_zx_8a',
        title: '广东东莞市竹溪中学2026-2027学年第一学期八年级英语阶段学情自测',
        shortTitle: '东莞竹溪中学 2026-2027 八上阶段学情自测',
        school: '东莞市竹溪中学', city: '东莞市', year: '2026-2027学年',
        grade: '初二', gradeLabel: '八年级', semester: '上册', fullSemester: '八年级上册',
        paperType: '阶段检测', subject: 'english',
        itemIds: ['paper_dg_zx_8a_1','paper_dg_zx_8a_2','paper_dg_zx_8a_3','paper_dg_zx_8a_4','paper_dg_zx_8a_5','paper_dg_zx_8a_6','paper_dg_zx_8a_7','paper_dg_zx_8a_8']
      },
      {
        id: 'paper_jm_gk_9a',
        title: '广东省江门市港口中学2026-2027学年九年级上学期第一次月考英语试题',
        shortTitle: '江门港口中学 2026-2027 九上第一次月考',
        school: '江门市港口中学', city: '江门市', year: '2026-2027学年',
        grade: '初三', gradeLabel: '九年级', semester: '上册', fullSemester: '九年级上册',
        paperType: '月考', subject: 'english',
        itemIds: ['paper_jm_gk_9a_1','paper_jm_gk_9a_2','paper_jm_gk_9a_3','paper_jm_gk_9a_4','paper_jm_gk_9a_5','paper_jm_gk_9a_6','paper_jm_gk_9a_7','paper_jm_gk_9a_8']
      }
    ];

    function getEnglishFamousPapers() {
      if (Array.isArray(window.ENGLISH_FAMOUS_PAPERS) && window.ENGLISH_FAMOUS_PAPERS.length > 0) {
        return window.ENGLISH_FAMOUS_PAPERS;
      }
      return window.ENGLISH_FAMOUS_PAPERS_META || [];
    }
    window.getEnglishFamousPapers = getEnglishFamousPapers;

    function getAllFeaturedPapers() {
      const result = [];
      const seenIds = new Set();

      // 0. A/B 间隔双卷教研精编示范卷 (AB_SPACED_CURATED_PAPERS - 数学)
      getAbCuratedFeaturedPapers().forEach((p, idx) => {
        const fid = p.id;
        if (!fid || seenIds.has(fid)) return;
        seenIds.add(fid);
        const qIds = p.abConfig
          ? extractQuestionIdsFromAbConfig(p.abConfig)
          : (Array.isArray(p.questionIds) ? p.questionIds.slice() : []);
        const counts = p.abConfig
          ? countAbConfigSlots(p.abConfig)
          : { countA: p.sheetACount || 0, countB: p.sheetBCount || 0 };
        result.push({
          id: fid,
          subject: 'math',
          paperType: 'ab_spaced',
          sourceType: 'featured',
          sectionId: p.sectionId || '',
          sectionCode: p.sectionCode || '',
          title: p.title,
          subtitle: p.subtitle || `${p.grade || '初一'}${p.semester || '上册'} · A/B 间隔双卷`,
          grade: p.grade || '初一',
          semester: p.semester || '上册',
          tags: Array.isArray(p.tags) ? p.tags.slice() : ['平台精选', 'A/B 间隔双卷'],
          questionIds: qIds,
          sheetACount: counts.countA,
          sheetBCount: counts.countB,
          abConfig: p.abConfig || null,
          paperOrderMode: 'added',
          paperViewMode: 'student',
          isDoubleColumn: false,
          answerSpaceHeights: {},
          order: -20 + idx
        });
      });

      // 1. 内置索引型成品卷 (CUSTOM_FINISHED_PAPERS - 数学)
      (window.CUSTOM_FINISHED_PAPERS || []).forEach((p, idx) => {
        const fid = `featured_custom_${p.id}`;
        if (seenIds.has(fid)) return;
        seenIds.add(fid);
        result.push({
          id: fid,
          subject: 'math',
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

      // 2. 题库章节型成品卷 (FINISHED_PAPER_CHAPTERS - 数学)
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
            subject: 'math',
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

      // 3. 广东英语名校真题卷 (ENGLISH_FAMOUS_PAPERS - 英语)
      getEnglishFamousPapers().forEach((p, idx) => {
        const fid = p.id;
        if (seenIds.has(fid)) return;
        seenIds.add(fid);
        result.push({
          id: fid,
          subject: 'english',
          sourceType: 'featured',
          title: p.title,
          shortTitle: p.shortTitle || p.title,
          subtitle: `${p.city || ''}${p.school ? ' · ' + p.school : ''} · ${p.year || ''}`.replace(/^ · | · $/g, ''),
          school: p.school || '',
          city: p.city || '',
          year: p.year || '',
          paperType: p.paperType || '真题卷',
          grade: p.grade || '初一',
          semester: p.semester || '上册',
          tags: ['平台精选', '名校真题', p.paperType || '阶段检测', p.city || '广东'].filter(Boolean),
          questionIds: Array.isArray(p.itemIds) ? p.itemIds.slice() : [],
          paperOrderMode: 'type',
          paperViewMode: 'student',
          isDoubleColumn: false,
          answerSpaceHeights: {},
          order: 300 + idx
        });
      });

      // 4. 初中物理平台精选示范卷 (PHYSICS_FEATURED_PAPERS - 物理)
      const physicsFeaturedDemos = [
        {
          id: 'featured_phy_g8_optics_mech',
          subject: 'physics',
          sourceType: 'featured',
          title: '八年级物理 · 声光热与力学核心专题示范卷',
          subtitle: '初二全学年 · 覆盖单选/填空/作图/实验探究/综合能力题',
          grade: '初二',
          semester: '下册',
          tags: ['平台精选', '物理示范', '广东中考题型'],
          questionIds: [
            'phy_g8a_c1_choice_01',
            'phy_g8a_c2_choice_01',
            'phy_g8a_c3_choice_01',
            'phy_g8a_c4_blank_01',
            'phy_g8a_c6_blank_01',
            'phy_g8a_c5_draw_01',
            'phy_g8b_c12_draw_01',
            'phy_g8b_c10_exp_01',
            'phy_g8b_c12_comp_01'
          ],
          paperOrderMode: 'type',
          paperViewMode: 'student',
          isDoubleColumn: false,
          answerSpaceHeights: {},
          order: 400
        },
        {
          id: 'featured_phy_g9_electricity_std',
          subject: 'physics',
          sourceType: 'featured',
          title: '九年级物理 · 欧姆定律与电学综合达标卷',
          subtitle: '初三全一册 · 广东中考六大题型标准示范',
          grade: '初三',
          semester: '全一册',
          tags: ['平台精选', '电学专题', '广东中考题型'],
          questionIds: [
            'phy_g9_c13_choice_01',
            'phy_g9_c20_choice_01',
            'phy_g9_c21_choice_01',
            'phy_g9_c17_blank_01',
            'phy_g9_c17_exp_01',
            'phy_g9_c17_calc_01',
            'phy_g9_c17_calc_02',
            'phy_g9_c17_calc_03',
            'phy_g9_c18_comp_01'
          ],
          paperOrderMode: 'type',
          paperViewMode: 'student',
          isDoubleColumn: false,
          answerSpaceHeights: {},
          order: 401
        }
      ];
      physicsFeaturedDemos.forEach(p => {
        if (seenIds.has(p.id)) return;
        seenIds.add(p.id);
        result.push(p);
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
        return parsed
          .filter(p => p && typeof p === 'object' && typeof p.id === 'string' && Array.isArray(p.questionIds))
          .map(p => ({ ...p, subject: p.subject === 'english' ? 'english' : (p.subject === 'physics' ? 'physics' : 'math') }));
      } catch (error) {
        return [];
      }
    }

    function saveMyPapersToStorage() {
      try {
        localStorage.setItem(MY_PAPERS_STORAGE_KEY, JSON.stringify(state.myPapers || []));
        if (window.PaperRefIndex && typeof window.PaperRefIndex.invalidate === 'function') {
          window.PaperRefIndex.invalidate();
        }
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
        if (window.PaperRefIndex && typeof window.PaperRefIndex.invalidate === 'function') {
          window.PaperRefIndex.invalidate();
        }
        return true;
      } catch (error) {
        return false;
      }
    }

    function saveUiPreferences() {
      try {
        const prefs = {
          currentView: state.currentView,
          sidebarGrade: state.sidebarGrade || (isPhysicsSubject() ? '初二' : '初一'),
          chapterFilter: state.chapterFilter,
          pedagogyFilter: state.pedagogyFilter || 'all',
          typeFilter: state.typeFilter,
          diffFilter: state.diffFilter,
          searchKeyword: state.searchKeyword || '',
          currentPage: state.currentPage || 1,
          paperViewMode: state.paperViewMode,
          paperOrderMode: state.paperOrderMode || 'added',
          paperShowKpInKpMode: state.paperShowKpInKpMode !== false,
          paperShowKpInOtherMode: Boolean(state.paperShowKpInOtherMode),
          isDoubleColumn: Boolean(state.isDoubleColumn),
          showBindingLine: Boolean(state.showBindingLine),
          activePaperId: state.activePaperId || null,
          paperTitle: state.paperTitle || '',
          paperSubtitle: state.paperSubtitle || '',
          abActiveSheet: state.abActiveSheet === 'B' ? 'B' : 'A',
          abViewMode: state.abViewMode === 'student_print' ? 'student_print' : 'research',
          scrollY: Math.round(window.scrollY || 0)
        };
        if (isPhysicsSubject()) {
          localStorage.setItem(PHYSICS_UI_PREFS_STORAGE_KEY, JSON.stringify(prefs));
        } else if (typeof isEnglishSubject !== 'function' || !isEnglishSubject()) {
          localStorage.setItem(UI_PREFS_STORAGE_KEY, JSON.stringify(prefs));
        }
        localStorage.setItem(LAST_VIEW_STORAGE_KEY, state.currentView);
        saveEnglishUiPreferences();
      } catch (error) {
        // Continue if storage is restricted
      }
    }

    function saveEnglishUiPreferences() {
      try {
        const enPrefs = {
          englishSidebarGrade: state.englishSidebarGrade || '初一',
          englishCatalogFilter: state.englishCatalogFilter || 'all',
          englishTypeFilter: state.englishTypeFilter || 'all',
          englishDiffFilter: state.englishDiffFilter || 'all',
          englishSearchKeyword: state.englishSearchKeyword || '',
          englishCurrentPage: state.englishCurrentPage || 1,
          englishPaperViewMode: state.englishPaperViewMode || 'student',
          englishPaperOrderMode: state.englishPaperOrderMode || 'type',
          englishShowKpInKpMode: state.englishShowKpInKpMode !== false,
          englishShowKpInOtherMode: Boolean(state.englishShowKpInOtherMode),
          englishIsDoubleColumn: Boolean(state.englishIsDoubleColumn),
          englishActivePaperId: state.englishActivePaperId || null,
          englishPaperTitle: state.englishPaperTitle || '',
          englishPaperSubtitle: state.englishPaperSubtitle || ''
        };
        localStorage.setItem(ENGLISH_UI_PREFS_STORAGE_KEY, JSON.stringify(enPrefs));
      } catch (error) {
        // Ignore storage errors
      }
    }

    function restoreEnglishUiPreferences() {
      try {
        const saved = localStorage.getItem(ENGLISH_UI_PREFS_STORAGE_KEY);
        if (!saved) return;
        const p = JSON.parse(saved);
        if (!p || typeof p !== 'object') return;
        if (['all', '初一', '初二', '初三'].includes(p.englishSidebarGrade)) state.englishSidebarGrade = p.englishSidebarGrade;
        if (typeof p.englishCatalogFilter === 'string') state.englishCatalogFilter = p.englishCatalogFilter;
        if (typeof p.englishTypeFilter === 'string') state.englishTypeFilter = p.englishTypeFilter;
        if (typeof p.englishDiffFilter === 'string') state.englishDiffFilter = p.englishDiffFilter;
        if (typeof p.englishSearchKeyword === 'string') state.englishSearchKeyword = p.englishSearchKeyword;
        if (Number.isInteger(p.englishCurrentPage) && p.englishCurrentPage >= 1) state.englishCurrentPage = p.englishCurrentPage;
        if (p.englishPaperViewMode === 'student' || p.englishPaperViewMode === 'teacher') state.englishPaperViewMode = p.englishPaperViewMode;
        if (p.englishPaperOrderMode === 'added' || p.englishPaperOrderMode === 'type' || p.englishPaperOrderMode === 'kp') state.englishPaperOrderMode = p.englishPaperOrderMode;
        if (typeof p.englishShowKpInKpMode === 'boolean') state.englishShowKpInKpMode = p.englishShowKpInKpMode;
        if (typeof p.englishShowKpInOtherMode === 'boolean') state.englishShowKpInOtherMode = p.englishShowKpInOtherMode;
        if (typeof p.englishIsDoubleColumn === 'boolean') state.englishIsDoubleColumn = p.englishIsDoubleColumn;
        if (typeof p.englishActivePaperId === 'string' && p.englishActivePaperId) state.englishActivePaperId = p.englishActivePaperId;
        if (typeof p.englishPaperTitle === 'string') state.englishPaperTitle = p.englishPaperTitle === '初中英语练习卷' ? '' : p.englishPaperTitle;
        if (typeof p.englishPaperSubtitle === 'string') state.englishPaperSubtitle = p.englishPaperSubtitle;
      } catch (error) {
        // Keep defaults
      }
    }

    function validateActiveSubjectFilters(options = {}) {
      if (typeof isEnglishSubject === 'function' && isEnglishSubject()) return false;
      const isPhy = typeof isPhysicsSubject === 'function' && isPhysicsSubject();
      const isBootstrap = !isPhy && Boolean(window.__MATH_BOOTSTRAP_MODE__ && !window.__MATH_FULL_BANK_LOADED__);
      let changed = false;

      // 1. Validate typeFilter against active subject's valid types
      const validTypes = isPhy
        ? ['all', 'choice', 'blank', 'draw', 'experiment', 'calc', 'comprehensive']
        : ['all', 'choice', 'blank', 'judge', 'calc'];
      if (state.typeFilter && !validTypes.includes(state.typeFilter)) {
        state.typeFilter = 'all';
        changed = true;
      }

      // 2. Validate chapterFilter against active subject's catalog / chapters
      const cf = state.chapterFilter;
      if (typeof cf === 'string' && cf !== 'all') {
        if (!isPhy && (PHYSICS_CHAPTER_TITLE_RE.test(cf) || cf.includes('|全一册|'))) {
          state.chapterFilter = 'all';
          state.pedagogyFilter = 'all';
          state.currentPage = 1;
          changed = true;
        } else if (!isBootstrap) {
          let valid = true;
          if (cf.startsWith('chapgroup:')) {
            if (window._bankChapterGroupMap && window._bankChapterGroupMap.size > 0) {
              valid = window._bankChapterGroupMap.has(cf);
            }
          } else if (cf.startsWith('kp:')) {
            const kpId = cf.slice(3);
            if (Array.isArray(window.KNOWLEDGE_NODES) && window.KNOWLEDGE_NODES.length > 0) {
              valid = window.KNOWLEDGE_NODES.some(n => n && n.id === kpId);
            }
          } else if (cf.startsWith('section:')) {
            if (window.CurriculumCatalogService && typeof window.CurriculumCatalogService.getSectionById === 'function') {
              valid = Boolean(window.CurriculumCatalogService.getSectionById(cf.slice(8)));
            }
          } else if (cf.startsWith('proc:')) {
            const procLoaded = isPhy || Boolean(window.__MATH_PROCEDURAL_DATA_LOADED__);
            if (procLoaded && Array.isArray(window.PROCEDURAL_KNOWLEDGE) && window.PROCEDURAL_KNOWLEDGE.length > 0) {
              const pid = cf.slice(5);
              valid = window.PROCEDURAL_KNOWLEDGE.some(p => p && p.id === pid);
            }
          } else if (cf !== '2.3' && !cf.startsWith('custom:') && !cf.startsWith('paper:')) {
            if (Array.isArray(window.QUESTION_BANK) && window.QUESTION_BANK.length > 0) {
              valid = window.QUESTION_BANK.some(q => q && q.chapter === cf);
            }
          }
          if (!valid) {
            state.chapterFilter = 'all';
            state.pedagogyFilter = 'all';
            state.currentPage = 1;
            changed = true;
          }
        }
      }

      if (changed && !options.skipSave) {
        saveUiPreferences();
      }
      return changed;
    }
    window.validateActiveSubjectFilters = validateActiveSubjectFilters;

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
          const isBootstrap = Boolean(window.__MATH_BOOTSTRAP_MODE__ && !window.__MATH_FULL_BANK_LOADED__);
          const isPhysicsLeak = PHYSICS_CHAPTER_TITLE_RE.test(p.chapterFilter) || p.chapterFilter.includes('|全一册|');
          const isValidKp = !isPhysicsLeak && p.chapterFilter.startsWith('kp:') &&
            Array.isArray(window.KNOWLEDGE_NODES) &&
            window.KNOWLEDGE_NODES.some(n => n && n.id === p.chapterFilter.slice(3));
          const isValidSection = !isPhysicsLeak && p.chapterFilter.startsWith('section:') &&
            Boolean(window.CurriculumCatalogService && window.CurriculumCatalogService.getSectionById(p.chapterFilter.slice(8)));
          const isValidChapGroup = !isPhysicsLeak && p.chapterFilter.startsWith('chapgroup:') && p.chapterFilter.split('|').length === 3;
          const isValidChapter = !isPhysicsLeak && (p.chapterFilter === 'all' ||
            p.chapterFilter === '2.3' ||
            isValidKp ||
            isValidSection ||
            isValidChapGroup ||
            (!isFinishedPaperChapter(p.chapterFilter) && (isBootstrap || (Array.isArray(window.QUESTION_BANK) && window.QUESTION_BANK.some(q => q.chapter === p.chapterFilter)))));
          state.chapterFilter = isValidChapter ? p.chapterFilter : 'all';
        }
        if (typeof p.pedagogyFilter === 'string' && ['all', 'procedural_featured', 'procedural_bank', 'comprehensive'].includes(p.pedagogyFilter)) {
          state.pedagogyFilter = (state.chapterFilter.startsWith('kp:') || state.chapterFilter.startsWith('section:')) ? p.pedagogyFilter : 'all';
        }
        if (typeof p.typeFilter === 'string' && ['all', 'choice', 'blank', 'judge', 'calc'].includes(p.typeFilter)) state.typeFilter = p.typeFilter;
        if (typeof p.diffFilter === 'string') state.diffFilter = p.diffFilter;
        if (typeof p.searchKeyword === 'string') state.searchKeyword = p.searchKeyword;
        if (Number.isInteger(p.currentPage) && p.currentPage >= 1) state.currentPage = p.currentPage;
        if (p.paperViewMode === 'student' || p.paperViewMode === 'teacher') state.paperViewMode = p.paperViewMode;
        if (p.paperOrderMode === 'added' || p.paperOrderMode === 'type' || p.paperOrderMode === 'kp') state.paperOrderMode = p.paperOrderMode;
        if (typeof p.paperShowKpInKpMode === 'boolean') state.paperShowKpInKpMode = p.paperShowKpInKpMode;
        if (typeof p.paperShowKpInOtherMode === 'boolean') state.paperShowKpInOtherMode = p.paperShowKpInOtherMode;
        if (typeof p.isDoubleColumn === 'boolean') state.isDoubleColumn = p.isDoubleColumn;
        if (typeof p.showBindingLine === 'boolean') state.showBindingLine = p.showBindingLine;
        if (typeof p.activePaperId === 'string' && p.activePaperId) state.activePaperId = p.activePaperId;
        if (typeof p.paperTitle === 'string') state.paperTitle = p.paperTitle;
        if (typeof p.paperSubtitle === 'string') state.paperSubtitle = p.paperSubtitle;
        if (p.abActiveSheet === 'A' || p.abActiveSheet === 'B') state.abActiveSheet = p.abActiveSheet;
        if (p.abViewMode === 'research' || p.abViewMode === 'student_print') state.abViewMode = p.abViewMode;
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
        if (window.__MATH_BOOTSTRAP_MODE__ && !window.__MATH_FULL_BANK_LOADED__) {
          state.selectedIds = new Set(parsed.filter(id => typeof id === 'string' && id.trim()));
          return;
        }
        const validIds = new Set((window.QUESTION_BANK || []).map(question => question.id));
        state.selectedIds = new Set(parsed.filter(id => typeof id === 'string' && validIds.has(id)));
      } catch (error) {
        // Storage can be unavailable for local files or private browsing; keep the in-memory basket.
      }
    }

    function revalidateMathBasketIds() {
      if (isPhysicsSubject() || isEnglishSubject()) return;
      if (!Array.isArray(window.QUESTION_BANK) || window.QUESTION_BANK.length === 0) return;
      const validIds = new Set(window.QUESTION_BANK.map(q => q.id));
      const filtered = [...state.selectedIds].filter(id => validIds.has(id));
      if (filtered.length !== state.selectedIds.size) {
        state.selectedIds = new Set(filtered);
        saveBasketToStorage();
      }
    }
    window.revalidateMathBasketIds = revalidateMathBasketIds;

    function saveBasketToStorage() {
      try {
        const key = isPhysicsSubject() ? PHYSICS_BASKET_STORAGE_KEY : BASKET_STORAGE_KEY;
        localStorage.setItem(key, JSON.stringify([...state.selectedIds]));
      } catch (error) {
        // The basket remains usable for this session if browser storage is blocked or full.
      }
    }

    function restoreEnglishBasketFromStorage() {
      try {
        const saved = localStorage.getItem(ENGLISH_BASKET_STORAGE_KEY);
        if (saved === null) return;
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) return;
        if (Array.isArray(window.ENGLISH_QUESTION_BANK) && window.ENGLISH_QUESTION_BANK.length > 0) {
          const validIds = new Set(window.ENGLISH_QUESTION_BANK.map(item => item.id));
          state.englishSelectedIds = new Set(parsed.filter(id => typeof id === 'string' && validIds.has(id)));
        } else {
          state.englishSelectedIds = new Set(parsed.filter(id => typeof id === 'string' && id.trim()));
        }
      } catch (error) {
        // Keep in-memory English basket
      }
    }

    function saveEnglishBasketToStorage() {
      try {
        localStorage.setItem(ENGLISH_BASKET_STORAGE_KEY, JSON.stringify([...state.englishSelectedIds]));
      } catch (error) {
        // Keep in-memory English basket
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

    function saveActiveAbConfigToStorage() {
      try {
        if (state.activeAbConfig && typeof state.activeAbConfig === 'object') {
          localStorage.setItem(AB_ACTIVE_CONFIG_STORAGE_KEY, JSON.stringify(state.activeAbConfig));
        } else {
          localStorage.removeItem(AB_ACTIVE_CONFIG_STORAGE_KEY);
        }
      } catch (_) {}
    }
    window.saveActiveAbConfigToStorage = saveActiveAbConfigToStorage;

    function restoreActiveAbConfigFromStorage() {
      try {
        const raw = localStorage.getItem(AB_ACTIVE_CONFIG_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.sheets && parsed.sheets.A && parsed.sheets.B) {
          return parsed;
        }
      } catch (_) {}
      return null;
    }

    // Application State (Cold-start empty basket; featured papers live in 我的组卷 -> 平台精选)
    const state = {
      currentSubject: 'math', // 'math' | 'physics' | 'english' (always defaults to math on cold start)
      currentView: 'bank', // 'bank' | 'myPapers' | 'paper' | 'graph' | 'procedural' | 'vocab'
      selectedIds: new Set(),
      englishSelectedIds: new Set(),
      myPapers: [],
      paperFolders: [],
      sharedPaperSession: null,
      activePaperId: null,
      englishActivePaperId: null,
      activeAbConfig: null,
      abActiveSheet: 'A', // 'A' | 'B'
      abViewMode: 'research', // 'research' | 'student_print'
      paperTitle: '',
      paperSubtitle: '',
      englishPaperTitle: '',
      englishPaperSubtitle: '',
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
      paperOrderMode: 'added', // 'added' | 'type' | 'kp'
      paperShowKpInKpMode: true,
      paperShowKpInOtherMode: false,
      kpManualOrderKeys: new Set(),
      isDoubleColumn: false,
      showBindingLine: false,
      currentPage: 1,
      pageSize: 15,
      // English subject independent state
      englishSidebarGrade: '初一',
      englishSidebarSearch: '',
      englishCatalogFilter: 'all', // 'all' | 'sem:初一|上册' | 'type:初一|上册|语法选择' | 'famous:paper_id'
      englishTypeFilter: 'all',
      englishDiffFilter: 'all',
      englishSearchKeyword: '',
      englishPageAnalysisExpanded: false,
      englishPaperViewMode: 'student',
      englishPaperOrderMode: 'type',
      englishShowKpInKpMode: true,
      englishShowKpInOtherMode: false,
      englishKpManualOrderKeys: new Set(),
      englishIsDoubleColumn: false,
      englishCurrentPage: 1,
      englishPageSize: 10,
      quizAnswers: {},
      quizSubmitted: false,
      quizStartTime: null,
      quizTimerInterval: null,
    };
    state.myPapers = restoreMyPapersFromStorage();
    state.paperFolders = restorePaperFoldersFromStorage();
    restoreBasketFromStorage();
    restoreEnglishBasketFromStorage();
    restoreAnswerSpaceHeights();
    restoreUiPreferences();
    restoreEnglishUiPreferences();
    state.activeAbConfig = restoreActiveAbConfigFromStorage();
    if (state.activePaperId && !state.myPapers.some(p => p.id === state.activePaperId)) {
      state.activePaperId = null;
    }
    if (state.englishActivePaperId && !state.myPapers.some(p => p.id === state.englishActivePaperId)) {
      state.englishActivePaperId = null;
    }
    try {
      const lastView = localStorage.getItem(LAST_VIEW_STORAGE_KEY);
      if (lastView === 'bank' || lastView === 'paper' || lastView === 'myPapers' || lastView === 'graph' || lastView === 'procedural') {
        state.currentView = lastView;
      } else if (lastView === 'vocab') {
        const isVocabHash = typeof location !== 'undefined' && /^#\/en\/vocab(?:\/|$)/.test(location.hash || '');
        state.currentView = isVocabHash ? 'vocab' : 'bank';
      }
    } catch (error) {
      // Open the default question bank when browser storage is unavailable.
    }

    function isEnglishSubject() {
      return state.currentSubject === 'english';
    }
    window.isEnglishSubject = isEnglishSubject;

    function isPhysicsSubject() {
      return state.currentSubject === 'physics';
    }
    window.isPhysicsSubject = isPhysicsSubject;

    const _subjectCtxCache = { math: null, physics: null };
    function _captureWorkingCtx() {
      return {
        selectedIds: new Set([...state.selectedIds]),
        activePaperId: state.activePaperId,
        activeAbConfig: state.activeAbConfig || null,
        abActiveSheet: state.abActiveSheet || 'A',
        abViewMode: state.abViewMode || 'research',
        paperTitle: state.paperTitle,
        paperSubtitle: state.paperSubtitle,
        sidebarGrade: state.sidebarGrade,
        sidebarSearch: state.sidebarSearch,
        chapterFilter: state.chapterFilter,
        pedagogyFilter: state.pedagogyFilter,
        typeFilter: state.typeFilter,
        diffFilter: state.diffFilter,
        searchKeyword: state.searchKeyword,
        pageAnalysisExpanded: state.pageAnalysisExpanded,
        paperViewMode: state.paperViewMode,
        paperOrderMode: state.paperOrderMode,
        paperShowKpInKpMode: state.paperShowKpInKpMode,
        paperShowKpInOtherMode: state.paperShowKpInOtherMode,
        kpManualOrderKeys: new Set([...(state.kpManualOrderKeys || [])]),
        isDoubleColumn: state.isDoubleColumn,
        currentPage: state.currentPage
      };
    }
    function _loadInitialPhysicsCtx() {
      const ctx = {
        selectedIds: new Set(),
        activePaperId: null,
        activeAbConfig: null,
        abActiveSheet: 'A',
        abViewMode: 'research',
        paperTitle: '',
        paperSubtitle: '',
        sidebarGrade: '初二',
        sidebarSearch: '',
        chapterFilter: 'all',
        pedagogyFilter: 'all',
        typeFilter: 'all',
        diffFilter: 'all',
        searchKeyword: '',
        pageAnalysisExpanded: false,
        paperViewMode: 'student',
        paperOrderMode: 'added',
        paperShowKpInKpMode: true,
        paperShowKpInOtherMode: false,
        kpManualOrderKeys: new Set(),
        isDoubleColumn: false,
        currentPage: 1
      };
      try {
        const rawBasket = localStorage.getItem(PHYSICS_BASKET_STORAGE_KEY);
        if (rawBasket) {
          const parsed = JSON.parse(rawBasket);
          const validIds = new Set((window.PHYSICS_QUESTION_BANK || []).map(q => q.id));
          if (Array.isArray(parsed)) {
            ctx.selectedIds = new Set(parsed.filter(id => typeof id === 'string' && (validIds.size === 0 || validIds.has(id))));
          }
        }
        const rawPrefs = localStorage.getItem(PHYSICS_UI_PREFS_STORAGE_KEY);
        if (rawPrefs) {
          const p = JSON.parse(rawPrefs);
          if (p && typeof p === 'object') {
            if (['all', '初二', '初三'].includes(p.sidebarGrade)) ctx.sidebarGrade = p.sidebarGrade;
            if (typeof p.chapterFilter === 'string') ctx.chapterFilter = p.chapterFilter;
            if (typeof p.typeFilter === 'string') ctx.typeFilter = p.typeFilter;
            if (typeof p.diffFilter === 'string') ctx.diffFilter = p.diffFilter;
            if (typeof p.searchKeyword === 'string') ctx.searchKeyword = p.searchKeyword;
            if (p.paperViewMode === 'student' || p.paperViewMode === 'teacher') ctx.paperViewMode = p.paperViewMode;
            if (p.paperOrderMode === 'added' || p.paperOrderMode === 'type' || p.paperOrderMode === 'kp') ctx.paperOrderMode = p.paperOrderMode;
            if (typeof p.isDoubleColumn === 'boolean') ctx.isDoubleColumn = p.isDoubleColumn;
            if (typeof p.paperTitle === 'string') ctx.paperTitle = p.paperTitle;
            if (typeof p.paperSubtitle === 'string') ctx.paperSubtitle = p.paperSubtitle;
            if (typeof p.activePaperId === 'string' && (state.myPapers || []).some(mp => mp.id === p.activePaperId)) ctx.activePaperId = p.activePaperId;
          }
        }
      } catch (_) {}
      return ctx;
    }
    function swapMathPhysicsState(fromSubject, toSubject) {
      const fromKey = fromSubject === 'physics' ? 'physics' : 'math';
      const toKey = toSubject === 'physics' ? 'physics' : 'math';
      if (fromKey === toKey) return;
      _subjectCtxCache[fromKey] = _captureWorkingCtx();
      const nextCtx = _subjectCtxCache[toKey] || (toKey === 'physics' ? _loadInitialPhysicsCtx() : _captureWorkingCtx());
      Object.assign(state, nextCtx);
      _kpNodeOrderCache = null;
    }
    window.swapMathPhysicsState = swapMathPhysicsState;

    function getPhysicsBasketCount() {
      if (isPhysicsSubject()) return state.selectedIds.size;
      if (_subjectCtxCache.physics && _subjectCtxCache.physics.selectedIds instanceof Set) {
        return _subjectCtxCache.physics.selectedIds.size;
      }
      try {
        const raw = localStorage.getItem(PHYSICS_BASKET_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.length : 0;
      } catch (_) {
        return 0;
      }
    }
    window.getPhysicsBasketCount = getPhysicsBasketCount;

    function getMathBasketCount() {
      if (state.currentSubject === 'math') return state.selectedIds.size;
      if (_subjectCtxCache.math && _subjectCtxCache.math.selectedIds instanceof Set) {
        return _subjectCtxCache.math.selectedIds.size;
      }
      try {
        const raw = localStorage.getItem(BASKET_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.length : 0;
      } catch (_) {
        return 0;
      }
    }
    window.getMathBasketCount = getMathBasketCount;

    function getActiveSelectedIds() {
      return isEnglishSubject() ? state.englishSelectedIds : state.selectedIds;
    }
    window.getActiveSelectedIds = getActiveSelectedIds;

    function getEnglishBank() {
      return Array.isArray(window.ENGLISH_QUESTION_BANK) ? window.ENGLISH_QUESTION_BANK : [];
    }
    window.getEnglishBank = getEnglishBank;

    let _englishByIdCache = null;
    let _englishByIdCacheLen = -1;
    function getEnglishQuestionById(id) {
      const bank = getEnglishBank();
      if (!_englishByIdCache || _englishByIdCacheLen !== bank.length) {
        _englishByIdCache = new Map(bank.map(item => [item.id, item]));
        _englishByIdCacheLen = bank.length;
      }
      return _englishByIdCache.get(id) || null;
    }
    window.getEnglishQuestionById = getEnglishQuestionById;

    function getSelectedEnglishQuestions() {
      return [...state.englishSelectedIds].map(id => getEnglishQuestionById(id)).filter(Boolean);
    }
    window.getSelectedEnglishQuestions = getSelectedEnglishQuestions;

    function getSelectedQuestions() {
      if (isEnglishSubject()) {
        return getSelectedEnglishQuestions();
      }
      const byId = new Map(QUESTION_BANK.map(question => [question.id, question]));
      return [...state.selectedIds].map(id => byId.get(id)).filter(Boolean);
    }

    function _getNormQType(q) {
      if (typeof normalizeQuestionType === 'function') return normalizeQuestionType(q);
      if (!q) return 'calc';
      if (['choice', 'blank', 'judge', 'draw', 'experiment', 'calc', 'comprehensive'].includes(q.type)) return q.type;
      if (q.typeName === '单选题') return 'choice';
      if (q.typeName === '填空题') return 'blank';
      if (q.typeName === '判断题') return 'judge';
      if (q.typeName === '作图题') return 'draw';
      if (q.typeName === '实验探究题') return 'experiment';
      if (q.typeName === '综合能力题') return 'comprehensive';
      return 'calc';
    }

    // 转换正整数为中文序号（一..九十九，超出回退阿拉伯数字）
    function toChineseSectionNum(num) {
      const n = Number(num);
      if (!Number.isInteger(n) || n <= 0) return String(num);
      const digits = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
      if (n < 10) return digits[n];
      if (n < 20) return '十' + digits[n % 10];
      if (n < 100) return digits[Math.floor(n / 10)] + '十' + digits[n % 10];
      return String(n);
    }
    window.toChineseSectionNum = toChineseSectionNum;

    // 题目难度顺序（由易到难：容易 < 较易 < 中等/适中 < 较难 < 困难）
    function getQuestionDifficultyRank(q) {
      if (!q) return 3;
      const d = String(q.difficulty || '').trim();
      if (d === '容易' || d === '易') return 1;
      if (d === '较易') return 2;
      if (d === '中等' || d === '适中') return 3;
      if (d === '较难') return 4;
      if (d === '困难' || d === '难') return 5;
      return 3;
    }
    window.getQuestionDifficultyRank = getQuestionDifficultyRank;

    let _kpNodeOrderCache = null;
    function _getKpNodeOrderMap() {
      if (_kpNodeOrderCache) return _kpNodeOrderCache;
      _kpNodeOrderCache = new Map();
      const rawNodes = Array.isArray(window.KNOWLEDGE_NODES) ? window.KNOWLEDGE_NODES : [];
      rawNodes.forEach((node, idx) => {
        if (node && node.id) _kpNodeOrderCache.set(node.id, idx);
      });
      return _kpNodeOrderCache;
    }

    // 获取数学单题的主考点元数据（优先取知识图谱教材顺序节点，回退取 q.knowledge 首个考点）
    function getQuestionPrimaryKpMeta(q) {
      if (!q) return { kpKey: 'raw:综合考点', kpName: '综合考点', kpSortOrder: 999999 };
      if (window.GraphData && typeof window.GraphData.getPrimaryKnowledgeNode === 'function') {
        const node = window.GraphData.getPrimaryKnowledgeNode(q.id);
        if (node && node.id && node.name) {
          const orderMap = _getKpNodeOrderMap();
          const rank = orderMap.has(node.id) ? orderMap.get(node.id) : 500000;
          return {
            kpKey: `node:${node.id}`,
            kpName: String(node.name).trim(),
            kpSortOrder: rank
          };
        }
      }
      const rawKp = String(q.knowledge || '').trim();
      if (rawKp) {
        const firstKp = rawKp.split(/[、；;，,]/).map(s => s.trim()).filter(Boolean)[0];
        if (firstKp) {
          return {
            kpKey: `raw:${firstKp}`,
            kpName: firstKp,
            kpSortOrder: 800000
          };
        }
      }
      const fallbackChap = String(q.chapter || '').replace(/^(?:六年级|小学六年级|初一|初二|初三|七年级|八年级|九年级)?\s*(?:上册|下册)?\s*[0-9.]*\s*/, '').trim();
      const fallbackName = fallbackChap || '综合考点';
      return {
        kpKey: `raw:${fallbackName}`,
        kpName: fallbackName,
        kpSortOrder: 900000
      };
    }
    window.getQuestionPrimaryKpMeta = getQuestionPrimaryKpMeta;

    // 按考点教材顺序分组，同考点内默认按难度由易到难排列（手动在考点内微调过的组保留手动顺序）
    function getMathKnowledgePaperGroups(questions, options = {}) {
      const list = Array.isArray(questions) ? questions.filter(Boolean) : [];
      if (list.length === 0) return [];
      const manualKeys = (options.ignoreManualOrder || !(state.kpManualOrderKeys instanceof Set))
        ? new Set()
        : state.kpManualOrderKeys;
      const groupMap = new Map();
      list.forEach((q, origIdx) => {
        const meta = getQuestionPrimaryKpMeta(q);
        if (!groupMap.has(meta.kpKey)) {
          groupMap.set(meta.kpKey, {
            kpKey: meta.kpKey,
            kpName: meta.kpName,
            kpSortOrder: meta.kpSortOrder,
            firstSeenIdx: origIdx,
            entries: []
          });
        }
        groupMap.get(meta.kpKey).entries.push({
          q,
          origIdx,
          diffRank: getQuestionDifficultyRank(q)
        });
      });

      return [...groupMap.values()]
        .sort((a, b) => (a.kpSortOrder - b.kpSortOrder) || (a.firstSeenIdx - b.firstSeenIdx))
        .map(grp => {
          const sortedEntries = manualKeys.has(grp.kpKey)
            ? grp.entries
            : grp.entries.slice().sort((a, b) => (a.diffRank - b.diffRank) || (a.origIdx - b.origIdx));
          return {
            kpKey: grp.kpKey,
            kpName: grp.kpName,
            kpSortOrder: grp.kpSortOrder,
            questions: sortedEntries.map(e => e.q)
          };
        });
    }
    window.getMathKnowledgePaperGroups = getMathKnowledgePaperGroups;

    // 根据排列模式返回数学试卷最终顺序题目数组
    function getOrderedMathPaperQuestions(questions, orderMode = 'added') {
      const list = Array.isArray(questions) ? questions.filter(Boolean) : [];
      if (orderMode === 'kp') {
        return getMathKnowledgePaperGroups(list).flatMap(g => g.questions);
      }
      if (orderMode === 'type') {
        return [
          ...list.filter(q => _getNormQType(q) === 'choice'),
          ...list.filter(q => _getNormQType(q) === 'blank'),
          ...list.filter(q => _getNormQType(q) === 'judge'),
          ...list.filter(q => _getNormQType(q) === 'draw'),
          ...list.filter(q => _getNormQType(q) === 'experiment'),
          ...list.filter(q => _getNormQType(q) === 'calc'),
          ...list.filter(q => _getNormQType(q) === 'comprehensive')
        ];
      }
      return list.slice();
    }
    window.getOrderedMathPaperQuestions = getOrderedMathPaperQuestions;

    // 当前模式是否显示试卷考点标注（按考点顺序默认开启，其他模式默认关闭但可手动勾选）
    function isPaperKpVisible(orderMode, subject = null, overrideObj = null) {
      if (overrideObj && typeof overrideObj.showPaperKp === 'boolean') {
        return overrideObj.showPaperKp;
      }
      const isEn = subject ? subject === 'english' : isEnglishSubject();
      const mode = orderMode || (isEn ? state.englishPaperOrderMode : state.paperOrderMode) || 'added';
      if (isEn) {
        return mode === 'kp' ? (state.englishShowKpInKpMode !== false) : Boolean(state.englishShowKpInOtherMode);
      }
      return mode === 'kp' ? (state.paperShowKpInKpMode !== false) : Boolean(state.paperShowKpInOtherMode);
    }
    window.isPaperKpVisible = isPaperKpVisible;

    function setPaperKpVisible(visible, orderMode = null, subject = null) {
      const flag = Boolean(visible);
      if (state.sharedPaperSession && state.currentView === 'paper') {
        state.sharedPaperSession.showPaperKp = flag;
        return;
      }
      const isEn = subject ? subject === 'english' : isEnglishSubject();
      const mode = orderMode || (isEn ? state.englishPaperOrderMode : state.paperOrderMode) || 'added';
      if (isEn) {
        if (mode === 'kp') state.englishShowKpInKpMode = flag;
        else state.englishShowKpInOtherMode = flag;
      } else {
        if (mode === 'kp') state.paperShowKpInKpMode = flag;
        else state.paperShowKpInOtherMode = flag;
      }
      saveUiPreferences();
    }
    window.setPaperKpVisible = setPaperKpVisible;

    function _shortenKpForPaperTitle(name) {
      let s = String(name || '').trim()
        .replace(/^综合与实践[：:\s]*/, '')
        .replace(/（(?:补充课题|拓展|选学)）$/g, '')
        .replace(/\((?:补充课题|拓展|选学)\)$/g, '')
        .trim();
      if (s.length > 14 && s.includes('——')) {
        const afterDash = s.split('——')[1]?.trim();
        if (afterDash && afterDash.length >= 3 && afterDash.length <= 14) {
          s = afterDash;
        }
      }
      return s;
    }

    // 根据所选题目考点自动生成试卷名称（如「圆的周长（20261206）」或「圆的周长、圆的面积等（20261206）」）
    function generatePaperTitleFromKps(questionIds, subject = null, dateObj = null) {
      const targetSubject = subject || (isEnglishSubject() ? 'english' : (isPhysicsSubject() ? 'physics' : 'math'));
      const d = dateObj instanceof Date ? dateObj : new Date();
      const pad = n => String(n).padStart(2, '0');
      const dateStamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;

      if (targetSubject === 'english') {
        const ids = Array.isArray(questionIds) ? questionIds : [...state.englishSelectedIds];
        const kpStats = new Map();
        ids.forEach((id, idx) => {
          const it = getEnglishQuestionById(id);
          if (!it) return;
          const tags = (it.kp || []).filter(k => k && !/^[六七八九]年级/.test(k));
          const primary = (tags[0] || it.type || '').trim();
          if (!primary) return;
          if (!kpStats.has(primary)) kpStats.set(primary, { name: primary, count: 0, order: idx });
          kpStats.get(primary).count++;
        });
        if (kpStats.size === 0) return `英语专项练习（${dateStamp}）`;
        const ranked = [...kpStats.values()].sort((a, b) => (b.count - a.count) || (a.order - b.order));
        if (ranked.length === 1) return `${ranked[0].name}（${dateStamp}）`;
        const top2 = ranked.slice(0, 2).sort((a, b) => a.order - b.order).map(x => x.name);
        if (ranked.length === 2 && `${top2[0]}、${top2[1]}`.length <= 18) {
          return `${top2[0]}、${top2[1]}（${dateStamp}）`;
        }
        if (`${top2[0]}、${top2[1]}`.length <= 16) {
          return `${top2[0]}、${top2[1]}等（${dateStamp}）`;
        }
        return `${ranked[0].name}等（${dateStamp}）`;
      }

      const srcBank = targetSubject === 'physics'
        ? (window.PHYSICS_QUESTION_BANK || (isPhysicsSubject() ? window.QUESTION_BANK : []) || [])
        : ((window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
            ? window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
            : (window.QUESTION_BANK || []));
      const byId = new Map(srcBank.map(q => [q.id, q]));
      const ids = Array.isArray(questionIds) ? questionIds : [...state.selectedIds];
      const kpStats = new Map();
      let totalValid = 0;

      ids.forEach((id, idx) => {
        const q = byId.get(id);
        if (!q) return;
        totalValid++;
        const meta = getQuestionPrimaryKpMeta(q);
        const cleanName = _shortenKpForPaperTitle(meta.kpName);
        if (!cleanName) return;
        if (!kpStats.has(meta.kpKey)) {
          kpStats.set(meta.kpKey, {
            key: meta.kpKey,
            name: cleanName,
            count: 0,
            sortOrder: meta.kpSortOrder,
            firstIdx: idx
          });
        }
        kpStats.get(meta.kpKey).count++;
      });

      if (kpStats.size === 0 || totalValid === 0) {
        return `${isPhysicsSubject() || targetSubject === 'physics' ? '物理' : '数学'}智能组卷（${dateStamp}）`;
      }

      const ranked = [...kpStats.values()].sort((a, b) => (b.count - a.count) || (a.sortOrder - b.sortOrder) || (a.firstIdx - b.firstIdx));
      if (ranked.length === 1) {
        return `${ranked[0].name}（${dateStamp}）`;
      }

      if (ranked[0].count / totalValid >= 0.7) {
        return `${ranked[0].name}等（${dateStamp}）`;
      }

      const topTwoOrdered = ranked.slice(0, 2).sort((a, b) => (a.sortOrder - b.sortOrder) || (a.firstIdx - b.firstIdx));
      const pairStr = `${topTwoOrdered[0].name}、${topTwoOrdered[1].name}`;

      if (ranked.length === 2) {
        return pairStr.length <= 20
          ? `${pairStr}（${dateStamp}）`
          : `${ranked[0].name}等（${dateStamp}）`;
      }

      return pairStr.length <= 18
        ? `${pairStr}等（${dateStamp}）`
        : `${ranked[0].name}等（${dateStamp}）`;
    }
    window.generatePaperTitleFromKps = generatePaperTitleFromKps;

    // 获取当前试卷有效标题（若有自定义/载入标题则优先，否则按当前试题考点自动命名）
    function resolveEffectivePaperTitle(options = {}) {
      const shared = options.sharedPaper || null;
      if (shared && (shared.title || '').trim()) return shared.title.trim();
      const targetSub = options.subject
        || (shared ? shared.subject : null)
        || state.currentSubject
        || 'math';
      const isEn = targetSub === 'english';
      const isPhy = targetSub === 'physics';
      const custom = (isEn ? (state.englishPaperTitle || '') : (state.paperTitle || '')).trim();
      if (custom) return custom;
      const qIds = Array.isArray(options.questionIds)
        ? options.questionIds
        : (shared ? (shared.questionIds || []) : [...(isEn ? state.englishSelectedIds : state.selectedIds)]);
      if (qIds.length > 0) {
        return generatePaperTitleFromKps(qIds, isEn ? 'english' : (isPhy ? 'physics' : 'math'));
      }
      return isEn ? '初中英语练习卷' : (isPhy ? '初中物理练习卷' : '题典网智能组卷');
    }
    window.resolveEffectivePaperTitle = resolveEffectivePaperTitle;

    function moveSelectedQuestion(id, offset) {
      if (isEnglishSubject()) {
        const orderedIds = [...state.englishSelectedIds];
        const index = orderedIds.indexOf(id);
        if (index < 0) return;
        let targetIndex = -1;
        if (state.englishPaperOrderMode === 'added') {
          targetIndex = index + offset;
          if (targetIndex < 0 || targetIndex >= orderedIds.length) return;
          [orderedIds[index], orderedIds[targetIndex]] = [orderedIds[targetIndex], orderedIds[index]];
        } else if (window.EnglishBank && typeof window.EnglishBank.getEnglishPaperGroups === 'function') {
          const groups = window.EnglishBank.getEnglishPaperGroups(getSelectedEnglishQuestions(), state.englishPaperOrderMode);
          const grpTuple = groups.find(([, list]) => Array.isArray(list) && list.some(it => it.id === id));
          if (!grpTuple) return;
          const [secName, grpItems] = grpTuple;
          const posInGrp = grpItems.findIndex(it => it.id === id);
          const targetInGrp = posInGrp + offset;
          if (targetInGrp < 0 || targetInGrp >= grpItems.length) return;
          const grpIdSet = new Set(grpItems.map(it => it.id));
          const slots = orderedIds.map((qid, pos) => grpIdSet.has(qid) ? pos : -1).filter(pos => pos >= 0);
          const reorderedGrpIds = grpItems.map(it => it.id);
          [reorderedGrpIds[posInGrp], reorderedGrpIds[targetInGrp]] = [reorderedGrpIds[targetInGrp], reorderedGrpIds[posInGrp]];
          slots.forEach((slotPos, i) => { orderedIds[slotPos] = reorderedGrpIds[i]; });
          if (state.englishPaperOrderMode === 'kp' && state.englishKpManualOrderKeys instanceof Set) {
            state.englishKpManualOrderKeys.add(secName);
          }
        } else {
          const movingItem = getEnglishQuestionById(id);
          const movingType = movingItem ? movingItem.type : '';
          if (!movingType) return;
          const sameTypePositions = orderedIds
            .map((qid, pos) => (getEnglishQuestionById(qid)?.type === movingType ? pos : -1))
            .filter(pos => pos >= 0);
          const typePos = sameTypePositions.indexOf(index);
          const targetTypePos = typePos + offset;
          if (targetTypePos < 0 || targetTypePos >= sameTypePositions.length) return;
          targetIndex = sameTypePositions[targetTypePos];
          [orderedIds[index], orderedIds[targetIndex]] = [orderedIds[targetIndex], orderedIds[index]];
        }
        state.englishSelectedIds = new Set(orderedIds);
        updateStats();
        renderBasketDrawer();
        if (state.currentView === 'paper') renderPaper();
        return;
      }

      const orderedIds = [...state.selectedIds];
      const index = orderedIds.indexOf(id);
      if (index < 0) return;
      if (state.paperOrderMode === 'added') {
        const targetIndex = index + offset;
        if (targetIndex < 0 || targetIndex >= orderedIds.length) return;
        [orderedIds[index], orderedIds[targetIndex]] = [orderedIds[targetIndex], orderedIds[index]];
      } else if (state.paperOrderMode === 'kp') {
        const questionById = new Map(QUESTION_BANK.map(question => [question.id, question]));
        const selectedQs = orderedIds.map(qid => questionById.get(qid)).filter(Boolean);
        const groups = getMathKnowledgePaperGroups(selectedQs);
        const grp = groups.find(g => g.questions.some(q => q.id === id));
        if (!grp) return;
        const posInGrp = grp.questions.findIndex(q => q.id === id);
        const targetInGrp = posInGrp + offset;
        if (targetInGrp < 0 || targetInGrp >= grp.questions.length) return;
        const grpIdSet = new Set(grp.questions.map(q => q.id));
        const slots = orderedIds.map((qid, pos) => grpIdSet.has(qid) ? pos : -1).filter(pos => pos >= 0);
        const reorderedGrpIds = grp.questions.map(q => q.id);
        [reorderedGrpIds[posInGrp], reorderedGrpIds[targetInGrp]] = [reorderedGrpIds[targetInGrp], reorderedGrpIds[posInGrp]];
        slots.forEach((slotPos, i) => { orderedIds[slotPos] = reorderedGrpIds[i]; });
        if (state.kpManualOrderKeys instanceof Set) {
          state.kpManualOrderKeys.add(grp.kpKey);
        }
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
        const targetIndex = sameTypePositions[targetTypePosition];
        [orderedIds[index], orderedIds[targetIndex]] = [orderedIds[targetIndex], orderedIds[index]];
      }
      state.selectedIds = new Set(orderedIds);
      updateStats();
      renderBasketDrawer();
      if (state.currentView === 'paper') renderPaper();
    }

    function reorderSelectedQuestion(draggedId, targetId, placeAfter = false) {
      if (!draggedId || !targetId || draggedId === targetId) return;
      const isEn = isEnglishSubject();
      const targetSet = isEn ? state.englishSelectedIds : state.selectedIds;
      const orderedIds = [...targetSet];

      if (!isEn && state.paperOrderMode === 'kp') {
        const questionById = new Map(QUESTION_BANK.map(question => [question.id, question]));
        const selectedQs = orderedIds.map(qid => questionById.get(qid)).filter(Boolean);
        const groups = getMathKnowledgePaperGroups(selectedQs);
        const grp = groups.find(g => g.questions.some(q => q.id === draggedId));
        if (grp && grp.questions.some(q => q.id === targetId)) {
          const grpIds = grp.questions.map(q => q.id);
          const grpSet = new Set(grpIds);
          const slots = orderedIds.map((qid, pos) => grpSet.has(qid) ? pos : -1).filter(pos => pos >= 0);
          const fromInGrp = grpIds.indexOf(draggedId);
          grpIds.splice(fromInGrp, 1);
          const toInGrp = grpIds.indexOf(targetId);
          grpIds.splice(placeAfter ? toInGrp + 1 : toInGrp, 0, draggedId);
          slots.forEach((slotPos, i) => { orderedIds[slotPos] = grpIds[i]; });
          if (state.kpManualOrderKeys instanceof Set) {
            state.kpManualOrderKeys.add(grp.kpKey);
          }
          state.selectedIds = new Set(orderedIds);
          updateStats();
          renderBasketDrawer();
          if (state.currentView === 'paper') renderPaper();
          return;
        }
      }

      if (isEn && state.englishPaperOrderMode === 'kp' && window.EnglishBank && typeof window.EnglishBank.getEnglishPaperGroups === 'function') {
        const groups = window.EnglishBank.getEnglishPaperGroups(getSelectedEnglishQuestions(), 'kp');
        const grpTuple = groups.find(([, list]) => list.some(it => it.id === draggedId));
        if (grpTuple && grpTuple[1].some(it => it.id === targetId)) {
          const [secName, list] = grpTuple;
          const grpIds = list.map(it => it.id);
          const grpSet = new Set(grpIds);
          const slots = orderedIds.map((qid, pos) => grpSet.has(qid) ? pos : -1).filter(pos => pos >= 0);
          const fromInGrp = grpIds.indexOf(draggedId);
          grpIds.splice(fromInGrp, 1);
          const toInGrp = grpIds.indexOf(targetId);
          grpIds.splice(placeAfter ? toInGrp + 1 : toInGrp, 0, draggedId);
          slots.forEach((slotPos, i) => { orderedIds[slotPos] = grpIds[i]; });
          if (state.englishKpManualOrderKeys instanceof Set) {
            state.englishKpManualOrderKeys.add(secName);
          }
          state.englishSelectedIds = new Set(orderedIds);
          updateStats();
          renderBasketDrawer();
          if (state.currentView === 'paper') renderPaper();
          return;
        }
      }

      const fromIdx = orderedIds.indexOf(draggedId);
      if (fromIdx < 0) return;
      orderedIds.splice(fromIdx, 1);
      const toIdx = orderedIds.indexOf(targetId);
      if (toIdx < 0) return;
      orderedIds.splice(placeAfter ? toIdx + 1 : toIdx, 0, draggedId);
      if (isEn) {
        state.englishSelectedIds = new Set(orderedIds);
      } else {
        state.selectedIds = new Set(orderedIds);
      }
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
