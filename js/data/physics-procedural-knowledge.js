/**
 * 初中物理程序性知识定义库（PP01 ~ PP03）
 * 严格遵循步骤拆解、先修关联与例题映射规范，挂接全局 window.PHYSICS_PROCEDURAL_KNOWLEDGE。
 */
(function () {
  const PHYSICS_PROCEDURAL_KNOWLEDGE = [
    {
      "id": "PP01",
      "name": "欧姆定律与串并联电路规范计算",
      "grade": "九年级",
      "subject": "物理",
      "chapterGroup": "第十七章 欧姆定律",
      "chapter": "第十七章 欧姆定律",
      "description": "面向定值电阻串联与并联电路的标准四步求解流程：先判连接方式与电表测量对象，再定电流或电压不变量，随后按串并联规律算等效电阻或支路量，最后依据同体性原则用欧姆定律求目标物理量。",
      "purpose": "帮助学生建立严谨的电路计算思维，杜绝混用不同电阻的 $U, I, R$（违反同体性）及漏写公式和单位等常见失分点。",
      "applicability": [
        "定值电阻串联电路中求总电阻、电流及各电阻两端电压",
        "定值电阻并联电路中求各支路电流、干路总电流及等效总电阻",
        "已知电表示数与电源电压反推未知电阻阻值"
      ],
      "conditions": [
        "电路为纯电阻电路且电源电压恒定",
        "电阻阻值不随温度变化（定值电阻）"
      ],
      "steps": [
        {
          "step": 1,
          "title": "识结构定电表",
          "description": "去表法（电流表视为导线、电压表视为断路）判断电阻是串联还是并联，并明确每个电表所测量的物理量。",
          "formula": "\\text{串联：一条路径；并联：多条支路}",
          "example": "闭合开关 $S$ 后，$R_1$ 与 $R_2$ 首尾顺次连接为串联；电流表测总电流，电压表并接在 $R_1$ 两端测 $U_1$。"
        },
        {
          "step": 2,
          "title": "选规律定桥梁",
          "description": "根据连接方式写出关键不变量：串联电路电流处处相等且 $R_{\\text{总}} = R_1 + R_2$；并联电路各支路电压等于电源电压 $U_1 = U_2 = U$。",
          "formula": "\\text{串联：}R_{\\text{总}} = R_1 + R_2\\quad \\text{并联：}U_1 = U_2 = U",
          "example": "$R_1 = 10\\ \\Omega$、$R_2 = 20\\ \\Omega$ 串联，先得 $R_{\\text{总}} = 10\\ \\Omega + 20\\ \\Omega = 30\\ \\Omega$。"
        },
        {
          "step": 3,
          "title": "用欧姆定律求解",
          "description": "严格遵循“同体性、同时性”原则，将同一导体（或同一段电路）的电压、电流、电阻代入 $I = \\frac{U}{R}$ 或其变形公式 $U = IR$、$R = \\frac{U}{I}$ 计算。",
          "formula": "I = \\frac{U}{R},\\quad U = IR,\\quad R = \\frac{U}{I}",
          "example": "总电流 $I = \\frac{U}{R_{\\text{总}}} = \\frac{6\\ \\text{V}}{30\\ \\Omega} = 0.2\\ \\text{A}$，再求 $U_1 = IR_1 = 0.2\\ \\text{A} \\times 10\\ \\Omega = 2\\ \\text{V}$。"
        },
        {
          "step": 4,
          "title": "验算守恒与单位",
          "description": "用串联分压之和 $U_1 + U_2 = U$ 或并联支路电流之和 $I_1 + I_2 = I$ 反向复核计算结果，并确认每一步均带规范国际单位（$\\text{V}, \\text{A}, \\Omega$）。",
          "formula": "U_1 + U_2 = U\\quad \\text{或}\\quad I_1 + I_2 = I",
          "example": "$U_2 = U - U_1 = 6\\ \\text{V} - 2\\ \\text{V} = 4\\ \\text{V}$，验证 $U_2 = IR_2 = 0.2\\ \\text{A} \\times 20\\ \\Omega = 4\\ \\text{V}$，无误。"
        }
      ],
      "procedure": [
        { "step": 1, "action": "识结构", "detail": "用去表法判断串联/并联及电表测量对象。" },
        { "step": 2, "action": "列规律", "detail": "串联先求 $R_{\\text{总}}$；并联先定 $U_1 = U_2 = U$。" },
        { "step": 3, "action": "代公式", "detail": "按同体性原则代入 $I = \\frac{U}{R}$ 或 $U = IR$ 求解。" },
        { "step": 4, "action": "核单位", "detail": "核对总电压或总电流守恒及物理单位规范。" }
      ],
      "prerequisites": [
        { "id": "cnp_018", "name": "串并联电路电流与电压规律", "type": "concept" },
        { "id": "cnp_019", "name": "欧姆定律实验探究与I-U图像分析", "type": "concept" }
      ],
      "prerequisiteProcedureIds": [],
      "subsequentProcedureIds": [],
      "relatedProcedureIds": [],
      "pitfalls": [
        "违反同体性：直接用电源电压 $U$ 除以串联电路中的单个电阻 $R_1$ 求电流。",
        "并联总电阻误算为 $R_1 + R_2$，忘记并联总电阻小于任一支路电阻。",
        "计算过程只写纯数字，遗漏公式原型或物理单位（$\\text{V}, \\text{A}, \\Omega$）。"
      ],
      "exampleQuestionId": "phy_g9_c17_calc_01",
      "exampleStepMapping": [
        { "step": 1, "title": "步骤 1（识结构定电表）", "detail": "识别 $R_1$ 与 $R_2$ 串联，电流表 $\\text{A}$ 测电路电流，电压表 $\\text{V}$ 测 $R_1$ 两端电压。" },
        { "step": 2, "title": "步骤 2（算串联总电阻）", "detail": "$R_{\\text{总}} = R_1 + R_2 = 10\\ \\Omega + 20\\ \\Omega = 30\\ \\Omega$。" },
        { "step": 3, "title": "步骤 3（欧姆定律求电流与电压）", "detail": "$I = \\frac{U}{R_{\\text{总}}} = \\frac{6\\ \\text{V}}{30\\ \\Omega} = 0.2\\ \\text{A}$，$U_1 = IR_1 = 0.2\\ \\text{A} \\times 10\\ \\Omega = 2\\ \\text{V}$。" },
        { "step": 4, "title": "步骤 4（求另一电阻分压并验算）", "detail": "$U_2 = U - U_1 = 6\\ \\text{V} - 2\\ \\text{V} = 4\\ \\text{V}$，与 $IR_2 = 4\\ \\text{V}$ 一致。" }
      ],
      "graphNodeId": "cnp_020",
      "status": "published"
    },
    {
      "id": "PP02",
      "name": "凸透镜三条特殊光线规范作图",
      "grade": "八年级",
      "subject": "物理",
      "chapterGroup": "第五章 透镜及其应用",
      "chapter": "第五章 透镜及其应用",
      "description": "面向凸透镜光路补全与成像定位的标准三步作图法：先辨认入射光线属于“平行主光轴 / 过光心 / 过焦点”哪一类，再一一对应画出折射光线，最后规范标注实线与传播方向箭头。",
      "purpose": "确保作图题拿满步骤分，消除光线漏画箭头、实虚线混淆及焦点选错左右侧等高频扣分点。",
      "applicability": [
        "已知入射光线补全经凸透镜后的折射光线",
        "已知折射光线逆推入射光线（光路可逆）",
        "利用两条特殊光线交点确定物体经凸透镜成的实像或虚像位置"
      ],
      "conditions": [
        "薄凸透镜，已知主光轴、光心 $O$ 及两侧焦点 $F$"
      ],
      "steps": [
        {
          "step": 1,
          "title": "辨认入射光线类型",
          "description": "观察每条入射光线的几何特征，将其归类为：①平行于主光轴；②经过光心 $O$；③经过左侧焦点 $F$。",
          "formula": "\\text{①平行主光轴}\\quad \\text{②过光心 }O\\quad \\text{③过焦点 }F",
          "example": "图中红色光线平行于主光轴，青色光线指向光心 $O$。"
        },
        {
          "step": 2,
          "title": "按口诀画出折射光线",
          "description": "用直尺从入射光线与凸透镜的交点出发：①平行主光轴 → 过另一侧焦点 $F$；②过光心 $O$ → 传播方向不变；③过焦点 $F$ → 折射后平行于主光轴。",
          "formula": "\\text{平进焦出，过心不变，焦进平出}",
          "example": "红色光线交透镜后连向右焦点 $F$ 并延长；青色光线过 $O$ 点沿原直线继续延伸。"
        },
        {
          "step": 3,
          "title": "标实线箭头与像点校验",
          "description": "实际光线一律用实线绘制并在折射光线上补画向右的传播方向箭头；若求虚像，仅在反向延长线处用虚线。",
          "formula": "\\text{实际光线画实线并标箭头，反向延长线画虚线}",
          "example": "在两条折射光线上分别标出向右箭头，确认交点即为实像点 $S'$。"
        }
      ],
      "procedure": [
        { "step": 1, "action": "判类型", "detail": "区分入射光线是平行主光轴、过光心还是过焦点。" },
        { "step": 2, "action": "连折射", "detail": "遵循“平进焦出、过心不变、焦进平出”用直尺画实线。" },
        { "step": 3, "action": "标箭头", "detail": "补全所有折射光线传播箭头并检查实虚线规范。" }
      ],
      "prerequisites": [
        { "id": "cnp_004", "name": "光的反射、折射与平面镜成像", "type": "concept" }
      ],
      "prerequisiteProcedureIds": [],
      "subsequentProcedureIds": [],
      "relatedProcedureIds": [],
      "pitfalls": [
        "漏画折射光线上的传播方向箭头，导致中考作图题直接扣分。",
        "平行于主光轴的光线错连到同侧焦点，忽略凸透镜的会聚折射方向。",
        "徒手画线不直，或把实际折射光线误画成虚线。"
      ],
      "exampleQuestionId": "phy_g8a_c5_draw_01",
      "exampleStepMapping": [
        { "step": 1, "title": "步骤 1（辨认入射光线）", "detail": "确认上方光线平行于主光轴，下方光线过光心 $O$。" },
        { "step": 2, "title": "步骤 2（作折射光线）", "detail": "上方光线交透镜后连向右侧焦点 $F$ 并延长；下方光线过 $O$ 沿原方向直线延伸。" },
        { "step": 3, "title": "步骤 3（标箭头校验）", "detail": "在两条折射光线上标出向右箭头，均用实线，交点即实像点 $S'$。" }
      ],
      "graphNodeId": "cnp_005",
      "status": "published"
    },
    {
      "id": "PP03",
      "name": "杠杆力臂规范作图",
      "grade": "八年级",
      "subject": "物理",
      "chapterGroup": "第十二章 简单机械",
      "chapter": "第十二章 简单机械",
      "description": "面向杠杆动力臂、阻力臂及最小动力作图的标准四步法：找支点 $O$ → 虚线延长力的作用线 → 过支点作作用线的垂线段 → 标垂足直角符号、大括号及符号 $l_1, l_2$。",
      "purpose": "根治“把支点到力作用点的杠杆长度当力臂”的典型错误，规范中考作图题的垂足符号、虚实线与标注细节。",
      "applicability": [
        "已知杠杆支点与力的方向，画动力臂 $l_1$ 和阻力臂 $l_2$",
        "已知支点与动力作用点，求最大动力臂 $l_{\\max}$ 及最小动力 $F_{\\min}$"
      ],
      "conditions": [
        "明确杠杆支点 $O$ 及动力/阻力的作用线（或作用点）"
      ],
      "steps": [
        {
          "step": 1,
          "title": "定支点与力的作用线",
          "description": "在图中圈出固定转动点（支点 $O$），并沿力箭头的直线方向用虚线正向或反向延长，得到完整的“力的作用线”。",
          "formula": "\\text{支点 } O \\to \\text{虚线延长力的作用线}",
          "example": "反向延长拉力 $F_1$ 的作用线（虚线）；重物拉力作用线沿悬挂细绳竖直向下。"
        },
        {
          "step": 2,
          "title": "过支点作垂线段",
          "description": "将直角三角板一条直角边紧贴力的作用线，平移至另一直角边经过支点 $O$，过 $O$ 向力的作用线画垂线段。",
          "formula": "l \\perp \\text{力的作用线，且过支点 } O",
          "example": "过支点 $O$ 分别向 $F_1$ 的反向延长线和竖直绳线作垂线段。"
        },
        {
          "step": 3,
          "title": "标垂足符号与力臂记号",
          "description": "在垂足处必须标出直角符号“$\\perp$”，用大括号或双箭头线段标出垂线段长度并写上 $l_1$（或 $l_2$）。",
          "formula": "\\text{标垂足直角符号} + \\text{大括号标注 } l_1, l_2",
          "example": "在两个垂足处均画直角符号，分别标明动力臂 $l_1$ 和阻力臂 $l_2$。"
        }
      ],
      "procedure": [
        { "step": 1, "action": "延力线", "detail": "找准支点 $O$，用虚线延长力的作用线。" },
        { "step": 2, "action": "作垂线", "detail": "过支点 $O$ 向力的作用线作垂线段。" },
        { "step": 3, "action": "标符号", "detail": "标出垂足直角符号、大括号及 $l_1$、$l_2$。" }
      ],
      "prerequisites": [
        { "id": "cnp_008", "name": "重力计算与力的示意图", "type": "concept" }
      ],
      "prerequisiteProcedureIds": [],
      "subsequentProcedureIds": [],
      "relatedProcedureIds": [],
      "pitfalls": [
        "误把支点到力的作用点的距离（杠杆杆长）直接当作力臂，未向力的作用线作垂线。",
        "漏画垂足处的直角符号，或未用虚线延长力的作用线。",
        "求最小动力时，找对了最大力臂 $OB$，但把 $F_{\\min}$ 的方向画反（与阻力转向相同导致无法平衡）。"
      ],
      "exampleQuestionId": "phy_g8b_c12_draw_01",
      "exampleStepMapping": [
        { "step": 1, "title": "步骤 1（定支点并延长作用线）", "detail": "找到支点 $O$，用虚线反向延长 $F_1$ 的作用线，明确 $G$ 的作用线为过 $A$ 点的竖直线。" },
        { "step": 2, "title": "步骤 2（过支点作垂线）", "detail": "过支点 $O$ 分别向 $F_1$ 作用线和 $G$ 作用线作垂线段。" },
        { "step": 3, "title": "步骤 3（标垂足与记号）", "detail": "在两垂足处画直角符号，并用大括号分别标出动力臂 $l_1$ 和阻力臂 $l_2$。" }
      ],
      "graphNodeId": "cnp_014",
      "status": "published"
    }
  ];

  window.PHYSICS_PROCEDURAL_KNOWLEDGE = PHYSICS_PROCEDURAL_KNOWLEDGE;
})();
