/**
 * 初中物理知识图谱先修与关联边数据
 * 挂接全局 window.PHYSICS_KNOWLEDGE_RELATIONS，按需懒加载。
 */
window.PHYSICS_KNOWLEDGE_RELATIONS = [
  {
    "source": "cnp_004",
    "target": "cnp_005",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "理解光的折射规律是掌握凸透镜对光会聚作用及三条特殊光线作图的前提。",
    "status": "reviewed"
  },
  {
    "source": "cnp_005",
    "target": "cnp_006",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "凸透镜三条特殊光线光路图直接推导出不同物距区间的成像性质与位置规律。",
    "status": "reviewed"
  },
  {
    "source": "cnp_007",
    "target": "cnp_008",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "质量概念及单位换算直接服务于重力公式 $G = mg$ 的计算。",
    "status": "reviewed"
  },
  {
    "source": "cnp_008",
    "target": "cnp_009",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "重力计算与力的示意图是进行二力平衡受力分析的基础。",
    "status": "reviewed"
  },
  {
    "source": "cnp_009",
    "target": "cnp_010",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "测量与求解水平面上物体的滑动摩擦力必须依托匀速直线运动下的二力平衡条件。",
    "status": "reviewed"
  },
  {
    "source": "cnp_007",
    "target": "cnp_011",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "液体密度概念及单位换算是运用 $p = \\rho gh$ 计算液体压强的前提。",
    "status": "reviewed"
  },
  {
    "source": "cnp_008",
    "target": "cnp_011",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "水平面上的固体压力常由重力 $F = G$ 确定，是计算固体压强 $p = \\frac{F}{S}$ 的基础。",
    "status": "reviewed"
  },
  {
    "source": "cnp_007",
    "target": "cnp_012",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "密度公式 $\\rho = \\frac{m}{V}$ 与阿基米德原理联立是求解物体体积和未知液体密度的关键。",
    "status": "reviewed"
  },
  {
    "source": "cnp_009",
    "target": "cnp_012",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "称重法 $F_{\\text{浮}} = G - F_{\\text{拉}}$ 及漂浮条件 $F_{\\text{浮}} = G$ 均直接来源于竖直方向的受力平衡。",
    "status": "reviewed"
  },
  {
    "source": "cnp_011",
    "target": "cnp_012",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "液体压强随深度增加的规律解释了浮力产生的上下表面压力差本质。",
    "status": "reviewed"
  },
  {
    "source": "cnp_001",
    "target": "cnp_013",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "速度概念是理解与运用功率推导式 $P = Fv$ 的前置基础。",
    "status": "reviewed"
  },
  {
    "source": "cnp_008",
    "target": "cnp_013",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "克服重力做功 $W = Gh$ 依赖重力的准确计算。",
    "status": "reviewed"
  },
  {
    "source": "cnp_008",
    "target": "cnp_014",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "杠杆力臂作图与平衡计算需要先准确画出动力与阻力（常为重力）的作用线。",
    "status": "reviewed"
  },
  {
    "source": "cnp_013",
    "target": "cnp_015",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "有用功、总功与机械效率 $\\eta = \\frac{W_{\\text{有用}}}{W_{\\text{总}}}$ 的计算直接建立在功的概念之上。",
    "status": "reviewed"
  },
  {
    "source": "cnp_003",
    "target": "cnp_016",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "物态变化中的吸放热与温度变化概念是进一步量化学习比热容 $Q = cm\\Delta t$ 的基础。",
    "status": "reviewed"
  },
  {
    "source": "cnp_016",
    "target": "cnp_017",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "比热容吸热计算与燃料放热概念共同构成热机效率与热效率综合计算的核心。",
    "status": "reviewed"
  },
  {
    "source": "cnp_018",
    "target": "cnp_019",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "电流表、电压表正确连接与串并联规律是开展欧姆定律探究实验与 $I$-$U$ 读图的前提。",
    "status": "reviewed"
  },
  {
    "source": "cnp_018",
    "target": "cnp_020",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "串联等流分压、并联等压分流是欧姆定律串并联电路规范计算的前置规律。",
    "status": "reviewed"
  },
  {
    "source": "cnp_019",
    "target": "cnp_020",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "由实验归纳出的欧姆定律 $I = \\frac{U}{R}$ 是串并联电路定量计算的直接公式依据。",
    "status": "reviewed"
  },
  {
    "source": "cnp_020",
    "target": "cnp_021",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "串并联电路欧姆定律计算是求解实际电功率 $P = UI = I^2R = \\frac{U^2}{R}$ 与电热挡位问题的核心基础。",
    "status": "reviewed"
  },
  {
    "source": "cnp_016",
    "target": "cnp_021",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "电热器烧水综合题需将电热公式 $Q = W = Pt$ 与比热容公式 $Q_{\\text{吸}} = cm\\Delta t$ 联立求解。",
    "status": "reviewed"
  },
  {
    "source": "cnp_021",
    "target": "cnp_022",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "由 $I = \\frac{P}{U}$ 理解总功率过大引起电流过大的原因，是掌握家庭电路安全用电的基础。",
    "status": "reviewed"
  },
  {
    "source": "cnp_018",
    "target": "cnp_023",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "电路通断与电流方向判断是分析奥斯特实验、安培定则与电磁感应的基础。",
    "status": "reviewed"
  },
  {
    "source": "cnp_023",
    "target": "cnp_024",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "变化电流产生电磁波与电磁感应发电直接衔接现代电磁波通信与能源转化利用。",
    "status": "reviewed"
  }
];
