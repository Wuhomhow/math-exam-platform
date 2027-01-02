/**
 * 题典网 · 组卷平台新手引导卡片模块
 */
const guideSteps = [
  {
    step: 1,
    title: "1. 切换学科与筛题",
    desc: "顶部切换数学、物理、英语；支持按章节、考点图谱、程序性知识或关键词找题。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg></div>`,
    tip: "按 / 聚焦搜索框，按 ⌘K 打开命令面板"
  },
  {
    step: 2,
    title: "2. 预览与加入试题篮",
    desc: "查看公式、插图与解析，点击「加入试题篮」选题（三科试题篮独立保存）。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg></div>`,
    tip: "支持键盘 J/K 切题、A 入篮、E 看解析"
  },
  {
    step: 3,
    title: "3. 调整题序",
    desc: "在试题篮中拖拽手柄调序、切换分组方式或删减题目。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg></div>`,
    tip: "支持按加入、按题型或按考点排序"
  },
  {
    step: 4,
    title: "4. 排版预览与投屏",
    desc: "进入「排版预览」，切换单双栏、装订线与教师版，所见即所得。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg></div>`,
    tip: "支持一键开启全屏课堂投屏讲题"
  },
  {
    step: 5,
    title: "5. 导出与打印",
    desc: "一键导出高清 PDF 或原生 Word (.docx)，也可直接打印或截图。",
    icon: `<div class="w-14 h-14 rounded-2xl bg-[#F0F7FF] text-[#0071E3] border border-[#C7E0FF] flex items-center justify-center mb-4"><svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg></div>`,
    tip: "准备就绪，开始组卷吧"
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
