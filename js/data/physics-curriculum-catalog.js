/**
 * 初中物理（人教版2024全22章，兼容2012版别名）教材章节标准目录
 * 挂接全局 window.PHYSICS_CURRICULUM_CATALOG，按需懒加载。
 */
(function () {
  const PHYSICS_CURRICULUM_CATALOG = [
    {
      id: "phy_g8_c1",
      grade: "初二",
      procGrade: "八年级",
      semester: "上册",
      chapterGroup: "第一章 机械运动",
      aliases: ["第一章 机械运动", "机械运动", "八年级上册 第一章 机械运动"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c1_s1", code: "1.1", title: "1.1 长度和时间的测量", procedureIds: [], fallback: false },
        { id: "phy_g8_c1_s2", code: "1.2", title: "1.2 运动的描述", procedureIds: [], fallback: false },
        { id: "phy_g8_c1_s3", code: "1.3", title: "1.3 运动的快慢", procedureIds: [], fallback: false },
        { id: "phy_g8_c1_s4", code: "1.4", title: "1.4 速度的测量", procedureIds: [], fallback: false },
        { id: "phy_g8_c1_fallback", code: "1.综合", title: "第一章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c2",
      grade: "初二",
      procGrade: "八年级",
      semester: "上册",
      chapterGroup: "第二章 声现象",
      aliases: ["第二章 声现象", "声现象", "八年级上册 第二章 声现象"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c2_s1", code: "2.1", title: "2.1 声音的产生与传播", procedureIds: [], fallback: false },
        { id: "phy_g8_c2_s2", code: "2.2", title: "2.2 声音的特性", procedureIds: [], fallback: false },
        { id: "phy_g8_c2_s3", code: "2.3", title: "2.3 声的利用", procedureIds: [], fallback: false },
        { id: "phy_g8_c2_s4", code: "2.4", title: "2.4 噪声的危害和控制", procedureIds: [], fallback: false },
        { id: "phy_g8_c2_fallback", code: "2.综合", title: "第二章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c3",
      grade: "初二",
      procGrade: "八年级",
      semester: "上册",
      chapterGroup: "第三章 物态变化",
      aliases: ["第三章 物态变化", "物态变化", "八年级上册 第三章 物态变化"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c3_s1", code: "3.1", title: "3.1 温度", procedureIds: [], fallback: false },
        { id: "phy_g8_c3_s2", code: "3.2", title: "3.2 熔化和凝固", procedureIds: [], fallback: false },
        { id: "phy_g8_c3_s3", code: "3.3", title: "3.3 汽化和液化", procedureIds: [], fallback: false },
        { id: "phy_g8_c3_s4", code: "3.4", title: "3.4 升华和凝华", procedureIds: [], fallback: false },
        { id: "phy_g8_c3_s5", code: "3.5", title: "3.5 跨学科实践：探索厨房中的物态变化问题", procedureIds: [], fallback: false },
        { id: "phy_g8_c3_fallback", code: "3.综合", title: "第三章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c4",
      grade: "初二",
      procGrade: "八年级",
      semester: "上册",
      chapterGroup: "第四章 光现象",
      aliases: ["第四章 光现象", "光现象", "八年级上册 第四章 光现象"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c4_s1", code: "4.1", title: "4.1 光的直线传播", procedureIds: [], fallback: false },
        { id: "phy_g8_c4_s2", code: "4.2", title: "4.2 光的反射", procedureIds: [], fallback: false },
        { id: "phy_g8_c4_s3", code: "4.3", title: "4.3 平面镜成像", procedureIds: [], fallback: false },
        { id: "phy_g8_c4_s4", code: "4.4", title: "4.4 光的折射", procedureIds: [], fallback: false },
        { id: "phy_g8_c4_s5", code: "4.5", title: "4.5 光的色散", procedureIds: [], fallback: false },
        { id: "phy_g8_c4_fallback", code: "4.综合", title: "第四章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c5",
      grade: "初二",
      procGrade: "八年级",
      semester: "上册",
      chapterGroup: "第五章 透镜及其应用",
      aliases: ["第五章 透镜及其应用", "透镜及其应用", "八年级上册 第五章 透镜及其应用"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c5_s1", code: "5.1", title: "5.1 透镜", procedureIds: ["PP02"], fallback: false },
        { id: "phy_g8_c5_s2", code: "5.2", title: "5.2 生活中的透镜", procedureIds: [], fallback: false },
        { id: "phy_g8_c5_s3", code: "5.3", title: "5.3 凸透镜成像的规律", procedureIds: [], fallback: false },
        { id: "phy_g8_c5_s4", code: "5.4", title: "5.4 眼睛和眼镜", procedureIds: [], fallback: false },
        { id: "phy_g8_c5_s5", code: "5.5", title: "5.5 跨学科实践：制作简易望远镜", procedureIds: [], fallback: false },
        { id: "phy_g8_c5_fallback", code: "5.综合", title: "第五章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c6",
      grade: "初二",
      procGrade: "八年级",
      semester: "上册",
      chapterGroup: "第六章 质量与密度",
      aliases: ["第六章 质量与密度", "质量与密度", "八年级上册 第六章 质量与密度"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c6_s1", code: "6.1", title: "6.1 质量", procedureIds: [], fallback: false },
        { id: "phy_g8_c6_s2", code: "6.2", title: "6.2 密度", procedureIds: [], fallback: false },
        { id: "phy_g8_c6_s3", code: "6.3", title: "6.3 测量液体和固体的密度", procedureIds: [], fallback: false },
        { id: "phy_g8_c6_s4", code: "6.4", title: "6.4 密度的应用", procedureIds: [], fallback: false },
        { id: "phy_g8_c6_fallback", code: "6.综合", title: "第六章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c7",
      grade: "初二",
      procGrade: "八年级",
      semester: "下册",
      chapterGroup: "第七章 力",
      aliases: ["第七章 力", "力", "八年级下册 第七章 力"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c7_s1", code: "7.1", title: "7.1 力", procedureIds: [], fallback: false },
        { id: "phy_g8_c7_s2", code: "7.2", title: "7.2 弹力", procedureIds: [], fallback: false },
        { id: "phy_g8_c7_s3", code: "7.3", title: "7.3 重力", procedureIds: [], fallback: false },
        { id: "phy_g8_c7_fallback", code: "7.综合", title: "第七章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c8",
      grade: "初二",
      procGrade: "八年级",
      semester: "下册",
      chapterGroup: "第八章 运动和力",
      aliases: ["第八章 运动和力", "运动和力", "八年级下册 第八章 运动和力"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c8_s1", code: "8.1", title: "8.1 牛顿第一定律", procedureIds: [], fallback: false },
        { id: "phy_g8_c8_s2", code: "8.2", title: "8.2 二力平衡", procedureIds: [], fallback: false },
        { id: "phy_g8_c8_s3", code: "8.3", title: "8.3 摩擦力", procedureIds: [], fallback: false },
        { id: "phy_g8_c8_fallback", code: "8.综合", title: "第八章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c9",
      grade: "初二",
      procGrade: "八年级",
      semester: "下册",
      chapterGroup: "第九章 压强",
      aliases: ["第九章 压强", "压强", "八年级下册 第九章 压强"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c9_s1", code: "9.1", title: "9.1 压强", procedureIds: [], fallback: false },
        { id: "phy_g8_c9_s2", code: "9.2", title: "9.2 液体的压强", procedureIds: [], fallback: false },
        { id: "phy_g8_c9_s3", code: "9.3", title: "9.3 大气压强", procedureIds: [], fallback: false },
        { id: "phy_g8_c9_s4", code: "9.4", title: "9.4 流体压强与流速的关系", procedureIds: [], fallback: false },
        { id: "phy_g8_c9_fallback", code: "9.综合", title: "第九章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c10",
      grade: "初二",
      procGrade: "八年级",
      semester: "下册",
      chapterGroup: "第十章 浮力",
      aliases: ["第十章 浮力", "浮力", "八年级下册 第十章 浮力"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c10_s1", code: "10.1", title: "10.1 浮力", procedureIds: [], fallback: false },
        { id: "phy_g8_c10_s2", code: "10.2", title: "10.2 阿基米德原理", procedureIds: [], fallback: false },
        { id: "phy_g8_c10_s3", code: "10.3", title: "10.3 物体的浮沉条件及应用", procedureIds: [], fallback: false },
        { id: "phy_g8_c10_fallback", code: "10.综合", title: "第十章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c11",
      grade: "初二",
      procGrade: "八年级",
      semester: "下册",
      chapterGroup: "第十一章 功和机械能",
      aliases: ["第十一章 功和机械能", "功和机械能", "八年级下册 第十一章 功和机械能"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c11_s1", code: "11.1", title: "11.1 功", procedureIds: [], fallback: false },
        { id: "phy_g8_c11_s2", code: "11.2", title: "11.2 功率", procedureIds: [], fallback: false },
        { id: "phy_g8_c11_s3", code: "11.3", title: "11.3 动能和势能", procedureIds: [], fallback: false },
        { id: "phy_g8_c11_s4", code: "11.4", title: "11.4 机械能及其转化", procedureIds: [], fallback: false },
        { id: "phy_g8_c11_fallback", code: "11.综合", title: "第十一章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g8_c12",
      grade: "初二",
      procGrade: "八年级",
      semester: "下册",
      chapterGroup: "第十二章 简单机械",
      aliases: ["第十二章 简单机械", "简单机械", "八年级下册 第十二章 简单机械"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g8_c12_s1", code: "12.1", title: "12.1 杠杆", procedureIds: ["PP03"], fallback: false },
        { id: "phy_g8_c12_s2", code: "12.2", title: "12.2 滑轮", procedureIds: [], fallback: false },
        { id: "phy_g8_c12_s3", code: "12.3", title: "12.3 机械效率", procedureIds: [], fallback: false },
        { id: "phy_g8_c12_fallback", code: "12.综合", title: "第十二章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c13",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第十三章 内能",
      aliases: ["第十三章 内能", "内能", "九年级全一册 第十三章 内能"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c13_s1", code: "13.1", title: "13.1 热量 比热容", procedureIds: [], fallback: false },
        { id: "phy_g9_c13_s2", code: "13.2", title: "13.2 分子动理论的初步知识", procedureIds: [], fallback: false },
        { id: "phy_g9_c13_s3", code: "13.3", title: "13.3 内能", procedureIds: [], fallback: false },
        { id: "phy_g9_c13_fallback", code: "13.综合", title: "第十三章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c14",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第十四章 内能的利用",
      aliases: ["第十四章 内能的利用", "内能的利用", "九年级全一册 第十四章 内能的利用"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c14_s1", code: "14.1", title: "14.1 能量的转化与守恒", procedureIds: [], fallback: false },
        { id: "phy_g9_c14_s2", code: "14.2", title: "14.2 热机", procedureIds: [], fallback: false },
        { id: "phy_g9_c14_s3", code: "14.3", title: "14.3 热机的效率", procedureIds: [], fallback: false },
        { id: "phy_g9_c14_fallback", code: "14.综合", title: "第十四章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c15",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第十五章 电流和电路",
      aliases: ["第十五章 电流和电路", "电流和电路", "九年级全一册 第十五章 电流和电路"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c15_s1", code: "15.1", title: "15.1 两种电荷", procedureIds: [], fallback: false },
        { id: "phy_g9_c15_s2", code: "15.2", title: "15.2 电流和电路", procedureIds: [], fallback: false },
        { id: "phy_g9_c15_s3", code: "15.3", title: "15.3 串联和并联", procedureIds: [], fallback: false },
        { id: "phy_g9_c15_s4", code: "15.4", title: "15.4 电流的测量", procedureIds: [], fallback: false },
        { id: "phy_g9_c15_s5", code: "15.5", title: "15.5 串、并联电路中电流的规律", procedureIds: [], fallback: false },
        { id: "phy_g9_c15_fallback", code: "15.综合", title: "第十五章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c16",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第十六章 电压 电阻",
      aliases: ["第十六章 电压 电阻", "电压 电阻", "九年级全一册 第十六章 电压 电阻"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c16_s1", code: "16.1", title: "16.1 电压", procedureIds: [], fallback: false },
        { id: "phy_g9_c16_s2", code: "16.2", title: "16.2 串、并联电路中电压的规律", procedureIds: [], fallback: false },
        { id: "phy_g9_c16_s3", code: "16.3", title: "16.3 电阻", procedureIds: [], fallback: false },
        { id: "phy_g9_c16_s4", code: "16.4", title: "16.4 变阻器", procedureIds: [], fallback: false },
        { id: "phy_g9_c16_fallback", code: "16.综合", title: "第十六章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c17",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第十七章 欧姆定律",
      aliases: ["第十七章 欧姆定律", "欧姆定律", "九年级全一册 第十七章 欧姆定律"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c17_s1", code: "17.1", title: "17.1 电流与电压、电阻的关系", procedureIds: [], fallback: false },
        { id: "phy_g9_c17_s2", code: "17.2", title: "17.2 欧姆定律", procedureIds: [], fallback: false },
        { id: "phy_g9_c17_s3", code: "17.3", title: "17.3 电阻的测量", procedureIds: [], fallback: false },
        { id: "phy_g9_c17_s4", code: "17.4", title: "17.4 欧姆定律在串、并联电路中的应用", procedureIds: ["PP01"], fallback: false },
        { id: "phy_g9_c17_fallback", code: "17.综合", title: "第十七章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c18",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第十八章 电功率",
      aliases: ["第十八章 电功率", "电功率", "九年级全一册 第十八章 电功率"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c18_s1", code: "18.1", title: "18.1 电能 电功", procedureIds: [], fallback: false },
        { id: "phy_g9_c18_s2", code: "18.2", title: "18.2 电功率", procedureIds: [], fallback: false },
        { id: "phy_g9_c18_s3", code: "18.3", title: "18.3 跨学科实践：为家庭节约用电提建议", procedureIds: [], fallback: false },
        { id: "phy_g9_c18_s4", code: "18.4", title: "18.4 焦耳定律", procedureIds: [], fallback: false },
        { id: "phy_g9_c18_fallback", code: "18.综合", title: "第十八章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c19",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第十九章 生活用电",
      aliases: ["第十九章 生活用电", "生活用电", "九年级全一册 第十九章 生活用电"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c19_s1", code: "19.1", title: "19.1 安全用电", procedureIds: [], fallback: false },
        { id: "phy_g9_c19_s2", code: "19.2", title: "19.2 家庭电路的基本组成", procedureIds: [], fallback: false },
        { id: "phy_g9_c19_s3", code: "19.3", title: "19.3 跨学科实践：为家庭电路做设计", procedureIds: [], fallback: false },
        { id: "phy_g9_c19_fallback", code: "19.综合", title: "第十九章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c20",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第二十章 电与磁",
      aliases: ["第二十章 电与磁", "电与磁", "九年级全一册 第二十章 电与磁"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c20_s1", code: "20.1", title: "20.1 磁现象 磁场", procedureIds: [], fallback: false },
        { id: "phy_g9_c20_s2", code: "20.2", title: "20.2 电生磁", procedureIds: [], fallback: false },
        { id: "phy_g9_c20_s3", code: "20.3", title: "20.3 电磁铁 电磁继电器", procedureIds: [], fallback: false },
        { id: "phy_g9_c20_s4", code: "20.4", title: "20.4 电动机", procedureIds: [], fallback: false },
        { id: "phy_g9_c20_s5", code: "20.5", title: "20.5 跨学科实践：制作简易直流电动机", procedureIds: [], fallback: false },
        { id: "phy_g9_c20_s6", code: "20.6", title: "20.6 磁生电", procedureIds: [], fallback: false },
        { id: "phy_g9_c20_fallback", code: "20.综合", title: "第二十章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c21",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第二十一章 电磁波及其应用",
      aliases: [
        "第二十一章 电磁波及其应用",
        "第二十一章 信息的传递",
        "电磁波及其应用",
        "信息的传递",
        "九年级全一册 第二十一章 电磁波及其应用"
      ],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c21_s1", code: "21.1", title: "21.1 电磁波的海洋", procedureIds: [], fallback: false },
        { id: "phy_g9_c21_s2", code: "21.2", title: "21.2 广播、电视和移动通信", procedureIds: [], fallback: false },
        { id: "phy_g9_c21_s3", code: "21.3", title: "21.3 卫星通信和光纤通信", procedureIds: [], fallback: false },
        { id: "phy_g9_c21_fallback", code: "21.综合", title: "第二十一章 综合与待细化", procedureIds: [], fallback: true }
      ]
    },
    {
      id: "phy_g9_c22",
      grade: "初三",
      procGrade: "九年级",
      semester: "全一册",
      chapterGroup: "第二十二章 能源与可持续发展",
      aliases: ["第二十二章 能源与可持续发展", "能源与可持续发展", "九年级全一册 第二十二章 能源与可持续发展"],
      includeFinishedPapers: [],
      sections: [
        { id: "phy_g9_c22_s1", code: "22.1", title: "22.1 能源利用的现状和面临的挑战", procedureIds: [], fallback: false },
        { id: "phy_g9_c22_s2", code: "22.2", title: "22.2 核能", procedureIds: [], fallback: false },
        { id: "phy_g9_c22_s3", code: "22.3", title: "22.3 太阳能", procedureIds: [], fallback: false },
        { id: "phy_g9_c22_s4", code: "22.4", title: "22.4 能源与可持续发展", procedureIds: [], fallback: false },
        { id: "phy_g9_c22_fallback", code: "22.综合", title: "第二十二章 综合与待细化", procedureIds: [], fallback: true }
      ]
    }
  ];

  window.PHYSICS_CURRICULUM_CATALOG = PHYSICS_CURRICULUM_CATALOG;
})();
