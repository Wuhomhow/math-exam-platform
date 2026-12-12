/**
 * 题典网 · 组卷平台新手引导卡片模块
 */
const guideSteps = [
  {
    step: 1,
    title: "第一步：多学科切换与精准筛题",
    desc: "顶部可一键切换「数学 | 物理 | 英语」三学科工作台。数学与物理按年级、章节、考点图谱、程序性知识与题型精准筛选；英语支持按 7 大题型、年级册次、广东名校真题卷与关键词快速筛题。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg></div>`,
    tip: "提示：按 / 可快速聚焦搜索框，按 ⌘K 打开全局命令面板。"
  },
  {
    step: 2,
    title: "第二步：公式/插图/语篇预览与加入试卷",
    desc: "数理题支持 KaTeX 实时排版与高清电路/光路/几何插图，英语题支持语篇/表格/词库框原貌预览。浏览满意后点击【加入试题篮】（数、英、物三科试题篮完全独立）。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg></div>`,
    tip: "提示：试题篮角标会实时更新已选总题数，并支持键盘 J/K 切题、A 入篮。"
  },
  {
    step: 3,
    title: "第三步：试题篮调整与排序",
    desc: "打开试题篮，你可以按住手柄上下拖拽调整题目排序、切换排列模式或移除不合适试题。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg></div>`,
    tip: "提示：支持按加入顺序、按题型分组或按考点编排。"
  },
  {
    step: 4,
    title: "第四步：试卷排版与预览",
    desc: "点击【排版预览】，自由切换单栏/双栏、装订线及教师解析版，体验所见即所得的 A4 打印级效果。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg></div>`,
    tip: "提示：支持预览标准解答步骤与参考答案，并可直接课堂投屏。"
  },
  {
    step: 5,
    title: "第五步：一键导出与高清打印",
    desc: "点击【导出 Word】或【打印 / 另存 PDF】，可一键生成规范文档或直接调用打印机。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg></div>`,
    tip: "你已掌握完整流程，马上开始组装你的第一份试卷吧！"
  }
];

export class OnboardingGuide {
  constructor() {
    this.currentStep = 0;
    this.modal = document.getElementById("onboardingModal");
    this.card = document.getElementById("onboardingCard");
    this.contentBox = document.getElementById("guideStepContent");
    this.dotsBox = document.getElementById("guideStepDots");
    this.prevBtn = document.getElementById("prevGuideBtn");
    this.nextBtn = document.getElementById("nextGuideBtn");
    this.closeBtn = document.getElementById("closeGuideBtn");
    this.neverShowCheck = document.getElementById("neverShowAgain");

    if (!this.modal) return;
    this.init();
  }

  init() {
    this.renderDots();
    this.bindEvents();

    const hasSeenGuide = localStorage.getItem("math_exam_guide_dismissed");
    if (!hasSeenGuide) {
      this.open();
    }
  }

  renderDots() {
    this.dotsBox.innerHTML = guideSteps.map((_, i) => `
      <div class="h-1.5 rounded-full transition-all duration-300 ${i === this.currentStep ? 'w-6 bg-[#0071E3]' : 'w-2 bg-black/15'}"></div>
    `).join("");
  }

  renderStep() {
    const data = guideSteps[this.currentStep];
    this.contentBox.innerHTML = `
      ${data.icon}
      <h4 class="text-lg font-semibold text-[#1D1D1F] mb-2">${data.title}</h4>
      <p class="text-sm text-[#6E6E73] max-w-sm mb-3 leading-relaxed">${data.desc}</p>
      <span class="text-xs text-[#0071E3] bg-[#F0F7FF] border border-[#C7E0FF] px-3 py-1 rounded-full font-medium">${data.tip}</span>
    `;

    this.prevBtn.disabled = this.currentStep === 0;
    if (this.currentStep === guideSteps.length - 1) {
      this.nextBtn.textContent = "立即开始组卷";
      this.nextBtn.className = "btn-primary px-5 py-1.5 text-sm font-medium rounded-lg transition";
    } else {
      this.nextBtn.textContent = "下一步";
      this.nextBtn.className = "btn-primary px-5 py-1.5 text-sm font-medium rounded-lg transition";
    }

    this.renderDots();
  }

  open() {
    this.currentStep = 0;
    this.renderStep();
    this.modal.classList.remove("hidden");
  }

  close() {
    if (this.neverShowCheck && this.neverShowCheck.checked) {
      localStorage.setItem("math_exam_guide_dismissed", "true");
    }
    this.modal.classList.add("hidden");
  }

  bindEvents() {
    this.prevBtn.addEventListener("click", () => {
      if (this.currentStep > 0) {
        this.currentStep--;
        this.renderStep();
      }
    });

    this.nextBtn.addEventListener("click", () => {
      if (this.currentStep < guideSteps.length - 1) {
        this.currentStep++;
        this.renderStep();
      } else {
        this.close();
      }
    });

    this.closeBtn.addEventListener("click", () => this.close());

    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) this.close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !this.modal.classList.contains("hidden")) {
        this.close();
      }
    });
  }
}
