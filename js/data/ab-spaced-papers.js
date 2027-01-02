// ==========================================================================
// 题典网 · A/B 间隔双卷高保真精编示范库 (ab-spaced-papers.js · 按需懒加载)
// 遵循红线：100% 引用 questions.js 原题 ID，不复制/不篡改原题库；
// 公式统一采用标准 $...$ LaTeX（预览走 KaTeX、导出 Word 走 OMML、导出单文件 HTML 走离线教科书公式排版）。
// 行内交互填空语法：[[blank:占位提示|标准答案1|等价答案2]] 或 [[blank_wide:占位提示|标准答案]]
// ==========================================================================
(function () {
  window.AB_SPACED_CURATED_PAPERS = [
    // ========================================================================
    // 1. 七年级 5.1.2 等式的性质 · A/B 间隔双卷（题典网实选 18 题，A/B 零重叠）
    // ========================================================================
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
      questionIds: [
        'ch5_1_2_g_q3', 'ch5_1_2_b_q14', 'ch5_1_2_b_q6', 'ch5_1_2_b_q9',
        'ch5_1_2_q13', 'ch5_1_2_b_q13', 'ch5_1_2_b_q1', 'ch5_1_2_b_q15', 'ch5_1_2_g_q14',
        'ch5_1_2_q1', 'ch5_1_2_q8', 'ch5_1_2_t_q6', 'ch5_1_2_q4', 'ch5_1_2_g_q13',
        'ch5_1_2_b_q12', 'ch5_1_2_g_q15', 'ch5_1_2_t_q12'
      ],
      abConfig: {
        version: 1,
        sectionId: 'g7_c5_s1',
        sectionCode: '5.1.2',
        kickerLeft: '七年级数学 · 第五章 5.1.2 等式的性质',
        sheets: {
          A: {
            tabLabel: 'A 卷 · 新授（10 题）',
            kickerRight: 'A 卷 · 新授立模卷（Day 1）· 建议用时 20–25 min',
            title: '等式的性质（A 卷：双性质基础图式建立）',
            selfEvalText: 'A 卷自评：□ 两条性质与“除数不为 0”已稳，可隔日进 B 卷',
            theoryBanner: {
              heading: 'A 卷教研说明（间隔效应 Day 1 · 双性质分别立模）',
              bodyHtml: '相比单卷版，A 卷先把<b>等式的性质 1（同加同减消项）</b>与<b>等式的性质 2（同乘同除 + 除数不为 0 铁律）</b>各自拆成 4 题成对引导褪去（直观/完整样例 → 半成品补全 → 雷区说理/独立迁移），再以 2 题完成双性质联用过渡，彻底立稳基础图式；同时在卷首保留<b>专长反转直通闸门</b>，供小学已熟练解方程者直奔 B 卷。全部 10 题取自题典网 5.1.2 原库。',
              pills: [
                { text: '性质 1 独立成对褪去（4 题）', tone: 'indigo' },
                { text: '性质 2 独立立模 + 双向除零说理（4 题）', tone: 'amber' },
                { text: '双性质联用收口（2 题）', tone: 'emerald' }
              ]
            },
            gate0: {
              enabled: true,
              promptHtml: '<strong>基础自测：</strong>如果你小学已熟练解方程，且能立刻说清“为何 $ax = ay$ 不能直接推 $x = y$，而 $\\frac{x}{c} = \\frac{y}{c}$ 却能推 $x = y$”，说明你已越过立模期，建议跳过样例直奔 B 卷。',
              ctaLabel: '直达 B 卷 →'
            },
            parts: [
              {
                id: 'a_p1',
                tone: 'indigo',
                title: '一、性质 1 立模：两边同加 / 同减同一个数或式子（4 题）',
                researchSub: '天平直观 → 完整样例 → 半成品补全 → 整体迁移',
                schemaCardHtml: '<strong>等式的性质 1：</strong>如果 $a = b$，那么 <b>$a \\pm c = b \\pm c$</b>．核心动作：想消掉哪一项，就在等式<b>两边同时做它的相反加减</b>（常数项和含字母项都适用）。',
                items: [
                  {
                    slotCode: 'A1',
                    questionId: 'ch5_1_2_g_q3',
                    partLabel: '',
                    procTag: 'P29',
                    role: 'warmup',
                    badge: '天平直观立模',
                    researchBadge: '具身类比 · 性质 1',
                    figureSrc: 'assets/images/ch5_1_2_g_q3_img1.png',
                    figureAlt: 'A1天平平衡图',
                    stemOverrideHtml: '等式就像平衡的天平，能与如图的事实具有相同性质的是（　　）',
                    feedbackHeadHtml: 'A1 — 选 C',
                    feedbackBodyHtml: '天平两边同加相同砝码仍平衡，对应等式的性质 1（若 $a = b$，则 $a + c = b + c$）．'
                  },
                  {
                    slotCode: 'A2',
                    questionId: 'ch5_1_2_b_q14',
                    partLabel: '(1)(4)',
                    procTag: 'P29',
                    role: 'worked',
                    badge: '完整样例 · 消常数与消字母项',
                    researchBadge: '',
                    stemOverrideHtml: '利用等式的基本性质，将下面的等式变形为 $x = c$（$c$ 是常数）的形式：（1）$x + 5 = 3$；　（2）$-2x = -3x + 8$．',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【完整样例示范】观察“消常数”与“消含 $x$ 项”的同构动作',
                      steps: [
                        { code: '（1）', html: '两边同时减 $5$，得 $x + 5 - 5 = 3 - 5$，即 <b>$x = -2$</b>．<span class="ab-step-note">（消去左边的 $+5$）</span>' },
                        { code: '（2）', html: '两边同时加 $3x$，得 $-2x + 3x = -3x + 8 + 3x$，即 <b>$x = 8$</b>．<span class="ab-step-note">（消去右边的 $-3x$）</span>' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：第（2）题为消去右边的 $-3x$，两边执行的运算必须是：',
                        options: ['同加 $3x$（做相反运算凑 $0$）', '同减 $3x$（直接照抄原项符号）'],
                        ansIndex: 0,
                        explainHtml: '消项必做相反加减：$(-3x) + 3x = 0$，若同减 $3x$ 右边会变成 $-6x$．'
                      }
                    },
                    feedbackHeadHtml: 'A2（完整样例）',
                    feedbackBodyHtml: '（1）$x = -2$；（2）$x = 8$（直接观摩同构消项动作，无需重复书写）．'
                  },
                  {
                    slotCode: 'A3',
                    questionId: 'ch5_1_2_b_q6',
                    partLabel: '',
                    procTag: 'P29',
                    role: 'faded',
                    badge: '半成品补全 · 逆推所加整式',
                    researchBadge: '',
                    stemOverrideHtml: '将 $5a + 2 = 3 - 2a$ 变形一次得到 $7a + 2 = 3$，则此次变形是给等式两边加（　　）',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【对比线索】看右边从 $3 - 2a$ 变成 $3$，消掉了哪一项？',
                      steps: []
                    },
                    feedbackHeadHtml: 'A3 — 选 D',
                    feedbackBodyHtml: '右边消去 $-2a$ 需在等式两边同加 $2a$，左边 $5a + 2 + 2a = 7a + 2$．'
                  },
                  {
                    slotCode: 'A4',
                    questionId: 'ch5_1_2_b_q9',
                    partLabel: '',
                    procTag: 'P29',
                    role: 'transfer',
                    badge: '独立迁移 · 双向同加整体求值',
                    researchBadge: '',
                    stemOverrideHtml: '若 $x - 3 = 4 - y$，则 $x + y$ 的值是 [[blank:填数字|7]]．',
                    feedbackHeadHtml: 'A4 — 填 $7$',
                    feedbackBodyHtml: '在等式 $x - 3 = 4 - y$ 两边同时加 $y + 3$，得 $x + y = 7$．'
                  }
                ]
              },
              {
                id: 'a_p2',
                tone: 'amber',
                title: '二、性质 2 立模：同乘同除化系数为 1 与“除数不为 0”铁律（4 题）',
                researchSub: '完整样例 → 补全辨析 → 除零双向说理 → 独立迁移',
                schemaCardHtml: '<strong>等式的性质 2：</strong>如果 $a = b$，那么 <b>$ac = bc$</b>；如果 $a = b$（<b>$c \\neq 0$</b>），那么 <b>$\\frac{a}{c} = \\frac{b}{c}$</b>．<br><strong>铁律警报：</strong>两边同乘任意数都成立；但<b>两边同除以含字母的式子前，必须先确认它不为 0</b>！',
                items: [
                  {
                    slotCode: 'A5',
                    questionId: 'ch5_1_2_b_q14',
                    partLabel: '(2)(3)',
                    procTag: 'P29',
                    role: 'worked',
                    badge: '完整样例 · 整数除与分数乘倒数',
                    researchBadge: '',
                    stemOverrideHtml: '利用等式的基本性质，将下面的等式变形为 $x = c$（$c$ 是常数）的形式：（1）$3x = 6$；　（2）$-\\frac{1}{6}x = -2$．',
                    workedBox: {
                      tone: 'amber',
                      labelHtml: '【完整样例示范】整数系数同除以系数，分数/负系数同乘倒数',
                      steps: [
                        { code: '（1）', html: '两边同时除以 $3$，得 $3x \\div 3 = 6 \\div 3$，即 <b>$x = 2$</b>．' },
                        { code: '（2）', html: '两边同时乘 $-6$，得 $-\\frac{1}{6}x \\cdot (-6) = -2 \\times (-6)$，即 <b>$x = 12$</b>．<span class="ab-step-note">（连同负号一起变 1）</span>' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：第（2）题两边同乘 $-6$（而非 $+6$）的核心原因是：',
                        options: ['与 $-\\frac{1}{6}$ 相乘直接得 $+1x$', '等式性质 2 只能乘负数'],
                        ansIndex: 0,
                        explainHtml: '分数系数化为 $1$ 时，同乘包含符号的倒数 $(-6)$ 可一步化为 $+x$，减少二次变号出错．'
                      }
                    },
                    feedbackHeadHtml: 'A5（完整样例）',
                    feedbackBodyHtml: '（1）$x = 2$；（2）$x = 12$．'
                  },
                  {
                    slotCode: 'A6',
                    questionId: 'ch5_1_2_q13',
                    partLabel: '(1)-(3)',
                    procTag: 'P29',
                    role: 'faded',
                    badge: '半成品补全 · 系数化 1 变式',
                    researchBadge: '',
                    stemOverrideHtml: '在下列各题的横线上填上适当的数或整式，使所得结果仍是等式（均依据等式的性质 2）：<br>（1）如果 $-\\frac{x}{10} = \\frac{y}{5}$，两边同乘 $-10$，那么 $x =$ [[blank:填式子|-2y]]；<br>（2）如果 $-2x = 2y$，两边同除以 $-2$，那么 $x =$ [[blank:填式子|-y]]；<br>（3）如果 $\\frac{2}{3}x = 4$，两边同乘 [[blank:填倒数|3/2|1.5]]，那么 $x =$ [[blank:填数字|6]]．',
                    feedbackHeadHtml: 'A6（性质 2 补全）',
                    feedbackBodyHtml: '（1）$-2y$；（2）$-y$；（3）同乘 $\\frac{3}{2}$，得 $x = 6$．'
                  },
                  {
                    slotCode: 'A7',
                    questionId: 'ch5_1_2_b_q13',
                    partLabel: '',
                    procTag: 'P29',
                    role: 'transfer',
                    badge: '核心辨析 · 双向可逆性与“除零雷区”',
                    researchBadge: '',
                    stemOverrideHtml: '（1）能不能由 $(a + 2)x = b - 1$ 得到 $x = \\frac{b - 1}{a + 2}$？为什么？<br>（2）反过来，能不能由 $x = \\frac{b - 1}{a + 2}$ 得到 $(a + 2)x = b - 1$？为什么？',
                    writeSpace: {
                      headHtml: '请用“等式是否已隐含分母不为 0”分条说明理由：',
                      lines: 3
                    },
                    feedbackHeadHtml: 'A7（除零双向可逆性说理）',
                    feedbackBodyHtml: '（1）<b>不能直接得到</b>．当 $a + 2 = 0$（即 $a = -2$）时，两边不能同时除以 $0$；仅当 $a \\neq -2$ 时才能由性质 2 得到．<br>（2）<b>能</b>．分式等式 $x = \\frac{b - 1}{a + 2}$ 成立已隐含分母 $a + 2 \\neq 0$，两边同乘 $(a + 2)$ 即得 $(a + 2)x = b - 1$．'
                  },
                  {
                    slotCode: 'A8',
                    questionId: 'ch5_1_2_b_q1',
                    partLabel: '',
                    procTag: 'P29',
                    role: 'transfer',
                    badge: '独立迁移 · 避开除零陷阱',
                    researchBadge: '',
                    feedbackHeadHtml: 'A8 — 选 B',
                    feedbackBodyHtml: 'D 未标明 $c \\neq 0$ 错；B 两边同除以 $-2$（非零常数）恒成立．'
                  }
                ]
              },
              {
                id: 'a_p3',
                tone: 'emerald',
                title: '三、双性质联用过渡：先性质 1 消项，再性质 2 化系数为 1（2 题）',
                researchSub: '打通完整解题链路',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'A9',
                    questionId: 'ch5_1_2_b_q15',
                    partLabel: '',
                    procTag: 'P29',
                    role: 'faded',
                    badge: '半成品补全 · 整体缩放初体验',
                    researchBadge: '',
                    stemOverrideHtml: '已知 $5x^{2} - 5x - 3 = 7$，利用等式的基本性质，求 $x^{2} - x$ 的值．',
                    workedBox: {
                      tone: 'emerald',
                      labelHtml: '【联用支架】把 $x^{2} - x$ 看作一个整体',
                      steps: [
                        { code: '第一步', html: '根据等式的性质 1，两边同时加 $3$，得 $5x^{2} - 5x =$ [[blank:填数字|10]]；' },
                        { code: '第二步', html: '根据等式的性质 2，两边同时除以 [[blank:填数字|5]]，得 $x^{2} - x =$ [[blank:填数字|2]]．' }
                      ]
                    },
                    feedbackHeadHtml: 'A9 — 依次填 $10$；$5$；$2$',
                    feedbackBodyHtml: '两边加 $3$ 得 $5x^{2} - 5x = 10$，再两边除以 $5$ 得 $x^{2} - x = 2$．'
                  },
                  {
                    slotCode: 'A10',
                    questionId: 'ch5_1_2_g_q14',
                    partLabel: '(1)(2)',
                    procTag: 'P29',
                    role: 'transfer',
                    badge: '独立迁移 · 规范解方程',
                    researchBadge: '',
                    stemOverrideHtml: '利用等式的基本性质解下列方程：（1）$7x - 6 = 8$；　（2）$0.02x = 0.8x - 7.8$．',
                    writeSpace: {
                      headHtml: '请写明每一步“两边同时加/减/乘/除以几”：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A10 —（1）$x = 2$；（2）$x = 10$',
                    feedbackBodyHtml: '（1）两边加 $6$ 得 $7x = 14$，两边除以 $7$ 得 $x = 2$；（2）两边减 $0.8x$ 得 $-0.78x = -7.8$，两边除以 $-0.78$ 得 $x = 10$．'
                  }
                ]
              }
            ],
            bridgeCard: {
              html: '<strong>温故提示：</strong>A 卷已把性质 1、性质 2 与“除数不为 0”铁律各自立稳。建议<b>间隔 1–2 天</b>后再做 B 卷，在去标签混排中检验真正的辨别力与迁移力。',
              ctaLabel: '前往 B 卷 →'
            },
            decisionTable: null
          },

          B: {
            tabLabel: 'B 卷 · 隔日巩固（8 题）',
            kickerRight: 'B 卷 · 隔日交错与综合卷（Day 2–3）· 建议用时 20–25 min',
            title: '等式的性质（B 卷：去标签交错判别与综合拓展）',
            selfEvalText: '要求：先点选「策略预判」，全卷做完再对答案',
            theoryBanner: {
              heading: 'B 卷教研说明（间隔效应 Day 2–3 · 专长反转接管 + 任务维度交错 + 合意困难）',
              bodyHtml: '针对本节只有两条性质的特点，B 卷在撤除全部样例与标签后采用<b>任务维度交错</b>：将隐含非零、恒正除数 $a^{2} + 1$、含参除零谬误、区分“等式性质”与“去括号/合并同类项”、双性质盲判填空与错解诊断打乱混排，每题强制先做<b>「策略预判」</b>；终局以查表取反、作差比大小、不解方程整体缩放 3 道综合拓展题收口。全部 8 题与 A 卷零重叠。',
              pills: [
                { text: '专长反转：零样例、零提示', tone: 'amber' },
                { text: '任务维度交错 + 前置策略预判', tone: 'indigo' },
                { text: '综合拓展：查表 / 比大小 / 整体缩放', tone: 'emerald' }
              ]
            },
            strategyOptions: [
              { id: 'P1', label: '性质 1（同加减）' },
              { id: 'P2', label: '性质 2（同乘除/防除零）' },
              { id: 'MIX', label: '双性质联用/非等式性质' }
            ],
            parts: [
              {
                id: 'b_p1',
                tone: 'amber',
                title: '一、混排辨析（5 题 · 先判依据，再作答）',
                researchSub: '混合隐含非零 / 恒正除数 / 除零谬误 / 非等式性质剥离 / 错解诊断',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B1',
                    questionId: 'ch5_1_2_q1',
                    partLabel: '',
                    procTag: 'P29',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '隐含非零 + 恒正除数 + 除零漏根',
                    strategyAnswer: 'P2',
                    stemOverrideHtml: '下列运用等式的性质变形<b>错误</b>的是（　　）',
                    feedbackHeadHtml: 'B1 — 选 B（策略：性质 2 防除零）',
                    feedbackBodyHtml: 'A 隐含 $c \\neq 0$ 正确；C 分母 $a^{2} + 1 \\ge 1 \\neq 0$ 正确；D 两边同乘任意 $c$ 正确；B 当 $a = 0$ 时不能两边除以 $a$，漏掉 $a = 0$，错误．'
                  },
                  {
                    slotCode: 'B2',
                    questionId: 'ch5_1_2_q8',
                    partLabel: '',
                    procTag: 'P29',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '含未知数整式除零谬误',
                    strategyAnswer: 'P2',
                    feedbackHeadHtml: 'B2 — 选 C（策略：性质 2 防除零）',
                    feedbackBodyHtml: '原方程解恰为 $x = 1$，此时 $x - 1 = 0$，两边同除以 $x - 1$ 违反等式的性质 2．'
                  },
                  {
                    slotCode: 'B3',
                    questionId: 'ch5_1_2_t_q6',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '边界辨析 · 区分“等式性质”与“恒等变形”',
                    strategyAnswer: 'MIX',
                    feedbackHeadHtml: 'B3 — 选 C（策略：双性质联用/非等式性质）',
                    feedbackBodyHtml: '步骤 1 是去括号（乘法分配律），步骤 3 是合并同类项；仅步骤 2（性质 1）与步骤 4（性质 2）依据等式的性质．'
                  },
                  {
                    slotCode: 'B4',
                    questionId: 'ch5_1_2_q4',
                    partLabel: '',
                    procTag: 'P29',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '四小题双性质交错盲填',
                    strategyAnswer: 'MIX',
                    stemOverrideHtml: '用适当的数或式子填空：<br>（1）若 $2x = 3 - x$，则 $2x +$ [[blank:填式子|x]] $= 3$；　（2）若 $\\frac{x}{2} + 1 = x$，则 $x -$ [[blank:填式子|x/2|0.5x]] $= 1$；<br>（3）若 $-y = 3$，则 $y =$ [[blank:填数字|-3]]；　（4）若 $3 - x = 5$，则 [[blank:填式子|-x]] $= 2$．',
                    feedbackHeadHtml: 'B4 —（1）$x$；（2）$\\frac{x}{2}$；（3）$-3$；（4）$-x$（策略：双性质交替）',
                    feedbackBodyHtml: '（1）两边加 $x$（性质 1）；（2）两边减 $\\frac{x}{2}$（性质 1）；（3）两边乘 $-1$（性质 2）；（4）两边减 $3$ 得 $-x = 2$（性质 1）．'
                  },
                  {
                    slotCode: 'B5',
                    questionId: 'ch5_1_2_g_q13',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '错解诊断说理',
                    strategyAnswer: 'MIX',
                    writeSpace: {
                      headHtml: '分条作答：',
                      lines: 3
                    },
                    feedbackHeadHtml: 'B5（错解诊断 · 性质 1 + 性质 2）',
                    feedbackBodyHtml: '（1）等式的性质 1（两边同时加上 $2y$）；（2）不正确．根据等式的性质 2，两边同除以的数不能为 $0$，而由 $3x = 2x$ 恰得 $x = 0$，故不能两边同时除以 $x$．'
                  }
                ]
              },
              {
                id: 'b_p2',
                tone: 'emerald',
                title: '二、综合拓展（3 题 · 整体观与结构迁移）',
                researchSub: '查表取反 · 作差比大小 · 不解方程整体缩放',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B6',
                    questionId: 'ch5_1_2_b_q12',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '查表取反 · 同乘 −1 转化',
                    stemOverrideHtml: '整式 $ax + b$ 的值随着 $x$ 的取值的变化而变化，下表是当 $x$ 取不同的值时对应的整式的值，则关于 $x$ 的方程 $-ax - b = -8$ 的解是 [[blank:如 x=3|x=3|3]]．<table><thead><tr><th>$x$</th><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td></tr></thead><tbody><tr><th>$ax + b$</th><td>$-8$</td><td>$-4$</td><td>$0$</td><td>$4$</td><td>$8$</td></tr></tbody></table>',
                    feedbackHeadHtml: 'B6 — $x = 3$（查表取反）',
                    feedbackBodyHtml: '方程 $-ax - b = -8$ 两边同乘 $-1$ 得 $ax + b = 8$，查表得 $x = 3$．'
                  },
                  {
                    slotCode: 'B7',
                    questionId: 'ch5_1_2_g_q15',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '作差比大小 + 字母关系说理',
                    writeSpace: {
                      headHtml: '规范书写变形过程：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'B7 —（1）$y > x$；（2）见解析',
                    feedbackBodyHtml: '（1）两边同减 $2x + 2y$ 得 $y = x + 1$，再减 $x$ 得 $y - x = 1 > 0$，故 $y > x$；<br>（2）去括号得 $m + n = 4m - 4n$，两边加 $4n$ 减 $m$ 得 $5n = 3m$，两边除以 $3$ 得 $m = \\frac{5}{3}n$．'
                  },
                  {
                    slotCode: 'B8',
                    questionId: 'ch5_1_2_t_q12',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '不解方程 · 整体缩放迁移',
                    stemOverrideHtml: '已知 $-\\frac{x + 1}{0.2} + \\frac{x - 3}{0.5} = -1.6$，则 $\\frac{x + 1}{2} + \\frac{3 - x}{5} =$ [[blank:填分数|4/25|0.16]]．',
                    writeSpace: {
                      headHtml: '思考：不求 $x$，观察分母 $0.2 \\to 2$、$0.5 \\to 5$ 与分子符号变化，两边应同乘什么？',
                      lines: 2
                    },
                    feedbackHeadHtml: 'B8 — $\\frac{4}{25}$（或 $0.16$，不解方程整体缩放）',
                    feedbackBodyHtml: '将原式两边先同乘 $-1$ 得 $\\frac{x + 1}{0.2} + \\frac{3 - x}{0.5} = 1.6$，再两边同乘 $\\frac{1}{10}$ 即得 $\\frac{x + 1}{2} + \\frac{3 - x}{5} = 0.16 = \\frac{4}{25}$．'
                  }
                ]
              }
            ],
            decisionTable: {
              headers: ['高频陷阱类型', '典型式子', '正确判别规则'],
              rows: [
                ['含字母除零（漏根）', '$a^{2} = 2a$、$2(x - 1) = 3(x - 1)$', '未说明除式不为 0，严禁直接约去；应改用性质 1 移到同侧'],
                ['隐含非零（分母已存在）', '由 $\\frac{a}{c} = \\frac{b}{c}$ 推 $a = b$', '原式有意义已隐含 $c \\neq 0$，两边同乘 $c$ 必成立'],
                ['恒正除数（永不为 0）', '两边同除以 $a^{2} + 1$', '$a^{2} + 1 \\ge 1 > 0$ 恒不为 0，可直接用性质 2'],
                ['非等式性质（恒等变形）', '去括号、合并同类项', '只改单侧书写形式，依据分配律/合并法则，不是等式性质']
              ]
            }
          }
        }
      }
    },

    // ========================================================================
    // 2. 七年级 5.2 含括号的一元一次方程 · A/B 间隔双卷（题典网实选 18 题，A/B 零重叠）
    // ========================================================================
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
      questionIds: [
        'ch5_2_l2_b_q1', 'ch5_2_l2_b_q12', 'ch5_2_2_q12', 'ch5_2_l2_g_q1', 'ch5_2_l2_b_q13',
        'ch5_2_l2_b_q9', 'ch5_2_l2_b_q11', 'ch5_2_l2_b_q6', 'ch5_2_l2_b_q3', 'ch5_2_l2_b_q14',
        'ch5_2_l2_t_q2', 'ch5_2_2_q1', 'ch5_2_2_q6', 'ch5_2_l2_t_q9', 'ch5_2_2_q4',
        'ch5_2_2_q2', 'ch5_2_2_q5', 'ch5_2_l2_t_q15'
      ],
      abConfig: {
        version: 1,
        sectionId: 'g7_c5_s2',
        sectionCode: '5.2',
        kickerLeft: '七年级数学 · 第五章 5.2 解一元一次方程（去括号）',
        sheets: {
          A: {
            tabLabel: 'A 卷 · 新授（10 题）',
            kickerRight: 'A 卷 · 新授立模卷（Day 1）· 建议用时 25 min',
            title: '含括号的一元一次方程（A 卷：双路径基础图式建立）',
            selfEvalText: 'A 卷自评：□ 去括号零漏乘、零变号错，可隔日进 B 卷',
            theoryBanner: {
              heading: 'A 卷教研说明（间隔效应 Day 1 · 双路径分别立模）',
              bodyHtml: 'A 卷先把<b>路径 A（常规去括号解方程，专克“负因数漏乘 + 括号内未变号”）</b>用 5 题成对引导褪去立稳（单负号辨析 → 正因数样例 → 负因数半成品补全 → 双括号辨析 → 含分数独立解），再用 3 题立稳<b>路径 B（文字关系/同解先加括号建模再求解）</b>，最后 2 题完成快解检验与“先去括号 vs 先去分母”一题两法初识。全部 10 题源自题典网 5.2 原库。',
              pills: [
                { text: '路径 A：去括号防漏乘与负号变号（5 题）', tone: 'indigo' },
                { text: '路径 B：文字与同解隐式加括号（3 题）', tone: 'amber' },
                { text: '一题两法策略初识（2 题）', tone: 'emerald' }
              ]
            },
            gate0: {
              enabled: true,
              promptHtml: '<strong>基础自测：</strong>如果你能口算判出 $2(x - 1) - 3(2x - 3) = 5$ 去括号后的每一项符号，且知道 $3(y + 1) - a = 4$ 可以不拆括号直接整体换元，建议跳过样例直奔 B 卷。',
              ctaLabel: '直达 B 卷 →'
            },
            parts: [
              {
                id: 'a_p1',
                tone: 'indigo',
                title: '一、路径 A 立模：常规去括号解方程——专克“漏乘”与“负号未变号”（5 题）',
                researchSub: '符号辨析 → 正因数样例 → 负因数补全 → 双括号与分数独立迁移',
                schemaCardHtml: '<strong>常规去括号四步图式：</strong>① <b>去括号</b>（括号外因数要乘遍括号内<b>每一项</b>；若为负因数，括号内<b>每一项都要变号</b>）；② <b>移项</b>（跨等号必变号）；③ <b>合并同类项</b>；④ <b>系数化为 1</b>．',
                items: [
                  {
                    slotCode: 'A1',
                    questionId: 'ch5_2_l2_b_q1',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'warmup',
                    badge: '负号去括号热身',
                    researchBadge: '',
                    feedbackHeadHtml: 'A1 — 选 B',
                    feedbackBodyHtml: '括号前是负号，去掉括号与负号后各项变号：$-(x + 2) = -x - 2$．'
                  },
                  {
                    slotCode: 'A2',
                    questionId: 'ch5_2_l2_b_q12',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'worked',
                    badge: '完整样例 · 正因数四步示范',
                    researchBadge: '',
                    stemOverrideHtml: '解方程：$3x - 2 = 2(4x - 6)$．',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【完整样例示范】注意 $2$ 要分别乘 $4x$ 和 $-6$，不可漏乘常数项',
                      steps: [
                        { code: '去括号', html: '$3x - 2 = 8x - 12$．<span class="ab-step-note">（$2 \\times 4x = 8x$，$2 \\times (-6) = -12$）</span>' },
                        { code: '移项', html: '$3x - 8x = -12 + 2$．<span class="ab-step-note">（含 $x$ 项移左，常数移右，移项必变号）</span>' },
                        { code: '合并', html: '$-5x = -10$；系数化为 1，得 <b>$x = 2$</b>．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：第一步将 $2(4x - 6)$ 化为 $8x - 12$，所依据的法则是：',
                        options: ['乘法分配律（单侧恒等变形）', '等式的性质 2（等式两边同乘 2）'],
                        ansIndex: 0,
                        explainHtml: '去括号只改变等号右侧自身的书写形式，依据乘法分配律，故左侧 $3x - 2$ 无需乘 $2$．'
                      }
                    },
                    feedbackHeadHtml: 'A2（完整样例）',
                    feedbackBodyHtml: '$x = 2$（重点观察正因数分配至括号内每一项及移项变号规范）．'
                  },
                  {
                    slotCode: 'A3',
                    questionId: 'ch5_2_2_q12',
                    partLabel: '(4)',
                    procTag: 'P22',
                    role: 'faded',
                    badge: '半成品补全 · 负因数防双坑',
                    researchBadge: '',
                    stemOverrideHtml: '解方程：$6 - 2(x - 3) = x$．',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【补全关键步】把 $-2$ 连同负号一起分配进括号：$(-2) \\times (-3) = +6$',
                      steps: [
                        { code: '去括号', html: '$6 - 2x +$ [[blank:填数字|6]] $= x$；' },
                        { code: '移合并', html: '$-2x - x = -6 -$ [[blank:填数字|6]]，即 $-3x =$ [[blank:填数字|-12]]，得 $x =$ [[blank:填解|4|x=4]]．' }
                      ]
                    },
                    feedbackHeadHtml: 'A3 — 填空：$6$、$6$、$-12$，解 $x = 4$',
                    feedbackBodyHtml: '$-2(x - 3) = -2x + 6$，移项合并得 $-3x = -12$，解得 $x = 4$．'
                  },
                  {
                    slotCode: 'A4',
                    questionId: 'ch5_2_l2_g_q1',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'transfer',
                    badge: '独立迁移① · 双括号去括号辨析',
                    researchBadge: '',
                    feedbackHeadHtml: 'A4 — 选 D',
                    feedbackBodyHtml: '$2(x - 1) - 3(2x - 3) = 2x - 2 - 6x + 9 = 5$．'
                  },
                  {
                    slotCode: 'A5',
                    questionId: 'ch5_2_l2_b_q13',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'transfer',
                    badge: '独立迁移② · 完整规范书写',
                    researchBadge: '',
                    stemOverrideHtml: '解方程：（1）$12(2 - 3x) = 4x + 4$；　（2）$6 - 3\\left(x + \\frac{2}{3}\\right) = \\frac{2}{3}$．',
                    writeSpace: {
                      headHtml: '独立规范书写（注意第（2）题 $-3 \\times \\frac{2}{3}$ 的符号与约分）：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A5 —（1）$x = \\frac{1}{2}$；（2）$x = \\frac{10}{9}$',
                    feedbackBodyHtml: '（1）$24 - 36x = 4x + 4 \\Rightarrow -40x = -20 \\Rightarrow x = \\frac{1}{2}$；（2）$6 - 3x - 2 = \\frac{2}{3} \\Rightarrow -3x = -\\frac{10}{3} \\Rightarrow x = \\frac{10}{9}$．'
                  }
                ]
              },
              {
                id: 'a_p2',
                tone: 'amber',
                title: '二、路径 B 立模：文字关系与同解求参——先加括号列式，再解方程（3 题）',
                researchSub: '相等样例 → 差值补全 → 同解反代独立迁移',
                schemaCardHtml: '<strong>隐式括号建模图式：</strong>① 把两个代数式分别视作整体，遇“相等”“互为相反数”“谁比谁大 $k$”先<b>连括号列出方程</b>；② 遇“两方程同解”，先解<b>不含参数的含括号方程</b>求 $x$，再代入另一方程求参数。',
                items: [
                  {
                    slotCode: 'A6',
                    questionId: 'ch5_2_l2_b_q9',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'worked',
                    badge: '完整样例 · 相等关系列方程',
                    researchBadge: '',
                    stemOverrideHtml: '当 $x =$ ________ 时，代数式 $3x + 6$ 与 $6(x - 2)$ 的值相等．',
                    workedBox: {
                      tone: 'amber',
                      labelHtml: '【样例示范】先列等式，再按路径 A 四步求解',
                      steps: [
                        { code: '列方程', html: '$3x + 6 = 6(x - 2) \\to$ 去括号得 $3x + 6 = 6x - 12 \\to$ 移项合并得 $-3x = -18$，故 <b>$x = 6$</b>．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：移项时 $+6x$ 移到左边变为 $-6x$、$+6$ 移到右边变为 $-6$，本质依据是：',
                        options: ['等式的性质 1（两边同减 $6x$ 与 $6$）', '去括号法则（括号前负号变号）'],
                        ansIndex: 0,
                        explainHtml: '跨等号移项变号的本质是在等式两边同时减去该项（等式的性质 1）．'
                      }
                    },
                    feedbackHeadHtml: 'A6（完整样例）',
                    feedbackBodyHtml: '$x = 6$．'
                  },
                  {
                    slotCode: 'A7',
                    questionId: 'ch5_2_l2_b_q11',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'faded',
                    badge: '半成品补全 · 差值关系防漏负号',
                    researchBadge: '',
                    stemOverrideHtml: '当 $x$ 为 [[blank:填解|-4|x=-4]] 时，代数式 $2(2x - 3)$ 的值比 $5(x - 1)$ 的值大 $3$．',
                    workedBox: {
                      tone: 'amber',
                      labelHtml: '【列式支架】“$A$ 比 $B$ 大 3”即 $A - B = 3$',
                      steps: [
                        { code: '列方程', html: '$2(2x - 3) - 5(x - 1) =$ [[blank:填数字|3]] $\\to$ 去括号得 $4x - 6 - 5x +$ [[blank:填数字|5]] $= 3$．' }
                      ]
                    },
                    feedbackHeadHtml: 'A7 — 填 $-4$',
                    feedbackBodyHtml: '$4x - 6 - 5x + 5 = 3 \\Rightarrow -x = 4 \\Rightarrow x = -4$．'
                  },
                  {
                    slotCode: 'A8',
                    questionId: 'ch5_2_l2_b_q6',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'transfer',
                    badge: '独立迁移 · 同解方程求参数',
                    researchBadge: '',
                    feedbackHeadHtml: 'A8 — 选 B（$k = -1$）',
                    feedbackBodyHtml: '先解 $3(x - 1) = 2(x + 1)$ 得 $x = 5$，代入 $6 - 2k = 2(5 - 1) = 8$ 得 $k = -1$．'
                  }
                ]
              },
              {
                id: 'a_p3',
                tone: 'emerald',
                title: '三、当堂微巩固：快解检验与“先去括号 vs 先去分母”策略初识（2 题）',
                researchSub: '为 B 卷策略切换埋下伏笔',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'A9',
                    questionId: 'ch5_2_l2_b_q3',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'transfer',
                    badge: '负因数快解检验',
                    researchBadge: '',
                    feedbackHeadHtml: 'A9 — 选 B（$x = 2$）',
                    feedbackBodyHtml: '$3 - 2x + 10 = 9 \\Rightarrow -2x = -4 \\Rightarrow x = 2$．'
                  },
                  {
                    slotCode: 'A10',
                    questionId: 'ch5_2_l2_b_q14',
                    partLabel: '',
                    procTag: '',
                    role: 'faded',
                    badge: '一题两法 · 策略对比',
                    researchBadge: '',
                    stemOverrideHtml: '解方程：$\\frac{1}{2}(3x + 4) = x - 1$．请补全小刚和小红的探究过程，并任选一种思路求解：<br>（1）小刚：先 [[blank:填步骤|去括号]]，依据是 [[blank_wide:填运算律|乘法分配律|分配律]]，再移项、合并、系数化为 1；<br>（2）小红：先 [[blank:填步骤|去分母]]，方程左右两边都 [[blank:填操作|乘2|乘以2|同乘2]]，依据是 [[blank_wide:填性质|等式的性质2|等式的基本性质2]]；<br>（3）选择一种思路写出完整求解过程：',
                    writeSpace: {
                      headHtml: '',
                      lines: 3
                    },
                    feedbackHeadHtml: 'A10 —（1）去括号，乘法分配律；（2）去分母，乘 2，等式的性质 2；（3）$x = -6$',
                    feedbackBodyHtml: '小红法更简洁：两边同乘 $2$ 得 $3x + 4 = 2x - 2$，移项直接得 $x = -6$．'
                  }
                ]
              }
            ],
            bridgeCard: {
              html: '<strong>温故提示：</strong>A 卷已把“常规去括号防双坑”与“隐式加括号建模”两条图式立稳。建议<b>间隔 1–2 天</b>后再做 B 卷，体验策略反转（整体换元 + 四层括号由外向内剥离）。',
              ctaLabel: '前往 B 卷 →'
            },
            decisionTable: null
          },

          B: {
            tabLabel: 'B 卷 · 隔日巩固（8 题）',
            kickerRight: 'B 卷 · 隔日交错与综合卷（Day 2–3）· 建议用时 25 min',
            title: '含括号的一元一次方程（B 卷：去标签交错与策略反转）',
            selfEvalText: '要求：先点选「策略预判」，全卷做完再对答案',
            theoryBanner: {
              heading: 'B 卷教研说明（间隔效应 Day 2–3 · 专长反转接管 + 交错判别 + 策略反转）',
              bodyHtml: '间隔 1–2 天后，撤除全部样例与步骤支架。B 卷先用 5 题把<b>错解精准定位、污损常数反代、含分数双括号、整体换元不拆括号、抄错符号错解反求参</b>无标签混排，强制前置「策略预判」；终局 3 题则用<b>新定义隐式括号、四层嵌套括号由外向内剥离、新定义数对 + 整数解求参</b>触发深层合意困难。全部 8 题与 A 卷零重叠。',
              pills: [
                { text: '专长反转：零样例、零提示', tone: 'amber' },
                { text: '交错辨析：拆括号 vs 不拆括号整体换元', tone: 'indigo' },
                { text: '合意困难：四层剥离 + 整数解求参', tone: 'emerald' }
              ]
            },
            strategyOptions: [
              { id: 'STD', label: '常规去括号（防负号漏乘）' },
              { id: 'MOD', label: '隐式括号/反代求参' },
              { id: 'REV', label: '整体换元/由外向内剥离' }
            ],
            parts: [
              {
                id: 'b_p1',
                tone: 'amber',
                title: '一、混排辨析（5 题 · 先选思路，再动笔）',
                researchSub: '混合错解定位 / 污损反代 / 分数双括号 / 整体换元 / 错解反求参',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B1',
                    questionId: 'ch5_2_l2_t_q2',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '四步错解精准定位',
                    strategyAnswer: 'STD',
                    feedbackHeadHtml: 'B1 — 选 B（策略：常规去括号）',
                    feedbackBodyHtml: '步骤（1）去括号正确；步骤（2）把右边的 $2x$ 移到左边未变号，应为 $4x - x - 2x = 1 + 4$，故从（2）开始出错．'
                  },
                  {
                    slotCode: 'B2',
                    questionId: 'ch5_2_2_q1',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '污损常数反代求值',
                    strategyAnswer: 'MOD',
                    feedbackHeadHtml: 'B2 — 选 B（策略：反代求参）',
                    feedbackBodyHtml: '把 $x = 9$ 代入得 $2(9 - 3) - \\square = 9 + 1 \\Rightarrow 12 - \\square = 10 \\Rightarrow \\square = 2$．'
                  },
                  {
                    slotCode: 'B3',
                    questionId: 'ch5_2_2_q6',
                    partLabel: '',
                    procTag: 'P22',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '含分数双括号相等列式',
                    strategyAnswer: 'STD',
                    stemOverrideHtml: '若 $4 - 3(3 - x)$ 与 $2\\left(\\frac{1}{2}x - 5\\right)$ 的值相等，则 $x =$ [[blank:填分数|-5/2|-2.5]]．',
                    feedbackHeadHtml: 'B3 — 填 $-\\frac{5}{2}$（或 $-2.5$，策略：常规去括号）',
                    feedbackBodyHtml: '$4 - 3(3 - x) = 2\\left(\\frac{1}{2}x - 5\\right) \\Rightarrow 4 - 9 + 3x = x - 10 \\Rightarrow 2x = -5 \\Rightarrow x = -\\frac{5}{2}$．'
                  },
                  {
                    slotCode: 'B4',
                    questionId: 'ch5_2_l2_t_q9',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '策略反转 · 不拆括号整体换元',
                    strategyAnswer: 'REV',
                    stemOverrideHtml: '若关于 $x$ 的一元一次方程 $3x - a = 4$ 的解为 $x = 2$，则关于 $y$ 的一元一次方程 $3(y + 1) - a = 4$ 的解为 [[blank:如 y=1|y=1|1]]．',
                    feedbackHeadHtml: 'B4 — 填 $y = 1$（策略反转：整体换元）',
                    feedbackBodyHtml: '把 $y + 1$ 整体看作 $x$，由 $x = 2$ 直接得 $y + 1 = 2 \\Rightarrow y = 1$，无需展开或求 $a$．'
                  },
                  {
                    slotCode: 'B5',
                    questionId: 'ch5_2_2_q4',
                    partLabel: '',
                    procTag: 'P184',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '抄错符号 · 错解反求参再求正解',
                    strategyAnswer: 'MOD',
                    feedbackHeadHtml: 'B5 — 选 B（$x = 3$，策略：错解反求参）',
                    feedbackBodyHtml: '错方程为 $1 - x = -2(x + 2a)$，代入 $x = -5$ 得 $6 = -2(-5 + 2a) \\Rightarrow a = 1$；代回原方程 $1 - x = -2(x - 2) = -2x + 4$，解得 $x = 3$．'
                  }
                ]
              },
              {
                id: 'b_p2',
                tone: 'emerald',
                title: '二、综合拓展（3 题 · 新定义与多层括号）',
                researchSub: '打破“见括号就从里往外拆”的思维定势',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B6',
                    questionId: 'ch5_2_2_q2',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '新定义运算 · 隐式加括号',
                    feedbackHeadHtml: 'B6 — 选 C（$-3$）',
                    feedbackBodyHtml: '$2 * (x - 1) = 2 - 2(x - 1) = 10 \\Rightarrow 4 - 2x = 10 \\Rightarrow x = -3$．'
                  },
                  {
                    slotCode: 'B7',
                    questionId: 'ch5_2_2_q5',
                    partLabel: '',
                    procTag: 'P122',
                    role: 'extension',
                    badge: '',
                    researchBadge: '高能策略反转 · 四层括号由外向内逐层剥离',
                    feedbackHeadHtml: 'B7 — 选 A（$-4$）',
                    feedbackBodyHtml: '由外向内逐层剥离：两边乘 $9$ 减 $10$ 得 $\\frac{1}{6}[\\cdots] = -1 \\to$ 乘 $6$ 加 $7$ 得 $\\frac{1}{3}(\\cdots) = 1 \\to$ 乘 $3$ 减 $4$ 得 $\\frac{x + 2}{2} = -1 \\Rightarrow x = -4$．'
                  },
                  {
                    slotCode: 'B8',
                    questionId: 'ch5_2_l2_t_q15',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '新定义数对 + 整数解分类讨论压轴',
                    stemOverrideHtml: '对于任意四个有理数 $a, b, c, d$，规定：$(a, b) \\otimes (c, d) = bc - ad$．例如：$(1, 2) \\otimes (4, 5) = 2 \\times 4 - 1 \\times 5$．<br>（1）有理数对 $(5, 3) \\otimes (-2, 1) =$ [[blank:填数字|-11]]；<br>（2）若有理数对 $(2, 3x + 1) \\otimes (6, x) = 22$，则 $x =$ [[blank:填数字|1]]；<br>（3）当满足等式 $(4, k + 2) \\otimes (x, 2x - 1) = 7$ 的 $x$ 是整数时，求整数 $k$ 的值．',
                    writeSpace: {
                      headHtml: '书写第（3）问完整过程（整理为 $(k - ?)x = ?$ 后用整除分析）：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'B8 —（1）$-11$；（2）$1$；（3）$k = 3, 5, 7, 9$',
                    feedbackBodyHtml: '（1）$3 \\times (-2) - 5 \\times 1 = -11$；（2）$6(3x + 1) - 2x = 22 \\Rightarrow 16x = 16 \\Rightarrow x = 1$；（3）$(k + 2)x - 4(2x - 1) = 7 \\Rightarrow (k - 6)x = 3$，因 $x, k$ 均为整数，故 $k - 6 \\in \\{\\pm 1, \\pm 3\\}$，得 $k = 3, 5, 7, 9$．'
                  }
                ]
              }
            ],
            decisionTable: {
              headers: ['方程结构特征', '最优策略', '避坑关键'],
              rows: [
                ['普通单/双括号（含负因数）', '<b>常规分配律去括号</b>', '负因数连同负号乘遍每一项，括号内各项全变号'],
                ['括号外有单一分数系数，如 $\\frac{1}{2}(3x+4)=x-1$', '<b>先去分母，再化简</b>', '两边同乘分母时，不含括号的每一项也要同乘'],
                ['同构括号 $3(y+1)-a=4$ 或多层分数嵌套', '<b>不拆括号：整体换元 / 由外向内剥离</b>', '每次两边同乘最外层分母再移常数，3 步直达最内层'],
                ['错解反求参（看错某项符号）', '<b>错解代回错方程求参 → 代回原方程求正解</b>', '切忌把错解直接代入原方程！']
              ]
            }
          }
        }
      }
    },

    // ========================================================================
    // 3. 七年级 5.3 实际问题与一元一次方程 · A/B 间隔双卷（题典网实选 19 题，A/B 零重叠）
    // ========================================================================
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
      questionIds: [
        'ch5_3_l1_b_q10', 'ch5_3_l1_b_q11', 'ch5_3_l1_b_q3', 'ch5_3_l1_b_q4',
        'ch5_3_l2_b_q1', 'ch5_3_l2_b_q5', 'ch5_3_l2_g_q4',
        'ch5_3_l3_b_q1', 'ch5_3_l3_b_q13', 'ch5_3_l3_b_q6',
        'ch5_3_l1_b_q9', 'ch5_3_l2_b_q3', 'ch3_1_1_b_q7', 'ch5_3_l3_b_q7', 'ch5_3_l4_g_q1', 'ch5_3_l1_g_q5',
        'ch5_3_l2_g_q13', 'ch5_3_l2_t_q15', 'ch5_3_l3_g_q10'
      ],
      abConfig: {
        version: 1,
        sectionId: 'g7_c5_s3',
        sectionCode: '5.3',
        kickerLeft: '七年级数学（上）· 第五章 5.3 实际问题与一元一次方程',
        sheets: {
          A: {
            tabLabel: 'A 卷 · 新授（10 题）',
            kickerRight: 'A 卷 · 新授立模卷（Day 1）· 建议用时 25–30 min',
            title: '实际问题与一元一次方程（A 卷：三大高频建模图式建立）',
            selfEvalText: 'A 卷自评：□ 配套/工程、销售打折、球赛积分三类等量关系已稳，可隔日进 B 卷',
            theoryBanner: {
              heading: 'A 卷教研说明（间隔效应 Day 1 · 引导褪去 · 三路径分立立模）',
              bodyHtml: '实际问题列方程的最大障碍是“读完题找不到等量关系”。A 卷暂不做去标签混排，而是将本节三大核心建模路径拆开：<b>路径一（配套问题与工程问题，4 题）</b>、<b>路径二（销售打折与盈亏，3 题）</b>、<b>路径三（球赛积分问题，3 题）</b>。每条路径均按「热身直觉 → 完整样例（含自我解释微追问）→ 半成品补全 / 独立迁移」完成引导褪去，先把等量关系图式立稳，再隔 1–2 天进入 B 卷去标签交错与分段计费拓展。全部 10 题源自题典网 5.3 原库。',
              pills: [
                { text: '路径一：配套比例与工程设 1（4 题）', tone: 'indigo' },
                { text: '路径二：标价、折扣与进价关系（3 题）', tone: 'amber' },
                { text: '路径三：胜平负场数与总积分（3 题）', tone: 'emerald' }
              ]
            },
            gate0: {
              enabled: true,
              promptHtml: '<strong>基础自测：</strong>如果你已能一眼识别配套问题“$1$ 个茶壶配 $4$ 只茶杯”应列 $4\\times\\text{茶壶数}=1\\times\\text{茶杯数}$（而非反乘），且熟练掌握工程设“$1$”、打折销售与积分建模，建议跳过样例直奔 B 卷。',
              ctaLabel: '直达 B 卷 →'
            },
            parts: [
              {
                id: 'a_p1',
                tone: 'indigo',
                title: '一、路径一立模：配套问题与工程问题（4 题）',
                researchSub: '引导褪去：工程热身 → 工程完整样例 → 配套半成品补全 → 配套独立迁移',
                schemaCardHtml: '<strong>配套与工程核心图式：</strong>① <b>配套问题</b>：若 $m$ 件甲配 $n$ 件乙，则 <b>$n \\times \\text{甲总数} = m \\times \\text{乙总数}$</b>（交叉相乘，严防倍数乘反）；② <b>工程问题</b>：总工作量常设为 <b>$1$</b>，单队效率 $= \\frac{1}{\\text{独做天数}}$，核心等量关系为 <b>各队各阶段工作量之和 $= 1$</b>．',
                items: [
                  {
                    slotCode: 'A1',
                    questionId: 'ch5_3_l1_b_q10',
                    partLabel: '',
                    procTag: 'P123',
                    role: 'warmup',
                    badge: '工程热身 · 合作后独做',
                    researchBadge: '总工作量设 1',
                    feedbackHeadHtml: 'A1 — 选 A（$13$ 天）',
                    feedbackBodyHtml: '甲、乙效率分别为 $\\frac{1}{9}$、$\\frac{1}{24}$．设剩下部分由乙独做还需 $x$ 天，则 $\\frac{1}{9}\\times 3 + \\frac{1}{24}(3 + x) = 1$，化简得 $\\frac{1}{3} + \\frac{3 + x}{24} = 1 \\Rightarrow 3 + x = 16 \\Rightarrow x = 13$．'
                  },
                  {
                    slotCode: 'A2',
                    questionId: 'ch5_3_l1_b_q11',
                    partLabel: '',
                    procTag: 'P123',
                    role: 'worked',
                    badge: '完整样例 · 分段工程列方程',
                    researchBadge: '工作量之和 = 1',
                    stemOverrideHtml: '一条地下管线由甲工程队单独铺设需要 $12$ 天，由乙工程队单独铺设需要 $8$ 天，若甲队先做 $1$ 天，然后甲、乙两队合作 $x$ 天后完成任务，则可列方程为 ________ ．',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【完整样例示范】按“设总量为 1 → 算单队效率 → 分段求和等于 1”三步建模',
                      steps: [
                        { code: '定效率', html: '将总工作量设为 $1$，则甲队每天完成 $\\frac{1}{12}$，乙队每天完成 $\\frac{1}{8}$．' },
                        { code: '表分段', html: '甲先做 $1$ 天完成 $\\frac{1}{12}\\times 1 = \\frac{1}{12}$；甲、乙合作 $x$ 天共完成 $\\left(\\frac{1}{12} + \\frac{1}{8}\\right)x$．' },
                        { code: '列方程', html: '由“两阶段工作量之和 $= 1$”得 <b>$\\frac{1}{12} + \\left(\\frac{1}{12} + \\frac{1}{8}\\right)x = 1$</b>．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：列方程 $\\frac{1}{12} + \\left(\\frac{1}{12} + \\frac{1}{8}\\right)x = 1$ 时，方程右边写 $1$ 而不是 $12 + 8$ 的依据是：',
                        options: ['把整项工程的总工作量抽象为单位“$1$”，各阶段完成占比之和等于 $1$', '甲、乙两队合作时间必须等于 $1$ 天'],
                        ansIndex: 0,
                        explainHtml: '工程问题未给具体工作总量时，统一把总工作量记为“$1$”，各队工作效率分别为 $\\frac{1}{12}$ 与 $\\frac{1}{8}$，各阶段工作量之和等于总工作量 $1$．'
                      }
                    },
                    feedbackHeadHtml: 'A2（完整样例）— $\\frac{1}{12} + \\left(\\frac{1}{12} + \\frac{1}{8}\\right)x = 1$',
                    feedbackBodyHtml: '也可按“甲总工作量 + 乙总工作量 $= 1$”等价写作 $\\frac{1 + x}{12} + \\frac{x}{8} = 1$．'
                  },
                  {
                    slotCode: 'A3',
                    questionId: 'ch5_3_l1_b_q3',
                    partLabel: '',
                    procTag: 'P123',
                    role: 'faded',
                    badge: '半成品补全 · 配套交叉相乘',
                    researchBadge: '1 壶配 4 杯 → 4×壶数 = 杯数',
                    stemOverrideHtml: '某茶具生产车间共有 $22$ 名工人，每人每天可生产 $30$ 个茶壶或者 $100$ 只茶杯，一个茶壶与 $4$ 只茶杯配套．为使每天生产的茶壶和茶杯刚好配套，需要生产茶壶的工人数为（　　）',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【补全关键步】设 $x$ 人生产茶壶，则 $(22 - x)$ 人生产茶杯；茶杯总数是茶壶总数的 $4$ 倍',
                      steps: [
                        { code: '列方程', html: '每天产茶壶 $30x$ 个、茶杯 $100(22 - x)$ 只，由配套比例得 [[blank:填倍数|4]] $\\times 30x = 100(22 - x)$；' },
                        { code: '化简解', html: '去括号移项得 [[blank:填系数|220]] $x = 2200$，解得 $x =$ [[blank:填数字|10]]．' }
                      ]
                    },
                    feedbackHeadHtml: 'A3 — 选 C（填空依次为 $4$、$220$、$10$）',
                    feedbackBodyHtml: '$1$ 壶配 $4$ 杯，故 $4\\times 30x = 100(22 - x) \\Rightarrow 120x = 2200 - 100x \\Rightarrow 220x = 2200 \\Rightarrow x = 10$．'
                  },
                  {
                    slotCode: 'A4',
                    questionId: 'ch5_3_l1_b_q4',
                    partLabel: '',
                    procTag: 'P123',
                    role: 'transfer',
                    badge: '独立迁移 · 桌面桌腿配套列式',
                    researchBadge: '1 桌面配 3 桌腿',
                    stemOverrideHtml: '某车间加工生产一种创意式三角桌，已知该车间有 $45$ 名工人，每人每天可以加工桌面 $5$ 个或桌腿 $12$ 条，又知 $1$ 个桌面和 $3$ 条桌腿配为一套，若要使每天加工的桌面与桌腿刚好配套，且每名工人只加工桌面和桌腿中的一种，设该车间应安排 $x$ 名工人加工桌面，则可列方程为 [[blank_wide:如 3×5x=12(45-x)|3×5x=12(45-x)|3*5x=12(45-x)|15x=12(45-x)|12(45-x)=3×5x|12(45-x)=3*5x|12(45-x)=15x|5x×3=12(45-x)|5x*3=12(45-x)]] ．',
                    feedbackHeadHtml: 'A4 — $3\\times 5x = 12(45 - x)$',
                    feedbackBodyHtml: '安排 $x$ 人加工桌面、$(45 - x)$ 人加工桌腿，日产桌面 $5x$ 个、桌腿 $12(45 - x)$ 条；由“$1$ 个桌面配 $3$ 条桌腿”知桌腿数 $= 3\\times$ 桌面数，故列方程 $3\\times 5x = 12(45 - x)$（或 $15x = 12(45 - x)$）．'
                  }
                ]
              },
              {
                id: 'a_p2',
                tone: 'amber',
                title: '二、路径二立模：销售打折与盈亏问题（3 题）',
                researchSub: '引导褪去：读图求原价 → 间接设元完整样例 → 标价折扣求进价迁移',
                schemaCardHtml: '<strong>销售盈亏核心公式链：</strong>① <b>售价 $=$ 标价 $\\times \\frac{\\text{折扣数}}{10}$</b>；② <b>利润 $=$ 售价 $-$ 进价</b>；③ <b>利润率 $= \\frac{\\text{利润}}{\\text{进价}} \\times 100\\%$</b>（即 <b>售价 $=$ 进价 $\\times (1 + \\text{利润率})$</b>）．<br><strong>避坑提示：</strong>折扣永远乘在<b>标价（原价）</b>上，利润率永远乘在<b>进价（成本）</b>上；求出原价后务必核对题目问的是“原价”还是“实际花费”！',
                items: [
                  {
                    slotCode: 'A5',
                    questionId: 'ch5_3_l2_b_q1',
                    partLabel: '',
                    procTag: 'P124',
                    role: 'warmup',
                    badge: '读图热身 · 已知折扣与现价求原价',
                    researchBadge: '售价 = 原价 × 0.8',
                    figureSrc: 'assets/images/ch5_3_l2_b_q1_img1.png',
                    figureAlt: 'A5洗手液价格标签配图',
                    feedbackHeadHtml: 'A5 — 选 C（$21$ 元）',
                    feedbackBodyHtml: '设洗手液原价为 $x$ 元，按 $8$ 折出售得 $0.8x = 16.8$，解得 $x = 21$．'
                  },
                  {
                    slotCode: 'A6',
                    questionId: 'ch5_3_l2_b_q5',
                    partLabel: '',
                    procTag: 'P124',
                    role: 'worked',
                    badge: '完整样例 · 间接设元防答非所问',
                    researchBadge: '先求原价，再算实付',
                    stemOverrideHtml: '某人以 $8$ 折的优惠价买了一套服装，省了 $25$ 元，那么买这套服装实际用了（　　）<br>A. $150$ 元　　B. $125$ 元　　C. $105$ 元　　D. $100$ 元',
                    workedBox: {
                      tone: 'amber',
                      labelHtml: '【完整样例示范】设原价为 $x$ 元更易列式，但最后一步必须回代求“实际花费”',
                      steps: [
                        { code: '设原价', html: '设这套服装原价为 $x$ 元，则打 $8$ 折后的实际花费为 $0.8x$ 元．' },
                        { code: '列求解', html: '由“优惠后省了 $25$ 元”得 $x - 0.8x = 25 \\Rightarrow 0.2x = 25 \\Rightarrow x = 125$．' },
                        { code: '算实付', html: '实际用了 $0.8x = 0.8\\times 125 =$ <b>$100$ 元</b>（或 $125 - 25 = 100$ 元），故选 <b>D</b>．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：解出 $x = 125$ 后不能直接选 B，必须再算 $0.8x = 100$ 的原因是：',
                        options: ['$x$ 设的是服装原价，而题目问的是打 $8$ 折后实际用的钱数', '省下的 $25$ 元需要从 $125$ 元里再减去两次'],
                        ansIndex: 0,
                        explainHtml: '间接设元时最易掉进“求出 $x$ 就直接选答案”的干扰项（如 B 项 $125$ 元），落笔前必须回看题干所求量．'
                      }
                    },
                    feedbackHeadHtml: 'A6（完整样例）— 选 D（$100$ 元）',
                    feedbackBodyHtml: '设原价 $x$ 元，$x - 0.8x = 25 \\Rightarrow x = 125$，实付 $0.8\\times 125 = 100$ 元．'
                  },
                  {
                    slotCode: 'A7',
                    questionId: 'ch5_3_l2_g_q4',
                    partLabel: '',
                    procTag: 'P124',
                    role: 'transfer',
                    badge: '独立迁移 · 标价打折与利润求进价',
                    researchBadge: '售价 − 进价 = 利润',
                    feedbackHeadHtml: 'A7 — 选 B（$180$ 元）',
                    feedbackBodyHtml: '设该商品进价为 $x$ 元，按标价 $300$ 元打八折后的售价为 $300\\times 0.8 = 240$ 元．由“售价 $-$ 进价 $=$ 利润”得 $240 - x = 60$，解得 $x = 180$．'
                  }
                ]
              },
              {
                id: 'a_p3',
                tone: 'emerald',
                title: '三、路径三立模：球赛积分问题（3 题）',
                researchSub: '引导褪去：双结果表列式 → “保持不败”完整样例 → “只输 1 场”独立迁移',
                schemaCardHtml: '<strong>球赛积分双约束图式：</strong>① <b>场次总和约束</b>：$\\text{胜场} + \\text{平场} + \\text{负场} = \\text{总场次}$（若题目说“保持不败”，即隐含<b>负场 $= 0$</b>）；② <b>积分总和约束</b>：$\\text{胜场}\\times\\text{胜分} + \\text{平场}\\times\\text{平分} + \\text{负场}\\times\\text{负分} = \\text{总积分}$．',
                items: [
                  {
                    slotCode: 'A8',
                    questionId: 'ch5_3_l3_b_q1',
                    partLabel: '',
                    procTag: 'P125',
                    role: 'warmup',
                    badge: '读表热身 · 胜负两类场次列式',
                    researchBadge: '负场 = 总场 − 胜场',
                    feedbackHeadHtml: 'A8 — 选 B',
                    feedbackBodyHtml: '共赛 $20$ 场，设胜 $x$ 场，则负 $(20 - x)$ 场；胜 $1$ 场得 $2$ 分、负 $1$ 场得 $1$ 分，故总积分方程为 $2x + (20 - x) = 25$．'
                  },
                  {
                    slotCode: 'A9',
                    questionId: 'ch5_3_l3_b_q13',
                    partLabel: '',
                    procTag: 'P125',
                    role: 'worked',
                    badge: '完整样例 · 翻译隐含条件“保持不败”',
                    researchBadge: '负 0 场 → 平 (11 − x) 场',
                    workedBox: {
                      tone: 'emerald',
                      labelHtml: '【完整样例示范】先由“保持不败”消去负场，再用剩余总场次表示平场',
                      steps: [
                        { code: '译条件', html: '“保持不败”即负 $0$ 场，全队 $11$ 场比赛仅由胜场和平场组成．' },
                        { code: '设与列', html: '设该队胜了 $x$ 场，则平了 $(11 - x)$ 场，由总积分 $25$ 分得 $3x + 1\\times(11 - x) = 25$．' },
                        { code: '解与答', html: '化简得 $2x + 11 = 25 \\Rightarrow 2x = 14 \\Rightarrow x = 7$．答：该队胜了 <b>$7$ 场</b>．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：本题能用 $(11 - x)$ 直接表示平场数，关键在于把题干哪句信息转化为了数学条件？',
                        options: ['“保持不败” $\\Rightarrow$ 负场数为 $0$，所以 $\\text{胜场} + \\text{平场} = 11$', '负 $1$ 场得 $0$ 分，所以无论负几场都可以按 $0$ 场算'],
                        ansIndex: 0,
                        explainHtml: '负场虽得 $0$ 分，但会占用总场次；只有“保持不败（负 $0$ 场）”才保证 $\\text{平场} = 11 - x$．若负 $k$ 场，平场应为 $11 - k - x$．'
                      }
                    },
                    feedbackHeadHtml: 'A9（完整样例）— 胜了 $7$ 场',
                    feedbackBodyHtml: '设胜 $x$ 场，则平 $(11 - x)$ 场，$3x + (11 - x) = 25 \\Rightarrow x = 7$．'
                  },
                  {
                    slotCode: 'A10',
                    questionId: 'ch5_3_l3_b_q6',
                    partLabel: '',
                    procTag: 'P125',
                    role: 'transfer',
                    badge: '独立迁移 · “只输 1 场”扣减总场次',
                    researchBadge: '平场 = 8 − 1 − x',
                    feedbackHeadHtml: 'A10 — 选 C（$5$ 场）',
                    feedbackBodyHtml: '共赛 $8$ 场且负 $1$ 场，故胜、平共 $8 - 1 = 7$ 场．设胜 $x$ 场，则平 $(7 - x)$ 场，列方程 $3x + (7 - x) = 17 \\Rightarrow 2x = 10 \\Rightarrow x = 5$．'
                  }
                ]
              }
            ],
            bridgeCard: {
              html: '<strong>温故提示：</strong>A 卷已把配套/工程、销售打折、球赛积分三条核心建模图式分别立稳。建议<b>间隔 1–2 天</b>后再做 B 卷，在去标签混排中检验“读题识别模型”的真本事，并挑战分段计费与多批盈亏综合题。',
              ctaLabel: '前往 B 卷 →'
            },
            decisionTable: null
          },

          B: {
            tabLabel: 'B 卷 · 隔日巩固（9 题）',
            kickerRight: 'B 卷 · 隔日交错与综合拓展卷（Day 2–3）· 建议用时 25–30 min',
            title: '实际问题与一元一次方程（B 卷：去标签交错判别与分段计费拓展）',
            selfEvalText: '要求：先点选「策略预判」与「把握度」，全卷做完再展开核对',
            theoryBanner: {
              heading: 'B 卷教研说明（间隔效应 Day 2–3 · 去标签交错 · 跨节先修穿插 · 合意困难）',
              bodyHtml: '间隔 1–2 天后撤除全部样例与路径提示。B 卷将<b>工程共用时间、销售利润率、跨节先修旧知（连续偶数代数式表示）、足球积分、阶梯水费分段计费、茶具配套</b> 6 道题去标签交错混排，强制前置「策略预判」检验模型识别力；终局 3 题则用<b>跨档阶梯邮购、两批水果损耗盈亏、排球单循环总分守恒</b>触发深层合意困难。全部 9 题与 A 卷严格零重叠。',
              pills: [
                { text: '专长反转：零样例、去路径标签', tone: 'amber' },
                { text: '交错混排 + 跨节先修穿插（P05）', tone: 'indigo' },
                { text: '深层拓展：分段邮购 / 损耗盈亏 / 总分守恒', tone: 'emerald' }
              ]
            },
            strategyOptions: [
              { id: 'S1', label: '配套与工程问题' },
              { id: 'S2', label: '销售打折与盈亏' },
              { id: 'MIX', label: '积分与分段计费' },
              { id: 'PRE', label: '先修旧知（列代数式）' }
            ],
            parts: [
              {
                id: 'b_p1',
                tone: 'amber',
                title: '一、混排辨析（6 题 · 先判模型，再列式）',
                researchSub: '混合工程 / 利润率 / 先修连续偶数 / 球赛积分 / 阶梯水费 / 配套问题',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B1',
                    questionId: 'ch5_3_l1_b_q9',
                    partLabel: '',
                    procTag: 'P123',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '工程问题 · 甲全程 x 天、乙少做 4 天',
                    strategyAnswer: 'S1',
                    feedbackHeadHtml: 'B1 — 选 A（策略：配套与工程问题）',
                    feedbackBodyHtml: '共用 $x$ 天完成，甲自始至终做了 $x$ 天（工作量 $\\frac{x}{24}$），乙晚加入 $4$ 天故做了 $(x - 4)$ 天（工作量 $\\frac{x - 4}{16}$），相加等于 $1$ 得 $\\frac{x}{24} + \\frac{x - 4}{16} = 1$．'
                  },
                  {
                    slotCode: 'B2',
                    questionId: 'ch5_3_l2_b_q3',
                    partLabel: '',
                    procTag: 'P124',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '销售盈亏 · 标价打折与利润率联立',
                    strategyAnswer: 'S2',
                    feedbackHeadHtml: 'B2 — 选 C（策略：销售打折与盈亏）',
                    feedbackBodyHtml: '九折售价为 $0.9x$ 元，利润 $=$ 售价 $-$ 进价 $= 0.9x - 180$；利润又等于 $\\text{进价}\\times\\text{利润率} = 180\\times 15.2\\%$，故列方程 $0.9x - 180 = 180\\times 15.2\\%$．'
                  },
                  {
                    slotCode: 'B3',
                    questionId: 'ch3_1_1_b_q7',
                    partLabel: '',
                    procTag: 'P05',
                    role: 'interleaved',
                    isPrereqInterleave: true,
                    badge: '',
                    researchBadge: '跨节先修穿插 · 连续偶数间隔为 2',
                    strategyAnswer: 'PRE',
                    feedbackHeadHtml: 'B3 — 选 D（$A - 4$，策略：先修旧知·列代数式）',
                    feedbackBodyHtml: '相邻两个连续偶数相差 $2$，三个连续偶数中最大的是 $A$，则中间为 $A - 2$，最小为 $A - 4$（为应用题设连续数打底，防与连续自然数混淆）．'
                  },
                  {
                    slotCode: 'B4',
                    questionId: 'ch5_3_l3_b_q7',
                    partLabel: '',
                    procTag: 'P125',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '球赛积分 · 扣减已知负场',
                    strategyAnswer: 'MIX',
                    feedbackHeadHtml: 'B4 — 选 B（$4$ 场，策略：积分与分段计费）',
                    feedbackBodyHtml: '共赛 $15$ 场、负 $5$ 场，故胜、平共 $10$ 场．设胜 $x$ 场，则平 $(10 - x)$ 场，列方程 $3x + (10 - x) = 18 \\Rightarrow 2x = 8 \\Rightarrow x = 4$．'
                  },
                  {
                    slotCode: 'B5',
                    questionId: 'ch5_3_l4_g_q1',
                    partLabel: '',
                    procTag: 'P126',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '分段计费 · 先判档位再列式',
                    strategyAnswer: 'MIX',
                    feedbackHeadHtml: 'B5 — 选 B（$7$ 立方米，策略：积分与分段计费）',
                    feedbackBodyHtml: '先判档位：$5$ 立方米水费为 $5\\times 2 = 10$ 元 $< 15$ 元，故用水量 $x > 5$．列分段方程 $10 + 2.5(x - 5) = 15 \\Rightarrow 2.5(x - 5) = 5 \\Rightarrow x = 7$．'
                  },
                  {
                    slotCode: 'B6',
                    questionId: 'ch5_3_l1_g_q5',
                    partLabel: '',
                    procTag: 'P123',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '配套问题 · 隔日独立提取',
                    strategyAnswer: 'S1',
                    stemOverrideHtml: '在我国传统文化中，茶与茶具都承载着深厚的文化底蕴．某车间共有 $14$ 名工人，每名工人每天可以加工 $10$ 只茶壶或 $30$ 只茶杯，$1$ 只茶壶需要配 $4$ 只茶杯，为使每天加工的茶壶和茶杯刚好配套，该车间应安排 [[blank:填数字|6]] 名工人加工茶壶．（每名工人每天只加工茶壶和茶杯中的一种）',
                    feedbackHeadHtml: 'B6 — 填 $6$（策略：配套与工程问题）',
                    feedbackBodyHtml: '设安排 $x$ 名工人加工茶壶，则 $(14 - x)$ 名工人加工茶杯．由 $1$ 壶配 $4$ 杯得 $4\\times 10x = 30(14 - x) \\Rightarrow 40x = 420 - 30x \\Rightarrow 70x = 420 \\Rightarrow x = 6$．'
                  }
                ]
              },
              {
                id: 'b_p2',
                tone: 'emerald',
                title: '二、综合拓展（3 题 · 分段计费 + 损耗盈亏 + 总分守恒）',
                researchSub: '检验复杂情境下的信息提炼与多步方程建模',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B7',
                    questionId: 'ch5_3_l2_g_q13',
                    partLabel: '',
                    procTag: 'P126',
                    role: 'extension',
                    badge: '',
                    researchBadge: '跨档分段计费 · 两次邮购折扇',
                    writeSpace: {
                      headHtml: '设超过 $100$ 把的那次邮购了 $x$ 把，写出列方程与求解完整过程：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'B7 — 两次分别邮购 $160$ 把和 $40$ 把',
                    feedbackBodyHtml: '设超过 $100$ 把的那次邮购 $x$ 把（享九折免邮），则另一次邮购 $(200 - x)$ 把（不足 $100$ 把，加收 $10\\%$ 邮费）．列方程：$0.9\\times 8x + 8\\times(1 + 10\\%)(200 - x) = 1504$，即 $7.2x + 8.8(200 - x) = 1504 \\Rightarrow -1.6x = -256 \\Rightarrow x = 160$，另一次为 $200 - 160 = 40$ 把．'
                  },
                  {
                    slotCode: 'B8',
                    questionId: 'ch5_3_l2_t_q15',
                    partLabel: '',
                    procTag: 'P124',
                    role: 'extension',
                    badge: '',
                    researchBadge: '两批进货 + 损耗打折综合盈亏',
                    writeSpace: {
                      headHtml: '分（1）（2）两问规范书写设元、列式与求解过程：',
                      lines: 5
                    },
                    feedbackHeadHtml: 'B8 —（1）第一批 $20$ 元/箱，第二批 $30$ 元/箱；（2）$a = 30$',
                    feedbackBodyHtml: '（1）设第一批进价 $x$ 元/箱，则第二批为 $(x + 10)$ 元/箱．由“第二批数量比第一批少 $25\\%$”得 $\\frac{2700}{x + 10} = \\frac{2400}{x}\\times(1 - 25\\%)$，即 $\\frac{2700}{x + 10} = \\frac{1800}{x}$，交叉相乘得 $2700x = 1800(x + 10) \\Rightarrow x = 20$，第二批为 $30$ 元/箱（数量分别为 $120$ 箱、$90$ 箱）；<br>（2）第二批有效销售量为 $90\\times(1 - 20\\%) = 72$ 箱，售价为 $40(1 - a\\%)$ 元/箱．总销售额 $-$ 总成本 $=$ 总利润：$120\\times 40 + 72\\times 40(1 - a\\%) - (2400 + 2700) = 1716$，化简得 $2880(1 - a\\%) = 2016 \\Rightarrow 1 - a\\% = 0.7 \\Rightarrow a = 30$．'
                  },
                  {
                    slotCode: 'B9',
                    questionId: 'ch5_3_l3_g_q10',
                    partLabel: '',
                    procTag: 'P125',
                    role: 'extension',
                    badge: '',
                    researchBadge: '球赛积分压轴 · 单循环总分守恒',
                    stemOverrideHtml: '四支排球队进行单循环比赛，即每两队都赛一场，且只赛一场．如果一场比赛的比分是 $3:0$ 或 $3:1$，则胜队得 $3$ 分，负队得 $0$ 分；如果比分是 $3:2$，则胜队得 $2$ 分，负队得 $1$ 分．比赛的结果各队得分恰好是四个连续的自然数，则第一名的得分是 [[blank:填数字|6]] 分．',
                    writeSpace: {
                      headHtml: '思考：总场次是多少？每场比赛两队得分之和是否恒定？',
                      lines: 2
                    },
                    feedbackHeadHtml: 'B9 — 填 $6$（单循环总分守恒）',
                    feedbackBodyHtml: '四队单循环共赛 $3 + 2 + 1 = 6$ 场；无论 $3:0/3:1$（$3 + 0 = 3$）还是 $3:2$（$2 + 1 = 3$），每场两队总得分恒为 $3$ 分，故四队总分为 $6\\times 3 = 18$ 分．设最低分为 $x$，则 $x + (x + 1) + (x + 2) + (x + 3) = 18 \\Rightarrow 4x + 6 = 18 \\Rightarrow x = 3$，第一名为 $x + 3 = 6$ 分．'
                  }
                ]
              }
            ],
            decisionTable: {
              headers: ['应用题模型特征（触发信号）', '核心等量关系公式', '高频易错与避坑关键'],
              rows: [
                ['<b>配套问题</b>（$m$ 件甲配 $n$ 件乙）', '$n \\times \\text{甲总数} = m \\times \\text{乙总数}$', '倍数必须<b>交叉相乘</b>，切忌写成 $m\\times$ 甲 $= n\\times$ 乙'],
                ['<b>工程问题</b>（独做天数、先后合作）', '各队/各阶段工作量之和 $= 1$', '分清“甲先做再合作”中各队实际工作天数（共用 $x$ 天时，晚加入者做 $x - t$ 天）'],
                ['<b>销售打折与盈亏</b>（标价、折扣、利润率）', '$\\text{售价} = \\text{标价}\\times\\text{折扣} = \\text{进价}\\times(1 + \\text{利润率})$', '折扣乘在<b>标价</b>上，利润率乘在<b>进价</b>上；间接设原价后务必核对所求量'],
                ['<b>球赛积分</b>（胜/平/负得分与总场次）', '$\\text{胜场} + \\text{平场} + \\text{负场} = \\text{总场次}$；各项积分和 $= \\text{总分}$', '“保持不败”即负 $0$ 场；单循环赛先算总场次 $\\frac{n(n - 1)}{2}$ 与总分守恒'],
                ['<b>分段计费</b>（水电费、阶梯折扣、邮费）', '分界前定额费用 $+$ 超出部分单价 $\\times (x - \\text{分界量}) = \\text{总费用}$', '动笔前<b>先算分界点费用判断档位</b>，超额部分只对 $(x - \\text{分界量})$ 按新单价计费']
              ]
            }
          }
        }
      }
    },

    // ========================================================================
    // 4. 九年级 30.1.2 切线的性质 · A/B 间隔双卷（题典网实选 18 题，A/B 零重叠）
    // ========================================================================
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
      questionIds: [
        'ch30_1_2_l1_g_q14', 'ch30_1_2_l1_b_q2', 'ch30_1_2_l1_b_q13', 'ch30_1_2_l1_b_q4', 'ch30_1_2_l1_b_q5',
        'ch30_1_2_l1_b_q3', 'ch30_1_2_l1_b_q6', 'ch30_1_2_l1_g_q5', 'ch30_1_2_l1_g_q2', 'ch30_1_2_l1_t_q5',
        'ch30_1_2_l1_t_q14', 'ch30_1_2_l1_b_q14', 'ch30_1_2_l1_t_q4', 'ch30_1_2_l1_t_q3', 'ch30_1_2_l1_t_q6',
        'ch30_1_2_l1_t_q13', 'ch30_1_2_l1_g_q13', 'ch30_1_2_l1_g_q6'
      ],
      abConfig: {
        version: 1,
        sectionId: 'g9_c30_s1_2',
        sectionCode: '30.1.2',
        kickerLeft: '九年级数学（上）· 第三十章 30.1.2 圆的切线',
        sheets: {
          A: {
            tabLabel: 'A 卷 · 新授（10 题）',
            kickerRight: 'A 卷 · 新授立模卷（Day 1）· 建议用时 25 min',
            title: '切线的性质（A 卷：连半径得垂直·双路径立模）',
            selfEvalText: 'A 卷自评：□ “见切点，连半径，得垂直”与双路径已稳，可隔日进 B 卷',
            theoryBanner: {
              heading: 'A 卷教研说明（间隔效应 Day 1 · 引导褪去 · 双路径分立）',
              bodyHtml: '切线的性质起手口诀统一为<b>“见切点，连半径，得垂直”</b>，但得直角后的推理分为两条核心图式——<b>路径 A（倒角与证明链）</b>与<b>路径 B（勾股方程与弧长定量算）</b>。本卷先分路径用「完整样例 → 半成品补全 → 独立迁移」建立稳定图式，最后以跨学科地理倒角与“切线+垂线→平行”模型完成当堂微巩固，避免仅靠 3 题立模不牢的问题。全部 10 题取自题典网 30.1.2 原库。',
              pills: [
                { text: '路径 A：倒角与证明链（5 题）', tone: 'indigo' },
                { text: '路径 B：勾股方程与弧长计算（3 题）', tone: 'amber' },
                { text: '跨学科与平行母型收口（2 题）', tone: 'emerald' }
              ]
            },
            gate0: {
              enabled: true,
              promptHtml: '<strong>基础自测：</strong>如果你已经熟练掌握“连半径得直角”并能独立完成弦切角证明与勾股求半径，可直接跳过 A 卷样例，进入隔日去标签交错与多结论辨析卷。',
              ctaLabel: '直达 B 卷 →'
            },
            parts: [
              {
                id: 'a_p1',
                tone: 'indigo',
                title: '一、路径 A 立模：连半径得直角 → 倒角与证明链（5 题）',
                researchSub: '引导褪去：直觉热身 → 完整样例 → 半成品补全 → 独立迁移',
                schemaCardHtml: '<strong>切线的性质 · 路径 A 核心图式：</strong><b>见切点，连半径，得垂直</b>（$90^{\\circ}$），再结合<b>直角互余</b>、<b>同弧圆心角 $= 2\\times$ 圆周角</b>与<b>半径相等得等腰三角形</b>完成倒角与证明链。',
                items: [
                  {
                    slotCode: 'A1',
                    questionId: 'ch30_1_2_l1_g_q14',
                    partLabel: '',
                    procTag: '',
                    role: 'warmup',
                    badge: '热身直觉 · 一步互余',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_g_q14_img1.png',
                    figureAlt: 'A1切线互余配图',
                    stemOverrideHtml: '如图，$B$ 为 $\\odot O$ 外一点，$BA$ 与 $\\odot O$ 相切于点 $A$，若 $\\angle AOB = 50^{\\circ}$，则 $\\angle B =$ [[blank:填数字|40]] $^{\\circ}$．',
                    feedbackHeadHtml: 'A1 — 填 $40$',
                    feedbackBodyHtml: '由 $BA$ 切 $\\odot O$ 于 $A$ 得 $\\angle OAB = 90^{\\circ}$，故 $\\angle B = 90^{\\circ} - 50^{\\circ} = 40^{\\circ}$．'
                  },
                  {
                    slotCode: 'A2',
                    questionId: 'ch30_1_2_l1_b_q2',
                    partLabel: '',
                    procTag: 'P114',
                    role: 'worked',
                    badge: '完整样例 · 三步示范',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q2_img1.png',
                    figureAlt: 'A2完整样例配图',
                    stemOverrideHtml: '如图，射线 $BA$ 与 $\\odot O$ 相切于点 $A$，经过圆心 $O$ 的射线 $BO$ 与 $\\odot O$ 相交于 $C$、$D$ 两点，连接 $AD$．若 $\\angle B = 38^{\\circ}$，则 $\\angle ADB$ 的度数为（　　）<br>A. $38^{\\circ}$　　B. $52^{\\circ}$　　C. $26^{\\circ}$　　D. $14^{\\circ}$',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【样例拆解 · 路径 A 三步法】',
                      steps: [
                        { code: '① 见切点连半径', html: '连接 $OA$，由切线性质得 $OA \\perp AB$，即 $\\angle OAB = 90^{\\circ}$；' },
                        { code: '② 直角互余求圆心角', html: '在 $\\text{Rt}\\triangle OAB$ 中，$\\angle AOB = 90^{\\circ} - 38^{\\circ} = 52^{\\circ}$；' },
                        { code: '③ 圆周角定理转化', html: '同弧 $\\overset{\\frown}{AC}$ 所对圆周角 $\\angle ADB = \\frac{1}{2}\\angle AOB = 26^{\\circ}$，故选 <b>C</b>．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：第③步由 $\\angle AOB = 52^{\\circ}$ 直接得 $\\angle ADB = 26^{\\circ}$ 的几何依据是：',
                        options: ['同弧 $\\overset{\\frown}{AC}$ 所对圆周角等于圆心角的一半', '直角三角形斜边中线等于斜边一半'],
                        ansIndex: 0,
                        explainHtml: '$\\angle AOB$ 与 $\\angle ADB$ 同对 $\\overset{\\frown}{AC}$，连半径求出圆心角后优先看同弧圆周角折半．'
                      }
                    },
                    feedbackHeadHtml: 'A2 — 选 C（完整样例）',
                    feedbackBodyHtml: '连接 $OA$，得 $\\angle OAB = 90^{\\circ}$，$\\angle AOB = 52^{\\circ}$，由圆周角定理得 $\\angle ADB = \\frac{1}{2}\\angle AOB = 26^{\\circ}$．'
                  },
                  {
                    slotCode: 'A3',
                    questionId: 'ch30_1_2_l1_b_q13',
                    partLabel: '',
                    procTag: 'P114',
                    role: 'faded',
                    badge: '半成品补全 · 逆向倒角',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q13_img1.png',
                    figureAlt: 'A3半成品补全配图',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【补全关键步骤】',
                      steps: [
                        { code: '第一步', html: '连接 $OC$．由圆周角定理得 $\\angle COD = 2\\angle A =$ [[blank:填度数|70]] $^{\\circ}$；' },
                        { code: '第二步', html: '$\\because CD$ 为 $\\odot O$ 的切线，$\\therefore \\angle OCD =$ [[blank:填度数|90]] $^{\\circ}$，故 $\\angle D = 90^{\\circ} - \\angle COD =$ [[blank:填度数|20]] $^{\\circ}$．' }
                      ]
                    },
                    feedbackHeadHtml: 'A3 — 选 B（步骤依次填 $70$、$90$、$20$）',
                    feedbackBodyHtml: '连接 $OC$，$\\angle COD = 2\\angle A = 70^{\\circ}$；由切线性质得 $\\angle OCD = 90^{\\circ}$，故 $\\angle D = 90^{\\circ} - 70^{\\circ} = 20^{\\circ}$．'
                  },
                  {
                    slotCode: 'A4',
                    questionId: 'ch30_1_2_l1_b_q4',
                    partLabel: '',
                    procTag: 'P114',
                    role: 'transfer',
                    badge: '独立迁移① · 等腰外角',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q4_img1.png',
                    figureAlt: 'A4等腰外角配图',
                    stemOverrideHtml: '如图，$AB$ 是 $\\odot O$ 的直径，点 $P$ 在 $AB$ 的延长线上，$PC$ 切 $\\odot O$ 于点 $C$，连接 $AC$．若 $\\angle CPA = 30^{\\circ}$，则 $\\angle ACP =$ [[blank:填数字|120]] $^{\\circ}$．',
                    feedbackHeadHtml: 'A4 — 填 $120$',
                    feedbackBodyHtml: '连接 $OC$，得 $\\angle OCP = 90^{\\circ}$，$\\angle COP = 60^{\\circ}$；又 $OA = OC$，故 $\\angle OCA = \\frac{1}{2}\\angle COP = 30^{\\circ}$，从而 $\\angle ACP = 30^{\\circ} + 90^{\\circ} = 120^{\\circ}$．'
                  },
                  {
                    slotCode: 'A5',
                    questionId: 'ch30_1_2_l1_b_q5',
                    partLabel: '',
                    procTag: '',
                    role: 'transfer',
                    badge: '独立迁移② · 弦切角经典证明',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q5_img1.png',
                    figureAlt: 'A5弦切角证明配图',
                    writeSpace: {
                      headHtml: '证明过程书写区（提示词已撤除）：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A5（弦切角证明）',
                    feedbackBodyHtml: '连接 $OA$．$\\because BD$ 为直径，$\\therefore \\angle BAD = 90^{\\circ}$，即 $\\angle OAD + \\angle OAB = 90^{\\circ}$；$\\because AE$ 切 $\\odot O$ 于 $A$，$\\therefore \\angle BAE + \\angle OAB = 90^{\\circ}$，得 $\\angle BAE = \\angle OAD$．又 $OA = OD$ 得 $\\angle OAD = \\angle ADB$，由圆周角定理 $\\angle ADB = \\angle BCA$，故 $\\angle BAE = \\angle BCA$．'
                  }
                ]
              },
              {
                id: 'a_p2',
                tone: 'amber',
                title: '二、路径 B 立模：连半径得直角 → 勾股方程与弧长计算（3 题）',
                researchSub: '引导褪去：完整样例 → 半成品补全 → 现实情境独立迁移',
                schemaCardHtml: '<strong>切线的性质 · 路径 B 核心图式：</strong>连半径构造 $\\text{Rt}\\triangle$ 后，遇 $30^{\\circ}$、$45^{\\circ}$ 特殊角直接解直角三角形求半径与弧长；遇未知线段或未知半径，在切线直角三角形中<b>设未知数用勾股定理列方程</b>求解。',
                items: [
                  {
                    slotCode: 'A6',
                    questionId: 'ch30_1_2_l1_b_q3',
                    partLabel: '',
                    procTag: 'P114',
                    role: 'worked',
                    badge: '完整样例 · 30°直角与弧长',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q3_img1.png',
                    figureAlt: 'A6弧长计算配图',
                    stemOverrideHtml: '如图，点 $C$ 在直径 $AB$ 的延长线上，$CD$ 与半圆 $O$ 相切于点 $D$，$\\angle C = 30^{\\circ}$，$OC = 4$，则 $\\overset{\\frown}{BD}$ 的长度为 [[blank_wide:如 2π/3|2π/3|2pi/3|2/3π|2/3pi]]．（结果保留 $\\pi$）',
                    workedBox: {
                      tone: 'amber',
                      labelHtml: '【样例拆解 · 路径 B 定量算】',
                      steps: [
                        { code: '① 连半径构直角', html: '连接 $OD$，由切线性质得 $\\angle ODC = 90^{\\circ}$；' },
                        { code: '② 解特殊直角三角形', html: '在 $\\text{Rt}\\triangle ODC$ 中，$\\angle C = 30^{\\circ}$，$OC = 4$，故半径 $OD = \\frac{1}{2}OC = 2$，圆心角 $\\angle BOD = 60^{\\circ}$；' },
                        { code: '③ 代入弧长公式', html: '$l = \\frac{60\\pi \\times 2}{180} = \\frac{2\\pi}{3}$．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：在 $\\text{Rt}\\triangle ODC$ 中能由 $OC = 4$ 推出 $OD = 2$，是因为 $OC$ 恰好充当了：',
                        options: ['直角边（切点 $O$ 处为直角）', '斜边（切点 $D$ 处 $\\angle ODC = 90^{\\circ}$）'],
                        ansIndex: 1,
                        explainHtml: '切线垂直于过切点的半径，直角顶点必在切点 $D$ 而非圆心 $O$，故 $OC$ 是斜边，$30^{\\circ}$ 所对直角边 $OD = \\frac{1}{2}OC$．'
                      }
                    },
                    feedbackHeadHtml: 'A6 — $\\frac{2\\pi}{3}$（完整样例）',
                    feedbackBodyHtml: '连接 $OD$，$\\angle ODC = 90^{\\circ}$，$\\angle C = 30^{\\circ}$，故 $OD = 2$，$\\angle BOD = 60^{\\circ}$，弧长 $= \\frac{60\\pi \\times 2}{180} = \\frac{2\\pi}{3}$．'
                  },
                  {
                    slotCode: 'A7',
                    questionId: 'ch30_1_2_l1_b_q6',
                    partLabel: '',
                    procTag: '',
                    role: 'faded',
                    badge: '半成品补全 · 设元勾股方程',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q6_img1.png',
                    figureAlt: 'A7勾股方程配图',
                    stemOverrideHtml: '如图，$AB$ 是 $\\odot O$ 的直径，$C$ 是 $\\odot O$ 上一点，过点 $C$ 的切线交 $AB$ 的延长线于点 $D$，连接 $AC$、$BC$．<br>（1）求证：$\\angle BAC = \\angle BCD$；<br>（2）若 $OA = 2$，$CD = 2\\sqrt{3}$，求 $BD$ 的长．',
                    workedBox: {
                      tone: 'amber',
                      labelHtml: '【第（2）问方程补全】',
                      steps: [
                        { code: '设元表达', html: '连接 $OC$，则 $OC = OB = 2$．设 $BD = x$，则斜边 $OD =$ [[blank:含x式子|2+x|x+2]]；' },
                        { code: '勾股求解', html: '在 $\\text{Rt}\\triangle OCD$ 中由勾股定理得 $2^{2} + (2\\sqrt{3})^{2} = OD^{2}$，解得正数 $BD =$ [[blank:填数字|2]]．' }
                      ]
                    },
                    writeSpace: {
                      headHtml: '第（1）问证明与完整作答区：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A7 —（1）见解析；（2）$2$',
                    feedbackBodyHtml: '（1）连接 $OC$，$\\angle OCD = \\angle ACB = 90^{\\circ}$，同角余角得 $\\angle ACO = \\angle BCD$，又 $OA = OC$ 得 $\\angle BAC = \\angle ACO = \\angle BCD$；（2）设 $BD = x$，则 $2^{2} + (2\\sqrt{3})^{2} = (2 + x)^{2}$，解得 $x = 2$（$-6$ 舍去）．'
                  },
                  {
                    slotCode: 'A8',
                    questionId: 'ch30_1_2_l1_g_q5',
                    partLabel: '',
                    procTag: '',
                    role: 'transfer',
                    badge: '独立迁移 · 夏禹马车设半径列方程',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_g_q5_img1.png',
                    figureAlt: 'A8夏禹马车配图',
                    stemOverrideHtml: '中国最早在四千多年前的夏禹时代就已经有了马车．如图 1 是马车模型，如图 2 是车轮的侧面示意图，当过圆心 $O$ 的车架 $AC$ 的一端点 $A$ 落在地面上时，$AC$ 与 $\\odot O$ 的另一个交点为点 $D$，水平地面 $AB$ 与 $\\odot O$ 相切于点 $B$．<br>（1）若 $\\angle A = 20^{\\circ}$，求 $\\angle C$ 的度数：[[blank:填度数|35]] $^{\\circ}$；<br>（2）若 $AD = 1.5\\text{ m}$，$AB = \\sqrt{3}\\text{ m}$，求 $\\odot O$ 的半径：[[blank:填数值|0.25|1/4]] $\\text{m}$．',
                    writeSpace: {
                      headHtml: '解答过程书写区：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A8 —（1）$35^{\\circ}$；（2）$0.25\\text{ m}$',
                    feedbackBodyHtml: '（1）连接 $OB$，$OB \\perp AB$，故 $\\angle AOB = 70^{\\circ}$，$\\angle C = \\frac{1}{2}\\angle AOB = 35^{\\circ}$；（2）设半径为 $r$，则 $(1.5 + r)^{2} = r^{2} + (\\sqrt{3})^{2}$，即 $2.25 + 3r = 3$，解得 $r = 0.25$．'
                  }
                ]
              },
              {
                id: 'a_p3',
                tone: 'emerald',
                title: '三、当堂微巩固：跨学科情境与“切线+垂线”平行模型（2 题）',
                researchSub: '为隔日 B 卷铺垫“双垂线→平行→角平分线”母型',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'A9',
                    questionId: 'ch30_1_2_l1_g_q2',
                    partLabel: '',
                    procTag: '',
                    role: 'transfer',
                    badge: '跨学科地理 · 太阳高度角',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_g_q2_img1.png',
                    figureAlt: 'A9太阳高度角配图',
                    feedbackHeadHtml: 'A9 — 选 D（$35^{\\circ}$）',
                    feedbackBodyHtml: '设切点为 $D$，连接 $OD$ 得 $\\angle ODE = 90^{\\circ}$；由 $l_{1} \\parallel l_{2}$ 得 $\\angle 1 + \\angle 2 + \\angle 3 + 90^{\\circ} = 180^{\\circ}$，故 $\\angle 3 = 90^{\\circ} - 32^{\\circ} - 23^{\\circ} = 35^{\\circ}$．'
                  },
                  {
                    slotCode: 'A10',
                    questionId: 'ch30_1_2_l1_t_q5',
                    partLabel: '',
                    procTag: '',
                    role: 'transfer',
                    badge: '核心母型 · 切线+垂线→平行',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q5_img1.png',
                    figureAlt: 'A10平行角平分线配图',
                    writeSpace: {
                      headHtml: '证明过程书写区：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A10（平行+等腰证角平分线）',
                    feedbackBodyHtml: '连接 $OC$．$\\because EC$ 切 $\\odot O$ 于 $C$，$\\therefore OC \\perp CE$；又 $AD \\perp CE$，$\\therefore OC \\parallel AD$，得 $\\angle DAC = \\angle OCA$．$\\because OA = OC$，$\\therefore \\angle OCA = \\angle EAC$，故 $\\angle DAC = \\angle EAC$．'
                  }
                ]
              }
            ],
            bridgeCard: {
              html: '<strong>温故提示：</strong>A 卷已把“见切点连半径得垂直”后的倒角证明与勾股定量两条图式立稳。建议<b>间隔 1–2 天</b>后再做 B 卷，在去标签交错与多结论辨析中检验真实迁移力。',
              ctaLabel: '前往 B 卷 →'
            },
            decisionTable: null
          },

          B: {
            tabLabel: 'B 卷 · 隔日巩固（8 题）',
            kickerRight: 'B 卷 · 隔日交错与综合卷（Day 2–3）· 建议用时 25 min',
            title: '切线的性质（B 卷：去标签交错判别与综合拓展）',
            selfEvalText: '要求：先点选「策略预判」，全卷做完再展开核对',
            theoryBanner: {
              heading: 'B 卷教研说明（间隔效应 Day 2–3 · 去标签交错 · 合意困难）',
              bodyHtml: '在 Day 1 立模间隔 24–72 小时后使用。本卷彻底撤除样例与路径分类标签，将<b>圆周角倒角、双切点中位线、平行角平分线、扇形阴影割补</b>与<b>性质判定联用多结论辨析</b>交错混排。第 1–5 题在作答前强制加入<b>「策略预判」</b>微格，迫使学生在动笔前先做条件结构识别（合意困难），核对时同步反馈预判命中率。全部 8 题与 A 卷零重叠。',
              pills: [
                { text: '专长反转：零样例、零提示', tone: 'amber' },
                { text: '交错混排 + 前置路径预判', tone: 'indigo' },
                { text: '合意困难：多结论辨析与双等边构造', tone: 'emerald' }
              ]
            },
            strategyOptions: [
              { id: 'ANGLE', label: '圆周角/等腰倒角' },
              { id: 'PARALLEL', label: '平行/角平分线转化' },
              { id: 'CALC', label: '勾股/特殊角定量算' }
            ],
            parts: [
              {
                id: 'b_p1',
                tone: 'amber',
                title: '一、混排辨析（5 题 · 先选思路，再求解）',
                researchSub: '交错混排 · 前置策略检索',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B1',
                    questionId: 'ch30_1_2_l1_t_q14',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '圆周角定理 + 切线直角倒角',
                    strategyAnswer: 'ANGLE',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q14_img1.png',
                    figureAlt: 'B1配图',
                    stemOverrideHtml: '如图所示，线段 $AB$ 是 $\\odot O$ 的一条直径，$\\angle CDB = 20^{\\circ}$，过点 $C$ 作 $\\odot O$ 的切线交 $AB$ 的延长线于点 $E$，则 $\\angle E$ 等于 [[blank:填度数|50|50°]] $^{\\circ}$．',
                    feedbackHeadHtml: 'B1 — 填 $50$（策略：圆周角/等腰倒角）',
                    feedbackBodyHtml: '连接 $OC$，由切线性质得 $\\angle OCE = 90^{\\circ}$；由圆周角定理得 $\\angle COE = 2\\angle CDB = 40^{\\circ}$，故 $\\angle E = 90^{\\circ} - 40^{\\circ} = 50^{\\circ}$．'
                  },
                  {
                    slotCode: 'B2',
                    questionId: 'ch30_1_2_l1_b_q14',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '双切点正方形 + 中位线求弧长',
                    strategyAnswer: 'CALC',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q14_img1.png',
                    figureAlt: 'B2配图',
                    stemOverrideHtml: '如图，$\\triangle ABC$ 是等腰直角三角形，以斜边 $AB$ 的中点 $D$ 为圆心作半圆，分别与 $AC$、$BC$ 相切于点 $E$、$F$．若 $AB = 4$，则 $\\overset{\\frown}{EF}$ 的长度为 [[blank_wide:如 √2π/2|√2π/2|√2/2π|sqrt(2)pi/2|sqrt(2)/2pi|√2pi/2]]．（结果保留 $\\pi$）',
                    feedbackHeadHtml: 'B2 — $\\frac{\\sqrt{2}}{2}\\pi$（策略：勾股/特殊角定量算）',
                    feedbackBodyHtml: '连接 $DE$、$DF$．由等腰直角 $\\triangle ABC$ 且 $AB = 4$ 得 $BC = AC = 2\\sqrt{2}$；由双切点得 $DE \\perp AC$、$DF \\perp BC$，四边形 $DECF$ 为正方形，$\\angle EDF = 90^{\\circ}$ 且 $DE$ 为中位线 $= \\frac{1}{2}BC = \\sqrt{2}$，故弧长 $= \\frac{90\\pi \\times \\sqrt{2}}{180} = \\frac{\\sqrt{2}}{2}\\pi$．'
                  },
                  {
                    slotCode: 'B3',
                    questionId: 'ch30_1_2_l1_t_q4',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '平行光线 + 切线求太阳高度角',
                    strategyAnswer: 'PARALLEL',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q4_img1.png',
                    figureAlt: 'B3配图',
                    stemOverrideHtml: '如图，$\\odot O$ 是地球示意图，其中 $CD$ 表示赤道，$EF$、$AB$ 分别表示北回归线和南回归线，$\\angle DOB = 23.5^{\\circ}$．点 $P$ 表示无锡经开区的位置，纬度大约是北纬 $31.5^{\\circ}$（$\\angle POD = 31.5^{\\circ}$）．冬至日正午时，太阳光线 $MB$ 所在直线经过地心 $O$，此时点 $P$ 处的太阳高度角 $\\angle NPQ$（即平行于 $MB$ 的光线 $NP$ 与 $\\odot O$ 的切线 $PQ$ 所成的锐角）的大小为 [[blank:填度数|35|35°]] $^{\\circ}$．',
                    feedbackHeadHtml: 'B3 — 填 $35$（策略：平行/角平分线转化）',
                    feedbackBodyHtml: '$\\angle POB = 23.5^{\\circ} + 31.5^{\\circ} = 55^{\\circ}$；$\\because PQ$ 切 $\\odot O$ 于 $P$，$\\therefore \\angle OPQ = 90^{\\circ}$，$\\angle BQP = 90^{\\circ} - 55^{\\circ} = 35^{\\circ}$；又 $PN \\parallel MB$，故 $\\angle NPQ = \\angle BQP = 35^{\\circ}$．'
                  },
                  {
                    slotCode: 'B4',
                    questionId: 'ch30_1_2_l1_t_q3',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '切线直角 + 扇形阴影割补面积',
                    strategyAnswer: 'CALC',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q3_img1.png',
                    figureAlt: 'B4配图',
                    stemOverrideHtml: '如图，$AB$ 是 $\\odot O$ 的直径，$BC$ 是 $\\odot O$ 的切线，若 $\\angle BAC = 45^{\\circ}$，$AB = 4$，则阴影部分的面积是 [[blank_wide:如 6-π|6-π|6-pi]]．',
                    feedbackHeadHtml: 'B4 — $6 - \\pi$（策略：勾股/特殊角定量算）',
                    feedbackBodyHtml: '设 $AC$ 交 $\\odot O$ 于 $D$，连接 $OD$．由 $\\angle BAC = 45^{\\circ}$ 得 $\\angle BOD = 90^{\\circ}$，$\\angle AOD = 90^{\\circ}$，半径 $= 2$，故 $S_{\\triangle AOD} = 2$，$S_{\\text{扇}OBD} = \\pi$；由切线得 $AB \\perp BC$，等腰直角 $\\triangle ABC$ 面积 $= \\frac{1}{2} \\times 4 \\times 4 = 8$，阴影面积 $= 8 - 2 - \\pi = 6 - \\pi$．'
                  },
                  {
                    slotCode: 'B5',
                    questionId: 'ch30_1_2_l1_t_q6',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '双垂线平行证角平分线 + 等面积法',
                    strategyAnswer: 'PARALLEL',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q6_img1.png',
                    figureAlt: 'B5配图',
                    stemOverrideHtml: '如图，已知 $AB$ 是 $\\odot O$ 的直径，$CD$ 与 $\\odot O$ 相切于点 $C$，过点 $B$ 作 $BE \\perp DC$，交 $DC$ 延长线于点 $E$．<br>（1）求证：$BC$ 是 $\\angle ABE$ 的平分线；<br>（2）若 $DC = 8$，$\\odot O$ 的半径 $OA = 6$，求 $CE$ 的长：[[blank:填数值|4.8|24/5]]．',
                    writeSpace: {
                      headHtml: '证明与等面积法求解书写区：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'B5 —（1）见解析；（2）$4.8$（策略：平行/角平分线转化）',
                    feedbackBodyHtml: '（1）连接 $OC$，由 $OC \\perp DC$ 与 $BE \\perp DC$ 得 $BE \\parallel OC$，故 $\\angle EBC = \\angle OCB = \\angle OBC$，得证；（2）过 $C$ 作 $CM \\perp AB$ 于 $M$，由角平分线性质得 $CE = CM$．在 $\\text{Rt}\\triangle OCD$ 中 $OD = \\sqrt{8^{2} + 6^{2}} = 10$，由等面积法 $8 \\times 6 = 10 \\times CM$，解得 $CE = CM = 4.8$．'
                  }
                ]
              },
              {
                id: 'b_p2',
                tone: 'emerald',
                title: '二、综合拓展（3 题 · 多结论辨析与综合证明）',
                researchSub: '多条件综合提取 · 辨伪与等边构造',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B6',
                    questionId: 'ch30_1_2_l1_t_q13',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '性质+判定逆向联用 · 三结论辨析',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q13_img1.png',
                    figureAlt: 'B6配图',
                    feedbackHeadHtml: 'B6 — 选 B（$2$ 个正确）',
                    feedbackBodyHtml: '连接 $OC$．由 $DC = DP$ 得 $\\angle DCP = \\angle DPC = \\angle APE$，又 $\\angle OCA = \\angle A$ 且 $\\angle A + \\angle APE = 90^{\\circ}$，故 $\\angle OCA + \\angle DCP = 90^{\\circ}$，$CD$ 为切线（①对）；$P$ 为动点，$PA > PC$ 不一定成立（②错）；在等腰 $\\triangle CDP$ 中 $\\angle CDP = 180^{\\circ} - 2\\angle DCP = 180^{\\circ} - 2(90^{\\circ} - \\angle A) = 2\\angle A$（③对）．'
                  },
                  {
                    slotCode: 'B7',
                    questionId: 'ch30_1_2_l1_g_q13',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '全等+菱形+等边 · 四结论辨析',
                    figureSrc: 'assets/images/ch30_1_2_l1_g_q13_img1.png',
                    figureAlt: 'B7配图',
                    feedbackHeadHtml: 'B7 — 选 C（$3$ 个正确）',
                    feedbackBodyHtml: '连接 $OC$、$OD$，证 $\\triangle PCO \\cong \\triangle PDO$（SSS）得 $\\angle PDO = 90^{\\circ}$（（1）对）；证 $\\triangle CPB \\cong \\triangle DPB$（SAS）得四边相等成菱形（（2）对）；连 $AC$ 证 $\\triangle PCO \\cong \\triangle BCA$（ASA）得 $\\triangle ACO$ 为等边三角形，$\\angle CPO = 30^{\\circ}$，故 $PO = 2CO = AB$（（3）对）；菱形中 $\\angle DPB = \\angle DBP = 30^{\\circ}$，故 $\\angle PDB = 120^{\\circ} \\neq 130^{\\circ}$（（4）错）．'
                  },
                  {
                    slotCode: 'B8',
                    questionId: 'ch30_1_2_l1_g_q6',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '压轴综合 · 双等边三角形构造',
                    figureSrc: 'assets/images/ch30_1_2_l1_g_q6_img1.png',
                    figureAlt: 'B8配图',
                    stemOverrideHtml: '如图，已知 $AB$ 是 $\\odot O$ 的直径，点 $C$ 为 $\\odot O$ 上一点，过点 $C$ 的切线交 $BA$ 延长线于点 $P$，且 $PC = BC$．<br>（1）求证：$AP = AC$；<br>（2）过点 $C$ 作 $CD \\parallel AB$ 交 $\\odot O$ 于点 $D$，若 $AB = 8$，求 $CD$ 的长：[[blank:填数字|4]]．',
                    writeSpace: {
                      headHtml: '综合证明与求解书写区：',
                      lines: 5
                    },
                    feedbackHeadHtml: 'B8 —（1）见解析；（2）$4$',
                    feedbackBodyHtml: '（1）连接 $OC$，$\\angle OCP = \\angle ACB = 90^{\\circ}$ 得 $\\angle PCA = \\angle BCO$；由 $PC = BC$ 与 $OB = OC$ 得 $\\angle P = \\angle B = \\angle BCO = \\angle PCA$，故 $AP = AC$；（2）连接 $OD$，由 $\\angle P + \\angle POC = 90^{\\circ}$ 及 $\\angle PCA + \\angle OCA = 90^{\\circ}$ 且 $\\angle P = \\angle PCA$ 得 $\\angle POC = \\angle OCA$，故 $AC = OA = OC$，$\\angle AOC = 60^{\\circ}$；又 $CD \\parallel AB$ 得 $\\angle OCD = 60^{\\circ}$，且 $OC = OD = 4$，故 $\\triangle COD$ 为等边三角形，$CD = 4$．'
                  }
                ]
              }
            ],
            decisionTable: {
              headers: ['题面核心视觉特征（触发信号）', '连半径后的主路径', '高频易错与破局关键', '对应本卷例题'],
              rows: [
                ['已知圆周角 / 弦切角 / 外角，求未知角', '<b>圆周角/等腰倒角</b>', '连半径得 $90^{\\circ}$ 后，优先找同弧圆心角 $= 2\\times$ 圆周角，或利用半径相等得等腰三角形', 'B1、B6、B8(1)'],
                ['切线旁另有一条垂线，或题设出现平行光线/平行弦', '<b>平行/角平分线转化</b>', '“双垂线必平行”（$OC \\perp l$ 且 $BE \\perp l \\Rightarrow OC \\parallel BE$），配合 $OC = OB$ 必出角平分线', 'B3、B5(1)、B8(2)'],
                ['已知线段长 / $30^{\\circ}$、$45^{\\circ}$ 特殊角，求半径、弧长或阴影面积', '<b>勾股/特殊角定量算</b>', '在切线构成的 $\\text{Rt}\\triangle$ 中设未知数用勾股列方程，或用等面积法求斜边高、割补法求阴影', 'B2、B4、B5(2)、B7']
              ]
            }
          }
        }
      }
    },

    // ========================================================================
    // 5. 九年级 30.1.2 切线的判定 · A/B 间隔双卷（题典网实选 18 题，A/B 零重叠）
    // ========================================================================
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
      questionIds: [
        'ch30_1_2_l1_b_q12', 'ch30_1_2_l1_b_q15', 'ch30_1_2_l1_t_q15', 'ch30_1_2_l1_g_q11', 'ch30_1_2_l1_t_q12',
        'ch30_1_1_g_q7', 'ch30_1_1_g_q3', 'ch30_1_2_l1_g_q15', 'ch30_1_2_l1_b_q1', 'ch30_1_2_l1_b_q9',
        'ch30_1_2_l1_t_q1', 'ch30_1_2_l1_b_q8', 'ch30_1_1_g_q13', 'ch30_1_2_l1_b_q7', 'ch30_1_2_l1_t_q8',
        'ch30_1_2_l1_g_q9', 'ch30_1_2_l1_g_q12', 'ch30_1_2_l1_t_q11'
      ],
      abConfig: {
        version: 1,
        sectionId: 'g9_c30_s1_2',
        sectionCode: '30.1.2',
        kickerLeft: '九年级数学 · 第三十章 30.1.2 圆的切线',
        sheets: {
          A: {
            tabLabel: 'A 卷 · 新授（10 题）',
            kickerRight: 'A 卷 · 新授立模卷（Day 1）· 建议用时 25–30 min',
            title: '切线的判定（A 卷：双路径基础图式建立）',
            selfEvalText: 'A 卷自评：□ 图式已稳，可隔日进 B 卷',
            theoryBanner: {
              heading: 'A 卷教研说明（间隔效应 Day 1 · 双路径分别立模）',
              bodyHtml: '解决“3 题难以立起基础图式”的核心方法：<b>把图式建立与交错辨别按时间拆开</b>。A 卷暂不做去标签混排，而是先把<b>路径 A（连半径，证垂直）</b>跨三种证垂直子模型（三线合一 / 全等传直角 / 导角算 $90^{\\circ}$）用 5 题成对褪去立稳，再用 3 题把<b>路径 B（作垂直，证 $d = r$）</b>从数值计算过渡到几何全等证明，最后以 2 题夯实定义底线。所有 10 题均取自题典网 30.1.1 / 30.1.2 原题库。',
              pills: [
                { text: '引导褪去：样例 → 半成品补全 → 独立迁移', tone: 'indigo' },
                { text: '双路径各自立模（避免未立模先交错）', tone: 'amber' },
                { text: '建议隔 1–2 天再启 B 卷', tone: 'slate' }
              ]
            },
            gate0: {
              enabled: false
            },
            parts: [
              {
                id: 'a_p1',
                tone: 'indigo',
                title: '一、路径 A 立模：直线过圆上已知点 →「连半径，证垂直」（5 题）',
                researchSub: '跨 3 类证垂直子模型 · 成对引导褪去',
                schemaCardHtml: '<strong>路径 A 操作图式：</strong>① 见直线过圆上已知点 $P$，先<b>连半径 $OP$</b>；② 借三线合一 / 全等 / 导角证 <b>$OP \\perp l$（$90^{\\circ}$）</b>；③ 落笔写全<b>“半径 + 垂直”双条件</b>得切线。',
                items: [
                  {
                    slotCode: 'A1',
                    questionId: 'ch30_1_2_l1_b_q12',
                    partLabel: '(1)',
                    procTag: 'P114',
                    role: 'worked',
                    badge: '完整样例 · 零负荷立模',
                    researchBadge: '子模型①：等腰三线合一',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q12_img1.png',
                    figureAlt: 'A1几何图',
                    stemOverrideHtml: '如图，直线 $AB$ 经过 $\\odot O$ 上的点 $C$，并且 $OA = OB$，$CA = CB$．求证：直线 $AB$ 是 $\\odot O$ 的切线．',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【完整样例示范】请边读边圈出“连半径 → 证垂直 → 落双条件”三步',
                      steps: [
                        { code: '步骤 1', html: '<b>证明：</b>连接 $OC$．<span class="ab-step-note">（已知点 $C$ 在 $\\odot O$ 上 → 连半径）</span>' },
                        { code: '步骤 2', html: '$\\because OA = OB$，$CA = CB$，$\\therefore OC \\perp AB$．<span class="ab-step-note">（等腰三角形三线合一 → 证垂直）</span>' },
                        { code: '步骤 3', html: '又 $\\because$ 点 $C$ 在 $\\odot O$ 上，$OC$ 为 $\\odot O$ 的半径，$\\therefore$ 直线 $AB$ 是 $\\odot O$ 的切线．<span class="ab-step-note">（写全双条件）</span>' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：本题起手可以直接“连接 $OC$”走路径 A（而非过 $O$ 作垂线），前提条件是：',
                        options: ['题干已明确“直线 $AB$ 经过 $\\odot O$ 上的点 $C$”', '只要证切线都可以先假设切点存在再连接'],
                        ansIndex: 0,
                        explainHtml: '仅当已知直线过圆上某一定点时才能“连半径，证垂直”；若未指明公共点，严禁先连未知交点！'
                      }
                    },
                    feedbackHeadHtml: 'A1（完整样例 · 等腰三线合一）',
                    feedbackBodyHtml: '连接 $OC$，由 $OA = OB$、$CA = CB$ 得 $OC \\perp AB$，又 $OC$ 为 $\\odot O$ 的半径，故直线 $AB$ 是 $\\odot O$ 的切线．'
                  },
                  {
                    slotCode: 'A2',
                    questionId: 'ch30_1_2_l1_b_q15',
                    partLabel: '(1)',
                    procTag: 'P114',
                    role: 'faded',
                    badge: '半成品补全 · 褪去第 1 阶',
                    researchBadge: '子模型②：全等 SSS 传直角',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q15_img1.png',
                    figureAlt: 'A2几何图',
                    stemOverrideHtml: '如图，$PA$ 是 $\\odot O$ 的切线，$B$ 是 $\\odot O$ 上一点，且 $PB = PA$．求证：$PB$ 是 $\\odot O$ 的切线．',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【补全关键步】把“证垂直”的桥梁换成全等传递',
                      steps: [
                        { code: '步骤 1', html: '<b>证明：</b>连接 $OA$、[[blank:填半径|OB|BO]]．$\\because PA$ 是 $\\odot O$ 的切线，$\\therefore \\angle OAP =$ [[blank:度数|90°|90]]．' },
                        { code: '步骤 2', html: '在 $\\triangle OBP$ 和 $\\triangle OAP$ 中，$OB = OA$，$PB = PA$，[[blank:公共边|OP=OP|PO=PO]]，$\\therefore \\triangle OBP \\cong \\triangle OAP$（[[blank:判定|SSS|sss]]），$\\therefore \\angle OBP = \\angle OAP = 90^{\\circ}$．' },
                        { code: '步骤 3', html: '又 $\\because OB$ 是 $\\odot O$ 的 [[blank:填条件|半径]]，且 $PB \\perp OB$，$\\therefore PB$ 是 $\\odot O$ 的切线．' }
                      ]
                    },
                    feedbackHeadHtml: 'A2（同构补全 · SSS 全等）',
                    feedbackBodyHtml: '填空依次为：$OB$；$90^{\\circ}$；$OP = OP$；$\\text{SSS}$；半径．'
                  },
                  {
                    slotCode: 'A3',
                    questionId: 'ch30_1_2_l1_t_q15',
                    partLabel: '(1)',
                    procTag: '',
                    role: 'transfer',
                    badge: '独立迁移① · 零提示',
                    researchBadge: '子模型②变式：弧中点垂径 + SSS',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q15_img1.png',
                    figureAlt: 'A3几何图',
                    stemOverrideHtml: '如图，$C$ 是以 $AB$ 为直径的 $\\odot O$ 上一点，$F$ 为 $\\overset{\\frown}{BC}$ 的中点，过点 $C$ 作 $\\odot O$ 的切线交 $OF$ 的延长线于点 $E$，连接 $BE$，$BC$，其中 $BC$ 交 $OF$ 于点 $D$．求证：$BE$ 是 $\\odot O$ 的切线．',
                    writeSpace: {
                      headHtml: '独立规范书写（对照 A2，思考如何先得到 $EC = EB$）：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A3（独立迁移① · 弧中点垂径 + SSS）',
                    feedbackBodyHtml: '连接 $OC$．由 $CE$ 为切线得 $\\angle OCE = 90^{\\circ}$；由 $F$ 为 $\\overset{\\frown}{BC}$ 中点得 $OD$ 垂直平分 $BC$，故 $EC = EB$．结合 $OC = OB$、$OE = OE$ 证 $\\triangle OCE \\cong \\triangle OBE$（$\\text{SSS}$），得 $\\angle OBE = 90^{\\circ}$，又 $OB$ 是半径，$\\therefore BE$ 是切线．'
                  },
                  {
                    slotCode: 'A4',
                    questionId: 'ch30_1_2_l1_g_q11',
                    partLabel: '(1)',
                    procTag: '',
                    role: 'faded',
                    badge: '半成品补全 · 换子模型',
                    researchBadge: '子模型③：等边 + 算角证 90°',
                    figureSrc: 'assets/images/ch30_1_2_l1_g_q11_img1.png',
                    figureAlt: 'A4几何图',
                    stemOverrideHtml: '如图，已知 $\\odot O$ 的直径 $AB$ 与弦 $AC$ 的夹角 $\\angle A = 30^{\\circ}$，延长 $AB$ 到点 $P$，使 $PB = OB$，连接 $PC$．求证：$PC$ 是 $\\odot O$ 的切线．',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【弱提示补全】只保留核心转向节点',
                      steps: [
                        { code: '起手', html: '连接 $OC$．由 $OA = OC$ 得 $\\angle OCA = 30^{\\circ}$，外角 $\\angle BOC =$ [[blank:度数|60°|60]]，故 $\\triangle OBC$ 为 [[blank:三角形类型|等边三角形|等边]]．' },
                        { code: '收尾', html: '由 $PB = OB = BC$ 求得 $\\angle P = \\angle BCP =$ [[blank:度数|30°|30]]，$\\therefore \\angle OCP =$ [[blank_wide:算式=90°|∠OCB+∠BCP=60°+30°=90°|60°+30°=90°|90°|90]]，结合半径落结论．' }
                      ]
                    },
                    feedbackHeadHtml: 'A4（半成品补全 · 等边 + 导角）',
                    feedbackBodyHtml: '填空依次为：$60^{\\circ}$；等边三角形；$30^{\\circ}$；$\\angle OCB + \\angle BCP = 60^{\\circ} + 30^{\\circ} = 90^{\\circ}$（或由 $\\angle P + \\angle BOC = 90^{\\circ}$ 得 $\\angle OCP = 90^{\\circ}$）．'
                  },
                  {
                    slotCode: 'A5',
                    questionId: 'ch30_1_2_l1_t_q12',
                    partLabel: '(1)',
                    procTag: '',
                    role: 'transfer',
                    badge: '独立迁移② · 零提示',
                    researchBadge: '子模型③变式：圆周角 + 算角证 90°',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q12_img1.png',
                    figureAlt: 'A5几何图',
                    stemOverrideHtml: '如图，$\\triangle ABC$ 内接于 $\\odot O$，$\\angle B = 60^{\\circ}$，$CD$ 是 $\\odot O$ 的直径，点 $P$ 是 $CD$ 延长线上一点，且 $AP = AC$．求证：$PA$ 为 $\\odot O$ 的切线．',
                    writeSpace: {
                      headHtml: '独立规范书写：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A5（独立迁移② · 圆周角 + 等腰算角）',
                    feedbackBodyHtml: '连接 $OA$．由 $\\angle B = 60^{\\circ}$ 得 $\\angle AOC = 2\\angle B = 120^{\\circ}$．由 $OA = OC$ 得 $\\angle OCA = \\angle OAC = 30^{\\circ}$；由 $AP = AC$ 得 $\\angle P = \\angle ACP = 30^{\\circ}$，$\\angle CAP = 120^{\\circ}$，故 $\\angle PAO = \\angle CAP - \\angle CAO = 90^{\\circ}$，又 $OA$ 为半径，$\\therefore PA$ 为切线．'
                  }
                ]
              },
              {
                id: 'a_p2',
                tone: 'amber',
                title: '二、路径 B 立模：未标明公共点 →「作垂直，证 $d = r$」（3 题）',
                researchSub: '从数值距离过渡到几何全等 · 补齐第二套基础图式',
                schemaCardHtml: '<strong>路径 B 操作图式：</strong>① 题干<b>未指明</b>直线与圆有公共点，切忌直接“连切点”；② 过圆心<b>作垂线段 $OD \\perp l$</b>；③ 通过直角三角形 / 面积法 / 全等或角平分线证 <b>$OD = r$</b>，落结论相切。',
                items: [
                  {
                    slotCode: 'A6',
                    questionId: 'ch30_1_1_g_q7',
                    partLabel: '',
                    procTag: '',
                    role: 'worked',
                    badge: '完整样例 · 路径 B 起手',
                    researchBadge: '30° 直角三角形算 d = r',
                    figureSrc: 'assets/images/ch30_1_1_g_q7_img1.png',
                    figureAlt: 'A6几何图',
                    stemOverrideHtml: '如图，已知 $\\angle BOA = 30^{\\circ}$，$M$ 为 $OB$ 边上一点，以 $M$ 为圆心、$2\\text{ cm}$ 为半径作 $\\odot M$．点 $M$ 在射线 $OB$ 上运动，当 $OM = 4\\text{ cm}$ 时，$\\odot M$ 与直线 $OA$ 的位置关系是________．',
                    workedBox: {
                      tone: 'amber',
                      labelHtml: '【路径 B 样例示范】无已知公共点 → 先作垂线求距离 $d$',
                      steps: [
                        { code: '步骤 1', html: '过点 $M$ 作 $MC \\perp OA$ 于点 $C$．<span class="ab-step-note">（作垂直）</span>' },
                        { code: '步骤 2', html: '在 $\\text{Rt}\\triangle OMC$ 中，$\\angle BOA = 30^{\\circ}$，$OM = 4\\text{ cm}$，$\\therefore MC = \\frac{1}{2}OM = 2\\text{ cm}$．' },
                        { code: '步骤 3', html: '$\\because d = MC = 2\\text{ cm} = r$，$\\therefore \\odot M$ 与直线 $OA$ <b>相切</b>．<span class="ab-step-note">（证 $d = r$）</span>' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：此处不能写“设切点为 $C$，连 $MC$ 得 $MC \\perp OA$”的原因是：',
                        options: ['相切是待证结论，直线与圆尚无已知公共点', '含 $30^{\\circ}$ 角的三角形不能连半径'],
                        ansIndex: 0,
                        explainHtml: '未标明公共点时若先设切点再得垂直属于“循环论证”，必须先作垂线段 $MC \\perp OA$，再算 $MC = r$．'
                      }
                    },
                    feedbackHeadHtml: 'A6（完整样例 · 路径 B）— 相切',
                    feedbackBodyHtml: '过 $M$ 作 $MC \\perp OA$ 于 $C$，在含 $30^{\\circ}$ 角的 $\\text{Rt}\\triangle OMC$ 中 $MC = \\frac{1}{2}OM = 2\\text{ cm} = r$，故相切．'
                  },
                  {
                    slotCode: 'A7',
                    questionId: 'ch30_1_1_g_q3',
                    partLabel: '',
                    procTag: '',
                    role: 'faded',
                    badge: '半成品补全 · 面积法求 d',
                    researchBadge: '勾股 + 等面积法算 d = r',
                    figureSrc: 'assets/images/ch30_1_1_g_q3_img1.png',
                    figureAlt: 'A7几何图',
                    workedBox: {
                      tone: 'amber',
                      labelHtml: '【补全思路】',
                      steps: [
                        { code: '提示', html: '先由勾股定理得 $AB =$ [[blank:斜边|5]]；过 $C$ 作 $CD \\perp AB$，由等面积法得 $CD =$ [[blank:高|12/5|2.4]]，相切即 $r = CD$．' }
                      ]
                    },
                    feedbackHeadHtml: 'A7（路径 B 补全 · 面积法）— 选 A',
                    feedbackBodyHtml: '$AB = 5$，作 $CD \\perp AB$，由 $\\frac{1}{2}AB \\cdot CD = \\frac{1}{2}AC \\cdot BC$ 得 $CD = \\frac{12}{5}$，故 $r = \\frac{12}{5}$．'
                  },
                  {
                    slotCode: 'A8',
                    questionId: 'ch30_1_2_l1_g_q15',
                    partLabel: '(1)',
                    procTag: '',
                    role: 'transfer',
                    badge: '独立迁移 · 几何证明版',
                    researchBadge: '无已知交点 → 作 OE⊥AC 证 OE=OM',
                    figureSrc: 'assets/images/ch30_1_2_l1_g_q15_img1.png',
                    figureAlt: 'A8几何图',
                    stemOverrideHtml: '等腰 $\\triangle ABC$ 中，$AB = AC$，点 $O$ 为 $BC$ 边中点，如图，以 $O$ 为圆心作圆与 $AB$ 相切于点 $M$．求证：$AC$ 是 $\\odot O$ 的切线．',
                    writeSpace: {
                      headHtml: '独立规范书写（注意：$AC$ 与 $\\odot O$ 未标明交点，先作垂线再证等于半径 $OM$）：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A8（路径 B 独立迁移 · 作垂线 + AAS 全等）',
                    feedbackBodyHtml: '作 $OE \\perp AC$ 于点 $E$，连接 $OM$、$OA$．由 $AB = AC$ 且 $O$ 为 $BC$ 中点得 $\\angle BAO = \\angle CAO$；由 $AB$ 切 $\\odot O$ 于 $M$ 得 $\\angle AMO = \\angle AEO = 90^{\\circ}$，又 $OA = OA$，$\\therefore \\triangle AMO \\cong \\triangle AEO$（$\\text{AAS}$），$\\therefore OE = OM$（即 $d = r$），$\\therefore AC$ 是 $\\odot O$ 的切线．'
                  }
                ]
              },
              {
                id: 'a_p3',
                tone: 'emerald',
                title: '三、当堂微巩固：概念底线与垂直角定位（2 题）',
                researchSub: '收口检验“半径外端 + 垂直”与“d = r”',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'A9',
                    questionId: 'ch30_1_2_l1_b_q1',
                    partLabel: '',
                    procTag: 'P114',
                    role: 'transfer',
                    badge: '概念辨析',
                    researchBadge: '',
                    feedbackHeadHtml: 'A9 — 选 D',
                    feedbackBodyHtml: 'A 漏“有且仅有一个”，B 漏“垂直”，C 漏“经过半径外端”，D 符合切线判定（$d = r$）．'
                  },
                  {
                    slotCode: 'A10',
                    questionId: 'ch30_1_2_l1_b_q9',
                    partLabel: '',
                    procTag: 'P114',
                    role: 'transfer',
                    badge: '角度定位',
                    researchBadge: '',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q9_img1.png',
                    figureAlt: 'A10几何图',
                    stemOverrideHtml: '如图，$A$、$B$ 是 $\\odot O$ 上的两点，$AC$ 是过点 $A$ 的一条直线．如果 $\\angle AOB = 120^{\\circ}$，那么当 $\\angle CAB$ 的度数等于 [[blank:填数字|60|60°]] $^{\\circ}$ 时，$AC$ 才能成为 $\\odot O$ 的切线．',
                    feedbackHeadHtml: 'A10 — 填 $60$',
                    feedbackBodyHtml: '由 $OA = OB$、$\\angle AOB = 120^{\\circ}$ 得 $\\angle OAB = 30^{\\circ}$，当 $OA \\perp AC$ 时 $\\angle CAB = 90^{\\circ} - 30^{\\circ} = 60^{\\circ}$．'
                  }
                ]
              }
            ],
            bridgeCard: {
              html: '<strong>温故提示：</strong>A 卷已把路径 A、B 两套图式立稳。建议<b>间隔 1–2 天</b>后再做 B 卷，在轻微遗忘的状态下启动去标签交错提取，记忆固化效果最佳。',
              ctaLabel: '前往 B 卷 →'
            },
            decisionTable: null
          },

          B: {
            tabLabel: 'B 卷 · 隔日巩固（8 题）',
            kickerRight: 'B 卷 · 隔日交错与综合卷（Day 2–3）· 建议用时 25 min',
            title: '切线的判定（B 卷：去标签交错判别与综合拓展）',
            selfEvalText: '要求：先点选「路径预判」，全卷做完再对答案',
            theoryBanner: {
              heading: 'B 卷教研说明（间隔效应 Day 2–3 · 专长反转接管 + 去标签交错 + 合意困难）',
              bodyHtml: '完成 A 卷并间隔 1–2 天后，学习者已具备双路径基础图式。此时<b>专长反转效应</b>生效：多余的样例与提示反而会干扰提取，因此 B 卷<b>撤除全部脚手架与路径标签</b>，混合概念陷阱、勾股逆定理、路径 B 面积法提取、开放补条件（生成效应）与综合证明，并强制先在每题顶部点选<b>「路径预判」微格</b>，完成全卷后再开启延迟反馈。全部 8 题与 A 卷零重叠。',
              pills: [
                { text: '专长反转：零样例、零路径标签', tone: 'amber' },
                { text: '交错练习：双路径 + 概念 + 开放补条件混排', tone: 'indigo' },
                { text: '合意困难：路径预判 + 综合证明 + 延迟反馈', tone: 'emerald' }
              ]
            },
            strategyOptions: [
              { id: 'A', label: '连半径，证垂直' },
              { id: 'B', label: '作垂直，证 d=r' },
              { id: 'concept', label: '概念/逆定理直判' }
            ],
            parts: [
              {
                id: 'b_p1',
                tone: 'amber',
                title: '一、混排辨析（6 题 · 先选路径，再作答）',
                researchSub: '混合概念 / 勾股逆定理 / 路径 B / 平行导角 / 开放补条件',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B1',
                    questionId: 'ch30_1_2_l1_t_q1',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '概念陷阱 · 漏“外”字',
                    strategyAnswer: 'concept',
                    feedbackHeadHtml: 'B1 — 选 A（路径：概念直判）',
                    feedbackBodyHtml: 'A 漏“外”字，半径有两个端点，过圆心且垂直于半径的直线与圆相交，不是切线．'
                  },
                  {
                    slotCode: 'B2',
                    questionId: 'ch30_1_2_l1_b_q8',
                    partLabel: '',
                    procTag: 'P114',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '勾股逆定理判垂直',
                    strategyAnswer: 'A',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q8_img1.png',
                    figureAlt: 'B2几何图',
                    feedbackHeadHtml: 'B2 — 选 B（路径 A：连半径 + 勾股逆定理）',
                    feedbackBodyHtml: '$5^{2} + 12^{2} = 169 = 13^{2}$，故 $\\angle OAP = 90^{\\circ}$，又 $OA$ 为半径，$\\therefore PA$ 与 $\\odot O$ 相切．'
                  },
                  {
                    slotCode: 'B3',
                    questionId: 'ch30_1_1_g_q13',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '路径 B 隔日提取 · 面积法比 d 与 r',
                    strategyAnswer: 'B',
                    figureSrc: 'assets/images/ch30_1_1_g_q13_img1.png',
                    figureAlt: 'B3几何图',
                    stemOverrideHtml: '如图，在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB = 90^{\\circ}$，$AC = 8$，$BC = 6$．以点 $C$ 为圆心，分别以下面给出的 $r$ 为半径作圆，试问所作的圆与斜边 $AB$ 所在的直线分别有怎样的位置关系？请说明理由．<br>（1）$r = 4$；　（2）$r = 4.8$；　（3）$r = 5$．',
                    writeSpace: {
                      headHtml: '简述求 $d$ 过程并写出（1）（2）（3）结论：',
                      lines: 3
                    },
                    feedbackHeadHtml: 'B3 —（1）相离；（2）相切；（3）相交（路径 B：作垂直，比 $d$ 与 $r$）',
                    feedbackBodyHtml: '由勾股定理得 $AB = 10$．作 $CD \\perp AB$ 于 $D$，由等面积法得 $CD = \\frac{6 \\times 8}{10} = 4.8$，即 $d = 4.8$．（1）$4 < 4.8$ 相离；（2）$4.8 = 4.8$ 相切；（3）$5 > 4.8$ 相交．'
                  },
                  {
                    slotCode: 'B4',
                    questionId: 'ch30_1_2_l1_b_q7',
                    partLabel: '',
                    procTag: 'P114',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '平行 / 导角条件辨析',
                    strategyAnswer: 'A',
                    figureSrc: 'assets/images/ch30_1_2_l1_b_q7_img1.png',
                    figureAlt: 'B4几何图',
                    feedbackHeadHtml: 'B4 — 选 D（路径 A：平行 / 导角）',
                    feedbackBodyHtml: 'A、B、C 均可推得 $OC \\parallel AE$ 或 $\\angle OCA + \\angle ACE = 90^{\\circ}$，从而 $OC \\perp CD$；D 仅得等边 $\\triangle OAC$，无法确定 $\\angle OCD = 90^{\\circ}$．'
                  },
                  {
                    slotCode: 'B5',
                    questionId: 'ch30_1_2_l1_t_q8',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '多条件诊断 · 平行 + 直径互余',
                    strategyAnswer: 'A',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q8_img1.png',
                    figureAlt: 'B5几何图',
                    feedbackHeadHtml: 'B5 — 选 C（路径 A：平行 + 直径互余）',
                    feedbackBodyHtml: '甲由 $AP \\parallel BQ$ 与 $\\angle ABQ = 90^{\\circ}$ 得 $\\angle BAP = 90^{\\circ}$；丙由直径得 $\\angle ACP = 90^{\\circ}$，$\\angle CAP + \\angle P = 90^{\\circ}$，代换 $\\angle BAC = \\angle P$ 得 $\\angle BAP = 90^{\\circ}$；乙无法推出直角．'
                  },
                  {
                    slotCode: 'B6',
                    questionId: 'ch30_1_2_l1_g_q9',
                    partLabel: '',
                    procTag: '',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '生成效应 · 开放补条件',
                    strategyAnswer: 'A',
                    figureSrc: 'assets/images/ch30_1_2_l1_g_q9_img1.png',
                    figureAlt: 'B6几何图',
                    stemOverrideHtml: '如图，$AB$ 是 $\\odot O$ 的直径，$\\odot O$ 交 $BC$ 于 $D$，$DE \\perp AC$，垂足为 $E$，请你添加一个条件，使 $DE$ 是 $\\odot O$ 的切线，你所添加的条件是 [[blank_wide:如 BD=CD 或 AB=AC|BD=CD|AB=AC|OD∥AC|OD//AC|∠B=∠C]]．',
                    feedbackHeadHtml: 'B6 — 填 $BD = CD$ 或 $AB = AC$（答案不唯一，路径 A）',
                    feedbackBodyHtml: '连接 $OD$．若 $BD = CD$，由 $OA = OB$ 得中位线 $OD \\parallel AC$，结合 $DE \\perp AC$ 得 $OD \\perp DE$；若 $AB = AC$，连 $AD$ 由直径得 $AD \\perp BC$，三线合一同样得 $BD = CD$．'
                  }
                ]
              },
              {
                id: 'b_p2',
                tone: 'emerald',
                title: '二、综合拓展（2 题 · 多模型综合证明）',
                researchSub: '垂径 / 垂直平分线 / 相似三角形与切线判定综合',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B7',
                    questionId: 'ch30_1_2_l1_g_q12',
                    partLabel: '(2)',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '垂径 + 垂直平分线 + 互余转角',
                    figureSrc: 'assets/images/ch30_1_2_l1_g_q12_img1.png',
                    figureAlt: 'B7几何图',
                    stemOverrideHtml: '如图，$AB$ 是 $\\odot O$ 的直径，弦 $CD \\perp AB$，垂足为 $H$，$E$ 为 $\\overset{\\frown}{BD}$ 上一点，连接 $AE$ 交 $CD$ 于点 $F$，$EF$ 的垂直平分线交 $CD$ 的延长线于点 $G$，连接 $GE$．求证：$EG$ 是 $\\odot O$ 的切线．',
                    writeSpace: {
                      headHtml: '规范书写证明过程：',
                      lines: 5
                    },
                    feedbackHeadHtml: 'B7（综合拓展 · 垂径 + 垂直平分线 + 互余转角）',
                    feedbackBodyHtml: '连接 $OE$．由垂直平分线得 $GE = GF$，$\\therefore \\angle GEF = \\angle GFE = \\angle AFH$．由 $CD \\perp AB$ 得 $\\angle A + \\angle AFH = 90^{\\circ}$；又 $OA = OE$ 得 $\\angle A = \\angle OEA$，$\\therefore \\angle OEA + \\angle GEF = 90^{\\circ}$，即 $OE \\perp EG$，又 $OE$ 为半径，$\\therefore EG$ 是切线．'
                  },
                  {
                    slotCode: 'B8',
                    questionId: 'ch30_1_2_l1_t_q11',
                    partLabel: '(1)',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '直径圆周角 + 相似三角形 + 平行传直角',
                    figureSrc: 'assets/images/ch30_1_2_l1_t_q11_img1.png',
                    figureAlt: 'B8几何图',
                    stemOverrideHtml: '如图，$F$ 是 $\\triangle ABC$ 的边 $AB$ 上的一点，以 $AF$ 为直径的 $\\odot O$ 与 $BC$ 相交于点 $D$，与 $AC$ 相交于点 $E$，且满足 $\\triangle ACD \\sim \\triangle ADF$．求证：$BC$ 是 $\\odot O$ 的切线．',
                    writeSpace: {
                      headHtml: '规范书写证明过程：',
                      lines: 5
                    },
                    feedbackHeadHtml: 'B8（综合拓展 · 直径圆周角 + 相似 + 平行传直角）',
                    feedbackBodyHtml: '连接 $OD$．由直径 $AF$ 得 $\\angle ADF = 90^{\\circ}$；由 $\\triangle ACD \\sim \\triangle ADF$ 得 $\\angle CAD = \\angle DAF$ 且 $\\angle C = \\angle ADF = 90^{\\circ}$．由 $OA = OD$ 得 $\\angle DAF = \\angle ADO$，$\\therefore \\angle CAD = \\angle ADO$，$\\therefore AC \\parallel OD$，$\\therefore \\angle BDO = \\angle C = 90^{\\circ}$，又 $OD$ 为半径，$\\therefore BC$ 是切线．'
                  }
                ]
              }
            ],
            decisionTable: {
              headers: ['题干触发特征', '优先路径', '常见证垂直 / 证等距手段', '必写落脚句'],
              rows: [
                ['直线经过圆上已知点（有公共点）', '<b>路径 A：连半径，证垂直</b>', '三线合一、全等传直角、勾股逆定理、平行传直角、互余转角', '半径 + 垂直 $\\Rightarrow$ 切线'],
                ['未标明直线与圆的公共点', '<b>路径 B：作垂直，证 $d = r$</b>', '含 $30^{\\circ}$ 直角三角形、等面积法求高、角平分线 / AAS 全等证垂线段等于半径', '$OD \\perp l$ 且 $OD = r \\Rightarrow$ 相切']
              ]
            }
          }
        }
      }
    },

    // ========================================================================
    // 6. 九年级 30.2 三角形的内切圆 · A/B 间隔双卷（题典网实选 19 题，A/B 零重叠）
    // ========================================================================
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
      questionIds: [
        'ch30_2_b_q4', 'ch30_2_b_q8', 'ch30_2_g_q5', 'ch30_2_b_q7',
        'ch30_2_b_q1', 'ch30_2_b_q6', 'ch30_2_g_q2',
        'ch30_2_b_q9', 'ch30_2_b_q12', 'ch30_2_b_q13',
        'ch30_2_g_q3', 'ch30_2_b_q3', 'ch30_1_2_l2_b_q6', 'ch30_2_b_q2', 'ch30_2_b_q11', 'ch30_2_b_q5',
        'ch30_2_b_q10', 'ch30_2_b_q14', 'ch30_2_b_q15'
      ],
      abConfig: {
        version: 1,
        sectionId: 'g9_c30_s2',
        sectionCode: '30.2',
        kickerLeft: '九年级数学 · 第三十章 30.2 三角形的内切圆',
        sheets: {
          A: {
            tabLabel: 'A 卷 · 新授（10 题）',
            kickerRight: 'A 卷 · 新授立模卷（Day 1）· 建议用时 25 min',
            title: '三角形的内切圆（A 卷：半径面积周长与内心求角立模）',
            selfEvalText: 'A 卷自评：□ 面积公式 $S=\\frac{1}{2}Cr$、直角半径公式与内心张角已稳，可隔日进 B 卷',
            theoryBanner: {
              heading: 'A 卷教研说明（间隔效应 Day 1 · 分路径成对引导褪去）',
              bodyHtml: '本卷围绕 <b>30.2 三角形的内切圆</b> 的两条核心程序性技能分块建构：先以 4 题立稳<b>路径 A（求内切圆半径与面积周长关系）</b>，再以 3 题立稳<b>路径 B（利用内心角平分线性质求角，专防与外心圆心角混淆）</b>，最后用 3 题完成“切线剪角 + 切线长设元 + 直角半径公式推导”当堂联用巩固。题目全部实选自题典网 30.2 原库。',
              pills: [
                { text: '求内切圆半径与面积周长关系（4 题）', tone: 'indigo' },
                { text: '利用内心角平分线性质求角（3 题）', tone: 'amber' },
                { text: '当堂联用巩固（3 题）', tone: 'emerald' }
              ]
            },
            gate0: {
              enabled: true,
              promptHtml: '<strong>基础自测：</strong>如果你已熟练掌握 $S = \\frac{1}{2}Cr$ 与 $r = \\frac{a + b - c}{2}$，且能清晰避开“将内心张角 $\\angle BIC = 90^{\\circ} + \\frac{1}{2}\\angle A$ 与外心圆心角 $\\angle BOC = 2\\angle A$ 混淆”，建议跳过样例支架直奔 B 卷。',
              ctaLabel: '直达 B 卷 →'
            },
            parts: [
              {
                id: 'a_p1',
                tone: 'indigo',
                title: '一、路径 A 立模：求三角形内切圆半径与面积周长关系（4 题）',
                researchSub: '引导褪去：面积公式热身 → 切线长+面积样例 → 直角半径补全 → 外切四边形迁移',
                schemaCardHtml: '<strong>内切圆半径与面积周长图式：</strong>① 见内切圆求面积或半径，连圆心与三顶点拆成三个小三角形，套用 <b>$S = \\frac{1}{2}Cr$</b>（$C$ 为周长，$r$ 为内切圆半径）；② 见直角三角形内切圆，直接用 <b>$r = \\frac{a + b - c}{2}$</b>（或等面积法 $r = \\frac{ab}{a + b + c}$）；③ 见切点线段长或外切四边形周长，用<b>切线长定理</b>设元等量代换．',
                items: [
                  {
                    slotCode: 'A1',
                    questionId: 'ch30_2_b_q4',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'warmup',
                    badge: '热身',
                    researchBadge: '面积公式 S = 1/2 Cr',
                    figureSrc: 'assets/images/ch30_2_b_q4_img1.png',
                    figureAlt: 'A1内切圆面积配图',
                    feedbackHeadHtml: 'A1 — 选 C（$26$）',
                    feedbackBodyHtml: '连接 $OA$、$OB$、$OC$ 及切点半径 $OD$、$OE$、$OF$，由面积分割公式得 $S_{\\triangle ABC} = \\frac{1}{2}Cr = \\frac{1}{2} \\times 26 \\times 2 = 26$．'
                  },
                  {
                    slotCode: 'A2',
                    questionId: 'ch30_2_b_q8',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'worked',
                    badge: '例题示范',
                    researchBadge: '切线长定周长 + 面积公式',
                    figureSrc: 'assets/images/ch30_2_b_q8_img1.png',
                    figureAlt: 'A2切线长求面积配图',
                    stemOverrideHtml: '如图，半径为 $1$ 的 $\\odot O$ 与 $\\triangle ABC$ 的边分别相切于点 $D$、$E$、$F$，若 $AD = 2$，$BE = 4$，$CE = 3$，则 $\\triangle ABC$ 的面积为 [[blank:填数字|9]]．',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【完整样例示范】先用切线长定理凑齐周长 $C$，再套用 $S = \\frac{1}{2}Cr$',
                      steps: [
                        { code: '切线长转换', html: '由切线长定理得 $AF = AD = 2$，$BD = BE = 4$，$CF = CE = 3$．' },
                        { code: '求周长', html: '$\\triangle ABC$ 的周长 $C = 2(AD + BE + CE) = 2 \\times (2 + 4 + 3) = 18$．' },
                        { code: '套公式', html: '由 $S = \\frac{1}{2}Cr$ 得 $S_{\\triangle ABC} = \\frac{1}{2} \\times 18 \\times 1 =$ <b>$9$</b>．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：计算周长 $C = 2(AD + BE + CE)$ 后再套用 $S = \\frac{1}{2}Cr$ 的核心依据是：',
                        options: ['从各顶点引出的两条切线长相等，且内切圆半径是拆出的三个小三角形的高', '内切圆的半径等于三角形三条边长的平均值'],
                        ansIndex: 0,
                        explainHtml: '连接圆心与三顶点可将 $\\triangle ABC$ 拆成三个以三边为底、以内切圆半径 $r$ 为高的小三角形，故 $S = \\frac{1}{2}Cr$．'
                      }
                    },
                    feedbackHeadHtml: 'A2（完整样例）— 填 $9$',
                    feedbackBodyHtml: '由切线长定理得周长 $C = 2(2 + 4 + 3) = 18$，再由 $S = \\frac{1}{2}Cr = \\frac{1}{2} \\times 18 \\times 1 = 9$．'
                  },
                  {
                    slotCode: 'A3',
                    questionId: 'ch30_2_g_q5',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'faded',
                    badge: '步骤补全',
                    researchBadge: '直角三角形内切圆半径',
                    figureSrc: 'assets/images/ch30_2_g_q5_img1.png',
                    figureAlt: 'A3直角三角形内切圆配图',
                    workedBox: {
                      tone: 'indigo',
                      labelHtml: '【补全关键步】先由勾股定理求斜边，再套用 $r = \\frac{a + b - c}{2}$',
                      steps: [
                        { code: '算斜边', html: '在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C = 90^{\\circ}$，$AC = 6$，$BC = 8$，由勾股定理得 $AB =$ [[blank:填斜边|10]]；' },
                        { code: '求半径', html: '代入直角三角形内切圆半径公式 $r = \\frac{AC + BC - AB}{2} =$ [[blank:填半径|2]]（或等面积法 $r = \\frac{6 \\times 8}{6 + 8 + 10} = 2$）．' }
                      ]
                    },
                    feedbackHeadHtml: 'A3 — 选 B（填空依次为 $10$、$2$）',
                    feedbackBodyHtml: '由勾股定理得斜边 $AB = \\sqrt{6^{2} + 8^{2}} = 10$，故内切圆半径 $r = \\frac{6 + 8 - 10}{2} = 2$．'
                  },
                  {
                    slotCode: 'A4',
                    questionId: 'ch30_2_b_q7',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'transfer',
                    badge: '独立练习',
                    researchBadge: '圆外切四边形对边和相等',
                    figureSrc: 'assets/images/ch30_2_b_q7_img1.png',
                    figureAlt: 'A4外切四边形配图',
                    stemOverrideHtml: '如图，$\\odot O$ 的外切四边形 $ABCD$ 中相邻的三条边 $AB:BC:CD = 3:4:5$，周长为 $32$，则 $AD =$ [[blank:填数字|8]]．',
                    feedbackHeadHtml: 'A4 — 填 $8$',
                    feedbackBodyHtml: '由切线长定理知圆外切四边形两组对边之和相等，即 $AB + CD = BC + AD = \\frac{1}{2} \\times 32 = 16$．设 $AB = 3k$、$BC = 4k$、$CD = 5k$，则 $3k + 5k = 16 \\Rightarrow k = 2$，故 $BC = 8$，$AD = 16 - 8 = 8$．'
                  }
                ]
              },
              {
                id: 'a_p2',
                tone: 'amber',
                title: '二、路径 B 立模：利用内心角平分线性质求角（3 题）',
                researchSub: '引导褪去：正向张角热身 → 内心定义样例 → 逆向反推顶角迁移',
                schemaCardHtml: '<strong>内心角平分线求角图式：</strong>① 三角形的内心 $I$ 是三条<b>内角平分线的交点</b>（到三边距离相等）；② 核心张角公式：<b>$\\angle BIC = 90^{\\circ} + \\frac{1}{2}\\angle A$</b>（既可正向求 $\\angle BIC$，也可逆向反推 $\\angle A$）．<br><strong>高频雷区警报：</strong>严防将内心张角 <b>$\\angle BIC = 90^{\\circ} + \\frac{1}{2}\\angle A$</b> 与外心圆心角 <b>$\\angle BOC = 2\\angle A$</b> 混淆！',
                items: [
                  {
                    slotCode: 'A5',
                    questionId: 'ch30_2_b_q1',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'warmup',
                    badge: '热身',
                    researchBadge: '正向套用内心张角公式',
                    figureSrc: 'assets/images/ch30_2_b_q1_img1.png',
                    figureAlt: 'A5内心求角配图',
                    feedbackHeadHtml: 'A5 — 选 B（$120^{\\circ}$）',
                    feedbackBodyHtml: '点 $I$ 为 $\\triangle ABC$ 的内心，故 $BI$、$CI$ 平分 $\\angle ABC$、$\\angle ACB$，直接得 $\\angle BIC = 90^{\\circ} + \\frac{1}{2}\\angle A = 90^{\\circ} + 30^{\\circ} = 120^{\\circ}$．'
                  },
                  {
                    slotCode: 'A6',
                    questionId: 'ch30_2_b_q6',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'worked',
                    badge: '例题示范',
                    researchBadge: '内心即内角平分线交点',
                    figureSrc: 'assets/images/ch30_2_b_q6_img1.png',
                    figureAlt: 'A6内心角平分线配图',
                    stemOverrideHtml: '如图，点 $I$ 为 $\\triangle ABC$ 的内心，若 $\\angle BAC = 80^{\\circ}$，则 $\\angle BAI$ 的度数为 [[blank:填度数|40°|40]]．',
                    workedBox: {
                      tone: 'amber',
                      labelHtml: '【完整样例示范】回归定义：内心 = 三条内角平分线的交点',
                      steps: [
                        { code: '定性质', html: '$\\because$ 点 $I$ 是 $\\triangle ABC$ 的内心，$\\therefore AI$ 平分 $\\angle BAC$．' },
                        { code: '求角度', html: '$\\therefore \\angle BAI = \\frac{1}{2}\\angle BAC = \\frac{1}{2} \\times 80^{\\circ} =$ <b>$40^{\\circ}$</b>．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：点 $I$ 为 $\\triangle ABC$ 的内心时，连线 $AI$、$BI$、$CI$ 具备的几何性质是：',
                        options: ['分别平分三角形的三个内角（内心是角平分线交点）', '分别垂直平分三角形的三条边（外心是垂直平分线交点）'],
                        ansIndex: 0,
                        explainHtml: '内心是三条内角平分线的交点（到三边距离相等），外心才是三边垂直平分线的交点（到三顶点距离相等），切勿混淆．'
                      }
                    },
                    feedbackHeadHtml: 'A6（完整样例）— 填 $40^{\\circ}$',
                    feedbackBodyHtml: '点 $I$ 为内心，故 $AI$ 平分 $\\angle BAC$，$\\angle BAI = \\frac{1}{2}\\angle BAC = 40^{\\circ}$．'
                  },
                  {
                    slotCode: 'A7',
                    questionId: 'ch30_2_g_q2',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'transfer',
                    badge: '独立练习',
                    researchBadge: '识破“点 O 实为内心”+ 逆推顶角',
                    figureSrc: 'assets/images/ch30_2_g_q2_img1.png',
                    figureAlt: 'A7内心逆推顶角配图',
                    feedbackHeadHtml: 'A7 — 选 A（$54^{\\circ}$）',
                    feedbackBodyHtml: '注意本题 $O$ 是<b>内切圆</b>圆心（即内心，非外心），故 $\\angle BOC = 90^{\\circ} + \\frac{1}{2}\\angle A = 117^{\\circ}$，解得 $\\angle A = 2(117^{\\circ} - 90^{\\circ}) = 54^{\\circ}$．'
                  }
                ]
              },
              {
                id: 'a_p3',
                tone: 'emerald',
                title: '三、当堂联用过渡与巩固检验（3 题）',
                researchSub: '切线剪角母型 → 切线长设元+面积法补全 → 直角内切圆公式推导',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'A8',
                    questionId: 'ch30_2_b_q9',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'worked',
                    badge: '例题示范',
                    researchBadge: '切线剪角 · 折线周长翻折',
                    figureSrc: 'assets/images/ch30_2_b_q9_img1.png',
                    figureAlt: 'A8切线剪角配图',
                    stemOverrideHtml: '如图所示的是周长为 $15\\text{ cm}$ 的三角形纸片 $ABC$，小刚想用剪刀剪出它的内切圆 $\\odot O$，他先沿着与 $\\odot O$ 相切的 $DE$ 剪下了一个三角形纸片 $BDE$．若 $AC = 4\\text{ cm}$，则三角形纸片 $BDE$ 的周长为 [[blank:填数字|7]] $\\text{cm}$．',
                    workedBox: {
                      tone: 'emerald',
                      labelHtml: '【完整样例示范】“沿切线剪一刀”母型：把折线 $DE$ 翻折为两条切线长',
                      steps: [
                        { code: '切线翻折', html: '设 $\\odot O$ 与 $AB$、$BC$、$DE$、$AC$ 分别切于 $M$、$N$、$P$、$Q$．由切线长定理得 $DM = DP$，$EN = EP$，故 $C_{\\triangle BDE} = BD + DE + BE = (BD + DM) + (BE + EN) = BM + BN$．' },
                        { code: '整体扣减', html: '又 $AM = AQ$，$CN = CQ$，得 $AM + CN = AC = 4\\text{ cm}$，故 $C_{\\triangle BDE} = C_{\\triangle ABC} - 2AC = 15 - 2 \\times 4 =$ <b>$7\\text{ cm}$</b>．' }
                      ],
                      selfExplain: {
                        promptHtml: '关键追问：沿内切圆任意切线 $DE$ 剪下 $\\triangle BDE$，其周长恒等于 $C_{\\triangle ABC} - 2AC$ 而与切线倾角无关，原因是：',
                        options: ['切线 $DE$ 被切点分成的两段恰好等于 $DM$、$EN$，周长恒等于定值 $BM + BN$', '剪下的 $\\triangle BDE$ 一定与原 $\\triangle ABC$ 相似'],
                        ansIndex: 0,
                        explainHtml: '无论切线 $DE$ 如何摆动，利用切线长定理折叠后，$\\triangle BDE$ 的周长恒等于从顶点 $B$ 到内切圆的两条切线长之和 $BM + BN = C_{\\triangle ABC} - 2AC$．'
                      }
                    },
                    feedbackHeadHtml: 'A8（完整样例）— 填 $7$',
                    feedbackBodyHtml: '由切线长定理翻折 $DE$，得 $C_{\\triangle BDE} = C_{\\triangle ABC} - 2AC = 15 - 8 = 7\\text{ cm}$．'
                  },
                  {
                    slotCode: 'A9',
                    questionId: 'ch30_2_b_q12',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'faded',
                    badge: '步骤补全',
                    researchBadge: '切线长设元 + 等面积法求半径',
                    figureSrc: 'assets/images/ch30_2_b_q12_img1.png',
                    figureAlt: 'A9切线长设元与半径配图',
                    workedBox: {
                      tone: 'emerald',
                      labelHtml: '【补全关键步】第（1）问用切线长设元，第（2）问用 $S = \\frac{1}{2}Cr$',
                      steps: [
                        { code: '（1）求 AF', html: '设 $AF = AE = x$，则 $BD = 13 - x$，$CD = 15 - x$，由 $(13 - x) + (15 - x) = 14$ 解得 $AF =$ [[blank:填数字|7|7cm]] $\\text{cm}$；' },
                        { code: '（2）求 OD', html: '半周长 $\\frac{C}{2} = \\frac{13 + 14 + 15}{2} =$ [[blank:填半周长|21|21cm]] $\\text{cm}$，由 $S = \\frac{1}{2}C \\cdot OD$ 得 $OD = 84 \\div 21 =$ [[blank:填半径|4|4cm]] $\\text{cm}$．' }
                      ]
                    },
                    writeSpace: {
                      headHtml: '规范书写（1）（2）完整解答过程：',
                      lines: 3
                    },
                    feedbackHeadHtml: 'A9 —（1）$7\\text{ cm}$；（2）$4\\text{ cm}$',
                    feedbackBodyHtml: '（1）设 $AF = AE = x$，则 $BF = BD = 13 - x$，$CE = CD = 15 - x$，由 $(13 - x) + (15 - x) = 14$ 解得 $x = 7$，即 $AF = 7\\text{ cm}$；<br>（2）连接 $OA$、$OB$、$OC$ 及切点半径 $OD$、$OE$、$OF$，周长 $C = 42\\text{ cm}$，由 $S_{\\triangle ABC} = \\frac{1}{2}C \\cdot OD = 84$ 得 $OD = 4\\text{ cm}$．'
                  },
                  {
                    slotCode: 'A10',
                    questionId: 'ch30_2_b_q13',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'transfer',
                    badge: '独立练习',
                    researchBadge: '直角三角形内切圆半径公式推导与应用',
                    figureSrc: 'assets/images/ch30_2_b_q13_img1.png',
                    figureAlt: 'A10直角内切圆公式推导配图',
                    writeSpace: {
                      headHtml: '独立规范书写（1）证明与（2）求解过程：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'A10 —（1）见解析；（2）$r = 2$',
                    feedbackBodyHtml: '（1）连接 $OD$、$OE$．由切线性质与 $\\angle C = 90^{\\circ}$ 得四边形 $ODCE$ 为矩形，又 $OD = OE = r$，故为正方形，得 $CD = CE = r$．由切线长定理得 $BD = BF = a - r$，$AE = AF = b - r$，相加得 $c = a + b - 2r$，即证 $r = \\frac{a + b - c}{2}$；<br>（2）由勾股定理得 $c = \\sqrt{5^{2} + 12^{2}} = 13$，故 $r = \\frac{5 + 12 - 13}{2} = 2$．'
                  }
                ]
              }
            ],
            bridgeCard: {
              html: '<strong>温故提示：</strong>A 卷已把「三角形的内切圆」面积半径公式与内心求角两条基础图式立稳。建议<b>间隔 1–2 天</b>后再做 B 卷，在去标签交错与内心/外心综合变式中检验真实迁移力。',
              ctaLabel: '前往 B 卷 →'
            },
            decisionTable: null
          },

          B: {
            tabLabel: 'B 卷 · 隔日巩固（9 题）',
            kickerRight: 'B 卷 · 隔日交错与综合卷（Day 2–3）· 建议用时 25 min',
            title: '三角形的内切圆（B 卷：去标签交错判别与综合拓展）',
            selfEvalText: '要求：先点选「策略预判」，全卷做完再核对答案',
            theoryBanner: {
              heading: 'B 卷教研说明（间隔效应 Day 2–3 · 去标签交错 + 跨节先修穿插 + 合意困难）',
              bodyHtml: '间隔 1–2 天后撤除全部样例与步骤提示，将<b>切线剪角、内心求角、先修旧知（切线长定理求周长）、折叠+内心、尺规作内切圆与设元、双等边内外圆边长比</b> 6 道题无标签交错混排并强制前置<b>「策略预判」</b>；终局以<b>外接圆+内心倒角、直角三角形外心内心距离 $OI$、尺规作外接圆+圆周角</b> 3 道内心/外心对比综合题触发深层合意困难。全卷与 A 卷严格零重叠。',
              pills: [
                { text: '专长反转：零样例、零提示', tone: 'amber' },
                { text: '去标签交错 + 策略预判', tone: 'indigo' },
                { text: '跨节先修穿插（P115 切线长定理）', tone: 'emerald' }
              ]
            },
            strategyOptions: [
              { id: 'S1', label: '求内切圆半径/面积周长' },
              { id: 'S2', label: '利用内心角平分线求角' },
              { id: 'MIX', label: '多步联用/综合策略' },
              { id: 'PRE', label: '先修旧知（切线长定理）' }
            ],
            parts: [
              {
                id: 'b_p1',
                tone: 'amber',
                title: '一、混排辨析（6 题 · 先选思路，再作答）',
                researchSub: '混合剪角周长 / 内心求角 / 先修切线长 / 折叠内心 / 尺规作图 / 等边内外圆',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B1',
                    questionId: 'ch30_2_g_q3',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '切线剪角周长 · 隔日独立提取',
                    strategyAnswer: 'S1',
                    figureSrc: 'assets/images/ch30_2_g_q3_img1.png',
                    figureAlt: 'B1切线剪角配图',
                    feedbackHeadHtml: 'B1 — 选 C（$10\\text{ cm}$，策略：求内切圆半径/面积周长）',
                    feedbackBodyHtml: '由切线长定理将切线 $DE$ 翻折到 $CA$、$CB$ 边上，得 $C_{\\triangle CDE} = C_{\\triangle ABC} - 2AB = 22 - 2 \\times 6 = 10\\text{ cm}$．'
                  },
                  {
                    slotCode: 'B2',
                    questionId: 'ch30_2_b_q3',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '内心角平分线直接求张角',
                    strategyAnswer: 'S2',
                    figureSrc: 'assets/images/ch30_2_b_q3_img1.png',
                    figureAlt: 'B2内心求角配图',
                    feedbackHeadHtml: 'B2 — 选 C（$115^{\\circ}$，策略：利用内心角平分线求角）',
                    feedbackBodyHtml: '点 $O$ 为内切圆圆心（内心），故 $\\angle OBC = \\frac{1}{2} \\times 46^{\\circ} = 23^{\\circ}$，$\\angle OCB = \\frac{1}{2} \\times 84^{\\circ} = 42^{\\circ}$，从而 $\\angle BOC = 180^{\\circ} - 23^{\\circ} - 42^{\\circ} = 115^{\\circ}$．'
                  },
                  {
                    slotCode: 'B3',
                    questionId: 'ch30_1_2_l2_b_q6',
                    partLabel: '',
                    procTag: 'P115',
                    role: 'interleaved',
                    isPrereqInterleave: true,
                    badge: '',
                    researchBadge: '跨节先修穿插 · 切线长定理求周长',
                    strategyAnswer: 'PRE',
                    figureSrc: 'assets/images/ch30_1_2_l2_b_q6_img1.png',
                    figureAlt: 'B3切线长求周长配图',
                    feedbackHeadHtml: 'B3 — 选 C（$26$，策略：先修旧知·切线长定理）',
                    feedbackBodyHtml: '由切线长定理得 $AD = AF$、$BD = BE$、$CF = CE = 6$，故 $\\triangle ABC$ 的周长 $= 2AB + 2CE = 2 \\times 7 + 2 \\times 6 = 26$．'
                  },
                  {
                    slotCode: 'B4',
                    questionId: 'ch30_2_b_q2',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '折叠翻折 + 内心张角 + 周角求解',
                    strategyAnswer: 'MIX',
                    figureSrc: 'assets/images/ch30_2_b_q2_img1.png',
                    figureAlt: 'B4折叠与内心配图',
                    feedbackHeadHtml: 'B4 — 选 A（$210^{\\circ}$，策略：多步联用/综合策略）',
                    feedbackBodyHtml: '由折叠性质得 $\\angle EIF = \\angle ACB = 40^{\\circ}$；由 $I$ 为内心得 $\\angle AIB = 90^{\\circ} + \\frac{1}{2}\\angle ACB = 110^{\\circ}$；故 $\\angle EIA + \\angle FIB = 360^{\\circ} - 40^{\\circ} - 110^{\\circ} = 210^{\\circ}$．'
                  },
                  {
                    slotCode: 'B5',
                    questionId: 'ch30_2_b_q11',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '尺规作内切圆 + 切线长设元求线段',
                    strategyAnswer: 'MIX',
                    figureSrc: 'assets/images/ch30_2_b_q11_img1.png',
                    figureAlt: 'B5尺规作内切圆配图',
                    writeSpace: {
                      headHtml: '（1）在图上尺规作两内角平分线定圆心 $O$，过 $O$ 作一边垂线定半径；（2）下方计算 $AF$：',
                      lines: 3
                    },
                    feedbackHeadHtml: 'B5 —（1）作图见解析；（2）$AF = 2\\text{ cm}$（策略：多步联用/综合策略）',
                    feedbackBodyHtml: '（1）分别作 $\\angle A$、$\\angle B$ 的角平分线交于点 $O$，过 $O$ 作 $OD \\perp BC$ 于 $D$，以 $O$ 为圆心、$OD$ 为半径画圆即为所求；<br>（2）设 $AF = AE = x$，则 $BF = BD = 5 - x$，$CE = CD = 6 - x$，由 $(5 - x) + (6 - x) = 7$ 解得 $x = 2$，即 $AF = 2\\text{ cm}$．'
                  },
                  {
                    slotCode: 'B6',
                    questionId: 'ch30_2_b_q5',
                    partLabel: '',
                    procTag: 'P116',
                    role: 'interleaved',
                    badge: '',
                    researchBadge: '等边三角形内切圆与内接等边边长比',
                    strategyAnswer: 'MIX',
                    figureSrc: 'assets/images/ch30_2_b_q5_img1.png',
                    figureAlt: 'B6双等边三角形配图',
                    feedbackHeadHtml: 'B6 — 选 A（$\\frac{1}{2}$，策略：多步联用/综合策略）',
                    feedbackBodyHtml: '设该圆半径为 $r$．该圆是等边 $\\triangle ABC$ 的内切圆，故 $AB = 2\\sqrt{3}r$；同时又是等边 $\\triangle A_{1}B_{1}C_{1}$ 的外接圆，故 $A_{1}B_{1} = \\sqrt{3}r$，因此 $\\frac{A_{1}B_{1}}{AB} = \\frac{1}{2}$．'
                  }
                ]
              },
              {
                id: 'b_p2',
                tone: 'emerald',
                title: '二、综合拓展（3 题 · 内心与外心对比）',
                researchSub: '外接圆+内心倒角 · 直角三角形两心距 OI · 尺规作外接圆',
                schemaCardHtml: '',
                items: [
                  {
                    slotCode: 'B7',
                    questionId: 'ch30_2_b_q10',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '内心 + 外接圆同弧圆周角倒角',
                    figureSrc: 'assets/images/ch30_2_b_q10_img1.png',
                    figureAlt: 'B7内心与外接圆配图',
                    stemOverrideHtml: '如图，$\\odot O$ 为 $\\triangle ABC$ 的外接圆，其中 $\\angle B = 50^{\\circ}$，点 $I$ 为 $\\triangle ABC$ 的内心，连接 $AI$ 并延长交 $\\odot O$ 于点 $D$，连接 $IC$、$CD$，则 $\\angle ICD =$ [[blank:填度数|65|65°]] $^{\\circ}$．',
                    feedbackHeadHtml: 'B7 — 填 $65$',
                    feedbackBodyHtml: '由 $I$ 为内心得 $\\angle AIC = 90^{\\circ} + \\frac{1}{2}\\angle B = 115^{\\circ}$；由同弧 $\\overset{\\frown}{AC}$ 所对圆周角相等得 $\\angle ADC = \\angle B = 50^{\\circ}$；由三角形外角性质得 $\\angle ICD = \\angle AIC - \\angle ADC = 115^{\\circ} - 50^{\\circ} = 65^{\\circ}$．'
                  },
                  {
                    slotCode: 'B8',
                    questionId: 'ch30_2_b_q14',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '尺规作外接圆 + 直角三角形两心距 OI',
                    figureSrc: 'assets/images/ch30_2_b_q14_img1.jpeg',
                    figureAlt: 'B8直角三角形两心距配图',
                    writeSpace: {
                      headHtml: '（1）尺规作斜边 $AB$ 垂直平分线定外心 $O$；（2）利用切点构造直角三角形求 $OI$：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'B8 —（1）作图见解析；（2）$OI = \\sqrt{5}$',
                    feedbackBodyHtml: '（1）作斜边 $AB$ 的垂直平分线交 $AB$ 于中点 $O$，以 $O$ 为圆心、$OA$ 为半径画圆即得外接圆；<br>（2）由勾股定理得 $AB = 10$，外接圆半径 $OA = 5$；内切圆半径 $r = \\frac{6 + 8 - 10}{2} = 2$．设内切圆切 $AB$ 于 $D$、切 $AC$ 于 $E$，则 $AD = AE = 6 - 2 = 4$，故 $OD = OA - AD = 5 - 4 = 1$．在 $\\text{Rt}\\triangle OID$ 中，$OI = \\sqrt{OD^{2} + ID^{2}} = \\sqrt{1^{2} + 2^{2}} = \\sqrt{5}$．'
                  },
                  {
                    slotCode: 'B9',
                    questionId: 'ch30_2_b_q15',
                    partLabel: '',
                    procTag: '',
                    role: 'extension',
                    badge: '',
                    researchBadge: '尺规作外接圆 + 30° 圆周角构等边求半径',
                    figureSrc: 'assets/images/ch30_2_b_q15_img1.png',
                    figureAlt: 'B9尺规作外接圆配图',
                    writeSpace: {
                      headHtml: '（1）尺规作两边垂直平分线定外心 $O$；（2）连接 $OB$、$OC$ 求半径：',
                      lines: 4
                    },
                    feedbackHeadHtml: 'B9 —（1）作图见解析；（2）$6$',
                    feedbackBodyHtml: '（1）分别作 $AB$、$AC$ 的垂直平分线交于点 $O$，以 $O$ 为圆心、$OA$ 为半径画圆即为 $\\triangle ABC$ 的外接圆；<br>（2）连接 $OB$、$OC$，由圆周角定理得 $\\angle BOC = 2\\angle A = 60^{\\circ}$；又 $OB = OC$，故 $\\triangle OBC$ 为等边三角形，$\\odot O$ 的半径 $OB = BC = 6$．'
                  }
                ]
              }
            ],
            decisionTable: {
              headers: ['高频陷阱 / 题型特征', '典型表现', '正确判别与操作规则'],
              rows: [
                ['<b>内心与外心张角混淆</b>', '见圆心角就直接套 $\\angle BOC = 2\\angle A$', '先确认圆心定义：<b>内切圆圆心（内心）</b>用 $\\angle BIC = 90^{\\circ} + \\frac{1}{2}\\angle A$；<b>外接圆圆心（外心）</b>才用 $\\angle BOC = 2\\angle A$'],
                ['<b>内切圆求面积 / 半径</b>', '已知三边或周长求 $r$ 或 $S$', '一般三角形用 <b>$S = \\frac{1}{2}Cr$</b>；直角三角形优先用 <b>$r = \\frac{a + b - c}{2}$</b>；已知三边求切点段用 $AF = \\frac{AB + AC - BC}{2}$'],
                ['<b>切线剪角 / 外切多边形</b>', '沿内切圆切线剪下小三角形求周长', '切线长定理翻折：剪下小三角形周长 $= C_{\\triangle ABC} - 2\\times\\text{对边}$；外切四边形两组对边之和相等'],
                ['<b>尺规作图混淆两心</b>', '求作内切圆却画垂直平分线', '<b>内心</b>作两条<b>内角平分线</b>交点 + 垂线段作半径；<b>外心</b>作两条<b>边垂直平分线</b>交点（直角三角形直接取斜边中点）']
              ]
            }
          }
        }
      }
    }
  ];
})();
