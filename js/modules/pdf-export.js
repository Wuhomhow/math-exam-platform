// ==========================================================================
// 题典网 · 原生矢量 PDF 导出与纯净打印引擎 (PaperPdfExporter)
// 核心解决痛点：
// 1. 彻底隔离主页面 DOM 与浏览器默认页边距干扰：通过纯净同源打印沙箱逐页输出 1:1 A4 纸张，
//    根治主文档 position:absolute / visibility:hidden 导致的右侧内容裁切与 15 页空白页爆炸；
// 2. 自动以「试卷标题_学生用卷 / 教师解析版」接管导出文件名，无需手动重命名；
// 3. 导出前智能预检所有配图（含离线 Base64 回退）与 KaTeX 数学字体，确保零残图、零乱码；
// 4. 支持在任意页面（预览页 / 我的组卷 / 试题篮 / ⌘K / Ctrl+P）快捷导出或切换版本一键导出。
// ==========================================================================
(function (global) {
  let _isExporting = false;
  let _activeIframe = null;
  let _savedDocTitle = '';

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function sanitizeFileName(rawTitle, isTeacher) {
    const clean = String(rawTitle || '题典网智能组卷')
      .replace(/[\\/:*?"<>|]+/g, '_')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 64) || '题典网智能组卷';
    const suffix = isTeacher ? '_教师解析版' : '_学生用卷';
    if (clean.endsWith(suffix) || clean.endsWith('_教师版') || clean.endsWith('_学生版')) {
      return clean;
    }
    return `${clean}${suffix}`;
  }

  function getCurrentPaperContext() {
    const shared = (typeof state !== 'undefined' && state.sharedPaperSession) ? state.sharedPaperSession : null;
    const isEn = shared
      ? (shared.subject === 'english')
      : (typeof isEnglishSubject === 'function' && isEnglishSubject());
    const isPhy = shared
      ? (shared.subject === 'physics')
      : (typeof isPhysicsSubject === 'function' && isPhysicsSubject());
    const subject = isEn ? 'english' : (isPhy ? 'physics' : 'math');

    const questionCount = shared
      ? ((shared.questionIds || []).length)
      : (isEn
          ? (typeof getSelectedEnglishQuestions === 'function' ? getSelectedEnglishQuestions().length : (state.englishSelectedIds ? state.englishSelectedIds.size : 0))
          : (typeof getSelectedQuestions === 'function' ? getSelectedQuestions().length : (state.selectedIds ? state.selectedIds.size : 0)));

    const isTeacher = (shared
      ? shared.paperViewMode
      : (isEn ? state.englishPaperViewMode : state.paperViewMode)) === 'teacher';

    const isDouble = Boolean(shared
      ? shared.isDoubleColumn
      : (isEn ? state.englishIsDoubleColumn : state.isDoubleColumn));

    const isLandscape = !isEn && isDouble;

    const effectiveTitle = (typeof global.resolveEffectivePaperTitle === 'function')
      ? global.resolveEffectivePaperTitle({ sharedPaper: shared, subject })
      : (((shared ? shared.title : (isEn ? state.englishPaperTitle : state.paperTitle)) || '').trim() || '题典网智能组卷');

    const isAbPaper = Boolean(global.ABPaperModule && typeof global.ABPaperModule.isAbModeActive === 'function' && global.ABPaperModule.isAbModeActive(shared));
    const abViewMode = (typeof state !== 'undefined' && state.abViewMode === 'student_print') ? 'student_print' : 'research';
    const abActiveSheet = (typeof state !== 'undefined' && state.abActiveSheet === 'B') ? 'B' : 'A';
    const abFileName = isAbPaper
      ? `${String(effectiveTitle || 'AB间隔双卷').replace(/[\\/:*?"<>|]+/g, '_').trim().slice(0, 60)}_${abViewMode === 'student_print' ? '学生版' : '教研版'}`
      : sanitizeFileName(effectiveTitle, isTeacher);

    return {
      shared,
      subject,
      isEn,
      isPhy,
      isAbPaper,
      abViewMode,
      abActiveSheet,
      questionCount,
      isTeacher,
      isDouble,
      isLandscape: isAbPaper ? false : isLandscape,
      showBindingLine: Boolean(typeof state !== 'undefined' && state.showBindingLine),
      title: effectiveTitle,
      fileName: abFileName
    };
  }

  async function waitForFontsAndImages(rootEl, timeoutMs = 4500) {
    if (!rootEl) return;

    // 1. Wait for KaTeX & system web fonts
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise(res => setTimeout(res, 1500))
        ]);
      } catch (_) {}
    }

    // 2. Ensure all images inside #printArea are decoded (with offline base64 fallback if needed)
    const imgs = Array.from(rootEl.querySelectorAll('img'));
    if (imgs.length === 0) return;

    const pending = imgs.filter(img => !(img.complete && img.naturalWidth > 0));
    if (pending.length > 0) {
      // Attempt base64 map fallback if running on file:// or broken relative src
      const tryHydrateBase64 = async () => {
        const ctx = getCurrentPaperContext();
        try {
          if (ctx.isEn && typeof global.ensureEnglishImageBase64Loaded === 'function') {
            await global.ensureEnglishImageBase64Loaded();
          } else if (ctx.isPhy && typeof global.ensurePhysicsImageBase64Loaded === 'function') {
            await global.ensurePhysicsImageBase64Loaded();
          } else if (typeof global.ensureImageBase64Loaded === 'function') {
            await global.ensureImageBase64Loaded();
          }
        } catch (_) {}

        const map = global.IMAGE_BASE64_MAP;
        if (!map) return;
        imgs.forEach(img => {
          if (img.complete && img.naturalWidth > 0) return;
          const rawAttr = img.getAttribute('src') || '';
          const cleanKey = rawAttr.replace(/^\.?\//, '');
          const dataUri = map[cleanKey] || map[rawAttr];
          if (dataUri && img.src !== dataUri) {
            img.src = dataUri;
          }
        });
      };

      await Promise.race([
        Promise.all(pending.map(img => new Promise(resolve => {
          const timer = setTimeout(resolve, timeoutMs);
          const done = () => { clearTimeout(timer); resolve(); };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        }))),
        new Promise(res => setTimeout(res, timeoutMs))
      ]);

      const stillBroken = imgs.filter(img => !(img.complete && img.naturalWidth > 0));
      if (stillBroken.length > 0) {
        await tryHydrateBase64();
        await Promise.all(stillBroken.map(img => new Promise(resolve => {
          if (img.complete && img.naturalWidth > 0) { resolve(); return; }
          const timer = setTimeout(resolve, 1500);
          const done = () => { clearTimeout(timer); resolve(); };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        })));
      }
    }
  }

  function collectStylesheetsHtml() {
    const baseHref = escapeHtml(document.baseURI || window.location.href);
    const nodes = Array.from(document.querySelectorAll('link[rel="stylesheet"], link[as="style"], style'));
    const tags = [`<base href="${baseHref}">`];

    nodes.forEach(node => {
      if (node.tagName === 'LINK') {
        const href = node.getAttribute('href');
        if (!href) return;
        tags.push(`<link rel="stylesheet" href="${escapeHtml(href)}">`);
      } else if (node.tagName === 'STYLE') {
        if (node.id === 'wordPrintPageRule' || node.id === 'spHandoutPageRule') return;
        tags.push(`<style>${node.textContent || ''}</style>`);
      }
    });
    return tags.join('\n');
  }

  function buildCleanPrintDocumentHtml(pages, ctx, exportOpts = {}) {
    const isLandscape = Boolean(ctx.isLandscape);
    const pageWmm = isLandscape ? 297 : 210;
    const pageHmm = isLandscape ? 210 : 297;
    const specPxW = isLandscape ? 1123 : 794;
    const specPxH = isLandscape ? 794 : 1123;
    const hideStudentAnswerHint = exportOpts.cleanAnswerBoxes !== false;

    const clonedPagesHtml = pages.map(pageEl => {
      const clone = pageEl.cloneNode(true);
      // 剔除所有屏幕交互浮层、四角裁切微标、自动命名胶囊和空占位副标题
      clone.querySelectorAll('.no-print, .word-crop-mark, .paper-q-action-bar, #btnAutoNamePaperByKp').forEach(el => el.remove());
      clone.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));

      // 将所有已加载图片转为绝对地址（或保留 data: URI），确保 iframe 内 0 延迟命中缓存
      const origImgs = Array.from(pageEl.querySelectorAll('img'));
      const cloneImgs = Array.from(clone.querySelectorAll('img'));
      cloneImgs.forEach((cImg, i) => {
        const oImg = origImgs[i];
        if (oImg && oImg.currentSrc) {
          cImg.setAttribute('src', oImg.currentSrc);
        } else if (oImg && oImg.src) {
          cImg.setAttribute('src', oImg.src);
        }
      });

      return clone.outerHTML;
    }).join('\n');

    const safeDocTitle = escapeHtml(ctx.fileName);
    const stylesHtml = collectStylesheetsHtml();

    return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
  <meta charset="UTF-8">
  <title>${safeDocTitle}</title>
  ${stylesHtml}
  <style id="tidianCleanPdfPrintStyle">
    @page {
      size: ${pageWmm}mm ${pageHmm}mm;
      margin: 0 !important;
    }
    @media screen, print {
      /* 必须覆盖原 style.css 中的 body:not(.is-printing-spotlight) > :not(#viewPaperPreview) { display: none !important; } */
      html, body {
        display: block !important;
        margin: 0 !important;
        padding: 0 !important;
        width: ${pageWmm}mm !important;
        min-height: 0 !important;
        height: auto !important;
        background: #FFFFFF !important;
        color: #111111 !important;
        overflow: visible !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      body > #tidianPdfPrintRoot {
        display: block !important;
        visibility: visible !important;
        width: 100% !important;
        max-width: ${pageWmm}mm !important;
        margin: 0 auto !important;
        padding: 0 !important;
      }
    }
    /* 外层物理毫米纸张包裹盒：兼容用户在系统打印面板选择「默认边距」或「无边距」均自适应居中不裁切 */
    .pdf-sheet-frame {
      width: 100% !important;
      max-width: ${pageWmm}mm !important;
      margin: 0 auto !important;
      padding: 0 !important;
      box-sizing: border-box !important;
      overflow: hidden !important;
      background: #FFFFFF !important;
      page-break-inside: avoid !important;
      break-inside: avoid-page !important;
      page-break-after: always !important;
      break-after: page !important;
      display: flex !important;
      justify-content: center !important;
      align-items: flex-start !important;
    }
    .pdf-sheet-frame:last-child {
      page-break-after: auto !important;
      break-after: auto !important;
    }
    .pdf-sheet-frame > .word-page {
      width: ${specPxW}px !important;
      height: ${specPxH}px !important;
      min-height: ${specPxH}px !important;
      max-height: ${specPxH}px !important;
      margin: 0 !important;
      border: none !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      background: #FFFFFF !important;
      color: #111111 !important;
      overflow: hidden !important;
      page-break-after: auto !important;
      break-after: auto !important;
      transform-origin: top center !important;
    }
    .pdf-sheet-frame > .word-page .question-item,
    .pdf-sheet-frame > .word-page .word-question-block {
      page-break-inside: auto !important;
      break-inside: auto !important;
      background: transparent !important;
    }
    .pdf-sheet-frame > .word-page .word-options-grid {
      width: 100% !important;
      max-width: 100% !important;
    }
    ${hideStudentAnswerHint ? `
    .pdf-sheet-frame > .word-page .answer-space-resizable,
    .pdf-sheet-frame > .word-page .word-calc-cont-space {
      color: transparent !important;
      border-color: transparent !important;
      resize: none !important;
    }` : `
    .pdf-sheet-frame > .word-page .answer-space-resizable {
      resize: none !important;
    }`}
  </style>
</head>
<body>
  <div id="tidianPdfPrintRoot">
    ${clonedPagesHtml}
  </div>
  <script>
    (function () {
      var root = document.getElementById('tidianPdfPrintRoot');
      if (!root) return;
      var pages = Array.prototype.slice.call(root.querySelectorAll(':scope > .word-page'));
      pages.forEach(function (p) {
        var frame = document.createElement('div');
        frame.className = 'pdf-sheet-frame';
        root.insertBefore(frame, p);
        frame.appendChild(p);
      });

      // 自适应可打印区宽度缩放校准：
      // 当用户在浏览器打印设置中保留「默认边距」时，可用宽度会小于 794px（如约 718px），
      // 此处自动在 beforeprint 时按实际可打印宽度等比微缩，100% 保证右侧文字和解析绝不被截断！
      var SPEC_W = ${specPxW};
      var SPEC_H = ${specPxH};
      function fitPagesToPrintableWidth() {
        var frames = document.querySelectorAll('.pdf-sheet-frame');
        if (!frames.length) return;
        var availW = root.clientWidth || document.documentElement.clientWidth || SPEC_W;
        var scale = (availW > 100 && availW < SPEC_W - 2) ? (availW / SPEC_W) : 1;
        frames.forEach(function (frame) {
          var page = frame.firstElementChild;
          if (!page) return;
          if (scale < 0.999) {
            page.style.transform = 'scale(' + scale.toFixed(4) + ')';
            frame.style.height = Math.floor(SPEC_H * scale) + 'px';
          } else {
            page.style.transform = 'none';
            frame.style.height = SPEC_H + 'px';
          }
        });
      }
      fitPagesToPrintableWidth();
      window.addEventListener('resize', fitPagesToPrintableWidth);
      window.addEventListener('beforeprint', fitPagesToPrintableWidth);
    })();
  <\/script>
</body>
</html>`;
  }

  function buildAbCleanPrintDocumentHtml(sheetEls, ctx, exportOpts = {}) {
    const isStudentClean = (exportOpts.abPrintMode || ctx.abViewMode) === 'student_print';
    const includeFeedback = typeof exportOpts.abIncludeFeedback === 'boolean'
      ? exportOpts.abIncludeFeedback
      : !isStudentClean;
    const stylesHtml = collectStylesheetsHtml();
    const safeDocTitle = escapeHtml(ctx.fileName);

    const clonedSheetsHtml = sheetEls.map((sheetEl, idx) => {
      const clone = sheetEl.cloneNode(true);
      clone.classList.add('is-active');
      clone.classList.toggle('is-mode-print', isStudentClean);
      clone.classList.toggle('is-mode-research', !isStudentClean);
      clone.querySelectorAll('.no-print, .paper-q-action-bar, .ab-inline-edit-btn, .ab-gate-strip, .ab-bridge-card, .ab-feedback-toggle, .ab-score-bar, .ab-meta-badge, .ab-rem-card, .ab-se-explain').forEach(el => el.remove());
      if (isStudentClean) {
        clone.querySelectorAll('.ab-research-only').forEach(el => el.remove());
      }
      // 清除网页在线试做的高亮涂选状态，避免把试做痕迹印到纸面 PDF
      clone.querySelectorAll('.is-selected, .is-correct, .is-wrong, .is-picked, .is-hit, .is-miss, .is-ans, .is-ok, .is-err').forEach(el => {
        el.classList.remove('is-selected', 'is-correct', 'is-wrong', 'is-picked', 'is-hit', 'is-miss', 'is-ans', 'is-ok', 'is-err');
      });
      // 将网页交互 <input class="ab-blank-input"> 替换为干净的印刷级手写下划线留白（不印出灰色 placeholder 提示词）
      clone.querySelectorAll('input.ab-blank-input').forEach(inp => {
        const lineSpan = document.createElement('span');
        const isWide = inp.classList.contains('is-wide');
        lineSpan.className = `ab-print-blank-line${isWide ? ' is-wide' : ''}`;
        lineSpan.innerHTML = '&nbsp;';
        inp.replaceWith(lineSpan);
      });
      // 控制卷尾延迟反馈核对与防踩坑决策表显隐
      const fbWrap = clone.querySelector('.ab-feedback-wrap');
      const fbBody = clone.querySelector('.ab-feedback-body');
      if (!includeFeedback) {
        fbWrap?.remove();
      } else if (fbBody) {
        fbBody.classList.add('is-open');
      }
      const origImgs = Array.from(sheetEl.querySelectorAll('img'));
      const cloneImgs = Array.from(clone.querySelectorAll('img'));
      cloneImgs.forEach((cImg, i) => {
        const oImg = origImgs[i];
        if (oImg && (oImg.currentSrc || oImg.src)) {
          cImg.setAttribute('src', oImg.currentSrc || oImg.src);
        }
      });
      const brkStyle = idx < sheetEls.length - 1 ? ' style="page-break-after:always;break-after:page;"' : '';
      return `<div class="ab-pdf-sheet-wrap"${brkStyle}>${clone.outerHTML}</div>`;
    }).join('\n');

    return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
  <meta charset="UTF-8">
  <title>${safeDocTitle}</title>
  ${stylesHtml}
  <style>
    @page { size: A4 portrait; margin: 12mm 14mm !important; }
    @media screen, print {
      html, body {
        display: block !important;
        margin: 0 !important;
        padding: 0 !important;
        background: #FFFFFF !important;
        color: #1E293B !important;
        overflow: visible !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      #printArea.is-ab-stage {
        display: block !important;
        max-width: 100% !important;
        width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      #printArea .ab-paper-sheet {
        display: block !important;
        border: none !important;
        box-shadow: none !important;
        border-radius: 0 !important;
        padding: 0 !important;
        font-size: 13px !important;
      }
      #printArea .ab-q-card {
        page-break-inside: avoid !important;
        break-inside: avoid !important;
      }
      #printArea .ab-print-blank-line {
        display: inline-block !important;
        min-width: 78px !important;
        border-bottom: 1.25px solid #1E293B !important;
        height: 1.15em !important;
        vertical-align: bottom !important;
        margin: 0 3px !important;
      }
      #printArea .ab-print-blank-line.is-wide {
        min-width: 126px !important;
      }
    }
  </style>
</head>
<body>
  <div id="printArea" class="is-ab-stage">
    ${clonedSheetsHtml}
  </div>
</body>
</html>`;
  }

  function cleanupIframe() {
    if (_activeIframe) {
      try { _activeIframe.remove(); } catch (_) {}
      _activeIframe = null;
    }
    if (_savedDocTitle) {
      document.title = _savedDocTitle;
      _savedDocTitle = '';
    }
  }

  function setButtonsBusy(busy, labelText = '正在生成 PDF…') {
    const ids = ['btnExportPdf', 'btnPrintPaper', 'btnConfirmPdfModalExport'];
    ids.forEach(id => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.disabled = busy;
      const textSpan = btn.querySelector('.pdf-export-btn-text');
      if (textSpan) {
        if (busy) {
          if (!textSpan.dataset.origText) textSpan.dataset.origText = textSpan.textContent;
          textSpan.textContent = labelText;
        } else if (textSpan.dataset.origText) {
          textSpan.textContent = textSpan.dataset.origText;
          delete textSpan.dataset.origText;
        }
      }
    });
  }

  async function ensurePaperRenderedAndPaginated() {
    // 若当前不在试卷预览页，自动切换到试卷预览页完成真实 DOM 测量与分页
    if (typeof state !== 'undefined' && state.currentView !== 'paper' && typeof global.switchView === 'function') {
      const keepShared = Boolean(state.sharedPaperSession);
      global.switchView('paper', { keepSharedSession: keepShared });
      await new Promise(res => requestAnimationFrame(() => setTimeout(res, 60)));
    }

    const printArea = document.getElementById('printArea');
    if (!printArea) return null;

    // 若存在正在编辑的标题或副标题，先触发失焦以同步最新文本
    if (document.activeElement && printArea.contains(document.activeElement) && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }

    await waitForFontsAndImages(printArea);

    // 图片全部解码完成后重新校准一次分页，防止未加载完的图片高度偏差导致底部溢出
    if (global.PaperWordPaginator && typeof global.PaperWordPaginator.repaginateFromDom === 'function') {
      global.PaperWordPaginator.repaginateFromDom();
      await new Promise(res => requestAnimationFrame(() => setTimeout(res, 30)));
    }

    return printArea;
  }

  async function runDirectPdfPrint(exportOpts = {}) {
    if (_isExporting) return;

    const initialCtx = getCurrentPaperContext();
    if (initialCtx.questionCount === 0) {
      if (typeof showToast === 'function') {
        showToast('试卷为空，请先选题', 'warn');
      }
      return;
    }

    _isExporting = true;
    setButtonsBusy(true, '正在准备 PDF…');

    let restoreStateFn = null;

    try {
      // 如果用户在导出面板临时指定了不同于当前预览态的学生版/教师版或装订线，先平滑应用并在打印后还原
      const shared = initialCtx.shared;
      const isEn = initialCtx.isEn;
      const desiredViewMode = exportOpts.viewMode || (initialCtx.isTeacher ? 'teacher' : 'student');
      const desiredDouble = typeof exportOpts.isDouble === 'boolean' ? exportOpts.isDouble : initialCtx.isDouble;
      const desiredBinding = typeof exportOpts.showBindingLine === 'boolean' ? exportOpts.showBindingLine : initialCtx.showBindingLine;

      const isPhyPdf = shared ? (shared.subject === 'physics') : (typeof isPhysicsSubject === 'function' && isPhysicsSubject());
      if (desiredViewMode === 'teacher' && !isEn && !isPhyPdf && !window.__MATH_EXPLANATIONS_LOADED__ && typeof window.ensureMathExplanationsLoaded === 'function') {
        await window.ensureMathExplanationsLoaded().catch(() => {});
        if (typeof renderPaper === 'function') renderPaper();
      }

      const curViewMode = initialCtx.isTeacher ? 'teacher' : 'student';
      const needTempRender = (desiredViewMode !== curViewMode)
        || (desiredDouble !== initialCtx.isDouble)
        || (desiredBinding !== initialCtx.showBindingLine);

      if (needTempRender && typeof renderPaper === 'function') {
        const prevBinding = state.showBindingLine;
        if (shared) {
          const prevMode = shared.paperViewMode;
          const prevDouble = shared.isDoubleColumn;
          shared.paperViewMode = desiredViewMode;
          shared.isDoubleColumn = desiredDouble;
          state.showBindingLine = desiredBinding;
          restoreStateFn = () => {
            shared.paperViewMode = prevMode;
            shared.isDoubleColumn = prevDouble;
            state.showBindingLine = prevBinding;
            renderPaper();
          };
        } else if (isEn) {
          const prevMode = state.englishPaperViewMode;
          const prevDouble = state.englishIsDoubleColumn;
          state.englishPaperViewMode = desiredViewMode;
          state.englishIsDoubleColumn = desiredDouble;
          state.showBindingLine = desiredBinding;
          restoreStateFn = () => {
            state.englishPaperViewMode = prevMode;
            state.englishIsDoubleColumn = prevDouble;
            state.showBindingLine = prevBinding;
            renderPaper();
          };
        } else {
          const prevMode = state.paperViewMode;
          const prevDouble = state.isDoubleColumn;
          state.paperViewMode = desiredViewMode;
          state.isDoubleColumn = desiredDouble;
          state.showBindingLine = desiredBinding;
          restoreStateFn = () => {
            state.paperViewMode = prevMode;
            state.isDoubleColumn = prevDouble;
            state.showBindingLine = prevBinding;
            renderPaper();
          };
        }
        renderPaper();
        await new Promise(res => requestAnimationFrame(() => setTimeout(res, 50)));
      }

      const printArea = await ensurePaperRenderedAndPaginated();
      if (initialCtx.isAbPaper) {
        const allAbSheets = printArea ? Array.from(printArea.querySelectorAll(':scope > .ab-paper-sheet')) : [];
        const scope = exportOpts.abSheetScope || 'active'; // 'active' | 'both'
        const pickedSheets = scope === 'both'
          ? allAbSheets
          : allAbSheets.filter(el => el.getAttribute('data-ab-sheet') === (initialCtx.abActiveSheet || 'A'));
        const targetSheets = pickedSheets.length ? pickedSheets : allAbSheets;
        if (!targetSheets.length) {
          if (typeof showToast === 'function') showToast('未能生成 A/B 双卷打印页面，请重试', 'warn');
          return;
        }
        const ctx = getCurrentPaperContext();
        if (exportOpts.customFileName && exportOpts.customFileName.trim()) {
          ctx.fileName = exportOpts.customFileName.trim().replace(/[\\/:*?"<>|]+/g, '_');
        }
        if (document.fullscreenElement && document.exitFullscreen) {
          try { await document.exitFullscreen(); } catch (_) {}
        }
        cleanupIframe();
        _savedDocTitle = document.title;
        document.title = ctx.fileName;

        const iframe = document.createElement('iframe');
        iframe.id = 'tidianPdfPrintFrame';
        iframe.setAttribute('aria-hidden', 'true');
        iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none;z-index:-1;';
        document.body.appendChild(iframe);
        _activeIframe = iframe;

        const htmlDoc = buildAbCleanPrintDocumentHtml(targetSheets, ctx, exportOpts);
        const frameWin = iframe.contentWindow;
        const frameDoc = iframe.contentDocument || (frameWin && frameWin.document);
        if (!frameWin || !frameDoc) {
          window.print();
          return;
        }
        await new Promise((resolve) => {
          let settled = false;
          const finishLoad = () => { if (!settled) { settled = true; resolve(); } };
          iframe.onload = finishLoad;
          frameDoc.open();
          frameDoc.write(htmlDoc);
          frameDoc.close();
          setTimeout(finishLoad, 1200);
        });
        setButtonsBusy(false);
        if (typeof showToast === 'function') {
          showToast(`双卷已就绪（${scope === 'both' ? 'A + B 双卷' : `${ctx.abActiveSheet} 卷`}），目标打印机请选择「另存为 PDF」`, 'info', { duration: 4500 });
        }
        frameWin.addEventListener('afterprint', () => setTimeout(cleanupIframe, 400), { once: true });
        frameWin.focus();
        frameWin.print();
        setTimeout(() => {
          if (_savedDocTitle) { document.title = _savedDocTitle; _savedDocTitle = ''; }
        }, 1600);
        return;
      }

      const pages = printArea ? Array.from(printArea.querySelectorAll(':scope > .word-page')) : [];
      if (!pages.length) {
        if (typeof showToast === 'function') showToast('未能生成试卷页面，请重试', 'warn');
        return;
      }

      const ctx = getCurrentPaperContext();
      if (exportOpts.customFileName && exportOpts.customFileName.trim()) {
        ctx.fileName = exportOpts.customFileName.trim().replace(/[\\/:*?"<>|]+/g, '_');
      }

      // 退出全屏，避免部分浏览器全屏态下无法呼出系统保存 PDF 面板
      if (document.fullscreenElement && document.exitFullscreen) {
        try { await document.exitFullscreen(); } catch (_) {}
      }

      cleanupIframe();
      _savedDocTitle = document.title;
      document.title = ctx.fileName;

      const iframe = document.createElement('iframe');
      iframe.id = 'tidianPdfPrintFrame';
      iframe.setAttribute('aria-hidden', 'true');
      iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none;z-index:-1;';
      document.body.appendChild(iframe);
      _activeIframe = iframe;

      const htmlDoc = buildCleanPrintDocumentHtml(pages, ctx, exportOpts);
      const frameWin = iframe.contentWindow;
      const frameDoc = iframe.contentDocument || (frameWin && frameWin.document);

      if (!frameWin || !frameDoc) {
        // 极端环境回退：直接在修复后的主文档调用原生打印
        window.print();
        return;
      }

      await new Promise((resolve) => {
        let settled = false;
        const finishLoad = () => {
          if (settled) return;
          settled = true;
          resolve();
        };
        iframe.onload = finishLoad;
        frameDoc.open();
        frameDoc.write(htmlDoc);
        frameDoc.close();
        setTimeout(finishLoad, 1400);
      });

      // 等待 iframe 内样式表、字体与缓存图片就绪
      if (frameDoc.fonts && frameDoc.fonts.ready) {
        try {
          await Promise.race([
            frameDoc.fonts.ready,
            new Promise(res => setTimeout(res, 900))
          ]);
        } catch (_) {}
      }
      const frameImgs = Array.from(frameDoc.querySelectorAll('img')).filter(img => !img.complete);
      if (frameImgs.length > 0) {
        await Promise.race([
          Promise.all(frameImgs.map(img => new Promise(res => {
            img.addEventListener('load', res, { once: true });
            img.addEventListener('error', res, { once: true });
          }))),
          new Promise(res => setTimeout(res, 1200))
        ]);
      }

      await new Promise(res => requestAnimationFrame(() => setTimeout(res, 60)));

      setButtonsBusy(false);

      if (typeof showToast === 'function') {
        showToast(`共 ${pages.length} 页（${ctx.isLandscape ? 'A4 横向双栏' : 'A4 纵向'}），目标打印机请选择「另存为 PDF」`, 'info', { duration: 4800 });
      }

      const afterPrintCleanup = () => {
        if (restoreStateFn) {
          const fn = restoreStateFn;
          restoreStateFn = null;
          try { fn(); } catch (_) {}
        }
        setTimeout(cleanupIframe, 400);
      };

      frameWin.addEventListener('afterprint', afterPrintCleanup, { once: true });
      frameWin.focus();
      frameWin.print();

      // 兜底清理（兼容部分浏览器取消打印不立即触发 iframe afterprint）
      setTimeout(() => {
        if (restoreStateFn) {
          const fn = restoreStateFn;
          restoreStateFn = null;
          try { fn(); } catch (_) {}
        }
        if (_savedDocTitle) {
          document.title = _savedDocTitle;
          _savedDocTitle = '';
        }
      }, 1600);
    } catch (err) {
      console.error('[PaperPdfExporter] PDF export failed:', err);
      if (restoreStateFn) {
        try { restoreStateFn(); } catch (_) {}
      }
      cleanupIframe();
      if (typeof showToast === 'function') {
        showToast('PDF 准备失败，正在使用备用打印通道…', 'warn');
      }
      try { window.print(); } catch (_) {}
    } finally {
      _isExporting = false;
      setButtonsBusy(false);
    }
  }

  // =========================================================================
  // 交互式「导出 PDF / 打印设置」确认弹窗（支持一键切学生用卷 / 教师解析版 / 单双栏 / 装订线）
  // =========================================================================
  function openExportPdfModal() {
    const ctx = getCurrentPaperContext();
    if (ctx.questionCount === 0) {
      if (typeof showToast === 'function') {
        showToast('试卷为空，请先选题', 'warn');
      }
      return;
    }

    document.getElementById('paperPdfExportModal')?.remove();

    if (ctx.isAbPaper) {
      let abScope = 'both';
      let abPrintMode = ctx.abViewMode || 'student_print';
      let abIncludeFeedback = abPrintMode !== 'student_print';
      let abNameEdited = false;
      const modal = document.createElement('div');
      modal.id = 'paperPdfExportModal';
      modal.className = 'fixed inset-0 z-[75] flex items-center justify-center bg-black/45 backdrop-blur-sm p-3 sm:p-6 no-print';
      modal.innerHTML = `
        <div class="tidian-modal-card relative w-full max-w-md rounded-[20px] shadow-2xl border overflow-hidden" style="background:var(--color-card-bg);border-color:var(--color-border)">
          <div class="px-5 py-4 border-b flex items-center justify-between" style="border-color:var(--color-border-light)">
            <div>
              <h3 class="font-semibold text-[16px]" style="color:var(--color-text-main)">导出 A/B 双卷 PDF</h3>
              <p class="text-[11px] mt-0.5" style="color:var(--color-text-secondary)">矢量高清排版 · 自动清理作答痕迹</p>
            </div>
            <button type="button" class="pdf-modal-close p-1.5 rounded-full" style="color:var(--color-text-secondary)">✕</button>
          </div>
          <div class="p-5 space-y-4 text-xs">
            <div class="space-y-1.5">
              <label class="block font-semibold" style="color:var(--color-text-main)">PDF 文件名</label>
              <input type="text" id="pdfExportFileNameInput" value="${escapeHtml(ctx.fileName)}" maxlength="80" class="w-full px-3 py-2 text-xs font-medium rounded-[10px] border" style="background:var(--color-card-bg);border-color:var(--color-border);color:var(--color-text-main)">
            </div>
            <div class="space-y-1.5">
              <div class="font-semibold" style="color:var(--color-text-main)">导出卷范围</div>
              <div class="grid grid-cols-2 apple-seg-track">
                <button type="button" data-ab-scope="both" class="seg-btn is-active py-1.5 rounded-[8px] text-center">A + B 双卷</button>
                <button type="button" data-ab-scope="active" class="seg-btn py-1.5 rounded-[8px] text-center">仅 ${ctx.abActiveSheet} 卷</button>
              </div>
            </div>
            <div class="space-y-1.5">
              <div class="font-semibold" style="color:var(--color-text-main)">版面模式</div>
              <div class="grid grid-cols-2 apple-seg-track">
                <button type="button" data-ab-pmode="student_print" class="seg-btn ${abPrintMode === 'student_print' ? 'is-active' : ''} py-1.5 rounded-[8px] text-center">学生版</button>
                <button type="button" data-ab-pmode="research" class="seg-btn ${abPrintMode === 'research' ? 'is-active' : ''} py-1.5 rounded-[8px] text-center">教研版</button>
              </div>
            </div>
            <div class="pt-2 border-t" style="border-color:var(--color-border-light)">
              <label class="flex items-center justify-between gap-2 py-0.5 cursor-pointer select-none" style="color:var(--color-text-main)">
                <span>附带答案解析与易错总结</span>
                <span class="ios-switch">
                  <input type="checkbox" id="pdfAbIncludeFeedbackToggle" ${abIncludeFeedback ? 'checked' : ''}>
                  <span class="ios-switch-slider"></span>
                </span>
              </label>
            </div>
          </div>
          <div class="px-5 py-3.5 border-t flex items-center justify-end gap-2 text-xs" style="border-color:var(--color-border-light)">
            <button type="button" class="pdf-modal-close btn-secondary px-4 py-2 font-medium">取消</button>
            <button type="button" id="btnConfirmPdfModalExport" class="btn-primary px-4 py-2 font-semibold">导出 PDF</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      const closeModal = () => modal.remove();
      const nameInput = modal.querySelector('#pdfExportFileNameInput');
      const fbToggle = modal.querySelector('#pdfAbIncludeFeedbackToggle');
      nameInput?.addEventListener('input', () => { abNameEdited = true; });
      fbToggle?.addEventListener('change', (e) => { abIncludeFeedback = Boolean(e.target.checked); });
      modal.querySelectorAll('.pdf-modal-close').forEach(b => b.addEventListener('click', closeModal));
      modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
      modal.querySelectorAll('[data-ab-scope]').forEach(btn => {
        btn.addEventListener('click', () => {
          abScope = btn.getAttribute('data-ab-scope') || 'both';
          modal.querySelectorAll('[data-ab-scope]').forEach(b => b.classList.toggle('is-active', b === btn));
        });
      });
      modal.querySelectorAll('[data-ab-pmode]').forEach(btn => {
        btn.addEventListener('click', () => {
          abPrintMode = btn.getAttribute('data-ab-pmode') || 'student_print';
          modal.querySelectorAll('[data-ab-pmode]').forEach(b => b.classList.toggle('is-active', b === btn));
          abIncludeFeedback = abPrintMode !== 'student_print';
          if (fbToggle) fbToggle.checked = abIncludeFeedback;
          if (!abNameEdited && nameInput) {
            const base = String(ctx.title || 'AB间隔双卷').replace(/[\\/:*?"<>|]+/g, '_').trim().slice(0, 60);
            nameInput.value = `${base}_${abPrintMode === 'student_print' ? '学生版' : '教研版'}`;
          }
        });
      });
      modal.querySelector('#btnConfirmPdfModalExport')?.addEventListener('click', async () => {
        const customFileName = (nameInput?.value || '').replace(/\.pdf$/i, '').trim();
        closeModal();
        await runDirectPdfPrint({ abSheetScope: abScope, abPrintMode, abIncludeFeedback, customFileName });
      });
      return;
    }

    let selMode = ctx.isTeacher ? 'teacher' : 'student';
    let selDouble = ctx.isDouble;
    let selBinding = ctx.showBindingLine;
    let selCleanBoxes = true;

    const totalPages = (global.PaperWordPaginator && typeof global.PaperWordPaginator.getTotalPages === 'function')
      ? global.PaperWordPaginator.getTotalPages()
      : 1;
    const unit = ctx.isEn ? '个题组' : '道题';

    const modal = document.createElement('div');
    modal.id = 'paperPdfExportModal';
    modal.className = 'fixed inset-0 z-[75] flex items-center justify-center bg-black/45 backdrop-blur-sm p-3 sm:p-6 no-print';
    modal.innerHTML = `
      <div class="tidian-modal-card relative w-full max-w-md bg-white rounded-[20px] shadow-2xl border border-black/10 overflow-hidden">
        <div class="px-5 py-4 border-b border-black/5 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-[10px] bg-[#F2F7FF] text-[#0071E3] flex items-center justify-center shrink-0">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 13h6m-6 3h4"/>
              </svg>
            </span>
            <div>
              <h3 class="font-semibold text-[16px] text-[#1D1D1F] leading-tight">导出 PDF / 打印试卷</h3>
              <p class="text-[11px] text-[#6E6E73] mt-0.5">矢量高清排版 · 自动适配 A4 纸张</p>
            </div>
          </div>
          <button type="button" class="pdf-modal-close text-[#6E6E73] hover:text-[#1D1D1F] p-1.5 rounded-full hover:bg-black/5 transition" aria-label="关闭">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="p-5 space-y-4 text-xs">
          <!-- 文件名预览与编辑 -->
          <div class="space-y-1.5">
            <label for="pdfExportFileNameInput" class="block font-semibold text-[#1D1D1F]">PDF 文件名</label>
            <div class="relative">
              <input type="text" id="pdfExportFileNameInput" value="${escapeHtml(ctx.fileName)}" maxlength="80" class="w-full pl-3 pr-12 py-2 text-xs font-medium rounded-[10px]">
              <span class="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#86868B] font-mono select-none">.pdf</span>
            </div>
          </div>

          <!-- 试卷版本选择 -->
          <div class="space-y-1.5">
            <div class="font-semibold text-[#1D1D1F]">导出版本</div>
            <div class="grid grid-cols-2 apple-seg-track" id="pdfModalModeSeg">
              <button type="button" data-pdf-mode="student" class="seg-btn ${selMode === 'student' ? 'is-active' : ''} py-1.5 rounded-[8px] text-center">学生用卷（留白）</button>
              <button type="button" data-pdf-mode="teacher" class="seg-btn ${selMode === 'teacher' ? 'is-active' : ''} py-1.5 rounded-[8px] text-center">教师版（含解析）</button>
            </div>
          </div>

          <!-- 纸张版式选择 -->
          <div class="space-y-1.5">
            <div class="font-semibold text-[#1D1D1F]">纸张与分栏</div>
            <div class="grid grid-cols-2 apple-seg-track" id="pdfModalColSeg">
              <button type="button" data-pdf-double="0" class="seg-btn ${!selDouble ? 'is-active' : ''} py-1.5 rounded-[8px] text-center">A4 纵向单栏</button>
              <button type="button" data-pdf-double="1" class="seg-btn ${selDouble ? 'is-active' : ''} py-1.5 rounded-[8px] text-center">${ctx.isEn ? 'A4 纵向双栏' : 'A4 横向双栏'}</button>
            </div>
          </div>

          <!-- 细节开关 -->
          <div class="pt-2 border-t border-black/[0.06] space-y-2.5">
            <label class="flex items-center justify-between gap-2 py-0.5 text-[#1D1D1F] cursor-pointer select-none">
              <span>显示左侧装订线</span>
              <span class="ios-switch">
                <input type="checkbox" id="pdfModalBindingToggle" ${selBinding ? 'checked' : ''}>
                <span class="ios-switch-slider"></span>
              </span>
            </label>
            <label id="pdfModalCleanBoxesRow" class="flex items-center justify-between gap-2 py-0.5 text-[#1D1D1F] cursor-pointer select-none ${selMode === 'teacher' ? 'opacity-45 pointer-events-none' : ''}">
              <span>隐藏作答区虚线框</span>
              <span class="ios-switch">
                <input type="checkbox" id="pdfModalCleanBoxesToggle" ${selCleanBoxes ? 'checked' : ''}>
                <span class="ios-switch-slider"></span>
              </span>
            </label>
          </div>

          <!-- 贴心提示条 -->
          <div class="p-3 rounded-[12px] bg-[#F2F7FF] border border-[#C7E0FF]/70 text-[11.5px] text-[#1D1D1F] leading-relaxed flex items-start gap-2">
            <svg class="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <div>
              共 <b>${ctx.questionCount}</b> ${unit}${ctx.isTeacher === (selMode === 'teacher') && ctx.isDouble === selDouble ? `（预计 <b>${totalPages}</b> 页）` : ''}。在打印窗口将「目标打印机」选为 <b>另存为 PDF</b> 即可保存。
            </div>
          </div>
        </div>

        <div class="px-5 py-3.5 bg-[#F5F5F7]/70 border-t border-black/5 flex items-center justify-end gap-2 text-xs">
          <button type="button" class="pdf-modal-close btn-secondary px-4 py-2 font-medium">取消</button>
          <button type="button" id="btnConfirmPdfModalExport" class="btn-primary inline-flex items-center gap-1.5 px-4 py-2 font-semibold">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            <span class="pdf-export-btn-text">导出 PDF</span>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const fileInput = modal.querySelector('#pdfExportFileNameInput');
    const cleanBoxesRow = modal.querySelector('#pdfModalCleanBoxesRow');
    let userEditedName = false;

    fileInput?.addEventListener('input', () => {
      userEditedName = true;
    });

    const syncAutoFileName = () => {
      if (!userEditedName && fileInput) {
        fileInput.value = sanitizeFileName(ctx.title, selMode === 'teacher');
      }
    };

    modal.querySelectorAll('[data-pdf-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        selMode = btn.getAttribute('data-pdf-mode') === 'teacher' ? 'teacher' : 'student';
        modal.querySelectorAll('[data-pdf-mode]').forEach(b => {
          b.classList.toggle('is-active', b === btn);
        });
        if (cleanBoxesRow) {
          cleanBoxesRow.classList.toggle('opacity-45', selMode === 'teacher');
          cleanBoxesRow.classList.toggle('pointer-events-none', selMode === 'teacher');
        }
        syncAutoFileName();
      });
    });

    modal.querySelectorAll('[data-pdf-double]').forEach(btn => {
      btn.addEventListener('click', () => {
        selDouble = btn.getAttribute('data-pdf-double') === '1';
        modal.querySelectorAll('[data-pdf-double]').forEach(b => {
          b.classList.toggle('is-active', b === btn);
        });
      });
    });

    modal.querySelector('#pdfModalBindingToggle')?.addEventListener('change', (e) => {
      selBinding = Boolean(e.target.checked);
    });
    modal.querySelector('#pdfModalCleanBoxesToggle')?.addEventListener('change', (e) => {
      selCleanBoxes = Boolean(e.target.checked);
    });

    const closeModal = () => modal.remove();
    modal.querySelectorAll('.pdf-modal-close').forEach(btn => btn.addEventListener('click', closeModal));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    const onEsc = (e) => {
      if (e.key === 'Escape') {
        document.removeEventListener('keydown', onEsc);
        closeModal();
      }
    };
    document.addEventListener('keydown', onEsc);

    modal.querySelector('#btnConfirmPdfModalExport')?.addEventListener('click', async () => {
      const customFileName = (fileInput?.value || '').replace(/\.pdf$/i, '').trim();
      document.removeEventListener('keydown', onEsc);
      closeModal();
      await runDirectPdfPrint({
        viewMode: selMode,
        isDouble: selDouble,
        showBindingLine: selBinding,
        cleanAnswerBoxes: selCleanBoxes,
        customFileName
      });
    });
  }

  // 拦截试卷预览页的 Ctrl+P / ⌘P，自动走纯净 A4 打印沙箱，避免用户直接按快捷键触发旧的主页面截断打印
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'p') {
      const inPaperView = typeof state !== 'undefined' && state.currentView === 'paper';
      const spotlightOpen = Boolean(
        document.getElementById('classroomSpotlightModal') &&
        !document.getElementById('classroomSpotlightModal').classList.contains('hidden')
      );
      if (inPaperView && !spotlightOpen) {
        e.preventDefault();
        runDirectPdfPrint();
      }
    }
  });

  // 从「我的组卷」列表卡片直接导出指定试卷为 PDF
  async function exportSavedPaperToPdf(paper, options = {}) {
    if (!paper) return;
    if (global.MyPapersModule && typeof global.MyPapersModule.applyPaperToWorkspace === 'function') {
      await global.MyPapersModule.applyPaperToWorkspace(paper, { targetView: 'paper', merge: false });
      await new Promise(res => requestAnimationFrame(() => setTimeout(res, 80)));
      if (options.openModal) {
        openExportPdfModal();
      } else {
        await runDirectPdfPrint();
      }
    }
  }

  global.PaperPdfExporter = {
    exportPdf: runDirectPdfPrint,
    openExportModal: openExportPdfModal,
    exportSavedPaperToPdf,
    getCurrentPaperContext
  };
})(window);
