// 题典网「非程序性题目小节与定位标签增量映射表」(question-catalog-map.js)
// 已接入章节：七年级 第1–5章 + 八年级 第14–18章 + 九年级 第25、27、29章
// 仅收录未出现在 question-procedures.js 试点 Pxx 中的同章题目；pedagogyTag 取值：procedural_bank | comprehensive
(function () {
  const QUESTION_CATALOG_MAP = {
  "g7_2_46": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q4": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "g7_2_51": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_52": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_55": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_59": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_61": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_62": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_66": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_67": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_70": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_71": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_79": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "g7_2_80": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_81": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_82": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_83": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_84": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_85": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "g7_2_86": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_87": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_88": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_89": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_90": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_91": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "g7_2_92": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_93": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_6": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_test_8": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_10": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_11": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_12": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_16": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_18": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_19": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_20": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_21": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_23": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_test_24": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch4_test_25": {
    "sectionId": "g7_c4_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_1": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_2": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_6": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_8": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_9": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_10": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "g8_lh_mid_q21": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_4": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_8": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_1": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_2": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_3": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_4": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g8_df_mid_q8": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q10": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g8_lh_mid_q19": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_3_4": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_3_5": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_3_8": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_4_6": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "g8_df_mid_q20": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_5_3": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_5_5": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_5_6": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_5_11": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_5_12": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "iso_5": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_5": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_8": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_9": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_10": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_4": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_5": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_2_6": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_8": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_9": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_12": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_13": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_14": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "jjym_q3": {
    "sectionId": "g8_c15_s4",
    "pedagogyTag": "procedural_bank"
  },
  "jjym_q5": {
    "sectionId": "g8_c15_s4",
    "pedagogyTag": "procedural_bank"
  },
  "jjym_q8": {
    "sectionId": "g8_c15_s4",
    "pedagogyTag": "procedural_bank"
  },
  "jjym_q9": {
    "sectionId": "g8_c15_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_test_b_q1": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q2": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q3": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q4": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q5": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q6": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q7": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q8": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q9": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q10": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q11": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q12": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q13": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q14": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q15": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q16": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q17": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q18": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q19": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q20": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q21": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q22": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q23": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q24": {
    "sectionId": "g8_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch15_test_b_q25": {
    "sectionId": "g8_c15_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_b_q5": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_b_q10": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_b_q13": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_b_q15": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_g_q3": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_g_q5": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_g_q9": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_g_q10": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_g_q11": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_g_q13": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_g_q14": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_g_q15": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_b_q12": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_b_q13": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_b_q14": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_b_q15": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_g_q11": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_g_q12": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_g_q13": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_g_q14": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_g_q15": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_b_q1": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_b_q4": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_b_q7": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_b_q8": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_b_q9": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_b_q10": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_b_q11": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_b_q12": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_b_q13": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_b_q14": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_b_q15": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_g_q1": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q2": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q3": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q4": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q5": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q6": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q7": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q8": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q9": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_g_q10": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_g_q11": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q12": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q13": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_g_q14": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_g_q15": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_2_l1_b_q2": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_b_q3": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_b_q4": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_b_q7": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_b_q8": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_b_q9": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_b_q10": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_b_q12": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_2_l1_b_q13": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_b_q15": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_g_q3": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_g_q4": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_g_q5": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_g_q7": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_2_l1_g_q8": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_g_q9": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_g_q10": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_g_q12": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l1_g_q13": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_2_l1_g_q15": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_b_q8": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_b_q13": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_b_q15": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_g_q5": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_g_q6": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_1_1_g_q8": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_g_q13": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_g_q14": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_g_q15": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_t_q6": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_t_q7": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_1_1_t_q8": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_t_q9": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_1_1_t_q12": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_t_q13": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_1_t_q15": {
    "sectionId": "g7_c4_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_2_b_q7": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_2_g_q7": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_2_t_q6": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_1_2_t_q7": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_2_t_q11": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_1_2_t_q13": {
    "sectionId": "g7_c4_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_b_q15": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_g_q1": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_g_q2": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_g_q11": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_1_g_q12": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_t_q1": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_t_q2": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_t_q4": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_t_q5": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_t_q6": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_1_t_q7": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_1_t_q9": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_b_q5": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_b_q6": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_b_q9": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "procedural_featured"
  },
  "ch4_2_2_b_q10": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "procedural_featured"
  },
  "ch4_2_2_b_q14": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_2_g_q6": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_2_g_q10": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "procedural_featured"
  },
  "ch4_2_2_g_q15": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_t_q6": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "procedural_featured"
  },
  "ch4_2_2_t_q8": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_t_q9": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_t_q10": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_t_q11": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_t_q12": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_t_q13": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_t_q14": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_2_t_q15": {
    "sectionId": "g7_c4_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_b_q2": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_b_q3": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_b_q4": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_b_q5": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_b_q6": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_b_q8": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_b_q9": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_b_q10": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_3_b_q11": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_b_q15": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q2": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_3_g_q3": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q4": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_3_g_q5": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_3_g_q6": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q7": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q8": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q9": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_3_g_q10": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q11": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q12": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q13": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q14": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_g_q15": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q2": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q3": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q5": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q6": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch4_2_3_t_q8": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q9": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q10": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q12": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q13": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q14": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch4_2_3_t_q15": {
    "sectionId": "g7_c4_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "prop_1": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "prop_2": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "prop_3": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "prop_4": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "prop_10": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "prop_12": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "prop_13": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "prop_14": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "prop_15": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "prop_17": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "prop_19": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "prop_21": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "prop_23": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "sas_2": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "sas_5": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sas_6": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sas_7": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sas_8": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sas_9": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sas_10": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sas_14": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "sas_16": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sas_17": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sas_19": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "sas_20": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "sas_21": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "sas_23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "asa_3": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "asa_4": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "asa_5": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "asa_6": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "asa_11": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "aas_3": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "aas_7": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "aas_8": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "aas_9": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "aas_10": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "aas_11": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "aas_12": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sss_3": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "sss_6": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "sss_9": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sss_10": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "sss_11": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "sss_14": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "bis_4": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_6": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "procedural_bank"
  },
  "bis_9": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_10": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "procedural_bank"
  },
  "bis_11": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "procedural_bank"
  },
  "bis_12": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_13": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_14": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_17": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "procedural_bank"
  },
  "bis_18": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "procedural_bank"
  },
  "bis_24": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_25": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_26": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_27": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_28": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "bis_30": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "g8_df_mid_q4": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_df_mid_q6": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_df_mid_q17": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q7": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q11": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q12": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q17": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q22": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_lh_mid_q23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch16_1_1_9": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_1_1_14": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_1_1_15": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_df_mid_q18": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_1_2_3": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_1_2_4": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_1_2_5": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_1_2_6": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_1_2_10": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_1_2_14": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_1_2": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_1_5": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_1_6": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_1_8": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_1_9": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_1_11": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_1_17": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_5": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_7": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_2_15": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_3_3": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_5": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_6": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_9": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_10": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_3_11": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_3_12": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_14": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_15": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "g8_df_mid_q21": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_4_4": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_4_8": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_4_9": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_5_5": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_1_q2": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_1_q5": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_q6": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_1_q7": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_q12": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_q15": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g8_df_mid_q22": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_q5": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_q6": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_q11": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_q12": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_q14": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_q15": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_2_q4": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_2_q5": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_2_q6": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_2_q11": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_2_q12": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_2_q15": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_test_b_q1": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q2": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q3": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q5": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q6": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q7": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q8": {
    "sectionId": "g8_c16_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch16_test_b_q10": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q11": {
    "sectionId": "g8_c16_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch16_test_b_q12": {
    "sectionId": "g8_c16_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch16_test_b_q14": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q15": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q16": {
    "sectionId": "g8_c16_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch16_test_b_q17": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q18": {
    "sectionId": "g8_c16_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch16_test_b_q19": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q20": {
    "sectionId": "g8_c16_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch16_test_b_q21": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_test_b_q22": {
    "sectionId": "g8_c16_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch16_test_b_q23": {
    "sectionId": "g8_c16_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch16_test_b_q25": {
    "sectionId": "g8_c16_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_1_q12": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_2_q6": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_2_q11": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_2_q13": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_2_q14": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_2_q15": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_1_q2": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_1_q4": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_1_q5": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_1_q6": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_1_q11": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_1_q14": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_1_q15": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_2_q6": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_2_q7": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_2_q11": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_2_q12": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_2_q15": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_3_q3": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_3_q4": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_3_q10": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_3_q11": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_3_q12": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_3_q13": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q1": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q2": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q3": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q4": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q5": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q6": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q7": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q8": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q10": {
    "sectionId": "g8_c17_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch17_test_b_q11": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q12": {
    "sectionId": "g8_c17_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch17_test_b_q13": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q14": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q15": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q17": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q18": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q19": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q20": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_test_b_q21": {
    "sectionId": "g8_c17_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch17_test_b_q22": {
    "sectionId": "g8_c17_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch17_test_b_q23": {
    "sectionId": "g8_c17_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch17_test_b_q24": {
    "sectionId": "g8_c17_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch17_test_b_q25": {
    "sectionId": "g8_c17_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g8_df_mid_q12": {
    "sectionId": "g8_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_q2": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_q3": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_q4": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_q2": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_q4": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_q7": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_q8": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_q11": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_3_q15": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_1_4_q4": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_1_4_q9": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_2_1_q4": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_1_q2": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_2_q2": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_2_q3": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_2_q5": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_2_q7": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_2_q8": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_3_q5": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_3_q6": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_3_q9": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_3_q11": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_3_q15": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_1": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_2": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_5": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_17": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_18": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_19": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_20": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_21": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_22": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_1_23": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_1_13": {
    "sectionId": "g7_c1_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_2_4": {
    "sectionId": "g7_c1_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_2_13": {
    "sectionId": "g7_c1_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_2_21": {
    "sectionId": "g7_c1_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_2_22": {
    "sectionId": "g7_c1_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_3_18": {
    "sectionId": "g7_c1_s2_4",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_3_21": {
    "sectionId": "g7_c1_s2_4",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_3_22": {
    "sectionId": "g7_c1_s2_4",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_3_23": {
    "sectionId": "g7_c1_s2_4",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_4_18": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "procedural_bank"
  },
  "g7_1_2_4_19": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_4_20": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_4_21": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_4_22": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_4_23": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_5_14": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_5_15": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "procedural_bank"
  },
  "g7_1_2_5_16": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "procedural_bank"
  },
  "g7_1_2_5_17": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "procedural_bank"
  },
  "g7_1_2_5_18": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "procedural_bank"
  },
  "g7_1_2_5_19": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "procedural_bank"
  },
  "g7_1_2_5_20": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "procedural_bank"
  },
  "g7_1_2_5_21": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_5_22": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "g7_1_2_5_23": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "add_1": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_5": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_6": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_8": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_12": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_13": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_14": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_15": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_16": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_17": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_18": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_19": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_20": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_21": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_22": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_23": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_27": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "add_28": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_30": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "add_33": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "add_34": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_35": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "add_36": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_37": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_39": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_40": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_41": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_42": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_43": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_44": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_45": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "add_46": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_1": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_53": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_49": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_52": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_54": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_56": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_60": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_61": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_62": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_63": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_64": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_65": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_66": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_67": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_68": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_69": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_72": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_73": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_74": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_76": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "sub_77": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "sub_78": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "sub_79": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_80": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_81": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "sub_82": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "sub_83": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_84": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_85": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_86": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_88": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_89": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_90": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_91": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_92": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "sub_93": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_2": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "op_oct30_35": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "op_oct30_47": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "op_oct30_49": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_51": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "op_oct30_52": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "op_oct30_54": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch2_3_3_8": {
    "sectionId": "g7_c2_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch2_3_3_11": {
    "sectionId": "g7_c2_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch2_3_3_13": {
    "sectionId": "g7_c2_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch2_3_3_14": {
    "sectionId": "g7_c2_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "mul1_13": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "mul1_15": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "mul2_4": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "mul2_5": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "mul2_8": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "mul2_10": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "mul2_12": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "mul2_13": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "mul2_15": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_7": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_39": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "div_5": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "div_6": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "div_7": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "div_12": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "div_15": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_27": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_48": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "exp_5": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "exp_6": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "exp_9": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "exp_11": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "exp_12": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "exp_15": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_6": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_11": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_18": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_20": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_28": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_29": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "mix_5": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "mix_7": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "mix_8": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "mix_10": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "mix_15": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_15": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_23": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_24": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_25": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_30": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_37": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_38": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_45": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_1": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_2": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_3": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_4": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_5": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_6": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_7": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_8": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_9": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_10": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_11": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_12": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_13": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_14": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_15": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_16": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_17": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_18": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_19": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_20": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_21": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_22": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_23": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_24": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch2_test_25": {
    "sectionId": "g7_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_1_17": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_1_21": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_1_22": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_1_23": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_3": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_8": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_9": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_18": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_20": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_1": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_3": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_4": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_5": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_6": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_7": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_9": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_11": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_13": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_14": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_15": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_16": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_17": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_21": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_22": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_23": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_6": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_7": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_13": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_15": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_17": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_21": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_26": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_27": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_28": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_29": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_30": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_1": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_2": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_3": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_4": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_5": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_6": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_7": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_8": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_9": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_10": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_12": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_13": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_14": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_15": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_21": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_26": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "op_oct30_46": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_1": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_10": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_11": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_14": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_16": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_22": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_23": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_34": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "alg_oct30_35": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_3": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_4": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_6": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_7": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_8": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_9": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_10": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_12": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_13": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_14": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_15": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_20": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_22": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_23": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_24": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_25": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_26": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_29": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_31": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_33": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_36": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_37": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_0": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_39": {
    "sectionId": "g7_c3_fallback",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_1_b_q4": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_g_q7": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_g_q9": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_g_q3": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_b_q10": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_3_10": {
    "sectionId": "g7_c3_s1_3",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_3_b_q9": {
    "sectionId": "g7_c3_s1_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_5": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_2_1": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_1_b_q11": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_1_g_q11": {
    "sectionId": "g7_c3_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_b_q5": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_b_q7": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_b_q13": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_g_q2": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_g_q4": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_1_2_g_q13": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_b_q3": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_b_q6": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_b_q7": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_b_q9": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_b_q10": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_b_q11": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_b_q12": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_b_q13": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_g_q1": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_g_q2": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_g_q5": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_g_q6": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_g_q7": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_g_q11": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_1_g_q12": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_b_q4": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_b_q5": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_b_q7": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_b_q8": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_b_q9": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_b_q13": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_b_q14": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_b_q15": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_g_q2": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_g_q4": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_g_q5": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch3_2_2_g_q8": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_2": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_4": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_5": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_1_1_6": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_1_1_13": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_1_1_14": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_2_1_q1": {
    "sectionId": "g7_c4_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_2_1_q3": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch5_2_1_q5": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_1_q7": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_1_q8": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_1_q9": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_1_q10": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_1_q13": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_1_q14": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_1_q15": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_2_q2": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_2_q4": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch5_2_2_q5": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_2_2_q7": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_2_q9": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_2_q10": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_2_q13": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_2_q14": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_2_q15": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "quad25_1_12": {
    "sectionId": "g9_c26_s1",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_1_25": {
    "sectionId": "g9_c25_s1",
    "pedagogyTag": "comprehensive"
  },
  "quad25_2_4": {
    "sectionId": "g9_c25_s2",
    "pedagogyTag": "comprehensive"
  },
  "quad25_2_6": {
    "sectionId": "g9_c25_s2",
    "pedagogyTag": "comprehensive"
  },
  "g9_jz_mid_q7": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_3_19": {
    "sectionId": "g9_c25_s3",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_3_20": {
    "sectionId": "g9_c25_s3",
    "pedagogyTag": "comprehensive"
  },
  "quad25_3_21": {
    "sectionId": "g9_c25_s3",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_3_22": {
    "sectionId": "g9_c25_s3",
    "pedagogyTag": "comprehensive"
  },
  "quad25_4_13": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_4_14": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "comprehensive"
  },
  "quad25_4_15": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_4_23": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_4_25": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "comprehensive"
  },
  "quad25_4_29": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "comprehensive"
  },
  "quad25_4_35": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "comprehensive"
  },
  "quad25_4_38": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "comprehensive"
  },
  "quad25_4_39": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "comprehensive"
  },
  "quad25_4_42": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "comprehensive"
  },
  "quad25_4_43": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "comprehensive"
  },
  "quad25_4_44": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "comprehensive"
  },
  "g9_jz_mid_q16": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_5_15": {
    "sectionId": "g9_c25_s5",
    "pedagogyTag": "comprehensive"
  },
  "quad25_7_1": {
    "sectionId": "g9_c25_s7",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_7_19": {
    "sectionId": "g9_c25_s7",
    "pedagogyTag": "comprehensive"
  },
  "quad25_8_1": {
    "sectionId": "g9_c25_s8",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_8_20": {
    "sectionId": "g9_c25_s8",
    "pedagogyTag": "comprehensive"
  },
  "quad25_8_27": {
    "sectionId": "g9_c25_s8",
    "pedagogyTag": "procedural_bank"
  },
  "g9_jz_mid_q22": {
    "sectionId": "g9_c25_s8",
    "pedagogyTag": "comprehensive"
  },
  "quad25_9_2": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_9_14": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "quad25_9_17": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "quad25_9_18": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "quad25_9_19": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "quad25_10_10": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "quad25_10_16": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "quad25_10_18": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "quad25_10_19": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_10_20": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "ch27_1_q1": {
    "sectionId": "g9_c27_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_1_q9": {
    "sectionId": "g9_c27_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_1_hw_q14": {
    "sectionId": "g9_c27_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_1_hw_q15": {
    "sectionId": "g9_c27_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_1_q1": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_1_q4": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_1_q5": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_1_q7": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_1_q8": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_1_q9": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_1_q12": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_1_prop_q6": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_2_hw_q6": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "g9_jz_mid_q4": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_2_q2": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_2_ex_q14": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_2_ex_q16": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_2_ex_q17": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_2_2_hw_q11": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_3_1_q1": {
    "sectionId": "g9_c27_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch27_3_1_q9": {
    "sectionId": "g9_c27_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch27_3_2_q5": {
    "sectionId": "g9_c27_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch27_3_3_q1": {
    "sectionId": "g9_c27_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch27_3_3_q2": {
    "sectionId": "g9_c27_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch27_3_3_q13": {
    "sectionId": "g9_c27_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch27_3_3_q15": {
    "sectionId": "g9_c27_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch27_test_q7": {
    "sectionId": "g9_c27_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch27_test_q10": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_test_q11": {
    "sectionId": "g9_c27_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch27_test_q12": {
    "sectionId": "g9_c27_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch27_test_q13": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_k_geom_q5": {
    "sectionId": "g9_c27_s2_k",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q1": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q2": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q3": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q4": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q6": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q8": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q9": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q12": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q18": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q23": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch27_inv_lin_q25": {
    "sectionId": "g9_c27_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_b_q1": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_b_q6": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_b_q8": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_b_q15": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_g_q8": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_g_q10": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_g_q13": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_t_q6": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_t_q8": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_t_q12": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_g_q13": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_g_q14": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_t_q5": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_t_q9": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_t_q10": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch26_1_3": {
    "sectionId": "g9_c26_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_1_4": {
    "sectionId": "g9_c26_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_1_9": {
    "sectionId": "g9_c26_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_1_10": {
    "sectionId": "g9_c26_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_1_14": {
    "sectionId": "g9_c26_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_1_2": {
    "sectionId": "g9_c26_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_1_7": {
    "sectionId": "g9_c26_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_1_8": {
    "sectionId": "g9_c26_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_1_9": {
    "sectionId": "g9_c26_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_1_11": {
    "sectionId": "g9_c26_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_1_13": {
    "sectionId": "g9_c26_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_1_14": {
    "sectionId": "g9_c26_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_2_3": {
    "sectionId": "g9_c26_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_2_5": {
    "sectionId": "g9_c26_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_2_10": {
    "sectionId": "g9_c26_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_2_11": {
    "sectionId": "g9_c26_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_2_14": {
    "sectionId": "g9_c26_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_2_15": {
    "sectionId": "g9_c26_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "g9_jz_mid_q9": {
    "sectionId": "g9_c26_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q1": {
    "sectionId": "g9_c26_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_3_5": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_3_7": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_3_8": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_3_12": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g9_jz_mid_q14": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g9_jz_mid_q15": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g9_gzpy_mid_q9": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g9_gzpy_mid_q10": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g9_gzpy_mid_q14": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g9_gzpy_mid_q16": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "g9_wy_mid_10": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q2": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q4": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q12": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q16": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q20": {
    "sectionId": "g9_c26_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_3_3": {
    "sectionId": "g9_c26_s2_4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_2_3_9": {
    "sectionId": "g9_c26_s2_4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q17": {
    "sectionId": "g9_c26_s2_4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_3_1_1": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_3_1_3": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_3_1_4": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_3_1_9": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "comprehensive"
  },
  "g9_jz_mid_q13": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_3_2_10": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_3_2_13": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q13": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q14": {
    "sectionId": "g9_c26_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_1_2": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_1_5": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_1_6": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_1_9": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_1_11": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_1_13": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_2_3": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_2_7": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_2_10": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_2_12": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_3_4": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_3_5": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_3_6": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_3_8": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_3_10": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_4_3_15": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q5": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q10": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q11": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch26_test_q24": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_l2_g_q15": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_l2_t_q4": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_l2_t_q6": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_l2_t_q14": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_2_l2_t_q15": {
    "sectionId": "g9_c29_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_b_q7": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_g_q1": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_g_q7": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_g_q10": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_g_q12": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_g_q14": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_t_q4": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_t_q7": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_t_q8": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_1_t_q10": {
    "sectionId": "g9_c29_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_2_g_q1": {
    "sectionId": "g9_c29_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_2_g_q11": {
    "sectionId": "g9_c29_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_2_g_q12": {
    "sectionId": "g9_c29_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_2_g_q14": {
    "sectionId": "g9_c29_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_2_t_q3": {
    "sectionId": "g9_c29_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_2_t_q4": {
    "sectionId": "g9_c29_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_2_t_q10": {
    "sectionId": "g9_c29_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_2_t_q14": {
    "sectionId": "g9_c29_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_2_t_q15": {
    "sectionId": "g9_c29_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_b_q3": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_b_q12": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_b_q13": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_b_q14": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_g_q1": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_g_q2": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_g_q3": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_g_q10": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_g_q11": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_g_q12": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l1_g_q14": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_g_q2": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_g_q3": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_g_q5": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_g_q6": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_g_q8": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_g_q10": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_g_q12": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_t_q5": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_t_q6": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_t_q11": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_t_q12": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_t_q13": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_2_3_l2_t_q15": {
    "sectionId": "g9_c29_s2_3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_b_q15": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_g_q1": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_g_q2": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_g_q3": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_g_q4": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_g_q5": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_g_q8": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_g_q9": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_g_q13": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_g_q15": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q1": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q2": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q4": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q5": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q6": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q8": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q10": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q12": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q13": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l1_t_q15": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l2_g_q14": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l2_g_q15": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l2_t_q2": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l2_t_q5": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l2_t_q6": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l2_t_q8": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l2_t_q13": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l2_t_q14": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_3_l2_t_q15": {
    "sectionId": "g9_c29_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_b_q4": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_b_q9": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_b_q10": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_b_q13": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_b_q14": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_b_q15": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q1": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q6": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q8": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q9": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q10": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q11": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q12": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q13": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q14": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_g_q15": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q1": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q2": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q3": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q4": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q5": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q6": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q7": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q8": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q9": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q10": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q11": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q12": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q13": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q14": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_1_t_q15": {
    "sectionId": "g9_c30_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_b_q5": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_b_q6": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_b_q10": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_b_q11": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_b_q14": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q2": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q4": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q5": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q6": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q7": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q8": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q9": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q10": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q11": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q12": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q13": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q14": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_g_q15": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q1": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q2": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q3": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q4": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q5": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q6": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q7": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q8": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q9": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q10": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q11": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q12": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q13": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q14": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l1_t_q15": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_b_q1": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_b_q2": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_b_q3": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_b_q4": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_b_q5": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_b_q14": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_b_q15": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q1": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q2": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q3": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q4": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q5": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q8": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q9": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q10": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q11": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q12": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q13": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q14": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_g_q15": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q1": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q2": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q3": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q4": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q5": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q6": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q7": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q8": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q9": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q10": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q11": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q12": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q13": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q14": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_1_2_l2_t_q15": {
    "sectionId": "g9_c30_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_b_q2": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_b_q5": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_b_q10": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_b_q11": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_b_q14": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_b_q15": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q1": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q4": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q6": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q7": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q8": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q9": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q10": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q11": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q12": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q13": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q14": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_g_q15": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q1": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q2": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q3": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q4": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q5": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q6": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q7": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q8": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q9": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q10": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q11": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q12": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q13": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q14": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_2_t_q15": {
    "sectionId": "g9_c30_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_b_q11": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_b_q12": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_b_q13": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q4": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q5": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q6": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q8": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q9": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q10": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q11": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q12": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q13": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q14": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_g_q15": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q1": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q2": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q3": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q4": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q5": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q6": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q7": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q8": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q9": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q10": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q11": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q12": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q13": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q14": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l1_t_q15": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q1": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q3": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q4": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q5": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q6": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q7": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q8": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q9": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q10": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q11": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q12": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q13": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q14": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_b_q15": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch29_1_1_t_q14": {
    "sectionId": "g9_c29_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q1": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q2": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q3": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q4": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q5": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q6": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q7": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q8": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q9": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q10": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q11": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q12": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q13": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q14": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_g_q15": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q1": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q2": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q3": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q4": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q5": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q6": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q7": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q8": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q9": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q10": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q11": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q12": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q13": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q14": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch30_3_l2_t_q15": {
    "sectionId": "g9_c30_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_b_q2": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_b_q4": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_b_q6": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_g_q1": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_1_1_g_q2": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_g_q4": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_g_q6": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_t_q2": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_t_q4": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_t_q6": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_t_q8": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_1_1_t_q13": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_1_t_q14": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_1_1_t_q15": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_l1_g_q3": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_l1_g_q8": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_l1_g_q10": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_1_2_l1_g_q14": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_l1_g_q15": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_l1_t_q10": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_1_2_l1_t_q13": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_l1_t_q15": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch18_1_2_l2_t_q5": {
    "sectionId": "g8_c18_s1",
    "pedagogyTag": "procedural_bank"
  },
  "quad25_2_9": {
    "sectionId": "g9_c25_s2",
    "pedagogyTag": "comprehensive"
  },
  "quad25_2_12": {
    "sectionId": "g9_c25_s2",
    "pedagogyTag": "comprehensive"
  },
  "quad25_7_33": {
    "sectionId": "g9_c25_s7",
    "pedagogyTag": "comprehensive"
  },
  "ch18_2_l1_b_q15": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_2_l1_g_q4": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_2_l1_g_q5": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_2_l1_g_q8": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_2_l1_g_q15": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch18_2_l1_t_q2": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_2_l1_t_q3": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_2_l1_t_q13": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch18_2_l1_t_q14": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_2_l1_t_q15": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l1_g_q10": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l1_g_q12": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l1_g_q13": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l1_t_q3": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l1_t_q5": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l1_t_q10": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l1_t_q12": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l1_t_q13": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l1_t_q15": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l2_b_q5": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_b_q8": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_b_q10": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_g_q2": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_g_q3": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_g_q4": {
    "sectionId": "g8_c18_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_g_q5": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_g_q6": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_g_q9": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_g_q10": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_g_q15": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_t_q1": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_t_q2": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_t_q5": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l2_t_q6": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l2_t_q7": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l2_t_q8": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l2_t_q9": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_t_q10": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l2_t_q11": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_3_l2_t_q14": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_3_l2_t_q15": {
    "sectionId": "g8_c18_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch18_4_l1_b_q15": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_g_q3": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_g_q9": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_g_q14": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_g_q15": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_t_q2": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_t_q3": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_t_q7": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_t_q8": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_t_q9": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_t_q11": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_t_q14": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l1_t_q15": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_b_q12": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_b_q14": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_b_q15": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_g_q5": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_g_q6": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_g_q10": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_g_q11": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_g_q12": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_g_q13": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_g_q14": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_g_q15": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q2": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q3": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q4": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q5": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch18_4_l2_t_q6": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q8": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q9": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q11": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q12": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q13": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q14": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_4_l2_t_q15": {
    "sectionId": "g8_c18_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch18_5_l1_b_q3": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l1_g_q3": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l1_g_q14": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l1_g_q15": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l1_t_q3": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l1_t_q6": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l1_t_q11": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l1_t_q12": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l1_t_q13": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l1_t_q14": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q1": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q2": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q3": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q4": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q5": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q6": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q7": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "comprehensive"
  },
  "ch18_5_l2_t_q8": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "comprehensive"
  },
  "ch18_5_l2_t_q9": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q10": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q11": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "comprehensive"
  },
  "ch18_5_l2_t_q12": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "procedural_bank"
  },
  "ch18_5_l2_t_q13": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "comprehensive"
  },
  "ch18_5_l2_t_q14": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "comprehensive"
  },
  "ch18_5_l2_t_q15": {
    "sectionId": "g8_c18_s5",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_2_6": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_14": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_12": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_11": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_4": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_1_1_g_q5": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_1_1_g_q15": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_1_2_g_q2": {
    "sectionId": "g8_c16_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_1_b_q9": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_1_g_q9": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_1_g_q10": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_1_g_q15": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_2_b_q4": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_b_q5": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_g_q2": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_g_q4": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_g_q5": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_2_g_q9": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_2_g_q13": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_2_g_q15": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_b_q4": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_b_q5": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_b_q15": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_g_q4": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_g_q5": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_g_q7": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_g_q9": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_g_q10": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_3_g_q13": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_g_q14": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_3_g_q15": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_2_4_b_q14": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_4_g_q13": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_2_4_g_q15": {
    "sectionId": "g8_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_b_q2": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_b_q4": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_b_q5": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_b_q10": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_g_q2": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_g_q4": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_g_q5": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_g_q12": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_1_g_q13": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_2_b_q3": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_1_2_b_q12": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_2_g_q3": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_1_2_g_q9": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_2_g_q10": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_1_2_g_q12": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_2_g_q15": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_2_t_q3": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_1_2_t_q8": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_2_t_q9": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_2_t_q12": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_1_2_t_q15": {
    "sectionId": "g7_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_b_q7": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_b_q10": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_b_q14": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_g_q6": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_g_q7": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_2_l2_g_q15": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_t_q6": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_t_q7": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_t_q8": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_2_l2_t_q9": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_t_q10": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_t_q11": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_t_q13": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l2_t_q15": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l3_b_q9": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch5_2_l3_b_q11": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch5_2_l3_b_q13": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_2_l3_g_q10": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l3_g_q11": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l3_g_q13": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_2_l3_g_q15": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l3_t_q3": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l3_t_q9": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch5_2_l3_t_q11": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l3_t_q12": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l3_t_q13": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_2_l3_t_q15": {
    "sectionId": "g7_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_b_q8": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_b_q13": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_g_q3": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l1_g_q8": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_g_q13": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_t_q1": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l1_t_q3": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_t_q7": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_t_q8": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_t_q9": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_t_q10": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_t_q13": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_t_q14": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l1_t_q15": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_b_q10": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l2_b_q14": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_g_q3": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_g_q5": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_g_q6": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_g_q10": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_g_q13": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_g_q15": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_t_q1": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l2_t_q4": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l2_t_q5": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_t_q7": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_t_q10": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_t_q13": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_t_q14": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l2_t_q15": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_b_q2": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l3_b_q9": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_b_q11": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_b_q14": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_g_q4": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l3_g_q5": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l3_g_q10": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_g_q13": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_g_q15": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_t_q2": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_t_q6": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_t_q8": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_t_q9": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_t_q10": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_t_q11": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_t_q13": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l3_t_q14": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l3_t_q15": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_b_q11": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_b_q14": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_b_q15": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_g_q3": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_g_q5": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_g_q7": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_g_q9": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_g_q10": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_g_q11": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_g_q13": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_g_q14": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_g_q15": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_t_q1": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_t_q2": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_t_q3": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_t_q5": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_t_q6": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_t_q7": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_t_q9": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch5_3_l4_t_q10": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_t_q11": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_t_q12": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_t_q13": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_t_q14": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch5_3_l4_t_q15": {
    "sectionId": "g7_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_1_b_q10": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_1_b_q22": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_1_b_q23": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_1_g_q8": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_1_g_q9": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_1_g_q12": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_1_t_q6": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_1_t_q11": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_1_t_q12": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_1_t_q19": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_1_t_q22": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_1_b_q22": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_g_q9": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_g_q12": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_g_q18": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_t_q4": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_t_q5": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_t_q8": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_t_q9": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_t_q10": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_1_t_q12": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_t_q13": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_t_q14": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_1_t_q15": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_t_q16": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_1_t_q17": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_1_t_q18": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_2_b_q5": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_2_b_q11": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_2_b_q13": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_2_b_q14": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_2_b_q18": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_2_b_q19": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_2_b_q20": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_2_b_q22": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_2_g_q9": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_2_g_q13": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_2_g_q19": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_2_g_q21": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_2_g_q23": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_2_t_q2": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_2_t_q7": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_2_t_q9": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch13_2_2_t_q18": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_2_2_t_q23": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_b_q13": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_b_q23": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l1_g_q5": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_g_q8": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_g_q22": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l1_t_q1": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l1_t_q3": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_t_q5": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_t_q8": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_t_q9": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_t_q12": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_t_q13": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_t_q15": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l1_t_q18": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l1_t_q21": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l1_t_q23": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l2_b_q19": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l2_b_q23": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l2_g_q9": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l2_g_q10": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l2_g_q18": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l2_t_q6": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l2_t_q14": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l2_t_q15": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_1_l2_t_q16": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l2_t_q17": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l2_t_q18": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l2_t_q19": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l2_t_q22": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_1_l2_t_q23": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_2_g_q3": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_2_g_q17": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_2_g_q19": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_2_g_q20": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_2_t_q3": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_2_t_q13": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_2_t_q15": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch13_3_2_t_q21": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_2_t_q22": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch13_3_2_t_q23": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_1_b_q5": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_1_b_q8": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_1_t_q22": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch14_1_t_q23": {
    "sectionId": "g8_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l1_b_q8": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_2_l1_g_q16": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l1_g_q23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l1_t_q8": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l1_t_q21": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l1_t_q22": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l1_t_q23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l2_g_q14": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l2_g_q17": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l2_g_q22": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l2_g_q23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l2_t_q9": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_2_l2_t_q21": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l2_t_q22": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l2_t_q23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l3_g_q13": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l3_g_q17": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_2_l3_t_q9": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l3_t_q15": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l3_t_q23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l4_g_q23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_2_l4_t_q7": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_2_l4_t_q10": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l4_t_q14": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_2_l4_t_q15": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l4_t_q20": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_2_l5_g_q23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_2_l5_t_q8": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l5_t_q17": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch14_2_l5_t_q23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_3_l1_t_q3": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_3_l1_t_q5": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_3_l1_t_q8": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "ch14_3_l1_t_q9": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_3_l1_t_q15": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "ch14_3_l1_t_q18": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "ch14_3_l1_t_q22": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "ch14_3_l1_t_q23": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "ch14_3_l2_g_q21": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "procedural_bank"
  },
  "ch14_3_l2_g_q23": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "ch14_3_l2_t_q22": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "ch14_3_l2_t_q23": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_t2_q1": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_t2_q2": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_t2_q3": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_t2_q4": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_t2_q5": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_t2_q6": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_t2_q7": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_t2_q8": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_t2_q9": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_t2_q10": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_t2_q11": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_1_t2_q12": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_t2_q13": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_t2_q14": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_1_t2_q15": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_t_q1": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_t_q2": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_t_q3": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_t_q4": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_t_q5": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_t_q6": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_t_q7": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_t_q8": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_t_q9": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l1_t_q10": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_t_q11": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_t_q12": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_t_q13": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_t_q14": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l1_t_q15": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q1": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_t_q2": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q3": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_t_q4": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q5": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_t_q6": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_t_q7": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q8": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q9": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q10": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_1_2_l2_t_q11": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q12": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q13": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q14": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_1_2_l2_t_q15": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "ch28_1_1_a_q13": {
    "sectionId": "g9_c28_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch28_1_1_a_q14": {
    "sectionId": "g9_c28_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch28_1_1_a_q15": {
    "sectionId": "g9_c28_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch28_1_2_a_q5": {
    "sectionId": "g9_c28_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch28_1_2_a_q7": {
    "sectionId": "g9_c28_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch28_2_1_a_q11": {
    "sectionId": "g9_c28_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch28_2_1_b_q7": {
    "sectionId": "g9_c28_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch28_2_1_a_q7": {
    "sectionId": "g9_c28_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch28_2_3_a_q3": {
    "sectionId": "g9_c28_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_2_l2_g_q3": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l2_g_q5": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l2_t_q2": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l2_t_q3": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_2_l2_t_q4": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l2_t_q5": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_2_l2_t_q8": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l2_t_q9": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l2_t_q10": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch15_2_l2_t_q14": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_2_l2_t_q15": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_b_q1": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_b_q2": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_b_q4": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_g_q4": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_g_q6": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_g_q8": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_g_q12": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l1_g_q14": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_t_q1": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_t_q2": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_t_q4": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l1_t_q6": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_t_q7": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_t_q9": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_t_q10": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l1_t_q11": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l1_t_q12": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_t_q13": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l1_t_q14": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l1_t_q15": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_b_q1": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_b_q4": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_b_q8": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_b_q9": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_b_q10": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_b_q14": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_g_q2": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_g_q3": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_g_q4": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_g_q6": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_g_q7": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_g_q8": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_g_q10": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_g_q12": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_t_q1": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_t_q3": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_t_q4": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_t_q7": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_t_q8": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_t_q9": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_t_q10": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_t_q11": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_t_q12": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_1_l2_t_q13": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_t_q14": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_1_l2_t_q15": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_b_q14": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l1_g_q3": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l1_g_q6": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l1_g_q9": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_g_q10": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_g_q11": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_g_q13": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l1_g_q14": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l1_g_q15": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l1_t_q1": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l1_t_q2": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l1_t_q3": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q4": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q5": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q6": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q7": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q8": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q9": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q10": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q11": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l1_t_q12": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q13": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q14": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l1_t_q15": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l2_b_q3": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_b_q7": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_g_q1": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_g_q4": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_g_q5": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_g_q6": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_g_q7": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_g_q11": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_g_q15": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_t_q2": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_t_q3": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_t_q4": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l2_t_q5": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l2_t_q8": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_t_q9": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l2_t_q10": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_t_q12": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l2_t_q13": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "procedural_bank"
  },
  "ch15_3_2_l2_t_q14": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch15_3_2_l2_t_q15": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_b_q3": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_1_b_q4": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_1_b_q15": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_g_q2": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_1_g_q9": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_1_g_q10": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_g_q15": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_t_q4": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_1_t_q5": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_t_q7": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_t_q10": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_1_t_q14": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_1_t_q15": {
    "sectionId": "g8_c16_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_b_q5": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_b_q10": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l1_b_q14": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l1_g_q5": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_g_q10": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_g_q14": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_g_q15": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q2": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q3": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l1_t_q4": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q5": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q8": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q9": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q10": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q11": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q12": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l1_t_q13": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q14": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l1_t_q15": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_b_q10": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l2_g_q4": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l2_g_q5": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_g_q7": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_g_q8": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_g_q9": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_g_q10": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_g_q14": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l2_g_q15": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_t_q2": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_t_q6": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l2_t_q7": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l2_t_q8": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "ch16_3_2_l2_t_q9": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_t_q10": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_t_q12": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_t_q13": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_t_q14": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch16_3_2_l2_t_q15": {
    "sectionId": "g8_c16_s3_2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_l1_t_q9": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_l1_t_q13": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_l2_b_q15": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_l2_g_q3": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_l2_g_q4": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_l2_g_q12": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_l2_g_q13": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_l2_g_q14": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_l2_g_q15": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_l2_t_q4": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_l2_t_q7": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_l2_t_q10": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_l2_t_q11": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_l2_t_q12": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_l2_t_q13": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_1_l2_t_q14": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_1_l2_t_q15": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_b_q14": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l1_g_q4": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l1_g_q5": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l1_g_q10": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_g_q13": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_g_q14": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_g_q15": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_t_q2": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l1_t_q3": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l1_t_q4": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_t_q5": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_t_q9": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_t_q10": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_t_q13": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l1_t_q14": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l1_t_q15": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_b_q5": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_b_q12": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_g_q5": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_g_q9": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_g_q10": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_g_q15": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_t_q4": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_t_q5": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_t_q9": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_t_q10": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_t_q11": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_t_q13": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l2_t_q15": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_b_q10": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l3_b_q11": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l3_g_q4": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_g_q8": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l3_g_q9": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_g_q10": {
    "sectionId": "g8_c17_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l3_g_q11": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_g_q14": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_g_q15": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_t_q1": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_t_q2": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_t_q4": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_t_q8": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l3_t_q9": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_t_q10": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_t_q12": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_t_q13": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch17_2_l3_t_q14": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch17_2_l3_t_q15": {
    "sectionId": "g8_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_b_q9": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_b_q11": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_1_1_b_q12": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_1_1_g_q4": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_g_q8": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_g_q11": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_g_q12": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_g_q15": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_t_q2": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_t_q6": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_t_q8": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_t_q10": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_1_t_q11": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_1_1_t_q12": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_1_1_t_q14": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_1_2_b_q7": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_b_q13": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_b_q15": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_g_q7": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_g_q12": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_1_2_g_q13": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_g_q14": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_g_q15": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_t_q1": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_t_q2": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_1_2_t_q11": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_t_q13": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_1_2_t_q15": {
    "sectionId": "g7_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_b_q5": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_b_q15": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_g_q4": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_g_q5": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_g_q11": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_g_q15": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_t_q5": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_t_q7": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_t_q9": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_t_q11": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_t_q12": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_t_q13": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_t_q14": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_1_t_q15": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_2_g_q8": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_2_g_q9": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_2_2_g_q15": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_2_t_q5": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_2_t_q7": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_2_t_q8": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_2_t_q9": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_2_t_q10": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_2_t_q13": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_2_2_t_q15": {
    "sectionId": "g7_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_1_b_q15": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_1_g_q14": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_1_g_q15": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_1_t_q4": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_1_t_q8": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_1_t_q12": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_1_t_q14": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_1_t_q15": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_b_q1": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_b_q2": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_b_q3": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_b_q9": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_b_q13": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_b_q14": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_b_q15": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_g_q1": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_g_q2": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_g_q3": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_g_q7": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_g_q8": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_g_q9": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_g_q13": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_g_q14": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_g_q15": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q1": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q2": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q3": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q4": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q5": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_t_q6": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q7": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_t_q8": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_t_q9": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q10": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_2_t_q11": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q12": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q13": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q14": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_2_t_q15": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_3_b_q8": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_b_q9": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_b_q12": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_b_q13": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_b_q14": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_b_q15": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_3_g_q6": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_g_q7": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_g_q8": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_g_q9": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_3_g_q10": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_g_q11": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_3_g_q12": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_g_q13": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_g_q14": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_g_q15": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_3_t_q1": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q2": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_3_t_q3": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q4": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q5": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q6": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q7": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q8": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q9": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch6_3_3_t_q10": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q11": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q12": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q13": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q14": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch6_3_3_t_q15": {
    "sectionId": "g7_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_b_q7": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_b_q10": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_b_q13": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_b_q18": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_1_g_q6": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_g_q7": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_g_q10": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_g_q11": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_g_q12": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_g_q13": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_g_q14": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_g_q18": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_g_q19": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_g_q21": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_1_t_q2": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_1_t_q4": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_1_t_q5": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q7": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q8": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q9": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q10": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q11": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q12": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q15": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q18": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_1_t_q19": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q20": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_1_t_q21": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_1_t_q22": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_1_t_q23": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_2_b_q10": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_2_b_q11": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q1": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q3": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q7": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q8": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q9": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q10": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_2_g_q11": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q12": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q13": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q15": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q16": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q18": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q19": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q20": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_g_q22": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q2": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q4": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q5": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q6": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q8": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_2_t_q9": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_2_t_q10": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q11": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_2_t_q15": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q16": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q17": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q20": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q22": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_2_t_q23": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q8": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q9": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q10": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q12": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q13": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q14": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q15": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q16": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q22": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_b_q23": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_g_q7": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_3_g_q11": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_g_q16": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_g_q17": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_g_q19": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q10": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q11": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q12": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q13": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q14": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q15": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_3_t_q16": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q17": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q18": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q19": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q20": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_1_3_t_q21": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q22": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch7_1_3_t_q23": {
    "sectionId": "g7_c7_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_1_b_q4": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_b_q8": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_b_q14": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_b_q23": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_g_q5": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_g_q7": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_g_q8": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_g_q9": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_g_q10": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q1": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q3": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q4": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q5": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q6": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q9": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q10": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q11": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q12": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q13": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q15": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q16": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q18": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q19": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q20": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_1_t_q22": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_b_q23": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_g_q5": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_g_q6": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_2_g_q7": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_g_q8": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_g_q12": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_2_g_q14": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_2_g_q23": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_t_q3": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_t_q4": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_2_t_q5": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_t_q6": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_2_t_q7": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_2_t_q10": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_t_q11": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_2_t_q16": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_t_q17": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_t_q20": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_2_t_q21": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_2_t_q22": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_2_t_q23": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_b_q5": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_b_q6": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_b_q7": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_b_q9": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_b_q13": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_b_q14": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_b_q21": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch7_2_3_l1_b_q22": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch7_2_3_l1_b_q23": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_g_q1": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_g_q6": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_g_q8": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_g_q12": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_g_q13": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_g_q14": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_g_q17": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_g_q22": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_g_q23": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_t_q3": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_t_q6": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_t_q7": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_t_q9": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_t_q10": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_t_q13": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_t_q16": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_t_q18": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_t_q19": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_t_q21": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch7_2_3_l1_t_q22": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_t_q23": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_b_q2": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_b_q4": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch7_2_3_l2_b_q6": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_b_q8": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_b_q12": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_b_q16": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_b_q17": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_b_q18": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l2_b_q23": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q1": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q2": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l2_g_q3": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q7": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q8": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q11": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q12": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q13": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q15": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch7_2_3_l2_g_q16": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q19": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q20": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q21": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_g_q23": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q1": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q4": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l2_t_q6": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q7": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q8": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q9": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q10": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch7_2_3_l2_t_q11": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q13": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q15": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q17": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q18": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q19": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l2_t_q20": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_b_q2": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_b_q3": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_b_q7": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_b_q14": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_b_q16": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_g_q2": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_g_q3": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_g_q4": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_g_q5": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_g_q9": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_g_q14": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_g_q17": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_g_q19": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q2": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q3": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q4": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q5": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q8": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_3_t_q9": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q14": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q15": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q16": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q17": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q20": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q21": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q22": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch7_3_t_q23": {
    "sectionId": "g7_c7_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_4_b_q3": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_b_q4": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_b_q6": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_b_q7": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_b_q10": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_4_b_q19": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_b_q22": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_g_q3": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_g_q4": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_g_q7": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_g_q14": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_g_q17": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_4_g_q20": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q2": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q3": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q4": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q5": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q8": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_4_t_q9": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q10": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q11": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q14": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q15": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q16": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q17": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_4_t_q22": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_b_q1": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_b_q2": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_b_q15": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_b_q16": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_b_q18": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_b_q22": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_g_q3": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_g_q5": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_g_q6": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_g_q8": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_g_q14": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_g_q15": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_g_q16": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_g_q19": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_g_q21": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_g_q22": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q1": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q2": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_t_q3": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q6": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l1_t_q7": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q10": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q11": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q12": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q13": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q18": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q19": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q20": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l1_t_q23": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_b_q1": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_g_q1": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_g_q2": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_g_q3": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_g_q5": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_g_q10": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_g_q11": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_g_q13": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_g_q15": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_g_q20": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_t_q1": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_t_q2": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_t_q3": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_t_q4": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_t_q5": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_t_q7": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_t_q8": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_t_q9": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_t_q10": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_t_q11": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_t_q13": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_t_q14": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l2_t_q15": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_t_q19": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_t_q20": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_t_q22": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l2_t_q23": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_b_q3": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_b_q9": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_b_q12": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_b_q17": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_b_q18": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_b_q19": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_b_q20": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_b_q21": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_b_q22": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_b_q23": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_g_q10": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_g_q15": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_g_q16": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_g_q17": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_g_q18": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_g_q19": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_g_q20": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_g_q21": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_g_q22": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_g_q23": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_t_q6": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_t_q11": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_t_q12": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_t_q15": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_t_q16": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_t_q17": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_t_q18": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_t_q19": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_t_q20": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_t_q21": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_1_l3_t_q22": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_1_l3_t_q23": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_b_q12": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_b_q15": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_b_q18": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_b_q19": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_b_q21": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_b_q22": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_g_q9": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_2_g_q16": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_g_q17": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_g_q19": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_g_q21": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_g_q22": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_g_q23": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q5": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_2_t_q8": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_2_t_q14": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q15": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q16": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q17": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q18": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q19": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q20": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q21": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q22": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_t_q23": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l1_b_q13": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l1_b_q22": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l1_g_q10": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l1_g_q11": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l1_g_q12": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l1_g_q16": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l1_g_q22": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l1_t_q6": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l1_t_q8": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l1_t_q9": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l1_t_q10": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l1_t_q11": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l1_t_q12": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l1_t_q14": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l1_t_q16": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l1_t_q17": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l1_t_q18": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l1_t_q20": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_b_q18": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l2_b_q19": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l2_g_q6": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_g_q7": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l2_g_q13": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l2_g_q15": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l2_g_q17": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_g_q18": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l2_g_q19": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q1": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q2": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q3": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q5": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q6": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q7": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l2_t_q9": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q10": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch8_3_l2_t_q12": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q17": {
    "sectionId": "g7_c8_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q18": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q21": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_3_l2_t_q23": {
    "sectionId": "g7_c8_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_1_g_q5": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_1_g_q7": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_1_g_q9": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_1_g_q10": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_1_t_q3": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_1_t_q4": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_1_t_q6": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_1_t_q7": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_1_t_q8": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_1_t_q10": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_1_t_q14": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_1_t_q15": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_1_t_q19": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_1_t_q23": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_b_q1": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_b_q2": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_b_q3": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_b_q4": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_b_q12": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_b_q18": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_b_q19": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_b_q23": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_2_g_q1": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_g_q2": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_g_q3": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_g_q12": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_g_q19": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_g_q22": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_2_t_q1": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_t_q2": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_t_q9": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_t_q10": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_t_q16": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_t_q17": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_t_q19": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_2_t_q20": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_2_t_q21": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_2_t_q22": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_1_2_t_q23": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_b_q5": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_b_q10": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_b_q18": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_b_q21": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_b_q23": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_g_q7": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_g_q8": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_g_q10": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_g_q11": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_g_q18": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_g_q19": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_g_q20": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_g_q21": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_g_q22": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_g_q23": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_t_q1": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q3": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q6": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_t_q8": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q9": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q10": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q11": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q14": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_t_q17": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_t_q18": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_1_t_q19": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q20": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q21": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q22": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_1_t_q23": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_2_b_q5": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_b_q13": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_b_q14": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_2_b_q19": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_b_q22": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_b_q23": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_2_g_q4": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_g_q11": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_g_q12": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_g_q13": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_g_q14": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_2_g_q18": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_2_g_q22": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_2_g_q23": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_2_t_q3": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q4": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q10": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q11": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q12": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q13": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q16": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_2_2_t_q18": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q19": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q20": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q21": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q22": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch9_2_2_t_q23": {
    "sectionId": "g7_c9_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_1_g_q18": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch7_2_3_l1_g_q4": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_g_q20": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_t_q1": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_2_3_l1_t_q11": {
    "sectionId": "g7_c7_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_4_g_q15": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch7_4_t_q19": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_g_q22": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q21": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch7_4_t_q18": {
    "sectionId": "g7_c7_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch8_2_g_q18": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch8_2_t_q13": {
    "sectionId": "g7_c8_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch9_1_1_t_q17": {
    "sectionId": "g7_c9_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q1": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_1_b_q2": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q3": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_1_b_q4": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_1_b_q5": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q6": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q7": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q8": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q9": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q10": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q11": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q12": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q13": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_1_b_q14": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q15": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q16": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_1_b_q17": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch10_1_b_q18": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch10_1_b_q19": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q20": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_1_b_q21": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_1_b_q22": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_b_q23": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q1": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q2": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q3": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q4": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q5": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q6": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q7": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q8": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q9": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q10": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q11": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q12": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q13": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q14": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q15": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q16": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q17": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q18": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_1_g_q19": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q20": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_g_q21": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch10_1_g_q22": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_1_t_q1": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q2": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q3": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q4": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q5": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q6": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q7": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q8": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q9": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q10": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch10_1_t_q11": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q12": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q13": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q14": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch10_1_t_q15": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch10_1_t_q16": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q17": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch10_1_t_q18": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch10_1_t_q19": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q20": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch10_1_t_q21": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q22": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_1_t_q23": {
    "sectionId": "g7_c10_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q1": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q2": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_1_b_q3": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_1_b_q4": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q5": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q6": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q7": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch10_2_1_b_q8": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q9": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_1_b_q10": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q11": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q12": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q13": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch10_2_1_b_q14": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q15": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q16": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_1_b_q17": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_1_b_q18": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q19": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q20": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q21": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q22": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_b_q23": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q1": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q2": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q3": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q4": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q5": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q6": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q7": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q8": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q9": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q10": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_1_g_q11": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q12": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q13": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q14": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q15": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q16": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_1_g_q17": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_1_g_q18": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q19": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q20": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q21": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_1_g_q22": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_g_q23": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q1": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q2": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q3": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q4": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q5": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch10_2_1_t_q6": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q7": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q8": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q9": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q10": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q11": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q12": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q13": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q14": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q15": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q16": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q17": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q18": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q19": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q20": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q21": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q22": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_1_t_q23": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q1": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_2_b_q2": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q3": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q4": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q5": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q6": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q7": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q8": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q9": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q10": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_2_b_q11": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q12": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q13": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q14": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q15": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q16": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q17": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_2_b_q18": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q19": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q20": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_2_b_q21": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q22": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_b_q23": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q1": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q2": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q3": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q4": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q5": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q6": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q7": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q8": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q9": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q10": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch10_2_2_g_q11": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q12": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q13": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q14": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q16": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_2_g_q17": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q19": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_2_g_q20": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_g_q21": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_2_g_q22": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q1": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q2": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q3": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q4": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q5": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q6": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q7": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q8": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q9": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q10": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q11": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q12": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch10_2_2_t_q13": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q14": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q15": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q16": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q17": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch10_2_2_t_q18": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_2_t_q19": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q20": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_2_2_t_q22": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_2_2_t_q23": {
    "sectionId": "g7_c10_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_b_q1": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q2": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l1_b_q3": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q4": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q5": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q6": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q7": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q8": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q9": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q10": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q11": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q12": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q13": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_b_q14": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q15": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q16": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l1_b_q17": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q18": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l1_b_q19": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_b_q20": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_b_q21": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l1_b_q22": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q1": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q2": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q3": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_g_q4": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_g_q5": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q6": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_g_q7": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q8": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_g_q9": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q10": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q11": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q12": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q13": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q14": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q15": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_g_q16": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_g_q17": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q18": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q19": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q20": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q21": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_g_q22": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_g_q23": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_t_q1": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q2": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q3": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q4": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q5": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q6": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q7": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q8": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q9": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q10": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q11": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q12": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q13": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_t_q14": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_t_q15": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_t_q16": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l1_t_q17": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q18": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q19": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_t_q20": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l1_t_q21": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l1_t_q22": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l1_t_q23": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_b_q1": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l2_b_q2": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q3": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q4": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q5": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_b_q6": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_b_q7": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q8": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_b_q9": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q10": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q11": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q12": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q13": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q14": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q15": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l2_b_q16": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q17": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q18": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l2_b_q19": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_b_q20": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_b_q21": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_b_q22": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q1": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q2": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q3": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q4": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q5": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q6": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l2_g_q7": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q8": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l2_g_q9": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q10": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q11": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q12": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q13": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q14": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q15": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q16": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q17": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q18": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q19": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q20": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q21": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_g_q22": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_g_q23": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q1": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q2": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q3": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q4": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q5": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q6": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q7": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q8": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q9": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q10": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q11": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q12": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q13": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q14": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q15": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q16": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q17": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q18": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l2_t_q19": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q20": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q21": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l2_t_q22": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l2_t_q23": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_b_q1": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l3_b_q2": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l3_b_q3": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q4": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q5": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q6": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q7": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q8": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q9": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_b_q10": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q11": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q12": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q13": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q14": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q15": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q16": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l3_b_q17": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q18": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_b_q19": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l3_b_q20": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_b_q21": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l3_b_q22": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_b_q23": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_g_q1": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_g_q2": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q3": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q4": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q5": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q6": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_g_q7": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_g_q8": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q9": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_g_q10": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q11": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_g_q12": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q13": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q14": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q15": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q16": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q17": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q18": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_g_q19": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q20": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q21": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_3_l3_g_q22": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_g_q23": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q1": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_t_q2": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q3": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q4": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q5": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_t_q6": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_t_q7": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_t_q8": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q9": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_t_q10": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q11": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q12": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q13": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q14": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q15": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_t_q16": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q17": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_t_q18": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_t_q19": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q20": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q21": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch10_3_l3_t_q22": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_3_l3_t_q23": {
    "sectionId": "g7_c10_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_b_q1": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_4_b_q2": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_4_b_q3": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_b_q4": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_b_q5": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_b_q6": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_4_b_q7": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_4_b_q8": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q9": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q10": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q11": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q12": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q13": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q14": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q15": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q16": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q17": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q18": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q19": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q20": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q21": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_b_q22": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q1": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_g_q2": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_g_q3": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_4_g_q4": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_4_g_q5": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_g_q6": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_4_g_q7": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_g_q8": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_g_q9": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q10": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q11": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q12": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q13": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q14": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q15": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q16": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q17": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q18": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q19": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q20": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q21": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q22": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_g_q23": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q1": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_t_q2": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_t_q3": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_4_t_q4": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_t_q5": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch10_4_t_q6": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_t_q7": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_t_q8": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch10_4_t_q9": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q10": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q11": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q12": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q13": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q14": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q15": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q16": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q17": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q18": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q19": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q20": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q21": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch10_4_t_q22": {
    "sectionId": "g7_c10_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch11_1_1_b_q1": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_1_b_q2": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q3": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q4": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q5": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q6": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q7": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q8": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q9": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_1_b_q10": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q11": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q12": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q13": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q14": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q15": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q16": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q17": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_1_b_q18": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_1_b_q19": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q20": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q21": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q22": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_b_q23": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q1": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q2": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_1_g_q3": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q4": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q5": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q6": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q7": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q8": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q9": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q10": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q11": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q12": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q13": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q14": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q15": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q16": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q17": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q18": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q19": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q20": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q21": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_1_g_q22": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_g_q23": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q1": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q2": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_1_t_q3": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q4": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q5": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q6": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q7": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q8": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q9": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q10": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q11": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_1_t_q12": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q13": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q14": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q15": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q16": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q17": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q18": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q19": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q20": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q21": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q22": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_1_t_q23": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_b_q1": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q2": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q3": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_b_q4": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q5": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q6": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q7": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q8": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q9": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q10": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q11": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q12": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q13": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_b_q14": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q15": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q16": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q17": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q18": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q19": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_b_q20": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q21": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q22": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_b_q23": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q1": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q2": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_g_q3": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q4": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q5": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q6": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q7": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q8": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q9": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_g_q10": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q11": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q12": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch11_1_2_g_q13": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q14": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q15": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q16": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_g_q17": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q18": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q19": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q20": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch11_1_2_g_q21": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch11_1_2_g_q22": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_g_q23": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q1": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q2": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q3": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_t_q4": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q5": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q6": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q7": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q8": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q9": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q10": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_t_q11": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q12": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch11_1_2_t_q13": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch11_1_2_t_q14": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_1_2_t_q15": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q16": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch11_1_2_t_q17": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q18": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q19": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q20": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch11_1_2_t_q21": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_1_2_t_q22": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch11_1_2_t_q23": {
    "sectionId": "g7_c11_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l1_b_q1": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q2": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l1_b_q3": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l1_b_q4": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q5": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q6": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q7": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q8": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q9": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q10": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q11": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q12": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q13": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q14": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q15": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q16": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q17": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q18": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q19": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l1_b_q20": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q21": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l1_b_q22": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_b_q23": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q1": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q2": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q3": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q4": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q5": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q6": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q7": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q8": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l1_g_q9": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l1_g_q10": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q11": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q12": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q13": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q14": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q15": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l1_g_q16": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q18": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q19": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q20": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l1_g_q21": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q22": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_g_q23": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q1": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q2": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q3": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q4": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q5": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q6": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l1_t_q7": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q8": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q9": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q10": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q11": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q12": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l1_t_q13": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l1_t_q14": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q15": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l1_t_q16": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l1_t_q17": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q18": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q19": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q20": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q21": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l1_t_q23": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q1": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l2_b_q2": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q3": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q4": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_b_q5": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_b_q6": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l2_b_q7": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_b_q8": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q9": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q10": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q11": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q12": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q13": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q14": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q15": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l2_b_q16": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l2_b_q17": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q18": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_b_q19": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_b_q20": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_b_q21": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_b_q22": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_b_q23": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_g_q1": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l2_g_q2": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q3": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_g_q4": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q5": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_g_q6": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q7": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_g_q8": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q9": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q10": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q11": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l2_g_q12": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q13": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q14": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q15": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q16": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q17": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_g_q18": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_g_q19": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l2_g_q20": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_g_q21": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_g_q22": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_g_q23": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q1": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_t_q2": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_t_q3": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_t_q4": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_t_q5": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_t_q6": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_t_q7": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l2_t_q8": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q9": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_2_l2_t_q10": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q11": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_t_q12": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q13": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_t_q14": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_2_l2_t_q15": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q16": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q17": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q18": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q19": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q20": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q21": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q22": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_2_l2_t_q23": {
    "sectionId": "g7_c11_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch11_3_b_q1": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_b_q2": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q3": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q4": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q5": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q6": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q7": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q8": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q9": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q10": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_b_q11": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q12": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_b_q13": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q14": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q15": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q16": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q17": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_b_q18": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q19": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q20": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch11_3_b_q21": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_b_q22": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_b_q23": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q1": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q2": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q3": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q4": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q5": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q6": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_g_q7": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q8": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q9": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_g_q10": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q11": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q12": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q13": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q14": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q15": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_g_q16": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q17": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q18": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q19": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q20": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_g_q21": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_g_q22": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_g_q23": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_t_q1": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q2": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q3": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q4": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q5": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q6": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q7": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q8": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q9": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q10": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q11": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q12": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q13": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q14": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q15": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_t_q16": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_t_q17": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q18": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_t_q19": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch11_3_t_q20": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q21": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch11_3_t_q22": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch11_3_t_q23": {
    "sectionId": "g7_c11_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch12_1_1_b_q1": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_1_b_q2": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_1_b_q3": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q4": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_1_b_q5": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q6": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q7": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_1_b_q8": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q9": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_1_b_q10": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q11": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q12": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_1_b_q13": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q14": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q15": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q16": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch12_1_1_b_q17": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch12_1_1_b_q18": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q19": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q20": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch12_1_1_b_q21": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_1_b_q22": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_b_q23": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_1_g_q1": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_1_g_q2": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q3": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q4": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q5": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q6": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q7": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q8": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q9": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q10": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q11": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q12": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q13": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q14": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q15": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q16": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q17": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q18": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q19": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q20": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q21": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q22": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_g_q23": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q1": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q2": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q3": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q4": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q5": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q6": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q7": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q8": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q9": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q10": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q11": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q12": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q13": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q14": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q15": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q16": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch12_1_1_t_q17": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q18": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q19": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q20": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q21": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch12_1_1_t_q22": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_1_t_q23": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch12_1_2_b_q1": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q2": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q3": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q4": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_2_b_q5": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_2_b_q6": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q7": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_2_b_q8": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q9": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q10": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q11": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q12": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_2_b_q13": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q14": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q15": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_2_b_q16": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_2_b_q17": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q18": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_2_b_q19": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q20": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q21": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_b_q22": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_2_b_q23": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q1": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q2": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q3": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q4": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q5": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q6": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q7": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q8": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q9": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q10": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q11": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q12": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q13": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q14": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q15": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q16": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q17": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q18": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_1_2_g_q19": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q20": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q21": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q22": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_g_q23": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q1": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q2": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q3": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q4": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q5": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q6": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q7": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q8": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q9": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q10": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q11": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q12": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q13": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q14": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q15": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q16": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q17": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch12_1_2_t_q18": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q19": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q20": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q21": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q22": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_1_2_t_q23": {
    "sectionId": "g7_c12_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch12_2_1_b_q1": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_1_b_q2": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q3": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q4": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_1_b_q5": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q6": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q7": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q8": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_1_b_q9": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q10": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q11": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_1_b_q12": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q13": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q14": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_1_b_q15": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q16": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q17": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q18": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q19": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_1_b_q20": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q21": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_1_b_q22": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_b_q23": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q1": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q2": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q3": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q4": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q5": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q6": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q7": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q8": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q9": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q10": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q11": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q12": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q13": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q14": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_1_g_q15": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q16": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q17": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q18": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q19": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q20": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q21": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q22": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_g_q23": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch12_2_1_t_q1": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q2": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q3": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q4": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q5": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q6": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q7": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q8": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q9": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q10": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q11": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q12": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q13": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_1_t_q14": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q15": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q16": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q17": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q18": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q19": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q20": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q21": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q22": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_1_t_q23": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch12_2_2_b_q1": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_2_b_q2": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_2_b_q3": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q4": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q5": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_2_b_q6": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_2_b_q7": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_2_b_q8": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_2_b_q9": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q10": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q11": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_2_b_q12": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q13": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q14": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q15": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q16": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q17": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q18": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q19": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q20": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_2_b_q21": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_b_q22": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch12_2_2_b_q23": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q1": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_2_g_q2": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q3": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q4": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q5": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q6": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q7": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q8": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q9": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q10": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q11": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q12": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q13": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q14": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q15": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q16": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q17": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q18": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q19": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q20": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q21": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q22": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_g_q23": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q1": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q2": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q3": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q4": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q5": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q6": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q7": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q8": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q9": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q10": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q11": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q12": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q13": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q14": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q15": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q16": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q17": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q18": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q19": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q20": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q21": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q22": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_2_t_q23": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q1": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_3_b_q2": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q3": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_3_b_q4": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q5": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q6": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q7": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q8": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_3_b_q9": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q10": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_3_b_q11": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_3_b_q12": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q13": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q14": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_3_b_q15": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q16": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q17": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_3_b_q18": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q19": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q20": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_3_b_q21": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q22": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_b_q23": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch12_2_3_g_q1": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q2": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q3": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q4": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q5": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q6": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q7": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q8": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q9": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q10": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q11": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q12": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q13": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q14": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q15": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q16": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q17": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q18": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q19": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q20": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q21": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q22": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_g_q23": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q1": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q2": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q3": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q4": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q5": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q6": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q7": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q8": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q9": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q10": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q11": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q12": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q13": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q14": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q15": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q16": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q17": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q18": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q19": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q20": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q21": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q22": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch12_2_3_t_q23": {
    "sectionId": "g7_c12_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_b_q1": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_b_q2": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_b_q3": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_b_q4": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_b_q5": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_b_q6": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_b_q7": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_b_q8": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_b_q9": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_b_q10": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_b_q11": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_b_q12": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_b_q13": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_b_q14": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_b_q15": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_g_q1": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q2": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q3": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q4": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q5": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q6": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q7": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q8": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q9": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q10": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q11": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_g_q12": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q13": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_g_q14": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_g_q15": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l1_t_q1": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q2": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q3": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q4": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch19_1_l1_t_q5": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch19_1_l1_t_q6": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q7": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q8": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q9": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q10": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q11": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q12": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q13": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q14": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l1_t_q15": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch19_1_l2_b_q1": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l2_b_q2": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l2_b_q3": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l2_b_q4": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_b_q5": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_b_q6": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_b_q7": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_b_q8": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_b_q9": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_b_q10": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l2_b_q11": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l2_b_q12": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l2_b_q13": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_b_q14": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l2_b_q15": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q1": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q2": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q3": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q4": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q5": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q6": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q7": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q8": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_1_l2_g_q9": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q10": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q11": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q12": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q13": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q14": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_g_q15": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q1": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q2": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q3": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q4": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q5": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q6": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q7": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q8": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q9": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q10": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q11": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q12": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_1_l2_t_q13": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch19_1_l2_t_q14": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch19_1_l2_t_q15": {
    "sectionId": "g8_c19_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q1": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l1_b_q2": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q3": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q4": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q5": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q6": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q7": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q8": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q9": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q10": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l1_b_q11": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l1_b_q12": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q13": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_b_q14": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l1_b_q15": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l1_g_q1": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_g_q2": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_g_q3": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l1_g_q4": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_g_q5": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l1_g_q6": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_g_q7": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l1_g_q8": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_g_q9": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_g_q10": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_g_q11": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l1_g_q12": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l1_g_q13": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l1_g_q14": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_g_q15": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l1_t_q1": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q2": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q3": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q4": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q5": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q6": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q7": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q8": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q9": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q10": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q11": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l1_t_q12": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l1_t_q13": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l1_t_q14": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l1_t_q15": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l2_b_q1": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l2_b_q2": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l2_b_q3": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_b_q4": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_b_q5": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_b_q6": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_b_q7": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_b_q8": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_b_q9": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_b_q10": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l2_b_q11": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l2_b_q12": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l2_b_q13": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l2_b_q14": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_b_q15": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q1": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q2": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l2_g_q3": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l2_g_q4": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l2_g_q5": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l2_g_q6": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q7": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q8": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q9": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q10": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q11": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q12": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q13": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l2_g_q14": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_g_q15": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q1": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q2": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l2_t_q3": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q4": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q5": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q6": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q7": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q8": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q9": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q10": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q11": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q12": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q13": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q14": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l2_t_q15": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q1": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l3_b_q2": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q3": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q4": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q5": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l3_b_q6": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q7": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q8": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q9": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q10": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l3_b_q11": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l3_b_q12": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q13": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l3_b_q14": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_b_q15": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l3_g_q1": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q2": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q3": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q4": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q5": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q6": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q7": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q8": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q9": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q10": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q11": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q12": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l3_g_q13": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l3_g_q14": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_g_q15": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_2_l3_t_q1": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q2": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q3": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q4": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q5": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch19_2_l3_t_q6": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q7": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q8": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q9": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q10": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q11": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q12": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q13": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q14": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_2_l3_t_q15": {
    "sectionId": "g8_c19_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_b_q1": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l1_b_q2": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l1_b_q3": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l1_b_q4": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l1_b_q5": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l1_b_q6": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_b_q7": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_b_q8": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_b_q9": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l1_b_q10": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_b_q11": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l1_b_q12": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_b_q13": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l1_b_q14": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_b_q15": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_g_q1": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_g_q2": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_g_q3": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_g_q4": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_g_q5": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_g_q6": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_g_q7": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_g_q8": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_g_q9": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_g_q10": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_g_q11": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_g_q12": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_g_q13": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_g_q14": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_g_q15": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_t_q1": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_t_q2": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_t_q3": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_t_q4": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_t_q5": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_t_q6": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_t_q7": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_t_q8": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_t_q9": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l1_t_q10": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_t_q11": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_t_q12": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_t_q13": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l1_t_q14": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l1_t_q15": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_b_q1": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l2_b_q2": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l2_b_q3": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l2_b_q4": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l2_b_q5": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_b_q6": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l2_b_q7": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_b_q8": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_b_q9": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_b_q10": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l2_b_q11": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_b_q12": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l2_b_q13": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l2_b_q14": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_b_q15": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_g_q1": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_g_q2": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_g_q3": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_g_q4": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_g_q5": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_g_q6": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_g_q7": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch19_3_l2_g_q8": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_g_q9": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_g_q10": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_g_q11": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_g_q12": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_g_q13": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_g_q14": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_g_q15": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_t_q1": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_t_q2": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_t_q3": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_t_q4": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_t_q5": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_t_q6": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_t_q7": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_t_q8": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_t_q9": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_t_q10": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_t_q11": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_t_q12": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_t_q13": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch19_3_l2_t_q14": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch19_3_l2_t_q15": {
    "sectionId": "g8_c19_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_b_q1": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l1_b_q2": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l1_b_q3": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_b_q4": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_b_q5": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l1_b_q6": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l1_b_q7": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_b_q8": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_b_q9": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_b_q10": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l1_b_q11": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l1_b_q12": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l1_b_q13": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_b_q14": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l1_b_q15": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_g_q1": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q2": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q3": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q4": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q5": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q6": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q7": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q8": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q9": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q10": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_g_q11": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q12": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_g_q13": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l1_g_q14": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_g_q15": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_t_q1": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_t_q2": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_t_q3": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_t_q4": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_t_q5": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_t_q6": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_t_q7": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_t_q8": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_t_q9": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_t_q10": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_t_q11": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_t_q12": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l1_t_q13": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_t_q14": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l1_t_q15": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l2_b_q1": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l2_b_q2": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_b_q3": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l2_b_q4": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_b_q5": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_b_q6": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_b_q7": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_b_q8": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l2_b_q9": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l2_b_q10": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l2_b_q11": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l2_b_q12": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l2_b_q13": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l2_b_q14": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l2_b_q15": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l2_g_q1": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q2": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q3": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q4": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q5": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q6": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q7": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q8": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l2_g_q9": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q10": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q11": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q12": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q13": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_g_q14": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l2_g_q15": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q1": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q2": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q3": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q4": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q5": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q6": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q7": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q8": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q9": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q10": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q11": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q12": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l2_t_q13": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l2_t_q14": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l2_t_q15": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l3_b_q1": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l3_b_q2": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l3_b_q3": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l3_b_q4": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_b_q5": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_b_q6": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l3_b_q7": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l3_b_q8": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_b_q9": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_b_q10": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l3_b_q11": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_b_q12": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l3_b_q13": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l3_b_q14": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_b_q15": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l3_g_q1": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_1_l3_g_q2": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q3": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q4": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q5": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q6": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q7": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q8": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l3_g_q9": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l3_g_q10": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q11": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q12": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q13": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l3_g_q14": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_g_q15": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l3_t_q1": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q2": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q3": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l3_t_q4": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q5": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q6": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q7": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q8": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q9": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q10": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q11": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q12": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l3_t_q13": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch20_1_l3_t_q14": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_1_l3_t_q15": {
    "sectionId": "g8_c20_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_b_q1": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_b_q2": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_b_q3": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_b_q4": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_b_q5": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_b_q6": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_b_q7": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_b_q8": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_b_q9": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_b_q10": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_b_q11": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_b_q12": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_b_q13": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_b_q14": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_b_q15": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l1_g_q1": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q2": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q3": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l1_g_q4": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q5": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q6": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q7": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q8": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q9": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q10": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q11": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q12": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q13": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_g_q14": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l1_g_q15": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_t_q1": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l1_t_q2": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_t_q3": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l1_t_q4": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_t_q5": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l1_t_q6": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_t_q7": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_t_q8": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l1_t_q9": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_t_q10": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_t_q11": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l1_t_q12": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l1_t_q13": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l1_t_q14": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l1_t_q15": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_b_q1": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l2_b_q2": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_b_q3": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_b_q4": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l2_b_q5": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_b_q6": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l2_b_q7": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_b_q8": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_b_q9": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_b_q10": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l2_b_q11": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l2_b_q12": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l2_b_q13": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l2_b_q14": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch20_2_l2_b_q15": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q1": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q2": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q3": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q4": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q5": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q6": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q7": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q8": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q9": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q10": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q11": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q12": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q13": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l2_g_q14": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_g_q15": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q1": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q2": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q3": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q4": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q5": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q6": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q7": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q8": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q9": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q10": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l2_t_q11": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l2_t_q12": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch20_2_l2_t_q13": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q14": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch20_2_l2_t_q15": {
    "sectionId": "g8_c20_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_1_1_b_q1": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_1_1_b_q2": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q3": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q4": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q5": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q6": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q7": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q8": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q9": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q10": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_1_1_b_q11": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_1_1_b_q12": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q13": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q14": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_b_q15": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q1": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q2": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q3": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q4": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q5": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q6": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q7": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q8": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q9": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q10": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q11": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q12": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q13": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q14": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_g_q15": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q1": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q2": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q3": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q4": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q5": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q6": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q7": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q8": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q9": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q10": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q11": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch21_1_1_t_q12": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q13": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q14": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_1_t_q15": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_b_q1": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_1_2_b_q2": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_1_2_b_q3": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_1_2_b_q4": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_b_q5": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_b_q6": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_b_q7": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_b_q8": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_b_q9": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_b_q10": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_1_2_b_q11": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_1_2_b_q12": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_1_2_b_q13": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_b_q14": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_b_q15": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q1": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q2": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q3": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q4": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q5": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q6": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q7": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q8": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q9": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q10": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q11": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q12": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q13": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q14": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_g_q15": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q1": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q2": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q3": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q4": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q5": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q6": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q7": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q8": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q9": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q10": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q11": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q12": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q13": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q14": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_1_2_t_q15": {
    "sectionId": "g8_c21_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_1_l1_b_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_1_l1_b_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_1_l1_b_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_1_l1_b_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_1_l1_b_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_b_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l1_g_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_g_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l1_t_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l1_t_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l1_t_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l2_b_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_1_l2_b_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_b_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l2_b_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_b_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_b_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_b_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_b_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l2_b_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_b_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_1_l2_b_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_1_l2_b_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_b_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_b_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_1_l2_b_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l2_g_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l2_g_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_g_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l2_t_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_1_l2_t_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l2_t_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_1_l2_t_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_b_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_2_l1_b_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_b_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_b_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_b_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_b_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_b_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_b_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_b_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_b_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_2_l1_b_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_2_l1_b_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l1_b_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_2_l1_b_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_2_l1_b_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l1_g_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_g_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l1_t_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l1_t_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l1_t_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l1_t_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l1_t_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l1_t_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_2_l2_b_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_2_l2_b_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l2_b_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_2_l2_b_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_b_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_2_l2_b_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l2_g_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l2_g_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_g_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l2_g_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_2_l2_t_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_2_l2_t_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_3_b_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_3_b_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_b_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_b_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_3_b_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_b_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_b_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_b_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_b_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_3_b_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_3_b_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_3_b_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_3_b_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_3_b_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_3_b_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_3_g_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_2_3_g_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_g_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_3_g_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_t_q1": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_t_q2": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_3_t_q3": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_t_q4": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_t_q5": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_t_q6": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_3_t_q7": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_t_q8": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_3_t_q9": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_t_q10": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_t_q11": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_2_3_t_q12": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_3_t_q13": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_3_t_q14": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_2_3_t_q15": {
    "sectionId": "g8_c21_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_b_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l1_b_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_b_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_b_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l1_b_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_b_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l1_b_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l1_b_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l1_b_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l1_b_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_b_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_b_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l1_b_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l1_b_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l1_b_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_g_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_g_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_g_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_g_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_g_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_g_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_g_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_g_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_g_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_g_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_g_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_g_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_g_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_g_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_g_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_t_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_t_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_t_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_t_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_t_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_t_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_t_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_t_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_t_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_t_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_t_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_t_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l1_t_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_t_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l1_t_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_b_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l2_b_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l2_b_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l2_b_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l2_b_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l2_b_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_b_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_b_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l2_b_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_b_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l2_b_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_b_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_b_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l2_b_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_1_l2_b_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_g_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_g_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_g_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_g_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_g_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_g_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_t_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_t_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_t_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_t_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_1_l2_t_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_1_l2_t_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l1_b_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l1_b_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l1_b_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l1_b_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l1_b_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l1_b_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_b_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_b_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_b_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_b_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l1_b_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l1_b_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l1_b_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l1_b_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_b_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_g_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l1_t_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l1_t_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l1_t_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l1_t_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l1_t_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l1_t_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_b_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l2_b_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l2_b_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l2_b_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_b_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_b_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_b_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_b_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l2_b_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_b_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l2_b_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l2_b_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_b_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l2_b_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_b_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_g_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_2_l2_g_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_g_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_g_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_g_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_g_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_g_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_g_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_g_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_g_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_g_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_g_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_g_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_g_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_g_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_t_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_t_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_t_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_t_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_2_l2_t_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_2_l2_t_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_b_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_b_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_b_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_b_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_b_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_b_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_b_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_b_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_3_l1_b_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_b_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_3_l1_b_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_3_l1_b_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_b_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_b_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_b_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_g_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_g_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_g_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_g_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_t_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_t_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_t_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_t_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_t_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_t_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_t_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_t_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_t_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_t_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_t_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_t_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_t_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l1_t_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l1_t_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_b_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_3_l2_b_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_b_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_3_l2_b_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_b_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_b_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_3_l2_g_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_g_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_g_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_g_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_g_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_g_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_g_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_g_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_g_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_g_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_g_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_g_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_g_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_g_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_g_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_t_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_t_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_t_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_t_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l2_t_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l2_t_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_3_l3_b_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_3_l3_b_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch21_3_3_l3_b_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_b_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l3_g_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_g_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q1": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q2": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q3": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q4": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q5": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q6": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch21_3_3_l3_t_q7": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q8": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q9": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q10": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q11": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q12": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q13": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q14": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch21_3_3_l3_t_q15": {
    "sectionId": "g8_c21_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l1_b_q1": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l1_b_q2": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_b_q3": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_b_q4": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_b_q5": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_b_q6": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l1_b_q7": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_b_q8": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l1_b_q9": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_b_q10": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l1_b_q11": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l1_b_q12": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l1_b_q13": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l1_b_q14": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l1_b_q15": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q1": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q2": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q3": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q4": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q5": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q6": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q7": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q8": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q9": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q10": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q11": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q12": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l1_g_q13": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q14": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_g_q15": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l1_t_q1": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q2": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q3": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q4": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q5": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q6": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q7": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q8": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q9": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q10": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l1_t_q11": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l1_t_q12": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q13": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l1_t_q14": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l1_t_q15": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l2_b_q1": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l2_b_q2": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l2_b_q3": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_b_q4": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_b_q5": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_b_q6": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_b_q7": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l2_b_q8": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l2_b_q9": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_b_q10": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l2_b_q11": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l2_b_q12": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l2_b_q13": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l2_b_q14": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_b_q15": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l2_g_q1": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q2": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q3": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q4": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l2_g_q5": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l2_g_q6": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l2_g_q7": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q8": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q9": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q10": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q11": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q12": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q13": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_g_q14": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l2_g_q15": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q1": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q2": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q3": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q4": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l2_t_q5": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l2_t_q6": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l2_t_q7": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q8": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q9": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q10": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q11": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q12": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q13": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l2_t_q14": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l2_t_q15": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_b_q1": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l3_b_q2": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l3_b_q3": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_b_q4": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l3_b_q5": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l3_b_q6": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l3_b_q7": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_b_q8": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_b_q9": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_b_q10": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l3_b_q11": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l3_b_q12": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l3_b_q13": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l3_b_q14": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_1_l3_b_q15": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l3_g_q1": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q2": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q3": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q4": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q5": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q6": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q7": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q8": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q9": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q10": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q11": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q12": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_g_q13": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l3_g_q14": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l3_g_q15": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l3_t_q1": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q2": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q3": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q4": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q5": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q6": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q7": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q8": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q9": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q10": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q11": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q12": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q13": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_1_l3_t_q14": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_1_l3_t_q15": {
    "sectionId": "g8_c22_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_b_q1": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l1_b_q2": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l1_b_q3": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l1_b_q4": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l1_b_q5": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_b_q6": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_b_q7": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_b_q8": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_b_q9": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_b_q10": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_b_q11": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l1_b_q12": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_b_q13": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l1_b_q14": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_b_q15": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_g_q1": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q2": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q3": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q4": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q5": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q6": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q7": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q8": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q9": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q10": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q11": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q12": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l1_g_q13": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_g_q14": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_g_q15": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_t_q1": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_t_q2": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_t_q3": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_t_q4": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_t_q5": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_t_q6": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_t_q7": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_t_q8": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l1_t_q9": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_t_q10": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_t_q11": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l1_t_q12": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_t_q13": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_t_q14": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l1_t_q15": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_b_q1": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l2_b_q2": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_b_q3": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_b_q4": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l2_b_q5": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_b_q6": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l2_b_q7": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l2_b_q8": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l2_b_q9": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_b_q10": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l2_b_q11": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l2_b_q12": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_b_q13": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l2_b_q14": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l2_b_q15": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_g_q1": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_g_q2": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q3": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q4": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q5": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q6": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q7": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q8": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q9": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q10": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q11": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_g_q12": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_g_q13": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_g_q14": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_g_q15": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_t_q1": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q2": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q3": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q4": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q5": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q6": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q7": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q8": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q9": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q10": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q11": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l2_t_q12": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_t_q13": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_t_q14": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l2_t_q15": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_b_q1": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l3_b_q2": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l3_b_q3": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l3_b_q4": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l3_b_q5": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l3_b_q6": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_b_q7": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_b_q8": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_b_q9": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_b_q10": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_b_q11": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_b_q12": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l3_b_q13": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_b_q14": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l3_b_q15": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l3_g_q1": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_g_q2": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_g_q3": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_g_q4": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_g_q5": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_g_q6": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_g_q7": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_g_q8": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_g_q9": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_g_q10": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_g_q11": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_g_q12": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_g_q13": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_g_q14": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_g_q15": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch22_2_l3_t_q1": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_t_q2": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_t_q3": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_t_q4": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_t_q5": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_t_q6": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_t_q7": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_t_q8": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_t_q9": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_t_q10": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_t_q11": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_t_q12": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_t_q13": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch22_2_l3_t_q14": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch22_2_l3_t_q15": {
    "sectionId": "g8_c22_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_1_b_q1": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_1_b_q2": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_1_b_q3": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch23_1_b_q4": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_1_b_q5": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_1_b_q6": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_b_q7": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_b_q8": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_b_q9": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_1_b_q10": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_1_b_q11": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_1_b_q12": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch23_1_b_q13": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_1_b_q14": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_1_b_q15": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q1": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q2": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q3": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q4": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q5": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q6": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q7": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q8": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q9": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q10": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q11": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q12": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch23_1_g_q13": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q14": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_g_q15": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q1": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q2": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q3": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q4": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q5": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q6": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q7": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q8": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q9": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q10": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q11": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q12": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch23_1_t_q13": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q14": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_1_t_q15": {
    "sectionId": "g8_c23_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_b_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l1_b_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l1_b_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l1_b_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_b_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l1_b_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_b_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_b_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_b_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_b_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l1_b_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l1_b_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_b_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l1_b_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l1_b_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l1_g_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l1_g_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l1_g_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_g_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l1_t_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l1_t_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l1_t_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l1_t_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_b_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l2_b_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_b_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_b_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l2_b_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_b_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l2_b_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_b_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_b_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_b_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l2_b_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l2_b_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l2_b_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l2_b_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l2_b_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l2_g_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_g_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l2_g_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l2_t_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l2_t_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l2_t_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l2_t_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l2_t_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l2_t_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l3_b_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l3_b_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l3_b_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l3_b_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l3_b_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l3_b_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_b_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_b_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_b_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_b_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l3_b_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l3_b_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l3_b_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l3_b_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l3_b_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l3_g_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l3_g_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l3_g_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_g_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l3_t_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l3_t_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l3_t_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l3_t_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l4_b_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l4_b_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_b_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_b_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l4_b_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l4_b_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_b_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_b_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_b_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_b_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l4_b_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l4_b_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l4_b_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l4_b_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_2_l4_b_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l4_g_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_g_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_2_l4_t_q1": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q2": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q3": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q4": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q5": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q6": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q7": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q8": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q9": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q10": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q11": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q12": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q13": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q14": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_2_l4_t_q15": {
    "sectionId": "g8_c23_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l1_b_q1": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l1_b_q2": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l1_b_q3": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l1_b_q4": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l1_b_q5": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_b_q6": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_b_q7": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l1_b_q8": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_b_q9": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_b_q10": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l1_b_q11": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l1_b_q12": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l1_b_q13": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_b_q14": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l1_b_q15": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l1_g_q1": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q2": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q3": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q4": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q5": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q6": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q7": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q8": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q9": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q10": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q11": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_g_q12": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l1_g_q13": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l1_g_q14": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l1_g_q15": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l1_t_q1": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q2": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q3": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q4": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q5": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q6": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q7": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q8": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q9": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q10": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q11": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q12": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l1_t_q13": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l1_t_q14": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l1_t_q15": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l2_b_q1": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l2_b_q2": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l2_b_q3": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l2_b_q4": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l2_b_q5": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_b_q6": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_b_q7": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l2_b_q8": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l2_b_q9": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_b_q10": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l2_b_q11": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l2_b_q12": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l2_b_q13": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l2_b_q14": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l2_b_q15": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l2_g_q1": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q2": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q3": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q4": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q5": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q6": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q7": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q8": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q9": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q10": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q11": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q12": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_g_q13": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l2_g_q14": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l2_g_q15": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q1": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q2": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q3": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q4": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q5": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q6": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q7": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q8": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q9": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q10": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q11": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q12": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l2_t_q13": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l2_t_q14": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l2_t_q15": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_b_q1": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l3_b_q2": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_b_q3": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l3_b_q4": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_b_q5": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l3_b_q6": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_b_q7": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_b_q8": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_b_q9": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_b_q10": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l3_b_q11": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l3_b_q12": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l3_b_q13": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_3_l3_b_q14": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_b_q15": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q1": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q2": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q3": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q4": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l3_g_q5": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q6": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q7": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q8": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q9": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q10": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q11": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q12": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q13": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_g_q14": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l3_g_q15": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l3_t_q1": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l3_t_q2": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q3": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q4": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q5": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q6": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q7": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q8": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q9": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q10": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q11": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q12": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q13": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_3_l3_t_q14": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_3_l3_t_q15": {
    "sectionId": "g8_c23_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_b_q1": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_4_l1_b_q2": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_4_l1_b_q3": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_b_q4": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_b_q5": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_b_q6": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_b_q7": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_b_q8": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_b_q9": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_b_q10": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_b_q11": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_b_q12": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_4_l1_b_q13": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_b_q14": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_b_q15": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_g_q1": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_g_q2": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_g_q3": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_g_q4": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_g_q5": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_g_q6": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_g_q7": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_g_q8": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_g_q9": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_g_q10": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_g_q11": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_g_q12": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_g_q13": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_g_q14": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_g_q15": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q1": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_t_q2": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_t_q3": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_t_q4": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q5": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q6": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l1_t_q7": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q8": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q9": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q10": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q11": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q12": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q13": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q14": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l1_t_q15": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_b_q1": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_4_l2_b_q2": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_4_l2_b_q3": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_4_l2_b_q4": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_4_l2_b_q5": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_b_q6": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_b_q7": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_b_q8": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_b_q9": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_b_q10": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_4_l2_b_q11": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_b_q12": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_b_q13": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_b_q14": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_b_q15": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch23_4_l2_g_q1": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q2": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q3": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_g_q4": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q5": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q6": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_g_q7": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q8": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q9": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_g_q10": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q11": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_g_q12": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q13": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q14": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_g_q15": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q1": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_t_q2": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q3": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_t_q4": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q5": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_t_q6": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q7": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q8": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_t_q9": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q10": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l2_t_q11": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q12": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q13": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q14": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l2_t_q15": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l3_b_q1": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q2": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q3": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q4": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q5": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q6": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q7": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q8": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l3_b_q9": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q10": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q11": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q12": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q13": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q14": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_b_q15": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q1": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q2": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q3": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q4": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q5": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q6": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q7": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q8": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q9": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q10": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l3_g_q11": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q12": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q13": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l3_g_q14": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_g_q15": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q1": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q2": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q3": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q4": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q5": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q6": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l3_t_q7": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q8": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q9": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q10": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l3_t_q11": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q12": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q13": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch23_4_l3_t_q14": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch23_4_l3_t_q15": {
    "sectionId": "g8_c23_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l1_b_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l1_b_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l1_b_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l1_b_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l1_b_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l1_b_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_b_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_b_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l1_b_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_b_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l1_b_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l1_b_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l1_b_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l1_b_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_b_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l1_g_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l1_g_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l1_g_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_g_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l1_t_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l1_t_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l1_t_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_b_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_b_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_b_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_b_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_b_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_b_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_b_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_b_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_b_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_b_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_b_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_b_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_b_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_b_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_b_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_g_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_g_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_g_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_g_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_g_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_t_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_t_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_t_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_t_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_t_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_t_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_t_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_t_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_t_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_t_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_t_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l2_t_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_t_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_t_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l2_t_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_b_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l3_b_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l3_b_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l3_b_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l3_b_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l3_b_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l3_b_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_b_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_b_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_b_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_b_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_b_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l3_b_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_b_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_b_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_1_l3_g_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_g_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_g_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_g_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_g_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_g_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_g_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_g_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_g_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_g_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_g_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_g_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_g_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_g_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_g_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_t_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_t_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_t_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_t_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_t_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_t_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_t_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_t_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_t_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_t_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_1_l3_t_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_t_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_t_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_t_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_1_l3_t_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l1_b_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l1_b_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l1_b_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_b_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_b_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l1_b_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_b_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_b_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_b_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_b_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l1_b_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l1_b_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l1_b_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_b_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_2_l1_b_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_g_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l1_t_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l2_b_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l2_b_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_1_2_l2_b_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_2_l2_b_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_b_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_2_l2_g_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_g_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_2_l2_g_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_1_2_l2_t_q1": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q2": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q3": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q4": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q5": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q6": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q7": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q8": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q9": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q10": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q11": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q12": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q13": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q14": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_1_2_l2_t_q15": {
    "sectionId": "g8_c24_s1",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l1_b_q1": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l1_b_q2": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l1_b_q3": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l1_b_q4": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l1_b_q5": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_b_q6": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_b_q7": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_b_q8": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_b_q9": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_b_q10": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l1_b_q11": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l1_b_q12": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l1_b_q13": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l1_b_q14": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l1_b_q15": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q1": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q2": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l1_g_q3": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q4": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q5": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q6": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q7": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q8": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q9": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q10": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q11": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q12": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q13": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q14": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_g_q15": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l1_t_q1": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q2": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q3": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q4": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q5": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q6": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q7": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q8": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q9": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q10": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q11": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q12": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l1_t_q13": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l1_t_q14": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l1_t_q15": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_b_q1": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l2_b_q2": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l2_b_q3": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_b_q4": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l2_b_q5": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_b_q6": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_b_q7": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_b_q8": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_b_q9": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_b_q10": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_b_q11": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_b_q12": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_b_q13": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_b_q14": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_b_q15": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l2_g_q1": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_g_q2": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_g_q3": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_g_q4": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_g_q5": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_g_q6": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_g_q7": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_g_q8": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_g_q9": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_2_l2_g_q10": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_g_q11": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_g_q12": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_g_q13": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_g_q14": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_g_q15": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q1": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q2": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q3": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q4": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q5": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q6": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q7": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q8": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q9": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q10": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_2_l2_t_q11": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_t_q12": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_t_q13": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_t_q14": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_2_l2_t_q15": {
    "sectionId": "g8_c24_s2",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_b_q1": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_3_b_q2": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_b_q3": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_3_b_q4": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_b_q5": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_3_b_q6": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_3_b_q7": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_b_q8": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_b_q9": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_b_q10": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_3_b_q11": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_b_q12": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_3_b_q13": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_3_b_q14": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_3_b_q15": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_g_q1": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q2": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q3": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q4": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_3_g_q5": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_g_q6": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q7": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q8": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q9": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q10": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q11": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q12": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_g_q13": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_g_q14": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_g_q15": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_t_q1": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_t_q2": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_t_q3": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_t_q4": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_t_q5": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_t_q6": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_t_q7": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_t_q8": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_t_q9": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_t_q10": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_t_q11": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_t_q12": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_t_q13": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_3_t_q14": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_3_t_q15": {
    "sectionId": "g8_c24_s3",
    "pedagogyTag": "comprehensive"
  },
  "ch24_4_b_q1": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_4_b_q2": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_4_b_q3": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_b_q4": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_4_b_q5": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_b_q6": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_4_b_q7": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_b_q8": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_b_q9": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_b_q10": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_4_b_q11": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_4_b_q12": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_4_b_q13": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_4_b_q14": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_featured"
  },
  "ch24_4_b_q15": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q1": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q2": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q3": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch24_4_g_q4": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q5": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q6": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q7": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q8": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q9": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q10": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q11": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q12": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q13": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q14": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_g_q15": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q1": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q2": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q3": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q4": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch24_4_t_q5": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q6": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q7": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q8": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q9": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q10": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q11": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch24_4_t_q12": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch24_4_t_q13": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "procedural_bank"
  },
  "ch24_4_t_q14": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "comprehensive"
  },
  "ch24_4_t_q15": {
    "sectionId": "g8_c24_s4",
    "pedagogyTag": "comprehensive"
  },
  "g9_wy_mid_1": {
    "sectionId": "g9_c25_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g9_wy_mid_4": {
    "sectionId": "g9_c25_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g9_gzpy_mid_q5": {
    "sectionId": "g9_c25_s4",
    "pedagogyTag": "procedural_bank"
  },
  "g9_wy_mid_8": {
    "sectionId": "g9_c25_s5",
    "pedagogyTag": "procedural_bank"
  },
  "g9_wy_mid_6": {
    "sectionId": "g9_c25_s7",
    "pedagogyTag": "procedural_bank"
  },
  "g9_wy_mid_16": {
    "sectionId": "g9_c25_s7",
    "pedagogyTag": "procedural_bank"
  },
  "g9_wy_mid_12": {
    "sectionId": "g9_c25_s8",
    "pedagogyTag": "procedural_bank"
  },
  "g9_wy_mid_9": {
    "sectionId": "g9_c27_s2_k",
    "pedagogyTag": "procedural_bank"
  },
  "g9_gzpy_mid_q22": {
    "sectionId": "g9_c25_s5",
    "pedagogyTag": "comprehensive"
  },
  "g9_wy_mid_20": {
    "sectionId": "g9_c25_s8",
    "pedagogyTag": "comprehensive"
  },
  "g9_wy_mid_13": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "g9_gzpy_mid_q6": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "g9_gzpy_mid_q20": {
    "sectionId": "g9_c25_s9",
    "pedagogyTag": "comprehensive"
  },
  "g9_wy_mid_15": {
    "sectionId": "g9_c26_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "g9_wy_mid_19": {
    "sectionId": "g9_c26_s4",
    "pedagogyTag": "comprehensive"
  },
  "g7_wy_mid_1": {
    "sectionId": "g7_c1_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_2": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_3": {
    "sectionId": "g7_c2_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_4": {
    "sectionId": "g7_c1_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_5": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_6": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_7": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_11": {
    "sectionId": "g7_c2_s3_2",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_12": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_13": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_14": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_15": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_16": {
    "sectionId": "g7_c1_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_17": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "tri13_1": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "procedural_bank"
  },
  "tri13_2": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "tri13_3": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "tri13_6": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "tri13_7": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "tri13_13": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "tri13_14": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "tri13_19": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_df_mid_q5": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q2": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q4": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q13": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_df_mid_q9": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q14": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q3": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "g8_lh_mid_q6": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q1": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q3": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q4": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q8": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q2": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q6": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q7": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q9": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q11": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q17": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_gzby_mid_q18": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_1": {
    "sectionId": "g8_c15_s1_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_2": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_3": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_4": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_5": {
    "sectionId": "g8_c13_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_6": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_7": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_8": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_9": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_11": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_12": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_13": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_14": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_16": {
    "sectionId": "g8_c15_s1_2",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_18": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g8_wy_mid_20": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g7_wy_mid_8": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "g7_wy_mid_9": {
    "sectionId": "g7_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_wy_mid_10": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_wy_mid_18": {
    "sectionId": "g7_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "g7_wy_mid_19": {
    "sectionId": "g7_c3_s1_3",
    "pedagogyTag": "comprehensive"
  },
  "g7_wy_mid_20": {
    "sectionId": "g7_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "g7_wy_mid_21": {
    "sectionId": "g7_c2_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g7_wy_mid_22": {
    "sectionId": "g7_c3_s1_2",
    "pedagogyTag": "comprehensive"
  },
  "g7_wy_mid_23": {
    "sectionId": "g7_c1_s2_5",
    "pedagogyTag": "comprehensive"
  },
  "tri13_4": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "tri13_5": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_8": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_9": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "tri13_10": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_11": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_12": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_15": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_16": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_17": {
    "sectionId": "g8_c13_s2_1",
    "pedagogyTag": "comprehensive"
  },
  "tri13_18": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_20": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "tri13_21": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_22": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "tri13_23": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_24": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "tri13_25": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "g8_lh_mid_q16": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q5": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q13": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q14": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q25": {
    "sectionId": "g8_c13_s2_2",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q21": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q22": {
    "sectionId": "g8_c14_s7",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q10": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q12": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q15": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q16": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q19": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q20": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q23": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "g8_gzby_mid_q24": {
    "sectionId": "g8_c15_s3_3",
    "pedagogyTag": "comprehensive"
  },
  "g8_wy_mid_10": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g8_wy_mid_15": {
    "sectionId": "g8_c15_s3_1",
    "pedagogyTag": "comprehensive"
  },
  "g8_wy_mid_17": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_wy_mid_19": {
    "sectionId": "g8_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "g8_wy_mid_21": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_wy_mid_22": {
    "sectionId": "g8_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "g8_wy_mid_23": {
    "sectionId": "g8_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "g6_up_43": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_up_71": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_hf_q5": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_13": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_2_37": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_31": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_2_66": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_up_79": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_95": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_3_1": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_3": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_17": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_25": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_2_42": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_2_58": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_2_65": {
    "sectionId": "g6_c1_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_up_74": {
    "sectionId": "g6_c1_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_15": {
    "sectionId": "g6_c1_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_5": {
    "sectionId": "g6_c1_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_19": {
    "sectionId": "g6_c1_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_2_36": {
    "sectionId": "g6_c1_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_28": {
    "sectionId": "g6_c1_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_2_63": {
    "sectionId": "g6_c1_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_up_91": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_12": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_up_67": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_4": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_up_78": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_up_80": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_2_34": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_2_35": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_3_22": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_2_52": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_sd_q3": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_hf_q10": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_sd_q5": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_hf_q12": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_hf_q26": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_up_75": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_36": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_sd_q27": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_up_73": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_2_16": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_2_25": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_35": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_sd_q17": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_up_63": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_37": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_32": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_sd_q31": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_sd_q18": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_sd_q22": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_sd_q28": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_hf_q18": {
    "sectionId": "g6_c1_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_up_60": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_8": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_9": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_up_92": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_8": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_14": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_11": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_12": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_16": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_22": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_30": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_21": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_23": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_38": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_39": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_26": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_27": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_29": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_60": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_61": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_64": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_33": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_34": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_67": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_96": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_38": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_39": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_63": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_67": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_68": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_70": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_71": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_97": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_3_98": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_sd_q26": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_hf_q15": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_hf_q19": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_zy_q2": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_zy_q26": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_zy_q31": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_zy_q34": {
    "sectionId": "g6_c1_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_a_10": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_4": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_5": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_9": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_3": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_b_9": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_13": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_a_15": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_a_16": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_2": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_3": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_7": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_12": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_14": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_21": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_hf_q23": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_zy_q6": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_a_11": {
    "sectionId": "g6_c2_s1",
    "pedagogyTag": "procedural_bank"
  },
  "g6_2_3": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_88": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_1": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_6": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_12": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_b_5": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_2_1": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_87": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_21": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_93": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_a_17": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_1": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_10": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_17": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_23": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_11": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_13": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_3_89": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_19": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_up_95": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_2_2": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_92": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_featured"
  },
  "g6_3_90": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_3_94": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_a_2": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_a_7": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_a_14": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_15": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_pos_b_16": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_hf_q16": {
    "sectionId": "g6_c2_s2",
    "pedagogyTag": "procedural_bank"
  },
  "g6_3_91": {
    "sectionId": "g6_c2_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_8": {
    "sectionId": "g6_c2_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_b_6": {
    "sectionId": "g6_c2_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_up_94": {
    "sectionId": "g6_c2_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_a_18": {
    "sectionId": "g6_c2_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_b_25": {
    "sectionId": "g6_c2_s3",
    "pedagogyTag": "procedural_featured"
  },
  "g6_pos_b_8": {
    "sectionId": "g6_c2_s3",
    "pedagogyTag": "procedural_bank"
  },
  "g6_up_23": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_9": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_2_14": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_a_19": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_a_20": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_a_22": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_a_23": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_a_24": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_a_25": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_b_4": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_b_18": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_b_20": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_b_22": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_pos_b_24": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_hf_q2": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_hf_q4": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  },
  "g6_hf_q24": {
    "sectionId": "g6_c2_fallback",
    "pedagogyTag": "comprehensive"
  }
};

  window.QUESTION_CATALOG_MAP = QUESTION_CATALOG_MAP;
})();
