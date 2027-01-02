# 题典网（math-exam-platform）

> 好题成典，组卷有方 —— 面向初中数学、英语与物理三学科教学的纯前端题库检索、知识图谱、程序性知识动态演示、A/B 间隔双卷智能组卷、课堂投屏无限演算板、组卷管理分享与零依赖原生 Word / 交互 HTML 导出平台。

## 核心功能

* **题库选题与检索**：按年级/册次/章节与标准小节目录、题型（单选/填空/判断/解答）、四档难度（`容易`、`较易`、`中等`、`较难`）、题目定位（`程序性精选`、`程序性扩充`、`综合拓展`）及关键词（支持 `/` 快捷聚焦）快速筛题；支持分页、本页展开/收起解析、本页全选入篮、相似题「举一反三」、配图高清放大灯箱与单题高清截图复制。
* **A/B 间隔双卷智能组卷与学生学习闭环**：基于认知负荷、自我解释效应、间隔提取与元认知校准理论，采用「混合双轨制」——既内置 **6 套**教研精编高保真双卷（`5.1.2 等式的性质`、`5.2 含括号的一元一次方程`、`5.3 实际问题与一元一次方程`、`30.1.2 切线的性质`、`30.1.2 切线的判定`、`30.2 三角形的内切圆`），又支持对全站 **136 个**标准小节一键算法生成零重叠双卷：
  * **A 卷 · Day 1 新授立模**：分路径图式锚点卡 + 完整样例（末行内嵌**「自我解释微追问」**二选一原理核验，破除“看懂就会”流利度错觉）→ 半成品挖空 → 独立迁移成对引导褪去 + Gate 0 专长反转分流；
  * **B 卷 · Day 2–3 隔日交错与补救闭环**：去标签跨子题型混排 + **跨节先修易混穿插**（支持从先修 `Pxx`/前序小节混入易混旧知真题破除定势）+ 前置「策略预判」与同行**「把握度（笃定/犹豫）」元认知校准** + 卷尾延迟反馈（自动诊断 **🔴 高危盲区 / 🟡 图式未稳**、直连 `Pxx` **60fps 动态黑板全屏演示**，并在答错/犹豫时**自动解锁 1 道零重叠同程序靶向补救变式**）。
  * **全链路四端交付**：支持切换「教研标注版 / 学生实印版」、悬停可视化微调支架/换题，以及一键导出**零依赖单文件交互式 `.html`**（预埋离线公式、Base64 配图、靶向补救变式与 `localStorage` 本地进度暂存/清空重做）、**原生 OMML 公式 Word 学案（`.docx`）**、**A4 矢量 PDF** 与**零后端 URL 分享**。
* **数学知识图谱**：覆盖六至九年级 432 个知识节点与 637 条先修关系，支持树状视图与 SVG 网络视图双向联动、教师/学生双视角切换，以及关联题目二次筛选直入试题篮。
* **程序性知识工作台**：与共享教材标准小节目录 100% 对齐，内置一体化 60fps 动态黑板分步演示（支持课堂全屏投屏、完整板书讲义态、`0.75x–2.0x` 倍速与键盘快捷键）、等价判分跟做练习、双向先修链导航及按子题型变式分组的精选代表题抽屉。
* **我的组卷管理与零后端分享**：支持普通试卷与 `A/B 间隔双卷` 统一归档管理、单层文件夹（新建/改色/拖拽归档）、试卷检索与排序、卷面题目速览抽屉（单题挑入试题篮）、平台精选卷、批量整理与 JSON 备份导入导出；支持零后端 URL 分享（平台精选短链与自组卷/双卷 Deflate+Base64URL 自包含链接）、扫码二维码与独立只读预览。
* **试卷排版、整卷截图与 Word / PDF 导出**：支持 Word 级 A4 物理纸张分页预览、试题篮拖拽调序、解答题留白高度调节、学生卷 / 教师解析卷、单栏 / 双栏、左侧装订线（密封线）、按加入顺序 / 按题型分组 / 按考点顺序切换；支持整卷高清截图、纯净沙箱矢量 A4 PDF 导出，以及导出含原生 Word OMML 公式与插图的 `.docx` 文件。
* **英语高频词句（零超纲语境词库）**：切换至「英语」学科后，顶栏居中显示「高频词句」入口（支持 `#/en/vocab` 与 `#/en/vocab/<id>` 直达），按需懒加载 3,500 词零超纲动态语境词库；保留独立墨绿护眼书页卡片与深浅色主题切换、例句高亮与双击任意词条跳转、Web Speech API 语音朗读与语速音调调节、目录检索筛选与三段加权随机出词，完整兼容 `file://` 离线运行。
* **课堂全屏投屏与无限演算板**：支持从单题或整卷一键进入课堂投屏讲题（明亮白板/深色黑板双主题、自动/手动单分栏布局、字号缩放、题号速跳、四阶揭晓与当堂变式）；内置纯原生 Pointer Events + Canvas 2D OneNote 级无限画布（25%–300% 无级缩放平移、数位板 200Hz+ 压感采样与笔尾橡皮擦、套索圈选移动/缩放/旋转/克隆/改色、插入/收拢空白空间、笔尖停顿一笔成型、整笔/局部双模矢量橡皮擦、左题配图一键贴入、网格吸附、公式文本批注与板书截图），并采用 **IndexedDB 主存储 + localStorage 自动降级**实现按题本地持久化保存。

## 当前数据规模

| 维度 | 当前状态 |
| :--- | :--- |
| **题库总量** | **12,249 题**（覆盖六至九年级，`question-knowledge.js` 100% 全量覆盖） |
| **知识图谱** | **432 个**节点（4 个知识领域 + 65 个章节板块 + 363 个核心知识点），**637 条**先修依赖关系 |
| **标准小节目录** | 已接入 **37 个**核心章节、**137 个**正式标准小节（覆盖六至九年级核心章节，**7,262 条**目录映射） |
| **程序性知识** | **281 个**程序性知识卡片，100% 配备动态黑板分步演示（**10,118 条**题目关联） |
| **A/B 间隔双卷** | 内置 **6 套**高保真教研精编示范双卷（`5.1.2`、`5.2`、`5.3`、`30.1.2 切线的性质`、`30.1.2 切线的判定`、`30.2 三角形的内切圆`）+ 支持全站 **136 个**标准小节一键算法生成零重叠 A/B 双卷 |
| **离线配图索引** | `images-base64-part1~4.js` 共 **8,470 条** Base64 图片映射（与磁盘引用原图 100% 一致） |
| **英语题库规模** | **543 个题组**（覆盖初一至初三语法选择/完形填空/阅读理解/配对阅读/选词填空/读写综合/书面表达，含 **7 套**广东名校真题卷与 **288 张**离线 Base64 配图，按需懒加载零影响数学首屏） |
| **英语高频词句** | **3,500 词**零超纲动态语境词库（`js/data/english-vocab-words.js`，按需懒加载，可通过 `scripts/sync-english-vocab.py` 一键同步更新） |
| **物理题库规模** | **人教版全 22 章 / 108 节**完整骨架 + **1,613 道**广东中考六大题型题目（单选/填空/作图/实验探究/计算/综合能力，含八年级上册全 6 章、九年级全一册第 13–17 章全套课后作业）+ **132 个**图谱节点与 **123 条**先修关系 + **3 张**程序性动态演示卡（`PP01`–`PP03`）+ **2 套**平台精选示范卷 + **1,385 张**离线配图与 Base64 映射（10 个文件全部按需懒加载，零首屏损耗） |
| **公式质检状态** | 数学、英语、物理三套自动化质检门禁全部 PASS，**0 明确错误、0 疑似项** |

## 目录结构

```text
math-exam-platform/
├── index.html                          # 单页应用入口
├── sw.js                               # Service Worker 本地持久缓存（秒开与静默更新）
├── css/
│   ├── tailwind.src.css / tailwind.css # Tailwind 源码与编译产物
│   ├── design-tokens.css               # 浅色/深色主题语义设计 Token
│   ├── style.css                       # 全局与纸面排版样式表
│   └── english-vocab.css               # 英语高频词句作用域隔离样式表（按需懒加载）
├── assets/
│   ├── images/                         # 题目配图原图资源
│   └── vendor/katex/                   # 本地自托管 KaTeX 公式样式与字体
├── js/
│   ├── app.bundle.js                   # 首屏核心业务单文件合并包（由 build-app-bundle.py 生成）
│   ├── main.js                         # 事件绑定、引导与主启动流程
│   ├── data/                           # 题库、知识图谱、程序性知识、双卷与离线 Base64 分片数据
│   │   ├── questions.js                # 主题库完整数据（QUESTION_BANK）
│   │   ├── questions-bootstrap.js      # 首屏 30 题切片与全年级目录计数索引
│   │   ├── questions-lite.js           # 轻量题干选项包（首屏可交互后异步加载）
│   │   ├── questions-explanations.js   # 答案与详解分片包（按需加载）
│   │   ├── ab-spaced-papers.js         # A/B 间隔双卷高保真精编示范库（按需懒加载）
│   │   ├── knowledge-nodes.js          # 知识图谱节点
│   │   ├── knowledge-relations.js      # 知识图谱先修/关联关系
│   │   ├── question-knowledge.js       # 题目-知识点关联（需与 questions.js 100% 同步）
│   │   ├── curriculum-catalog.js       # 共享小节级标准目录配置
│   │   ├── question-catalog-map.js     # 题目-标准小节映射表
│   │   ├── procedural-knowledge.js     # 程序性知识正文
│   │   ├── question-procedures.js      # 题目-程序性知识关联
│   │   ├── procedural-dynamic-demos.js # 动态黑板演示数据（按需加载）
│   │   ├── images-base64-part1~4.js    # 数学离线 file:// 环境图片兜底分片（按需加载）
│   │   ├── english-questions.js        # 初中英语题库与广东名校卷（按需懒加载）
│   │   ├── english-vocab-words.js      # 英语高频词句 3,500 词数据（按需懒加载）
│   │   ├── images-base64-en.js         # 英语离线配图增量 Base64 映射（按需懒加载）
│   │   ├── physics-*.js                # 初中物理题库、22 章目录、图谱与程序性动态演示（9 文件按需懒加载）
│   │   └── images-base64-phy.js        # 物理离线矢量配图增量 Base64 映射（按需懒加载）
│   ├── modules/
│   │   ├── state.js                    # 状态管理、平台精选索引与本地存储
│   │   ├── render.js                   # 视图切换、题库渲染、截图与模块按需加载器
│   │   ├── ab-paper.js                 # A/B 间隔双卷智能生成、交互试做、支架微调与单文件 HTML 导出引擎
│   │   ├── my-papers.js                # 我的组卷管理中心、文件夹归档与备份导入导出
│   │   ├── paper-word-pages.js         # Word 级 A4 物理纸张测量与多页分栏分页引擎
│   │   ├── pdf-export.js               # 纯净同源打印沙箱与矢量 A4 PDF 导出引擎
│   │   ├── paper-share.js              # 零后端 URL 试卷/双卷分享、二维码与只读预览
│   │   ├── spotlight.js                # 课堂全屏投屏讲题模式
│   │   ├── spotlight-ink.js            # OneNote 级无限画布矢量引擎与 IndexedDB 板书存储
│   │   ├── command-palette.js          # ⌘K / Ctrl+K 全局快捷命令面板
│   │   ├── english-bank.js             # 英语题库渲染、目录树与智能随机组卷模块
│   │   ├── english-vocab.js            # 英语高频词句交互、TTS、目录与设置模块（按需懒加载）
│   │   ├── docx-export.js              # 数学试卷/A-B 学案原生 OMML 公式与 .docx 导出引擎（按需加载）
│   │   ├── docx-export-english.js      # 英语零依赖原生 OOXML .docx 导出引擎（按需加载）
│   │   ├── onboarding.js               # 新手使用指引模块
│   │   ├── knowledge-graph/            # 知识图谱索引与视图模块
│   │   └── procedural/                 # 程序性知识视图模块（按需加载）
│   └── utils/                          # 数学公式渲染、组卷引用角标、相似题与主题/提示工具
├── scripts/
│   ├── build-app-bundle.py             # 首屏核心业务 JS 单文件打包脚本
│   ├── build-css.sh                    # Tailwind CSS 本地编译脚本
│   ├── build-questions-bootstrap.py    # 首屏切片与轻量题库分片构建脚本
│   ├── sync-all.py                     # 一键同步生成产物并执行全部质检脚本（支持 --pre-commit）
│   ├── install-git-hooks.sh            # 安装本地 pre-commit 自动同步质检钩子
│   ├── check-css-tokens.py             # 深色模式共享 UI 表面语义 Token 回归门禁
│   ├── check-math-quality.py           # 数学全站公式语法、OMML 转换与多表同步门禁质检脚本
│   ├── check-english-quality.py        # 英语题库结构、名校卷、配图与高频词句 6 项门禁质检脚本
│   ├── sync-english-vocab.py           # 从 high-frequent-word/words.js 一键同步并校验高频词库
│   ├── check-physics-quality.py        # 物理题库全链路闭包、LaTeX/配图与跨三科 ID 冲突门禁脚本
│   ├── import-english-docx.py          # 英语 Word 试卷批量解析导入脚本
│   ├── import-physics-docx.py          # 物理 Word (.docx) 试卷批量解析与导入脚手架
│   ├── math-quality-report.md          # 自动生成的全站质量检查报告
│   └── audit-pilot-catalog.py          # 标准小节目录审计脚本
└── .github/workflows/
    └── math-quality.yml                # GitHub Actions 自动质检工作流
```

## 本地预览与部署

* **推荐本地预览（HTTP 模式，Word 导出与题卡截图将按需直拉原图，无需下载 Base64 分片）**：
  ```bash
  python3 -m http.server 8000
  ```
  然后在浏览器打开 `http://localhost:8000`。
* **离线打开**：也可直接双击 `index.html` 在浏览器中打开（导出带图 Word 或带图截图时会自动回退加载 Base64 分片；投屏板书存储会自动兼容 IndexedDB / localStorage）。
* **线上部署**：纯静态站点，直接推送至 GitHub `main` 分支并通过 GitHub Pages 发布即可。

## 构建打包与质量检查

修改前端业务模块（`js/modules/*`、`js/utils/*`、`js/main.js`）、题库数据（`js/data/*`）或样式（`index.html`、`css/*`）后，可一键同步所有生成产物并执行全部质检门禁；也推荐一次性安装本地 `pre-commit` 钩子自动防止提交产物不同步：

```bash
# 推荐：一次性安装 Git pre-commit 自动同步与质检钩子
./scripts/install-git-hooks.sh

# 一键重建全部生成产物（bootstrap/lite/explanations、app.bundle.js、tailwind.css）并运行全量质检
python3 scripts/sync-all.py

# 或分步执行：
# 1. 重建数学首屏切片、轻量题库、详解分片、首屏业务包与 Tailwind CSS
python3 scripts/build-questions-bootstrap.py
python3 scripts/build-app-bundle.py
./scripts/build-css.sh

# 2. 执行深色模式表面 Token 门禁与三科全量数据质检
python3 scripts/check-css-tokens.py
python3 scripts/check-math-quality.py
python3 scripts/check-english-quality.py
python3 scripts/check-physics-quality.py
```

脚本会自动执行并更新 `scripts/math-quality-report.md`：
1. **7 项公式与 OMML 回归测试**：含 `cases`、`matrix`、`\overline`、`\triangle`/`\Delta` 区分与 CDN 离线回退。
2. **五类数据源全量公式扫描**：检查 `$...$` 定界符、花括号、环境配对、KaTeX 语法、备用渲染器、Word OMML 转换及题库字段规范（`knowledge` 非空、`difficulty` 严格属于四档、`chapter` 无多余空格）。
3. **8 项题库结构、多表同步与洁净度门禁**：校验 `question-knowledge.js` 100% 覆盖、程序性知识与动态演示 100% 匹配及先修链双向对称、`question-procedures.js` 单类精选 ≤ 3 与防倒挂、目录小节防倒挂、`index.html` 总题数角标一致、配图原图与 Base64 离线分片 100% 完整、全库完全重复题（题干+选项+配图 MD5 联合指纹）零重复检测，以及深度文本与公式洁净度（断词命令/上标除号/PUA 乱码/空格填空/重复解/Δ 三角形）零异常。

推送至 `main` 分支或创建 PR 时，GitHub Actions 会自动执行同一套质检脚本。

## 新题录入与多表同步流程（SOP）

从本地 Word（`.docx`）课后作业或试卷批量录题时，按以下 4 步闭环执行，可避免公式渲染异常或前端各视图题量不一致：

### 1. Word XML 解析与格式规范
* **OMML 公式转换**：完整解析 `w:p`、`m:oMath`、`w:vertAlign`（上下标）及 `w:tbl`，所有数学表达式统一用 `$...$` 包裹 LaTeX：
  * 方程组（`m:d` + `m:eqArr`/`m:m` 或裸露 `{... \\ ...`）统一转为 `\begin{cases}...\end{cases}`；
  * 弧符号（`m:groupChr`/`m:acc`/`m:limUpp` 含 `⏜`/`⌢`/`⌒`）统一转为 `\overset{\frown}{...}`，上划线转为 `\overline{...}`；
  * 避免在 `\overset{\frown}{...}` 内嵌套 `^{'}` 上标（应直接写 `BD'`），避免使用备用渲染器与 Word OMML 不支持的命令（如 `\underline`、`\mapsto`）；公式内的 `α`/`β` 转为 `\alpha`/`\beta`，所有几何与运算命令（如 `\pi`、`\because`、`\times`、`\div`、`\le`、`\ge`、`\neq`、`\cdot`）后紧跟字母或数字时自动补空格（防止出现 `\timesAB` 类粘连错误）。
* **配图提取边界**：仅提取 `word/document.xml` 中实际通过 `a:blip` 引用的图片，忽略 `word/media/` 中修订残留的未引用孤立图片。
* **表格与选项处理**：若 `w:tbl` 单元格以 `A./B./C./D.` 开头则解析为单选题 `options` 数组；数据表则转为简洁的 HTML `<table>` 嵌入题干或解析。支持组卷网同行选项（如 `A．...B．...`）与多行混排选项切分。
* **难度统一**：所有题目 `difficulty` 统一映射为 `容易`、`较易`、`中等`、`较难` 四档（文档中的 `适中` 映射为 `中等`；小数难度按 `≥0.90` 容易、`0.75–0.89` 较易、`0.55–0.74` 中等、`<0.55` 较难映射）。
* **试卷拆散规则**：期中/综合测试卷按每道题的【考点】拆散归入对应知识点章节，不放入成品卷分组。

### 2. 试运行、联合查重与配图安全落盘
* **先 `--dry-run` 试运行**：正式写入前先检查每份文档的解析题数、`bad_opts`（选项不足/超出 4 项）、`empty_ans`（空答案）以及跨库/批内重复明细。
* **联合查重与纯图选择题防误判**：去除题干中的 HTML 标签、试卷出处前缀（如 `（25-26九年级上·...）`）及标点空格后，采用「题干 + 选项」联合指纹与现有 `questions.js` 及本批次内部双重查重；对于**纯图选择题**（选项全为 `<img ...>`），指纹必须附加选项图片的 MD5 哈希，既能拦截跨库重复题，又避免把题干相同但配图不同的纯图题误判为重复。
* **配图安全落盘（防误删红线）**：仅将去重后最终入库题目实际引用的新配图写入 `assets/images/`，**严禁按章节前缀通配符（如 `ch16_*`）批量清理 `assets/images/`**，防止误删同章节历史配图。

### 3. 多表全同步清单（核心防漏点）
仅写入 `questions.js` 会导致知识图谱、考点侧边栏或标准小节目录的题量对不上。每次录题必须同步更新以下文件：
1. **`js/data/questions.js`**：追加去重后的新题，按各 `chapter` 顺延编号 `number` 与 `sectionNumber`，确保全库 `id` 唯一。
2. **`assets/images/` 与 `js/data/images-base64-part1~4.js`**：保存新提取配图并注册对应 Base64 条目，保障离线 `file://` 预览与 Word 导出。
3. **`js/data/question-knowledge.js`**：对照 `knowledge-nodes.js` 为每道新题补充 `knowledgeIds` 与 `roles`（`primary` / `secondary`），保持 **100% 全库覆盖**（考点侧边栏题量直接来源于此）。
4. **`js/data/curriculum-catalog.js` 与 `js/data/question-catalog-map.js`**：确认目标章与小节已在 `curriculum-catalog.js` 中定义（如新增 `g7_c5_s3`、`g8_c13`、`g8_c18_s4/s5`、`g9_c30` 等），并将新题 ID 映射至对应 `sectionId` 与 `pedagogyTag`。
5. **`js/modules/state.js`**（仅新增全新章号时需要）：补充年级识别正则与侧边栏章节分组（如新增第 29、30 章）。
6. **`index.html`**：同步更新 `#allQuestionCount` 显示的总题数。
7. **`js/data/question-procedures.js`**（按需）：新增或关联程序性知识题目时，必须严格遵循下方《程序性知识添加与存量质检规范（SOP）》，满足纯程序性判定与极相似题 3 道上限后方可入主集合。

### 4. 全量质检与收尾
* 运行 `python3 scripts/check-math-quality.py`，核对 `questions.js` 与 Word 导出链路达到 **0 明确错误、0 疑似项**；
* 校验 `questions.js` ID 唯一性、`question-knowledge.js` 覆盖率 100%，以及新增配图均已注册至 Base64 分片；
* 确认无误后按需清理根目录原始 `.docx` 文件并提交推送。

## 程序性知识添加与存量质检规范（SOP）

所有新增程序性知识模块（`SCREENING` 筛选入库）与存量集合审计（`AUDIT` 剔除综合题与超限相似题），均须统一执行以下规范，确保程序性训练与普通章节题库边界清晰。

### 1. 红线规则与项目落库映射
1. **唯一依据**：所有操作级解题拆解必须 100% 源自 `js/data/questions.js` 中的**标准答案**，严禁外部搜索或自行脑补替代解法。
2. **原始数据只读**：严禁修改 `js/data/questions.js` 中的原始题干、选项、标准答案或原始题目结构。
3. **禁止物理复制**：程序性题目集合仅通过 `js/data/question-procedures.js` 中的引用 ID（`questionId` + `partId`）动态映射生成，严禁在集合中重复拷贝原题正文。
4. **共享目录架构**：严格沿用 `js/data/curriculum-catalog.js` 既有小节目录，不得自造平行目录。
5. **动态演示必配**：每一个程序性知识（`Pxx`）都必须在 `js/data/procedural-dynamic-demos.js` 中配备对应的动态黑板分步演示，确保与 `steps` 核心操作一一呼应，不得遗漏。
6. **先修关系双向挂载**：若当前新增或更新的程序性知识（`Pxx`）是已有后续程序性知识的前置知识，除在当前 `Pxx` 的 `subsequentProcedureIds` 中标明后续节点外，还必须**反向挂载**到对应后续 `Pxx` 的 `prerequisites` 与 `prerequisiteProcedureIds` 中（替换原有的概念占位项或补充缺失依赖），确保全站程序性知识先修链完整闭合。

| 规范字段 / 标签 | 本项目落库位置与字段映射 | 说明 |
| :--- | :--- | :--- |
| `sectionId` / `collectionName` | `js/data/procedural-knowledge.js`（`chapter`、`name`） | 沿用共享小节目录；统一以当前阶段**最新引入的核心知识**命名 |
| `dependencies` | `js/data/procedural-knowledge.js`（`prerequisites`、`prerequisiteProcedureIds`） | 解题中用到的旧知识不参与命名，仅记录为前置依赖 |
| 动态黑板演示（必配） | `js/data/procedural-dynamic-demos.js` | 每个 `Pxx` 均须配备完整的分步动态演示，覆盖率保持 100% |
| `纯程序性` / `程序性精选`（`proceduralSet` / `procedural_featured`） | `js/data/question-procedures.js`（默认展示条目） | 聚焦单一 `Pxx` 核心操作、步骤严格不超界且与动态演示强对应；同一相似题型分组最多精选 **3 道**代表题，在工作台与题库双板块展示。写入 `questionId`、`procedureId`、`partId`（单问 `null`，多问如 `'(1)'`）、连续递增的 `sortOrder`/`order`、`subType`、`operationSummary` |
| `程序性扩充`（`divertedItems` / `procedural_bank`） | `js/data/question-procedures.js`（`visibility: 'bank_only'`） | 同属纯程序性训练，专指**同一程序性知识下相同结构/同类型的题目超过 3 道精选上限后**，经去重优化分流出的同类巩固题与变式题；不入工作台主集合，仅在题库供补充调用。**严禁在某考点/知识点“程序性精选为 0 题”时出现程序性扩充题** |
| `综合拓展`（`divertedItems` / `comprehensive`） | 不写入 `question-procedures.js`，在 `question-catalog-map.js` 标注 `pedagogyTag: 'comprehensive'` | 含实际情境建模、多知识点/跨章节综合、新定义/规律探究、数轴字母综合推理或非纯步骤训练的题目，剔除出程序性训练体系，仅在题库综合训练中展示 |

### 2. 三档题目定位定义与防倒挂红线
1. **程序性精选（`procedural_featured`）**：对应具体 `Pxx` 的“最小高纯度代表题集”。每道入选题目（或独立小问 `partId`）均须严格匹配该 `Pxx` 的 `steps` 操作路径、零额外建模，且同一相似结构题型（`subType`）**最多保留 3 道**，兼顾标准步骤示范与高频易错点覆盖，在「程序性知识工作台」和「题库」双板块展示。
2. **程序性扩充（`procedural_bank`）**：对应具体 `Pxx` 的“同类超限优化池”。当某一程序性知识下相同结构的纯程序性题目**超过 3 道上限**时，保留最优 3 道作为「程序性精选」，其余同类重复结构题或同型变式题经去重优化后分流至「程序性扩充」（`visibility: 'bank_only'`），仅在题库中供教师按需扩充调用。
   * **防倒挂红线**：`程序性扩充` 必须以该考点/知识点已存在对应的「程序性精选」为前提——**绝不允许出现“程序性精选为 0 题，却存在程序性扩充题”的倒挂现象**，也不允许将综合应用题当作 `procedural_bank` 兜底。
3. **综合拓展（`comprehensive`）**：凡涉及情境数学建模、跨考点/跨章节综合运用、规律猜想、数轴字母综合推理、开放说理或步骤超出单一 `Pxx` 操作边界的题目，一律归入「综合拓展」（在 `question-catalog-map.js` 标注 `pedagogyTag: 'comprehensive'`），不纳入程序性精选与扩充池。

### 3. 筛选、分流与输出前强制自检
对每道题（或多小问题目的每个独立小问）依次执行以下 5 项判定：
1. **粒度拆解**：多小问题必须拆解至最小考查单元，通过 `partId` 精确关联，避免整题粗粒度引入无关考点。
2. **命名与依赖归属**：以当前学习阶段最新引入的核心知识命名；前置旧知识仅写入 `dependencies` / `prerequisites`。
3. **纯度与相关性判定**：须同时满足**纯程序性**（聚焦单一程序性技能、步骤紧凑明确且解题步骤不超出该 `Pxx` 定义的核心操作步骤）、**零额外建模**（不含额外数学建模、复杂情境转化或跨章节综合应用）、**演练强关联**（可直接映射到 `procedural-dynamic-demos.js` 动态教学演练的分步操作）。
4. **极相似题限流（上限 3 道）**：同一程序性知识点下，题型结构、运算路径与考查方式高度相似的题目（同一 `similarityGroup` / `subType`），主集合**最多保留 3 道**（优先保留步骤最标准、覆盖常见易错点或数值最简洁的 3 道），其余分流至 `程序性扩充`。
5. **全量标签分流（不丢弃任何题目）**：每道题（或每个 `partId`）必须且只能标注 `纯程序性`、`程序性扩充`、`综合拓展` 三者之一，并记录具体分流/剔除原因。

**落库前强制自检（须全部 `PASS`）**：
* **`[依据核查]`**：解题拆解是否 100% 源自原标准答案，且未改动原始数据？
* **`[纯度核查]`**：主集合中是否已彻底剔除含建模或综合性质的题目？
* **`[去重核查]`**：单个知识点下极相似题是否严格不超过 3 道？
* **`[关联核查]`**：多小问题是否已精确绑定 `partId`？集合是否仅存引用且 `order`/`sortOrder` 显式连续？
* **`[分流核查]`**：所有未入选主集合的题目是否均已标注 `程序性扩充` 或 `综合拓展`？
* **`[演示核查]`**：该 `Pxx` 是否已在 `js/data/procedural-dynamic-demos.js` 中配备完整的动态黑板分步演示？
* **`[先修核查]`**：若当前 `Pxx` 是已有后续程序性知识的前置知识，是否已双向挂载至后续节点的 `prerequisites` 与 `prerequisiteProcedureIds`？

### 4. 自动化筛选与质检标准 Prompt 模板

批量新增或审计存量集合时，按单个小节分批喂入下方标准 Prompt，校验输出自检报告全部 `PASS` 后再落库。

| 占位符 | 填入内容 | 典型场景 |
| :--- | :--- | :--- |
| `{{MODE}}` | `SCREENING` 或 `AUDIT` | 新章节建集选 `SCREENING`；清理存量综合题选 `AUDIT` |
| `{{SECTION_INFO}}` | 章节与小节名、本节新知识点 | 确保集合命名不跑偏，前置知识准确落入 `dependencies` |
| `{{QUESTIONS_DATA}}` | 题目 JSON 片段（含标准答案） | 建议按单个小节分批喂入，避免单次上下文过长导致相似题漏判 |

<details>
<summary>展开查看完整 Prompt 正文（点击右上角可直接复制）</summary>

````markdown
### Role
你是一名严格的中学数学题库**程序性知识筛选与质检专家**。你的任务是根据给定题库数据，完成题目操作级拆解、纯程序性筛选、标签分流与集合构建，或对现有集合进行合规性审计。

### Input Data
*   **运行模式**：`{{MODE}}`（可选值：`SCREENING` 筛选入库 / `AUDIT` 存量质检）
*   **所属小节目录**：`{{SECTION_INFO}}`（复用题库原有小节目录与当前阶段新引入知识点）
*   **待处理题目数据**：`{{QUESTIONS_DATA}}`（含题目 ID、题干、小问结构、标准答案；质检模式下含现有集合配置）

### Hard Constraints（红线规则，违反即判定失败）
1.  **唯一依据**：所有操作级解题拆解必须严格以输入数据中的**标准答案**为唯一依据，严禁外部搜索或自行脑补替代解法。
2.  **原始数据只读**：严禁修改原始题干、选项、标准答案或原始题目结构。
3.  **禁止物理复制**：集合仅通过引用 ID（及 `partId`）动态映射生成，严禁在集合中重复拷贝原题正文。
4.  **共享目录架构**：严格沿用输入的题库小节目录，不得自造平行目录。

### Screening & Tagging Rules（筛选与分流标准）
对每一道题（或多小问题目的每一个独立小问）依次执行以下判定：

#### 1. 粒度拆解
*   若题目包含多个小问，必须拆解至最小考查单元，通过 `partId` 精确关联，避免整题粗粒度引入无关考点。

#### 2. 命名与依赖归属
*   **集合命名**：统一以当前学习阶段**最新引入的核心知识**命名。
*   **前置依赖**：解题中用到的旧知识不参与命名，仅记录于 `dependencies` 字段。

#### 3. 纯度与相关性判定
同时满足以下条件方可进入候选池：
*   **纯程序性**：聚焦单一程序性技能执行，步骤紧凑、路径明确。
*   **零额外建模**：不包含额外数学建模、复杂情境转化或跨章节综合应用。
*   **演练强关联**：可直接映射到动态教学演练的分步操作中。

#### 4. 极相似题限流（上限 3 道）
*   同一程序性知识点下，题型结构、运算路径与考查方式高度相似的题目，主集合**最多保留 3 道**。
*   超出 3 道时，优先保留步骤最标准、覆盖常见易错点或数值最简洁的 3 道；其余归入扩充标签。

#### 5. 全量标签分流（不丢弃任何题目）
每道题（或每个 `partId`）必须且只能分配以下一个功能定位标签：
*   `纯程序性`：通过纯度判定、演练强关联且未超 3 道上限 → **入选主集合**，分配从 1 开始连续递增的显式排序号 `order`。
*   `程序性扩充`：属于纯程序性训练，但因极相似题已满 3 道或属于同类变式巩固 → **不入主集合**，供题库补充练习调用。
*   `综合拓展`：含额外建模、跨知识点综合或非纯步骤训练 → **剔除出主集合**，归入综合训练体系。

### Quality Audit Checklist（输出前强制自检）
生成结果前逐项核验，并在报告中标记 `PASS` / `FAIL`：
1.  **[依据核查]** 解题拆解是否 100% 源自原标准答案，且未改动原始数据？
2.  **[纯度核查]** 主集合中是否已彻底剔除含建模或综合性质的题目？
3.  **[去重核查]** 单个知识点下极相似题是否严格不超过 3 道？
4.  **[关联核查]** 多小问题是否已精确绑定 `partId`？集合是否仅存引用且 `order` 显式连续？
5.  **[分流核查]** 所有未入选主集合的题目是否均已标注 `程序性扩充` 或 `综合拓展`？

### Output Format
请严格输出以下两部分内容：

#### Part 1: 结构化映射数据（JSON）
```json
{
  "sectionId": "复用原题库小节 ID",
  "collectionName": "当前阶段最新引入的知识点名称",
  "dependencies": ["前置知识1", "前置知识2"],
  "proceduralSet": [
    {
      "order": 1,
      "questionId": "原题ID",
      "partId": "小问ID（单问填 null）",
      "tag": "纯程序性",
      "similarityGroup": "相似题型分组标识",
      "stepDecomposition": ["依据标准答案拆解的步骤1", "步骤2"]
    }
  ],
  "divertedItems": [
    {
      "questionId": "原题ID",
      "partId": "小问ID（单问填 null）",
      "tag": "程序性扩充 | 综合拓展",
      "reason": "具体分流或剔除原因（如：极相似题超3道上限 / 含额外建模应用）"
    }
  ]
}
```

#### Part 2: 质检摘要报告（Markdown）
*   **处理统计**：总题/小问数、入选主集合数、程序性扩充数、综合拓展剔除数。
*   **自检结果**：逐项列出 5 项自检的 `PASS` / `FAIL` 状态；若为 `AUDIT` 模式，需明确列出本次从旧集合中**剔除的违规题清单**及原因。
````

</details>

### 5. 落库与验收闭环
1. 在 `js/data/procedural-knowledge.js` 中新增或更新对应 `Pxx` 卡片（含 `steps`、`procedure`、`prerequisites`、`prerequisiteProcedureIds`、`subsequentProcedureIds`、`pitfalls`、`exampleQuestionId`、`exampleStepMapping`、`graphNodeId`），并将当前 `Pxx` 反向挂载到其所有已有后续节点的 `prerequisites` 与 `prerequisiteProcedureIds` 中。
2. 按质检通过后的 JSON 将映射写入 `js/data/question-procedures.js`（主集合正常展示，`程序性扩充` 标记 `visibility: 'bank_only'`，`综合拓展` 不入主集合）。
3. **必配动态黑板演示**：在 `js/data/procedural-dynamic-demos.js` 中为每个新增或更新的 `Pxx` 补充完整的分步动态演示，确保所有程序性知识 **100% 覆盖动态演示**。
4. 运行 `python3 scripts/check-math-quality.py` 确认零报错，并核验 `procedural-knowledge.js` 与 `procedural-dynamic-demos.js` 覆盖一致后提交推送。

## A/B 间隔双卷（立模褪去 + 隔日交错）精编与扩展规范

平台采用「**精编示范库优先 + 136 个标准小节算法自动拼装兜底**」的混合双轨制。向 `js/data/ab-spaced-papers.js` 新增教研精编双卷时，遵循以下规范：

1. **原库只读与零重叠红线**：
   * 所有题位必须通过 `questionId` 引用 `js/data/questions.js` 中的原题（小问级截取通过 `partLabel` 与 `stemOverrideHtml` 在 `abConfig` 中声明，绝不修改原题库）；
   * A 卷（Day 1 新授立模，建议 8–10 题）与 B 卷（Day 2–3 隔日交错，建议 6–8 题）的题目必须**严格零重叠**（同一母题拆不同小问用于 A 卷双路径立模除外）。
2. **公式与行内挖空语法**：
   * `abConfig` 内所有数学表达式统一使用标准 `$...$` LaTeX 编写（预览走 KaTeX、导出 `.docx` 走 `latexToOmml` 原生公式、导出单文件交互 `.html` 自动编译为离线原生 HTML+CSS 数学排版）；
   * 半成品补全步骤与题干交互填空统一使用 `[[blank:占位提示|标准答案1|等价答案2]]`（宽输入框用 `[[blank_wide:...]]`），以同时支持在线自动判分、离线 HTML 判分与 Word 下划线空位转换。
3. **同步轻量索引**：
   * 新增精编双卷后，在 `js/modules/state.js` 的 `window.AB_FEATURED_PAPERS_META` 中同步登记卡片轻量元数据（`id`、`sectionId`、`title`、`subtitle`、`sheetACount`、`sheetBCount`、`questionIds`），并运行 `python3 scripts/build-app-bundle.py`，确保「我的组卷 → 平台精选」在冷启动时即可零延迟展示。
