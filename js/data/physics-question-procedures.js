/**
 * 初中物理题目与程序性知识引用映射表（严格纯引用，零文本冗余）
 * 遵循三层教学体系反倒挂规则：PP01 含 3 道精选 + 1 道 bank_only 扩充；PP02、PP03 各含 2 道精选。
 * 挂接全局 window.PHYSICS_QUESTION_PROCEDURES，按需懒加载。
 */
(function () {
  const PHYSICS_QUESTION_PROCEDURES = [
    {
      "questionId": "phy_g9_c17_calc_01",
      "procedureId": "PP01",
      "partId": null,
      "sortOrder": 1,
      "order": 1,
      "role": "primary",
      "subType": "串联电路欧姆定律求电流与分压",
      "operationSummary": "先算串联总电阻 $R_{\\text{总}} = R_1 + R_2$，再用 $I = \\frac{U}{R_{\\text{总}}}$ 求电流，最后用 $U_1 = IR_1$ 求电压表示数。",
      "status": "published"
    },
    {
      "questionId": "phy_g9_c17_calc_02",
      "procedureId": "PP01",
      "partId": null,
      "sortOrder": 2,
      "order": 2,
      "role": "primary",
      "subType": "并联电路欧姆定律求支路与干路电流",
      "operationSummary": "利用并联等压 $U_1 = U_2 = U$ 分别求出 $I_1$、$I_2$，相加得干路电流 $I$，再求总电阻 $R_{\\text{总}} = \\frac{U}{I}$。",
      "status": "published"
    },
    {
      "questionId": "phy_g9_c17_blank_01",
      "procedureId": "PP01",
      "partId": null,
      "sortOrder": 3,
      "order": 3,
      "role": "primary",
      "subType": "串联电路欧姆定律快速填空计算",
      "operationSummary": "由 $R_{\\text{总}} = 15\\ \\Omega + 30\\ \\Omega = 45\\ \\Omega$ 求得 $I = 0.2\\ \\text{A}$，再算 $U_2 = IR_2 = 6\\ \\text{V}$。",
      "status": "published"
    },
    {
      "questionId": "phy_g9_c17_calc_03",
      "procedureId": "PP01",
      "partId": null,
      "sortOrder": 4,
      "order": 4,
      "role": "primary",
      "subType": "并联电路欧姆定律求支路与干路电流",
      "operationSummary": "与精选第 2 题同构的并联电路扩充训练：$I_1 = 0.6\\ \\text{A}$，$I_2 = 0.2\\ \\text{A}$，$I = 0.8\\ \\text{A}$，$R_{\\text{总}} = 15\\ \\Omega$。",
      "status": "published",
      "visibility": "bank_only"
    },
    {
      "questionId": "phy_g8a_c5_draw_01",
      "procedureId": "PP02",
      "partId": null,
      "sortOrder": 1,
      "order": 1,
      "role": "primary",
      "subType": "平行主光轴与过光心光线折射作图",
      "operationSummary": "平行主光轴的入射光线折射后过右焦点 $F$，过光心 $O$ 的光线方向不变，均用实线并标向右箭头。",
      "status": "published"
    },
    {
      "questionId": "phy_g8a_c5_draw_02",
      "procedureId": "PP02",
      "partId": null,
      "sortOrder": 2,
      "order": 2,
      "role": "primary",
      "subType": "过焦点与平行主光轴光线折射作图",
      "operationSummary": "过左侧焦点 $F$ 的入射光线折射后平行于主光轴，平行主光轴的入射光线折射后过右焦点 $F$。",
      "status": "published"
    },
    {
      "questionId": "phy_g8b_c12_draw_01",
      "procedureId": "PP03",
      "partId": null,
      "sortOrder": 1,
      "order": 1,
      "role": "primary",
      "subType": "已知力画动力臂与阻力臂",
      "operationSummary": "反向延长 $F_1$ 作用线，过支点 $O$ 向 $F_1$ 与 $G$ 作用线分别作垂线并标直角符号及 $l_1, l_2$。",
      "status": "published"
    },
    {
      "questionId": "phy_g8b_c12_draw_02",
      "procedureId": "PP03",
      "partId": null,
      "sortOrder": 2,
      "order": 2,
      "role": "primary",
      "subType": "最大动力臂与最小动力作图",
      "operationSummary": "连接 $OB$ 作最大动力臂 $l_{\\max}$，过 $B$ 作 $OB$ 垂线并按抵抗阻力转动方向画出最小动力 $F_{\\min}$。",
      "status": "published"
    }
  ];

  window.PHYSICS_QUESTION_PROCEDURES = PHYSICS_QUESTION_PROCEDURES;
})();
