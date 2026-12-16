// ============================================================
// 举一反三 · 相似题认知匹配引擎 (Conditional & Procedural Knowledge Engine)
// 基于教育心理学：条件性知识（情境触发策略） + 程序性知识（解题步骤链） + 陈述性知识（基础考点）
// ============================================================

(function() {
  // 1. 学科大领域划分（防止跨学段不合理串题，同时允许同领域跨章节深度关联）
  function getQuestionDomain(q) {
    const ch = String(q.chapter || '').trim();
    const qid = String(q.id || '');
    if (qid.startsWith('phy_') || q.subject === 'physics') {
      if (/第(?:二|四|五)章|^(?:2|4|5)\.|声现象|光现象|透镜/.test(ch)) return 'phy_optics_sound';
      if (/第(?:三|十三|十四)章|^(?:3|13|14)\.|物态变化|内能/.test(ch)) return 'phy_heat';
      if (/第(?:一|六|七|八|九|十|十一|十二)章|^(?:1|6|7|8|9|10|11|12)\.|机械运动|质量与密度|力|压强|浮力|功和机械能|简单机械/.test(ch)) return 'phy_mechanics';
      if (/第(?:十五|十六|十七|十八|十九|二十)章|^(?:15|16|17|18|19|20)\.|电流|电路|电压|电阻|欧姆定律|电功率|生活用电|电与磁/.test(ch)) return 'phy_electromagnetism';
      return 'phy_info_energy';
    }
    if (ch.startsWith('六年级') || ch.startsWith('小学六年级')) {
      if (ch.includes('圆') || (ch.includes('扇形') && !ch.includes('统计图'))) return 'g6_circle';
      if (ch.includes('负数') || /(?:^|\s)7\.|第七章/.test(ch)) return 'g6_negative';
      if (ch.includes('比') && !ch.includes('比例')) return 'g6_ratio';
      if (ch.includes('百分数')) return 'g6_percent';
      if (ch.includes('位置') || ch.includes('方向')) return 'g6_direction';
      return 'g6_fraction';
    }
    if (/^(?:1\.|2\.|第一章|第二章)/.test(ch)) return 'g7_rational';
    if (/^(?:3\.|4\.|16\.|17\.|第三章|第四章|第十六章|第十七章)/.test(ch)) return 'algebra_poly';
    if (/^(?:5\.|第五章)/.test(ch)) return 'g7_linear_eq';
    if (/^(?:13\.|14\.|15\.|第十三章|第十四章|第十五章)/.test(ch)) return 'g8_geometry';
    if (/^(?:18\.|第十八章)/.test(ch)) return 'g8_fraction_expr';
    if (/^(?:25\.|第二十五章)/.test(ch)) return 'g9_quadratic';
    if (/^(?:26\.|第二十六章)/.test(ch)) return 'g9_parabola';
    if (/^(?:27\.|第二十七章)/.test(ch)) return 'g9_inverse';
    if (/^(?:28\.|第二十八章)/.test(ch)) return 'g9_rotation';
    if (/^(?:29\.|30\.|第二十九章|第三十章)/.test(ch)) return 'g9_circle';
    if (ch.startsWith('初一') || ch.startsWith('七年级')) return 'g7_mixed';
    if (ch.startsWith('初二') || ch.startsWith('八年级')) return 'g8_mixed';
    if (ch.startsWith('初三') || ch.startsWith('九年级')) return 'g9_mixed';
    return 'general_math';
  }

  // 2. 条件性知识模式库（Conditional Knowledge: "When & Why" 情境识别与策略触发）
  const CONDITIONAL_ARCHETYPES = [
    {
      id: 'irrelevant_const',
      name: '无关与定值问题',
      triggerDesc: '识别“与某字母无关/不含某项/恒为定值”情境 → 触发合并同类项后令目标字母系数为0',
      pattern: /无关|不含.{0,8}项|始终为.{0,6}定值|定值/
    },
    {
      id: 'error_reverse',
      name: '错解还原逆推',
      triggerDesc: '识别“看错符号/抄错系数/错将乘法当加法”情境 → 触发由错误结果逆推原式，再代入正确法则重算',
      pattern: /看错|抄错|漏抄|错将|误将|当成|做成了/
    },
    {
      id: 'new_definition',
      name: '新定义与自定义运算',
      triggerDesc: '识别自定义符号（⊕、⊗、行列式、框图规则）情境 → 触发按新运算法则映射为标准代数式化简',
      pattern: /新定义|定义.{0,6}运算|规定.{0,8}运算|vmatrix|行列式|\\otimes|\\oplus|★|☆|◎|※|表示.{0,15}那么/
    },
    {
      id: 'undetermined_coeff',
      name: '待定系数与恒等比较',
      triggerDesc: '识别多项式恒等或已知展开式特定项系数情境 → 触发展开后按同次幂对应系数相等建立方程',
      pattern: /恒成立|已知.{0,15}展开|乘积中不含|对比.{0,6}系数|墨迹|污损|ch16_2_3_4/
    },
    {
      id: 'holistic_subst',
      name: '整体代入与逆用公式',
      triggerDesc: '识别已知代数式关系无法单求字母或高次幂情境 → 触发逆用幂/乘方法则或添括号构造整体替换',
      pattern: /整体代入|整体思想|逆用|逆运算|已知式子的值/
    },
    {
      id: 'geo_area_algebra',
      name: '图形拼图与周长面积建模',
      triggerDesc: '识别几何图形（阴影周长/面积、长方形拼图、分割覆盖、边框小路、折纸盒）情境 → 触发用代数式表示边长并利用和差法建模',
      pattern: /阴影部分.{0,8}(?:面积|周长)|(?:大|小)?长方形.{0,18}(?:面积|周长|放置|拼接|分割|覆盖)|正方形.{0,15}(?:面积|周长)|花园|小路|硬纸片|长方形纸片|折.{0,5}盒|玩具配件|表面积|梯形.{0,12}三角形/
    },
    {
      id: 'diff_compare',
      name: '作差法比较大小',
      triggerDesc: '识别两个代数式比较大小情境 → 触发计算两式之差并判断差值与0的符号关系',
      pattern: /作差|差法|大小关系.{0,8}(?:是|为)|比较.{0,12}与.{0,12}的大小/
    },
    {
      id: 'digit_place_value',
      name: '数位表示与数字排列',
      triggerDesc: '识别两位数/三位数或数位调换情境 → 触发按十进制位值展开代数式化简',
      pattern: /两位数|三位数|个位.{0,8}十位|十位.{0,8}个位|百位|数位|\\overline\{/
    },
    {
      id: 'word_motion',
      name: '行程与相遇追及问题',
      triggerDesc: '识别路程、速度、时间、相遇追及或航行情境 → 触发路程=速度×时间列方程（组）',
      pattern: /相遇|追及|顺水|逆水|顺风|逆风|相向而行|同向而行|航行|行驶.{0,10}千米|步行.{0,10}骑车/
    },
    {
      id: 'word_work',
      name: '工程与工作效率问题',
      triggerDesc: '识别合作施工、工期效率情境 → 触发工作总量=工作效率×工作时间建模',
      pattern: /工作效率|合作.{0,8}完成|单独.{0,8}完成|甲队|乙队|工程.{0,10}天|施工.{0,8}天/
    },
    {
      id: 'word_profit_discount',
      name: '销售利润与打折优惠问题',
      triggerDesc: '识别进价、标价、售价、折扣与利润率情境 → 触发利润=售价-进价列式求解',
      pattern: /进价|售价|标价|打.{0,3}折|折扣|盈亏|盈利|亏损|成本价|利润率/
    },
    {
      id: 'word_allocation',
      name: '配套与调配分配问题',
      triggerDesc: '识别零件配套或人员物资调配情境 → 触发按比例关系建立等量方程（组）',
      pattern: /刚好配套|配套.{0,8}生产|调配|螺钉|螺母|桌面.{0,6}桌腿|车间.{0,10}工人/
    },
    {
      id: 'word_scheme_opt',
      name: '方案选择与最优化决策',
      triggerDesc: '识别多种购买/租车/优惠方案对比情境 → 触发列不等式（组）或函数比较费用极值',
      pattern: /购买方案|设计方案|哪种方案|方案.{0,6}最省|费用最少|利润最大|最合算|更优惠|租车方案/
    },
    {
      id: 'pythagorean_fold',
      name: '勾股定理折叠与实际建模',
      triggerDesc: '识别图形折叠、最短路径或梯子/旗杆/水池建模情境 → 触发构造直角三角形应用勾股定理',
      pattern: /折叠|翻折|最短路径|蚂蚁.{0,8}爬行|梯子.{0,8}滑|风筝|旗杆|芦苇|荷花|秋千/
    },
    {
      id: 'stat_weighted_variance',
      name: '加权平均数与方差波动比较',
      triggerDesc: '识别权重占比或成绩稳定性比较情境 → 触发加权平均数或方差公式量化比较',
      pattern: /加权平均数|权重|方差|稳定性|波动|离散程度/
    },
    {
      id: 'pattern_calendar',
      name: '日历数阵与规律探索',
      triggerDesc: '识别日历框图、数表排布或递推序列情境 → 触发设基准未知数表达相邻项关系或归纳第n项通式',
      pattern: /日历|规律|第n个|密码/
    },
    {
      id: 'completing_square_minmax',
      name: '配方法与非负性最值',
      triggerDesc: '识别二次代数式求极值或平方和为零情境 → 触发完全平方配方与偶次方非负性（≥0）推导',
      pattern: /配方法|最小值|最大值|非负性|偶次方/
    },
    {
      id: 'scientific_approx',
      name: '科学记数法与近似数位',
      triggerDesc: '识别大数表示或精确度判断情境 → 触发科学记数法标准形式 $a\\times 10^n$ 或精确数位还原',
      pattern: /科学记数法|近似数|精确到/
    },
    {
      id: 'number_line_abs',
      name: '数轴判断与绝对值化简',
      triggerDesc: '识别数轴点位或绝对值化简情境 → 触发由数轴位置判定正负号并去绝对值符号',
      pattern: /数轴|绝对值/
    },
    {
      id: 'triangle_congruence',
      name: '全等三角形判定与性质综合',
      triggerDesc: '识别线段或角相等证明情境 → 触发寻找对应边角条件证明三角形全等（SAS/ASA/AAS/SSS/HL）',
      pattern: /全等|SAS|ASA|AAS|SSS|\\cong/
    },
    {
      id: 'bisector_property',
      name: '角平分线与垂直平分线定理',
      triggerDesc: '识别角平分线或中垂线情境 → 触发点到角两边距离相等或到线段两端点距离相等转化线段',
      pattern: /角平分线|垂直平分线|三线合一/
    },
    {
      id: 'isosceles_30deg',
      name: '等腰/等边与含30°直角三角形',
      triggerDesc: '识别等腰、等边或30°特殊直角三角形情境 → 触发等边对等角、等角对等边或30°所对直角边为斜边一半',
      pattern: /等腰三角形|等边三角形|等边对等角|等角对等边|30\^\\circ|30°/
    },
    {
      id: 'quadratic_def_root',
      name: '一元二次方程定义与根的代入',
      triggerDesc: '识别一元二次方程概念或已知根求值情境 → 触发最高次为2且二次项系数非0或将根代入方程整体降次',
      pattern: /一元二次方程|方程的解|方程的一个根|直接开平方/
    },
    {
      id: 'unit_one_fraction',
      name: '单位“1”与分数/百分率建模',
      triggerDesc: '识别分率、比多比少或按比分配情境 → 触发锁定单位“1”建立乘除量率对应或份数转化',
      pattern: /单位“1”|几分之几|百分率|出勤率|增长率|合格率|按比分配/
    },
    {
      id: 'phy_graph_slope_area',
      name: '图像读取与斜率面积物理意义',
      triggerDesc: '识别 s-t / v-t / m-V / I-U 图像情境 → 触发读取坐标点并由斜率或面积反推物理量',
      pattern: /图像|图象|I-U|U-I|s-t|v-t|m-V|斜率|图线/
    },
    {
      id: 'phy_dynamic_circuit',
      name: '动态电路与滑片移动判断',
      triggerDesc: '识别滑动变阻器滑片移动或开关通断情境 → 触发串并联判断并沿电阻→电流→电压顺序推导',
      pattern: /滑片|滑动变阻器|动态电路|开关.{0,6}闭合|电阻变大|电阻变小/
    },
    {
      id: 'phy_circuit_fault',
      name: '电路故障分析（电流表/电压表示数异常）',
      triggerDesc: '识别灯泡不亮、电表无示数或接近电源电压情境 → 触发断路与短路逐项排查',
      pattern: /电路故障|断路|短路|示数为零|接近电源电压|灯不亮/
    },
    {
      id: 'phy_control_variable',
      name: '控制变量法实验结论归纳',
      triggerDesc: '识别多因素物理探究实验情境 → 触发锁定不变量、比较自变量与因变量并规范表述正反比结论',
      pattern: /控制变量|实验探究|转换法|多次测量|实验结论|分析表中数据/
    },
    {
      id: 'phy_buoyancy_pressure',
      name: '浮力压强极值与液面变化',
      triggerDesc: '识别物体浸没、漂浮、沉底或容器液面升降情境 → 触发阿基米德原理与液体压强联立分析',
      pattern: /浮力|阿基米德|漂浮|悬浮|沉底|液面|液体压强|浸没/
    },
    {
      id: 'phy_multi_gear_heater',
      name: '挡位电热器多状态切换',
      triggerDesc: '识别高温挡/低温挡/保温挡加热电路情境 → 触发由 P=U²/R 比较总电阻大小并区分串并联挡位',
      pattern: /高温挡|低温挡|保温挡|加热挡|电热器|电饭锅|电热水壶|挡位/
    }
  ];

  // 3. 程序性知识步骤库（Procedural Knowledge: "How to do" 解题动作与步骤序列）
  const PROCEDURAL_STEPS = [
    { id: 'expand_bracket', name: '分配律展开去括号', pattern: /去括号|展开|分配律|单项式乘|多项式乘/ },
    { id: 'combine_like', name: '合并同类项化简', pattern: /合并同类项|化简|整理得/ },
    { id: 'power_exponent', name: '幂的乘方与积的乘方运算', pattern: /积的乘方|幂的乘方|同底数幂/ },
    { id: 'zero_coeff_eq', name: '令目标项系数为0列方程', pattern: /系数为0|系数等于0|=0.*解得|无关.*=0/ },
    { id: 'holistic_transform', name: '代数式恒等变形与整体替换', pattern: /整体|代入.*原式|变形为/ },
    { id: 'diff_subtract_sign', name: '作差化简并判定符号', pattern: /作差|M-N|A-B|结果与0/ },
    { id: 'elimin_subst', name: '代入消元解方程组', pattern: /代入消元|用含.{0,6}的式子表示/ },
    { id: 'elimin_add_sub', name: '加减消元解方程组', pattern: /加减消元|两式相加|两式相减|①.{0,6}②/ },
    { id: 'ineq_solve', name: '移项变号解不等式（组）', pattern: /不等号的方向|系数化为1|不等式组|解集为/ },
    { id: 'radical_simplify', name: '二次根式化简与有理化', pattern: /最简二次根式|同类二次根式|分母有理化|\\sqrt/ },
    { id: 'pythagorean_calc', name: '构造直角三角形用勾股定理求解', pattern: /勾股定理|Rt\\triangle|直角三角形/ },
    { id: 'quadrilateral_prop', name: '特殊四边形性质与判定推理', pattern: /平行四边形|矩形|菱形|正方形|对角线/ },
    { id: 'linear_func_model', name: '待定系数法求一次函数解析式', pattern: /一次函数|正比例函数|解析式|函数图象|交点坐标/ },
    { id: 'stat_calc', name: '统计量计算与图表读取', pattern: /平均数|中位数|众数|方差|频数|频率|统计图/ },
    { id: 'system_equations', name: '建立方程（组）求解参数', pattern: /方程组|联立|解得.*=/ },
    { id: 'subst_eval', name: '代入数值计算求值', pattern: /当.*=.*时|代入.*得/ },
    { id: 'geo_angle_segment', name: '几何角度与线段和差推导', pattern: /三角形内角和|外角|平分|垂直|平行/ },
    { id: 'congruence_proof', name: '全等三角形判定与对应边角转化', pattern: /在\\triangle.*和\\triangle|≌|\\cong/ },
    { id: 'complete_square', name: '配方转化为完全平方式', pattern: /配方|完全平方式|\\ge 0/ },
    { id: 'rational_mixed', name: '有理数符号判定与混合运算', pattern: /有理数.*加法|有理数.*减法|有理数.*乘法|有理数.*乘方/ },
    { id: 'fraction_ratio_calc', name: '分率乘除与比值化简运算', pattern: /分数乘|分数除|化简比|比值/ },
    { id: 'phy_formula_unit_subst', name: '选定物理公式并统一国际单位代入计算', pattern: /欧姆定律|焦耳定律|电功率|密度|压强|浮力|机械效率|热值|比热容/ },
    { id: 'phy_ray_diagram', name: '按光路规律作图并标注箭头与虚实线', pattern: /主光轴|光心|焦点|折射光线|反射光线|平面镜成像|凸透镜/ },
    { id: 'phy_lever_arm_draw', name: '找支点画力的作用线并作垂线标力臂', pattern: /支点|力臂|力的作用线|垂线段|杠杆/ },
    { id: 'phy_circuit_equiv', name: '识别串并联电路结构并列关系式', pattern: /串联|并联|总电阻|电源电压|分压|分流/ },
    { id: 'phy_force_balance', name: '受力分析并应用二力平衡列式', pattern: /受力分析|二力平衡|重力|摩擦力|支持力|拉力/ }
  ];

  // 缓存每道题的认知特征画像、领域分组索引与相似题结果
  let profileMap = null;
  let domainMap = null;
  let similarCache = new Map();

  function parseKnowledgeSet(q) {
    const raw = String(q.knowledge || '');
    return new Set(raw.split(/[、；;，,]/).map(s => s.trim()).filter(Boolean));
  }

  function extractStemBigrams(stem) {
    const clean = String(stem || '')
      .replace(/<[^>]+>/g, '')
      .replace(/\$[^$]*\$/g, '')
      .replace(/[^\u4e00-\u9fa5]/g, '');
    const set = new Set();
    for (let i = 0; i < clean.length - 1; i++) {
      set.add(clean.slice(i, i + 2));
    }
    return set;
  }

  function buildQuestionProfile(q) {
    const fullText = `${q.id || ''} ${q.knowledge || ''} ${q.stem || ''} ${q.analysis || ''} ${q.detail || ''}`;
    const kSet = parseKnowledgeSet(q);

    const conds = [];
    for (const arch of CONDITIONAL_ARCHETYPES) {
      if (arch.pattern.test(fullText)) {
        conds.push(arch);
      }
    }

    const rawProcs = [];
    const rawProcIds = [];
    for (const step of PROCEDURAL_STEPS) {
      if (step.pattern.test(fullText)) {
        rawProcs.push(step.name);
        rawProcIds.push(step.id);
      }
    }

    const procs = rawProcs.slice();
    // 若未命中特定动作正则，从考点提取兜底操作描述（仅用于展示，不混入 rawProcIds）
    if (procs.length === 0 && kSet.size > 0) {
      procs.push(...Array.from(kSet).slice(0, 2));
    }

    return {
      id: q.id,
      domain: getQuestionDomain(q),
      chapter: String(q.chapter || ''),
      chapterPrefix: String(q.chapter || '').slice(0, 4),
      kSet,
      condIds: new Set(conds.map(c => c.id)),
      condList: conds,
      rawProcIds: new Set(rawProcIds),
      procSet: new Set(procs),
      procList: procs,
      stemBigrams: extractStemBigrams(q.stem)
    };
  }

  function ensureProfilesInitialized() {
    if (profileMap && profileMap.size === QUESTION_BANK.length) return;
    profileMap = new Map();
    domainMap = new Map();
    similarCache.clear();
    for (const q of QUESTION_BANK) {
      const prof = buildQuestionProfile(q);
      profileMap.set(q.id, prof);
      if (!domainMap.has(prof.domain)) domainMap.set(prof.domain, []);
      domainMap.get(prof.domain).push(q);
    }
  }

  function jaccardSimilarity(setA, setB) {
    if (!setA.size && !setB.size) return 0;
    let inter = 0;
    for (const item of setA) {
      if (setB.has(item)) inter++;
    }
    const union = setA.size + setB.size - inter;
    return union === 0 ? 0 : inter / union;
  }

  // 计算两道题的「条件性 + 程序性」综合相似度（返回 score 0~1 及匹配诊断信息）
  function computeCognitiveSimilarity(q1, q2) {
    if (!q1 || !q2 || q1.id === q2.id) return null;
    const p1 = profileMap ? profileMap.get(q1.id) : null;
    const p2 = profileMap ? profileMap.get(q2.id) : null;
    if (!p1 || !p2 || p1.domain !== p2.domain) return null;

    // 1. 条件性知识交集
    const sharedConds = p1.condList.filter(c => p2.condIds.has(c.id));
    const condSim = jaccardSimilarity(p1.condIds, p2.condIds);

    // 2. 程序性知识重合度
    const sharedProcs = p1.procList.filter(pr => p2.procSet.has(pr));
    const procSim = p1.procSet.size && p2.procSet.size
      ? jaccardSimilarity(p1.procSet, p2.procSet)
      : 0.5;

    // 3. 基础考点重合度
    const kSim = jaccardSimilarity(p1.kSet, p2.kSet);

    let score = 0;
    let matchType = '';
    let condLabel = '';
    let triggerDesc = '';
    const procLabel = (sharedProcs.length ? sharedProcs : p2.procList).slice(0, 3).join(' → ') || '标准法则运算';

    // 情形 A：双方命中相同的【条件性知识（问题情境与解题策略）】
    if (sharedConds.length > 0) {
      // 如果其中一题有其他核心条件（如一题是“日历规律”，另一题只是普通“图形面积”），要求条件高度吻合
      const primaryMatch = p1.condList[0].id === p2.condList[0].id;
      const baseChapterBonus = p1.chapter === p2.chapter ? 0.85 : (p1.chapterPrefix === p2.chapterPrefix ? 0.65 : 0.45);
      score = 0.50 * condSim + 0.35 * procSim + 0.15 * Math.max(kSim, baseChapterBonus);

      if (condSim === 1.0 && (sharedProcs.length >= 1 || kSim >= 0.3)) {
        score = Math.max(score, 0.86 + 0.09 * procSim + 0.05 * kSim);
      } else if (primaryMatch && sharedProcs.length >= 1) {
        score = Math.max(score, 0.82 + 0.10 * procSim + 0.05 * kSim);
      }

      matchType = 'conditional_procedural';
      condLabel = sharedConds.map(c => c.name).join(' · ');
      triggerDesc = sharedConds[0].triggerDesc;
    }
    // 情形 B：一方属于特殊情境策略题（如无关定值、错解还原、新定义、图形割补），另一方只是普通计算题 → 严格隔离，避免误推！
    else if ((p1.condIds.size > 0 && p2.condIds.size === 0) || (p1.condIds.size === 0 && p2.condIds.size > 0)) {
      return null;
    }
    // 情形 C：双方属于不同特殊情境策略 → 不匹配
    else if (p1.condIds.size > 0 && p2.condIds.size > 0 && sharedConds.length === 0) {
      return null;
    }
    // 情形 D：常规标准程序性运算题（双方均无特殊情境陷阱，纯粹比拼【程序性步骤链】+【基础考点】）
    else {
      score = 0.45 * procSim + 0.55 * kSim;
      if (kSim >= 0.80 && procSim >= 0.50) {
        score = Math.max(score, 0.85 + 0.15 * Math.min(procSim, kSim));
      }
      matchType = 'procedural';
      condLabel = '标准法则直算型';
      triggerDesc = `直接识别代数/几何基本结构 → 执行「${procLabel}」`;
    }

    score = Math.min(1.0, score);
    if (score < 0.80) return null;

    return {
      question: q2,
      score,
      similarityPercent: Math.round(score * 100),
      matchType,
      condLabel,
      triggerDesc,
      procLabel,
      sameChapter: p1.chapter === p2.chapter,
      sameSectionGroup: p1.chapterPrefix === p2.chapterPrefix,
      sameType: q1.type === q2.type
    };
  }

  // ============================================================
  // 严格 100% 程序性知识匹配索引（优先使用 QUESTION_PROCEDURES 精确程序性知识集合）
  // ============================================================
  let procIndexBuilt = false;
  let qProcKeyMap = new Map();       // questionId -> sorted procedureId signature (e.g. "P33" or "P23|P26")
  let qSubTypeMap = new Map();       // questionId -> Set<subType>
  let qProcIdsMap = new Map();       // questionId -> Array<procedureId>
  let procKeyToQuestions = new Map();// signature -> Array<question>
  let procMetaById = new Map();      // procedureId -> procedure object

  function ensureProceduralIndex() {
    if (procIndexBuilt) return;
    procIndexBuilt = true;
    qProcKeyMap.clear();
    qSubTypeMap.clear();
    qProcIdsMap.clear();
    procKeyToQuestions.clear();
    procMetaById.clear();

    const procs = Array.isArray(window.PROCEDURAL_KNOWLEDGE) ? window.PROCEDURAL_KNOWLEDGE : [];
    procs.forEach(p => {
      if (p && p.id) procMetaById.set(p.id, p);
    });

    const qById = new Map((Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK : []).map(q => [q.id, q]));
    const qps = Array.isArray(window.QUESTION_PROCEDURES) ? window.QUESTION_PROCEDURES : [];
    const tempPids = new Map();
    const tempSubs = new Map();

    qps.forEach(r => {
      if (!r || !r.questionId || !r.procedureId) return;
      if (!tempPids.has(r.questionId)) tempPids.set(r.questionId, new Set());
      tempPids.get(r.questionId).add(r.procedureId);
      if (r.subType) {
        if (!tempSubs.has(r.questionId)) tempSubs.set(r.questionId, new Set());
        tempSubs.get(r.questionId).add(r.subType);
      }
    });

    tempPids.forEach((pidSet, qid) => {
      const q = qById.get(qid);
      if (!q) return;
      const sortedIds = Array.from(pidSet).sort();
      const key = sortedIds.join('|');
      qProcIdsMap.set(qid, sortedIds);
      qProcKeyMap.set(qid, key);
      qSubTypeMap.set(qid, tempSubs.get(qid) || new Set());
      if (!procKeyToQuestions.has(key)) procKeyToQuestions.set(key, []);
      procKeyToQuestions.get(key).push(q);
    });
  }

  function getGraphKnowledgeSignature(questionId) {
    if (!window.GraphData) return null;
    if (!window.GraphData.initialized) window.GraphData.init();
    const entries = window.GraphData.getKnowledgeForQuestion(questionId) || [];
    if (!entries.length) return null;
    const primary = entries.find(e => e.role === 'primary' && e.node);
    const primaryId = primary ? primary.node.id : entries[0].node.id;
    const allIds = Array.from(new Set(entries.map(e => e.node && e.node.id).filter(Boolean))).sort().join('|');
    return { primaryId, allIds, entries };
  }

  // 获取指定题目的相似题列表（路径 1 严格 100% 相同程序性知识；路径 2 收紧图谱+情境+步骤近似匹配，默认最多返回 3 道）
  function getSimilarQuestionsFor(questionId, maxCount = 3) {
    if (!questionId || typeof QUESTION_BANK === 'undefined') return [];
    ensureProfilesInitialized();
    ensureProceduralIndex();

    if (similarCache.has(questionId)) {
      return similarCache.get(questionId).slice(0, maxCount);
    }

    const targetQ = QUESTION_BANK.find(q => q.id === questionId);
    if (!targetQ) return [];

    const matches = [];
    const targetProcKey = qProcKeyMap.get(questionId);

    // 路径 1：题目已关联程序性知识（Pxx）→ 仅匹配使用完全相同程序性知识集合（100% 一致）的题目
    if (targetProcKey) {
      const targetSubTypes = qSubTypeMap.get(questionId) || new Set();
      const targetPids = qProcIdsMap.get(questionId) || [];
      const procNames = targetPids
        .map(pid => (procMetaById.get(pid) && procMetaById.get(pid).name) || pid)
        .join(' + ');
      const firstProc = procMetaById.get(targetPids[0]);
      const procLabel = (firstProc && Array.isArray(firstProc.steps) && firstProc.steps.length)
        ? firstProc.steps.map(s => s.title).slice(0, 4).join(' → ')
        : procNames;

      const sameProcPool = procKeyToQuestions.get(targetProcKey) || [];
      for (const candidate of sameProcPool) {
        if (candidate.id === questionId) continue;
        if (candidate.stem && targetQ.stem && candidate.stem.trim() === targetQ.stem.trim()) continue;

        const candSubTypes = qSubTypeMap.get(candidate.id) || new Set();
        let subTypeOverlap = 0;
        for (const st of targetSubTypes) {
          if (candSubTypes.has(st)) subTypeOverlap++;
        }
        const exactSubType = targetSubTypes.size > 0 && subTypeOverlap === targetSubTypes.size && candSubTypes.size === targetSubTypes.size;

        matches.push({
          question: candidate,
          score: 1.0,
          similarityPercent: 100,
          matchType: 'exact_procedural',
          condLabel: procNames,
          triggerDesc: `完全相同的程序性知识：${procNames}`,
          procLabel,
          exactSubType,
          subTypeOverlap,
          sameChapter: String(candidate.chapter || '') === String(targetQ.chapter || ''),
          sameSectionGroup: String(candidate.chapter || '').slice(0, 4) === String(targetQ.chapter || '').slice(0, 4),
          sameType: candidate.type === targetQ.type
        });
      }

      matches.sort((a, b) => {
        if (a.exactSubType !== b.exactSubType) return b.exactSubType ? 1 : -1;
        if (a.subTypeOverlap !== b.subTypeOverlap) return b.subTypeOverlap - a.subTypeOverlap;
        if (a.sameType !== b.sameType) return b.sameType ? 1 : -1;
        if (a.sameChapter !== b.sameChapter) return b.sameChapter ? 1 : -1;
        return 0;
      });

      similarCache.set(questionId, matches);
      return matches.slice(0, maxCount);
    }

    // 路径 2：尚未建设 Pxx 的章节 → 图谱知识点集合相等 + 情境/步骤严格校验（不再将空集=空集无脑标为 100%）
    const targetGraphSig = getGraphKnowledgeSignature(questionId);
    const p1 = profileMap.get(questionId);
    if (targetGraphSig && p1 && window.GraphData) {
      const primQs = window.GraphData.getPrimaryQuestionsForNode(targetGraphSig.primaryId, true);
      const primNode = window.GraphData.getNode(targetGraphSig.primaryId);
      const labelName = primNode ? primNode.name : String(targetQ.knowledge || '');
      const procChain = (p1.procList.length) ? p1.procList.join(' → ') : labelName;

      for (const candidate of primQs) {
        if (candidate.id === questionId) continue;
        if (candidate.stem && targetQ.stem && candidate.stem.trim() === targetQ.stem.trim()) continue;
        // 排除已归属 Pxx 的题目，避免跨程序性体系混推
        if (qProcKeyMap.has(candidate.id)) continue;

        const candSig = getGraphKnowledgeSignature(candidate.id);
        if (!candSig || candSig.allIds !== targetGraphSig.allIds) continue;

        const p2 = profileMap.get(candidate.id);
        if (!p2 || p1.domain !== p2.domain) continue;

        const sameChapter = String(candidate.chapter || '') === String(targetQ.chapter || '');
        const sameSectionGroup = String(candidate.chapter || '').slice(0, 4) === String(targetQ.chapter || '').slice(0, 4);
        const sameType = candidate.type === targetQ.type;
        const stemSim = jaccardSimilarity(p1.stemBigrams, p2.stemBigrams);

        let score = 0;
        let condLabel = labelName;
        let triggerDesc = `同考点近似匹配：${labelName}`;
        let matchType = 'graph_procedural_approx';

        const hasCond1 = p1.condIds.size > 0;
        const hasCond2 = p2.condIds.size > 0;

        // 情形 A：一方有特殊情境，另一方没有 → 严格隔离
        if (hasCond1 !== hasCond2) continue;

        // 情形 B：双方均有特殊情境 → 要求情境高度重合
        if (hasCond1 && hasCond2) {
          const sharedConds = p1.condList.filter(c => p2.condIds.has(c.id));
          const condSim = jaccardSimilarity(p1.condIds, p2.condIds);
          if (sharedConds.length === 0 || condSim < 0.5) continue;

          const hasProc1 = p1.rawProcIds.size > 0;
          const hasProc2 = p2.rawProcIds.size > 0;
          const rawProcSim = (hasProc1 && hasProc2)
            ? jaccardSimilarity(p1.rawProcIds, p2.rawProcIds)
            : (hasProc1 === hasProc2 ? 0.5 : 0.25);

          score = Math.min(0.95, 0.80 + 0.10 * condSim + 0.04 * rawProcSim + 0.01 * (sameChapter ? 1 : 0));
          condLabel = sharedConds.map(c => c.name).join(' · ');
          triggerDesc = `同考点同情境（${condLabel}）`;
          matchType = 'graph_conditional_approx';
        }
        // 情形 C：双方均无特殊情境（原“空集=空集”高风险区）→ 收紧为同节 + 真实步骤/题干结构校验
        else {
          if (!sameChapter && !sameSectionGroup) continue;

          const hasProc1 = p1.rawProcIds.size > 0;
          const hasProc2 = p2.rawProcIds.size > 0;
          // 一方命中明确解题步骤、另一方未命中 → 拒绝混推
          if (hasProc1 !== hasProc2) continue;

          if (hasProc1 && hasProc2) {
            const rawProcSim = jaccardSimilarity(p1.rawProcIds, p2.rawProcIds);
            if (rawProcSim < 0.5) continue;
            score = Math.min(0.92, 0.78 + 0.09 * rawProcSim + 0.03 * (sameChapter ? 1 : 0) + 0.02 * Math.min(1, stemSim * 2));
          } else {
            // 双方均无明确步骤正则（多为概念辨析/直接读图题）→ 要求同小节 + 同题型 + 题干核心词相近
            if (!sameChapter || !sameType || stemSim < 0.18) continue;
            score = Math.min(0.88, 0.78 + 0.10 * Math.min(1, stemSim * 2.5));
          }
        }

        if (score < 0.80) continue;

        matches.push({
          question: candidate,
          score,
          similarityPercent: Math.round(score * 100),
          matchType,
          condLabel,
          triggerDesc,
          procLabel: procChain,
          sameChapter,
          sameSectionGroup,
          sameType
        });
      }

      matches.sort((a, b) => {
        if (Math.abs(b.score - a.score) > 1e-6) return b.score - a.score;
        if (a.sameType !== b.sameType) return b.sameType ? 1 : -1;
        if (a.sameChapter !== b.sameChapter) return b.sameChapter ? 1 : -1;
        return 0;
      });
    }

    similarCache.set(questionId, matches);
    return matches.slice(0, maxCount);
  }

  // 获取单道题的认知策略画像（用于弹窗顶部展示原题的程序性知识）
  function getQuestionCognitiveProfile(questionId) {
    ensureProfilesInitialized();
    ensureProceduralIndex();

    const pids = qProcIdsMap.get(questionId);
    if (pids && pids.length > 0) {
      const names = pids.map(pid => (procMetaById.get(pid) && procMetaById.get(pid).name) || pid);
      const firstProc = procMetaById.get(pids[0]);
      const steps = (firstProc && Array.isArray(firstProc.steps) && firstProc.steps.length)
        ? firstProc.steps.map(s => s.title).join(' → ')
        : names.join(' + ');
      return {
        condTitle: names.join(' + '),
        condTrigger: `100% 相同程序性知识：${names.join(' + ')}`,
        procChain: steps
      };
    }

    const graphSig = getGraphKnowledgeSignature(questionId);
    const p = profileMap.get(questionId);
    if (graphSig && window.GraphData) {
      const primNode = window.GraphData.getNode(graphSig.primaryId);
      const name = primNode ? primNode.name : '标准法则应用型';
      const condSuffix = (p && p.condList.length) ? ` · ${p.condList.map(c => c.name).join(' · ')}` : '';
      return {
        condTitle: `${name}${condSuffix}`,
        condTrigger: `同考点近似匹配：${name}${condSuffix}`,
        procChain: (p && p.procList.length) ? p.procList.join(' → ') : name
      };
    }

    if (!p) return null;
    const hasSpecialCond = p.condList.length > 0;
    return {
      condTitle: hasSpecialCond ? p.condList.map(c => c.name).join(' · ') : '标准法则应用型',
      condTrigger: hasSpecialCond
        ? p.condList[0].triggerDesc
        : `识别标准题型特征 → 直接调用对应法则按步骤求解`,
      procChain: p.procList.join(' → ') || '法则展开 → 化简求解'
    };
  }

  function clearSimilarityCache() {
    profileMap = null;
    domainMap = null;
    similarCache.clear();
    procIndexBuilt = false;
  }

  function hasSimilarQuestionsFor(questionId) {
    return getSimilarQuestionsFor(questionId, 1).length > 0;
  }

  // 暴露全局接口
  window.getSimilarQuestionsFor = getSimilarQuestionsFor;
  window.hasSimilarQuestionsFor = hasSimilarQuestionsFor;
  window.getQuestionCognitiveProfile = getQuestionCognitiveProfile;
  window.clearSimilarityCache = clearSimilarityCache;
})();
