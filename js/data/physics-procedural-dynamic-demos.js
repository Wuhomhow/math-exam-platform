/**
 * 初中物理程序性知识 60fps 连续时间轴动态黑板演示与跟练数据（100% 覆盖 PP01 ~ PP03）
 * 挂接全局 window.PHYSICS_PROCEDURAL_DYNAMIC_DEMOS，按需懒加载。
 */
(function () {
  const PHYSICS_PROCEDURAL_DYNAMIC_DEMOS = {
    "PP01": {
      "procedureId": "PP01",
      "title": "欧姆定律与串并联电路规范计算",
      "exampleTitle": "典型例题：串联电路求电流与分压",
      "exampleFormula": "U = 6\\ \\text{V},\\quad R_1 = 10\\ \\Omega,\\quad R_2 = 20\\ \\Omega\\ \\text{串联，求 } I \\text{ 与 } U_1",
      "totalDuration": 16,
      "scratchpadIdleHint": "点击播放，观察“识结构 → 算总阻 → 求电流 → 算分压”规范板书推演",
      "practiceSectionTitle": "趁热打铁 · 跟练两题",
      "practiceSectionSub": "先用 1 道辨析选出正确切入点，再亲手代入欧姆定律算出结果",
      "geometryDiagram": {
        "title": "串联电路动态识图板",
        "caption": "R₁ 与 R₂ 串联，电流表 A 测总电流，电压表 V 测 R₁ 两端电压",
        "svgHtml": "<svg viewBox='0 0 360 190' class='w-full h-auto'><rect x='46' y='62' width='268' height='86' fill='none' stroke='#334155' stroke-width='2'/><polyline points='88,62 88,24 166,24 166,62' fill='none' stroke='#2563eb' stroke-width='1.8'/><circle cx='127' cy='24' r='13' fill='#ffffff' stroke='#2563eb' stroke-width='2'/><text x='127' y='29' text-anchor='middle' font-size='13' font-weight='bold' fill='#2563eb'>V</text><rect x='102' y='52' width='50' height='20' fill='#ffffff' stroke='#0f172a' stroke-width='2'/><text x='127' y='86' text-anchor='middle' font-size='11' font-weight='bold' fill='#0f172a'>R₁=10 Ω</text><rect x='218' y='52' width='50' height='20' fill='#ffffff' stroke='#0f172a' stroke-width='2'/><text x='243' y='86' text-anchor='middle' font-size='11' font-weight='bold' fill='#0f172a'>R₂=20 Ω</text><circle cx='46' cy='105' r='13' fill='#ffffff' stroke='#dc2626' stroke-width='2'/><text x='46' y='110' text-anchor='middle' font-size='13' font-weight='bold' fill='#dc2626'>A</text><rect x='166' y='136' width='18' height='24' fill='#ffffff'/><line x1='170' y1='136' x2='170' y2='160' stroke='#0f172a' stroke-width='2'/><line x1='180' y1='141' x2='180' y2='155' stroke='#0f172a' stroke-width='3.5'/><text x='175' y='175' text-anchor='middle' font-size='12' font-weight='bold' fill='#2563eb'>U = 6 V</text></svg>"
      },
      "steps": [
        { "step": 1, "name": "识结构定电表", "tStart": 0, "tEnd": 3.5, "explanation": "去表法判断 $R_1$、$R_2$ 串联，电流处处相等，电压表测 $R_1$ 两端电压。" },
        { "step": 2, "name": "算串联总电阻", "tStart": 3.5, "tEnd": 7.5, "explanation": "利用串联总电阻公式 $R_{\\text{总}} = R_1 + R_2$，代入数据得 $30\\ \\Omega$。" },
        { "step": 3, "name": "欧姆定律求电流", "tStart": 7.5, "tEnd": 12.0, "explanation": "用总电压除以总电阻（严格同体性），算出电路电流 $I = 0.2\\ \\text{A}$。" },
        { "step": 4, "name": "求分压并验算", "tStart": 12.0, "tEnd": 16.0, "explanation": "由 $U_1 = IR_1$ 得 $2\\ \\text{V}$，用 $U_2 = 4\\ \\text{V}$ 验证 $U_1 + U_2 = 6\\ \\text{V}$。" }
      ],
      "microBeats": [
        { "time": 0.4, "step": 1, "label": "识别串联结构" },
        { "time": 4.0, "step": 2, "label": "求总电阻 30 Ω" },
        { "time": 8.2, "step": 3, "label": "算总电流 0.2 A" },
        { "time": 12.6, "step": 4, "label": "算 U₁ = 2 V 并验算" }
      ],
      "boardRows": [
        {
          "rowId": "pp01_r1",
          "stepBadge": "步骤 1",
          "appearAt": 0.4,
          "tokens": [
            { "id": "pp01_t1", "math": "R_1 \\text{ 与 } R_2 \\text{ 串联，} I_1 = I_2 = I", "appearAt": 0.4, "dur": 1.2 }
          ]
        },
        {
          "rowId": "pp01_r2",
          "stepBadge": "步骤 2",
          "appearAt": 3.8,
          "tokens": [
            { "id": "pp01_t2", "math": "R_{\\text{总}} = R_1 + R_2", "appearAt": 3.8, "dur": 1.0 },
            { "id": "pp01_t3", "math": "= 10\\ \\Omega + 20\\ \\Omega = 30\\ \\Omega", "appearAt": 5.0, "dur": 1.1 }
          ]
        },
        {
          "rowId": "pp01_r3",
          "stepBadge": "步骤 3",
          "appearAt": 7.8,
          "tokens": [
            { "id": "pp01_t4", "math": "I = \\frac{U}{R_{\\text{总}}}", "appearAt": 7.8, "dur": 1.0 },
            { "id": "pp01_t5", "math": "= \\frac{6\\ \\text{V}}{30\\ \\Omega} = 0.2\\ \\text{A}", "appearAt": 9.0, "dur": 1.2 }
          ]
        },
        {
          "rowId": "pp01_r4",
          "stepBadge": "步骤 4",
          "appearAt": 12.2,
          "isConclusion": true,
          "tokens": [
            { "id": "pp01_t6", "math": "U_1 = IR_1 = 0.2\\ \\text{A} \\times 10\\ \\Omega = 2\\ \\text{V},\\quad U_2 = 4\\ \\text{V}", "appearAt": 12.2, "dur": 1.5 }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "pp01_sc1",
          "title": "同体性防错提醒",
          "showStart": 7.5,
          "showEnd": 12.0,
          "tokens": [
            { "id": "pp01_s1", "math": "I = \\frac{U_{\\text{总}}}{R_{\\text{总}}} \\neq \\frac{U_{\\text{总}}}{R_1}", "appearAt": 8.0, "dur": 1.0 }
          ],
          "note": "总电压必须除以总电阻，不能直接除以单个串联电阻！"
        }
      ],
      "tokenHighlights": [
        { "tokenId": "pp01_t3", "tStart": 5.2, "tEnd": 7.4, "color": "teal" },
        { "tokenId": "pp01_t5", "tStart": 9.2, "tEnd": 11.8, "color": "amber" },
        { "tokenId": "pp01_t6", "tStart": 13.0, "tEnd": 16.0, "color": "rose" }
      ],
      "svgAnnotations": [],
      "subtitles": [
        { "tStart": 0, "tEnd": 3.5, "text": "先看电路：R₁ 与 R₂ 首尾顺次连接，属于串联电路，电流处处相等。", "focusToken": "pp01_t1" },
        { "tStart": 3.5, "tEnd": 7.5, "text": "串联电路先算总电阻：R总 = 10 Ω + 20 Ω = 30 Ω。", "focusToken": "pp01_t3" },
        { "tStart": 7.5, "tEnd": 12.0, "text": "严格遵守同体性，用电源总电压 6 V 除以总电阻 30 Ω，得电流 I = 0.2 A。", "focusToken": "pp01_t5" },
        { "tStart": 12.0, "tEnd": 16.0, "text": "最后算分压 U₁ = 0.2 A × 10 Ω = 2 V，U₂ = 4 V，相加恰好等于 6 V。", "focusToken": "pp01_t6" }
      ],
      "practices": {
        "practice1": {
          "title": "第 1 关 · 概念与同体性辨析",
          "givenLabel": "已知电路",
          "givenFormula": "U = 9\\ \\text{V},\\quad R_1 = 15\\ \\Omega,\\quad R_2 = 30\\ \\Omega\\ \\text{串联}",
          "extractedLabel": "求电路电流",
          "extractedFormula": "I = \\text{？}",
          "questionText": "计算该串联电路的电流 $I$ 时，下列列式正确的是（　　）",
          "options": [
            { "key": "A", "text": "$I = \\frac{9\\ \\text{V}}{15\\ \\Omega} = 0.6\\ \\text{A}$", "isCorrect": false },
            { "key": "B", "text": "$I = \\frac{9\\ \\text{V}}{15\\ \\Omega + 30\\ \\Omega} = 0.2\\ \\text{A}$", "isCorrect": true },
            { "key": "C", "text": "$I = \\frac{9\\ \\text{V}}{30\\ \\Omega} = 0.3\\ \\text{A}$", "isCorrect": false }
          ],
          "correctFeedback": {
            "title": "判断精准！牢记同体性原则",
            "calcLines": [
              "R_{\\text{总}} = R_1 + R_2 = 15\\ \\Omega + 30\\ \\Omega = 45\\ \\Omega",
              "I = \\frac{U}{R_{\\text{总}}} = \\frac{9\\ \\text{V}}{45\\ \\Omega} = 0.2\\ \\text{A}"
            ],
            "summary": "总电压必须对应总电阻，不能拿电源电压直接除单个串联电阻。"
          },
          "wrongTitle": "注意“同体性”陷阱！",
          "wrongFeedback": "$9\\ \\text{V}$ 是电源总电压，不能直接除以单个电阻 $R_1$ 或 $R_2$，应先相加求 $R_{\\text{总}} = 45\\ \\Omega$。"
        },
        "practice2": {
          "title": "第 2 关 · 独立计算填答",
          "givenLabel": "已知并联电路",
          "givenFormula": "U = 6\\ \\text{V},\\quad R_1 = 12\\ \\Omega,\\quad R_2 = 24\\ \\Omega\\ \\text{并联}",
          "questionText": "请依次填出干路总电流 $I$（单位 $\\text{A}$）和等效总电阻 $R_{\\text{总}}$（单位 $\\Omega$）：",
          "singleInput": false,
          "input1Prefix": "I = ",
          "input1Placeholder": "如 0.75",
          "input1Suffix": " A",
          "input2Prefix": "R总 = ",
          "input2Placeholder": "如 8",
          "input2Suffix": " Ω",
          "expectedX": "0.75",
          "expectedMin": "8",
          "allowOrderSwap": false,
          "correctFeedback": "太棒了！并联电路分流与总电阻计算全部正确。",
          "correctDetail": "$I_1 = \\frac{6}{12} = 0.5\\ \\text{A}$，$I_2 = \\frac{6}{24} = 0.25\\ \\text{A}$，故 $I = 0.75\\ \\text{A}$，$R_{\\text{总}} = \\frac{6}{0.75} = 8\\ \\Omega$。",
          "wrongFeedback": "并联电路各支路电压均为 $6\\ \\text{V}$，先分别算 $I_1 = 0.5\\ \\text{A}$、$I_2 = 0.25\\ \\text{A}$，再求干路电流与总电阻。",
          "specificWrongHints": [
            {
              "checkType": "secondVal",
              "val": "36",
              "hint": "这是并联电路，不能直接把 $12\\ \\Omega + 24\\ \\Omega$ 相加，应用 $R_{\\text{总}} = \\frac{U}{I}$ 计算！"
            }
          ]
        }
      }
    },
    "PP02": {
      "procedureId": "PP02",
      "title": "凸透镜三条特殊光线规范作图",
      "exampleTitle": "典型例题：平行主光轴与过光心光线折射作图",
      "exampleFormula": "\\text{平进焦出，过心不变，实线加箭头}",
      "totalDuration": 14,
      "scratchpadIdleHint": "点击播放，观察凸透镜特殊光线的逐条规范绘制与防错校验",
      "practiceSectionTitle": "趁热打铁 · 光路作图检验",
      "practiceSectionSub": "先辨析三条特殊光线口诀，再完成焦距与光路关键数值检验",
      "geometryDiagram": {
        "title": "凸透镜折射光路动态示意",
        "caption": "红线：平行主光轴 → 过右焦点 F；青线：过光心 O → 方向不变",
        "svgHtml": "<svg viewBox='0 0 360 175' class='w-full h-auto'><line x1='16' y1='90' x2='344' y2='90' stroke='#64748b' stroke-width='1.2' stroke-dasharray='8,4,2,4'/><line x1='180' y1='22' x2='180' y2='158' stroke='#2563eb' stroke-width='2.2'/><polyline points='173,30 180,20 187,30' fill='none' stroke='#2563eb' stroke-width='2'/><polyline points='173,150 180,160 187,150' fill='none' stroke='#2563eb' stroke-width='2'/><circle cx='115' cy='90' r='2.8' fill='#0f172a'/><text x='115' y='108' text-anchor='middle' font-size='13' font-style='italic'>F</text><circle cx='180' cy='90' r='2.8' fill='#0f172a'/><text x='190' y='106' text-anchor='middle' font-size='13' font-style='italic'>O</text><circle cx='245' cy='90' r='2.8' fill='#0f172a'/><text x='245' y='108' text-anchor='middle' font-size='13' font-style='italic'>F</text><line x1='48' y1='46' x2='180' y2='46' stroke='#dc2626' stroke-width='2'/><line x1='180' y1='46' x2='310' y2='134' stroke='#dc2626' stroke-width='2'/><line x1='48' y1='46' x2='310' y2='134' stroke='#0d9488' stroke-width='2'/><circle cx='48' cy='46' r='3.2' fill='#0f172a'/><text x='36' y='50' font-size='13' font-style='italic'>S</text><circle cx='310' cy='134' r='3.5' fill='#f59e0b'/><text x='322' y='138' font-size='13' font-style='italic' fill='#b45309'>S'</text></svg>"
      },
      "steps": [
        { "step": 1, "name": "辨认入射光线", "tStart": 0, "tEnd": 4.2, "explanation": "确认光线 1 平行于主光轴，光线 2 指向光心 $O$。" },
        { "step": 2, "name": "按口诀作折射", "tStart": 4.2, "tEnd": 9.8, "explanation": "平行主光轴的光线交透镜后连向右焦点 $F$；过光心 $O$ 的光线沿原直线前进。" },
        { "step": 3, "name": "标箭头定像点", "tStart": 9.8, "tEnd": 14.0, "explanation": "两条折射光线均画实线并补齐向右箭头，交点即实像点 $S'$。" }
      ],
      "microBeats": [
        { "time": 0.5, "step": 1, "label": "区分两条入射光线" },
        { "time": 4.8, "step": 2, "label": "平进焦出 + 过心不变" },
        { "time": 10.4, "step": 3, "label": "补实线箭头并核验交点" }
      ],
      "boardRows": [
        {
          "rowId": "pp02_r1",
          "stepBadge": "步骤 1",
          "appearAt": 0.5,
          "tokens": [
            { "id": "pp02_t1", "math": "\\text{光线①：平行主光轴；光线②：过光心 } O", "appearAt": 0.5, "dur": 1.3 }
          ]
        },
        {
          "rowId": "pp02_r2",
          "stepBadge": "步骤 2",
          "appearAt": 4.5,
          "tokens": [
            { "id": "pp02_t2", "math": "\\text{光线①折射} \\to \\text{过右焦点 } F", "appearAt": 4.5, "dur": 1.2 },
            { "id": "pp02_t3", "math": "\\text{光线②折射} \\to \\text{方向不变}", "appearAt": 6.6, "dur": 1.2 }
          ]
        },
        {
          "rowId": "pp02_r3",
          "stepBadge": "步骤 3",
          "appearAt": 10.2,
          "isConclusion": true,
          "tokens": [
            { "id": "pp02_t4", "math": "\\text{均画实线 + 标向右箭头} \\Rightarrow \\text{交点为实像点 } S'", "appearAt": 10.2, "dur": 1.4 }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "pp02_sc1",
          "title": "作图扣分预警",
          "showStart": 9.8,
          "showEnd": 14.0,
          "tokens": [
            { "id": "pp02_s1", "math": "\\text{实线} + \\text{直尺} + \\text{箭头} = \\text{满分}", "appearAt": 10.4, "dur": 1.0 }
          ],
          "note": "漏画光线箭头或把实际光线画成虚线是最常见的失分点。"
        }
      ],
      "tokenHighlights": [
        { "tokenId": "pp02_t2", "tStart": 4.8, "tEnd": 6.5, "color": "rose" },
        { "tokenId": "pp02_t3", "tStart": 6.8, "tEnd": 9.5, "color": "teal" },
        { "tokenId": "pp02_t4", "tStart": 10.8, "tEnd": 14.0, "color": "amber" }
      ],
      "svgAnnotations": [],
      "subtitles": [
        { "tStart": 0, "tEnd": 4.2, "text": "第一步：识别两条入射光线，红线平行于主光轴，青线经过光心 O。", "focusToken": "pp02_t1" },
        { "tStart": 4.2, "tEnd": 9.8, "text": "第二步：红线平进焦出连向右侧焦点 F，青线过光心传播方向不变。", "focusToken": "pp02_t2" },
        { "tStart": 9.8, "tEnd": 14.0, "text": "第三步：用实线补齐传播方向箭头，两条折射光线的交点就是实像点 S'。", "focusToken": "pp02_t4" }
      ],
      "practices": {
        "practice1": {
          "title": "第 1 关 · 特殊光线口诀辨析",
          "givenLabel": "已知入射",
          "givenFormula": "\\text{光线通过凸透镜左侧焦点 } F \\text{ 射向透镜}",
          "extractedLabel": "折射特征",
          "extractedFormula": "\\text{折射光线走向} = \\text{？}",
          "questionText": "该入射光线经凸透镜折射后的传播方向为（　　）",
          "options": [
            { "key": "A", "text": "平行于主光轴射出", "isCorrect": true },
            { "key": "B", "text": "经过右侧焦点 $F$ 射出", "isCorrect": false },
            { "key": "C", "text": "沿原直线方向不变射出", "isCorrect": false }
          ],
          "correctFeedback": {
            "title": "答对了！光路可逆性掌握很扎实",
            "calcLines": [
              "\\text{过焦点入射} \\xrightarrow{\\text{凸透镜折射}} \\text{平行于主光轴}"
            ],
            "summary": "口诀“平进焦出，焦进平出，过心不变”三条要烂熟于心。"
          },
          "wrongTitle": "口诀混了哦，再核对一下！",
          "wrongFeedback": "平行于主光轴的才过右焦点，过光心的才方向不变；过左侧焦点 $F$ 入射的折射后必平行于主光轴。"
        },
        "practice2": {
          "title": "第 2 关 · 焦距与光路自检",
          "givenLabel": "光路条件",
          "givenFormula": "\\text{一束平行于主光轴的光经凸透镜后会聚在距光心 } 10\\ \\text{cm} \\text{ 处}",
          "questionText": "该凸透镜的焦距 $f$ 为多少厘米？（仅填数字）",
          "singleInput": true,
          "input1Prefix": "f = ",
          "input1Placeholder": "如 10",
          "input1Suffix": " cm",
          "expectedX": "10",
          "expectedMin": "",
          "allowOrderSwap": false,
          "correctFeedback": "正确！平行于主光轴的光会聚点就是焦点，焦点到光心的距离即为焦距 $f = 10\\ \\text{cm}$。",
          "correctDetail": "焦点到光心 $O$ 的距离叫做焦距，因此 $f = 10\\ \\text{cm}$。",
          "wrongFeedback": "平行于主光轴的光经凸透镜折射后会聚于焦点 $F$，焦点到光心 $O$ 的距离就是焦距。",
          "specificWrongHints": [
            {
              "checkType": "firstVal",
              "val": "20",
              "hint": "$20\\ \\text{cm}$ 是二倍焦距 $2f$，焦点到光心的距离直接等于焦距 $f = 10\\ \\text{cm}$。"
            }
          ]
        }
      }
    },
    "PP03": {
      "procedureId": "PP03",
      "title": "杠杆力臂规范作图",
      "exampleTitle": "典型例题：画杠杆拉力 F₁ 的动力臂 l₁",
      "exampleFormula": "\\text{找支点 } O \\to \\text{虚线延力线} \\to \\text{过 } O \\text{ 作垂线} \\to \\text{标 } \\perp \\text{ 与 } l_1",
      "totalDuration": 14,
      "scratchpadIdleHint": "点击播放，观察力臂作图如何彻底避开“把杆长当力臂”的误区",
      "practiceSectionTitle": "趁热打铁 · 力臂与平衡检验",
      "practiceSectionSub": "先辨析力臂核心定义，再用杠杆平衡条件完成定量核算",
      "geometryDiagram": {
        "title": "杠杆力臂规范作图示意",
        "caption": "虚线反向延长 F₁ 作用线，过支点 O 作垂线段并标直角符号与 l₁",
        "svgHtml": "<svg viewBox='0 0 360 185' class='w-full h-auto'><polygon points='84,110 70,142 98,142' fill='#f1f5f9' stroke='#1e293b' stroke-width='1.6'/><line x1='58' y1='142' x2='110' y2='142' stroke='#1e293b' stroke-width='1.8'/><line x1='72' y1='114' x2='276' y2='58' stroke='#1e293b' stroke-width='4.5' stroke-linecap='round'/><circle cx='84' cy='110' r='4' fill='#ffffff' stroke='#1e293b' stroke-width='2'/><text x='69' y='106' font-size='14' font-style='italic'>O</text><line x1='276' y1='58' x2='246' y2='16' stroke='#dc2626' stroke-width='2.2'/><line x1='276' y1='58' x2='334' y2='139' stroke='#dc2626' stroke-width='1.4' stroke-dasharray='5,4'/><line x1='84' y1='110' x2='290' y2='78' stroke='#0d9488' stroke-width='1.8' stroke-dasharray='4,3'/><text x='194' y='110' font-size='13' font-weight='bold' fill='#0d9488'>l₁ (⊥ 作用线)</text><text x='260' y='26' font-size='14' font-weight='bold' fill='#dc2626'>F₁</text></svg>"
      },
      "steps": [
        { "step": 1, "name": "找支点延力线", "tStart": 0, "tEnd": 4.5, "explanation": "锁定支点 $O$，用虚线正向或反向延长动力 $F_1$ 的作用线。" },
        { "step": 2, "name": "过支点作垂线", "tStart": 4.5, "tEnd": 9.5, "explanation": "过支点 $O$ 向该力的作用线作垂线段（点到直线的距离）。" },
        { "step": 3, "name": "标垂足与记号", "tStart": 9.5, "tEnd": 14.0, "explanation": "在垂足处标出直角符号 $\\perp$，用大括号标明动力臂 $l_1$。" }
      ],
      "microBeats": [
        { "time": 0.5, "step": 1, "label": "定位支点 O 与延长力线" },
        { "time": 5.0, "step": 2, "label": "过 O 向力线作垂线段" },
        { "time": 10.0, "step": 3, "label": "标直角符号与 l₁" }
      ],
      "boardRows": [
        {
          "rowId": "pp03_r1",
          "stepBadge": "步骤 1",
          "appearAt": 0.5,
          "tokens": [
            { "id": "pp03_t1", "math": "\\text{定位支点 } O\\text{，虚线反向延长 } F_1 \\text{ 作用线}", "appearAt": 0.5, "dur": 1.3 }
          ]
        },
        {
          "rowId": "pp03_r2",
          "stepBadge": "步骤 2",
          "appearAt": 4.8,
          "tokens": [
            { "id": "pp03_t2", "math": "\\text{过 } O \\text{ 作 } F_1 \\text{ 作用线的垂线段}", "appearAt": 4.8, "dur": 1.4 }
          ]
        },
        {
          "rowId": "pp03_r3",
          "stepBadge": "步骤 3",
          "appearAt": 9.8,
          "isConclusion": true,
          "tokens": [
            { "id": "pp03_t3", "math": "\\text{标垂足直角符号 } \\perp \\text{ 与大括号 } l_1", "appearAt": 9.8, "dur": 1.4 }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "pp03_sc1",
          "title": "高频易错警示",
          "showStart": 4.5,
          "showEnd": 9.5,
          "tokens": [
            { "id": "pp03_s1", "math": "l_1 = d(O,\\ \\text{力线}) \\neq OB", "appearAt": 5.2, "dur": 1.0 }
          ],
          "note": "只有当力垂直于杠杆 $OB$ 时，力臂才等于 $OB$（即最大力臂）。"
        }
      ],
      "tokenHighlights": [
        { "tokenId": "pp03_t1", "tStart": 1.0, "tEnd": 4.2, "color": "amber" },
        { "tokenId": "pp03_t2", "tStart": 5.2, "tEnd": 9.2, "color": "teal" },
        { "tokenId": "pp03_t3", "tStart": 10.2, "tEnd": 14.0, "color": "rose" }
      ],
      "svgAnnotations": [],
      "subtitles": [
        { "tStart": 0, "tEnd": 4.5, "text": "第一步：圈出支点 O，用虚线延长力 F₁ 的作用线，便于找垂足。", "focusToken": "pp03_t1" },
        { "tStart": 4.5, "tEnd": 9.5, "text": "第二步：过支点 O 向力的作用线作垂线段，切忌把杠杆长度误当力臂。", "focusToken": "pp03_t2" },
        { "tStart": 9.5, "tEnd": 14.0, "text": "第三步：在垂足处补画直角符号，用大括号清晰标出动力臂 l₁。", "focusToken": "pp03_t3" }
      ],
      "practices": {
        "practice1": {
          "title": "第 1 关 · 最小动力作图辨析",
          "givenLabel": "已知条件",
          "givenFormula": "\\text{杠杆 } OAB \\text{ 绕 } O \\text{ 转动，在 } B \\text{ 端施加最小动力 } F_{\\min}",
          "extractedLabel": "作图关键",
          "extractedFormula": "l_{\\max} = \\text{？}",
          "questionText": "为使施加在 $B$ 端的动力最小，最大动力臂 $l_{\\max}$ 应取（　　）",
          "options": [
            { "key": "A", "text": "连接支点 $O$ 与作用点 $B$ 的线段 $OB$", "isCorrect": true },
            { "key": "B", "text": "过 $O$ 点所作的水平线段", "isCorrect": false },
            { "key": "C", "text": "过 $B$ 点所作的竖直线段", "isCorrect": false }
          ],
          "correctFeedback": {
            "title": "准确无误！",
            "calcLines": [
              "F_1 l_1 = F_2 l_2 \\implies l_1 \\text{ 最大（即 } OB\\text{）时，} F_1 \\text{ 最小}"
            ],
            "summary": "连 $OB$ 得最大力臂，再过 $B$ 作 $OB$ 垂线即可定最小动力方向。"
          },
          "wrongTitle": "再想想“最长力臂”的几何意义！",
          "wrongFeedback": "在支点 $O$ 与作用点 $B$ 确定时，点到过 $B$ 任意直线的垂线段不可能超过斜边 $OB$，故最大力臂就是 $OB$。"
        },
        "practice2": {
          "title": "第 2 关 · 杠杆平衡定量计算",
          "givenLabel": "平衡杠杆",
          "givenFormula": "F_2 = 60\\ \\text{N},\\quad l_2 = 20\\ \\text{cm},\\quad l_1 = 30\\ \\text{cm}",
          "questionText": "根据杠杆平衡条件 $F_1 l_1 = F_2 l_2$，使杠杆平衡所需的动力 $F_1$ 为多少牛？（仅填数字）",
          "singleInput": true,
          "input1Prefix": "F₁ = ",
          "input1Placeholder": "如 40",
          "input1Suffix": " N",
          "expectedX": "40",
          "expectedMin": "",
          "allowOrderSwap": false,
          "correctFeedback": "计算准确！$F_1 = \\frac{F_2 l_2}{l_1} = \\frac{60 \\times 20}{30} = 40\\ \\text{N}$。",
          "correctDetail": "代入杠杆平衡条件：$F_1 \\times 30\\ \\text{cm} = 60\\ \\text{N} \\times 20\\ \\text{cm}$，解得 $F_1 = 40\\ \\text{N}$。",
          "wrongFeedback": "利用公式 $F_1 = \\frac{F_2 l_2}{l_1}$ 代入 $60 \\times 20 \\div 30$ 核对一下。",
          "specificWrongHints": [
            {
              "checkType": "firstVal",
              "val": "90",
              "hint": "动力臂 $l_1 = 30\\ \\text{cm} > l_2 = 20\\ \\text{cm}$，这是省力杠杆，$F_1$ 一定小于 $60\\ \\text{N}$！"
            }
          ]
        }
      }
    }
  };

  window.PHYSICS_PROCEDURAL_DYNAMIC_DEMOS = PHYSICS_PROCEDURAL_DYNAMIC_DEMOS;
})();
