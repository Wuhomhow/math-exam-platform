/**
 * 初中物理非程序性题目（综合拓展/概念实验）与教材小节精确映射表
 * 严格遵循三层教学体系反倒挂规则：仅挂载不属于程序性精选/扩充的综合拓展题。
 * 挂接全局 window.PHYSICS_QUESTION_CATALOG_MAP，按需懒加载。
 */
(function () {
  const PHYSICS_QUESTION_CATALOG_MAP = {
  "phy_g8a_c1_choice_01": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8a_c2_choice_01": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8a_c3_choice_01": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8a_c4_blank_01": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8a_c6_blank_01": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8b_c8_choice_01": {
    "sectionId": "phy_g8_c8_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8b_c9_blank_01": {
    "sectionId": "phy_g8_c9_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8b_c10_exp_01": {
    "sectionId": "phy_g8_c10_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8b_c12_comp_01": {
    "sectionId": "phy_g8_c12_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_choice_01": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_exp_01": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c18_comp_01": {
    "sectionId": "phy_g9_c18_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c20_choice_01": {
    "sectionId": "phy_g9_c20_s6",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c21_choice_01": {
    "sectionId": "phy_g9_c21_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q1": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q2": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q3": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q4": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q5": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q6": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q7": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q8": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q9": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q10": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q11": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q12": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_b_q13": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q1": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q2": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q3": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q4": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q5": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q6": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q7": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q8": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q9": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q10": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q11": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q12": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q13": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_g_q14": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q1": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q2": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q3": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q4": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q5": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q6": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q7": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q8": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q9": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q10": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q11": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q12": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q13": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_1_t_q14": {
    "sectionId": "phy_g9_c13_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q1": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q2": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q3": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q4": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q5": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q6": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q7": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q8": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q9": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q10": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q11": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q12": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_b_q13": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q1": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q2": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q3": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q4": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q5": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q6": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q7": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q8": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q9": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q10": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q11": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_g_q12": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q1": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q2": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q3": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q4": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q5": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q6": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q7": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q8": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q9": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q10": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q11": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q12": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q13": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_2_t_q14": {
    "sectionId": "phy_g9_c13_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q1": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q2": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q3": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q4": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q5": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q6": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q7": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q8": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q9": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q10": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q11": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_b_q12": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q1": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q2": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q3": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q4": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q5": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q6": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q7": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q8": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q9": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q10": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q11": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_g_q12": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_t_q1": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_t_q2": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c13_3_t_q3": {
    "sectionId": "phy_g9_c13_s3",
    "pedagogyTag": "comprehensive"
  }
};

  window.PHYSICS_QUESTION_CATALOG_MAP = PHYSICS_QUESTION_CATALOG_MAP;
})();
