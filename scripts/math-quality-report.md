# 题典网（math-exam-platform）全站数学公式与题库质量检查报告

## 一、回归测试结果

| 测试项 | 状态 | 详情 |
|---|---|---|
| Regression 1: cases 含 \frac 行拆分与分式结构 | **PASS** | `rows=["x=\\frac{1}{2}","y=-2"]` |
| Regression 2: 标准二元一次方程组行拆分 | **PASS** | `rows=["x+y=5","x-y=1"]` |
| Regression 3: cases 含 \ne 与 \text{①} 不破坏命令 | **PASS** | `rows=["x\\ne 0","y=\\text{①}"]` |
| Regression 4: matrix 2x2 保留原生 <m:m>/<m:mr>/<m:e> 行列结构 | **PASS** | `mr=2, me=4` |
| Regression 5: 审计报告提及的方程组片段全部正常转换 | **PASS** | `verified 33/33 snippets across 13 questions` |
| Regression 6: Word 重点命令转换及 \overline <m:bar>、\Delta/\triangle 区分 | **PASS** | `all symbols and <m:bar> verified` |
| Regression 7: KaTeX CDN 不可用时备用渲染器接管及 \triangle(△) 与 \Delta(Δ) 严格区分 | **PASS** | `CDN fallback HTML verified` |

## 二、五类数据源全量扫描汇总

| 数据源 | 存储文件 | 公式总数 | 命令种类 | KaTeX 异常 | 备用渲染不足 | Word 转换异常 | 缺失定界符(明确) | 括号/环境错误 | HTML 混排异常 | 字段规范异常 | 疑似未加 `$` (纯文本提示) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1. 数学题库主数据 | `js/data/questions.js` | 204204 | 75 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2. 程序性知识正文 | `js/data/procedural-knowledge.js & question-procedures.js` | 18397 | 58 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 |
| 3. 程序性知识动态演示数据 | `js/data/procedural-dynamic-demos.js` | 14993 | 60 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 4. 数学知识图谱数据 | `js/data/knowledge-nodes.js & knowledge-relations.js & question-knowledge.js` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 5. Word 组卷及导出内容 | `js/modules/docx-export.js (window.QUESTION_BANK 导出字段)` | 203386 | 75 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## 三、题库结构与多表同步门禁

| 门禁项 | 状态 | 详情 |
|---|---|---|
| 门禁 1: question-knowledge.js 100% 同步与侧边栏可达性 | **PASS** | `covered 12249/12249 questions` |
| 门禁 2: 程序性知识与动态演示 100% 匹配及先修链双向对称 | **PASS** | `verified 281 procedures & 281 demos` |
| 门禁 3: question-procedures.js 引用完整、单类精选≤3、防倒挂 | **PASS** | `verified 10118 procedure links` |
| 门禁 4: curriculum-catalog 与 question-catalog-map 小节防倒挂 | **PASS** | `verified 7262 catalog mappings` |
| 门禁 5: index.html 总题数角标与题库一致 | **PASS** | `index.html=12249, QUESTION_BANK=12249` |
| 门禁 6: 配图磁盘原图与 Base64 离线分片 100% 完整 | **PASS** | `verified 8443 referenced images & 8470 Base64 keys` |
| 门禁 7: 全库完全重复题检测（题干+选项+配图 MD5 联合指纹） | **PASS** | `0 exact duplicates across 12249 questions` |
| 门禁 8: 深度文本与公式洁净度（断词命令/上标除号/PUA乱码/空格填空/重复解/Δ三角形） | **PASS** | `0 hygiene issues across 12249 questions` |

## 四、错误与疑似项明细定位

### 1. 数学题库主数据 (`js/data/questions.js`)
- **明确错误：0 项**；**疑似项：0 项**。

### 2. 程序性知识正文 (`js/data/procedural-knowledge.js & question-procedures.js`)
- **[疑似项（纯文本说明，用于区分非渲染区如 title 属性）]** 共 11 项：
  - `2. 程序性知识正文.questionProcedures[7186].operationSummary`: `运用平方差公式分解(a-b)^2-c^2并结合三角形三边关系判符号`
  - `2. 程序性知识正文.questionProcedures[7188].operationSummary`: `连续运用平方差公式分解5^8-1找出20到30之间的因数`
  - `2. 程序性知识正文.questionProcedures[7192].operationSummary`: `连续套用平方差公式分解4^16-1判断整除因数`
  - `2. 程序性知识正文.questionProcedures[7193].operationSummary`: `连续运用平方差公式彻底分解81a^4-b^4破译密文`
  - `2. 程序性知识正文.questionProcedures[7194].operationSummary`: `连续套用平方差公式分解2^96-1找出60到70之间的因数`
  - `2. 程序性知识正文.questionProcedures[7197].operationSummary`: `整体套用平方差公式分解(2k+3)^2-4k^2判断整除性`
  - `2. 程序性知识正文.questionProcedures[7200].operationSummary`: `整体套用并连续二次使用平方差公式彻底分解(a^2+2)^2-36`
  - `2. 程序性知识正文.questionProcedures[7209].operationSummary`: `先提整体公因式2(x^2-y^2)再套用平方差公式破译密文`
  - `2. 程序性知识正文.questionProcedures[7210].operationSummary`: `先提整体公因式8(m^2-n^2)再套用平方差公式破译密文`
  - `2. 程序性知识正文.questionProcedures[7211].operationSummary`: `先提公因数2024^2023再套用平方差公式对照确定指数a`

### 3. 程序性知识动态演示数据 (`js/data/procedural-dynamic-demos.js`)
- **明确错误：0 项**；**疑似项：0 项**。

### 4. 数学知识图谱数据 (`js/data/knowledge-nodes.js & knowledge-relations.js & question-knowledge.js`)
- **明确错误：0 项**；**疑似项：0 项**。

### 5. Word 组卷及导出内容 (`js/modules/docx-export.js (window.QUESTION_BANK 导出字段)`)
- **明确错误：0 项**；**疑似项：0 项**。
