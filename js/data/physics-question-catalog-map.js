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
  },
  "phy_g9_c14_1_b_q1": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q2": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q3": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q4": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q5": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q6": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q7": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q8": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q9": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q10": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_b_q11": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q1": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q2": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q3": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q4": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q5": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q6": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q7": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q8": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q9": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q10": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q11": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_g_q12": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q1": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q2": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q3": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q4": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q5": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q6": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q7": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q8": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q9": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q10": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q11": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_1_t_q12": {
    "sectionId": "phy_g9_c14_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q1": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q2": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q3": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q4": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q5": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q6": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q7": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q8": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q9": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_b_q10": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q1": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q2": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q3": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q4": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q5": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q6": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q7": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q8": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q9": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q10": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_g_q11": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q1": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q2": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q3": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q4": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q5": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q6": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q7": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q8": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q9": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q10": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_2_t_q11": {
    "sectionId": "phy_g9_c14_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q1": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q2": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q3": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q4": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q5": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q6": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q7": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q8": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q9": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q10": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q11": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q12": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q13": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_b_q14": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q1": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q2": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q3": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q4": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q5": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q6": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q7": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q8": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q9": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q10": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q11": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q12": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q13": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q14": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_g_q15": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q1": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q2": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q3": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q4": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q5": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q6": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q7": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q8": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q9": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q10": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q11": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q12": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q13": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q14": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q15": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c14_3_t_q16": {
    "sectionId": "phy_g9_c14_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q1": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q2": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q3": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q4": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q5": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q6": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q7": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q8": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q9": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q10": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_b_q11": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q1": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q2": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q3": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q4": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q5": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q6": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q7": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q8": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q9": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q10": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_g_q11": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q1": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q2": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q3": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q4": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q5": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q6": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q7": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q8": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q9": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q10": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q11": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_1_t_q12": {
    "sectionId": "phy_g9_c15_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q1": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q2": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q3": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q4": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q5": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q6": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q7": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q8": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q9": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q10": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q11": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q12": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_b_q13": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q1": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q2": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q3": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q4": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q5": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q6": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q7": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q8": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q9": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q10": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q11": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q12": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_g_q13": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q1": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q2": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q3": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q4": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q5": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q6": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q7": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q8": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q9": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q10": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q11": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q12": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_2_t_q13": {
    "sectionId": "phy_g9_c15_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q1": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q2": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q3": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q4": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q5": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q6": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q7": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q8": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q9": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q10": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_b_q11": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q1": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q2": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q3": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q4": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q5": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q6": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q7": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q8": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q9": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q10": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q11": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_g_q12": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q1": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q2": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q3": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q4": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q5": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q6": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q7": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q8": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q9": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q10": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q11": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q12": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_3_t_q13": {
    "sectionId": "phy_g9_c15_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q1": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q2": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q3": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q4": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q5": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q6": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q7": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q8": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q9": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_b_q10": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q1": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q2": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q3": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q4": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q5": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q6": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q7": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q8": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q9": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_g_q10": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q1": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q2": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q3": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q4": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q5": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q6": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q7": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q8": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q9": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q10": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_4_t_q11": {
    "sectionId": "phy_g9_c15_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q1": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q2": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q3": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q4": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q5": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q6": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q7": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q8": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q9": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_b_q10": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q1": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q2": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q3": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q4": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q5": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q6": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q7": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q8": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q9": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_g_q10": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q1": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q2": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q3": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q4": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q5": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q6": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q7": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q8": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q9": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c15_5_t_q10": {
    "sectionId": "phy_g9_c15_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q1": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q2": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q3": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q4": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q5": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q6": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q7": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q8": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q9": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q10": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_b_q11": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q1": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q2": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q3": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q4": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q5": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q6": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q7": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q8": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q9": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q10": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_g_q11": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q1": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q2": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q3": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q4": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q5": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q6": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q7": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q8": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q9": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q10": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_1_t_q11": {
    "sectionId": "phy_g9_c16_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q1": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q2": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q3": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q4": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q5": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q6": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q7": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q8": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q9": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_b_q10": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q1": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q2": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q3": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q4": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q5": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q6": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q7": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q8": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q9": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_g_q10": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q1": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q2": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q3": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q4": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q5": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q6": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q7": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q8": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q9": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_2_t_q10": {
    "sectionId": "phy_g9_c16_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q1": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q2": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q3": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q4": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q5": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q6": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q7": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q8": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q9": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_b_q10": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q1": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q2": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q3": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q4": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q5": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q6": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q7": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q8": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q9": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q10": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_g_q11": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q1": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q2": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q3": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q4": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q5": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q6": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q7": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q8": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q9": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q10": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q11": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_3_t_q12": {
    "sectionId": "phy_g9_c16_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q1": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q2": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q3": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q4": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q5": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q6": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q7": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q8": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q9": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q10": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_b_q11": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q1": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q2": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q3": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q4": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q5": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q6": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q7": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q8": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q9": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q10": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_g_q11": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q1": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q2": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q3": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q4": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q5": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q6": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q7": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q8": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q9": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q10": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c16_4_t_q11": {
    "sectionId": "phy_g9_c16_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q1": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q2": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q3": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q4": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q5": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q6": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q7": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q8": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q9": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_b_q10": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q1": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q2": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q3": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q4": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q5": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q6": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q7": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q8": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q9": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_g_q10": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q1": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q2": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q3": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q4": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q5": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q6": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q7": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q8": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q9": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_1_t_q10": {
    "sectionId": "phy_g9_c17_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q1": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q2": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q3": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q4": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q5": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q6": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q7": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q8": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q9": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_b_q10": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q1": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q2": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q3": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q4": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q5": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q6": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q7": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q8": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q9": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_g_q10": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q1": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q3": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q4": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q5": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q6": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q7": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q8": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q9": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q10": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_2_t_q11": {
    "sectionId": "phy_g9_c17_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q1": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q2": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q3": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q4": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q5": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q6": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q7": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q8": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q9": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q10": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_b_q11": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q1": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q2": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q3": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q4": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q5": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q6": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q7": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q8": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q9": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q10": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_g_q11": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q1": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q2": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q3": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q4": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q5": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q6": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q7": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q8": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q9": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q10": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q11": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_3_t_q12": {
    "sectionId": "phy_g9_c17_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q1": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q2": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q3": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q4": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q5": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q6": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q7": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q8": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q9": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_b_q10": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q1": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q2": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q3": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q4": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q5": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q6": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q7": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q8": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q9": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q10": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_g_q11": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q1": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q2": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q3": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q4": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q5": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q6": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q7": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q8": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q9": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q10": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g9_c17_4_t_q11": {
    "sectionId": "phy_g9_c17_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q1": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q2": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q3": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q4": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q5": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q6": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q7": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q8": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q9": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q10": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_g_q11": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q1": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q2": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q3": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q4": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q5": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q6": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q7": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q8": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q9": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q10": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_1_t_q11": {
    "sectionId": "phy_g8_c1_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q1": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q2": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q3": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q4": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q5": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q6": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q7": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q8": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q9": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_b_q10": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q1": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q2": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q3": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q4": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q5": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q6": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q7": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q8": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q9": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_g_q10": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q1": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q2": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q3": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q4": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q5": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q6": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q7": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q8": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q9": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_2_t_q10": {
    "sectionId": "phy_g8_c1_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q1": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q2": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q3": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q4": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q5": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q6": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q7": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q8": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q9": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q10": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_b_q11": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q1": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q2": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q3": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q4": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q5": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q6": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q7": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q8": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q9": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q10": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_3_g_q11": {
    "sectionId": "phy_g8_c1_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q1": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q2": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q3": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q4": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q6": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q7": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q8": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q9": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q10": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_b_q11": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q1": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q2": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q3": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q4": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q5": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q6": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q7": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q8": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q9": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_g_q10": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q1": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q2": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q3": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q4": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q5": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q6": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q7": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q8": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q9": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c1_4_t_q10": {
    "sectionId": "phy_g8_c1_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q1": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q2": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q3": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q4": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q5": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q6": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q7": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q8": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q9": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q10": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q11": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_b_q12": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q1": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q2": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q3": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q4": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q5": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q6": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q7": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q8": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q9": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q10": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q11": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_g_q12": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q1": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q2": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q3": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q4": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q5": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q6": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q7": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q8": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q9": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q10": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q11": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q12": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_1_t_q13": {
    "sectionId": "phy_g8_c2_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q1": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q2": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q3": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q4": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q5": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q6": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q7": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q8": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q9": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q10": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q11": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q12": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q13": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q14": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q15": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_b_q16": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q1": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q2": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q3": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q4": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q5": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q6": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q7": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q8": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q9": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q10": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q11": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q12": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q13": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q14": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q15": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_g_q16": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q1": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q2": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q3": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q4": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q5": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q6": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q7": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q8": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q9": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q10": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q11": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q12": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q13": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q14": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q15": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_2_t_q16": {
    "sectionId": "phy_g8_c2_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q1": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q2": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q3": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q4": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q5": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q6": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q7": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q8": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q9": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q10": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q11": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_b_q12": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q1": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q2": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q3": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q4": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q5": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q6": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q7": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q8": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q9": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q10": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q11": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_g_q12": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q1": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q2": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q3": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q4": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q5": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q6": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q7": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q8": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q9": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q10": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q11": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_3_t_q12": {
    "sectionId": "phy_g8_c2_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q1": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q2": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q3": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q4": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q5": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q6": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q7": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q8": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q9": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q10": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_b_q11": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q1": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q2": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q3": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q4": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q5": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q6": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q7": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q8": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q9": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q10": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_g_q11": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q1": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q2": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q3": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q4": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q5": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q6": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q7": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q8": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q9": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q10": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c2_4_t_q11": {
    "sectionId": "phy_g8_c2_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q1": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q2": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q3": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q4": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q5": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q6": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q7": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q8": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q9": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q10": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q11": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_b_q12": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q1": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q2": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q3": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q4": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q5": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q6": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q7": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q8": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q9": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q10": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q11": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_g_q12": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q1": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q2": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q3": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q4": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q5": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q6": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q7": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q8": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q9": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q10": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q11": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_1_t_q12": {
    "sectionId": "phy_g8_c3_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q1": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q2": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q3": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q4": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q5": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q6": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q7": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q8": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q9": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q10": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q11": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q12": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_b_q13": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q1": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q2": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q3": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q4": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q5": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q6": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q7": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q8": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q9": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q10": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q11": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q12": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_g_q13": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q1": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q2": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q3": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q4": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q5": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q6": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q7": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q8": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q9": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q10": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q11": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q12": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_2_t_q13": {
    "sectionId": "phy_g8_c3_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q1": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q2": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q3": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q4": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q5": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q6": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q7": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q8": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q9": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q10": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b1_q11": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q1": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q2": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q3": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q4": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q5": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q6": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q7": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q8": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q9": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q10": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q11": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q12": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q13": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q14": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q15": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_b2_q16": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q1": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q2": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q3": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q4": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q5": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q6": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q7": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q8": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q9": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q10": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g1_q11": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q1": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q2": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q3": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q4": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q5": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q6": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q7": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q8": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q9": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q10": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q11": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q12": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q13": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q14": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q15": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_g2_q16": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q1": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q2": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q3": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q4": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q5": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q6": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q7": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q8": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q9": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q10": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t1_q11": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q1": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q2": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q3": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q4": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q5": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q6": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q7": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q8": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q9": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q10": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q11": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q12": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q13": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q14": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q15": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_3_t2_q16": {
    "sectionId": "phy_g8_c3_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q1": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q2": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q3": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q4": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q5": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q6": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q7": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q8": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q9": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q10": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q11": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_b_q12": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q1": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q2": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q3": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q4": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q5": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q6": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q7": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q8": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q9": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q10": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q11": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_g_q12": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q1": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q2": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q3": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q4": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q5": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q6": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q7": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q8": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q9": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q10": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q11": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_4_t_q12": {
    "sectionId": "phy_g8_c3_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q1": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q2": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q3": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q4": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q5": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q6": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q7": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q8": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q9": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q10": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_b_q11": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q1": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q2": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q3": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q4": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q5": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q6": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q7": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q8": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q9": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q10": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_g_q11": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q1": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q2": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q3": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q4": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q5": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q6": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q7": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q8": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q9": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q10": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c3_5_t_q11": {
    "sectionId": "phy_g8_c3_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q1": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q2": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q3": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q4": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q5": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q6": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q7": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q8": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q9": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q10": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q11": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_b_q12": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q1": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q2": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q3": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q4": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q5": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q6": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q7": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q8": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q9": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q10": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q11": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_g_q12": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q1": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q2": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q3": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q4": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q5": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q6": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q7": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q8": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q9": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q10": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q11": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_1_t_q12": {
    "sectionId": "phy_g8_c4_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q1": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q2": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q3": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q4": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q5": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q6": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q7": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q8": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q9": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q10": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q11": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q12": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_b_q13": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q1": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q2": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q3": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q4": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q5": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q6": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q7": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q8": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q9": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q10": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q11": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q12": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_g_q13": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q1": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q2": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q3": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q4": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q5": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q6": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q7": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q8": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q9": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q10": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q11": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q12": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_2_t_q13": {
    "sectionId": "phy_g8_c4_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q1": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q2": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q3": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q4": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q5": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q6": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q7": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q8": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q9": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q10": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_b_q11": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q1": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q2": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q3": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q4": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q5": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q6": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q7": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q8": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q9": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q10": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_g_q11": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q1": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q2": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q3": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q4": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q5": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q6": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q7": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q8": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q9": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q10": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_3_t_q11": {
    "sectionId": "phy_g8_c4_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q1": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q2": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q3": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q4": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q5": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q6": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q7": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q8": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q9": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q10": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_b_q11": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q1": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q2": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q3": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q4": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q5": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q6": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q7": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q8": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q9": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q10": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_g_q11": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q1": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q2": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q3": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q4": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q5": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q6": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q7": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q8": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q9": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q10": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_4_t_q11": {
    "sectionId": "phy_g8_c4_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q1": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q2": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q3": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q4": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q5": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q6": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q7": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q8": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q9": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_b_q10": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_g_q1": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c4_5_t_q1": {
    "sectionId": "phy_g8_c4_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q1": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q2": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q3": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q4": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q5": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q6": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q7": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q8": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q9": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q10": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q11": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q12": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_b_q13": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q1": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q2": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q3": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q4": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q5": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q6": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q7": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q8": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q9": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q10": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q11": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q12": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_g_q13": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q1": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q2": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q3": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q4": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q5": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q6": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q7": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q8": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q9": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q10": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q11": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q12": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_1_t_q13": {
    "sectionId": "phy_g8_c5_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q1": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q2": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q3": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q4": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q5": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q6": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q7": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q8": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q9": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q10": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_b_q11": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q1": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q2": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q3": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q4": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q5": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q6": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q7": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q8": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q9": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q10": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_g_q11": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q1": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q2": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q3": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q4": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q5": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q6": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q7": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q8": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q9": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q10": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_2_t_q11": {
    "sectionId": "phy_g8_c5_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q1": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q2": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q3": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q4": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q5": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q6": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q7": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q8": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q9": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_b_q10": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q1": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q2": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q3": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q4": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q5": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q6": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q7": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q8": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q9": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_g_q10": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q1": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q2": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q3": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q4": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q5": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q6": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q7": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q8": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q9": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_3_t_q10": {
    "sectionId": "phy_g8_c5_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q1": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q2": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q3": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q4": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q5": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q6": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q7": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q8": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q9": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q10": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q11": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_b_q12": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q1": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q2": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q3": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q4": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q5": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q6": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q7": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q8": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q9": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q10": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q11": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_g_q12": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q1": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q2": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q3": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q4": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q5": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q6": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q7": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q8": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q9": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q10": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q11": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_4_t_q12": {
    "sectionId": "phy_g8_c5_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q1": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q2": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q3": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q4": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q5": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q6": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q7": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q8": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q9": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_b_q10": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q1": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q2": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q3": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q4": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q5": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q6": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q7": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q8": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q9": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_g_q10": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q1": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q2": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q3": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q4": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q5": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q6": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q7": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q8": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q9": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c5_5_t_q10": {
    "sectionId": "phy_g8_c5_s5",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q1": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q2": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q3": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q4": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q5": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q6": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q7": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q8": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q9": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q10": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q11": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_b_q12": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q1": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q2": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q3": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q4": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q5": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q6": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q7": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q8": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q9": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q10": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_g_q11": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q1": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q2": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q3": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q4": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q5": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q6": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q7": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q8": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q9": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q10": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q11": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_1_t_q12": {
    "sectionId": "phy_g8_c6_s1",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q1": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q2": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q3": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q4": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q5": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q6": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q7": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q8": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q9": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q10": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q11": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_b_q12": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q1": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q2": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q3": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q4": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q5": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q6": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q7": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q8": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q9": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q10": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q11": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_g_q12": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q1": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q2": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q3": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q4": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q5": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q6": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q7": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q8": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q9": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q10": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q11": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_2_t_q12": {
    "sectionId": "phy_g8_c6_s2",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q1": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q2": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q3": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q4": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q5": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q6": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q7": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q8": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q9": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q10": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q11": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_b_q12": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q1": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q2": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q3": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q4": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q5": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q6": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q7": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q8": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q9": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q10": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q11": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_g_q12": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q1": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q2": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q3": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q4": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q5": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q6": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q7": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q8": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q9": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q10": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q11": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_3_t_q12": {
    "sectionId": "phy_g8_c6_s3",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q1": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q2": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q3": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q4": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q5": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q6": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q7": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q8": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q9": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q10": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q11": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_b_q12": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q1": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q2": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q3": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q4": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q5": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q6": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q7": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q8": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q9": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q10": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q11": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_g_q12": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q1": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q2": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q3": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q4": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q5": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q6": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q7": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q8": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q9": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q10": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q11": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  },
  "phy_g8_c6_4_t_q12": {
    "sectionId": "phy_g8_c6_s4",
    "pedagogyTag": "comprehensive"
  }
};

  window.PHYSICS_QUESTION_CATALOG_MAP = PHYSICS_QUESTION_CATALOG_MAP;
})();
