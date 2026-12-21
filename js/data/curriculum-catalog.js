// 题典网「共享小节级标准目录」配置与查询服务 (curriculum-catalog.js)
// 已接入章节：七年级 第1–9章 + 八年级 第13–18章 + 九年级 第25–30章（全部核心含Pxx章节，P01–P182）
// 核心原则：
// 1. 原始题目唯一保存在 questions.js 中（不修改、不复制 questions.js）。
// 2. 与 question-procedures.js、question-catalog-map.js 联动，动态计算每小节的 3 档定位标签：
//    - procedural_featured（程序性精选，双板块展示）
//    - procedural_bank（程序性扩充，仅题库展示）
//    - comprehensive（综合拓展，仅题库展示）
(function () {
  const CURRICULUM_CATALOG = [
  {
    "id": "g7_c4",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "上册",
    "chapterGroup": "第四章 整式的加减",
    "aliases": [
      "第四章 整式的加减法",
      "第四章 整式的加减"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c4_s1_1",
        "code": "4.1.1",
        "title": "4.1.1 单项式",
        "procedureIds": [
          "P34"
        ],
        "fallback": false
      },
      {
        "id": "g7_c4_s1_2",
        "code": "4.1.2",
        "title": "4.1.2 多项式",
        "procedureIds": [
          "P47",
          "P48"
        ],
        "fallback": false
      },
      {
        "id": "g7_c4_s2_1",
        "code": "4.2.1",
        "title": "4.2.1 合并同类项",
        "procedureIds": [
          "P49",
          "P51"
        ],
        "fallback": false
      },
      {
        "id": "g7_c4_s2_2",
        "code": "4.2.2",
        "title": "4.2.2 去括号",
        "procedureIds": [
          "P28",
          "P50",
          "P183"
        ],
        "fallback": false
      },
      {
        "id": "g7_c4_s2_3",
        "code": "4.2.3",
        "title": "4.2.3 整式加减的应用",
        "procedureIds": [
          "P45"
        ],
        "fallback": false
      },
      {
        "id": "g7_c4_fallback",
        "code": "4.综合",
        "title": "第四章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c15",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "上册",
    "chapterGroup": "第十五章 轴对称",
    "aliases": [
      "第15章 等腰三角形",
      "第十五章 轴对称"
    ],
    "includeFinishedPapers": [
      "15.8等边对等角",
      "15.9三线合一",
      "初二上册 成品卷：将军饮马"
    ],
    "sections": [
      {
        "id": "g8_c15_s1_1",
        "code": "15.1.1",
        "title": "15.1.1 轴对称及其性质",
        "procedureIds": [
          "P118"
        ],
        "fallback": false
      },
      {
        "id": "g8_c15_s1_2",
        "code": "15.1.2",
        "title": "15.1.2 线段的垂直平分线",
        "procedureIds": [
          "P41"
        ],
        "fallback": false
      },
      {
        "id": "g8_c15_s2",
        "code": "15.2",
        "title": "15.2 画轴对称的图形",
        "procedureIds": [
          "P119"
        ],
        "fallback": false
      },
      {
        "id": "g8_c15_s3_1",
        "code": "15.3.1–15.3.2",
        "title": "15.3.1–15.3.2 等腰三角形的性质与判定",
        "procedureIds": [
          "P37",
          "P10"
        ],
        "fallback": false
      },
      {
        "id": "g8_c15_s3_3",
        "code": "15.3.3–15.3.5",
        "title": "15.3.3–15.3.5 等边三角形与 30° 直角三角形",
        "procedureIds": [
          "P38",
          "P150"
        ],
        "fallback": false
      },
      {
        "id": "g8_c15_s4",
        "code": "15.4",
        "title": "15.4 最短路径问题（将军饮马）",
        "procedureIds": [
          "P120"
        ],
        "fallback": false
      },
      {
        "id": "g8_c15_fallback",
        "code": "15.综合",
        "title": "第十五章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c13",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "上册",
    "chapterGroup": "第十三章 三角形",
    "aliases": [
      "第13章 三角形",
      "第十三章 三角形"
    ],
    "includeFinishedPapers": [
      "13.1三角形单元测试卷"
    ],
    "sections": [
      {
        "id": "g8_c13_s1",
        "code": "13.1",
        "title": "13.1 三角形的概念",
        "procedureIds": [
          "P127"
        ],
        "fallback": false
      },
      {
        "id": "g8_c13_s2_1",
        "code": "13.2.1",
        "title": "13.2.1 三角形的边",
        "procedureIds": [
          "P128"
        ],
        "fallback": false
      },
      {
        "id": "g8_c13_s2_2",
        "code": "13.2.2",
        "title": "13.2.2 三角形的中线、角平分线、高",
        "procedureIds": [
          "P129"
        ],
        "fallback": false
      },
      {
        "id": "g8_c13_s3",
        "code": "13.3",
        "title": "13.3 三角形的内角与外角",
        "procedureIds": [
          "P130",
          "P131",
          "P132"
        ],
        "fallback": false
      },
      {
        "id": "g8_c13_fallback",
        "code": "13.综合",
        "title": "第十三章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c14",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "上册",
    "chapterGroup": "第十四章 全等三角形",
    "aliases": [
      "第14章 全等三角形",
      "第十四章 全等三角形"
    ],
    "includeFinishedPapers": [
      "14.2全等三角形性质",
      "14.3三角形全等的判定（SAS）",
      "14.4三角形全等的判定（ASA）",
      "14.5三角形全等的判定（AAS）",
      "14.6三角形全等的判定（SSS）",
      "14.7 角平分线"
    ],
    "sections": [
      {
        "id": "g8_c14_s2",
        "code": "14.1–14.2",
        "title": "14.1–14.2 全等三角形的性质",
        "procedureIds": [
          "P42"
        ],
        "fallback": false
      },
      {
        "id": "g8_c14_s3",
        "code": "14.3–14.6",
        "title": "14.3–14.6 全等三角形的判定（SAS/ASA/AAS/SSS）",
        "procedureIds": [
          "P43",
          "P133",
          "P134"
        ],
        "fallback": false
      },
      {
        "id": "g8_c14_s7",
        "code": "14.7",
        "title": "14.7 角的平分线",
        "procedureIds": [
          "P44"
        ],
        "fallback": false
      },
      {
        "id": "g8_c14_fallback",
        "code": "14.综合",
        "title": "第十四章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c16",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "上册",
    "chapterGroup": "第十六章 整式的乘法",
    "aliases": [
      "第16章 幂的运算",
      "第十六章 整式的乘法"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g8_c16_s1",
        "code": "16.1",
        "title": "16.1 幂的运算",
        "procedureIds": [
          "P30"
        ],
        "fallback": false
      },
      {
        "id": "g8_c16_s2",
        "code": "16.2",
        "title": "16.2 整式的乘法与除法",
        "procedureIds": [
          "P27",
          "P121",
          "P107",
          "P108"
        ],
        "fallback": false
      },
      {
        "id": "g8_c16_s3_1",
        "code": "16.3.1",
        "title": "16.3.1 平方差公式",
        "procedureIds": [
          "P26"
        ],
        "fallback": false
      },
      {
        "id": "g8_c16_s3_2",
        "code": "16.3.2",
        "title": "16.3.2 完全平方公式",
        "procedureIds": [
          "P23",
          "P149"
        ],
        "fallback": false
      },
      {
        "id": "g8_c16_fallback",
        "code": "16.综合",
        "title": "第十六章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c17",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "上册",
    "chapterGroup": "第十七章 因式分解",
    "aliases": [
      "第17章 因式分解",
      "第十七章 因式分解"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g8_c17_s1",
        "code": "17.1",
        "title": "17.1 用提公因式法分解因式",
        "procedureIds": [
          "P156",
          "P24",
          "P157"
        ],
        "fallback": false
      },
      {
        "id": "g8_c17_s2",
        "code": "17.2",
        "title": "17.2 用公式法分解因式",
        "procedureIds": [
          "P25",
          "P137",
          "P158"
        ],
        "fallback": false
      },
      {
        "id": "g8_c17_s3",
        "code": "17.3",
        "title": "17.3 十字相乘法与拓展",
        "procedureIds": [],
        "fallback": false
      },
      {
        "id": "g8_c17_fallback",
        "code": "17.综合",
        "title": "第十七章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c18",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "上册",
    "chapterGroup": "第十八章 分式",
    "aliases": [
      "第18章 分式",
      "第十八章 分式"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g8_c18_s1",
        "code": "18.1",
        "title": "18.1 分式及其基本性质",
        "procedureIds": [
          "P31",
          "P146"
        ],
        "fallback": false
      },
      {
        "id": "g8_c18_s2",
        "code": "18.2",
        "title": "18.2 分式的乘除与乘方",
        "procedureIds": [
          "P35",
          "P148"
        ],
        "fallback": false
      },
      {
        "id": "g8_c18_s3",
        "code": "18.3",
        "title": "18.3 分式的加减与混合运算",
        "procedureIds": [
          "P147",
          "P36"
        ],
        "fallback": false
      },
      {
        "id": "g8_c18_s4",
        "code": "18.4",
        "title": "18.4 整数指数幂",
        "procedureIds": [
          "P109",
          "P110"
        ],
        "fallback": false
      },
      {
        "id": "g8_c18_s5",
        "code": "18.5",
        "title": "18.5 分式方程",
        "procedureIds": [
          "P111",
          "P112",
          "P145"
        ],
        "fallback": false
      },
      {
        "id": "g8_c18_fallback",
        "code": "18.综合",
        "title": "第十八章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c1",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "上册",
    "chapterGroup": "第一章 有理数",
    "aliases": [
      "第一章 有理数",
      "第1章 有理数"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c1_s1",
        "code": "1.1",
        "title": "1.1 正数和负数",
        "procedureIds": [
          "P94"
        ],
        "fallback": false
      },
      {
        "id": "g7_c1_s2_1",
        "code": "1.2.1–1.2.3",
        "title": "1.2.1–1.2.3 有理数概念与数轴",
        "procedureIds": [
          "P95",
          "P96",
          "P97"
        ],
        "fallback": false
      },
      {
        "id": "g7_c1_s2_4",
        "code": "1.2.4",
        "title": "1.2.4 相反数与符号化简",
        "procedureIds": [
          "P98",
          "P99"
        ],
        "fallback": false
      },
      {
        "id": "g7_c1_s2_5",
        "code": "1.2.5–1.2.6",
        "title": "1.2.5–1.2.6 绝对值与有理数大小比较",
        "procedureIds": [
          "P54",
          "P55",
          "P56",
          "P33"
        ],
        "fallback": false
      },
      {
        "id": "g7_c1_fallback",
        "code": "1.综合",
        "title": "第一章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c2",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "上册",
    "chapterGroup": "第二章 有理数的运算",
    "aliases": [
      "第二章 有理数的运算",
      "第2章 有理数的运算"
    ],
    "includeFinishedPapers": [
      "2.3.1 有理数的加法",
      "2.3.2 有理数的减法",
      "2.3.2 科学记数法",
      "第二章单元测试"
    ],
    "sections": [
      {
        "id": "g7_c2_s1",
        "code": "2.1",
        "title": "2.1 有理数的加减法",
        "procedureIds": [
          "P102",
          "P103",
          "P39"
        ],
        "fallback": false
      },
      {
        "id": "g7_c2_s2",
        "code": "2.2",
        "title": "2.2 有理数的乘除法",
        "procedureIds": [
          "P135",
          "P104",
          "P105",
          "P40"
        ],
        "fallback": false
      },
      {
        "id": "g7_c2_s3_1",
        "code": "2.3.1",
        "title": "2.3.1 有理数的乘方与混合运算",
        "procedureIds": [
          "P106",
          "P32"
        ],
        "fallback": false
      },
      {
        "id": "g7_c2_s3_2",
        "code": "2.3.2–2.3.3",
        "title": "2.3.2–2.3.3 科学记数法与近似数",
        "procedureIds": [
          "P100",
          "P101"
        ],
        "fallback": false
      },
      {
        "id": "g7_c2_fallback",
        "code": "2.综合",
        "title": "第二章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c3",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "上册",
    "chapterGroup": "第三章 代数式",
    "aliases": [
      "第三章 代数式",
      "第3章 代数式"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c3_s1_1",
        "code": "3.1.1",
        "title": "3.1.1 代数式的概念与规范书写",
        "procedureIds": [
          "P04",
          "P136"
        ],
        "fallback": false
      },
      {
        "id": "g7_c3_s1_2",
        "code": "3.1.2",
        "title": "3.1.2 列代数式与规律探究",
        "procedureIds": [
          "P05",
          "P06"
        ],
        "fallback": false
      },
      {
        "id": "g7_c3_s1_3",
        "code": "3.1.3",
        "title": "3.1.3 正（反）比例关系",
        "procedureIds": [
          "P46",
          "P07"
        ],
        "fallback": false
      },
      {
        "id": "g7_c3_s2",
        "code": "3.2",
        "title": "3.2 代数式的值",
        "procedureIds": [
          "P08",
          "P09"
        ],
        "fallback": false
      },
      {
        "id": "g7_c3_fallback",
        "code": "3.综合",
        "title": "第三章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c5",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "上册",
    "chapterGroup": "第五章 一元一次方程",
    "aliases": [
      "第五章 一元一次方程",
      "第5章 一元一次方程"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c5_s1",
        "code": "5.1",
        "title": "5.1 方程与等式的性质",
        "procedureIds": [
          "P29"
        ],
        "fallback": false
      },
      {
        "id": "g7_c5_s2",
        "code": "5.2",
        "title": "5.2 解一元一次方程",
        "procedureIds": [
          "P22",
          "P122",
          "P184"
        ],
        "fallback": false
      },
      {
        "id": "g7_c5_s3",
        "code": "5.3",
        "title": "5.3 实际问题与一元一次方程",
        "procedureIds": [
          "P123",
          "P124",
          "P125",
          "P126"
        ],
        "fallback": false
      },
      {
        "id": "g7_c5_fallback",
        "code": "5.综合",
        "title": "第五章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c6",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "上册",
    "chapterGroup": "第六章 几何图形初步",
    "aliases": [
      "第六章 几何图形初步",
      "第6章 几何图形初步"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c6_s1",
        "code": "6.1",
        "title": "6.1 几何图形",
        "procedureIds": [
          "P151",
          "P152"
        ],
        "fallback": false
      },
      {
        "id": "g7_c6_s2",
        "code": "6.2",
        "title": "6.2 直线、射线、线段",
        "procedureIds": [
          "P153",
          "P154"
        ],
        "fallback": false
      },
      {
        "id": "g7_c6_s3",
        "code": "6.3",
        "title": "6.3 角",
        "procedureIds": [
          "P155",
          "P159",
          "P160"
        ],
        "fallback": false
      },
      {
        "id": "g7_c6_fallback",
        "code": "6.综合",
        "title": "第六章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c7",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "下册",
    "chapterGroup": "第七章 相交线与平行线",
    "aliases": [
      "第七章 相交线与平行线",
      "第7章 相交线与平行线"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c7_s1",
        "code": "7.1",
        "title": "7.1 相交线",
        "procedureIds": [
          "P161",
          "P162",
          "P163"
        ],
        "fallback": false
      },
      {
        "id": "g7_c7_s2",
        "code": "7.2",
        "title": "7.2 平行线",
        "procedureIds": [
          "P164",
          "P165",
          "P166",
          "P167",
          "P185"
        ],
        "fallback": false
      },
      {
        "id": "g7_c7_s3",
        "code": "7.3",
        "title": "7.3 定义、命题、定理",
        "procedureIds": [
          "P168"
        ],
        "fallback": false
      },
      {
        "id": "g7_c7_s4",
        "code": "7.4",
        "title": "7.4 平移",
        "procedureIds": [
          "P169",
          "P170"
        ],
        "fallback": false
      },
      {
        "id": "g7_c7_fallback",
        "code": "7.综合",
        "title": "第七章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c8",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "下册",
    "chapterGroup": "第八章 实数",
    "aliases": [
      "第八章 实数",
      "第8章 实数"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c8_s1",
        "code": "8.1",
        "title": "8.1 平方根",
        "procedureIds": [
          "P171",
          "P172",
          "P173"
        ],
        "fallback": false
      },
      {
        "id": "g7_c8_s2",
        "code": "8.2",
        "title": "8.2 立方根",
        "procedureIds": [
          "P174"
        ],
        "fallback": false
      },
      {
        "id": "g7_c8_s3",
        "code": "8.3",
        "title": "8.3 实数及其简单运算",
        "procedureIds": [
          "P175",
          "P176",
          "P177"
        ],
        "fallback": false
      },
      {
        "id": "g7_c8_fallback",
        "code": "8.综合",
        "title": "第八章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c9",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "下册",
    "chapterGroup": "第九章 平面直角坐标系",
    "aliases": [
      "第九章 平面直角坐标系",
      "第9章 平面直角坐标系"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c9_s1",
        "code": "9.1",
        "title": "9.1 用坐标描述平面内点的位置",
        "procedureIds": [
          "P178",
          "P179",
          "P180"
        ],
        "fallback": false
      },
      {
        "id": "g7_c9_s2",
        "code": "9.2",
        "title": "9.2 坐标方法的简单应用",
        "procedureIds": [
          "P181",
          "P182"
        ],
        "fallback": false
      },
      {
        "id": "g7_c9_fallback",
        "code": "9.综合",
        "title": "第九章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c10",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "下册",
    "chapterGroup": "第十章 二元一次方程组",
    "aliases": [
      "第十章 二元一次方程组",
      "第10章 二元一次方程组"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c10_s1",
        "code": "10.1",
        "title": "10.1 二元一次方程组的概念",
        "procedureIds": [
          "P186"
        ],
        "fallback": false
      },
      {
        "id": "g7_c10_s2",
        "code": "10.2",
        "title": "10.2 消元——解二元一次方程组",
        "procedureIds": [
          "P187",
          "P188"
        ],
        "fallback": false
      },
      {
        "id": "g7_c10_s3",
        "code": "10.3",
        "title": "10.3 实际问题与二元一次方程组",
        "procedureIds": [
          "P189",
          "P190"
        ],
        "fallback": false
      },
      {
        "id": "g7_c10_s4",
        "code": "10.4",
        "title": "10.4 三元一次方程组的解法",
        "procedureIds": [
          "P191"
        ],
        "fallback": false
      },
      {
        "id": "g7_c10_fallback",
        "code": "10.综合",
        "title": "第十章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c11",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "下册",
    "chapterGroup": "第十一章 不等式与不等式组",
    "aliases": [
      "第十一章 不等式与不等式组",
      "第11章 不等式与不等式组"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c11_s1",
        "code": "11.1",
        "title": "11.1 不等式",
        "procedureIds": [
          "P192",
          "P193"
        ],
        "fallback": false
      },
      {
        "id": "g7_c11_s2",
        "code": "11.2",
        "title": "11.2 一元一次不等式",
        "procedureIds": [
          "P194",
          "P195"
        ],
        "fallback": false
      },
      {
        "id": "g7_c11_s3",
        "code": "11.3",
        "title": "11.3 一元一次不等式组",
        "procedureIds": [
          "P196",
          "P197"
        ],
        "fallback": false
      },
      {
        "id": "g7_c11_fallback",
        "code": "11.综合",
        "title": "第十一章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g7_c12",
    "grade": "初一",
    "procGrade": "七年级",
    "semester": "下册",
    "chapterGroup": "第十二章 数据的收集、整理与描述",
    "aliases": [
      "第十二章 数据的收集、整理与描述",
      "第12章 数据的收集、整理与描述"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g7_c12_s1",
        "code": "12.1",
        "title": "12.1 统计调查",
        "procedureIds": [
          "P198",
          "P199"
        ],
        "fallback": false
      },
      {
        "id": "g7_c12_s2",
        "code": "12.2",
        "title": "12.2 用统计图描述数据",
        "procedureIds": [
          "P200",
          "P201",
          "P202"
        ],
        "fallback": false
      },
      {
        "id": "g7_c12_fallback",
        "code": "12.综合",
        "title": "第十二章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c19",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "下册",
    "chapterGroup": "第十九章 二次根式",
    "aliases": [
      "第十九章 二次根式",
      "第19章 二次根式"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g8_c19_s1",
        "code": "19.1",
        "title": "19.1 二次根式及其性质",
        "procedureIds": [
          "P203",
          "P204"
        ],
        "fallback": false
      },
      {
        "id": "g8_c19_s2",
        "code": "19.2",
        "title": "19.2 二次根式的乘法与除法",
        "procedureIds": [
          "P205",
          "P206",
          "P207"
        ],
        "fallback": false
      },
      {
        "id": "g8_c19_s3",
        "code": "19.3",
        "title": "19.3 二次根式的加法与减法",
        "procedureIds": [
          "P208",
          "P209"
        ],
        "fallback": false
      },
      {
        "id": "g8_c19_fallback",
        "code": "19.综合",
        "title": "第十九章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c20",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "下册",
    "chapterGroup": "第二十章 勾股定理",
    "aliases": [
      "第二十章 勾股定理",
      "第20章 勾股定理"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g8_c20_s1",
        "code": "20.1",
        "title": "20.1 勾股定理及其应用",
        "procedureIds": [
          "P210",
          "P211",
          "P212"
        ],
        "fallback": false
      },
      {
        "id": "g8_c20_s2",
        "code": "20.2",
        "title": "20.2 勾股定理的逆定理及其应用",
        "procedureIds": [
          "P213",
          "P214"
        ],
        "fallback": false
      },
      {
        "id": "g8_c20_fallback",
        "code": "20.综合",
        "title": "第二十章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c21",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "下册",
    "chapterGroup": "第二十一章 四边形",
    "aliases": [
      "第二十一章 四边形",
      "第21章 四边形"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g8_c21_s1",
        "code": "21.1",
        "title": "21.1 四边形及多边形",
        "procedureIds": [
          "P215"
        ],
        "fallback": false
      },
      {
        "id": "g8_c21_s2",
        "code": "21.2",
        "title": "21.2 平行四边形",
        "procedureIds": [
          "P216",
          "P217",
          "P218"
        ],
        "fallback": false
      },
      {
        "id": "g8_c21_s3",
        "code": "21.3",
        "title": "21.3 特殊的平行四边形",
        "procedureIds": [
          "P219",
          "P220",
          "P221",
          "P222",
          "P223"
        ],
        "fallback": false
      },
      {
        "id": "g8_c21_fallback",
        "code": "21.综合",
        "title": "第二十一章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c22",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "下册",
    "chapterGroup": "第二十二章 函数",
    "aliases": [
      "第二十二章 函数",
      "第22章 函数"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g8_c22_s1",
        "code": "22.1",
        "title": "22.1 函数的概念",
        "procedureIds": [
          "P224",
          "P225",
          "P226"
        ],
        "fallback": false
      },
      {
        "id": "g8_c22_s2",
        "code": "22.2",
        "title": "22.2 函数的表示",
        "procedureIds": [
          "P227",
          "P228",
          "P229"
        ],
        "fallback": false
      },
      {
        "id": "g8_c22_fallback",
        "code": "22.综合",
        "title": "第二十二章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c23",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "下册",
    "chapterGroup": "第二十三章 一次函数",
    "aliases": [
      "第二十三章 一次函数",
      "第23章 一次函数"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g8_c23_s1",
        "code": "23.1",
        "title": "23.1 一次函数的概念",
        "procedureIds": [
          "P230"
        ],
        "fallback": false
      },
      {
        "id": "g8_c23_s2",
        "code": "23.2",
        "title": "23.2 一次函数的图象和性质",
        "procedureIds": [
          "P231",
          "P232",
          "P233",
          "P234"
        ],
        "fallback": false
      },
      {
        "id": "g8_c23_s3",
        "code": "23.3",
        "title": "23.3 一次函数与方程（组）、不等式",
        "procedureIds": [
          "P235",
          "P236",
          "P237"
        ],
        "fallback": false
      },
      {
        "id": "g8_c23_s4",
        "code": "23.4",
        "title": "23.4 实际问题与一次函数",
        "procedureIds": [
          "P238"
        ],
        "fallback": false
      },
      {
        "id": "g8_c23_fallback",
        "code": "23.综合",
        "title": "第二十三章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g8_c24",
    "grade": "初二",
    "procGrade": "八年级",
    "semester": "下册",
    "chapterGroup": "第二十四章 数据的分析",
    "aliases": [
      "第二十四章 数据的分析",
      "第24章 数据的分析"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g8_c24_s1",
        "code": "24.1",
        "title": "24.1 数据的集中趋势",
        "procedureIds": [
          "P239",
          "P240",
          "P241"
        ],
        "fallback": false
      },
      {
        "id": "g8_c24_s2",
        "code": "24.2",
        "title": "24.2 数据的离散程度",
        "procedureIds": [
          "P242",
          "P243"
        ],
        "fallback": false
      },
      {
        "id": "g8_c24_s3",
        "code": "24.3",
        "title": "24.3 数据的四分位数",
        "procedureIds": [
          "P244"
        ],
        "fallback": false
      },
      {
        "id": "g8_c24_s4",
        "code": "24.4",
        "title": "24.4 数据的分组",
        "procedureIds": [
          "P245"
        ],
        "fallback": false
      },
      {
        "id": "g8_c24_fallback",
        "code": "24.综合",
        "title": "第二十四章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g9_c25",
    "grade": "初三",
    "procGrade": "九年级",
    "semester": "上册",
    "chapterGroup": "第二十五章 一元二次方程",
    "aliases": [
      "第25章 一元二次方程",
      "第二十五章 一元二次方程"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g9_c25_s1",
        "code": "25.1",
        "title": "25.1 一元二次方程概念与一般式",
        "procedureIds": [
          "P19"
        ],
        "fallback": false
      },
      {
        "id": "g9_c25_s2",
        "code": "25.2",
        "title": "25.2 一元二次方程的解及其应用",
        "procedureIds": [
          "P20"
        ],
        "fallback": false
      },
      {
        "id": "g9_c25_s3",
        "code": "25.3",
        "title": "25.3 直接开平方法",
        "procedureIds": [
          "P01"
        ],
        "fallback": false
      },
      {
        "id": "g9_c25_s4",
        "code": "25.4",
        "title": "25.4 配方法及应用",
        "procedureIds": [
          "P02",
          "P03"
        ],
        "fallback": false
      },
      {
        "id": "g9_c25_s5",
        "code": "25.5",
        "title": "25.5 一元二次方程的根的判别式",
        "procedureIds": [
          "P16"
        ],
        "fallback": false
      },
      {
        "id": "g9_c25_s6",
        "code": "25.6",
        "title": "25.6 公式法解一元二次方程",
        "procedureIds": [
          "P17"
        ],
        "fallback": false
      },
      {
        "id": "g9_c25_s7",
        "code": "25.7",
        "title": "25.7 因式分解法解一元二次方程",
        "procedureIds": [
          "P18"
        ],
        "fallback": false
      },
      {
        "id": "g9_c25_s8",
        "code": "25.8",
        "title": "25.8 一元二次方程的根与系数的关系",
        "procedureIds": [
          "P21"
        ],
        "fallback": false
      },
      {
        "id": "g9_c25_s9",
        "code": "25.9–25.10",
        "title": "25.9–25.10 一元二次方程的实际与几何应用",
        "procedureIds": [
          "P92",
          "P93"
        ],
        "fallback": false
      },
      {
        "id": "g9_c25_fallback",
        "code": "25.综合",
        "title": "第二十五章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g9_c26",
    "grade": "初三",
    "procGrade": "九年级",
    "semester": "上册",
    "chapterGroup": "第二十六章 二次函数",
    "aliases": [
      "第26章 二次函数",
      "第二十六章 二次函数"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g9_c26_s1",
        "code": "26.1",
        "title": "26.1 二次函数的概念",
        "procedureIds": [
          "P67"
        ],
        "fallback": false
      },
      {
        "id": "g9_c26_s2_1",
        "code": "26.2.1",
        "title": "26.2.1 y=ax² 的图象和性质",
        "procedureIds": [
          "P68"
        ],
        "fallback": false
      },
      {
        "id": "g9_c26_s2_2",
        "code": "26.2.2",
        "title": "26.2.2 y=a(x-h)²+k 的图象与平移",
        "procedureIds": [
          "P69",
          "P70"
        ],
        "fallback": false
      },
      {
        "id": "g9_c26_s2_3",
        "code": "26.2.3",
        "title": "26.2.3 y=ax²+bx+c 的图象、性质与最值",
        "procedureIds": [
          "P71",
          "P72",
          "P73"
        ],
        "fallback": false
      },
      {
        "id": "g9_c26_s2_4",
        "code": "26.2.4",
        "title": "26.2.4 待定系数法求二次函数解析式",
        "procedureIds": [
          "P74"
        ],
        "fallback": false
      },
      {
        "id": "g9_c26_s3",
        "code": "26.3",
        "title": "26.3 二次函数与一元二次方程",
        "procedureIds": [
          "P75",
          "P76",
          "P77"
        ],
        "fallback": false
      },
      {
        "id": "g9_c26_s4",
        "code": "26.4",
        "title": "26.4 实际问题与二次函数",
        "procedureIds": [
          "P78",
          "P79",
          "P80"
        ],
        "fallback": false
      },
      {
        "id": "g9_c26_fallback",
        "code": "26.综合",
        "title": "第二十六章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g9_c27",
    "grade": "初三",
    "procGrade": "九年级",
    "semester": "上册",
    "chapterGroup": "第二十七章 反比例函数",
    "aliases": [
      "第27章 反比例函数",
      "第二十七章 反比例函数"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g9_c27_s1",
        "code": "27.1",
        "title": "27.1 反比例函数的概念与待定系数法",
        "procedureIds": [
          "P11",
          "P58",
          "P12"
        ],
        "fallback": false
      },
      {
        "id": "g9_c27_s2_1",
        "code": "27.2.1",
        "title": "27.2.1 反比例函数的图象和性质",
        "procedureIds": [
          "P57",
          "P13",
          "P14",
          "P59",
          "P60"
        ],
        "fallback": false
      },
      {
        "id": "g9_c27_s2_k",
        "code": "27.2.k",
        "title": "27.2 反比例函数中 k 的几何意义",
        "procedureIds": [
          "P61",
          "P62"
        ],
        "fallback": false
      },
      {
        "id": "g9_c27_s2_2",
        "code": "27.2.2",
        "title": "27.2.2 反比例函数与一次函数的综合",
        "procedureIds": [
          "P15",
          "P63",
          "P64",
          "P65"
        ],
        "fallback": false
      },
      {
        "id": "g9_c27_s3",
        "code": "27.3",
        "title": "27.3 实际问题与反比例函数",
        "procedureIds": [
          "P66"
        ],
        "fallback": false
      },
      {
        "id": "g9_c27_fallback",
        "code": "27.综合",
        "title": "第二十七章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g9_c28",
    "grade": "初三",
    "procGrade": "九年级",
    "semester": "上册",
    "chapterGroup": "第二十八章 旋转",
    "aliases": [
      "第二十八章 旋转",
      "第28章 旋转"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g9_c28_s1",
        "code": "28.1",
        "title": "28.1 图形的旋转",
        "procedureIds": [
          "P138",
          "P139",
          "P140",
          "P141"
        ],
        "fallback": false
      },
      {
        "id": "g9_c28_s2",
        "code": "28.2",
        "title": "28.2 中心对称",
        "procedureIds": [
          "P142",
          "P143",
          "P144"
        ],
        "fallback": false
      },
      {
        "id": "g9_c28_fallback",
        "code": "28.综合",
        "title": "第二十八章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g9_c29",
    "grade": "初三",
    "procGrade": "九年级",
    "semester": "上册",
    "chapterGroup": "第二十九章 圆",
    "aliases": [
      "第29章 圆",
      "第二十九章 圆"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g9_c29_s1_1",
        "code": "29.1.1",
        "title": "29.1.1 圆的有关概念与点圆位置关系",
        "procedureIds": [
          "P52",
          "P53"
        ],
        "fallback": false
      },
      {
        "id": "g9_c29_s1_2",
        "code": "29.1.2",
        "title": "29.1.2 过三点的圆",
        "procedureIds": [
          "P81",
          "P82"
        ],
        "fallback": false
      },
      {
        "id": "g9_c29_s2_1",
        "code": "29.2.1",
        "title": "29.2.1 垂直于弦的直径",
        "procedureIds": [
          "P83",
          "P84"
        ],
        "fallback": false
      },
      {
        "id": "g9_c29_s2_2",
        "code": "29.2.2",
        "title": "29.2.2 圆心角",
        "procedureIds": [
          "P85"
        ],
        "fallback": false
      },
      {
        "id": "g9_c29_s2_3",
        "code": "29.2.3",
        "title": "29.2.3 圆周角",
        "procedureIds": [
          "P86",
          "P87",
          "P88"
        ],
        "fallback": false
      },
      {
        "id": "g9_c29_s3",
        "code": "29.3",
        "title": "29.3 弧长和扇形面积",
        "procedureIds": [
          "P89",
          "P90",
          "P91"
        ],
        "fallback": false
      },
      {
        "id": "g9_c29_fallback",
        "code": "29.综合",
        "title": "第二十九章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g9_c30",
    "grade": "初三",
    "procGrade": "九年级",
    "semester": "上册",
    "chapterGroup": "第三十章 直线与圆的位置关系",
    "aliases": [
      "第30章 直线与圆的位置关系",
      "第三十章 直线与圆的位置关系"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g9_c30_s1_1",
        "code": "30.1.1",
        "title": "30.1.1 直线与圆相离、相切、相交",
        "procedureIds": [
          "P113"
        ],
        "fallback": false
      },
      {
        "id": "g9_c30_s1_2",
        "code": "30.1.2",
        "title": "30.1.2 圆的切线",
        "procedureIds": [
          "P114",
          "P115"
        ],
        "fallback": false
      },
      {
        "id": "g9_c30_s2",
        "code": "30.2",
        "title": "30.2 三角形的内切圆",
        "procedureIds": [
          "P116"
        ],
        "fallback": false
      },
      {
        "id": "g9_c30_s3",
        "code": "30.3",
        "title": "30.3 正多边形与圆",
        "procedureIds": [
          "P117"
        ],
        "fallback": false
      },
      {
        "id": "g9_c30_fallback",
        "code": "30.综合",
        "title": "第三十章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g6_c1",
    "grade": "六年级",
    "procGrade": "六年级",
    "semester": "上册",
    "chapterGroup": "第一章 分数乘法与应用",
    "aliases": [
      "六年级上册 1. 分数乘法与应用",
      "第一章 分数乘法与应用"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g6_c1_s1",
        "code": "1.1",
        "title": "1.1 分数乘法的意义与计算",
        "procedureIds": [
          "P246",
          "P247"
        ],
        "fallback": false
      },
      {
        "id": "g6_c1_s2",
        "code": "1.2",
        "title": "1.2 分数乘法运算律与简算",
        "procedureIds": [
          "P248"
        ],
        "fallback": false
      },
      {
        "id": "g6_c1_s3",
        "code": "1.3",
        "title": "1.3 分数乘法的实际应用",
        "procedureIds": [
          "P249",
          "P250"
        ],
        "fallback": false
      },
      {
        "id": "g6_c1_fallback",
        "code": "1.综合",
        "title": "第一章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g6_c2",
    "grade": "六年级",
    "procGrade": "六年级",
    "semester": "上册",
    "chapterGroup": "第二章 位置与方向（二）",
    "aliases": [
      "六年级上册 2. 位置与方向（二）",
      "六年级上册 第一章 确定位置单元测试（A卷）",
      "六年级上册 第一章 确定位置单元测试（B卷）",
      "第二章 位置与方向（二）"
    ],
    "includeFinishedPapers": [
      "六年级上册 第一章 确定位置单元测试（A卷）",
      "六年级上册 第一章 确定位置单元测试（B卷）"
    ],
    "sections": [
      {
        "id": "g6_c2_s1",
        "code": "2.1",
        "title": "2.1 用有序数对确定位置与平移",
        "procedureIds": [
          "P251"
        ],
        "fallback": false
      },
      {
        "id": "g6_c2_s2",
        "code": "2.2",
        "title": "2.2 用方向、角度与距离确定位置",
        "procedureIds": [
          "P252",
          "P253"
        ],
        "fallback": false
      },
      {
        "id": "g6_c2_s3",
        "code": "2.3",
        "title": "2.3 描述与绘制简单路线图",
        "procedureIds": [
          "P254"
        ],
        "fallback": false
      },
      {
        "id": "g6_c2_fallback",
        "code": "2.综合",
        "title": "第二章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g6_c3",
    "grade": "六年级",
    "procGrade": "六年级",
    "semester": "上册",
    "chapterGroup": "第三章 分数除法与混合运算",
    "aliases": [
      "六年级上册 3. 分数除法与混合运算",
      "第三章 分数除法与混合运算"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g6_c3_s1",
        "code": "3.1",
        "title": "3.1 倒数的认识",
        "procedureIds": [
          "P255"
        ],
        "fallback": false
      },
      {
        "id": "g6_c3_s2",
        "code": "3.2",
        "title": "3.2 分数除法计算、混合运算与解方程",
        "procedureIds": [
          "P256",
          "P257",
          "P258"
        ],
        "fallback": false
      },
      {
        "id": "g6_c3_s3",
        "code": "3.3",
        "title": "3.3 分数除法实际应用与工程问题",
        "procedureIds": [
          "P259",
          "P260"
        ],
        "fallback": false
      },
      {
        "id": "g6_c3_fallback",
        "code": "3.综合",
        "title": "第三章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g6_c4",
    "grade": "六年级",
    "procGrade": "六年级",
    "semester": "上册",
    "chapterGroup": "第四章 圆",
    "aliases": [
      "六年级上册 4.1.1 圆的认识",
      "六年级上册 4.1.2 扇形的认识",
      "六年级上册 4.2.1 圆的周长",
      "六年级上册 4.2.2 圆的周长的应用",
      "六年级上册 4.3.1 圆的面积",
      "六年级上册 4.3.2 圆的面积的应用",
      "六年级上册 4.3.3 圆环的面积",
      "六年级上册 4.3.4 含圆的组合图形的面积",
      "六年级上册 4.3.5 “外方内圆”和“外圆内方”的面积问题",
      "六年级上册 4.4 圆的认识与周长（综合）",
      "六年级上册 4.5 圆的面积与扇形（综合）",
      "六年级上册 第四章 圆单元测试（A卷）",
      "六年级上册 第四章 圆单元测试（B卷）",
      "第四章 圆"
    ],
    "includeFinishedPapers": [
      "六年级上册 第四章 圆单元测试（A卷）",
      "六年级上册 第四章 圆单元测试（B卷）"
    ],
    "sections": [
      {
        "id": "g6_c4_s1",
        "code": "4.1",
        "title": "4.1 圆与扇形的认识",
        "procedureIds": [
          "P261",
          "P262"
        ],
        "fallback": false
      },
      {
        "id": "g6_c4_s2",
        "code": "4.2",
        "title": "4.2 圆的周长及其应用",
        "procedureIds": [
          "P263",
          "P264"
        ],
        "fallback": false
      },
      {
        "id": "g6_c4_s3",
        "code": "4.3",
        "title": "4.3 圆与圆环的面积",
        "procedureIds": [
          "P265",
          "P266"
        ],
        "fallback": false
      },
      {
        "id": "g6_c4_s4",
        "code": "4.4",
        "title": "4.4 组合图形与方圆关系面积",
        "procedureIds": [
          "P267",
          "P268"
        ],
        "fallback": false
      },
      {
        "id": "g6_c4_fallback",
        "code": "4.综合",
        "title": "第四章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g6_c5",
    "grade": "六年级",
    "procGrade": "六年级",
    "semester": "上册",
    "chapterGroup": "第五章 百分数",
    "aliases": [
      "六年级上册 5. 百分数（一）",
      "六年级上册 5.1.1 百分数的意义和读、写法",
      "六年级上册 5.1.2 求百分率以及小数、分数化成百分数",
      "六年级上册 5.1.3 求一个数的百分之几是多少以及百分数化成小数、分数",
      "六年级上册 5.2.1 折扣",
      "六年级上册 5.2.2 利率",
      "六年级上册 5.2.3 求一个数比另一个数多（少）百分之几",
      "六年级上册 5.2.4 已知比一个数多（少）百分之几是多少，求这个数",
      "六年级上册 5.2.5 变化幅度问题",
      "六年级上册 5.1 百分数的意义（作业好题集锦）",
      "六年级上册 5.2 百分数的应用（作业好题集锦）",
      "六年级上册 第五章 百分数单元素养作业（一）",
      "六年级上册 第五章 百分数单元素养作业（二）",
      "六年级上册 第五章 百分数单元测试（A卷）",
      "六年级上册 第五章 百分数单元测试（B卷）",
      "六年级上册 第五章 百分数考点考题点点通",
      "第五章 百分数"
    ],
    "includeFinishedPapers": [
      "六年级上册 第五章 百分数单元素养作业（一）",
      "六年级上册 第五章 百分数单元素养作业（二）",
      "六年级上册 第五章 百分数单元测试（A卷）",
      "六年级上册 第五章 百分数单元测试（B卷）",
      "六年级上册 第五章 百分数考点考题点点通"
    ],
    "sections": [
      {
        "id": "g6_c5_s1",
        "code": "5.1",
        "title": "5.1 百分数的意义、互化与百分率",
        "procedureIds": [
          "P269",
          "P270"
        ],
        "fallback": false
      },
      {
        "id": "g6_c5_s2",
        "code": "5.2",
        "title": "5.2 百分数乘除与解含百分数方程",
        "procedureIds": [
          "P271"
        ],
        "fallback": false
      },
      {
        "id": "g6_c5_s3",
        "code": "5.3",
        "title": "5.3 增减百分数与变化幅度问题",
        "procedureIds": [
          "P272",
          "P273",
          "P274"
        ],
        "fallback": false
      },
      {
        "id": "g6_c5_s4",
        "code": "5.4",
        "title": "5.4 折扣、成数与利率实际应用",
        "procedureIds": [
          "P275",
          "P276"
        ],
        "fallback": false
      },
      {
        "id": "g6_c5_fallback",
        "code": "5.综合",
        "title": "第五章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g6_c6",
    "grade": "六年级",
    "procGrade": "六年级",
    "semester": "上册",
    "chapterGroup": "第六章 扇形统计图与数与形",
    "aliases": [
      "六年级上册 6. 扇形统计图与数与形",
      "第六章 扇形统计图与数与形"
    ],
    "includeFinishedPapers": [],
    "sections": [
      {
        "id": "g6_c6_s1",
        "code": "6.1",
        "title": "6.1 扇形统计图与数与形",
        "procedureIds": [
          "P277",
          "P278"
        ],
        "fallback": false
      },
      {
        "id": "g6_c6_fallback",
        "code": "6.综合",
        "title": "第六章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  },
  {
    "id": "g6_c7",
    "grade": "六年级",
    "procGrade": "六年级",
    "semester": "上册",
    "chapterGroup": "第七章 生活中的负数",
    "aliases": [
      "六年级上册 7.1.1 正负数的概念及辨认",
      "六年级上册 7.1.2 正负数在数轴上的表示",
      "六年级上册 7.1.3 温度的认识及比较",
      "六年级上册 7.2.1 正负数的意义及应用",
      "六年级上册 7.3.1 正负数的意义及应用（小讲堂）",
      "六年级上册 第七章 生活中的负数单元测试（A卷）",
      "六年级上册 第七章 生活中的负数单元测试（B卷）",
      "第七章 生活中的负数"
    ],
    "includeFinishedPapers": [
      "六年级上册 第七章 生活中的负数单元测试（A卷）",
      "六年级上册 第七章 生活中的负数单元测试（B卷）"
    ],
    "sections": [
      {
        "id": "g6_c7_s1",
        "code": "7.1",
        "title": "7.1 正负数的认识与数轴表示",
        "procedureIds": [
          "P279",
          "P280"
        ],
        "fallback": false
      },
      {
        "id": "g6_c7_s2",
        "code": "7.2",
        "title": "7.2 基准数记录与负数的实际应用",
        "procedureIds": [
          "P281"
        ],
        "fallback": false
      },
      {
        "id": "g6_c7_fallback",
        "code": "7.综合",
        "title": "第七章 综合与待细化",
        "procedureIds": [],
        "fallback": true
      }
    ]
  }
];

  const PEDAGOGY_TAG_META = {
    procedural_featured: {
      label: '程序性精选',
      badgeClass: 'q-meta-pedagogy is-featured'
    },
    procedural_bank: {
      label: '程序性扩充',
      badgeClass: 'q-meta-pedagogy is-bank'
    },
    comprehensive: {
      label: '综合拓展',
      badgeClass: 'q-meta-pedagogy is-comprehensive'
    }
  };

  function getBank() {
    return Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK : [];
  }

  function getCatalogMap() {
    return (window.QUESTION_CATALOG_MAP && typeof window.QUESTION_CATALOG_MAP === 'object')
      ? window.QUESTION_CATALOG_MAP
      : {};
  }

  function isQuestionInPilotChapter(q, pilotChapter) {
    if (!q || !pilotChapter) return false;
    const ch = String(q.chapter || '').trim();
    if (Array.isArray(pilotChapter.includeFinishedPapers) && pilotChapter.includeFinishedPapers.includes(ch)) {
      return true;
    }
    if (typeof inferAcademicLocation === 'function' && typeof getChapterGroup === 'function') {
      const loc = inferAcademicLocation(ch);
      if (loc.grade !== pilotChapter.grade) return false;
      const grp = getChapterGroup(loc.grade, ch);
      return grp === pilotChapter.chapterGroup || (pilotChapter.aliases || []).includes(grp);
    }
    return false;
  }

  // 构建单个试点章的小节索引（带缓存，按题库长度与映射数失效）
  const chapterIndexCache = new Map();

  function buildChapterIndex(pilotChapter) {
    const bank = getBank();
    const mapObj = getCatalogMap();
    const cacheKey = `${pilotChapter.id}::${bank.length}::${Object.keys(mapObj).length}`;
    if (chapterIndexCache.has(cacheKey)) return chapterIndexCache.get(cacheKey);

    const bankById = new Map(bank.map(q => [q.id, q]));
    const procSvc = window.ProceduralKnowledgeService;

    // 1. 收集该章每个小节的题目列表与标签（优先级：procedural_featured > procedural_bank > comprehensive）
    const sectionItemMaps = new Map();
    pilotChapter.sections.forEach(sec => sectionItemMaps.set(sec.id, new Map()));

    const allAssignedIds = new Set();

    const validSectionIds = new Set(pilotChapter.sections.map(s => s.id));

    // Step A: 先注入各小节绑定的 Pxx 题目（包含 featured 和 bank_only）；若题目已在 QUESTION_CATALOG_MAP 显式归属本章其他小节，则不跨小节重复/前置注入
    pilotChapter.sections.forEach(sec => {
      const itemMap = sectionItemMaps.get(sec.id);
      (sec.procedureIds || []).forEach(pid => {
        if (!procSvc || typeof procSvc.getQuestionCollectionByProcedure !== 'function') return;
        const col = procSvc.getQuestionCollectionByProcedure(pid, { includeBankOnly: true });
        if (!col || !Array.isArray(col.items)) return;
        col.items.forEach(it => {
          const q = it.question || bankById.get(it.questionId);
          if (!q) return;
          const explicitMap = mapObj[q.id];
          if (explicitMap && validSectionIds.has(explicitMap.sectionId) && explicitMap.sectionId !== sec.id) {
            return;
          }
          const tag = it.visibility === 'bank_only' ? 'procedural_bank' : 'procedural_featured';
          const existing = itemMap.get(q.id);
          if (!existing) {
            itemMap.set(q.id, { question: q, pedagogyTag: tag, procedureIds: [pid] });
          } else {
            if (!existing.procedureIds.includes(pid)) existing.procedureIds.push(pid);
            // 优先级：procedural_featured 高于 procedural_bank
            if (tag === 'procedural_featured') existing.pedagogyTag = 'procedural_featured';
          }
          allAssignedIds.add(q.id);
        });
      });
    });

    // Step B: 注入 QUESTION_CATALOG_MAP 中显式映射到该章各小节的未关联题目
    Object.keys(mapObj).forEach(qid => {
      const entry = mapObj[qid];
      if (!entry || !validSectionIds.has(entry.sectionId)) return;
      const q = bankById.get(qid);
      if (!q) return;
      const itemMap = sectionItemMaps.get(entry.sectionId);
      if (!itemMap.has(qid)) {
        const tag = entry.pedagogyTag === 'procedural_bank' ? 'procedural_bank' : 'comprehensive';
        itemMap.set(qid, { question: q, pedagogyTag: tag, procedureIds: [] });
      }
      allAssignedIds.add(qid);
    });

    // Step C: 兜底收容——本章原库中既未进 Pxx、也未在 QUESTION_CATALOG_MAP 显式映射的题，自动归入 fallback 小节
    const fallbackSec = pilotChapter.sections.find(s => s.fallback);
    if (fallbackSec) {
      const fbMap = sectionItemMaps.get(fallbackSec.id);
      bank.forEach(q => {
        if (!isQuestionInPilotChapter(q, pilotChapter)) return;
        if (!allAssignedIds.has(q.id)) {
          fbMap.set(q.id, { question: q, pedagogyTag: 'comprehensive', procedureIds: [] });
          allAssignedIds.add(q.id);
        }
      });
    }

    // 整理输出结构
    const sectionData = new Map();
    const chapterUniqueIds = new Set();

    pilotChapter.sections.forEach(sec => {
      const items = Array.from(sectionItemMaps.get(sec.id).values());
      const counts = { all: items.length, procedural_featured: 0, procedural_bank: 0, comprehensive: 0 };
      const tagByQuestionId = new Map();
      items.forEach(it => {
        chapterUniqueIds.add(it.question.id);
        tagByQuestionId.set(it.question.id, it.pedagogyTag);
        if (counts[it.pedagogyTag] !== undefined) counts[it.pedagogyTag]++;
      });
      sectionData.set(sec.id, {
        section: sec,
        chapter: pilotChapter,
        items,
        counts,
        tagByQuestionId
      });
    });

    const result = {
      chapter: pilotChapter,
      totalUniqueQuestions: chapterUniqueIds.size,
      uniqueQuestionIds: chapterUniqueIds,
      sectionData
    };
    chapterIndexCache.set(cacheKey, result);
    return result;
  }

  function getCatalogSource() {
    return Array.isArray(window.CURRICULUM_CATALOG) ? window.CURRICULUM_CATALOG : CURRICULUM_CATALOG;
  }

  const CurriculumCatalogService = {
    getPilotChapters() {
      return getCatalogSource();
    },

    getPilotChapter(grade, chapterGroup) {
      return getCatalogSource().find(c =>
        c.grade === grade && (c.chapterGroup === chapterGroup || (c.aliases || []).includes(chapterGroup))
      ) || null;
    },

    getSectionById(sectionId) {
      for (const ch of getCatalogSource()) {
        const sec = ch.sections.find(s => s.id === sectionId);
        if (sec) return { section: sec, chapter: ch };
      }
      return null;
    },

    getChapterSummary(grade, chapterGroup) {
      const pilot = this.getPilotChapter(grade, chapterGroup);
      if (!pilot) return null;
      const idx = buildChapterIndex(pilot);
      return {
        chapter: pilot,
        totalUniqueQuestions: idx.totalUniqueQuestions,
        sections: pilot.sections.map(sec => {
          const sd = idx.sectionData.get(sec.id);
          return {
            ...sec,
            count: sd ? sd.counts.all : 0,
            counts: sd ? sd.counts : { all: 0, procedural_featured: 0, procedural_bank: 0, comprehensive: 0 }
          };
        })
      };
    },

    getSectionItems(sectionId) {
      const found = this.getSectionById(sectionId);
      if (!found) return null;
      const idx = buildChapterIndex(found.chapter);
      return idx.sectionData.get(sectionId) || null;
    },

    getPedagogyTagMeta(tag) {
      return PEDAGOGY_TAG_META[tag] || null;
    },

    renderPedagogyBadgeHtml(tag) {
      const meta = PEDAGOGY_TAG_META[tag];
      if (!meta) return '';
      return `<span class="${meta.badgeClass}">${meta.label}</span>`;
    },

    clearCache() {
      chapterIndexCache.clear();
    }
  };

  window.CURRICULUM_CATALOG = CURRICULUM_CATALOG;
  window.CurriculumCatalogService = CurriculumCatalogService;
})();
