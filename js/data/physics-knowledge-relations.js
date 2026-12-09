/**
 * 初中物理知识图谱先修与关联边数据（V2.0：共 123 条先修边）
 * 数据来源：pure-math-taxonomy-main/data/dependencies.json
 * 挂接全局 window.PHYSICS_KNOWLEDGE_RELATIONS，按需懒加载。
 */
window.PHYSICS_KNOWLEDGE_RELATIONS = [
  {
    "source": "cnp_001",
    "target": "cnp_002",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「运动的描述」会用到「长度和时间的测量」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_001",
    "target": "cnp_003",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「运动的快慢」要先会「长度和时间的测量」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_002",
    "target": "cnp_003",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「运动的快慢」会用到「运动的描述」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_003",
    "target": "cnp_004",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「速度的测量」要先会「运动的快慢」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_005",
    "target": "cnp_006",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「声音的特性」要先会「声音的产生与传播」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_006",
    "target": "cnp_007",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「声的利用」会用到「声音的特性」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_003",
    "target": "cnp_007",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「声的利用」会用到「运动的快慢」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_006",
    "target": "cnp_008",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「噪声的危害和控制」会用到「声音的特性」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_008",
    "target": "cnp_009",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：制作隔音房间模型」要先会「噪声的危害和控制」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_010",
    "target": "cnp_011",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「熔化和凝固」要先会「温度」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_010",
    "target": "cnp_012",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「汽化和液化」要先会「温度」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_011",
    "target": "cnp_012",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「汽化和液化」会用到「熔化和凝固」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_011",
    "target": "cnp_013",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「升华和凝华」要先会「熔化和凝固」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_012",
    "target": "cnp_013",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「升华和凝华」要先会「汽化和液化」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_013",
    "target": "cnp_014",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：探索厨房中的物态变化问题」要先会「升华和凝华」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_015",
    "target": "cnp_016",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「光的反射」要先会「光的直线传播」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_016",
    "target": "cnp_017",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「平面镜成像」要先会「光的反射」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_016",
    "target": "cnp_018",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「光的折射」会用到「光的反射」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_015",
    "target": "cnp_018",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「光的折射」要先会「光的直线传播」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_018",
    "target": "cnp_019",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「光的色散」要先会「光的折射」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_018",
    "target": "cnp_020",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「透镜」要先会「光的折射」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_020",
    "target": "cnp_021",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「生活中的透镜」要先会「透镜」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_021",
    "target": "cnp_022",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「凸透镜成像的规律」要先会「生活中的透镜」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_022",
    "target": "cnp_023",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「眼睛和眼镜」要先会「凸透镜成像的规律」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_022",
    "target": "cnp_024",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：制作望远镜」要先会「凸透镜成像的规律」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_025",
    "target": "cnp_026",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「密度」要先会「质量」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_026",
    "target": "cnp_027",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「测量液体和固体的密度」要先会「密度」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_027",
    "target": "cnp_028",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「密度的应用」要先会「测量液体和固体的密度」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_002",
    "target": "cnp_029",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「力」会用到「运动的描述」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_029",
    "target": "cnp_030",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「弹力」要先会「力」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_030",
    "target": "cnp_031",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「重力」会用到「弹力」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_025",
    "target": "cnp_031",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「重力」要先会「质量」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_029",
    "target": "cnp_032",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「牛顿第一定律」要先会「力」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_032",
    "target": "cnp_033",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「二力平衡」要先会「牛顿第一定律」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_031",
    "target": "cnp_033",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「二力平衡」要先会「重力」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_033",
    "target": "cnp_034",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「摩擦力」要先会「二力平衡」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_033",
    "target": "cnp_035",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「同一直线上二力的合成」要先会「二力平衡」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_031",
    "target": "cnp_036",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「压强」要先会「重力」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_033",
    "target": "cnp_036",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「压强」会用到「二力平衡」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_036",
    "target": "cnp_037",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「液体的压强」要先会「压强」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_026",
    "target": "cnp_037",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「液体的压强」要先会「密度」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_037",
    "target": "cnp_038",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「大气压强」要先会「液体的压强」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_038",
    "target": "cnp_039",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：制作简易活塞式抽水机」要先会「大气压强」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_038",
    "target": "cnp_040",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「流体压强与流速的关系」要先会「大气压强」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_037",
    "target": "cnp_041",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「浮力」要先会「液体的压强」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_035",
    "target": "cnp_041",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「浮力」会用到「同一直线上二力的合成」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_041",
    "target": "cnp_042",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「阿基米德原理」要先会「浮力」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_026",
    "target": "cnp_042",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「阿基米德原理」要先会「密度」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_031",
    "target": "cnp_042",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「阿基米德原理」要先会「重力」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_042",
    "target": "cnp_043",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「物体的浮沉条件及应用」要先会「阿基米德原理」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_033",
    "target": "cnp_043",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「物体的浮沉条件及应用」要先会「二力平衡」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_043",
    "target": "cnp_044",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：制作微型密度计」要先会「物体的浮沉条件及应用」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_029",
    "target": "cnp_045",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「功」要先会「力」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_031",
    "target": "cnp_045",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「功」要先会「重力」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_045",
    "target": "cnp_046",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「功率」要先会「功」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_003",
    "target": "cnp_046",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「功率」要先会「运动的快慢」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_045",
    "target": "cnp_047",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「动能和势能」要先会「功」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_047",
    "target": "cnp_048",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「机械能及其转化」要先会「动能和势能」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_033",
    "target": "cnp_049",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「杠杆」要先会「二力平衡」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_031",
    "target": "cnp_049",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「杠杆」要先会「重力」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_049",
    "target": "cnp_050",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：制作简易杆秤」要先会「杠杆」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_049",
    "target": "cnp_051",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「滑轮」要先会「杠杆」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_051",
    "target": "cnp_052",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「机械效率」要先会「滑轮」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_045",
    "target": "cnp_052",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「机械效率」要先会「功」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_010",
    "target": "cnp_053",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「热量 比热容」要先会「温度」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_025",
    "target": "cnp_053",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「热量 比热容」要先会「质量」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_054",
    "target": "cnp_055",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「内能」要先会「分子动理论的初步知识」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_053",
    "target": "cnp_055",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「内能」会用到「热量 比热容」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_055",
    "target": "cnp_056",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「能量的转化与守恒」要先会「内能」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_048",
    "target": "cnp_056",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「能量的转化与守恒」要先会「机械能及其转化」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_055",
    "target": "cnp_057",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「热机」要先会「内能」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_056",
    "target": "cnp_057",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「热机」会用到「能量的转化与守恒」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_057",
    "target": "cnp_058",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「热机的效率」要先会「热机」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_053",
    "target": "cnp_058",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「热机的效率」要先会「热量 比热容」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_058",
    "target": "cnp_059",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：制作简易热机模型」要先会「热机的效率」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_054",
    "target": "cnp_060",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「两种电荷」会用到「分子动理论的初步知识」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_060",
    "target": "cnp_061",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电流和电路」要先会「两种电荷」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_061",
    "target": "cnp_062",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「串联电路和并联电路」要先会「电流和电路」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_061",
    "target": "cnp_063",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电流的测量」要先会「电流和电路」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_063",
    "target": "cnp_064",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「串、并联电路中电流的规律」要先会「电流的测量」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_062",
    "target": "cnp_064",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「串、并联电路中电流的规律」要先会「串联电路和并联电路」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_061",
    "target": "cnp_065",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电压」要先会「电流和电路」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_063",
    "target": "cnp_065",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「电压」会用到「电流的测量」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_065",
    "target": "cnp_066",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「串、并联电路中电压的规律」要先会「电压」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_064",
    "target": "cnp_066",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「串、并联电路中电压的规律」会用到「串、并联电路中电流的规律」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_065",
    "target": "cnp_067",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电阻」要先会「电压」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_067",
    "target": "cnp_068",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「变阻器」要先会「电阻」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_068",
    "target": "cnp_069",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：制作简易调光台灯」要先会「变阻器」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_068",
    "target": "cnp_070",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电流与电压、电阻的关系」要先会「变阻器」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_066",
    "target": "cnp_070",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「电流与电压、电阻的关系」会用到「串、并联电路中电压的规律」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_070",
    "target": "cnp_071",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「欧姆定律」要先会「电流与电压、电阻的关系」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_071",
    "target": "cnp_072",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电阻的测量」要先会「欧姆定律」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_065",
    "target": "cnp_072",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电阻的测量」要先会「电压」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_071",
    "target": "cnp_073",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「欧姆定律在串、并联电路中的应用」要先会「欧姆定律」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_066",
    "target": "cnp_073",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「欧姆定律在串、并联电路中的应用」要先会「串、并联电路中电压的规律」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_064",
    "target": "cnp_073",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「欧姆定律在串、并联电路中的应用」要先会「串、并联电路中电流的规律」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_071",
    "target": "cnp_074",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电能 电功」要先会「欧姆定律」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_045",
    "target": "cnp_074",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「电能 电功」会用到「功」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_074",
    "target": "cnp_075",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电功率」要先会「电能 电功」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_046",
    "target": "cnp_075",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「电功率」会用到「功率」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_075",
    "target": "cnp_076",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：为家庭节约用电提建议」要先会「电功率」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_075",
    "target": "cnp_077",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「焦耳定律」要先会「电功率」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_065",
    "target": "cnp_078",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「安全用电」要先会「电压」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_071",
    "target": "cnp_078",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「安全用电」会用到「欧姆定律」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_078",
    "target": "cnp_079",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「家庭电路的基本组成」要先会「安全用电」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_075",
    "target": "cnp_079",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「家庭电路的基本组成」要先会「电功率」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_062",
    "target": "cnp_079",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「家庭电路的基本组成」要先会「串联电路和并联电路」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_079",
    "target": "cnp_080",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：为家庭电路做设计」要先会「家庭电路的基本组成」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_081",
    "target": "cnp_082",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电生磁」要先会「磁现象 磁场」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_061",
    "target": "cnp_082",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电生磁」要先会「电流和电路」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_082",
    "target": "cnp_083",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电磁铁 电磁继电器」要先会「电生磁」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_082",
    "target": "cnp_084",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电动机」要先会「电生磁」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_084",
    "target": "cnp_085",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：制作简易直流电动机」要先会「电动机」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_084",
    "target": "cnp_086",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「磁生电」要先会「电动机」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_015",
    "target": "cnp_087",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「电磁波的海洋」要先会「光的直线传播」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_006",
    "target": "cnp_087",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「电磁波的海洋」会用到「声音的特性」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_087",
    "target": "cnp_088",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「广播、电视和移动通信」要先会「电磁波的海洋」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_088",
    "target": "cnp_089",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「卫星通信和光纤通信」要先会「广播、电视和移动通信」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_016",
    "target": "cnp_089",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「卫星通信和光纤通信」会用到「光的反射」里的知识。",
    "status": "reviewed"
  },
  {
    "source": "cnp_056",
    "target": "cnp_090",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「能源利用的现状和面临的挑战」要先会「能量的转化与守恒」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_090",
    "target": "cnp_091",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「新能源的发展」要先会「能源利用的现状和面临的挑战」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_091",
    "target": "cnp_092",
    "relation": "prerequisite",
    "strength": "hard",
    "description": "学「跨学科实践：为节约能源设计方案」要先会「新能源的发展」。",
    "status": "reviewed"
  },
  {
    "source": "cnp_076",
    "target": "cnp_092",
    "relation": "prerequisite",
    "strength": "soft",
    "description": "「跨学科实践：为节约能源设计方案」会用到「跨学科实践：为家庭节约用电提建议」里的知识。",
    "status": "reviewed"
  }
];
