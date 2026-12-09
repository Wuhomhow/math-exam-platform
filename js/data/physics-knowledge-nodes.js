/**
 * 初中物理知识图谱节点数据（V2.0：4大2022课标领域 + 36个二级章节模块 + 92个三级核心知识点 cnp_001~cnp_092，共 132 个节点）
 * 数据来源：pure-math-taxonomy-main（人教版2024/2025修订版八上、八下、九全 22章）
 * 挂接全局 window.PHYSICS_KNOWLEDGE_NODES，按需懒加载。
 */
window.PHYSICS_KNOWLEDGE_NODES = [
  {
    "id": "domain_phy_motion",
    "name": "运动和相互作用",
    "parentId": null,
    "level": 1,
    "grade": [
      "八年级",
      "九年级"
    ],
    "semester": [
      "上册",
      "下册",
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "运动和相互作用",
    "description": "涵盖机械运动、声现象、光现象、透镜及其应用、力与运动、压强、浮力以及电与磁等核心主题。",
    "tags": [
      "机械运动",
      "声现象",
      "光现象",
      "力学",
      "压强浮力",
      "电磁"
    ],
    "status": "published"
  },
  {
    "id": "domain_phy_matter",
    "name": "物质",
    "parentId": null,
    "level": 1,
    "grade": [
      "八年级",
      "九年级"
    ],
    "semester": [
      "上册",
      "全一册"
    ],
    "domain": "物质",
    "chapter": "物质",
    "description": "涵盖温度与物态变化、质量与密度、分子动理论初步知识、原子结构与材料性质等物质科学核心主题。",
    "tags": [
      "物态变化",
      "质量与密度",
      "分子动理论"
    ],
    "status": "published"
  },
  {
    "id": "domain_phy_energy",
    "name": "能量",
    "parentId": null,
    "level": 1,
    "grade": [
      "八年级",
      "九年级"
    ],
    "semester": [
      "下册",
      "全一册"
    ],
    "domain": "能量",
    "chapter": "能量",
    "description": "涵盖功与机械能、简单机械、内能与比热容、热机、电流电路、电压电阻、欧姆定律、电功率、家庭电路与能源可持续发展。",
    "tags": [
      "功和机械能",
      "内能",
      "欧姆定律",
      "电功率",
      "能源"
    ],
    "status": "published"
  },
  {
    "id": "domain_phy_interdisciplinary",
    "name": "跨学科实践",
    "parentId": null,
    "level": 1,
    "grade": [
      "八年级",
      "九年级"
    ],
    "semester": [
      "上册",
      "下册",
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "跨学科实践",
    "description": "涵盖2022年版物理课标新增的跨学科实践项目，融合工程设计、社会议题与日常生活，培养综合实践与科学探究能力。",
    "tags": [
      "跨学科实践",
      "工程实践",
      "日常生活",
      "社会发展"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8u_01",
    "name": "第一章 机械运动",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第一章 机械运动",
    "description": "包含长度和时间的测量、运动的描述、运动的快慢、速度的测量等 4 个知识点。",
    "tags": [
      "长度和时间的测量",
      "运动的描述",
      "运动的快慢",
      "速度的测量"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8u_02",
    "name": "第二章 声现象",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第二章 声现象",
    "description": "包含声音的产生与传播、声音的特性、声的利用、噪声的危害和控制等 4 个知识点。",
    "tags": [
      "声音的产生与传播",
      "声音的特性",
      "声的利用",
      "噪声的危害和控制"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8u_03",
    "name": "第二章 声现象 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "跨学科实践",
    "chapter": "八上 第二章 声现象",
    "description": "包含跨学科实践：制作隔音房间模型 1 个知识点。",
    "tags": [
      "跨学科实践：制作隔音房间模型"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8u_04",
    "name": "第三章 物态变化",
    "parentId": "domain_phy_matter",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第三章 物态变化",
    "description": "包含温度、熔化和凝固、汽化和液化、升华和凝华等 4 个知识点。",
    "tags": [
      "温度",
      "熔化和凝固",
      "汽化和液化",
      "升华和凝华"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8u_05",
    "name": "第三章 物态变化 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "跨学科实践",
    "chapter": "八上 第三章 物态变化",
    "description": "包含跨学科实践：探索厨房中的物态变化问题 1 个知识点。",
    "tags": [
      "跨学科实践：探索厨房中的物态变化问题"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8u_06",
    "name": "第四章 光现象",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第四章 光现象",
    "description": "包含光的直线传播、光的反射、平面镜成像、光的折射、光的色散等 5 个知识点。",
    "tags": [
      "光的直线传播",
      "光的反射",
      "平面镜成像",
      "光的折射",
      "光的色散"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8u_07",
    "name": "第五章 透镜及其应用",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第五章 透镜及其应用",
    "description": "包含透镜、生活中的透镜、凸透镜成像的规律、眼睛和眼镜等 4 个知识点。",
    "tags": [
      "透镜",
      "生活中的透镜",
      "凸透镜成像的规律",
      "眼睛和眼镜"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8u_08",
    "name": "第五章 透镜及其应用 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "跨学科实践",
    "chapter": "八上 第五章 透镜及其应用",
    "description": "包含跨学科实践：制作望远镜 1 个知识点。",
    "tags": [
      "跨学科实践：制作望远镜"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8u_09",
    "name": "第六章 质量与密度",
    "parentId": "domain_phy_matter",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第六章 质量与密度",
    "description": "包含质量、密度、测量液体和固体的密度、密度的应用等 4 个知识点。",
    "tags": [
      "质量",
      "密度",
      "测量液体和固体的密度",
      "密度的应用"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_01",
    "name": "第七章 力",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第七章 力",
    "description": "包含力、弹力、重力等 3 个知识点。",
    "tags": [
      "力",
      "弹力",
      "重力"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_02",
    "name": "第八章 运动和力",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第八章 运动和力",
    "description": "包含牛顿第一定律、二力平衡、摩擦力、同一直线上二力的合成等 4 个知识点。",
    "tags": [
      "牛顿第一定律",
      "二力平衡",
      "摩擦力",
      "同一直线上二力的合成"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_03",
    "name": "第九章 压强",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第九章 压强",
    "description": "包含压强、液体的压强、大气压强、流体压强与流速的关系等 4 个知识点。",
    "tags": [
      "压强",
      "液体的压强",
      "大气压强",
      "流体压强与流速的关系"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_04",
    "name": "第九章 压强 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "跨学科实践",
    "chapter": "八下 第九章 压强",
    "description": "包含跨学科实践：制作简易活塞式抽水机 1 个知识点。",
    "tags": [
      "跨学科实践：制作简易活塞式抽水机"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_05",
    "name": "第十章 浮力",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第十章 浮力",
    "description": "包含浮力、阿基米德原理、物体的浮沉条件及应用等 3 个知识点。",
    "tags": [
      "浮力",
      "阿基米德原理",
      "物体的浮沉条件及应用"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_06",
    "name": "第十章 浮力 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "跨学科实践",
    "chapter": "八下 第十章 浮力",
    "description": "包含跨学科实践：制作微型密度计 1 个知识点。",
    "tags": [
      "跨学科实践：制作微型密度计"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_07",
    "name": "第十一章 功和机械能",
    "parentId": "domain_phy_energy",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "能量",
    "chapter": "八下 第十一章 功和机械能",
    "description": "包含功、功率、动能和势能、机械能及其转化等 4 个知识点。",
    "tags": [
      "功",
      "功率",
      "动能和势能",
      "机械能及其转化"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_08",
    "name": "第十二章 简单机械",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第十二章 简单机械",
    "description": "包含杠杆、滑轮等 2 个知识点。",
    "tags": [
      "杠杆",
      "滑轮"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_09",
    "name": "第十二章 简单机械 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "跨学科实践",
    "chapter": "八下 第十二章 简单机械",
    "description": "包含跨学科实践：制作简易杆秤 1 个知识点。",
    "tags": [
      "跨学科实践：制作简易杆秤"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g8d_10",
    "name": "第十二章 简单机械",
    "parentId": "domain_phy_energy",
    "level": 2,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "能量",
    "chapter": "八下 第十二章 简单机械",
    "description": "包含机械效率 1 个知识点。",
    "tags": [
      "机械效率"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_01",
    "name": "第十三章 内能",
    "parentId": "domain_phy_energy",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十三章 内能",
    "description": "包含热量 比热容、内能等 2 个知识点。",
    "tags": [
      "热量 比热容",
      "内能"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_02",
    "name": "第十三章 内能",
    "parentId": "domain_phy_matter",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "物质",
    "chapter": "九全 第十三章 内能",
    "description": "包含分子动理论的初步知识 1 个知识点。",
    "tags": [
      "分子动理论的初步知识"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_03",
    "name": "第十四章 内能的利用",
    "parentId": "domain_phy_energy",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十四章 内能的利用",
    "description": "包含能量的转化与守恒、热机、热机的效率等 3 个知识点。",
    "tags": [
      "能量的转化与守恒",
      "热机",
      "热机的效率"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_04",
    "name": "第十四章 内能的利用 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第十四章 内能的利用",
    "description": "包含跨学科实践：制作简易热机模型 1 个知识点。",
    "tags": [
      "跨学科实践：制作简易热机模型"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_05",
    "name": "第十五章 电流和电路",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十五章 电流和电路",
    "description": "包含两种电荷、电流和电路、串联电路和并联电路、电流的测量、串、并联电路中电流的规律等 5 个知识点。",
    "tags": [
      "两种电荷",
      "电流和电路",
      "串联电路和并联电路",
      "电流的测量",
      "串、并联电路中电流的规律"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_06",
    "name": "第十六章 电压·电阻",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十六章 电压·电阻",
    "description": "包含电压、串、并联电路中电压的规律、电阻、变阻器等 4 个知识点。",
    "tags": [
      "电压",
      "串、并联电路中电压的规律",
      "电阻",
      "变阻器"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_07",
    "name": "第十六章 电压·电阻 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第十六章 电压·电阻",
    "description": "包含跨学科实践：制作简易调光台灯 1 个知识点。",
    "tags": [
      "跨学科实践：制作简易调光台灯"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_08",
    "name": "第十七章 欧姆定律",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十七章 欧姆定律",
    "description": "包含电流与电压、电阻的关系、欧姆定律、电阻的测量、欧姆定律在串、并联电路中的应用等 4 个知识点。",
    "tags": [
      "电流与电压、电阻的关系",
      "欧姆定律",
      "电阻的测量",
      "欧姆定律在串、并联电路中的应用"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_09",
    "name": "第十八章 电功率",
    "parentId": "domain_phy_energy",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十八章 电功率",
    "description": "包含电能 电功、电功率、焦耳定律等 3 个知识点。",
    "tags": [
      "电能 电功",
      "电功率",
      "焦耳定律"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_10",
    "name": "第十八章 电功率 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第十八章 电功率",
    "description": "包含跨学科实践：为家庭节约用电提建议 1 个知识点。",
    "tags": [
      "跨学科实践：为家庭节约用电提建议"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_11",
    "name": "第十九章 生活用电",
    "parentId": "domain_phy_energy",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十九章 生活用电",
    "description": "包含安全用电、家庭电路的基本组成等 2 个知识点。",
    "tags": [
      "安全用电",
      "家庭电路的基本组成"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_12",
    "name": "第十九章 生活用电 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第十九章 生活用电",
    "description": "包含跨学科实践：为家庭电路做设计 1 个知识点。",
    "tags": [
      "跨学科实践：为家庭电路做设计"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_13",
    "name": "第二十章 电与磁",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十章 电与磁",
    "description": "包含磁现象 磁场、电生磁、电磁铁 电磁继电器、电动机、磁生电等 5 个知识点。",
    "tags": [
      "磁现象 磁场",
      "电生磁",
      "电磁铁 电磁继电器",
      "电动机",
      "磁生电"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_14",
    "name": "第二十章 电与磁 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第二十章 电与磁",
    "description": "包含跨学科实践：制作简易直流电动机 1 个知识点。",
    "tags": [
      "跨学科实践：制作简易直流电动机"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_15",
    "name": "第二十一章 电磁波及其应用",
    "parentId": "domain_phy_motion",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十一章 电磁波及其应用",
    "description": "包含电磁波的海洋、广播、电视和移动通信、卫星通信和光纤通信等 3 个知识点。",
    "tags": [
      "电磁波的海洋",
      "广播、电视和移动通信",
      "卫星通信和光纤通信"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_16",
    "name": "第二十二章 能源与可持续发展",
    "parentId": "domain_phy_energy",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第二十二章 能源与可持续发展",
    "description": "包含能源利用的现状和面临的挑战、新能源的发展等 2 个知识点。",
    "tags": [
      "能源利用的现状和面临的挑战",
      "新能源的发展"
    ],
    "status": "published"
  },
  {
    "id": "mod_phy_g9_17",
    "name": "第二十二章 能源与可持续发展 跨学科实践",
    "parentId": "domain_phy_interdisciplinary",
    "level": 2,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第二十二章 能源与可持续发展",
    "description": "包含跨学科实践：为节约能源设计方案 1 个知识点。",
    "tags": [
      "跨学科实践：为节约能源设计方案"
    ],
    "status": "published"
  },
  {
    "id": "cnp_001",
    "name": "长度和时间的测量",
    "parentId": "mod_phy_g8u_01",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第一章 机械运动 1.1",
    "description": "认识长度和时间的国际单位，会用刻度尺测长度、用停表测时间，会读数（估读到分度值下一位），知道误差不是错误。",
    "tags": [
      "长度和时间的测量",
      "第一章 机械运动",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能进行长度、时间的单位换算",
      "会正确使用刻度尺读数并估读",
      "能区分误差与错误，知道多次测量取平均值可以减小误差"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.1.4",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_p121",
        "reason": "读数要估读、结果要保留到分度值下一位，用到小数和近似数。"
      },
      {
        "id": "cnm_p129",
        "reason": "多次测量取平均值减小误差。"
      }
    ]
  },
  {
    "id": "cnp_002",
    "name": "运动的描述",
    "parentId": "mod_phy_g8u_01",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第一章 机械运动 1.2",
    "description": "知道机械运动；知道判断物体是运动还是静止要先选参照物，同一物体选不同参照物时运动情况可能不同。",
    "tags": [
      "运动的描述",
      "第一章 机械运动",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出什么是机械运动",
      "能根据参照物判断物体是运动还是静止",
      "能举例说明运动和静止的相对性"
    ],
    "standards": [
      {
        "id": "cps-2022:2.1.1",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_003",
    "name": "运动的快慢",
    "parentId": "mod_phy_g8u_01",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第一章 机械运动 1.3",
    "description": "理解速度的意义和公式 v = s/t，知道单位 m/s 与 km/h 的换算，能区分匀速直线运动和变速运动，会用平均速度做简单计算。",
    "tags": [
      "运动的快慢",
      "第一章 机械运动",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用 v = s/t 及其变形进行计算",
      "能进行 m/s 与 km/h 的换算（1 m/s = 3.6 km/h）",
      "知道平均速度要用总路程除以总时间"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.2",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_p215",
        "reason": "速度、路程、时间是正比例、反比例关系，常用比例解题。"
      },
      {
        "id": "cnm_p144",
        "reason": "由 v = s/t 变形求 s、t 要用等式的性质。"
      }
    ]
  },
  {
    "id": "cnp_004",
    "name": "速度的测量",
    "parentId": "mod_phy_g8u_01",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第一章 机械运动 1.4",
    "description": "会用刻度尺和停表（或传感器）测量物体运动的平均速度，知道实验原理是 v = s/t，能分析斜面上小车前后半程的速度变化。",
    "tags": [
      "速度的测量",
      "第一章 机械运动",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出测平均速度的原理和器材",
      "会根据测量数据计算各段的平均速度",
      "知道小车沿斜面下滑时速度越来越大"
    ],
    "standards": [
      {
        "id": "cps-2022:4.1.5",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:2.2.2",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_005",
    "name": "声音的产生与传播",
    "parentId": "mod_phy_g8u_02",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第二章 声现象 2.1",
    "description": "知道声音是由物体振动产生的，声音的传播需要介质，真空不能传声；知道声速与介质种类和温度有关，15 ℃ 空气中声速约 340 m/s。",
    "tags": [
      "声音的产生与传播",
      "第二章 声现象",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出声音产生和传播的条件",
      "知道真空不能传声",
      "能比较声音在固体、液体、气体中传播的快慢"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.1",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_006",
    "name": "声音的特性",
    "parentId": "mod_phy_g8u_02",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第二章 声现象 2.2",
    "description": "知道音调、响度、音色是声音的三个特性：音调与频率有关，响度与振幅和距离发声体远近有关，音色由发声体本身决定。",
    "tags": [
      "声音的特性",
      "第二章 声现象",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能区分音调、响度和音色",
      "知道音调由频率决定，响度与振幅有关",
      "知道人耳听觉的频率范围及超声、次声"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.2",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_007",
    "name": "声的利用",
    "parentId": "mod_phy_g8u_02",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第二章 声现象 2.3",
    "description": "知道声可以传递信息，也可以传递能量，能举出回声定位、B 超、超声波清洗、碎石等实例。",
    "tags": [
      "声的利用",
      "第二章 声现象",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能区分声传递信息与传递能量的实例",
      "会用回声测距进行简单计算"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.2",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_008",
    "name": "噪声的危害和控制",
    "parentId": "mod_phy_g8u_02",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第二章 声现象 2.4",
    "description": "知道噪声的来源和危害，知道用分贝（dB）表示声音强弱的等级，知道在声源处、传播过程中、人耳处控制噪声的方法。",
    "tags": [
      "噪声的危害和控制",
      "第二章 声现象",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出控制噪声的三个途径并举例",
      "知道分贝表示声音强弱的等级"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:5.1.2",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_009",
    "name": "跨学科实践：制作隔音房间模型",
    "parentId": "mod_phy_g8u_03",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "跨学科实践",
    "chapter": "八上 第二章 声现象 2.5",
    "description": "运用声的传播和噪声控制知识，选择材料、设计并制作隔音房间模型，比较不同材料的隔音效果。",
    "tags": [
      "跨学科实践：制作隔音房间模型",
      "第二章 声现象",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出选择隔音材料要考虑的因素",
      "能设计控制变量的比较方案"
    ],
    "standards": [
      {
        "id": "cps-2022:5.1.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:2.3.2",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_010",
    "name": "温度",
    "parentId": "mod_phy_g8u_04",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第三章 物态变化 3.1",
    "description": "知道温度表示物体的冷热程度，知道摄氏温度的规定，了解液体温度计的原理（液体热胀冷缩），会正确使用温度计和体温计。",
    "tags": [
      "温度",
      "第三章 物态变化",
      "物质"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出摄氏温度的规定和常见温度值",
      "会正确使用温度计测量并读数（含零下读数）",
      "知道体温计的特点与使用注意"
    ],
    "standards": [
      {
        "id": "cps-2022:1.1.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.1.3",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_001",
        "reason": "读零下温度要用负数。"
      }
    ]
  },
  {
    "id": "cnp_011",
    "name": "熔化和凝固",
    "parentId": "mod_phy_g8u_04",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第三章 物态变化 3.2",
    "description": "知道熔化和凝固的概念，知道晶体有熔点、非晶体没有，晶体熔化时吸热温度不变，能读熔化、凝固图像。",
    "tags": [
      "熔化和凝固",
      "第三章 物态变化",
      "物质"
    ],
    "status": "published",
    "mastery_criteria": [
      "能区分熔化与凝固，说出吸热、放热",
      "能区分晶体和非晶体",
      "能从熔化图像读出熔点和熔化时间"
    ],
    "standards": [
      {
        "id": "cps-2022:1.1.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.1.1",
        "confidence": "inferred"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_197",
        "reason": "熔化图像是温度随时间变化的函数图象。"
      }
    ]
  },
  {
    "id": "cnp_012",
    "name": "汽化和液化",
    "parentId": "mod_phy_g8u_04",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第三章 物态变化 3.3",
    "description": "知道汽化的两种方式（蒸发和沸腾）及其特点，知道影响蒸发快慢的因素、沸点与气压的关系，知道液化的两种方法；会探究水沸腾前后温度变化的特点。",
    "tags": [
      "汽化和液化",
      "第三章 物态变化",
      "物质"
    ],
    "status": "published",
    "mastery_criteria": [
      "能区分蒸发与沸腾",
      "能说出影响蒸发快慢的三个因素",
      "知道沸腾的条件和沸腾时温度不变"
    ],
    "standards": [
      {
        "id": "cps-2022:1.1.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.1",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_013",
    "name": "升华和凝华",
    "parentId": "mod_phy_g8u_04",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第三章 物态变化 3.4",
    "description": "知道升华和凝华，升华吸热、凝华放热；能用六种物态变化解释雪、霜、雾、露和水循环等现象。",
    "tags": [
      "升华和凝华",
      "第三章 物态变化",
      "物质"
    ],
    "status": "published",
    "mastery_criteria": [
      "能区分升华与凝华",
      "能判断霜、雾、露、雪等现象对应的物态变化",
      "能说出六种物态变化的吸放热"
    ],
    "standards": [
      {
        "id": "cps-2022:1.1.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.1.4",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_014",
    "name": "跨学科实践：探索厨房中的物态变化问题",
    "parentId": "mod_phy_g8u_05",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "跨学科实践",
    "chapter": "八上 第三章 物态变化 3.5",
    "description": "在厨房情境中观察和解释蒸、煮、冷冻、解冻等过程中的物态变化，提出节能、安全的改进办法。",
    "tags": [
      "跨学科实践：探索厨房中的物态变化问题",
      "第三章 物态变化",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用物态变化解释厨房中的常见现象",
      "能提出与物态变化有关的安全或节能建议"
    ],
    "standards": [
      {
        "id": "cps-2022:5.1.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.1.3",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_015",
    "name": "光的直线传播",
    "parentId": "mod_phy_g8u_06",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第四章 光现象 4.1",
    "description": "知道光源，知道光在同种均匀介质中沿直线传播，能解释影子、小孔成像、日食月食；知道真空中光速约 3×10⁸ m/s。",
    "tags": [
      "光的直线传播",
      "第四章 光现象",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用光的直线传播解释影子、小孔成像等现象",
      "知道光速大小，知道光年是长度单位"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.3",
        "confidence": "inferred"
      },
      {
        "id": "cps-2022:1.3.4",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_016",
    "name": "光的反射",
    "parentId": "mod_phy_g8u_06",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第四章 光现象 4.2",
    "description": "探究并了解光的反射定律：反射光线、入射光线和法线在同一平面内，反射光线和入射光线分居法线两侧，反射角等于入射角；知道镜面反射和漫反射，知道光路可逆。",
    "tags": [
      "光的反射",
      "第四章 光现象",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出光的反射定律",
      "会根据入射角求反射角（角都与法线相比）",
      "能区分镜面反射和漫反射"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.6",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_058",
        "reason": "入射角、反射角要从法线量起，用到角的度量和互余。"
      }
    ]
  },
  {
    "id": "cnp_017",
    "name": "平面镜成像",
    "parentId": "mod_phy_g8u_06",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第四章 光现象 4.3",
    "description": "探究并了解平面镜成像的特点：像与物大小相等，像与物到镜面的距离相等，像与物的连线与镜面垂直，成的是虚像；知道平面镜的应用。",
    "tags": [
      "平面镜成像",
      "第四章 光现象",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出平面镜成像的特点",
      "能根据物距求像距、像与物的距离",
      "知道探究中用玻璃板代替平面镜的原因"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.4",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.7",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_132",
        "reason": "平面镜成像中像与物关于镜面对称。"
      }
    ]
  },
  {
    "id": "cnp_018",
    "name": "光的折射",
    "parentId": "mod_phy_g8u_06",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第四章 光现象 4.4",
    "description": "通过实验了解光的折射现象及特点：光从空气斜射入水或玻璃中，折射角小于入射角；垂直入射时传播方向不变；能解释池水变浅、筷子“折断”等现象。",
    "tags": [
      "光的折射",
      "第四章 光现象",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出光从空气斜射入水中时折射光线的偏折方向",
      "能用光的折射解释常见现象",
      "知道折射中光路可逆"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.3",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_019",
    "name": "光的色散",
    "parentId": "mod_phy_g8u_06",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第四章 光现象 4.5",
    "description": "通过实验了解白光由多种色光组成，知道光的三原色是红、绿、蓝，了解不同色光混合现象；了解红外线和紫外线的应用。",
    "tags": [
      "光的色散",
      "第四章 光现象",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道太阳光经三棱镜分解成七种色光",
      "能说出光的三原色",
      "能举出红外线和紫外线的应用"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.6",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_020",
    "name": "透镜",
    "parentId": "mod_phy_g8u_07",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第五章 透镜及其应用 5.1",
    "description": "认识凸透镜和凹透镜，知道主光轴、光心、焦点、焦距；了解凸透镜对光有会聚作用，凹透镜对光有发散作用，会画三条特殊光线。",
    "tags": [
      "透镜",
      "第五章 透镜及其应用",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能区分凸透镜和凹透镜",
      "知道凸透镜的会聚作用、凹透镜的发散作用",
      "会画平行于主光轴、过光心、过焦点的特殊光线"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.5",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_021",
    "name": "生活中的透镜",
    "parentId": "mod_phy_g8u_07",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第五章 透镜及其应用 5.2",
    "description": "了解照相机、投影仪、放大镜的成像特点，知道实像和虚像的区别。",
    "tags": [
      "生活中的透镜",
      "第五章 透镜及其应用",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出照相机、投影仪、放大镜所成像的性质",
      "能区分实像和虚像"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.5",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_022",
    "name": "凸透镜成像的规律",
    "parentId": "mod_phy_g8u_07",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第五章 透镜及其应用 5.3",
    "description": "探究并了解凸透镜成像规律：u > 2f 成倒立缩小实像，f < u < 2f 成倒立放大实像，u < f 成正立放大虚像；成实像时物近像远像变大。",
    "tags": [
      "凸透镜成像的规律",
      "第五章 透镜及其应用",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能根据物距与焦距的关系判断像的性质",
      "知道成实像时“物近像远像变大”",
      "能由成像情况推算焦距范围"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.5",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.8",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_096",
        "reason": "由成像条件列不等式确定焦距范围。"
      }
    ]
  },
  {
    "id": "cnp_023",
    "name": "眼睛和眼镜",
    "parentId": "mod_phy_g8u_07",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八上 第五章 透镜及其应用 5.4",
    "description": "知道眼睛相当于照相机，晶状体相当于凸透镜，视网膜上成倒立、缩小的实像；知道近视眼、远视眼的成因和矫正方法。",
    "tags": [
      "眼睛和眼镜",
      "第五章 透镜及其应用",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出近视眼像成在视网膜前方、用凹透镜矫正",
      "能说出远视眼像成在视网膜后方、用凸透镜矫正"
    ],
    "standards": [
      {
        "id": "cps-2022:2.3.5",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:5.1.3",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_024",
    "name": "跨学科实践：制作望远镜",
    "parentId": "mod_phy_g8u_08",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "跨学科实践",
    "chapter": "八上 第五章 透镜及其应用 5.5",
    "description": "了解开普勒望远镜由两个凸透镜组成，物镜成倒立、缩小的实像，目镜相当于放大镜；动手制作简易望远镜并调节。",
    "tags": [
      "跨学科实践：制作望远镜",
      "第五章 透镜及其应用",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道望远镜物镜和目镜的作用",
      "能根据透镜焦距选择物镜和目镜"
    ],
    "standards": [
      {
        "id": "cps-2022:5.2.2",
        "confidence": "inferred"
      },
      {
        "id": "cps-2022:2.3.5",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_025",
    "name": "质量",
    "parentId": "mod_phy_g8u_09",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第六章 质量与密度 6.1",
    "description": "知道质量是物体所含物质的多少，是物体的属性，不随形状、状态、位置、温度改变；会用托盘天平测量质量。",
    "tags": [
      "质量",
      "第六章 质量与密度",
      "物质"
    ],
    "status": "published",
    "mastery_criteria": [
      "能进行质量单位换算并估测常见物体质量",
      "知道质量不随形状、状态、位置变化",
      "会正确使用托盘天平（放平、归零、调平衡、左物右码）"
    ],
    "standards": [
      {
        "id": "cps-2022:1.2.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.1.1",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_p139",
        "reason": "砝码与游码读数相加要用到小数加法。"
      }
    ]
  },
  {
    "id": "cnp_026",
    "name": "密度",
    "parentId": "mod_phy_g8u_09",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第六章 质量与密度 6.2",
    "description": "理解密度是物质的一种特性，ρ = m/V，单位 kg/m³ 和 g/cm³（1 g/cm³ = 1×10³ kg/m³），能用公式进行计算。",
    "tags": [
      "密度",
      "第六章 质量与密度",
      "物质"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用 ρ = m/V 及变形计算",
      "能进行 g/cm³ 与 kg/m³ 的换算",
      "知道同种物质密度一般不随质量、体积变化"
    ],
    "standards": [
      {
        "id": "cps-2022:1.2.3",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_p213",
        "reason": "同种物质质量与体积成正比，密度是比值。"
      },
      {
        "id": "cnm_200",
        "reason": "m–V 图象是过原点的直线（正比例函数）。"
      }
    ]
  },
  {
    "id": "cnp_027",
    "name": "测量液体和固体的密度",
    "parentId": "mod_phy_g8u_09",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第六章 质量与密度 6.3",
    "description": "会用量筒测体积，会用天平和量筒测量固体和液体的密度，能分析实验步骤顺序对误差的影响。",
    "tags": [
      "测量液体和固体的密度",
      "第六章 质量与密度",
      "物质"
    ],
    "status": "published",
    "mastery_criteria": [
      "会正确读量筒（视线与凹液面底部相平）",
      "会用排水法测固体体积并算密度",
      "能设计减小误差的液体密度测量步骤"
    ],
    "standards": [
      {
        "id": "cps-2022:4.1.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.2.3",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_028",
    "name": "密度的应用",
    "parentId": "mod_phy_g8u_09",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "上册"
    ],
    "domain": "物质",
    "chapter": "八上 第六章 质量与密度 6.4",
    "description": "能利用密度鉴别物质、计算不便直接测量的质量或体积，解释水结冰体积变大、气体密度受温度影响等现象。",
    "tags": [
      "密度的应用",
      "第六章 质量与密度",
      "物质"
    ],
    "status": "published",
    "mastery_criteria": [
      "会用密度鉴别物质",
      "会用 m = ρV、V = m/ρ 求不能直接测量的量",
      "能解释水的反常膨胀等现象"
    ],
    "standards": [
      {
        "id": "cps-2022:1.2.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.2.4",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_029",
    "name": "力",
    "parentId": "mod_phy_g8d_01",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第七章 力 7.1",
    "description": "知道力是物体对物体的作用，物体间力的作用是相互的；知道力可以改变物体的运动状态和形状；知道力的三要素，会画力的示意图，力的单位是牛顿（N）。",
    "tags": [
      "力",
      "第七章 力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出力的作用效果",
      "知道物体间力的作用是相互的",
      "知道力的三要素并会画力的示意图"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:2.2.4",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_030",
    "name": "弹力",
    "parentId": "mod_phy_g8d_01",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第七章 力 7.2",
    "description": "知道弹性和弹力，知道在弹性限度内弹簧伸长量与拉力成正比，会正确使用弹簧测力计测量力。",
    "tags": [
      "弹力",
      "第七章 力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出弹力产生的条件",
      "会正确使用并读取弹簧测力计",
      "知道弹簧伸长量与拉力成正比（弹性限度内）"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.1.6",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.2.1",
        "confidence": "inferred"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_p213",
        "reason": "弹簧的伸长量与拉力成正比。"
      },
      {
        "id": "cnm_200",
        "reason": "弹簧伸长量–拉力图象是过原点的直线。"
      }
    ]
  },
  {
    "id": "cnp_031",
    "name": "重力",
    "parentId": "mod_phy_g8d_01",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第七章 力 7.3",
    "description": "知道重力是由于地球的吸引而使物体受到的力，方向竖直向下，作用点在重心；知道 G = mg，g 约为 9.8 N/kg（题中常取 10 N/kg）。",
    "tags": [
      "重力",
      "第七章 力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用 G = mg 计算重力或质量",
      "知道重力方向竖直向下并说出应用",
      "能区分质量和重力"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.3",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_p213",
        "reason": "物体所受重力与质量成正比。"
      }
    ]
  },
  {
    "id": "cnp_032",
    "name": "牛顿第一定律",
    "parentId": "mod_phy_g8d_02",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第八章 运动和力 8.1",
    "description": "通过阻力对物体运动影响的实验和科学推理认识牛顿第一定律；知道一切物体都有惯性，惯性只与质量有关，能用惯性解释生活现象。",
    "tags": [
      "牛顿第一定律",
      "第八章 运动和力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出牛顿第一定律及其得出方法（实验 + 推理）",
      "知道惯性大小只与质量有关",
      "能用惯性解释急刹车、安全带等现象"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.5",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_033",
    "name": "二力平衡",
    "parentId": "mod_phy_g8d_02",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第八章 运动和力 8.2",
    "description": "知道平衡状态和平衡力，知道二力平衡的条件：作用在同一物体上，大小相等、方向相反、作用在同一直线上；能区分平衡力与相互作用力。",
    "tags": [
      "二力平衡",
      "第八章 运动和力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出二力平衡的四个条件",
      "能区分平衡力与相互作用力",
      "会用二力平衡求未知力"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.4",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_034",
    "name": "摩擦力",
    "parentId": "mod_phy_g8d_02",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第八章 运动和力 8.3",
    "description": "知道摩擦力，探究并了解滑动摩擦力大小与压力大小和接触面粗糙程度有关；知道增大和减小摩擦的方法。",
    "tags": [
      "摩擦力",
      "第八章 运动和力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出影响滑动摩擦力大小的两个因素",
      "知道测滑动摩擦力要匀速直线拉动木块",
      "能判断增大或减小摩擦的方法"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.2",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_035",
    "name": "同一直线上二力的合成",
    "parentId": "mod_phy_g8d_02",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第八章 运动和力 8.4",
    "description": "了解合力的概念，知道同一直线上方向相同的两个力的合力等于二力之和，方向相反时等于二力之差、方向与较大的力相同。",
    "tags": [
      "同一直线上二力的合成",
      "第八章 运动和力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "会求同一直线上同向两力的合力",
      "会求同一直线上反向两力的合力并判断方向"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.4",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_001",
        "reason": "反向的力可以看成一正一负，合力是代数和。"
      }
    ]
  },
  {
    "id": "cnp_036",
    "name": "压强",
    "parentId": "mod_phy_g8d_03",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第九章 压强 9.1",
    "description": "理解压强 p = F/S，单位帕斯卡（Pa），知道增大和减小压强的方法；会计算固体压强。",
    "tags": [
      "压强",
      "第九章 压强",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用 p = F/S 计算并统一单位（面积用 m²）",
      "能判断增大或减小压强的方法",
      "知道压力作用效果与压力和受力面积有关"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.7",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_164",
        "reason": "面积 cm² 换成 m² 要用到负整数指数幂和科学记数法。"
      },
      {
        "id": "cnm_p214",
        "reason": "压力一定时压强与受力面积成反比。"
      }
    ]
  },
  {
    "id": "cnp_037",
    "name": "液体的压强",
    "parentId": "mod_phy_g8d_03",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第九章 压强 9.2",
    "description": "知道液体内部向各个方向都有压强；探究并了解液体压强与深度和液体密度有关，p = ρgh；了解连通器及其应用。",
    "tags": [
      "液体的压强",
      "第九章 压强",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道液体压强随深度增加而增大，与液体密度有关",
      "会用 p = ρgh 计算（h 是到自由液面的竖直距离）",
      "能举出连通器的应用"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.8",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.3",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_038",
    "name": "大气压强",
    "parentId": "mod_phy_g8d_03",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第九章 压强 9.3",
    "description": "知道大气压强的存在，了解托里拆利实验和标准大气压（约 1.013×10⁵ Pa，相当于 760 mm 水银柱），知道大气压随高度增加而减小及其与生活的关系。",
    "tags": [
      "大气压强",
      "第九章 压强",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能举例说明大气压的存在",
      "知道标准大气压的数值",
      "知道大气压随海拔升高而减小"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.8",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_040",
    "name": "流体压强与流速的关系",
    "parentId": "mod_phy_g8d_03",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第九章 压强 9.5",
    "description": "知道流体在流速大的地方压强小、流速小的地方压强大，能解释飞机升力、站台安全线等现象。",
    "tags": [
      "流体压强与流速的关系",
      "第九章 压强",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出流体压强与流速的关系",
      "能用它解释飞机升力和安全线等现象"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.8",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_039",
    "name": "跨学科实践：制作简易活塞式抽水机",
    "parentId": "mod_phy_g8d_04",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "跨学科实践",
    "chapter": "八下 第九章 压强 9.4",
    "description": "了解活塞式抽水机利用大气压把水抽上来的原理，动手制作简易抽水机，知道它能把水抽高的高度受大气压限制。",
    "tags": [
      "跨学科实践：制作简易活塞式抽水机",
      "第九章 压强",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出活塞式抽水机的工作原理",
      "知道在 1 个标准大气压下抽水高度约为 10 m"
    ],
    "standards": [
      {
        "id": "cps-2022:5.2.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:2.2.8",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_041",
    "name": "浮力",
    "parentId": "mod_phy_g8d_05",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第十章 浮力 10.1",
    "description": "知道浮力的方向竖直向上，浮力产生的原因是液体对物体上下表面的压力差；会用称重法测浮力；探究并了解浮力大小与排开液体的体积和液体密度有关。",
    "tags": [
      "浮力",
      "第十章 浮力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "会用称重法 F浮 = G - F示 求浮力",
      "知道浮力方向竖直向上",
      "知道浮力大小与 V排 和 ρ液 有关，与浸没深度无关"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.9",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.4",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_042",
    "name": "阿基米德原理",
    "parentId": "mod_phy_g8d_05",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第十章 浮力 10.2",
    "description": "知道阿基米德原理：浸在液体中的物体受到向上的浮力，大小等于它排开液体所受的重力，F浮 = G排 = ρ液 g V排。",
    "tags": [
      "阿基米德原理",
      "第十章 浮力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出阿基米德原理",
      "会用 F浮 = ρ液 g V排 计算",
      "知道 V排 与物体体积的关系（浸没时相等）"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.9",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_043",
    "name": "物体的浮沉条件及应用",
    "parentId": "mod_phy_g8d_05",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第十章 浮力 10.3",
    "description": "知道物体的浮沉条件（比较 F浮 与 G，或 ρ物 与 ρ液），知道漂浮时 F浮 = G，了解轮船、潜水艇、气球、密度计的原理。",
    "tags": [
      "物体的浮沉条件及应用",
      "第十章 浮力",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用浮力与重力或密度比较判断浮沉",
      "知道漂浮、悬浮时 F浮 = G",
      "能说出潜水艇靠改变自身重力实现浮沉"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.9",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_044",
    "name": "跨学科实践：制作微型密度计",
    "parentId": "mod_phy_g8d_06",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "跨学科实践",
    "chapter": "八下 第十章 浮力 10.4",
    "description": "利用漂浮条件制作简易密度计，知道密度计在不同液体中受到的浮力相等，液体密度越大，浸入越浅，刻度上小下大。",
    "tags": [
      "跨学科实践：制作微型密度计",
      "第十章 浮力",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道密度计利用漂浮时 F浮 = G 的原理",
      "能判断密度计刻度的分布特点"
    ],
    "standards": [
      {
        "id": "cps-2022:5.1.1",
        "confidence": "inferred"
      },
      {
        "id": "cps-2022:2.2.9",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_045",
    "name": "功",
    "parentId": "mod_phy_g8d_07",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "能量",
    "chapter": "八下 第十一章 功和机械能 11.1",
    "description": "知道做功的两个必要因素（作用在物体上的力、物体在力的方向上移动的距离），会用 W = Fs 计算，单位焦耳（J）。",
    "tags": [
      "功",
      "第十一章 功和机械能",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "能判断力是否对物体做功",
      "会用 W = Fs 计算功"
    ],
    "standards": [
      {
        "id": "cps-2022:3.1.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.2.2",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_046",
    "name": "功率",
    "parentId": "mod_phy_g8d_07",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "能量",
    "chapter": "八下 第十一章 功和机械能 11.2",
    "description": "知道功率表示做功的快慢，P = W/t，单位瓦特（W）；能推导并使用 P = Fv。",
    "tags": [
      "功率",
      "第十一章 功和机械能",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "会用 P = W/t 计算功率",
      "能区分功和功率",
      "会用 P = Fv 进行简单计算"
    ],
    "standards": [
      {
        "id": "cps-2022:3.2.2",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_047",
    "name": "动能和势能",
    "parentId": "mod_phy_g8d_07",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "能量",
    "chapter": "八下 第十一章 功和机械能 11.3",
    "description": "知道动能、重力势能、弹性势能；知道动能与质量和速度有关，重力势能与质量和高度有关，弹性势能与弹性形变程度有关。",
    "tags": [
      "动能和势能",
      "第十一章 功和机械能",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出影响动能、重力势能大小的因素",
      "能用控制变量法分析探究动能大小的实验"
    ],
    "standards": [
      {
        "id": "cps-2022:3.2.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.1.1",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_048",
    "name": "机械能及其转化",
    "parentId": "mod_phy_g8d_07",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "能量",
    "chapter": "八下 第十一章 功和机械能 11.4",
    "description": "知道机械能是动能和势能的总和，能分析动能和势能的相互转化，知道只有动能和势能相互转化时机械能守恒。",
    "tags": [
      "机械能及其转化",
      "第十一章 功和机械能",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "能分析滚摆、单摆、人造卫星等过程中的能量转化",
      "知道不计空气阻力时机械能守恒"
    ],
    "standards": [
      {
        "id": "cps-2022:3.2.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.1.2",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_049",
    "name": "杠杆",
    "parentId": "mod_phy_g8d_08",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第十二章 简单机械 12.1",
    "description": "知道杠杆的五要素，会画力臂；探究并了解杠杆的平衡条件 F₁l₁ = F₂l₂；能区分省力杠杆、费力杠杆和等臂杠杆。",
    "tags": [
      "杠杆",
      "第十二章 简单机械",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "会找支点、画力臂（支点到力的作用线的距离）",
      "会用 F₁l₁ = F₂l₂ 计算",
      "能判断省力杠杆、费力杠杆"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.6",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.5",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_p211",
        "reason": "杠杆平衡条件 F₁l₁ = F₂l₂ 就是解比例。"
      },
      {
        "id": "cnm_p214",
        "reason": "阻力和阻力臂一定时，动力与动力臂成反比。"
      }
    ]
  },
  {
    "id": "cnp_051",
    "name": "滑轮",
    "parentId": "mod_phy_g8d_08",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "运动和相互作用",
    "chapter": "八下 第十二章 简单机械 12.3",
    "description": "知道定滑轮不省力但能改变力的方向，动滑轮能省一半力但费距离；会分析滑轮组的承重绳子段数，F = (G物 + G动)/n，s = nh。",
    "tags": [
      "滑轮",
      "第十二章 简单机械",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出定滑轮、动滑轮的特点",
      "会数滑轮组承担物重的绳子段数 n",
      "会用 F = (G + G动)/n 和 s = nh 计算"
    ],
    "standards": [
      {
        "id": "cps-2022:2.2.6",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_050",
    "name": "跨学科实践：制作简易杆秤",
    "parentId": "mod_phy_g8d_09",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "跨学科实践",
    "chapter": "八下 第十二章 简单机械 12.2",
    "description": "运用杠杆平衡条件设计并制作简易杆秤，确定定盘星（零刻度）和刻度，了解我国古代杆秤的智慧。",
    "tags": [
      "跨学科实践：制作简易杆秤",
      "第十二章 简单机械",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用杠杆平衡条件说明杆秤的原理",
      "知道杆秤的刻度是均匀的"
    ],
    "standards": [
      {
        "id": "cps-2022:5.2.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:2.2.6",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_052",
    "name": "机械效率",
    "parentId": "mod_phy_g8d_10",
    "level": 3,
    "grade": [
      "八年级"
    ],
    "semester": [
      "下册"
    ],
    "domain": "能量",
    "chapter": "八下 第十二章 简单机械 12.4",
    "description": "知道有用功、额外功、总功，知道机械效率 η = W有/W总，机械效率总小于 1；了解提高机械效率的方法。",
    "tags": [
      "机械效率",
      "第十二章 简单机械",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "能区分有用功、额外功和总功",
      "会计算滑轮组、斜面的机械效率",
      "能说出提高机械效率的方法"
    ],
    "standards": [
      {
        "id": "cps-2022:3.2.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.5.2",
        "confidence": "inferred"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_p129",
        "reason": "机械效率用百分数表示。"
      }
    ]
  },
  {
    "id": "cnp_053",
    "name": "热量 比热容",
    "parentId": "mod_phy_g9_01",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十三章 内能 13.1",
    "description": "知道热量是热传递过程中传递内能的多少；通过实验了解比热容，会用 Q = cmΔt 计算吸收或放出的热量；能用水的比热容大解释生活现象。",
    "tags": [
      "热量 比热容",
      "第十三章 内能",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "会用 Q = cmΔt 计算",
      "知道水的比热容是 4.2×10³ J/(kg·℃) 并能解释应用",
      "知道比热容是物质的特性"
    ],
    "standards": [
      {
        "id": "cps-2022:3.3.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.3.2",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_022",
        "reason": "热量常用科学记数法表示。"
      }
    ]
  },
  {
    "id": "cnp_055",
    "name": "内能",
    "parentId": "mod_phy_g9_01",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十三章 内能 13.3",
    "description": "知道内能是物体内所有分子动能和分子势能的总和，一切物体都有内能；知道做功和热传递是改变内能的两种方式；能区分温度、热量和内能。",
    "tags": [
      "内能",
      "第十三章 内能",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出改变内能的两种方式并举例",
      "知道一切物体都有内能",
      "能区分温度、热量、内能"
    ],
    "standards": [
      {
        "id": "cps-2022:3.3.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.1.2",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_054",
    "name": "分子动理论的初步知识",
    "parentId": "mod_phy_g9_02",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "物质",
    "chapter": "九全 第十三章 内能 13.2",
    "description": "知道物质由分子、原子构成；知道分子在不停地做无规则运动，温度越高运动越剧烈（扩散现象）；知道分子间存在引力和斥力，分子间有间隙。",
    "tags": [
      "分子动理论的初步知识",
      "第十三章 内能",
      "物质"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用扩散现象说明分子在运动",
      "知道温度越高分子热运动越剧烈",
      "知道分子间有引力和斥力"
    ],
    "standards": [
      {
        "id": "cps-2022:1.3.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:2.1.2",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_056",
    "name": "能量的转化与守恒",
    "parentId": "mod_phy_g9_03",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十四章 内能的利用 14.1",
    "description": "知道能量既不会凭空消灭，也不会凭空产生，只会从一种形式转化为其他形式或从一个物体转移到其他物体，总量保持不变；知道永动机不可能实现。",
    "tags": [
      "能量的转化与守恒",
      "第十四章 内能的利用",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出能量守恒定律",
      "能分析常见过程中的能量转化",
      "能解释永动机为什么不可能实现"
    ],
    "standards": [
      {
        "id": "cps-2022:3.5.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.1.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.5.3",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_057",
    "name": "热机",
    "parentId": "mod_phy_g9_03",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十四章 内能的利用 14.2",
    "description": "了解热机是把内能转化为机械能的机器；知道汽油机四个冲程（吸气、压缩、做功、排气）及其能量转化。",
    "tags": [
      "热机",
      "第十四章 内能的利用",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出汽油机四个冲程的顺序",
      "知道压缩冲程机械能转化为内能，做功冲程内能转化为机械能",
      "能根据飞轮转速算做功次数"
    ],
    "standards": [
      {
        "id": "cps-2022:3.3.3",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_058",
    "name": "热机的效率",
    "parentId": "mod_phy_g9_03",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十四章 内能的利用 14.3",
    "description": "知道燃料的热值，会用 Q放 = mq 计算；知道热机效率是用来做有用功的能量与燃料完全燃烧放出能量之比，了解提高热机效率的途径。",
    "tags": [
      "热机的效率",
      "第十四章 内能的利用",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "会用 Q = mq 计算燃料放出的热量",
      "知道热值是燃料的特性",
      "会计算热机效率"
    ],
    "standards": [
      {
        "id": "cps-2022:3.3.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.5.2",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_022",
        "reason": "热值、热量计算常用科学记数法。"
      }
    ]
  },
  {
    "id": "cnp_059",
    "name": "跨学科实践：制作简易热机模型",
    "parentId": "mod_phy_g9_04",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第十四章 内能的利用 14.4",
    "description": "利用内能做功的原理设计并制作简易热机模型（如蒸汽小船、热气流风车），分析其中的能量转化和提高效率的方法。",
    "tags": [
      "跨学科实践：制作简易热机模型",
      "第十四章 内能的利用",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出简易热机模型中的能量转化",
      "能提出提高模型效率的改进办法"
    ],
    "standards": [
      {
        "id": "cps-2022:5.2.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.3.3",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_060",
    "name": "两种电荷",
    "parentId": "mod_phy_g9_05",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十五章 电流和电路 15.1",
    "description": "知道摩擦起电和两种电荷，同种电荷相互排斥、异种电荷相互吸引；了解验电器、导体和绝缘体；知道原子由原子核和电子构成，摩擦起电是电子的转移。",
    "tags": [
      "两种电荷",
      "第十五章 电流和电路",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道电荷间的相互作用规律",
      "知道摩擦起电的实质是电子转移",
      "能区分常见的导体和绝缘体"
    ],
    "standards": [
      {
        "id": "cps-2022:2.4.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.3.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.2.1",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_061",
    "name": "电流和电路",
    "parentId": "mod_phy_g9_05",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十五章 电流和电路 15.2",
    "description": "知道电流的形成和方向（正电荷定向移动的方向），知道电路的组成（电源、用电器、开关、导线），会看、会画简单电路图，了解通路、断路、短路。",
    "tags": [
      "电流和电路",
      "第十五章 电流和电路",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出电路的基本组成",
      "知道电流方向的规定",
      "能识别通路、断路和短路"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.4.4",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_062",
    "name": "串联电路和并联电路",
    "parentId": "mod_phy_g9_05",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十五章 电流和电路 15.3",
    "description": "知道串联电路和并联电路的连接特点，会连接简单的串联、并联电路，能说出生活中采用串联或并联的实例。",
    "tags": [
      "串联电路和并联电路",
      "第十五章 电流和电路",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能根据电流路径判断串联和并联",
      "知道串联电路中开关控制整个电路、并联电路干路开关控制全部",
      "能举出家庭电路用电器并联等实例"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.4",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_063",
    "name": "电流的测量",
    "parentId": "mod_phy_g9_05",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十五章 电流和电路 15.4",
    "description": "知道电流的单位安培（A）和毫安（mA），会使用电流表：串联在电路中，电流从“+”接线柱流入，选择合适的量程并正确读数。",
    "tags": [
      "电流的测量",
      "第十五章 电流和电路",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "会进行电流单位换算",
      "知道电流表要串联、正进负出",
      "会根据量程正确读数"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.1.7",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_064",
    "name": "串、并联电路中电流的规律",
    "parentId": "mod_phy_g9_05",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十五章 电流和电路 15.5",
    "description": "探究并了解串联电路中电流处处相等，并联电路中干路电流等于各支路电流之和。",
    "tags": [
      "串、并联电路中电流的规律",
      "第十五章 电流和电路",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道串联电路电流处处相等",
      "知道并联电路干路电流等于各支路电流之和",
      "能用规律求未知电流"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.4",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.11",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_065",
    "name": "电压",
    "parentId": "mod_phy_g9_06",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十六章 电压·电阻 16.1",
    "description": "知道电压是形成电流的原因，单位伏特（V），记住一节干电池 1.5 V、家庭电路 220 V；会使用电压表：并联在被测电路两端，正进负出。",
    "tags": [
      "电压",
      "第十六章 电压·电阻",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道常见电压值",
      "知道电压表要并联",
      "会进行电压单位换算"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.4.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.1.8",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_066",
    "name": "串、并联电路中电压的规律",
    "parentId": "mod_phy_g9_06",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十六章 电压·电阻 16.2",
    "description": "探究并了解串联电路两端的总电压等于各部分电路两端电压之和，并联电路中各支路两端的电压相等且等于电源电压。",
    "tags": [
      "串、并联电路中电压的规律",
      "第十六章 电压·电阻",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道串联电路电压规律 U = U₁ + U₂",
      "知道并联电路各支路电压相等",
      "能用规律求未知电压"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.4",
        "confidence": "inferred"
      },
      {
        "id": "cps-2022:4.2.11",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_067",
    "name": "电阻",
    "parentId": "mod_phy_g9_06",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十六章 电压·电阻 16.3",
    "description": "知道电阻表示导体对电流的阻碍作用，单位欧姆（Ω）；知道导体的电阻与材料、长度、横截面积和温度有关，与电压、电流无关。",
    "tags": [
      "电阻",
      "第十六章 电压·电阻",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出影响电阻大小的因素",
      "知道电阻是导体的性质，与电压电流无关",
      "会进行电阻单位换算"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.2.1",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_068",
    "name": "变阻器",
    "parentId": "mod_phy_g9_06",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十六章 电压·电阻 16.4",
    "description": "知道滑动变阻器通过改变接入电路中电阻丝的长度来改变电阻，会正确连接（一上一下）并判断滑片移动时电阻的变化；了解其在电路中的作用。",
    "tags": [
      "变阻器",
      "第十六章 电压·电阻",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道滑动变阻器的原理",
      "会“一上一下”连接并判断电阻变化",
      "知道闭合开关前滑片应处于最大阻值处"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.2",
        "confidence": "inferred"
      },
      {
        "id": "cps-2022:3.4.4",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_069",
    "name": "跨学科实践：制作简易调光台灯",
    "parentId": "mod_phy_g9_07",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第十六章 电压·电阻 16.5",
    "description": "运用电路连接和变阻器知识设计并制作简易调光台灯，分析滑片位置与灯泡亮度的关系，注意用电安全。",
    "tags": [
      "跨学科实践：制作简易调光台灯",
      "第十六章 电压·电阻",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能画出调光台灯的电路图（灯与变阻器串联）",
      "能分析滑片移动时灯泡亮度变化"
    ],
    "standards": [
      {
        "id": "cps-2022:5.1.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.4.4",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_070",
    "name": "电流与电压、电阻的关系",
    "parentId": "mod_phy_g9_08",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十七章 欧姆定律 17.1",
    "description": "探究电流与电压、电阻的关系：电阻一定时电流与电压成正比，电压一定时电流与电阻成反比；会用控制变量法设计实验并分析数据。",
    "tags": [
      "电流与电压、电阻的关系",
      "第十七章 欧姆定律",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道电阻一定时 I 与 U 成正比",
      "知道电压一定时 I 与 R 成反比",
      "知道实验中滑动变阻器的作用"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.12",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_p213",
        "reason": "电阻一定时电流与电压成正比。"
      },
      {
        "id": "cnm_p214",
        "reason": "电压一定时电流与电阻成反比。"
      },
      {
        "id": "cnm_200",
        "reason": "I–U 图象是过原点的直线。"
      },
      {
        "id": "cnm_237",
        "reason": "I–R 图象是反比例函数图象。"
      }
    ]
  },
  {
    "id": "cnp_071",
    "name": "欧姆定律",
    "parentId": "mod_phy_g9_08",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十七章 欧姆定律 17.2",
    "description": "理解欧姆定律 I = U/R，会用它及变形式 U = IR、R = U/I 进行计算；知道 R = U/I 只是计算电阻的方法，电阻不由电压和电流决定。",
    "tags": [
      "欧姆定律",
      "第十七章 欧姆定律",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "会用 I = U/R 及其变形计算",
      "知道公式中各量要对应同一导体同一时刻",
      "理解 R = U/I 不表示电阻与电压成正比"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.2",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_041",
        "reason": "已知两个量求第三个量要解方程。"
      },
      {
        "id": "cnm_040",
        "reason": "公式变形用到等式的性质。"
      }
    ]
  },
  {
    "id": "cnp_072",
    "name": "电阻的测量",
    "parentId": "mod_phy_g9_08",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十七章 欧姆定律 17.3",
    "description": "会用伏安法（电流表和电压表）测量电阻：原理 R = U/I，能画电路图、连接电路、多次测量求平均值；知道小灯泡电阻随温度变化。",
    "tags": [
      "电阻的测量",
      "第十七章 欧姆定律",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道伏安法测电阻的原理和电路图",
      "知道测定值电阻要多次测量取平均值",
      "知道小灯泡电阻随温度升高而增大，不宜求平均"
    ],
    "standards": [
      {
        "id": "cps-2022:4.1.9",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.4.3",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_211",
        "reason": "多次测量求平均值。"
      }
    ]
  },
  {
    "id": "cnp_073",
    "name": "欧姆定律在串、并联电路中的应用",
    "parentId": "mod_phy_g9_08",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第十七章 欧姆定律 17.4",
    "description": "能运用欧姆定律和串、并联电路的电流、电压规律进行计算；知道串联总电阻 R = R₁ + R₂，并联电路总电阻小于任一分电阻。",
    "tags": [
      "欧姆定律在串、并联电路中的应用",
      "第十七章 欧姆定律",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "会求串联电路总电阻和电流",
      "会用欧姆定律解并联电路问题",
      "能分析滑片移动时电表示数的变化"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.4.4",
        "confidence": "inferred"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_043",
        "reason": "已知总量求分量要列一元一次方程。"
      }
    ]
  },
  {
    "id": "cnp_074",
    "name": "电能 电功",
    "parentId": "mod_phy_g9_09",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十八章 电功率 18.1",
    "description": "知道电能的单位焦耳和千瓦时（度），1 kW·h = 3.6×10⁶ J；会读电能表并计算消耗的电能；知道电功 W = UIt。",
    "tags": [
      "电能 电功",
      "第十八章 电功率",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "会换算 kW·h 与 J",
      "会读电能表并算出用电量",
      "会用 W = UIt 计算电功"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.5",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.4.1",
        "confidence": "inferred"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_022",
        "reason": "1 kW·h = 3.6×10⁶ J 是科学记数法。"
      }
    ]
  },
  {
    "id": "cnp_075",
    "name": "电功率",
    "parentId": "mod_phy_g9_09",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十八章 电功率 18.2",
    "description": "知道电功率表示电流做功的快慢，P = W/t = UI；知道额定电压、额定功率和实际功率；会进行简单计算。",
    "tags": [
      "电功率",
      "第十八章 电功率",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "会用 P = UI、P = W/t 计算",
      "能区分额定功率和实际功率",
      "会根据铭牌计算电流或电阻"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.5",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_077",
    "name": "焦耳定律",
    "parentId": "mod_phy_g9_09",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十八章 电功率 18.4",
    "description": "通过实验了解电流的热效应，知道焦耳定律 Q = I²Rt；能用焦耳定律说明电热的利用和防止。",
    "tags": [
      "焦耳定律",
      "第十八章 电功率",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "会用 Q = I²Rt 计算",
      "能解释电炉丝热而导线不热等现象",
      "能举例说明电热的利用和防止"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.6",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_076",
    "name": "跨学科实践：为家庭节约用电提建议",
    "parentId": "mod_phy_g9_10",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第十八章 电功率 18.3",
    "description": "调查家庭用电情况，运用电功和电功率知识估算用电量，从减小功率、缩短时间等方面提出节约用电的建议。",
    "tags": [
      "跨学科实践：为家庭节约用电提建议",
      "第十八章 电功率",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能用 W = Pt 估算家用电器用电量",
      "能提出合理的节约用电建议"
    ],
    "standards": [
      {
        "id": "cps-2022:5.1.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.4.7",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_078",
    "name": "安全用电",
    "parentId": "mod_phy_g9_11",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十九章 生活用电 19.1",
    "description": "知道人体的安全电压不高于 36 V，了解触电的类型和原因，知道安全用电原则（不接触低压带电体，不靠近高压带电体）和触电急救方法。",
    "tags": [
      "安全用电",
      "第十九章 生活用电",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道安全电压",
      "能判断安全与不安全的用电行为",
      "知道发现触电先切断电源"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.7",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:5.1.2",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_079",
    "name": "家庭电路的基本组成",
    "parentId": "mod_phy_g9_11",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第十九章 生活用电 19.2",
    "description": "了解家庭电路的组成（进户线、电能表、总开关、保险装置、插座、灯泡、开关等），知道火线和零线、试电笔的使用、三线插头和漏电保护器的作用，知道电流过大的原因。",
    "tags": [
      "家庭电路的基本组成",
      "第十九章 生活用电",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出家庭电路的组成顺序",
      "会正确使用试电笔辨别火线零线",
      "知道电流过大的两个原因（短路、总功率过大）"
    ],
    "standards": [
      {
        "id": "cps-2022:3.4.7",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_080",
    "name": "跨学科实践：为家庭电路做设计",
    "parentId": "mod_phy_g9_12",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第十九章 生活用电 19.3",
    "description": "综合家庭电路组成、安全用电和电功率知识，为房间设计电路：确定用电器连接方式、开关和插座位置，估算总功率并选择合适的导线和保险装置。",
    "tags": [
      "跨学科实践：为家庭电路做设计",
      "第十九章 生活用电",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能设计各用电器并联、开关控制火线的电路",
      "能根据总功率估算干路电流并选择器材"
    ],
    "standards": [
      {
        "id": "cps-2022:5.1.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.4.7",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_081",
    "name": "磁现象 磁场",
    "parentId": "mod_phy_g9_13",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十章 电与磁 20.1",
    "description": "知道磁体的磁极及磁极间相互作用规律；通过实验认识磁场，知道磁感线可以形象描述磁场，磁体外部磁感线从 N 极出发回到 S 极；知道地磁场。",
    "tags": [
      "磁现象 磁场",
      "第二十章 电与磁",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道磁极间相互作用规律",
      "知道磁感线的方向",
      "知道地磁场的 N 极在地理南极附近"
    ],
    "standards": [
      {
        "id": "cps-2022:2.4.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:1.2.1",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_082",
    "name": "电生磁",
    "parentId": "mod_phy_g9_13",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十章 电与磁 20.2",
    "description": "通过奥斯特实验知道电流周围存在磁场；探究并了解通电螺线管外部磁场的方向，会用安培定则判断通电螺线管的极性。",
    "tags": [
      "电生磁",
      "第二十章 电与磁",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道奥斯特实验说明电流周围有磁场",
      "会用安培定则判断螺线管 N 极",
      "知道螺线管外部磁场与条形磁体相似"
    ],
    "standards": [
      {
        "id": "cps-2022:2.4.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.9",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_083",
    "name": "电磁铁 电磁继电器",
    "parentId": "mod_phy_g9_13",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十章 电与磁 20.3",
    "description": "知道电磁铁的磁性有无可由通断电控制，磁性强弱与电流大小和线圈匝数有关；了解电磁继电器是利用低压控制电路控制高压工作电路的开关。",
    "tags": [
      "电磁铁 电磁继电器",
      "第二十章 电与磁",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出影响电磁铁磁性强弱的因素",
      "知道电磁继电器的作用和原理",
      "能举出电磁铁的应用"
    ],
    "standards": [
      {
        "id": "cps-2022:2.4.3",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_084",
    "name": "电动机",
    "parentId": "mod_phy_g9_13",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十章 电与磁 20.4",
    "description": "通过实验了解通电导线在磁场中受力的作用，知道受力方向与电流方向和磁场方向有关；知道电动机的原理和能量转化，了解换向器的作用。",
    "tags": [
      "电动机",
      "第二十章 电与磁",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道通电导线在磁场中受力及影响方向的因素",
      "知道电动机把电能转化为机械能",
      "知道换向器的作用"
    ],
    "standards": [
      {
        "id": "cps-2022:2.4.4",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_086",
    "name": "磁生电",
    "parentId": "mod_phy_g9_13",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十章 电与磁 20.6",
    "description": "探究并了解导体在磁场中运动时产生感应电流的条件（闭合电路的一部分导体做切割磁感线运动）；知道发电机的原理和能量转化，了解交流电。",
    "tags": [
      "磁生电",
      "第二十章 电与磁",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出产生感应电流的条件",
      "知道发电机把机械能转化为电能",
      "能区分电动机和发电机的原理"
    ],
    "standards": [
      {
        "id": "cps-2022:2.4.5",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:4.2.10",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_085",
    "name": "跨学科实践：制作简易直流电动机",
    "parentId": "mod_phy_g9_14",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第二十章 电与磁 20.5",
    "description": "利用磁体、漆包线、电池等制作简易直流电动机，理解线圈转动的原因，能排查不转的故障并提出改进方法。",
    "tags": [
      "跨学科实践：制作简易直流电动机",
      "第二十章 电与磁",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能说出简易电动机的结构和原理",
      "能分析线圈不转的原因并改进"
    ],
    "standards": [
      {
        "id": "cps-2022:5.2.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:2.4.4",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_087",
    "name": "电磁波的海洋",
    "parentId": "mod_phy_g9_15",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十一章 电磁波及其应用 21.1",
    "description": "知道电磁波的产生和传播，电磁波可以在真空中传播，速度 c = 3×10⁸ m/s；知道波长、频率和波速的关系 c = λf。",
    "tags": [
      "电磁波的海洋",
      "第二十一章 电磁波及其应用",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道电磁波在真空中的传播速度",
      "会用 c = λf 计算",
      "知道电磁波能在真空中传播"
    ],
    "standards": [
      {
        "id": "cps-2022:2.4.6",
        "confidence": "exact"
      }
    ],
    "mathLinks": [
      {
        "id": "cnm_022",
        "reason": "电磁波速度、频率要用科学记数法。"
      },
      {
        "id": "cnm_237",
        "reason": "波速一定时波长与频率成反比。"
      }
    ]
  },
  {
    "id": "cnp_088",
    "name": "广播、电视和移动通信",
    "parentId": "mod_phy_g9_15",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十一章 电磁波及其应用 21.2",
    "description": "了解广播、电视、移动电话利用电磁波传递信息的大致过程，知道手机既是发射台又是接收台。",
    "tags": [
      "广播、电视和移动通信",
      "第二十一章 电磁波及其应用",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道广播、电视和手机都用电磁波传递信息",
      "知道手机既能发射又能接收电磁波"
    ],
    "standards": [
      {
        "id": "cps-2022:2.4.6",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:5.2.3",
        "confidence": "exact"
      }
    ]
  },
  {
    "id": "cnp_089",
    "name": "卫星通信和光纤通信",
    "parentId": "mod_phy_g9_15",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "运动和相互作用",
    "chapter": "九全 第二十一章 电磁波及其应用 21.3",
    "description": "了解卫星通信（如北斗卫星导航系统）、光纤通信的特点；知道光纤是利用激光在光导纤维中多次反射传递信息。",
    "tags": [
      "卫星通信和光纤通信",
      "第二十一章 电磁波及其应用",
      "运动和相互作用"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道光纤通信利用激光在光纤内反射传播",
      "知道卫星通信和北斗系统利用电磁波"
    ],
    "standards": [
      {
        "id": "cps-2022:2.4.6",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:5.2.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:5.3.3",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_090",
    "name": "能源利用的现状和面临的挑战",
    "parentId": "mod_phy_g9_16",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第二十二章 能源与可持续发展 22.1",
    "description": "知道一次能源和二次能源、可再生能源和不可再生能源，了解化石能源的使用现状和带来的环境问题，知道能量的转化和转移具有方向性。",
    "tags": [
      "能源利用的现状和面临的挑战",
      "第二十二章 能源与可持续发展",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "能区分可再生能源和不可再生能源",
      "能举出化石能源带来的环境问题",
      "知道能量转化具有方向性"
    ],
    "standards": [
      {
        "id": "cps-2022:3.6.1",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.5.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:5.3.1",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_091",
    "name": "新能源的发展",
    "parentId": "mod_phy_g9_16",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "能量",
    "chapter": "九全 第二十二章 能源与可持续发展 22.2",
    "description": "了解核能（裂变、聚变）、太阳能、风能等新能源，知道核电站利用核裂变、太阳内部发生核聚变，知道核能利用可能带来的问题。",
    "tags": [
      "新能源的发展",
      "第二十二章 能源与可持续发展",
      "能量"
    ],
    "status": "published",
    "mastery_criteria": [
      "知道核电站利用核裂变",
      "知道太阳能来自太阳内部的核聚变",
      "知道核能利用的优点和风险"
    ],
    "standards": [
      {
        "id": "cps-2022:3.6.2",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:3.6.1",
        "confidence": "inferred"
      },
      {
        "id": "cps-2022:5.3.2",
        "confidence": "inferred"
      }
    ]
  },
  {
    "id": "cnp_092",
    "name": "跨学科实践：为节约能源设计方案",
    "parentId": "mod_phy_g9_17",
    "level": 3,
    "grade": [
      "九年级"
    ],
    "semester": [
      "全一册"
    ],
    "domain": "跨学科实践",
    "chapter": "九全 第二十二章 能源与可持续发展 22.3",
    "description": "调查学校或家庭的能源使用情况，运用效率、电功率等知识估算节能效果，设计可行的节约能源方案，体会可持续发展的重要性。",
    "tags": [
      "跨学科实践：为节约能源设计方案",
      "第二十二章 能源与可持续发展",
      "跨学科实践"
    ],
    "status": "published",
    "mastery_criteria": [
      "能估算节能措施的节约量",
      "能提出合理可行的节能方案"
    ],
    "standards": [
      {
        "id": "cps-2022:3.6.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:5.1.3",
        "confidence": "exact"
      },
      {
        "id": "cps-2022:5.3.1",
        "confidence": "inferred"
      }
    ]
  }
];
