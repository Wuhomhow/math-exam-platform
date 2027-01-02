// ==========================================================================
// 题典网 · Word 页面视图分页引擎 (PaperWordPaginator)
// 严格对齐 Word 导出引擎（docx-export.js / docx-export-english.js）：
// - 数学单栏：A4 纵向（210×297mm = 794×1123px，20mm = 76px 页边距）
// - 数学双栏：A4 横向双栏（297×210mm = 1123×794px，20mm = 76px 页边距，28px 栏间距）
// - 英语单/双栏：A4 纵向（210×297mm = 794×1123px，900 dxa = 60px 页边距，28px 栏间距）
// - 支持段落级自然跨页（题干小问 / 选项 / 教师解析 / 解答题留白区）与 document.fonts 校准
// ==========================================================================
(function () {
  const PAGE_SPECS = {
    portrait: {
      width: 794,
      height: 1123,
      padTop: 76,
      padBottom: 76,
      padRight: 76,
      padLeft: 76,
      padLeftBinding: 112,
      colGap: 0,
      isLandscape: false,
      label: 'A4 纵向'
    },
    landscape: {
      width: 1123,
      height: 794,
      padTop: 76,
      padBottom: 76,
      padRight: 76,
      padLeft: 76,
      padLeftBinding: 112,
      colGap: 28,
      isLandscape: true,
      label: 'A4 横向双栏'
    },
    englishPortrait: {
      width: 794,
      height: 1123,
      padTop: 60,
      padBottom: 60,
      padRight: 60,
      padLeft: 60,
      padLeftBinding: 96,
      colGap: 28,
      isLandscape: false,
      label: 'A4 纵向'
    }
  };

  let zoomMode = 'auto'; // 'auto' (<=100%) | 'fit' (fill viewport width) | number (0.5 .. 2.0)
  let currentScale = 1;
  let totalPagesCount = 1;
  let lastPaginateOpts = null;
  let repaginateTimer = null;
  let eventsInitialized = false;
  let fontsCalibrationBound = false;

  function getSpec(isDouble, isEnglish) {
    if (isEnglish) {
      return {
        ...PAGE_SPECS.englishPortrait,
        colGap: isDouble ? 28 : 0,
        label: isDouble ? 'A4 纵向双栏' : 'A4 纵向'
      };
    }
    return isDouble ? PAGE_SPECS.landscape : PAGE_SPECS.portrait;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function ensurePrintPageStyle(isLandscape) {
    let styleEl = document.getElementById('wordPrintPageRule');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'wordPrintPageRule';
      document.head.appendChild(styleEl);
    }
    const pageW = isLandscape ? '297mm' : '210mm';
    const pageH = isLandscape ? '210mm' : '297mm';
    styleEl.textContent = `@page { size: ${pageW} ${pageH}; margin: 0 !important; } @media print { @page { size: A4 ${isLandscape ? 'landscape' : 'portrait'}; margin: 0 !important; } }`;
  }

  function prepareForRender() {
    const staging = document.getElementById('paperSourceStaging');
    let headerEl = document.getElementById('paperHeaderSection');
    const contentEl = document.getElementById('paperContentContainer');
    if (staging && !headerEl) {
      headerEl = document.createElement('div');
      headerEl.id = 'paperHeaderSection';
      headerEl.className = 'mb-5 pb-3 border-b border-slate-300 text-center space-y-1.5';
      staging.insertBefore(headerEl, contentEl || staging.firstChild);
    } else if (staging && headerEl && headerEl.parentElement !== staging) {
      staging.insertBefore(headerEl, contentEl || staging.firstChild);
    }
  }

  function createCropMarksHtml() {
    return `
      <span class="word-crop-mark is-tl no-print" data-html2canvas-ignore="true" aria-hidden="true"></span>
      <span class="word-crop-mark is-tr no-print" data-html2canvas-ignore="true" aria-hidden="true"></span>
      <span class="word-crop-mark is-bl no-print" data-html2canvas-ignore="true" aria-hidden="true"></span>
      <span class="word-crop-mark is-br no-print" data-html2canvas-ignore="true" aria-hidden="true"></span>
    `;
  }

  function createBindingGutterHtml(pageNum) {
    const studentFields = pageNum === 1 ? `
      <div class="word-binding-fields">
        <span>学校：___________</span>
        <span>班级：_________</span>
        <span>姓名：_________</span>
        <span>考号：___________</span>
      </div>
    ` : '';
    return `
      <div class="word-binding-gutter" aria-hidden="true">
        ${studentFields}
        <div class="word-binding-line-wrap">
          <span class="word-binding-dash"></span>
          <span class="word-binding-text">密 封 线 内 不 要 答 题</span>
          <span class="word-binding-dash"></span>
        </div>
      </div>
    `;
  }

  function createPageShell(pageNum, totalPages, opts) {
    const { isDouble, isEnglish, showBindingLine, paperTitle } = opts;
    const spec = getSpec(isDouble, isEnglish);
    const padLeft = showBindingLine ? spec.padLeftBinding : spec.padLeft;

    const section = document.createElement('section');
    section.className = `word-page ${spec.isLandscape ? 'is-landscape' : 'is-portrait'}${isDouble ? ' is-double-col' : ''}${isEnglish ? ' is-english-paper' : ''}${showBindingLine ? ' has-binding' : ''}`;
    section.setAttribute('data-page-num', String(pageNum));
    section.style.width = `${spec.width}px`;
    section.style.height = `${spec.height}px`;
    section.style.minHeight = `${spec.height}px`;
    section.style.padding = `${spec.padTop}px ${spec.padRight}px ${spec.padBottom}px ${padLeft}px`;
    section.style.setProperty('--word-pad-top', `${spec.padTop}px`);
    section.style.setProperty('--word-pad-right', `${spec.padRight}px`);
    section.style.setProperty('--word-pad-bottom', `${spec.padBottom}px`);
    section.style.setProperty('--word-pad-left', `${padLeft}px`);

    section.innerHTML = `
      ${createCropMarksHtml()}
      ${showBindingLine ? createBindingGutterHtml(pageNum) : ''}
      <header class="word-page-header">
        <span class="word-page-header-title">${escapeHtml(paperTitle)}</span>
      </header>
      <div class="word-page-body"></div>
      <footer class="word-page-footer">
        第 <span class="word-page-num">${pageNum}</span> 页　共 <span class="word-page-total">${totalPages}</span> 页
      </footer>
    `;
    return section;
  }

  function measureOuterHeight(el) {
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cs = window.getComputedStyle(el);
    const mt = parseFloat(cs.marginTop) || 0;
    const mb = parseFloat(cs.marginBottom) || 0;
    return Math.ceil(rect.height + mt + mb);
  }

  function extractFlowBlocks(contentEl) {
    const blocks = [];
    if (!contentEl) return blocks;

    const parts = Array.from(contentEl.children).filter(el => el.classList.contains('question-part'));
    if (parts.length === 0) {
      Array.from(contentEl.children).forEach(child => {
        blocks.push({ type: 'question', el: child, isFirstInPart: false });
      });
      return blocks;
    }

    parts.forEach((part, partIdx) => {
      const heading = part.querySelector(':scope > h3');
      if (heading) {
        heading.classList.add('word-section-heading');
        if (partIdx > 0) heading.classList.add('is-subsequent-part');
        blocks.push({ type: 'heading', el: heading });
      }
      const items = Array.from(part.querySelectorAll('.question-item'));
      items.forEach((item, idx) => {
        item.classList.add('word-question-block');
        blocks.push({ type: 'question', el: item, isFirstInPart: idx === 0 });
      });
    });

    return blocks;
  }

  function paginate(options = {}) {
    initEventsOnce();

    const printArea = document.getElementById('printArea');
    const staging = document.getElementById('paperSourceStaging');
    const headerEl = document.getElementById('paperHeaderSection');
    const contentEl = document.getElementById('paperContentContainer');
    if (!printArea || !staging || !headerEl || !contentEl) return;

    const isDouble = Boolean(options.isDouble);
    const showBindingLine = Boolean(options.showBindingLine);
    const paperTitle = String(options.paperTitle || '题典网智能组卷').trim();
    const questionCount = Number(options.questionCount) || 0;
    const isEnglish = Boolean(options.isEnglish);
    const isEmpty = Boolean(options.isEmpty) || questionCount === 0;

    lastPaginateOpts = { isDouble, showBindingLine, paperTitle, questionCount, isEnglish, isEmpty };
    const spec = getSpec(isDouble, isEnglish);
    ensurePrintPageStyle(spec.isLandscape);

    // Toggle horizontal student info row when vertical binding line is active
    headerEl.querySelectorAll('.paper-student-info-row').forEach(el => {
      el.classList.toggle('hidden', showBindingLine);
    });

    const padLeft = showBindingLine ? spec.padLeftBinding : spec.padLeft;
    const contentW = spec.width - padLeft - spec.padRight;
    const colW = isDouble ? Math.floor((contentW - spec.colGap) / 2) : contentW;
    const bodyMaxH = spec.height - spec.padTop - spec.padBottom;

    // Sync double-column class on staging so CSS (image bounds, option widths) matches mounted page
    staging.classList.toggle('is-double-col', isDouble);
    staging.classList.toggle('is-english-paper', isEnglish);

    // Empty state: render single clean A4 sheet
    if (isEmpty) {
      printArea.innerHTML = '';
      const page = createPageShell(1, 1, lastPaginateOpts);
      const body = page.querySelector('.word-page-body');
      body.appendChild(headerEl);
      const emptyWrap = document.createElement('div');
      emptyWrap.className = 'word-empty-body';
      while (contentEl.firstChild) {
        emptyWrap.appendChild(contentEl.firstChild);
      }
      body.appendChild(emptyWrap);
      printArea.appendChild(page);
      totalPagesCount = 1;
      updateStatusBar(1, 1);
      applyZoom();
      return;
    }

    // 1. Measure header at full content width
    staging.style.width = `${contentW}px`;
    if (headerEl.parentElement !== staging) {
      staging.insertBefore(headerEl, contentEl);
    }
    const headerHeight = measureOuterHeight(headerEl);

    // 2. Measure all flow blocks & their internal paragraph children at exact column width
    const blocks = extractFlowBlocks(contentEl);
    const measureHost = document.createElement('div');
    measureHost.className = `word-measure-host font-serif-sc text-[#111111]${isDouble ? ' is-double-col' : ''}${isEnglish ? ' is-english-paper' : ''}`;
    measureHost.style.width = `${colW}px`;
    staging.appendChild(measureHost);

    blocks.forEach(b => {
      measureHost.appendChild(b.el);
    });
    // Batch-read outer heights + child paragraph heights
    blocks.forEach(b => {
      b.height = measureOuterHeight(b.el);
      const flow = b.el.querySelector(':scope > .word-q-flow');
      if (flow) {
        b.children = Array.from(flow.children).map(ch => ({
          el: ch,
          height: measureOuterHeight(ch)
        }));
      } else {
        b.children = null;
      }
    });

    // 3. Distribute blocks across real pages with Word-style paragraph-level cross-page flow
    const pagesData = [];
    const SAFETY_BUFFER = 4;

    function createPageModel(isFirst) {
      const availH = Math.max(120, bodyMaxH - (isFirst ? headerHeight + 6 : 0) - SAFETY_BUFFER);
      return {
        isFirst,
        availH,
        cols: isDouble ? [[], []] : [[]],
        colHeights: isDouble ? [0, 0] : [0]
      };
    }

    let curPage = createPageModel(true);
    let curColIdx = 0;
    pagesData.push(curPage);

    function advanceSlot() {
      if (isDouble && curColIdx === 0) {
        curColIdx = 1;
      } else {
        curPage = createPageModel(false);
        pagesData.push(curPage);
        curColIdx = 0;
      }
    }

    for (let i = 0; i < blocks.length; i++) {
      const blk = blocks[i];
      const usedH = curPage.colHeights[curColIdx];
      const remainingH = curPage.availH - usedH;
      const isSlotEmpty = curPage.cols[curColIdx].length === 0;
      let contAnsEl = null;
      let contAnsH = 0;

      // Keep-with-next: avoid orphan section heading at bottom of column/page
      if (blk.type === 'heading' && i + 1 < blocks.length) {
        const nextBlk = blocks[i + 1];
        const firstPartH = (nextBlk.children && nextBlk.children.length > 0)
          ? nextBlk.children[0].height
          : Math.min(nextBlk.height, 120);
        if (!isSlotEmpty && (blk.height + firstPartH) > remainingH) {
          advanceSlot();
        }
      } else if (blk.height > remainingH) {
        // 段落级自然跨页：当单题超出本页剩余高度时，按内部段落/表格/选项/解析行/答题框自然切分
        if (blk.children && blk.children.length > 1 && (!isSlotEmpty || blk.height > curPage.availH)) {
          const padV = 8; // .word-question-block vertical padding (5 + 3)
          let accH = padV;
          let splitIdx = 0;
          let handledCalcSplit = false;

          for (let c = 0; c < blk.children.length; c++) {
            const child = blk.children[c];
            if (accH + child.height <= remainingH) {
              accH += child.height;
              splitIdx = c + 1;
            } else {
              // 若超出的正好是学生版解答题空白答题框，且当前页余 >= 36px，顺延剩余留白到下一页
              if (child.el.classList.contains('answer-space-resizable')) {
                const boxH = parseFloat(child.el.dataset.fullHeight) || parseFloat(child.el.style.height) || child.height;
                const availAnsH = Math.floor(remainingH - accH - 6);
                if (splitIdx >= 1 && boxH > 40 && availAnsH >= 36) {
                  child.el.dataset.fullHeight = String(Math.round(boxH));
                  child.el.style.height = `${availAnsH}px`;
                  const leftoverH = Math.floor(boxH - availAnsH);
                  child.el.dataset.splitLeftover = String(Math.max(0, leftoverH));
                  accH += availAnsH + 6;
                  splitIdx = c + 1;
                  if (leftoverH >= 40) {
                    contAnsEl = document.createElement('div');
                    contAnsEl.className = 'word-calc-cont-space border border-dashed border-slate-200 rounded mb-2 p-2 text-[11px] text-slate-300 flex items-end justify-start';
                    contAnsEl.style.height = `${leftoverH}px`;
                    contAnsEl.textContent = '（接上页答题区）';
                    contAnsH = leftoverH + 8;
                  }
                  handledCalcSplit = true;
                }
              }
              break;
            }
          }

          if (handledCalcSplit && splitIdx === blk.children.length) {
            blk.height = accH;
          } else if (splitIdx >= 1 && splitIdx < blk.children.length) {
            // 将后续段落拆分到续页块（.word-question-cont），保持原有 DOM 节点与事件监听，并附带快捷跳转/截图栏
            const qid = blk.el.getAttribute('data-paper-qid') || blk.el.getAttribute('data-cont-of') || '';
            const contWrapper = document.createElement('div');
            contWrapper.className = 'question-item word-question-block word-question-cont group relative';
            if (qid) contWrapper.setAttribute('data-cont-of', qid);
            if (qid) {
              const contBar = document.createElement('div');
              contBar.setAttribute('data-html2canvas-ignore', 'true');
              contBar.className = 'paper-q-action-bar no-print opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto transition-opacity absolute -top-6 right-0 z-20 inline-flex items-center gap-0.5';
              contBar.innerHTML = `<button type="button" class="paper-q-act-btn btn-paper-cont-locate" data-target-qid="${escapeHtml(qid)}" title="定位到本题首段">↑ 题首</button><button type="button" class="paper-q-act-btn btn-paper-cont-screenshot" data-target-qid="${escapeHtml(qid)}" title="合并跨页内容完整截图本题"><span class="screenshot-btn-text">整题截图</span></button>`;
              contBar.querySelector('.btn-paper-cont-locate')?.addEventListener('click', (e) => {
                e.stopPropagation();
                const head = document.querySelector(`#printArea .word-question-block[data-paper-qid="${qid}"]`);
                head?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              });
              contBar.querySelector('.btn-paper-cont-screenshot')?.addEventListener('click', (e) => {
                e.stopPropagation();
                const head = document.querySelector(`#printArea .word-question-block[data-paper-qid="${qid}"]`);
                const headShotBtn = head?.querySelector('.btn-paper-q-screenshot, .btn-en-paper-screenshot');
                if (headShotBtn) headShotBtn.click();
              });
              contWrapper.appendChild(contBar);
            }
            const contFlow = document.createElement('div');
            contFlow.className = 'word-q-flow';
            contWrapper.appendChild(contFlow);

            const movedChildren = blk.children.slice(splitIdx);
            let movedH = padV;
            movedChildren.forEach(mc => {
              contFlow.appendChild(mc.el);
              movedH += mc.height;
            });

            blk.children = blk.children.slice(0, splitIdx);
            blk.height = accH;

            blocks.splice(i + 1, 0, {
              type: 'question',
              el: contWrapper,
              height: movedH,
              children: movedChildren
            });
          } else if (!isSlotEmpty) {
            advanceSlot();
          }
        } else if (!isSlotEmpty) {
          advanceSlot();
        }
      }

      curPage.cols[curColIdx].push(blk.el);
      curPage.colHeights[curColIdx] += blk.height;

      if (contAnsEl) {
        advanceSlot();
        curPage.cols[curColIdx].push(contAnsEl);
        curPage.colHeights[curColIdx] += contAnsH;
      }
    }

    // Remove temporary measurement host
    measureHost.remove();

    // 4. Mount real .word-page cards into #printArea
    totalPagesCount = Math.max(1, pagesData.length);
    printArea.innerHTML = '';

    pagesData.forEach((pModel, pIdx) => {
      const pageNum = pIdx + 1;
      const pageEl = createPageShell(pageNum, totalPagesCount, lastPaginateOpts);
      const bodyEl = pageEl.querySelector('.word-page-body');

      if (pModel.isFirst) {
        bodyEl.appendChild(headerEl);
      }

      if (isDouble) {
        const colsWrap = document.createElement('div');
        colsWrap.className = 'word-cols-double';
        colsWrap.style.gap = `${spec.colGap}px`;

        const leftCol = document.createElement('div');
        leftCol.className = 'word-col';
        pModel.cols[0].forEach(el => leftCol.appendChild(el));

        const rightCol = document.createElement('div');
        rightCol.className = 'word-col';
        pModel.cols[1].forEach(el => rightCol.appendChild(el));

        colsWrap.appendChild(leftCol);
        colsWrap.appendChild(rightCol);
        bodyEl.appendChild(colsWrap);
      } else {
        const singleCol = document.createElement('div');
        singleCol.className = 'word-col-single';
        pModel.cols[0].forEach(el => singleCol.appendChild(el));
        bodyEl.appendChild(singleCol);
      }

      printArea.appendChild(pageEl);
    });

    // Clear leftover empty wrappers in #paperContentContainer
    contentEl.innerHTML = '';

    // 5. Watch unloaded images & KaTeX WebFonts for post-load height calibration
    const unloadedImgs = Array.from(printArea.querySelectorAll('img')).filter(img => !img.complete);
    if (unloadedImgs.length > 0) {
      unloadedImgs.forEach(img => {
        img.addEventListener('load', () => scheduleRepaginate(120), { once: true });
      });
    }
    if (!fontsCalibrationBound && document.fonts && document.fonts.ready) {
      fontsCalibrationBound = true;
      if (document.fonts.status !== 'loaded') {
        document.fonts.ready.then(() => scheduleRepaginate(80)).catch(() => {});
      }
    }

    updateStatusBar(1, totalPagesCount);
    applyZoom();
    updateCurrentPageFromScroll();
  }

  function repaginateFromDom() {
    if (!lastPaginateOpts || lastPaginateOpts.isEmpty) return;
    const printArea = document.getElementById('printArea');
    const staging = document.getElementById('paperSourceStaging');
    const headerEl = document.getElementById('paperHeaderSection');
    const contentEl = document.getElementById('paperContentContainer');
    if (!printArea || !staging || !headerEl || !contentEl) return;

    if (headerEl.parentElement !== staging) {
      staging.insertBefore(headerEl, contentEl);
    }

    // 1. Restore split calc continuation boxes & original heights
    printArea.querySelectorAll('.word-calc-cont-space').forEach(el => el.remove());
    printArea.querySelectorAll('.answer-space-resizable[data-full-height]').forEach(box => {
      box.style.height = `${box.dataset.fullHeight}px`;
      delete box.dataset.fullHeight;
      delete box.dataset.splitLeftover;
    });

    // 2. Re-merge paragraph-level continuation blocks (.word-question-cont) back into their parent question
    const qById = new Map();
    printArea.querySelectorAll('.word-question-block[data-paper-qid]').forEach(el => {
      qById.set(el.getAttribute('data-paper-qid'), el);
    });
    printArea.querySelectorAll('.word-question-cont').forEach(contEl => {
      const parentId = contEl.getAttribute('data-cont-of');
      const parentEl = parentId ? qById.get(parentId) : null;
      const parentFlow = parentEl ? parentEl.querySelector(':scope > .word-q-flow') : null;
      const contFlow = contEl.querySelector(':scope > .word-q-flow');
      if (parentFlow && contFlow) {
        while (contFlow.firstChild) {
          parentFlow.appendChild(contFlow.firstChild);
        }
      }
      contEl.remove();
    });

    // 3. Collect live nodes back into #paperContentContainer in DOM order
    const liveNodes = printArea.querySelectorAll('.word-section-heading, .word-question-block:not(.word-question-cont)');
    contentEl.innerHTML = '';

    let currentPart = null;
    liveNodes.forEach(node => {
      if (node.classList.contains('word-section-heading')) {
        currentPart = document.createElement('div');
        currentPart.className = 'question-part';
        currentPart.appendChild(node);
        contentEl.appendChild(currentPart);
      } else {
        if (!currentPart) {
          currentPart = document.createElement('div');
          currentPart.className = 'question-part';
          contentEl.appendChild(currentPart);
        }
        currentPart.appendChild(node);
      }
    });

    paginate(lastPaginateOpts);
  }

  function scheduleRepaginate(delayMs = 100) {
    clearTimeout(repaginateTimer);
    repaginateTimer = setTimeout(() => {
      if (typeof state !== 'undefined' && state.currentView === 'paper') {
        repaginateFromDom();
      }
    }, delayMs);
  }

  function syncHeaderTitles(newTitle) {
    const text = String(newTitle || '').trim();
    if (lastPaginateOpts) lastPaginateOpts.paperTitle = text;
    document.querySelectorAll('#printArea .word-page-header-title').forEach(el => {
      el.textContent = text;
    });
  }

  function computeFitScale(allowUpscale = false) {
    const viewport = document.getElementById('paperWordViewport');
    const isDouble = Boolean(lastPaginateOpts && lastPaginateOpts.isDouble);
    const isEnglish = Boolean(lastPaginateOpts && lastPaginateOpts.isEnglish);
    const spec = getSpec(isDouble, isEnglish);
    if (!viewport) return 1;
    const availW = Math.max(300, viewport.clientWidth - 40);
    const maxScale = allowUpscale ? 2.0 : 1;
    return Math.min(maxScale, Math.max(0.42, availW / spec.width));
  }

  function applyZoom() {
    const printArea = document.getElementById('printArea');
    const zoomStage = document.getElementById('paperZoomStage');
    if (!printArea || !zoomStage) return;

    // A/B 间隔双卷流式画布：默认保持响应式 100% 自适应，不强写 Word A4 定宽；手动数值缩放时仅做比例变换
    if (printArea.classList.contains('is-ab-stage')) {
      printArea.style.width = '';
      zoomStage.style.width = '';
      const manualScale = typeof zoomMode === 'number' ? Math.max(0.5, Math.min(1.6, zoomMode)) : 1;
      currentScale = manualScale;
      if (Math.abs(currentScale - 1) < 0.005) {
        printArea.style.transform = '';
        printArea.style.transformOrigin = '';
        zoomStage.style.height = 'auto';
      } else {
        printArea.style.transformOrigin = 'top center';
        printArea.style.transform = `scale(${currentScale})`;
        const naturalH = printArea.scrollHeight || 600;
        zoomStage.style.height = `${Math.ceil(naturalH * currentScale) + 24}px`;
      }
      const pctEl = document.getElementById('btnWordZoomReset');
      if (pctEl) pctEl.textContent = `${Math.round(currentScale * 100)}%`;
      const fitBtn = document.getElementById('btnWordZoomFit');
      if (fitBtn) fitBtn.classList.toggle('is-active', Math.abs(currentScale - 1) < 0.005);
      return;
    }

    const isDouble = Boolean(lastPaginateOpts && lastPaginateOpts.isDouble);
    const isEnglish = Boolean(lastPaginateOpts && lastPaginateOpts.isEnglish);
    const spec = getSpec(isDouble, isEnglish);
    const scale = zoomMode === 'fit'
      ? computeFitScale(true)
      : (zoomMode === 'auto' ? computeFitScale(false) : zoomMode);
    currentScale = Math.max(0.42, Math.min(2.0, scale));

    printArea.style.transformOrigin = '';
    printArea.style.width = `${spec.width}px`;
    if (Math.abs(currentScale - 1) < 0.005) {
      printArea.style.transform = '';
      zoomStage.style.height = '';
      zoomStage.style.width = '';
    } else {
      printArea.style.transform = `scale(${currentScale})`;
      const naturalH = printArea.scrollHeight || spec.height;
      zoomStage.style.height = `${Math.ceil(naturalH * currentScale)}px`;
      zoomStage.style.width = `${Math.ceil(spec.width * currentScale)}px`;
    }

    const pctEl = document.getElementById('btnWordZoomReset');
    if (pctEl) pctEl.textContent = `${Math.round(currentScale * 100)}%`;
    const fitBtn = document.getElementById('btnWordZoomFit');
    if (fitBtn) fitBtn.classList.toggle('is-active', zoomMode === 'fit');
  }

  function updateStatusBar(curPage, totalPages) {
    const pageEl = document.getElementById('wordStatusPageText');
    const metaEl = document.getElementById('wordStatusMetaText');
    if (pageEl) {
      pageEl.textContent = `第 ${curPage} 页 / 共 ${totalPages} 页`;
    }
    if (metaEl && lastPaginateOpts) {
      const spec = getSpec(lastPaginateOpts.isDouble, lastPaginateOpts.isEnglish);
      const unit = lastPaginateOpts.isEnglish ? '个题组' : '题';
      metaEl.textContent = `共 ${lastPaginateOpts.questionCount} ${unit} · ${spec.label}`;
    }
  }

  function updateCurrentPageFromScroll() {
    if (typeof state !== 'undefined' && state.currentView !== 'paper') return;
    const pages = document.querySelectorAll('#printArea .word-page');
    if (!pages.length) return;
    const midY = window.innerHeight * 0.4;
    let activeNum = 1;
    pages.forEach((p, idx) => {
      const r = p.getBoundingClientRect();
      if (r.top <= midY) activeNum = idx + 1;
    });
    updateStatusBar(activeNum, pages.length);
  }

  function initEventsOnce() {
    if (eventsInitialized) return;
    eventsInitialized = true;

    document.getElementById('btnWordZoomOut')?.addEventListener('click', () => {
      const base = typeof zoomMode === 'number' ? zoomMode : currentScale;
      zoomMode = Math.max(0.5, Math.round((base - 0.1) * 10) / 10);
      applyZoom();
    });
    document.getElementById('btnWordZoomIn')?.addEventListener('click', () => {
      const base = typeof zoomMode === 'number' ? zoomMode : currentScale;
      zoomMode = Math.min(2.0, Math.round((base + 0.1) * 10) / 10);
      applyZoom();
    });
    document.getElementById('btnWordZoomReset')?.addEventListener('click', () => {
      zoomMode = (Math.abs(currentScale - 1) < 0.01) ? 'fit' : 1;
      applyZoom();
    });
    document.getElementById('btnWordZoomFit')?.addEventListener('click', () => {
      zoomMode = (zoomMode === 'fit') ? 'auto' : 'fit';
      applyZoom();
    });

    window.addEventListener('resize', () => {
      if (typeof state !== 'undefined' && state.currentView === 'paper') {
        applyZoom();
      }
    });
    window.addEventListener('scroll', updateCurrentPageFromScroll, { passive: true });
  }

  window.PaperWordPaginator = {
    prepareForRender,
    paginate,
    repaginateFromDom,
    scheduleRepaginate,
    syncHeaderTitles,
    applyZoom,
    getTotalPages: () => totalPagesCount
  };
})();
