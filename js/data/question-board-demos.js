// 题典网「题库单题动态板书」独立异步数据文件 (question-board-demos.js)
// 数据结构：window.QUESTION_BOARD_DEMOS[questionId] = [ { id, title, ... }, ... ]
// 支持一题多解数组，与 js/data/questions.js 及 Pxx 程序性知识完全隔离。
// 来源：直径所对的圆周角、圆内接四边形等（20261211）备课板书包（共 22 题，23 个解法）
(function () {
  window.QUESTION_BOARD_DEMOS = {
  "ch29_2_1_b_q6": [
    {
      "id": "ch29_2_1_b_q6_sol1",
      "title": "解法一：垂径定理 + 等腰直角三角形",
      "exampleTitle": "在 $\\odot O$ 中，弦 $AB=4$，圆心 $O$ 到 $AB$ 的距离为 $2$，求 $\\angle AOC$",
      "exampleFormula": "已知 $OC\\perp AB$，$AB=4$，$OC=2$，求 $\\angle AOC$ 的度数",
      "totalDuration": 12.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "垂径定理求半弦",
          "tStart": 0.0,
          "tEnd": 6.0,
          "explanation": "圆心 $O$ 到弦 $AB$ 的距离即垂线段 $OC$ 的长；由垂径定理，$OC\\perp AB$ 必然平分弦 $AB$，得到半弦 $AC=2$。"
        },
        {
          "step": 2,
          "name": "判等腰直角得角",
          "tStart": 6.0,
          "tEnd": 12.5,
          "explanation": "在 $\\mathrm{Rt}\\triangle AOC$ 中，两条直角边 $AC=OC=2$，因此它是等腰直角三角形，立得 $\\angle AOC=45^{\\circ}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "b6_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 垂径定理",
          "tokens": [
            {
              "id": "b6_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "由题意得 $OC \\perp AB$，$AB = 4$，"
            },
            {
              "id": "b6_t2",
              "appearAt": 2.0,
              "dur": 1.1,
              "math": "∴ $AC = \\frac{1}{2}AB = 2$．"
            }
          ]
        },
        {
          "rowId": "b6_r2",
          "appearAt": 6.3,
          "stepBadge": "步骤 2 · 等腰直角三角形",
          "tokens": [
            {
              "id": "b6_t3",
              "appearAt": 6.4,
              "dur": 1.0,
              "math": "又 ∵ $OC = 2$，∴ $AC = OC$，"
            },
            {
              "id": "b6_t4",
              "appearAt": 8.0,
              "dur": 1.1,
              "math": "∴ $\\mathrm{Rt}\\triangle AOC$ 是等腰直角三角形，"
            }
          ]
        },
        {
          "rowId": "b6_r3",
          "appearAt": 10.0,
          "stepBadge": "结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "b6_t5",
              "appearAt": 10.1,
              "dur": 1.0,
              "math": "∴ $\\angle AOC = 45^{\\circ}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "b6_sp1",
          "title": "核心模型：垂径直角三角形",
          "showStart": 0.4,
          "showEnd": 12.5,
          "tokens": [
            {
              "id": "b6_sp1_t1",
              "appearAt": 0.8,
              "dur": 0.9,
              "math": "半弦 $AC = \\frac{1}{2}AB = 2$"
            },
            {
              "id": "b6_sp1_t2",
              "appearAt": 6.8,
              "dur": 0.9,
              "math": "$AC = OC = 2 \\Rightarrow \\angle AOC = 45^{\\circ}$"
            }
          ],
          "note": "「半径、弦心距、半弦长」构成的直角三角形是垂径定理题的核心载体。"
        }
      ],
      "diagramOverlay": {
        "title": "原图线段与角度标注",
        "caption": "半弦长与弦心距标注随推演同步呈现",
        "imageSrc": "assets/images/ch29_2_1_b_q6_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.34,
            "y": 0.08,
            "text": "$2$",
            "color": "#0071E3",
            "appearAt": 2.2,
            "dur": 0.4
          },
          {
            "kind": "label",
            "x": 0.68,
            "y": 0.08,
            "text": "$2$",
            "color": "#0071E3",
            "appearAt": 2.5,
            "dur": 0.4
          },
          {
            "kind": "label",
            "x": 0.62,
            "y": 0.36,
            "text": "$2$",
            "color": "#D97706",
            "appearAt": 6.6,
            "dur": 0.4
          },
          {
            "kind": "label",
            "x": 0.31,
            "y": 0.48,
            "text": "$45^{\\circ}$",
            "color": "#059669",
            "appearAt": 10.2,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "b6_t2",
          "tStart": 2.0,
          "tEnd": 5.9,
          "color": "amber"
        },
        {
          "tokenId": "b6_t5",
          "tStart": 10.1,
          "tEnd": 12.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.0,
          "text": "圆心 $O$ 到弦 $AB$ 的距离就是 $OC = 2$；由垂径定理，$OC\\perp AB$ 平分弦 $AB$，所以半弦 $AC = 2$。",
          "focusToken": "b6_t2"
        },
        {
          "tStart": 6.0,
          "tEnd": 12.5,
          "text": "因为 $AC = OC = 2$ 且 $\\angle ACO = 90^{\\circ}$，所以 $\\mathrm{Rt}\\triangle AOC$ 是等腰直角三角形，立刻得到 $\\angle AOC = 45^{\\circ}$。",
          "focusToken": "b6_t5"
        }
      ]
    }
  ],
  "ch29_2_1_g_q3": [
    {
      "id": "ch29_2_1_g_q3_sol1",
      "title": "解法一：连半径 + 垂径定理推论 + 勾股定理",
      "exampleTitle": "在半径为 $5$ 的 $\\odot O$ 中，点 $C$ 是弦 $AB$ 的中点，$OC=3$，求弦 $AB$ 的长",
      "exampleFormula": "已知半径 $r=5$，$C$ 为弦 $AB$ 中点，$OC=3$，求 $AB$",
      "totalDuration": 17.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "连半径判垂直",
          "tStart": 0.0,
          "tEnd": 6.5,
          "explanation": "遇弦中点优先联想到「垂径定理推论」：连接半径 $OA$（或 $OB$），由点 $C$ 是非直径弦 $AB$ 的中点，可得 $OC\\perp AB$。"
        },
        {
          "step": 2,
          "name": "勾股定理求半弦",
          "tStart": 6.5,
          "tEnd": 13.0,
          "explanation": "在 $\\mathrm{Rt}\\triangle ACO$ 中，斜边 $OA=5$，直角边 $OC=3$，由勾股数 $3,4,5$ 立刻得半弦 $AC=4$。"
        },
        {
          "step": 3,
          "name": "倍半关系得弦长",
          "tStart": 13.0,
          "tEnd": 17.5,
          "explanation": "弦长 $AB$ 等于半弦 $AC$ 的 $2$ 倍，故 $AB=2\\times 4=8$，选 D。"
        }
      ],
      "boardRows": [
        {
          "rowId": "g3_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 连半径",
          "tokens": [
            {
              "id": "g3_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "连接 $OA$，则 $OA = 5$．"
            }
          ]
        },
        {
          "rowId": "g3_r2",
          "appearAt": 2.3,
          "stepBadge": "步骤 1 · 垂径推论",
          "tokens": [
            {
              "id": "g3_t2",
              "appearAt": 2.4,
              "dur": 1.1,
              "math": "∵ 点 $C$ 是弦 $AB$ 的中点，"
            },
            {
              "id": "g3_t3",
              "appearAt": 3.9,
              "dur": 1.1,
              "math": "∴ $OC \\perp AB$，且 $AC = BC = \\frac{1}{2}AB$．"
            }
          ]
        },
        {
          "rowId": "g3_r3",
          "appearAt": 6.8,
          "stepBadge": "步骤 2 · 勾股求半弦",
          "tokens": [
            {
              "id": "g3_t4",
              "appearAt": 6.9,
              "dur": 1.2,
              "math": "在 $\\mathrm{Rt}\\triangle ACO$ 中，$AC = \\sqrt{OA^{2} - OC^{2}} = \\sqrt{5^{2} - 3^{2}} = 4$．"
            }
          ]
        },
        {
          "rowId": "g3_r4",
          "appearAt": 13.3,
          "stepBadge": "结论 · 选 D",
          "isConclusion": true,
          "tokens": [
            {
              "id": "g3_t5",
              "appearAt": 13.4,
              "dur": 1.1,
              "math": "∴ $AB = 2AC = 8$（选 D）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "g3_sp1",
          "title": "辅助线口诀：见弦连半径",
          "showStart": 0.4,
          "showEnd": 17.5,
          "tokens": [
            {
              "id": "g3_sp1_t1",
              "appearAt": 0.8,
              "dur": 0.9,
              "math": "连半径 $OA = 5$ 构造 $\\mathrm{Rt}\\triangle ACO$"
            },
            {
              "id": "g3_sp1_t2",
              "appearAt": 7.5,
              "dur": 0.9,
              "math": "勾股数 $(3, 4, 5) \\Rightarrow AC = 4$"
            },
            {
              "id": "g3_sp1_t3",
              "appearAt": 13.6,
              "dur": 0.9,
              "math": "别忘乘 $2$：$AB = 2AC = 8$"
            }
          ],
          "note": "求整条弦长时，算出半弦长后切记乘以 $2$，防止误选半弦长。"
        }
      ],
      "diagramOverlay": {
        "title": "原图连半径构造直角三角形",
        "caption": "虚线辅助半径 $OA$ 提取自备课板书原图坐标",
        "imageSrc": "assets/images/ch29_2_1_g_q3_img1.png",
        "strokes": [
          {
            "kind": "dashed",
            "x1": 0.502,
            "y1": 0.508,
            "x2": 0.12,
            "y2": 0.728,
            "color": "#E11D48",
            "width": 8,
            "appearAt": 0.5,
            "dur": 0.9
          },
          {
            "kind": "label",
            "x": 0.25,
            "y": 0.5,
            "text": "$5$",
            "color": "#E11D48",
            "appearAt": 1.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.6,
            "y": 0.6,
            "text": "$3$",
            "color": "#D97706",
            "appearAt": 3.8,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.33,
            "y": 0.84,
            "text": "$4$",
            "color": "#0071E3",
            "appearAt": 8.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.72,
            "y": 0.84,
            "text": "$4$",
            "color": "#059669",
            "appearAt": 13.8,
            "dur": 0.35
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "g3_t3",
          "tStart": 3.9,
          "tEnd": 6.4,
          "color": "rose"
        },
        {
          "tokenId": "g3_t4",
          "tStart": 6.9,
          "tEnd": 12.9,
          "color": "amber"
        },
        {
          "tokenId": "g3_t5",
          "tStart": 13.4,
          "tEnd": 17.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.5,
          "text": "见到弦的中点，先连半径 $OA = 5$；由垂径定理推论，$OC$ 垂直平分弦 $AB$。",
          "focusToken": "g3_t3"
        },
        {
          "tStart": 6.5,
          "tEnd": 13.0,
          "text": "在 $\\mathrm{Rt}\\triangle ACO$ 中，斜边是 $5$、弦心距是 $3$，用勾股定理马上算出半弦 $AC = 4$。",
          "focusToken": "g3_t4"
        },
        {
          "tStart": 13.0,
          "tEnd": 17.5,
          "text": "最后别忘了乘以 $2$：整条弦长 $AB = 2AC = 8$，答案选 D。",
          "focusToken": "g3_t5"
        }
      ]
    }
  ],
  "ch29_2_1_g_q4": [
    {
      "id": "ch29_2_1_g_q4_sol1",
      "title": "解法一：连半径 + 垂径定理 + 勾股定理",
      "exampleTitle": "$OE\\perp AB$ 于点 $E$，$AB=16$，$OE=6$，求 $\\odot O$ 的半径",
      "exampleFormula": "已知 $OE\\perp AB$，$AB=16$，$OE=6$，求 $\\odot O$ 的半径",
      "totalDuration": 13.0,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "连半径求半弦",
          "tStart": 0.0,
          "tEnd": 6.5,
          "explanation": "连接半径 $OA$ 构造 $\\mathrm{Rt}\\triangle AEO$；由垂径定理，$OE\\perp AB$ 平分弦 $AB$，得 $AE=\\frac{1}{2}AB=8$。"
        },
        {
          "step": 2,
          "name": "勾股定理求半径",
          "tStart": 6.5,
          "tEnd": 13.0,
          "explanation": "在 $\\mathrm{Rt}\\triangle AEO$ 中，两直角边 $AE=8$、$OE=6$，由勾股数 $6,8,10$ 得半径 $OA=10$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "g4_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 连半径与半弦",
          "tokens": [
            {
              "id": "g4_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "连接 $OA$．∵ $OE \\perp AB$，$AB = 16$，"
            },
            {
              "id": "g4_t2",
              "appearAt": 2.2,
              "dur": 1.1,
              "math": "∴ $AE = BE = \\frac{1}{2}AB = 8$，$\\angle AEO = 90^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "g4_r2",
          "appearAt": 6.8,
          "stepBadge": "步骤 2 · 勾股求半径",
          "tokens": [
            {
              "id": "g4_t3",
              "appearAt": 6.9,
              "dur": 1.3,
              "math": "在 $\\mathrm{Rt}\\triangle AEO$ 中，$OA = \\sqrt{AE^{2} + OE^{2}} = \\sqrt{8^{2} + 6^{2}} = 10$．"
            }
          ]
        },
        {
          "rowId": "g4_r3",
          "appearAt": 10.5,
          "stepBadge": "结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "g4_t4",
              "appearAt": 10.6,
              "dur": 1.0,
              "math": "∴ $\\odot O$ 的半径为 $10$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "g4_sp1",
          "title": "垂径直角三角形三要素",
          "showStart": 0.4,
          "showEnd": 13.0,
          "tokens": [
            {
              "id": "g4_sp1_t1",
              "appearAt": 2.4,
              "dur": 0.9,
              "math": "半弦 $AE = 8$，弦心距 $OE = 6$"
            },
            {
              "id": "g4_sp1_t2",
              "appearAt": 7.5,
              "dur": 0.9,
              "math": "斜边半径 $r = \\sqrt{8^{2} + 6^{2}} = 10$"
            }
          ],
          "note": "已知弦长与弦心距求半径：先取半弦，再连半径用勾股定理求斜边。"
        }
      ],
      "diagramOverlay": {
        "title": "原图连半径与边长标注",
        "caption": "虚线辅助半径 $OA$ 提取自备课板书原图坐标",
        "imageSrc": "assets/images/ch29_2_1_g_q4_img1.png",
        "strokes": [
          {
            "kind": "dashed",
            "x1": 0.126,
            "y1": 0.171,
            "x2": 0.502,
            "y2": 0.512,
            "color": "#E11D48",
            "width": 8,
            "appearAt": 0.5,
            "dur": 0.9
          },
          {
            "kind": "label",
            "x": 0.34,
            "y": 0.1,
            "text": "$8$",
            "color": "#0071E3",
            "appearAt": 2.4,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.68,
            "y": 0.1,
            "text": "$8$",
            "color": "#0071E3",
            "appearAt": 2.7,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.6,
            "y": 0.36,
            "text": "$6$",
            "color": "#D97706",
            "appearAt": 6.6,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.25,
            "y": 0.42,
            "text": "$10$",
            "color": "#059669",
            "appearAt": 9.2,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "g4_t2",
          "tStart": 2.2,
          "tEnd": 6.4,
          "color": "amber"
        },
        {
          "tokenId": "g4_t4",
          "tStart": 10.6,
          "tEnd": 13.0,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.5,
          "text": "先连接半径 $OA$ 构造直角三角形；因为 $OE\\perp AB$，由垂径定理得半弦 $AE = 8$。",
          "focusToken": "g4_t2"
        },
        {
          "tStart": 6.5,
          "tEnd": 13.0,
          "text": "在 $\\mathrm{Rt}\\triangle AEO$ 中，直角边分别是 $6$ 和 $8$，由勾股定理立得半径 $OA = 10$。",
          "focusToken": "g4_t4"
        }
      ]
    }
  ],
  "ch29_2_1_t_q1": [
    {
      "id": "ch29_2_1_t_q1_sol1",
      "title": "解法一：双勾股 + 设半径列方程",
      "exampleTitle": "直径 $AB\\perp$ 弦 $CD$ 于 $E$，$CD=4$，$BD=\\sqrt{5}$，求直径 $AB$",
      "exampleFormula": "已知直径 $AB\\perp CD$，$CD=4$，$BD=\\sqrt{5}$，求 $AB$",
      "totalDuration": 21.0,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "垂径+小勾股求 $BE$",
          "tStart": 0.0,
          "tEnd": 7.5,
          "explanation": "先由垂径定理得 $DE=\\frac{1}{2}CD=2$；再在小直角三角形 $\\mathrm{Rt}\\triangle BED$ 中用勾股定理求出弓形高 $BE=1$。"
        },
        {
          "step": 2,
          "name": "连半径 $OD$ 设 $r$ 建方程",
          "tStart": 7.5,
          "tEnd": 15.5,
          "explanation": "连接半径 $OD$，设半径 $OB=OD=r$，则弦心距 $OE=r-1$；在 $\\mathrm{Rt}\\triangle OED$ 中列勾股方程 $2^{2}+(r-1)^{2}=r^{2}$。"
        },
        {
          "step": 3,
          "name": "解方程得直径 $AB$",
          "tStart": 15.5,
          "tEnd": 21.0,
          "explanation": "展开消去 $r^{2}$ 解得 $r=\\frac{5}{2}$，最后乘以 $2$ 得直径 $AB=5$，选 C。"
        }
      ],
      "boardRows": [
        {
          "rowId": "t1_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 垂径求半弦",
          "tokens": [
            {
              "id": "t1_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "∵ 直径 $AB \\perp CD$，$CD = 4$，"
            },
            {
              "id": "t1_t2",
              "appearAt": 2.0,
              "dur": 1.1,
              "math": "∴ $CE = DE = 2$，$\\angle BED = \\angle OED = 90^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "t1_r2",
          "appearAt": 3.8,
          "stepBadge": "步骤 1 · 求弓形高 BE",
          "tokens": [
            {
              "id": "t1_t3",
              "appearAt": 3.9,
              "dur": 1.3,
              "math": "在 $\\mathrm{Rt}\\triangle BED$ 中，$BE = \\sqrt{BD^{2} - DE^{2}} = \\sqrt{(\\sqrt{5})^{2} - 2^{2}} = 1$．"
            }
          ]
        },
        {
          "rowId": "t1_r3",
          "appearAt": 7.8,
          "stepBadge": "步骤 2 · 连半径设元",
          "tokens": [
            {
              "id": "t1_t4",
              "appearAt": 7.9,
              "dur": 1.1,
              "math": "连接 $OD$，设半径 $OB = OD = r$，则 $OE = r - 1$．"
            }
          ]
        },
        {
          "rowId": "t1_r4",
          "appearAt": 10.5,
          "stepBadge": "步骤 2 · 列勾股方程",
          "tokens": [
            {
              "id": "t1_t5",
              "appearAt": 10.6,
              "dur": 1.3,
              "math": "在 $\\mathrm{Rt}\\triangle OED$ 中，$2^{2} + (r - 1)^{2} = r^{2}$，"
            }
          ]
        },
        {
          "rowId": "t1_r5",
          "appearAt": 15.8,
          "stepBadge": "结论 · 选 C",
          "isConclusion": true,
          "tokens": [
            {
              "id": "t1_t6",
              "appearAt": 15.9,
              "dur": 1.1,
              "math": "解得 $r = \\frac{5}{2}$，"
            },
            {
              "id": "t1_t7",
              "appearAt": 17.5,
              "dur": 1.1,
              "math": "∴ $AB = 2r = 5$（选 C）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "t1_sp1",
          "title": "方程思想：设半径 $r$",
          "showStart": 7.5,
          "showEnd": 21.0,
          "tokens": [
            {
              "id": "t1_sp1_t1",
              "appearAt": 8.2,
              "dur": 0.9,
              "math": "$OE = r - 1$，$OD = r$，$DE = 2$"
            },
            {
              "id": "t1_sp1_t2",
              "appearAt": 11.2,
              "dur": 1.0,
              "math": "$4 + r^{2} - 2r + 1 = r^{2} \\Rightarrow 2r = 5$"
            }
          ],
          "note": "求直径 $AB = 2r$ 时，解出 $2r = 5$ 即可直接选 C，避免多一步折腾或忘乘 $2$。"
        }
      ],
      "diagramOverlay": {
        "title": "原图辅助半径与边长标注",
        "caption": "虚线辅助半径 $OD$ 提取自备课板书原图坐标",
        "imageSrc": "assets/images/ch29_2_1_t_q1_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.72,
            "y": 0.28,
            "text": "$2$",
            "color": "#0071E3",
            "appearAt": 2.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.94,
            "y": 0.45,
            "text": "$\\sqrt{5}$",
            "color": "#0071E3",
            "appearAt": 4.1,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.76,
            "y": 0.51,
            "text": "$1$",
            "color": "#D97706",
            "appearAt": 5.5,
            "dur": 0.35
          },
          {
            "kind": "dashed",
            "x1": 0.468,
            "y1": 0.567,
            "x2": 0.91,
            "y2": 0.649,
            "color": "#E11D48",
            "width": 8,
            "appearAt": 7.9,
            "dur": 0.9
          },
          {
            "kind": "label",
            "x": 0.66,
            "y": 0.72,
            "text": "$r$",
            "color": "#E11D48",
            "appearAt": 9.0,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.51,
            "y": 0.39,
            "text": "$r-1$",
            "color": "#059669",
            "appearAt": 9.5,
            "dur": 0.35
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "t1_t3",
          "tStart": 3.9,
          "tEnd": 7.4,
          "color": "amber"
        },
        {
          "tokenId": "t1_t5",
          "tStart": 10.6,
          "tEnd": 15.4,
          "color": "rose"
        },
        {
          "tokenId": "t1_t7",
          "tStart": 17.5,
          "tEnd": 21.0,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 7.5,
          "text": "由垂径定理先得半弦 $DE = 2$；在 $\\mathrm{Rt}\\triangle BED$ 中用勾股定理算出弓形高 $BE = 1$。",
          "focusToken": "t1_t3"
        },
        {
          "tStart": 7.5,
          "tEnd": 15.5,
          "text": "连接半径 $OD$ 并设半径为 $r$，把弦心距表示为 $OE = r - 1$，在 $\\mathrm{Rt}\\triangle OED$ 中列出勾股方程。",
          "focusToken": "t1_t5"
        },
        {
          "tStart": 15.5,
          "tEnd": 21.0,
          "text": "展开消去 $r^{2}$ 得到 $2r = 5$，即直径 $AB = 5$，答案选 C。",
          "focusToken": "t1_t7"
        }
      ]
    }
  ],
  "ch29_2_1_t_q13": [
    {
      "id": "ch29_2_1_t_q13_sol1",
      "title": "解法一：拱桥模型 + 垂径勾股方程",
      "exampleTitle": "圆弧形拱桥跨径 $AB=16\\,\\mathrm{m}$，拱高 $CD=5\\,\\mathrm{m}$，$OC\\perp AB$ 于 $D$，求所在圆半径",
      "exampleFormula": "已知 $AB=16\\,\\mathrm{m}$，$CD=5\\,\\mathrm{m}$，$OC\\perp AB$，求半径 $r$",
      "totalDuration": 19.0,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "转化跨径得半弦",
          "tStart": 0.0,
          "tEnd": 6.0,
          "explanation": "拱桥跨径即弦长 $AB=16\\,\\mathrm{m}$，由 $OC\\perp AB$ 及垂径定理得半弦 $AD=\\frac{1}{2}AB=8\\,\\mathrm{m}$。"
        },
        {
          "step": 2,
          "name": "连半径设 $r$ 建方程",
          "tStart": 6.0,
          "tEnd": 13.5,
          "explanation": "连接半径 $OA$，设半径 $OA=OC=r$，由拱高 $CD=5$ 得弦心距 $OD=r-5$，在 $\\mathrm{Rt}\\triangle OAD$ 中列勾股方程。"
        },
        {
          "step": 3,
          "name": "解方程得半径",
          "tStart": 13.5,
          "tEnd": 19.0,
          "explanation": "展开 $(r-5)^{2}+8^{2}=r^{2}$ 消去 $r^{2}$，得 $10r=89$，解得 $r=8.9\\,\\mathrm{m}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "t13_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 垂径求半弦",
          "tokens": [
            {
              "id": "t13_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "∵ $OC \\perp AB$，$AB = 16\\,\\mathrm{m}$，"
            },
            {
              "id": "t13_t2",
              "appearAt": 2.1,
              "dur": 1.1,
              "math": "∴ $AD = \\frac{1}{2}AB = 8\\,\\mathrm{m}$．"
            }
          ]
        },
        {
          "rowId": "t13_r2",
          "appearAt": 6.3,
          "stepBadge": "步骤 2 · 连半径设元",
          "tokens": [
            {
              "id": "t13_t3",
              "appearAt": 6.4,
              "dur": 1.1,
              "math": "连接 $OA$，设半径为 $r\\,\\mathrm{m}$，则 $OA = r$，$OD = r - 5$．"
            }
          ]
        },
        {
          "rowId": "t13_r3",
          "appearAt": 9.2,
          "stepBadge": "步骤 2 · 列勾股方程",
          "tokens": [
            {
              "id": "t13_t4",
              "appearAt": 9.3,
              "dur": 1.3,
              "math": "在 $\\mathrm{Rt}\\triangle OAD$ 中，$(r - 5)^{2} + 8^{2} = r^{2}$，"
            }
          ]
        },
        {
          "rowId": "t13_r4",
          "appearAt": 13.8,
          "stepBadge": "结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "t13_t5",
              "appearAt": 13.9,
              "dur": 1.1,
              "math": "解得 $10r = 89$，$r = 8.9$．"
            },
            {
              "id": "t13_t6",
              "appearAt": 16.0,
              "dur": 1.0,
              "math": "∴ 拱桥所在圆的半径为 $8.9\\,\\mathrm{m}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "t13_sp1",
          "title": "赵州桥经典模型公式",
          "showStart": 0.4,
          "showEnd": 19.0,
          "tokens": [
            {
              "id": "t13_sp1_t1",
              "appearAt": 2.2,
              "dur": 0.9,
              "math": "半弦 $a = 8$，拱高 $h = 5$"
            },
            {
              "id": "t13_sp1_t2",
              "appearAt": 9.8,
              "dur": 1.0,
              "math": "$(r - h)^{2} + a^{2} = r^{2} \\Rightarrow 2hr = a^{2} + h^{2}$"
            },
            {
              "id": "t13_sp1_t3",
              "appearAt": 14.2,
              "dur": 0.9,
              "math": "$r = \\frac{8^{2} + 5^{2}}{2 \\times 5} = \\frac{89}{10} = 8.9$"
            }
          ],
          "note": "「拱桥/水面求半径」通法：连半径 $r$，用 $r - \\text{拱高}$ 表示弦心距，列勾股方程。"
        }
      ],
      "diagramOverlay": {
        "title": "拱桥示意图辅助半径与方程标注",
        "caption": "虚线辅助半径 $OA$ 提取自备课板书原图坐标",
        "imageSrc": "assets/images/ch29_2_1_t_q13_img1.png",
        "strokes": [
          {
            "kind": "dashed",
            "x1": 0.584,
            "y1": 0.438,
            "x2": 0.739,
            "y2": 0.62,
            "color": "#E11D48",
            "width": 7,
            "appearAt": 6.4,
            "dur": 0.9
          },
          {
            "kind": "label",
            "x": 0.64,
            "y": 0.38,
            "text": "$8$",
            "color": "#0071E3",
            "appearAt": 2.3,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.83,
            "y": 0.24,
            "text": "$5$",
            "color": "#D97706",
            "appearAt": 6.0,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.56,
            "y": 0.62,
            "text": "$r$",
            "color": "#E11D48",
            "appearAt": 7.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.82,
            "y": 0.56,
            "text": "$r-5$",
            "color": "#059669",
            "appearAt": 8.2,
            "dur": 0.35
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "t13_t2",
          "tStart": 2.1,
          "tEnd": 5.9,
          "color": "amber"
        },
        {
          "tokenId": "t13_t4",
          "tStart": 9.3,
          "tEnd": 13.4,
          "color": "rose"
        },
        {
          "tokenId": "t13_t6",
          "tStart": 16.0,
          "tEnd": 19.0,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.0,
          "text": "实际问题先抽象成垂径模型：跨径 $AB = 16$，由 $OC\\perp AB$ 得半弦 $AD = 8$。",
          "focusToken": "t13_t2"
        },
        {
          "tStart": 6.0,
          "tEnd": 13.5,
          "text": "连接半径 $OA = r$，拱高 $CD = 5$，所以弦心距 $OD = r - 5$，在 $\\mathrm{Rt}\\triangle OAD$ 中列勾股方程。",
          "focusToken": "t13_t4"
        },
        {
          "tStart": 13.5,
          "tEnd": 19.0,
          "text": "展开消去 $r^{2}$ 得 $10r = 89$，解得拱桥所在圆的半径为 $8.9\\,\\mathrm{m}$。",
          "focusToken": "t13_t6"
        }
      ]
    }
  ],
  "ch29_2_3_l1_b_q6": [
    {
      "id": "ch29_2_3_l1_b_q6_sol1",
      "title": "解法一：直径所对圆周角为直角",
      "exampleTitle": "$AB$ 是 $\\odot O$ 的直径，若 $\\angle A=54^{\\circ}$，求 $\\angle B$",
      "exampleFormula": "已知 $AB$ 是直径，$\\angle A=54^{\\circ}$，求 $\\angle B$ 的度数",
      "totalDuration": 11.0,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "直径得直角",
          "tStart": 0.0,
          "tEnd": 5.5,
          "explanation": "由「直径所对的圆周角是直角」，见直径 $AB$ 立刻锁定 $\\angle C=90^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "互余求 $\\angle B$",
          "tStart": 5.5,
          "tEnd": 11.0,
          "explanation": "在 $\\mathrm{Rt}\\triangle ABC$ 中两锐角互余，$\\angle B=90^{\\circ}-54^{\\circ}=36^{\\circ}$，选 A。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l1b6_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 直径出直角",
          "tokens": [
            {
              "id": "l1b6_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "∵ $AB$ 是 $\\odot O$ 的直径，"
            },
            {
              "id": "l1b6_t2",
              "appearAt": 2.0,
              "dur": 1.0,
              "math": "∴ $\\angle C = 90^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l1b6_r2",
          "appearAt": 5.8,
          "stepBadge": "步骤 2 · 两锐角互余",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l1b6_t3",
              "appearAt": 5.9,
              "dur": 1.2,
              "math": "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle B = 90^{\\circ} - \\angle A = 90^{\\circ} - 54^{\\circ} = 36^{\\circ}$（选 A）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l1b6_sp1",
          "title": "条件反射：见直径，找直角",
          "showStart": 0.4,
          "showEnd": 11.0,
          "tokens": [
            {
              "id": "l1b6_sp1_t1",
              "appearAt": 1.8,
              "dur": 0.9,
              "math": "直径 $AB \\Rightarrow \\angle C = 90^{\\circ}$"
            },
            {
              "id": "l1b6_sp1_t2",
              "appearAt": 6.4,
              "dur": 0.9,
              "math": "$\\angle A + \\angle B = 90^{\\circ} \\Rightarrow \\angle B = 36^{\\circ}$"
            }
          ],
          "note": "直径所对的圆周角等于 $90^{\\circ}$，直接把圆的问题转化为直角三角形两锐角互余。"
        }
      ],
      "diagramOverlay": {
        "title": "原图直角与角度标注",
        "caption": "角度标注随推演同步呈现",
        "imageSrc": "assets/images/ch29_2_3_l1_b_q6_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.35,
            "y": 0.21,
            "text": "$90^{\\circ}$",
            "color": "#E11D48",
            "appearAt": 2.1,
            "dur": 0.4
          },
          {
            "kind": "label",
            "x": 0.25,
            "y": 0.46,
            "text": "$54^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 5.8,
            "dur": 0.4
          },
          {
            "kind": "label",
            "x": 0.68,
            "y": 0.46,
            "text": "$36^{\\circ}$",
            "color": "#059669",
            "appearAt": 7.5,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l1b6_t2",
          "tStart": 2.0,
          "tEnd": 5.4,
          "color": "rose"
        },
        {
          "tokenId": "l1b6_t3",
          "tStart": 5.9,
          "tEnd": 11.0,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 5.5,
          "text": "见到直径 $AB$，第一反应是直径所对的圆周角等于 $90^{\\circ}$，所以 $\\angle C = 90^{\\circ}$。",
          "focusToken": "l1b6_t2"
        },
        {
          "tStart": 5.5,
          "tEnd": 11.0,
          "text": "在 $\\mathrm{Rt}\\triangle ABC$ 中两锐角互余，用 $90^{\\circ} - 54^{\\circ}$ 立得 $\\angle B = 36^{\\circ}$，选 A。",
          "focusToken": "l1b6_t3"
        }
      ]
    }
  ],
  "ch29_2_3_l1_b_q10": [
    {
      "id": "ch29_2_3_l1_b_q10_sol1",
      "title": "解法一：连 $AD$（拆直角减同弧角）",
      "exampleTitle": "$C$、$D$ 是直径 $AB$ 两侧的点，若 $\\angle ABC=26^{\\circ}$，求 $\\angle D$",
      "exampleFormula": "已知 $AB$ 是直径，$\\angle ABC=26^{\\circ}$，求 $\\angle BDC$ 的度数",
      "totalDuration": 13.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "连 $AD$ 造直角",
          "tStart": 0.0,
          "tEnd": 6.0,
          "explanation": "连接 $AD$，使直径 $AB$ 对着圆周角 $\\angle ADB$，立刻得到 $\\angle ADB=90^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "同弧移角再相减",
          "tStart": 6.0,
          "tEnd": 13.5,
          "explanation": "由同弧 $\\overset{\\frown}{AC}$ 所对圆周角相等得 $\\angle ADC=\\angle ABC=26^{\\circ}$，再从 $90^{\\circ}$ 中减去得 $\\angle BDC=64^{\\circ}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "b10_s1_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 连 AD 出直角",
          "tokens": [
            {
              "id": "b10_s1_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "连接 $AD$．∵ $AB$ 是 $\\odot O$ 的直径，"
            },
            {
              "id": "b10_s1_t2",
              "appearAt": 2.2,
              "dur": 1.0,
              "math": "∴ $\\angle ADB = 90^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "b10_s1_r2",
          "appearAt": 6.3,
          "stepBadge": "步骤 2 · 同弧圆周角",
          "tokens": [
            {
              "id": "b10_s1_t3",
              "appearAt": 6.4,
              "dur": 1.1,
              "math": "∵ $\\angle ADC$ 与 $\\angle ABC$ 同对 $\\overset{\\frown}{AC}$，"
            },
            {
              "id": "b10_s1_t4",
              "appearAt": 8.2,
              "dur": 1.0,
              "math": "∴ $\\angle ADC = \\angle ABC = 26^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "b10_s1_r3",
          "appearAt": 10.3,
          "stepBadge": "结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "b10_s1_t5",
              "appearAt": 10.4,
              "dur": 1.1,
              "math": "∴ $\\angle BDC = \\angle ADB - \\angle ADC = 90^{\\circ} - 26^{\\circ} = 64^{\\circ}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "b10_s1_sp1",
          "title": "思路：把目标角放进直径直角中",
          "showStart": 0.4,
          "showEnd": 13.5,
          "tokens": [
            {
              "id": "b10_s1_sp1_t1",
              "appearAt": 2.0,
              "dur": 0.9,
              "math": "连 $AD \\Rightarrow \\angle ADB = 90^{\\circ}$"
            },
            {
              "id": "b10_s1_sp1_t2",
              "appearAt": 8.0,
              "dur": 0.9,
              "math": "$\\overset{\\frown}{AC} \\Rightarrow \\angle ADC = 26^{\\circ}$"
            }
          ],
          "note": "上方可切换「解法二」，对比连 $AD$ 与连 $AC$ 两种经典辅助线。"
        }
      ],
      "diagramOverlay": {
        "title": "解法一：连 $AD$ 原图联动",
        "caption": "虚线连接 $AD$，直径直角减去同弧角得解",
        "imageSrc": "assets/images/ch29_2_3_l1_b_q10_img1.png",
        "strokes": [
          {
            "kind": "dashed",
            "x1": 0.14,
            "y1": 0.42,
            "x2": 0.56,
            "y2": 0.84,
            "color": "#E11D48",
            "width": 7,
            "appearAt": 0.5,
            "dur": 0.8
          },
          {
            "kind": "label",
            "x": 0.78,
            "y": 0.28,
            "text": "$26^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 6.4,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.41,
            "y": 0.7,
            "text": "$26^{\\circ}$",
            "color": "#D97706",
            "appearAt": 8.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.64,
            "y": 0.62,
            "text": "$64^{\\circ}$",
            "color": "#059669",
            "appearAt": 10.8,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "b10_s1_t2",
          "tStart": 2.2,
          "tEnd": 5.9,
          "color": "rose"
        },
        {
          "tokenId": "b10_s1_t4",
          "tStart": 8.2,
          "tEnd": 10.2,
          "color": "amber"
        },
        {
          "tokenId": "b10_s1_t5",
          "tStart": 10.4,
          "tEnd": 13.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.0,
          "text": "解法一：连接 $AD$，让直径 $AB$ 对出直角 $\\angle ADB = 90^{\\circ}$。",
          "focusToken": "b10_s1_t2"
        },
        {
          "tStart": 6.0,
          "tEnd": 13.5,
          "text": "再由同弧 $\\overset{\\frown}{AC}$ 得 $\\angle ADC = 26^{\\circ}$，用 $90^{\\circ} - 26^{\\circ}$ 即得 $\\angle BDC = 64^{\\circ}$。",
          "focusToken": "b10_s1_t5"
        }
      ]
    },
    {
      "id": "ch29_2_3_l1_b_q10_sol2",
      "title": "解法二：连 $AC$（先互余再同弧转移）",
      "exampleTitle": "$C$、$D$ 是直径 $AB$ 两侧的点，若 $\\angle ABC=26^{\\circ}$，求 $\\angle D$",
      "exampleFormula": "已知 $AB$ 是直径，$\\angle ABC=26^{\\circ}$，求 $\\angle BDC$ 的度数",
      "totalDuration": 12.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "连 $AC$ 互余求 $\\angle BAC$",
          "tStart": 0.0,
          "tEnd": 6.5,
          "explanation": "连接 $AC$，由直径 $AB$ 得 $\\angle ACB=90^{\\circ}$，在 $\\mathrm{Rt}\\triangle ABC$ 中立刻求出 $\\angle BAC=64^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "同弧 $\\overset{\\frown}{BC}$ 转移得解",
          "tStart": 6.5,
          "tEnd": 12.5,
          "explanation": "观察 $\\angle BDC$ 与 $\\angle BAC$ 都对着 $\\overset{\\frown}{BC}$，由同弧所对圆周角相等直出 $\\angle BDC=64^{\\circ}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "b10_s2_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 连 AC 出直角",
          "tokens": [
            {
              "id": "b10_s2_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "连接 $AC$．∵ $AB$ 是 $\\odot O$ 的直径，∴ $\\angle ACB = 90^{\\circ}$．"
            },
            {
              "id": "b10_s2_t2",
              "appearAt": 2.6,
              "dur": 1.1,
              "math": "∴ $\\angle BAC = 90^{\\circ} - \\angle ABC = 90^{\\circ} - 26^{\\circ} = 64^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "b10_s2_r2",
          "appearAt": 6.8,
          "stepBadge": "结论 · 同弧转移",
          "isConclusion": true,
          "tokens": [
            {
              "id": "b10_s2_t3",
              "appearAt": 6.9,
              "dur": 1.1,
              "math": "∵ $\\angle BDC$ 与 $\\angle BAC$ 同对 $\\overset{\\frown}{BC}$，"
            },
            {
              "id": "b10_s2_t4",
              "appearAt": 8.8,
              "dur": 1.0,
              "math": "∴ $\\angle BDC = \\angle BAC = 64^{\\circ}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "b10_s2_sp1",
          "title": "思路：先构造 $\\mathrm{Rt}\\triangle ABC$",
          "showStart": 0.4,
          "showEnd": 12.5,
          "tokens": [
            {
              "id": "b10_s2_sp1_t1",
              "appearAt": 2.6,
              "dur": 0.9,
              "math": "连 $AC \\Rightarrow \\angle ACB = 90^{\\circ} \\Rightarrow \\angle BAC = 64^{\\circ}$"
            },
            {
              "id": "b10_s2_sp1_t2",
              "appearAt": 8.5,
              "dur": 0.9,
              "math": "$\\overset{\\frown}{BC} \\Rightarrow \\angle BDC = \\angle BAC = 64^{\\circ}$"
            }
          ],
          "note": "「见直径连弦造直角」有两种连法，哪边条件集中就先连哪边！"
        }
      ],
      "diagramOverlay": {
        "title": "解法二：连 $AC$ 原图联动",
        "caption": "虚线连接 $AC$，先求 $\\angle BAC$ 再由同弧 $\\overset{\\frown}{BC}$ 转移",
        "imageSrc": "assets/images/ch29_2_3_l1_b_q10_img1.png",
        "strokes": [
          {
            "kind": "dashed",
            "x1": 0.14,
            "y1": 0.42,
            "x2": 0.28,
            "y2": 0.16,
            "color": "#E11D48",
            "width": 7,
            "appearAt": 0.5,
            "dur": 0.8
          },
          {
            "kind": "label",
            "x": 0.28,
            "y": 0.19,
            "text": "$90^{\\circ}$",
            "color": "#E11D48",
            "appearAt": 1.6,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.8,
            "y": 0.29,
            "text": "$26^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 2.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.26,
            "y": 0.38,
            "text": "$64^{\\circ}$",
            "color": "#D97706",
            "appearAt": 3.8,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.6,
            "y": 0.64,
            "text": "$64^{\\circ}$",
            "color": "#059669",
            "appearAt": 8.9,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "b10_s2_t2",
          "tStart": 2.6,
          "tEnd": 6.4,
          "color": "amber"
        },
        {
          "tokenId": "b10_s2_t4",
          "tStart": 8.8,
          "tEnd": 12.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.5,
          "text": "解法二：直接连接 $AC$，利用直径得 $\\angle ACB = 90^{\\circ}$，立刻算出 $\\angle BAC = 64^{\\circ}$。",
          "focusToken": "b10_s2_t2"
        },
        {
          "tStart": 6.5,
          "tEnd": 12.5,
          "text": "最后看 $\\overset{\\frown}{BC}$：同弧所对的圆周角相等，直接搬运得 $\\angle BDC = 64^{\\circ}$。",
          "focusToken": "b10_s2_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l1_g_q6": [
    {
      "id": "ch29_2_3_l1_g_q6_sol1",
      "title": "解法一：直径直角 + 平行线同位角",
      "exampleTitle": "$AB$ 是直径，$OD\\parallel AC$，$\\angle ABC=70^{\\circ}$，求 $\\angle AOD$",
      "exampleFormula": "已知 $AB$ 是直径，$OD\\parallel AC$，$\\angle ABC=70^{\\circ}$，求 $\\angle AOD$",
      "totalDuration": 11.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "直径直角求 $\\angle A$",
          "tStart": 0.0,
          "tEnd": 6.0,
          "explanation": "由直径 $AB$ 得 $\\angle ACB=90^{\\circ}$，在 $\\mathrm{Rt}\\triangle ABC$ 中互余得 $\\angle A=90^{\\circ}-70^{\\circ}=20^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "平行线转角得解",
          "tStart": 6.0,
          "tEnd": 11.5,
          "explanation": "由 $OD\\parallel AC$，两直线平行同位角相等（或内错角相等），直接得 $\\angle AOD=\\angle A=20^{\\circ}$，选 D。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l1g6_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 直径出直角",
          "tokens": [
            {
              "id": "l1g6_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "∵ $AB$ 是 $\\odot O$ 的直径，∴ $\\angle ACB = 90^{\\circ}$．"
            },
            {
              "id": "l1g6_t2",
              "appearAt": 2.5,
              "dur": 1.1,
              "math": "∴ $\\angle A = 90^{\\circ} - \\angle ABC = 90^{\\circ} - 70^{\\circ} = 20^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l1g6_r2",
          "appearAt": 6.3,
          "stepBadge": "结论 · 选 D",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l1g6_t3",
              "appearAt": 6.4,
              "dur": 1.0,
              "math": "∵ $OD \\parallel AC$，"
            },
            {
              "id": "l1g6_t4",
              "appearAt": 8.0,
              "dur": 1.1,
              "math": "∴ $\\angle AOD = \\angle A = 20^{\\circ}$（选 D）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l1g6_sp1",
          "title": "双条件联动：直径 + 平行线",
          "showStart": 0.4,
          "showEnd": 11.5,
          "tokens": [
            {
              "id": "l1g6_sp1_t1",
              "appearAt": 2.5,
              "dur": 0.9,
              "math": "直径 $AB \\Rightarrow \\angle ACB = 90^{\\circ} \\Rightarrow \\angle A = 20^{\\circ}$"
            },
            {
              "id": "l1g6_sp1_t2",
              "appearAt": 8.0,
              "dur": 0.9,
              "math": "$OD \\parallel AC \\Rightarrow \\angle AOD = \\angle A = 20^{\\circ}$"
            }
          ],
          "note": "圆中出现平行线时，通常用「同位角/内错角相等」或「平行弦夹等弧」来导角。"
        }
      ],
      "diagramOverlay": {
        "title": "原图导角标注",
        "caption": "直角、$\\angle A$ 与平行同位角依次亮起",
        "imageSrc": "assets/images/ch29_2_3_l1_g_q6_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.8,
            "y": 0.24,
            "text": "$90^{\\circ}$",
            "color": "#E11D48",
            "appearAt": 1.6,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.78,
            "y": 0.46,
            "text": "$70^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 2.6,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.32,
            "y": 0.34,
            "text": "$20^{\\circ}$",
            "color": "#D97706",
            "appearAt": 3.8,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.36,
            "y": 0.68,
            "text": "$20^{\\circ}$",
            "color": "#059669",
            "appearAt": 8.2,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l1g6_t2",
          "tStart": 2.5,
          "tEnd": 5.9,
          "color": "amber"
        },
        {
          "tokenId": "l1g6_t4",
          "tStart": 8.0,
          "tEnd": 11.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.0,
          "text": "先用直径 $AB$ 得出 $\\angle ACB = 90^{\\circ}$，再在直角三角形中互余求出 $\\angle A = 20^{\\circ}$。",
          "focusToken": "l1g6_t2"
        },
        {
          "tStart": 6.0,
          "tEnd": 11.5,
          "text": "因为 $OD\\parallel AC$，由两直线平行同位角相等，立刻得 $\\angle AOD = \\angle A = 20^{\\circ}$，选 D。",
          "focusToken": "l1g6_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l1_b_q7": [
    {
      "id": "ch29_2_3_l1_b_q7_sol1",
      "title": "解法一：90° 圆周角判定半圆（逆定理）",
      "exampleTitle": "利用直角三角尺检查半圆形零件是否合格，判断四个选项中的合格零件",
      "exampleFormula": "根据「$90^{\\circ}$ 的圆周角所对的弦是直径」逐项排查半圆形零件",
      "totalDuration": 12.0,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "明确检验核心依据",
          "tStart": 0.0,
          "tEnd": 5.5,
          "explanation": "判断一个圆弧零件是否为标准半圆，只需检验其底边是否为直径；依据「$90^{\\circ}$ 的圆周角所对的弦是直径」，直角顶点必须恰好落在圆弧上，且两直角边恰好经过底边两端点。"
        },
        {
          "step": 2,
          "name": "逐项排除锁定 C",
          "tStart": 5.5,
          "tEnd": 12.0,
          "explanation": "A、B 中直角顶点未落在圆弧上（或未对准底边两端点），D 中两直角边未同时过端点；只有 C 中 $90^{\\circ}$ 角的顶点在弧上且两边过直径两端点，故选 C。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l1b7_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 判定依据",
          "tokens": [
            {
              "id": "l1b7_t1",
              "appearAt": 0.4,
              "dur": 1.2,
              "math": "核心定理：$90^{\\circ}$ 的圆周角所对的弦是直径．"
            }
          ]
        },
        {
          "rowId": "l1b7_r2",
          "appearAt": 2.6,
          "stepBadge": "步骤 1 · 两项必须同时满足",
          "tokens": [
            {
              "id": "l1b7_t2",
              "appearAt": 2.7,
              "dur": 1.2,
              "math": "① 直角顶点在圆弧上；② 两条直角边恰好经过底边两端点．"
            }
          ]
        },
        {
          "rowId": "l1b7_r3",
          "appearAt": 5.8,
          "stepBadge": "步骤 2 · 逐项比对",
          "tokens": [
            {
              "id": "l1b7_t3",
              "appearAt": 5.9,
              "dur": 1.1,
              "math": "A、B、D 均未同时满足「顶点在弧上 + 两边过端点」，"
            }
          ]
        },
        {
          "rowId": "l1b7_r4",
          "appearAt": 8.8,
          "stepBadge": "结论 · 选 C",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l1b7_t4",
              "appearAt": 8.9,
              "dur": 1.1,
              "math": "只有 C 满足 $90^{\\circ}$ 圆周角对着底边，故合格零件为 C．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l1b7_sp1",
          "title": "圆周角定义双要件",
          "showStart": 0.4,
          "showEnd": 12.0,
          "tokens": [
            {
              "id": "l1b7_sp1_t1",
              "appearAt": 1.0,
              "dur": 0.9,
              "math": "条件 1：直角顶点必须在圆上"
            },
            {
              "id": "l1b7_sp1_t2",
              "appearAt": 3.2,
              "dur": 0.9,
              "math": "条件 2：两边必须是弦（过两端点）"
            }
          ],
          "note": "检验半圆时，直角三角尺的直角顶点贴紧圆弧、两条直角边卡住两端点才算合格。"
        }
      ],
      "diagramOverlay": {
        "title": "合格零件（选项 C）检验示意",
        "caption": "选项 C 恰好满足直角顶点在圆弧上且两直角边过底边两端点",
        "imageSrc": "assets/images/ch29_2_3_l1_b_q7_img3.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.5,
            "y": 0.22,
            "text": "直角顶点在弧上",
            "color": "#059669",
            "appearAt": 2.8,
            "dur": 0.4
          },
          {
            "kind": "label",
            "x": 0.5,
            "y": 0.86,
            "text": "底边即直径 ✓",
            "color": "#0071E3",
            "appearAt": 8.9,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l1b7_t2",
          "tStart": 2.7,
          "tEnd": 5.4,
          "color": "amber"
        },
        {
          "tokenId": "l1b7_t4",
          "tStart": 8.9,
          "tEnd": 12.0,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 5.5,
          "text": "用直角尺验半圆的依据是「$90^{\\circ}$ 的圆周角所对的弦是直径」，必须同时满足顶点在弧上、两边过端点。",
          "focusToken": "l1b7_t2"
        },
        {
          "tStart": 5.5,
          "tEnd": 12.0,
          "text": "对比四个选项，只有 C 完美贴合圆周角定义，所以合格的是选项 C。",
          "focusToken": "l1b7_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l1_b_q11": [
    {
      "id": "ch29_2_3_l1_b_q11_sol1",
      "title": "解法一：90° 圆周角定直径 + 勾股定理",
      "exampleTitle": "破损圆形镜面用直角尺测得 $AB=8\\,\\mathrm{cm}$，$BC=6\\,\\mathrm{cm}$，求镜面半径",
      "exampleFormula": "已知 $\\angle ABC=90^{\\circ}$，$AB=8\\,\\mathrm{cm}$，$BC=6\\,\\mathrm{cm}$，求圆的半径",
      "totalDuration": 12.0,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "连 $AC$ 定直径",
          "tStart": 0.0,
          "tEnd": 5.5,
          "explanation": "连接 $AC$，因为 $\\angle ABC=90^{\\circ}$ 且顶点 $B$ 在圆周上，由「$90^{\\circ}$ 的圆周角所对的弦是直径」可知 $AC$ 就是镜面直径。"
        },
        {
          "step": 2,
          "name": "勾股求直径再取半",
          "tStart": 5.5,
          "tEnd": 12.0,
          "explanation": "在 $\\mathrm{Rt}\\triangle ABC$ 中，由勾股数 $6,8,10$ 得直径 $AC=10\\,\\mathrm{cm}$，除以 $2$ 得半径为 $5\\,\\mathrm{cm}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "b11_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 连 AC 定直径",
          "tokens": [
            {
              "id": "b11_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "连接 $AC$．∵ $\\angle ABC = 90^{\\circ}$ 是圆周角，"
            },
            {
              "id": "b11_t2",
              "appearAt": 2.2,
              "dur": 1.0,
              "math": "∴ $AC$ 是圆形镜面的直径．"
            }
          ]
        },
        {
          "rowId": "b11_r2",
          "appearAt": 5.8,
          "stepBadge": "步骤 2 · 勾股求直径",
          "tokens": [
            {
              "id": "b11_t3",
              "appearAt": 5.9,
              "dur": 1.2,
              "math": "在 $\\mathrm{Rt}\\triangle ABC$ 中，$AC = \\sqrt{AB^{2} + BC^{2}} = \\sqrt{8^{2} + 6^{2}} = 10\\,\\mathrm{cm}$．"
            }
          ]
        },
        {
          "rowId": "b11_r3",
          "appearAt": 9.2,
          "stepBadge": "结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "b11_t4",
              "appearAt": 9.3,
              "dur": 1.0,
              "math": "∴ 圆形镜面的半径为 $\\frac{10}{2} = 5\\,\\mathrm{cm}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "b11_sp1",
          "title": "避坑提醒：问的是半径不是直径",
          "showStart": 0.4,
          "showEnd": 12.0,
          "tokens": [
            {
              "id": "b11_sp1_t1",
              "appearAt": 2.0,
              "dur": 0.9,
              "math": "$\\angle B = 90^{\\circ} \\Rightarrow AC$ 为直径"
            },
            {
              "id": "b11_sp1_t2",
              "appearAt": 6.4,
              "dur": 0.9,
              "math": "$AC = 10 \\Rightarrow r = 5\\,\\mathrm{cm}$"
            }
          ],
          "note": "算出斜边 $AC = 10$ 只是直径，最后一定要看清题目问的是「半径」并除以 $2$！"
        }
      ],
      "diagramOverlay": {
        "title": "原图连直径与勾股标注",
        "caption": "连接 $AC$ 即得直径，直角边 $6,8$ 对应斜边 $10$",
        "imageSrc": "assets/images/ch29_2_3_l1_b_q11_img1.jpeg",
        "strokes": [
          {
            "kind": "label",
            "x": 0.3,
            "y": 0.35,
            "text": "$AB=8$",
            "color": "#0071E3",
            "appearAt": 5.8,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.72,
            "y": 0.35,
            "text": "$BC=6$",
            "color": "#D97706",
            "appearAt": 6.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.5,
            "y": 0.72,
            "text": "直径 $AC=10 \\Rightarrow r=5$",
            "color": "#059669",
            "appearAt": 9.3,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "b11_t2",
          "tStart": 2.2,
          "tEnd": 5.4,
          "color": "rose"
        },
        {
          "tokenId": "b11_t4",
          "tStart": 9.3,
          "tEnd": 12.0,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 5.5,
          "text": "连接 $AC$：因为直角尺卡出的是 $90^{\\circ}$ 圆周角，所以它所对的弦 $AC$ 就是圆的直径。",
          "focusToken": "b11_t2"
        },
        {
          "tStart": 5.5,
          "tEnd": 12.0,
          "text": "由勾股数 $6,8,10$ 得直径 $AC = 10\\,\\mathrm{cm}$，别忘了除以 $2$，半径为 $5\\,\\mathrm{cm}$。",
          "focusToken": "b11_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l1_g_q7": [
    {
      "id": "ch29_2_3_l1_g_q7_sol1",
      "title": "解法一：四点共圆（构造辅助圆）",
      "exampleTitle": "四边形 $ABCD$ 中，$\\angle BAD=\\angle BCD=90^{\\circ}$，$\\angle BAC=40^{\\circ}$，求 $\\angle CBD$",
      "exampleFormula": "已知 $\\angle BAD=\\angle BCD=90^{\\circ}$，$\\angle BAC=40^{\\circ}$，求 $\\angle CBD$ 的度数",
      "totalDuration": 19.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "判定四点共圆",
          "tStart": 0.0,
          "tEnd": 6.5,
          "explanation": "四边形中若一组对角互补（本题均为 $90^{\\circ}$，和为 $180^{\\circ}$），则四个顶点共圆；进一步由「$90^{\\circ}$ 的圆周角所对的弦是直径」，可知 $BD$ 为直径、圆心在 $BD$ 的中点。"
        },
        {
          "step": 2,
          "name": "拆角求 $\\angle CAD$",
          "tStart": 6.5,
          "tEnd": 12.5,
          "explanation": "在顶点 $A$ 处，$\\angle BAD$ 被对角线 $AC$ 分成 $\\angle BAC$ 与 $\\angle CAD$ 两部分，利用余角关系即可求出 $\\angle CAD = 50^{\\circ}$。"
        },
        {
          "step": 3,
          "name": "同弧转化得解",
          "tStart": 12.5,
          "tEnd": 19.5,
          "explanation": "在外接圆中观察 $\\overset{\\frown}{CD}$，它同时对着圆周角 $\\angle CAD$ 与 $\\angle CBD$，由「同弧所对的圆周角相等」直接转移角度得 $\\angle CBD = 50^{\\circ}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "q7_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 对角互补",
          "tokens": [
            {
              "id": "q7_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "∵ $\\angle BAD = \\angle BCD = 90^{\\circ}$，"
            },
            {
              "id": "q7_t2",
              "appearAt": 1.8,
              "dur": 1.1,
              "math": "∴ $\\angle BAD + \\angle BCD = 180^{\\circ}$，"
            }
          ]
        },
        {
          "rowId": "q7_r2",
          "appearAt": 3.1,
          "stepBadge": "步骤 1 · 构造隐圆",
          "tokens": [
            {
              "id": "q7_t3",
              "appearAt": 3.2,
              "dur": 1.2,
              "math": "∴ $A, B, C, D$ 四点共圆"
            },
            {
              "id": "q7_t4",
              "appearAt": 4.5,
              "dur": 1.1,
              "math": "（$BD$ 为直径，圆心在 $BD$ 中点）．"
            }
          ]
        },
        {
          "rowId": "q7_r3",
          "appearAt": 6.8,
          "stepBadge": "步骤 2 · 互余求角",
          "tokens": [
            {
              "id": "q7_t5",
              "appearAt": 6.9,
              "dur": 1.0,
              "math": "又 ∵ $\\angle BAD = 90^{\\circ}$，$\\angle BAC = 40^{\\circ}$，"
            },
            {
              "id": "q7_t6",
              "appearAt": 8.6,
              "dur": 1.3,
              "math": "∴ $\\angle CAD = \\angle BAD - \\angle BAC = 90^{\\circ} - 40^{\\circ} = 50^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "q7_r4",
          "appearAt": 12.8,
          "stepBadge": "步骤 3 · 同弧圆周角",
          "tokens": [
            {
              "id": "q7_t7",
              "appearAt": 12.9,
              "dur": 1.1,
              "math": "∵ $\\angle CBD$ 与 $\\angle CAD$ 都是 $\\overset{\\frown}{CD}$ 所对的圆周角，"
            }
          ]
        },
        {
          "rowId": "q7_r5",
          "appearAt": 15.0,
          "stepBadge": "结论 · 选 C",
          "isConclusion": true,
          "tokens": [
            {
              "id": "q7_t8",
              "appearAt": 15.1,
              "dur": 1.2,
              "math": "∴ $\\angle CBD = \\angle CAD = 50^{\\circ}$（选 C）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "q7_sp1",
          "title": "知识点：四点共圆",
          "showStart": 0.4,
          "showEnd": 12.4,
          "tokens": [
            {
              "id": "q7_sp1_t1",
              "appearAt": 0.8,
              "dur": 0.9,
              "math": "条件：四边形对角互补"
            },
            {
              "id": "q7_sp1_t2",
              "appearAt": 2.0,
              "dur": 0.9,
              "math": "$\\angle BAD + \\angle BCD = 180^{\\circ}$"
            },
            {
              "id": "q7_sp1_t3",
              "appearAt": 4.2,
              "dur": 0.9,
              "math": "圆心在斜边 $BD$ 的中点"
            }
          ],
          "note": "见到「共斜边的双直角三角形」或「对角互补」，优先联想作辅助圆。"
        },
        {
          "id": "q7_sp2",
          "title": "导角定理：同弧圆周角",
          "showStart": 12.5,
          "showEnd": 19.5,
          "tokens": [
            {
              "id": "q7_sp2_t1",
              "appearAt": 12.8,
              "dur": 1.0,
              "math": "同弧所对的圆周角相等"
            },
            {
              "id": "q7_sp2_t2",
              "appearAt": 14.3,
              "dur": 0.9,
              "math": "$\\overset{\\frown}{CD} \\Rightarrow \\angle CAD = \\angle CBD = 50^{\\circ}$"
            }
          ],
          "note": "把角放到圆中，原本分散的角就能通过「同弧」直接搬运。"
        }
      ],
      "diagramOverlay": {
        "title": "原图辅助圆与导角标注",
        "caption": "辅助圆与导角弧线提取自备课板书原图坐标，随步骤同步绘出",
        "imageSrc": "assets/images/ch29_2_3_l1_g_q7_img1.png",
        "strokes": [
          {
            "kind": "circle",
            "cx": 0.4928,
            "cy": 0.4792,
            "rx": 0.4065,
            "ry": 0.3924,
            "color": "#E11D48",
            "width": 7,
            "appearAt": 3.1,
            "dur": 1.5
          },
          {
            "kind": "dot",
            "x": 0.4928,
            "y": 0.4792,
            "r": 12,
            "color": "#E11D48",
            "appearAt": 4.5,
            "dur": 0.4
          },
          {
            "kind": "label",
            "x": 0.68,
            "y": 0.56,
            "text": "$O$（中点）",
            "color": "#E11D48",
            "appearAt": 4.7,
            "dur": 0.4
          },
          {
            "kind": "pen",
            "points": [
              [
                0.278,
                0.21
              ],
              [
                0.328,
                0.232
              ],
              [
                0.338,
                0.218
              ]
            ],
            "color": "#0071E3",
            "width": 9,
            "appearAt": 7.0,
            "dur": 0.5
          },
          {
            "kind": "label",
            "x": 0.25,
            "y": 0.32,
            "text": "$40^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 7.4,
            "dur": 0.35
          },
          {
            "kind": "pen",
            "points": [
              [
                0.373,
                0.239
              ],
              [
                0.405,
                0.24
              ],
              [
                0.442,
                0.224
              ]
            ],
            "color": "#D97706",
            "width": 9,
            "appearAt": 9.2,
            "dur": 0.5
          },
          {
            "kind": "label",
            "x": 0.5,
            "y": 0.27,
            "text": "$50^{\\circ}$",
            "color": "#D97706",
            "appearAt": 9.6,
            "dur": 0.35
          },
          {
            "kind": "pen",
            "points": [
              [
                0.213,
                0.486
              ],
              [
                0.198,
                0.542
              ],
              [
                0.189,
                0.557
              ],
              [
                0.18,
                0.559
              ]
            ],
            "color": "#059669",
            "width": 9,
            "appearAt": 14.5,
            "dur": 0.6
          },
          {
            "kind": "label",
            "x": 0.24,
            "y": 0.58,
            "text": "$50^{\\circ}$",
            "color": "#059669",
            "appearAt": 15.0,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "q7_t2",
          "tStart": 1.8,
          "tEnd": 6.4,
          "color": "rose"
        },
        {
          "tokenId": "q7_t6",
          "tStart": 8.6,
          "tEnd": 12.4,
          "color": "amber"
        },
        {
          "tokenId": "q7_t8",
          "tStart": 15.1,
          "tEnd": 19.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 3.1,
          "text": "先看已知条件：四边形 $ABCD$ 中 $\\angle BAD = \\angle BCD = 90^{\\circ}$，一组对角相加正好等于 $180^{\\circ}$。",
          "focusToken": "q7_t2"
        },
        {
          "tStart": 3.1,
          "tEnd": 6.5,
          "text": "对角互补的四边形四点共圆！因为两个角都是 $90^{\\circ}$，所以 $BD$ 是直径，圆心 $O$ 就在 $BD$ 的中点。",
          "focusToken": "q7_t3"
        },
        {
          "tStart": 6.5,
          "tEnd": 12.5,
          "text": "再看顶点 $A$：整个 $\\angle BAD$ 是 $90^{\\circ}$，左边的 $\\angle BAC = 40^{\\circ}$，相减立刻得到 $\\angle CAD = 50^{\\circ}$。",
          "focusToken": "q7_t6"
        },
        {
          "tStart": 12.5,
          "tEnd": 19.5,
          "text": "最后在辅助圆里锁定 $\\overset{\\frown}{CD}$：同弧所对的圆周角相等，所以 $\\angle CBD = \\angle CAD = 50^{\\circ}$，答案选 C。",
          "focusToken": "q7_t8"
        }
      ]
    }
  ],
  "ch29_2_3_l2_g_q13": [
    {
      "id": "ch29_2_3_l2_g_q13_sol1",
      "title": "解法一：圆内接四边形性质 + 同弧导角",
      "exampleTitle": "四边形 $ABCD$ 内接于 $\\odot O$，点 $G$ 在 $DC$ 延长线上：（1）求证 $\\angle BAD=\\angle GCB$；（2）求 $\\angle CAD$",
      "exampleFormula": "（1）求证：$\\angle BAD=\\angle GCB$；（2）若 $\\angle DBA=80^{\\circ}$，$\\angle CDA=50^{\\circ}$，求 $\\angle CAD$",
      "totalDuration": 25.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书定理卡片将随两问推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "（1）对角互补",
          "tStart": 0.0,
          "tEnd": 6.5,
          "explanation": "由「圆内接四边形的对角互补」，先建立 $\\angle BAD$ 与公共桥梁角 $\\angle BCD$ 之和为 $180^{\\circ}$ 的等式。"
        },
        {
          "step": 2,
          "name": "（1）邻补角证相等",
          "tStart": 6.5,
          "tEnd": 13.0,
          "explanation": "因为点 $G$ 在 $DC$ 的延长线上，$\\angle GCB$ 与 $\\angle BCD$ 互为邻补角；由「同角的补角相等」立得 $\\angle BAD = \\angle GCB$（即圆内接四边形的外角等于内对角）。"
        },
        {
          "step": 3,
          "name": "（2）同弧转移 $80^{\\circ}$",
          "tStart": 13.0,
          "tEnd": 19.5,
          "explanation": "进入第（2）问求 $\\angle CAD$：先将已知的 $\\angle DBA = 80^{\\circ}$ 通过 $\\overset{\\frown}{AD}$ 转移到 $\\triangle ACD$ 内部，得 $\\angle DCA = 80^{\\circ}$。"
        },
        {
          "step": 4,
          "name": "（2）三角形内角和",
          "tStart": 19.5,
          "tEnd": 25.5,
          "explanation": "此时 $\\triangle ACD$ 中已知两个内角 $\\angle DCA = 80^{\\circ}$ 和 $\\angle CDA = 50^{\\circ}$，直接用内角和 $180^{\\circ}$ 相减即得 $\\angle CAD = 50^{\\circ}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "q13_r1",
          "appearAt": 0.3,
          "stepBadge": "第（1）问 · 对角互补",
          "tokens": [
            {
              "id": "q13_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "（1）证明：∵ 四边形 $ABCD$ 是 $\\odot O$ 的内接四边形，"
            },
            {
              "id": "q13_t2",
              "appearAt": 2.3,
              "dur": 1.2,
              "math": "∴ $\\angle BAD + \\angle BCD = 180^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "q13_r2",
          "appearAt": 6.8,
          "stepBadge": "第（1）问 · 邻补角定义",
          "tokens": [
            {
              "id": "q13_t3",
              "appearAt": 6.9,
              "dur": 1.1,
              "math": "∵ 点 $G$ 在 $DC$ 的延长线上，"
            },
            {
              "id": "q13_t4",
              "appearAt": 8.4,
              "dur": 1.1,
              "math": "∴ $\\angle GCB + \\angle BCD = 180^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "q13_r3",
          "appearAt": 10.3,
          "stepBadge": "第（1）问 · 结论",
          "tokens": [
            {
              "id": "q13_t5",
              "appearAt": 10.4,
              "dur": 1.2,
              "math": "∴ $\\angle BAD = \\angle GCB$（同角的补角相等）．"
            }
          ]
        },
        {
          "rowId": "q13_r4",
          "appearAt": 13.3,
          "stepBadge": "第（2）问 · 同弧圆周角",
          "tokens": [
            {
              "id": "q13_t6",
              "appearAt": 13.4,
              "dur": 1.2,
              "math": "（2）解：∵ $\\angle DCA$ 与 $\\angle DBA$ 都是 $\\overset{\\frown}{AD}$ 所对的圆周角，"
            },
            {
              "id": "q13_t7",
              "appearAt": 15.6,
              "dur": 1.1,
              "math": "∴ $\\angle DCA = \\angle DBA = 80^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "q13_r5",
          "appearAt": 19.8,
          "stepBadge": "第（2）问 · 结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "q13_t8",
              "appearAt": 19.9,
              "dur": 1.2,
              "math": "在 $\\triangle ACD$ 中，$\\angle CAD = 180^{\\circ} - \\angle DCA - \\angle CDA$"
            },
            {
              "id": "q13_t9",
              "appearAt": 22.0,
              "dur": 1.1,
              "math": "$= 180^{\\circ} - 80^{\\circ} - 50^{\\circ} = 50^{\\circ}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "q13_sp1",
          "title": "第（1）问核心依据",
          "showStart": 0.4,
          "showEnd": 12.9,
          "tokens": [
            {
              "id": "q13_sp1_t1",
              "appearAt": 0.8,
              "dur": 0.9,
              "math": "① 圆内接四边形对角互补"
            },
            {
              "id": "q13_sp1_t2",
              "appearAt": 7.2,
              "dur": 0.9,
              "math": "② 邻补角定义"
            },
            {
              "id": "q13_sp1_t3",
              "appearAt": 10.2,
              "dur": 0.9,
              "math": "桥梁角：$\\angle BCD$"
            }
          ],
          "note": "重要推论：圆内接四边形的任意一个外角等于它的内对角。"
        },
        {
          "id": "q13_sp2",
          "title": "第（2）问导角思路",
          "showStart": 13.0,
          "showEnd": 25.5,
          "tokens": [
            {
              "id": "q13_sp2_t1",
              "appearAt": 13.5,
              "dur": 0.9,
              "math": "把已知角集中到 $\\triangle ACD$ 中"
            },
            {
              "id": "q13_sp2_t2",
              "appearAt": 15.8,
              "dur": 0.9,
              "math": "$\\angle DBA = 80^{\\circ} \\xrightarrow{\\overset{\\frown}{AD}} \\angle DCA = 80^{\\circ}$"
            }
          ],
          "note": "求三角形内角时，先用「同弧圆周角相等」把外部已知角搬进目标三角形。"
        }
      ],
      "diagramOverlay": {
        "title": "原图角度标记联动",
        "caption": "角弧位置提取自备课板书原图坐标，两问标注依次高亮",
        "imageSrc": "assets/images/ch29_2_3_l2_g_q13_img1.png",
        "strokes": [
          {
            "kind": "pen",
            "points": [
              [
                0.892,
                0.606
              ],
              [
                0.873,
                0.603
              ],
              [
                0.848,
                0.621
              ],
              [
                0.832,
                0.643
              ],
              [
                0.832,
                0.669
              ]
            ],
            "color": "#E11D48",
            "width": 11,
            "appearAt": 1.5,
            "dur": 0.6
          },
          {
            "kind": "pen",
            "points": [
              [
                0.458,
                0.311
              ],
              [
                0.486,
                0.321
              ],
              [
                0.522,
                0.312
              ],
              [
                0.568,
                0.286
              ],
              [
                0.588,
                0.259
              ]
            ],
            "color": "#059669",
            "width": 11,
            "appearAt": 2.5,
            "dur": 0.6
          },
          {
            "kind": "pen",
            "points": [
              [
                0.561,
                0.191
              ],
              [
                0.576,
                0.193
              ],
              [
                0.587,
                0.215
              ],
              [
                0.585,
                0.258
              ],
              [
                0.574,
                0.261
              ],
              [
                0.573,
                0.251
              ]
            ],
            "color": "#E11D48",
            "width": 11,
            "appearAt": 8.2,
            "dur": 0.6
          },
          {
            "kind": "pen",
            "points": [
              [
                0.756,
                0.396
              ],
              [
                0.796,
                0.425
              ],
              [
                0.82,
                0.431
              ],
              [
                0.825,
                0.425
              ]
            ],
            "color": "#0071E3",
            "width": 9,
            "appearAt": 13.8,
            "dur": 0.5
          },
          {
            "kind": "label",
            "x": 0.96,
            "y": 0.46,
            "text": "$80^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 14.2,
            "dur": 0.35
          },
          {
            "kind": "pen",
            "points": [
              [
                0.459,
                0.308
              ],
              [
                0.471,
                0.323
              ],
              [
                0.508,
                0.336
              ],
              [
                0.544,
                0.336
              ],
              [
                0.565,
                0.326
              ]
            ],
            "color": "#0071E3",
            "width": 9,
            "appearAt": 15.8,
            "dur": 0.5
          },
          {
            "kind": "label",
            "x": 0.5,
            "y": 0.42,
            "text": "$80^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 16.2,
            "dur": 0.35
          },
          {
            "kind": "pen",
            "points": [
              [
                0.219,
                0.564
              ],
              [
                0.242,
                0.582
              ],
              [
                0.254,
                0.607
              ],
              [
                0.259,
                0.653
              ],
              [
                0.248,
                0.66
              ]
            ],
            "color": "#D97706",
            "width": 9,
            "appearAt": 20.0,
            "dur": 0.5
          },
          {
            "kind": "label",
            "x": 0.32,
            "y": 0.61,
            "text": "$50^{\\circ}$",
            "color": "#D97706",
            "appearAt": 20.4,
            "dur": 0.35
          },
          {
            "kind": "pen",
            "points": [
              [
                0.838,
                0.598
              ],
              [
                0.812,
                0.608
              ],
              [
                0.798,
                0.643
              ]
            ],
            "color": "#059669",
            "width": 9,
            "appearAt": 22.0,
            "dur": 0.5
          },
          {
            "kind": "label",
            "x": 0.72,
            "y": 0.61,
            "text": "$50^{\\circ}$",
            "color": "#059669",
            "appearAt": 22.4,
            "dur": 0.35
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "q13_t2",
          "tStart": 2.3,
          "tEnd": 6.4,
          "color": "rose"
        },
        {
          "tokenId": "q13_t5",
          "tStart": 10.4,
          "tEnd": 12.9,
          "color": "teal"
        },
        {
          "tokenId": "q13_t7",
          "tStart": 15.6,
          "tEnd": 19.4,
          "color": "amber"
        },
        {
          "tokenId": "q13_t9",
          "tStart": 22.0,
          "tEnd": 25.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.5,
          "text": "先证第（1）问：四边形 $ABCD$ 内接于 $\\odot O$，根据圆内接四边形对角互补，立刻写出 $\\angle BAD + \\angle BCD = 180^{\\circ}$。",
          "focusToken": "q13_t2"
        },
        {
          "tStart": 6.5,
          "tEnd": 13.0,
          "text": "又因为点 $G$ 在 $DC$ 延长线上，$\\angle GCB$ 与 $\\angle BCD$ 互为邻补角，和也是 $180^{\\circ}$，所以同角的补角相等，得证 $\\angle BAD = \\angle GCB$。",
          "focusToken": "q13_t5"
        },
        {
          "tStart": 13.0,
          "tEnd": 19.5,
          "text": "再看第（2）问求 $\\angle CAD$：$\\angle DBA = 80^{\\circ}$ 和 $\\angle DCA$ 都对着 $\\overset{\\frown}{AD}$，由同弧圆周角相等得 $\\angle DCA = 80^{\\circ}$。",
          "focusToken": "q13_t7"
        },
        {
          "tStart": 19.5,
          "tEnd": 25.5,
          "text": "现在 $\\triangle ACD$ 中已有两个角 $80^{\\circ}$ 和 $50^{\\circ}$，用三角形内角和一减，即得 $\\angle CAD = 50^{\\circ}$。",
          "focusToken": "q13_t9"
        }
      ]
    }
  ],
  "ch29_2_3_l2_g_q4": [
    {
      "id": "ch29_2_3_l2_g_q4_sol1",
      "title": "解法一：等弧圆周角相等 + 对角互补",
      "exampleTitle": "四边形 $ABCD$ 内接于 $\\odot O$，$\\overset{\\frown}{AC}=\\overset{\\frown}{CD}$，$\\angle DBC=50^{\\circ}$，求 $\\angle ABC$",
      "exampleFormula": "已知 $\\overset{\\frown}{AC}=\\overset{\\frown}{CD}$，$\\angle DBC=50^{\\circ}$，求 $\\angle ABC$ 的度数",
      "totalDuration": 11.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "等弧转角求 $\\angle ADC$",
          "tStart": 0.0,
          "tEnd": 6.0,
          "explanation": "由「等弧所对的圆周角相等」，$\\overset{\\frown}{AC}=\\overset{\\frown}{CD}$ 分别对着 $\\angle ADC$ 和 $\\angle DBC$，故 $\\angle ADC=\\angle DBC=50^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "对角互补求 $\\angle ABC$",
          "tStart": 6.0,
          "tEnd": 11.5,
          "explanation": "四边形 $ABCD$ 内接于 $\\odot O$，对角 $\\angle ABC$ 与 $\\angle ADC$ 互补，故 $\\angle ABC=180^{\\circ}-50^{\\circ}=130^{\\circ}$，选 B。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l2g4_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 等弧圆周角",
          "tokens": [
            {
              "id": "l2g4_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "∵ $\\overset{\\frown}{AC} = \\overset{\\frown}{CD}$，$\\angle DBC = 50^{\\circ}$，"
            },
            {
              "id": "l2g4_t2",
              "appearAt": 2.2,
              "dur": 1.1,
              "math": "∴ $\\angle ADC = \\angle DBC = 50^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l2g4_r2",
          "appearAt": 6.3,
          "stepBadge": "结论 · 选 B",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l2g4_t3",
              "appearAt": 6.4,
              "dur": 1.1,
              "math": "∵ 四边形 $ABCD$ 内接于 $\\odot O$，"
            },
            {
              "id": "l2g4_t4",
              "appearAt": 8.2,
              "dur": 1.2,
              "math": "∴ $\\angle ABC = 180^{\\circ} - \\angle ADC = 180^{\\circ} - 50^{\\circ} = 130^{\\circ}$（选 B）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l2g4_sp1",
          "title": "双定理串烧",
          "showStart": 0.4,
          "showEnd": 11.5,
          "tokens": [
            {
              "id": "l2g4_sp1_t1",
              "appearAt": 2.0,
              "dur": 0.9,
              "math": "等弧 $\\overset{\\frown}{AC}=\\overset{\\frown}{CD} \\Rightarrow \\angle ADC = 50^{\\circ}$"
            },
            {
              "id": "l2g4_sp1_t2",
              "appearAt": 8.0,
              "dur": 0.9,
              "math": "对角互补 $\\Rightarrow \\angle ABC = 130^{\\circ}$"
            }
          ],
          "note": "见到等弧条件，先找两条弧各自所对的圆周角完成「搬角」。"
        }
      ],
      "diagramOverlay": {
        "title": "原图等弧导角标注",
        "caption": "等弧圆周角与互补对角依次标注",
        "imageSrc": "assets/images/ch29_2_3_l2_g_q4_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.68,
            "y": 0.72,
            "text": "$50^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 1.6,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.66,
            "y": 0.32,
            "text": "$50^{\\circ}$",
            "color": "#D97706",
            "appearAt": 2.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.38,
            "y": 0.72,
            "text": "$130^{\\circ}$",
            "color": "#059669",
            "appearAt": 8.4,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l2g4_t2",
          "tStart": 2.2,
          "tEnd": 5.9,
          "color": "amber"
        },
        {
          "tokenId": "l2g4_t4",
          "tStart": 8.2,
          "tEnd": 11.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.0,
          "text": "由 $\\overset{\\frown}{AC}=\\overset{\\frown}{CD}$，等弧所对圆周角相等，直接得到 $\\angle ADC = \\angle DBC = 50^{\\circ}$。",
          "focusToken": "l2g4_t2"
        },
        {
          "tStart": 6.0,
          "tEnd": 11.5,
          "text": "再利用圆内接四边形对角互补，$\\angle ABC = 180^{\\circ} - 50^{\\circ} = 130^{\\circ}$，选 B。",
          "focusToken": "l2g4_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l2_t_q3": [
    {
      "id": "ch29_2_3_l2_t_q3_sol1",
      "title": "解法一：对角互补 + 圆周角定理",
      "exampleTitle": "四边形 $ABCD$ 内接于 $\\odot O$，$\\angle ADC=122^{\\circ}$，求圆心角 $\\angle AOC$",
      "exampleFormula": "已知四边形 $ABCD$ 内接于 $\\odot O$，$\\angle ADC=122^{\\circ}$，求 $\\angle AOC$",
      "totalDuration": 11.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "对角互补求 $\\angle B$",
          "tStart": 0.0,
          "tEnd": 6.0,
          "explanation": "由圆内接四边形对角互补，先求出 $\\angle ADC$ 的对角 $\\angle B = 180^{\\circ} - 122^{\\circ} = 58^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "圆心角是圆周角 $2$ 倍",
          "tStart": 6.0,
          "tEnd": 11.5,
          "explanation": "圆心角 $\\angle AOC$ 与圆周角 $\\angle B$ 同对劣弧 $\\overset{\\frown}{AC}$，故 $\\angle AOC = 2\\angle B = 116^{\\circ}$，选 B。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l2t3_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 对角互补",
          "tokens": [
            {
              "id": "l2t3_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "∵ 四边形 $ABCD$ 内接于 $\\odot O$，$\\angle ADC = 122^{\\circ}$，"
            },
            {
              "id": "l2t3_t2",
              "appearAt": 2.3,
              "dur": 1.1,
              "math": "∴ $\\angle B = 180^{\\circ} - \\angle ADC = 180^{\\circ} - 122^{\\circ} = 58^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l2t3_r2",
          "appearAt": 6.3,
          "stepBadge": "结论 · 选 B",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l2t3_t3",
              "appearAt": 6.4,
              "dur": 1.1,
              "math": "∵ $\\angle AOC$ 与 $\\angle B$ 同对 $\\overset{\\frown}{AC}$，"
            },
            {
              "id": "l2t3_t4",
              "appearAt": 8.2,
              "dur": 1.1,
              "math": "∴ $\\angle AOC = 2\\angle B = 2 \\times 58^{\\circ} = 116^{\\circ}$（选 B）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l2t3_sp1",
          "title": "高频组合：圆内接四边形 + 圆心角",
          "showStart": 0.4,
          "showEnd": 11.5,
          "tokens": [
            {
              "id": "l2t3_sp1_t1",
              "appearAt": 2.3,
              "dur": 0.9,
              "math": "桥梁角：$\\angle B = 180^{\\circ} - 122^{\\circ} = 58^{\\circ}$"
            },
            {
              "id": "l2t3_sp1_t2",
              "appearAt": 8.2,
              "dur": 0.9,
              "math": "$\\angle AOC = 2\\angle B = 116^{\\circ}$"
            }
          ],
          "note": "求钝角圆周角对应的圆心角时，先求对角（锐角圆周角），再乘 $2$！"
        }
      ],
      "diagramOverlay": {
        "title": "原图圆周角与圆心角标注",
        "caption": "先由对角互补求 $\\angle B$，再翻倍得 $\\angle AOC$",
        "imageSrc": "assets/images/ch29_2_3_l2_t_q3_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.28,
            "y": 0.43,
            "text": "$122^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 1.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.78,
            "y": 0.8,
            "text": "$58^{\\circ}$",
            "color": "#D97706",
            "appearAt": 2.6,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.48,
            "y": 0.56,
            "text": "$116^{\\circ}$",
            "color": "#059669",
            "appearAt": 8.4,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l2t3_t2",
          "tStart": 2.3,
          "tEnd": 5.9,
          "color": "amber"
        },
        {
          "tokenId": "l2t3_t4",
          "tStart": 8.2,
          "tEnd": 11.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.0,
          "text": "由圆内接四边形对角互补，先用 $180^{\\circ} - 122^{\\circ}$ 求出对角 $\\angle B = 58^{\\circ}$。",
          "focusToken": "l2t3_t2"
        },
        {
          "tStart": 6.0,
          "tEnd": 11.5,
          "text": "圆心角 $\\angle AOC$ 与圆周角 $\\angle B$ 同对 $\\overset{\\frown}{AC}$，所以 $\\angle AOC = 2\\angle B = 116^{\\circ}$，选 B。",
          "focusToken": "l2t3_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l2_t_q4": [
    {
      "id": "ch29_2_3_l2_t_q4_sol1",
      "title": "解法一：优弧取点构造圆内接四边形",
      "exampleTitle": "点 $B$ 在劣弧 $\\overset{\\frown}{AC}$ 上，作射线 $AB$，$\\angle AOC=106^{\\circ}$，求外角 $\\angle CBD$",
      "exampleFormula": "已知 $\\angle AOC=106^{\\circ}$，求圆内接四边形外角 $\\angle CBD$",
      "totalDuration": 12.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "优弧取点 $E$ 求圆周角",
          "tStart": 0.0,
          "tEnd": 6.5,
          "explanation": "在优弧 $\\overset{\\frown}{AC}$ 上任取一点 $E$，连接 $AE, CE$，由圆周角定理得 $\\angle AEC = \\frac{1}{2}\\angle AOC = 53^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "外角等于内对角得解",
          "tStart": 6.5,
          "tEnd": 12.5,
          "explanation": "四边形 $ABCE$ 内接于 $\\odot O$，外角 $\\angle CBD$ 等于它的内对角 $\\angle AEC$，故 $\\angle CBD = 53^{\\circ}$，选 A。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l2t4_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 构造内接四边形",
          "tokens": [
            {
              "id": "l2t4_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "在优弧 $\\overset{\\frown}{AC}$ 上取一点 $E$，连接 $AE, CE$．"
            },
            {
              "id": "l2t4_t2",
              "appearAt": 2.5,
              "dur": 1.1,
              "math": "∴ $\\angle AEC = \\frac{1}{2}\\angle AOC = \\frac{1}{2} \\times 106^{\\circ} = 53^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l2t4_r2",
          "appearAt": 6.8,
          "stepBadge": "步骤 2 · 外角 = 内对角",
          "tokens": [
            {
              "id": "l2t4_t3",
              "appearAt": 6.9,
              "dur": 1.1,
              "math": "∵ 四边形 $ABCE$ 内接于 $\\odot O$，"
            },
            {
              "id": "l2t4_t4",
              "appearAt": 8.5,
              "dur": 1.1,
              "math": "∴ $\\angle AEC + \\angle ABC = 180^{\\circ}$，又 $\\angle CBD + \\angle ABC = 180^{\\circ}$，"
            }
          ]
        },
        {
          "rowId": "l2t4_r3",
          "appearAt": 10.4,
          "stepBadge": "结论 · 选 A",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l2t4_t5",
              "appearAt": 10.5,
              "dur": 1.0,
              "math": "∴ $\\angle CBD = \\angle AEC = 53^{\\circ}$（选 A）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l2t4_sp1",
          "title": "辅助线通法：无内接四边形就「补点」",
          "showStart": 0.4,
          "showEnd": 12.5,
          "tokens": [
            {
              "id": "l2t4_sp1_t1",
              "appearAt": 1.2,
              "dur": 0.9,
              "math": "优弧取点 $E \\Rightarrow \\angle E = \\frac{1}{2}\\angle AOC = 53^{\\circ}$"
            },
            {
              "id": "l2t4_sp1_t2",
              "appearAt": 9.8,
              "dur": 0.9,
              "math": "外角 $\\angle CBD = $ 内对角 $\\angle E = 53^{\\circ}$"
            }
          ],
          "note": "圆上只有三点 $A,B,C$ 时，在优弧上补第四点 $E$ 就能立刻套用圆内接四边形性质！"
        }
      ],
      "diagramOverlay": {
        "title": "原图优弧补点与导角标注",
        "caption": "在优弧上取点 $E$ 构造圆内接四边形 $ABCE$",
        "imageSrc": "assets/images/ch29_2_3_l2_t_q4_img1.jpeg",
        "strokes": [
          {
            "kind": "label",
            "x": 0.4,
            "y": 0.62,
            "text": "$106^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 1.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.32,
            "y": 0.21,
            "text": "$\\angle E=53^{\\circ}$",
            "color": "#D97706",
            "appearAt": 2.8,
            "dur": 0.4
          },
          {
            "kind": "label",
            "x": 0.72,
            "y": 0.78,
            "text": "$53^{\\circ}$",
            "color": "#059669",
            "appearAt": 10.6,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l2t4_t2",
          "tStart": 2.5,
          "tEnd": 6.4,
          "color": "amber"
        },
        {
          "tokenId": "l2t4_t5",
          "tStart": 10.5,
          "tEnd": 12.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.5,
          "text": "圆上只有三个点，我们先在优弧 $\\overset{\\frown}{AC}$ 上取点 $E$，连 $AE, CE$ 得圆周角 $\\angle AEC = 53^{\\circ}$。",
          "focusToken": "l2t4_t2"
        },
        {
          "tStart": 6.5,
          "tEnd": 12.5,
          "text": "此时 $ABCE$ 构成圆内接四边形，由「外角等于内对角」直接得 $\\angle CBD = \\angle AEC = 53^{\\circ}$，选 A。",
          "focusToken": "l2t4_t5"
        }
      ]
    }
  ],
  "ch29_2_3_l2_g_q9": [
    {
      "id": "ch29_2_3_l2_g_q9_sol1",
      "title": "解法一：直径直角 + 圆内接四边形互补",
      "exampleTitle": "$AB$ 是直径，$D$ 在 $\\overset{\\frown}{BC}$ 上，$\\angle ABC=20^{\\circ}$，求 $\\angle CDB$",
      "exampleFormula": "已知 $AB$ 是直径，$\\angle ABC=20^{\\circ}$，求 $\\angle CDB$ 的度数",
      "totalDuration": 11.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "直径直角求 $\\angle CAB$",
          "tStart": 0.0,
          "tEnd": 6.0,
          "explanation": "由直径 $AB$ 得 $\\angle ACB=90^{\\circ}$，在 $\\mathrm{Rt}\\triangle ABC$ 中互余得 $\\angle CAB = 90^{\\circ} - 20^{\\circ} = 70^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "对角互补求 $\\angle CDB$",
          "tStart": 6.0,
          "tEnd": 11.5,
          "explanation": "四边形 $ACDB$ 内接于 $\\odot O$，对角互补得 $\\angle CDB = 180^{\\circ} - 70^{\\circ} = 110^{\\circ}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l2g9_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 直径出直角",
          "tokens": [
            {
              "id": "l2g9_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "∵ $AB$ 是 $\\odot O$ 的直径，∴ $\\angle ACB = 90^{\\circ}$．"
            },
            {
              "id": "l2g9_t2",
              "appearAt": 2.5,
              "dur": 1.1,
              "math": "∴ $\\angle CAB = 90^{\\circ} - \\angle ABC = 90^{\\circ} - 20^{\\circ} = 70^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l2g9_r2",
          "appearAt": 6.3,
          "stepBadge": "结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l2g9_t3",
              "appearAt": 6.4,
              "dur": 1.1,
              "math": "∵ 四边形 $ACDB$ 内接于 $\\odot O$，"
            },
            {
              "id": "l2g9_t4",
              "appearAt": 8.2,
              "dur": 1.1,
              "math": "∴ $\\angle CDB = 180^{\\circ} - \\angle CAB = 180^{\\circ} - 70^{\\circ} = 110^{\\circ}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l2g9_sp1",
          "title": "直径 + 内接四边形经典链路",
          "showStart": 0.4,
          "showEnd": 11.5,
          "tokens": [
            {
              "id": "l2g9_sp1_t1",
              "appearAt": 2.5,
              "dur": 0.9,
              "math": "$\\angle ACB = 90^{\\circ} \\Rightarrow \\angle A = 70^{\\circ}$"
            },
            {
              "id": "l2g9_sp1_t2",
              "appearAt": 8.2,
              "dur": 0.9,
              "math": "$\\angle CDB = 180^{\\circ} - 70^{\\circ} = 110^{\\circ}$"
            }
          ],
          "note": "先用直径直角求锐角，再用内接四边形对角互补求钝角，两步直达！"
        }
      ],
      "diagramOverlay": {
        "title": "原图导角标注",
        "caption": "直角、$\\angle A$ 与互补角 $\\angle CDB$ 依次标注",
        "imageSrc": "assets/images/ch29_2_3_l2_g_q9_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.25,
            "y": 0.32,
            "text": "$90^{\\circ}$",
            "color": "#E11D48",
            "appearAt": 1.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.75,
            "y": 0.64,
            "text": "$20^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 2.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.22,
            "y": 0.54,
            "text": "$70^{\\circ}$",
            "color": "#D97706",
            "appearAt": 3.8,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.56,
            "y": 0.24,
            "text": "$110^{\\circ}$",
            "color": "#059669",
            "appearAt": 8.4,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l2g9_t2",
          "tStart": 2.5,
          "tEnd": 5.9,
          "color": "amber"
        },
        {
          "tokenId": "l2g9_t4",
          "tStart": 8.2,
          "tEnd": 11.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.0,
          "text": "由直径 $AB$ 得 $\\angle ACB = 90^{\\circ}$，再由互余关系算出 $\\angle CAB = 70^{\\circ}$。",
          "focusToken": "l2g9_t2"
        },
        {
          "tStart": 6.0,
          "tEnd": 11.5,
          "text": "因为四边形 $ACDB$ 内接于圆，对角互补，用 $180^{\\circ} - 70^{\\circ}$ 得 $\\angle CDB = 110^{\\circ}$。",
          "focusToken": "l2g9_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l2_g_q7": [
    {
      "id": "ch29_2_3_l2_g_q7_sol1",
      "title": "解法一：对角互补 + 直径直角作差",
      "exampleTitle": "四边形 $ABCD$ 内接于 $\\odot O$，$BE$ 是直径，$\\angle BAD=104^{\\circ}$，求 $\\angle DCE$",
      "exampleFormula": "已知 $BE$ 是直径，$\\angle BAD=104^{\\circ}$，求 $\\angle DCE$ 的度数",
      "totalDuration": 11.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "对角互补求 $\\angle BCD$",
          "tStart": 0.0,
          "tEnd": 5.5,
          "explanation": "四边形 $ABCD$ 内接于 $\\odot O$，由对角互补得 $\\angle BCD = 180^{\\circ} - 104^{\\circ} = 76^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "直径直角相减得解",
          "tStart": 5.5,
          "tEnd": 11.5,
          "explanation": "由直径 $BE$ 得 $\\angle BCE = 90^{\\circ}$，用直角减去 $\\angle BCD$ 立得 $\\angle DCE = 90^{\\circ} - 76^{\\circ} = 14^{\\circ}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l2g7_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 对角互补",
          "tokens": [
            {
              "id": "l2g7_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "∵ 四边形 $ABCD$ 内接于 $\\odot O$，$\\angle BAD = 104^{\\circ}$，"
            },
            {
              "id": "l2g7_t2",
              "appearAt": 2.2,
              "dur": 1.1,
              "math": "∴ $\\angle BCD = 180^{\\circ} - 104^{\\circ} = 76^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l2g7_r2",
          "appearAt": 5.8,
          "stepBadge": "步骤 2 · 直径出直角",
          "tokens": [
            {
              "id": "l2g7_t3",
              "appearAt": 5.9,
              "dur": 1.0,
              "math": "∵ $BE$ 是 $\\odot O$ 的直径，∴ $\\angle BCE = 90^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l2g7_r3",
          "appearAt": 8.3,
          "stepBadge": "结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l2g7_t4",
              "appearAt": 8.4,
              "dur": 1.1,
              "math": "∴ $\\angle DCE = \\angle BCE - \\angle BCD = 90^{\\circ} - 76^{\\circ} = 14^{\\circ}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l2g7_sp1",
          "title": "角的和差拆解",
          "showStart": 0.4,
          "showEnd": 11.5,
          "tokens": [
            {
              "id": "l2g7_sp1_t1",
              "appearAt": 2.2,
              "dur": 0.9,
              "math": "$\\angle BCD = 180^{\\circ} - 104^{\\circ} = 76^{\\circ}$"
            },
            {
              "id": "l2g7_sp1_t2",
              "appearAt": 8.4,
              "dur": 0.9,
              "math": "$\\angle DCE = 90^{\\circ} - 76^{\\circ} = 14^{\\circ}$"
            }
          ],
          "note": "直径 $BE$ 给出了大角 $\\angle BCE = 90^{\\circ}$，内接四边形给出了部分角 $\\angle BCD = 76^{\\circ}$。"
        }
      ],
      "diagramOverlay": {
        "title": "原图导角标注",
        "caption": "对角互补与直径直角依次标注",
        "imageSrc": "assets/images/ch29_2_3_l2_g_q7_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.28,
            "y": 0.26,
            "text": "$104^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 1.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.68,
            "y": 0.64,
            "text": "$76^{\\circ}$",
            "color": "#D97706",
            "appearAt": 2.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.88,
            "y": 0.48,
            "text": "$14^{\\circ}$",
            "color": "#059669",
            "appearAt": 8.6,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l2g7_t2",
          "tStart": 2.2,
          "tEnd": 5.4,
          "color": "amber"
        },
        {
          "tokenId": "l2g7_t4",
          "tStart": 8.4,
          "tEnd": 11.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 5.5,
          "text": "先用圆内接四边形对角互补，求出 $\\angle BCD = 180^{\\circ} - 104^{\\circ} = 76^{\\circ}$。",
          "focusToken": "l2g7_t2"
        },
        {
          "tStart": 5.5,
          "tEnd": 11.5,
          "text": "再由直径 $BE$ 得 $\\angle BCE = 90^{\\circ}$，两角一减立得 $\\angle DCE = 14^{\\circ}$。",
          "focusToken": "l2g7_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l2_t_q7": [
    {
      "id": "ch29_2_3_l2_t_q7_sol1",
      "title": "解法一：连 $BC$ 造直角 + 对角互补",
      "exampleTitle": "以 $AB$ 为直径的半圆上，$\\angle CAB=20^{\\circ}$，求 $\\angle D$",
      "exampleFormula": "已知 $AB$ 是直径，$\\angle CAB=20^{\\circ}$，求 $\\angle ADC$ 的度数",
      "totalDuration": 12.0,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "连 $BC$ 出直角求 $\\angle B$",
          "tStart": 0.0,
          "tEnd": 6.5,
          "explanation": "连接 $BC$，把半圆补成直角三角形 $\\mathrm{Rt}\\triangle ABC$ 与圆内接四边形 $ABCD$；由直径得 $\\angle ACB=90^{\\circ}$，故 $\\angle ABC=70^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "对角互补求 $\\angle D$",
          "tStart": 6.5,
          "tEnd": 12.0,
          "explanation": "四边形 $ABCD$ 内接于 $\\odot O$，对角互补得 $\\angle D = 180^{\\circ} - 70^{\\circ} = 110^{\\circ}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l2t7_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 连 BC 出直角",
          "tokens": [
            {
              "id": "l2t7_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "连接 $BC$．∵ $AB$ 为 $\\odot O$ 的直径，∴ $\\angle ACB = 90^{\\circ}$．"
            },
            {
              "id": "l2t7_t2",
              "appearAt": 2.6,
              "dur": 1.1,
              "math": "∴ $\\angle ABC = 90^{\\circ} - \\angle CAB = 90^{\\circ} - 20^{\\circ} = 70^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l2t7_r2",
          "appearAt": 6.8,
          "stepBadge": "结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l2t7_t3",
              "appearAt": 6.9,
              "dur": 1.1,
              "math": "∵ 四边形 $ABCD$ 内接于 $\\odot O$，"
            },
            {
              "id": "l2t7_t4",
              "appearAt": 8.6,
              "dur": 1.1,
              "math": "∴ $\\angle D = 180^{\\circ} - \\angle ABC = 180^{\\circ} - 70^{\\circ} = 110^{\\circ}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l2t7_sp1",
          "title": "一箭双雕辅助线：连 $BC$",
          "showStart": 0.4,
          "showEnd": 12.0,
          "tokens": [
            {
              "id": "l2t7_sp1_t1",
              "appearAt": 1.5,
              "dur": 0.9,
              "math": "连 $BC$ 同时造出：$\\mathrm{Rt}\\triangle ABC$ + 内接四边形 $ABCD$"
            },
            {
              "id": "l2t7_sp1_t2",
              "appearAt": 8.6,
              "dur": 0.9,
              "math": "$\\angle D = 180^{\\circ} - 70^{\\circ} = 110^{\\circ}$"
            }
          ],
          "note": "半圆中见直径缺弦，连弦 $BC$ 既出直径直角又出圆内接四边形！"
        }
      ],
      "diagramOverlay": {
        "title": "原图连弦 $BC$ 与导角标注",
        "caption": "虚线弦 $BC$ 提取自备课板书原图坐标",
        "imageSrc": "assets/images/ch29_2_3_l2_t_q7_img1.png",
        "strokes": [
          {
            "kind": "dashed",
            "x1": 0.817,
            "y1": 0.339,
            "x2": 0.938,
            "y2": 0.824,
            "color": "#E11D48",
            "width": 7,
            "appearAt": 0.5,
            "dur": 0.8
          },
          {
            "kind": "label",
            "x": 0.32,
            "y": 0.72,
            "text": "$20^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 1.6,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.76,
            "y": 0.44,
            "text": "$90^{\\circ}$",
            "color": "#E11D48",
            "appearAt": 2.0,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.8,
            "y": 0.74,
            "text": "$70^{\\circ}$",
            "color": "#D97706",
            "appearAt": 3.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.43,
            "y": 0.31,
            "text": "$110^{\\circ}$",
            "color": "#059669",
            "appearAt": 8.8,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l2t7_t2",
          "tStart": 2.6,
          "tEnd": 6.4,
          "color": "amber"
        },
        {
          "tokenId": "l2t7_t4",
          "tStart": 8.6,
          "tEnd": 12.0,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 6.5,
          "text": "先连接 $BC$：直径所对的圆周角 $\\angle ACB = 90^{\\circ}$，立刻算出 $\\angle ABC = 70^{\\circ}$。",
          "focusToken": "l2t7_t2"
        },
        {
          "tStart": 6.5,
          "tEnd": 12.0,
          "text": "同时 $ABCD$ 成了圆内接四边形，对角互补得 $\\angle D = 180^{\\circ} - 70^{\\circ} = 110^{\\circ}$。",
          "focusToken": "l2t7_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l2_t_q1": [
    {
      "id": "ch29_2_3_l2_t_q1_sol1",
      "title": "解法一：平行同旁内角 + 圆内接四边形互补",
      "exampleTitle": "在 $\\odot O$ 中，$AB\\parallel CD$，$\\angle BCD=100^{\\circ}$，求 $\\angle AEC$",
      "exampleFormula": "已知 $AB\\parallel CD$，$\\angle BCD=100^{\\circ}$，求 $\\angle AEC$ 的度数",
      "totalDuration": 11.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "平行求同旁内角 $\\angle ABC$",
          "tStart": 0.0,
          "tEnd": 5.5,
          "explanation": "由 $AB\\parallel CD$，两直线平行同旁内角互补，得 $\\angle ABC = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "内接四边形互补得解",
          "tStart": 5.5,
          "tEnd": 11.5,
          "explanation": "四边形 $AECB$ 内接于 $\\odot O$，对角互补得 $\\angle AEC = 180^{\\circ} - 80^{\\circ} = 100^{\\circ}$，选 D。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l2t1_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 平行线性质",
          "tokens": [
            {
              "id": "l2t1_t1",
              "appearAt": 0.4,
              "dur": 1.0,
              "math": "∵ $AB \\parallel CD$，$\\angle BCD = 100^{\\circ}$，"
            },
            {
              "id": "l2t1_t2",
              "appearAt": 2.1,
              "dur": 1.1,
              "math": "∴ $\\angle ABC = 180^{\\circ} - \\angle BCD = 80^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l2t1_r2",
          "appearAt": 5.8,
          "stepBadge": "结论 · 选 D",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l2t1_t3",
              "appearAt": 5.9,
              "dur": 1.1,
              "math": "∵ 四边形 $AECB$ 是圆内接四边形，"
            },
            {
              "id": "l2t1_t4",
              "appearAt": 7.8,
              "dur": 1.2,
              "math": "∴ $\\angle AEC = 180^{\\circ} - \\angle ABC = 100^{\\circ}$（选 D）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l2t1_sp1",
          "title": "两次互补回到原值",
          "showStart": 0.4,
          "showEnd": 11.5,
          "tokens": [
            {
              "id": "l2t1_sp1_t1",
              "appearAt": 2.1,
              "dur": 0.9,
              "math": "平行同旁内角：$\\angle ABC = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$"
            },
            {
              "id": "l2t1_sp1_t2",
              "appearAt": 7.8,
              "dur": 0.9,
              "math": "内接对角互补：$\\angle AEC = 180^{\\circ} - 80^{\\circ} = 100^{\\circ}$"
            }
          ],
          "note": "同角的补角相等：$\\angle AEC$ 与 $\\angle BCD$ 都和 $\\angle ABC$ 互补，所以直接相等！"
        }
      ],
      "diagramOverlay": {
        "title": "原图平行与内接导角标注",
        "caption": "平行同旁内角与圆内接对角依次标注",
        "imageSrc": "assets/images/ch29_2_3_l2_t_q1_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.68,
            "y": 0.65,
            "text": "$100^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 1.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.76,
            "y": 0.3,
            "text": "$80^{\\circ}$",
            "color": "#D97706",
            "appearAt": 2.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.42,
            "y": 0.78,
            "text": "$100^{\\circ}$",
            "color": "#059669",
            "appearAt": 8.0,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l2t1_t2",
          "tStart": 2.1,
          "tEnd": 5.4,
          "color": "amber"
        },
        {
          "tokenId": "l2t1_t4",
          "tStart": 7.8,
          "tEnd": 11.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 5.5,
          "text": "由 $AB\\parallel CD$ 得同旁内角互补，先求出 $\\angle ABC = 80^{\\circ}$。",
          "focusToken": "l2t1_t2"
        },
        {
          "tStart": 5.5,
          "tEnd": 11.5,
          "text": "再看圆内接四边形 $AECB$，对角互补得 $\\angle AEC = 180^{\\circ} - 80^{\\circ} = 100^{\\circ}$，选 D。",
          "focusToken": "l2t1_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l2_t_q2": [
    {
      "id": "ch29_2_3_l2_t_q2_sol1",
      "title": "解法一：对角互补 + 等腰三角形求底角",
      "exampleTitle": "四边形 $ABCD$ 内接于 $\\odot O$，$AB=AD$，$\\angle C=100^{\\circ}$，求 $\\angle ABD$",
      "exampleFormula": "已知 $AB=AD$，$\\angle C=100^{\\circ}$，求 $\\angle ABD$ 的度数",
      "totalDuration": 11.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "对角互补求顶角 $\\angle A$",
          "tStart": 0.0,
          "tEnd": 5.5,
          "explanation": "由圆内接四边形对角互补，先求出等腰三角形的顶角 $\\angle A = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "等边对等角求底角",
          "tStart": 5.5,
          "tEnd": 11.5,
          "explanation": "由 $AB=AD$ 知 $\\triangle ABD$ 是等腰三角形，两底角相等，故 $\\angle ABD = \\frac{180^{\\circ}-80^{\\circ}}{2} = 50^{\\circ}$，选 B。"
        }
      ],
      "boardRows": [
        {
          "rowId": "l2t2_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 对角互补",
          "tokens": [
            {
              "id": "l2t2_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "∵ 四边形 $ABCD$ 内接于 $\\odot O$，$\\angle C = 100^{\\circ}$，"
            },
            {
              "id": "l2t2_t2",
              "appearAt": 2.2,
              "dur": 1.1,
              "math": "∴ $\\angle A = 180^{\\circ} - \\angle C = 80^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "l2t2_r2",
          "appearAt": 5.8,
          "stepBadge": "结论 · 选 B",
          "isConclusion": true,
          "tokens": [
            {
              "id": "l2t2_t3",
              "appearAt": 5.9,
              "dur": 1.0,
              "math": "∵ $AB = AD$，"
            },
            {
              "id": "l2t2_t4",
              "appearAt": 7.5,
              "dur": 1.2,
              "math": "∴ $\\angle ABD = \\angle ADB = \\frac{180^{\\circ} - 80^{\\circ}}{2} = 50^{\\circ}$（选 B）．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "l2t2_sp1",
          "title": "等腰三角形求底角",
          "showStart": 0.4,
          "showEnd": 11.5,
          "tokens": [
            {
              "id": "l2t2_sp1_t1",
              "appearAt": 2.2,
              "dur": 0.9,
              "math": "顶角 $\\angle A = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$"
            },
            {
              "id": "l2t2_sp1_t2",
              "appearAt": 7.5,
              "dur": 0.9,
              "math": "底角 $\\angle ABD = \\frac{180^{\\circ} - 80^{\\circ}}{2} = 50^{\\circ}$"
            }
          ],
          "note": "圆内接四边形遇等弦，先用对角互补求顶角，再用等腰三角形求底角。"
        }
      ],
      "diagramOverlay": {
        "title": "原图顶角与底角标注",
        "caption": "对角互补得顶角 $80^{\\circ}$，等腰分得底角 $50^{\\circ}$",
        "imageSrc": "assets/images/ch29_2_3_l2_t_q2_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.25,
            "y": 0.52,
            "text": "$100^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 1.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.74,
            "y": 0.36,
            "text": "$80^{\\circ}$",
            "color": "#D97706",
            "appearAt": 2.5,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.73,
            "y": 0.62,
            "text": "$50^{\\circ}$",
            "color": "#059669",
            "appearAt": 7.8,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "l2t2_t2",
          "tStart": 2.2,
          "tEnd": 5.4,
          "color": "amber"
        },
        {
          "tokenId": "l2t2_t4",
          "tStart": 7.5,
          "tEnd": 11.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 5.5,
          "text": "由圆内接四边形对角互补，先求出 $\\angle A = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$。",
          "focusToken": "l2t2_t2"
        },
        {
          "tStart": 5.5,
          "tEnd": 11.5,
          "text": "因为 $AB = AD$，等腰三角形两底角相等，立得 $\\angle ABD = 50^{\\circ}$，选 B。",
          "focusToken": "l2t2_t4"
        }
      ]
    }
  ],
  "ch29_2_3_l2_g_q11": [
    {
      "id": "ch29_2_3_l2_g_q11_sol1",
      "title": "解法一：对角互补 + 半径等腰三角形",
      "exampleTitle": "四边形 $ABCD$ 内接于 $\\odot O$，$\\angle D=110^{\\circ}$，$\\angle BOC=120^{\\circ}$，求 $\\angle ABO$",
      "exampleFormula": "已知 $\\angle D=110^{\\circ}$，$\\angle BOC=120^{\\circ}$，求 $\\angle ABO$ 的度数",
      "totalDuration": 15.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书核心知识点卡片将随推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "对角互补求 $\\angle ABC$",
          "tStart": 0.0,
          "tEnd": 5.5,
          "explanation": "由圆内接四边形对角互补，先得整个角 $\\angle ABC = 180^{\\circ} - 110^{\\circ} = 70^{\\circ}$。"
        },
        {
          "step": 2,
          "name": "等腰 $\\triangle OBC$ 求 $\\angle OBC$",
          "tStart": 5.5,
          "tEnd": 11.5,
          "explanation": "半径 $OB=OC$，故 $\\triangle OBC$ 为等腰三角形，底角 $\\angle OBC = \\frac{180^{\\circ}-120^{\\circ}}{2} = 30^{\\circ}$。"
        },
        {
          "step": 3,
          "name": "作差得 $\\angle ABO$",
          "tStart": 11.5,
          "tEnd": 15.5,
          "explanation": "用整个角 $\\angle ABC$ 减去 $\\angle OBC$，得 $\\angle ABO = 70^{\\circ} - 30^{\\circ} = 40^{\\circ}$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "g11_r1",
          "appearAt": 0.3,
          "stepBadge": "步骤 1 · 对角互补",
          "tokens": [
            {
              "id": "g11_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "∵ 四边形 $ABCD$ 内接于 $\\odot O$，$\\angle D = 110^{\\circ}$，"
            },
            {
              "id": "g11_t2",
              "appearAt": 2.2,
              "dur": 1.1,
              "math": "∴ $\\angle ABC = 180^{\\circ} - \\angle D = 70^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "g11_r2",
          "appearAt": 5.8,
          "stepBadge": "步骤 2 · 半径等腰",
          "tokens": [
            {
              "id": "g11_t3",
              "appearAt": 5.9,
              "dur": 1.0,
              "math": "∵ $OB = OC$，$\\angle BOC = 120^{\\circ}$，"
            },
            {
              "id": "g11_t4",
              "appearAt": 7.8,
              "dur": 1.2,
              "math": "∴ $\\angle OBC = \\frac{180^{\\circ} - 120^{\\circ}}{2} = 30^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "g11_r3",
          "appearAt": 11.8,
          "stepBadge": "结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "g11_t5",
              "appearAt": 11.9,
              "dur": 1.1,
              "math": "∴ $\\angle ABO = \\angle ABC - \\angle OBC = 70^{\\circ} - 30^{\\circ} = 40^{\\circ}$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "g11_sp1",
          "title": "隐含条件：同圆半径相等",
          "showStart": 0.4,
          "showEnd": 15.5,
          "tokens": [
            {
              "id": "g11_sp1_t1",
              "appearAt": 2.2,
              "dur": 0.9,
              "math": "整体角 $\\angle ABC = 70^{\\circ}$"
            },
            {
              "id": "g11_sp1_t2",
              "appearAt": 7.8,
              "dur": 0.9,
              "math": "$OB = OC \\Rightarrow \\angle OBC = 30^{\\circ}$"
            },
            {
              "id": "g11_sp1_t3",
              "appearAt": 12.0,
              "dur": 0.9,
              "math": "作差得 $\\angle ABO = 40^{\\circ}$"
            }
          ],
          "note": "圆中出现 $OB, OC$ 两条半径时，别忘隐含条件 $OB=OC$ 构成等腰三角形！"
        }
      ],
      "diagramOverlay": {
        "title": "原图导角标注",
        "caption": "对角互补角、等腰底角与目标角依次标注",
        "imageSrc": "assets/images/ch29_2_3_l2_g_q11_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.7,
            "y": 0.33,
            "text": "$110^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 1.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.5,
            "y": 0.64,
            "text": "$120^{\\circ}$",
            "color": "#E11D48",
            "appearAt": 6.0,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.3,
            "y": 0.78,
            "text": "$30^{\\circ}$",
            "color": "#D97706",
            "appearAt": 8.0,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.22,
            "y": 0.54,
            "text": "$40^{\\circ}$",
            "color": "#059669",
            "appearAt": 12.2,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "g11_t2",
          "tStart": 2.2,
          "tEnd": 5.4,
          "color": "amber"
        },
        {
          "tokenId": "g11_t4",
          "tStart": 7.8,
          "tEnd": 11.4,
          "color": "rose"
        },
        {
          "tokenId": "g11_t5",
          "tStart": 11.9,
          "tEnd": 15.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 5.5,
          "text": "先用圆内接四边形对角互补，求出大角 $\\angle ABC = 180^{\\circ} - 110^{\\circ} = 70^{\\circ}$。",
          "focusToken": "g11_t2"
        },
        {
          "tStart": 5.5,
          "tEnd": 11.5,
          "text": "再看等腰 $\\triangle OBC$（半径 $OB=OC$），顶角 $120^{\\circ}$ 推出底角 $\\angle OBC = 30^{\\circ}$。",
          "focusToken": "g11_t4"
        },
        {
          "tStart": 11.5,
          "tEnd": 15.5,
          "text": "最后用 $70^{\\circ} - 30^{\\circ}$，立刻得出 $\\angle ABO = 40^{\\circ}$。",
          "focusToken": "g11_t5"
        }
      ]
    }
  ],
  "ch29_2_3_l2_g_q15": [
    {
      "id": "ch29_2_3_l2_g_q15_sol1",
      "title": "解法一：对角互补证等腰 + 连半径造等边",
      "exampleTitle": "四边形 $ABCD$ 内接于 $\\odot O$，$\\angle BAD=105^{\\circ}$，$\\angle DBC=75^{\\circ}$：（1）证 $BD=CD$；（2）半径为 $5$，求 $BC$",
      "exampleFormula": "（1）求证：$BD=CD$；（2）若半径为 $5$，求弦 $BC$ 的长",
      "totalDuration": 19.5,
      "modeBadge": "动态板书",
      "scratchpadIdleHint": "板书定理卡片将随两问推演同步展开",
      "steps": [
        {
          "step": 1,
          "name": "（1）对角互补证等腰",
          "tStart": 0.0,
          "tEnd": 7.0,
          "explanation": "由圆内接四边形对角互补得 $\\angle C = 180^{\\circ} - 105^{\\circ} = 75^{\\circ}$，与已知 $\\angle DBC = 75^{\\circ}$ 相等，由「等角对等边」得证 $BD = CD$。"
        },
        {
          "step": 2,
          "name": "（2）求圆周角转圆心角",
          "tStart": 7.0,
          "tEnd": 14.0,
          "explanation": "在 $\\triangle BCD$ 中用内角和算出顶角 $\\angle BDC = 30^{\\circ}$；连接半径 $OB, OC$，由圆周角定理得圆心角 $\\angle BOC = 2\\angle BDC = 60^{\\circ}$。"
        },
        {
          "step": 3,
          "name": "（2）等边三角形得弦长",
          "tStart": 14.0,
          "tEnd": 19.5,
          "explanation": "因为 $OB = OC$ 且顶角 $\\angle BOC = 60^{\\circ}$，所以 $\\triangle BOC$ 为等边三角形，立得 $BC = OB = 5$。"
        }
      ],
      "boardRows": [
        {
          "rowId": "g15_r1",
          "appearAt": 0.3,
          "stepBadge": "第（1）问 · 对角互补",
          "tokens": [
            {
              "id": "g15_t1",
              "appearAt": 0.4,
              "dur": 1.1,
              "math": "（1）证明：∵ 四边形 $ABCD$ 内接于 $\\odot O$，$\\angle BAD = 105^{\\circ}$，"
            },
            {
              "id": "g15_t2",
              "appearAt": 2.4,
              "dur": 1.1,
              "math": "∴ $\\angle C = 180^{\\circ} - 105^{\\circ} = 75^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "g15_r2",
          "appearAt": 4.2,
          "stepBadge": "第（1）问 · 等角对等边",
          "tokens": [
            {
              "id": "g15_t3",
              "appearAt": 4.3,
              "dur": 1.1,
              "math": "又 ∵ $\\angle DBC = 75^{\\circ}$，∴ $\\angle DBC = \\angle C$，∴ $BD = CD$．"
            }
          ]
        },
        {
          "rowId": "g15_r3",
          "appearAt": 7.3,
          "stepBadge": "第（2）问 · 连半径求圆心角",
          "tokens": [
            {
              "id": "g15_t4",
              "appearAt": 7.4,
              "dur": 1.2,
              "math": "（2）解：连接 $OB, OC$．在 $\\triangle BCD$ 中，$\\angle BDC = 180^{\\circ} - 75^{\\circ} - 75^{\\circ} = 30^{\\circ}$，"
            },
            {
              "id": "g15_t5",
              "appearAt": 10.6,
              "dur": 1.1,
              "math": "∴ $\\angle BOC = 2\\angle BDC = 60^{\\circ}$．"
            }
          ]
        },
        {
          "rowId": "g15_r4",
          "appearAt": 14.3,
          "stepBadge": "第（2）问 · 结论",
          "isConclusion": true,
          "tokens": [
            {
              "id": "g15_t6",
              "appearAt": 14.4,
              "dur": 1.1,
              "math": "∵ $OB = OC$，$\\angle BOC = 60^{\\circ}$，∴ $\\triangle BOC$ 是等边三角形，"
            },
            {
              "id": "g15_t7",
              "appearAt": 16.5,
              "dur": 1.0,
              "math": "∴ $BC = OB = 5$．"
            }
          ]
        }
      ],
      "scratchpadCards": [
        {
          "id": "g15_sp1",
          "title": "黄金结论：$30^{\\circ}$ 圆周角对弦等于半径",
          "showStart": 7.0,
          "showEnd": 19.5,
          "tokens": [
            {
              "id": "g15_sp1_t1",
              "appearAt": 8.0,
              "dur": 0.9,
              "math": "$\\angle BDC = 30^{\\circ} \\Rightarrow \\angle BOC = 60^{\\circ}$"
            },
            {
              "id": "g15_sp1_t2",
              "appearAt": 14.8,
              "dur": 0.9,
              "math": "$OB = OC$ + $60^{\\circ} \\Rightarrow$ 等边 $\\triangle BOC$"
            },
            {
              "id": "g15_sp1_t3",
              "appearAt": 16.8,
              "dur": 0.9,
              "math": "$BC = r = 5$"
            }
          ],
          "note": "在圆中见到 $30^{\\circ}$ 圆周角求对弦长，连两条半径必出等边三角形，弦长直接等于半径！"
        }
      ],
      "diagramOverlay": {
        "title": "原图连半径 $OB, OC$ 与导角标注",
        "caption": "虚线半径 $OB, OC$ 提取自备课板书原图坐标",
        "imageSrc": "assets/images/ch29_2_3_l2_g_q15_img1.png",
        "strokes": [
          {
            "kind": "label",
            "x": 0.22,
            "y": 0.48,
            "text": "$105^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 1.0,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.84,
            "y": 0.69,
            "text": "$75^{\\circ}$",
            "color": "#D97706",
            "appearAt": 2.6,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.54,
            "y": 0.82,
            "text": "$75^{\\circ}$",
            "color": "#D97706",
            "appearAt": 4.4,
            "dur": 0.35
          },
          {
            "kind": "dashed",
            "x1": 0.546,
            "y1": 0.478,
            "x2": 0.486,
            "y2": 0.866,
            "color": "#E11D48",
            "width": 7,
            "appearAt": 7.5,
            "dur": 0.7
          },
          {
            "kind": "dashed",
            "x1": 0.542,
            "y1": 0.461,
            "x2": 0.902,
            "y2": 0.719,
            "color": "#E11D48",
            "width": 7,
            "appearAt": 8.3,
            "dur": 0.7
          },
          {
            "kind": "label",
            "x": 0.58,
            "y": 0.22,
            "text": "$30^{\\circ}$",
            "color": "#0071E3",
            "appearAt": 9.2,
            "dur": 0.35
          },
          {
            "kind": "label",
            "x": 0.66,
            "y": 0.58,
            "text": "$60^{\\circ}$",
            "color": "#059669",
            "appearAt": 10.8,
            "dur": 0.4
          }
        ]
      },
      "tokenHighlights": [
        {
          "tokenId": "g15_t3",
          "tStart": 4.3,
          "tEnd": 6.9,
          "color": "amber"
        },
        {
          "tokenId": "g15_t5",
          "tStart": 10.6,
          "tEnd": 13.9,
          "color": "rose"
        },
        {
          "tokenId": "g15_t7",
          "tStart": 16.5,
          "tEnd": 19.5,
          "color": "teal"
        }
      ],
      "subtitles": [
        {
          "tStart": 0.0,
          "tEnd": 7.0,
          "text": "第（1）问：由圆内接四边形对角互补得 $\\angle C = 75^{\\circ} = \\angle DBC$，等角对等边即证 $BD = CD$。",
          "focusToken": "g15_t3"
        },
        {
          "tStart": 7.0,
          "tEnd": 14.0,
          "text": "第（2）问：在等腰 $\\triangle BCD$ 中算出顶角 $\\angle BDC = 30^{\\circ}$，连半径 $OB, OC$ 得圆心角 $\\angle BOC = 60^{\\circ}$。",
          "focusToken": "g15_t5"
        },
        {
          "tStart": 14.0,
          "tEnd": 19.5,
          "text": "因为 $OB = OC$ 且夹角为 $60^{\\circ}$，$\\triangle BOC$ 是等边三角形，所以 $BC = OB = 5$。",
          "focusToken": "g15_t7"
        }
      ]
    }
  ]
};
})();
