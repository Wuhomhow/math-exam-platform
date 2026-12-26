// ==========================================================================
// 题典网 · 初中英语原生零依赖 OOXML Word (.docx) 导出引擎
// 复用 docx-export.js 的原生 ZIP 打包与图片元信息工具，断网与 file:// 环境均可稳定导出
// ==========================================================================
(function () {
  const LETTERS = 'ABCDEFGH';
  const PAGE_W_DXA = 11906;
  const PAGE_H_DXA = 16838;
  const MARGIN_DXA = 1134;
  const CONTENT_W_DXA = PAGE_W_DXA - MARGIN_DXA * 2; // 9638 dxa

  function xEsc(s) {
    if (typeof escXml === 'function') return escXml(s);
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function makeRPr(opts = {}) {
    const sz = opts.sz || 21;
    const parts = [
      '<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体" w:cs="Times New Roman"/>',
      `<w:sz w:val="${sz}"/>`,
      `<w:szCs w:val="${sz}"/>`
    ];
    if (opts.bold) parts.push('<w:b/><w:bCs/>');
    if (opts.italics) parts.push('<w:i/><w:iCs/>');
    if (opts.underline) parts.push('<w:u w:val="single"/>');
    if (opts.color) parts.push(`<w:color w:val="${opts.color}"/>`);
    return `<w:rPr>${parts.join('')}</w:rPr>`;
  }

  function makeRun(text, opts = {}) {
    const str = String(text == null ? '' : text);
    return `<w:r>${makeRPr(opts)}<w:t xml:space="preserve">${xEsc(str)}</w:t></w:r>`;
  }

  function makeTabRun(opts = {}) {
    return `<w:r>${makeRPr(opts)}<w:tab/></w:r>`;
  }

  function makeBrRun(opts = {}) {
    return `<w:r>${makeRPr(opts)}<w:br/></w:r>`;
  }

  const SAFE_EN_HTML_TAG_RE = /<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s+[^<>]*?)?\s*\/?>/g;

  function makePara(runsXml, pOpts = {}) {
    const pPr = [];
    if (pOpts.align) pPr.push(`<w:jc w:val="${pOpts.align}"/>`);
    const before = pOpts.before != null ? pOpts.before : 0;
    const after = pOpts.after != null ? pOpts.after : 40;
    const line = pOpts.line != null ? pOpts.line : 280;
    pPr.push(`<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>`);
    if (pOpts.left || pOpts.hanging || pOpts.firstLine) {
      const attrs = [];
      if (pOpts.left) attrs.push(`w:left="${pOpts.left}"`);
      if (pOpts.hanging) attrs.push(`w:hanging="${pOpts.hanging}"`);
      else if (pOpts.firstLine) attrs.push(`w:firstLine="${pOpts.firstLine}"`);
      pPr.push(`<w:ind ${attrs.join(' ')}/>`);
    }
    if (Array.isArray(pOpts.tabs) && pOpts.tabs.length > 0) {
      pPr.push(`<w:tabs>${pOpts.tabs.map(pos => `<w:tab w:val="left" w:pos="${Math.round(pos)}"/>`).join('')}</w:tabs>`);
    }
    return `<w:p><w:pPr>${pPr.join('')}</w:pPr>${runsXml}</w:p>`;
  }

  function makeTableXml(rowsXml, colWidths, borders = true) {
    const totalW = colWidths.reduce((a, b) => a + b, 0);
    const borderXml = borders
      ? '<w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:left w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:right w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/></w:tblBorders>'
      : '<w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders>';
    const gridCols = colWidths.map(w => `<w:gridCol w:w="${Math.round(w)}"/>`).join('');
    return `<w:tbl><w:tblPr><w:tblW w:w="${Math.round(totalW)}" w:type="dxa"/><w:tblLayout w:type="fixed"/>${borderXml}</w:tblPr><w:tblGrid>${gridCols}</w:tblGrid>${rowsXml}</w:tbl>`;
  }

  function makeCellXml(innerXml, widthDxa, opts = {}) {
    const tcPr = [
      `<w:tcW w:w="${Math.round(widthDxa)}" w:type="dxa"/>`
    ];
    if (opts.colSpan && opts.colSpan > 1) {
      tcPr.push(`<w:gridSpan w:val="${opts.colSpan}"/>`);
    }
    const mt = opts.padTop != null ? opts.padTop : 80;
    const mb = opts.padBottom != null ? opts.padBottom : 80;
    const ml = opts.padLeft != null ? opts.padLeft : 120;
    const mr = opts.padRight != null ? opts.padRight : 120;
    tcPr.push(`<w:tcMar><w:top w:w="${mt}" w:type="dxa"/><w:bottom w:w="${mb}" w:type="dxa"/><w:left w:w="${ml}" w:type="dxa"/><w:right w:w="${mr}" w:type="dxa"/></w:tcMar>`);
    const content = innerXml && innerXml.trim() ? innerXml : makePara(makeRun(''), { after: 0 });
    return `<w:tc><w:tcPr>${tcPr.join('')}</w:tcPr>${content}</w:tc>`;
  }

  function visualWidth(str) {
    return String(str || '').replace(SAFE_EN_HTML_TAG_RE, '').replace(/[^\x00-\xff]/g, 'xx').length;
  }

  function parseSvgIntrinsicSize(dataUrl) {
    try {
      let svgText = '';
      if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/svg+xml')) {
        const comma = dataUrl.indexOf(',');
        if (comma !== -1) {
          const meta = dataUrl.slice(0, comma);
          const body = dataUrl.slice(comma + 1);
          svgText = meta.includes(';base64') ? atob(body) : decodeURIComponent(body);
        }
      }
      if (!svgText) return null;
      const vb = svgText.match(/viewBox=["']([^"']+)["']/i);
      if (vb) {
        const parts = vb[1].trim().split(/[\s,]+/).map(Number);
        if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
          return { w: Math.round(parts[2]), h: Math.round(parts[3]) };
        }
      }
      const wm = svgText.match(/\bwidth=["']([\d.]+)/i);
      const hm = svgText.match(/\bheight=["']([\d.]+)/i);
      if (wm && hm && Number(wm[1]) > 0 && Number(hm[1]) > 0) {
        return { w: Math.round(Number(wm[1])), h: Math.round(Number(hm[1])) };
      }
    } catch (_) {}
    return null;
  }

  async function svgDataUrlToPngBytes(dataUrl) {
    const vbSize = parseSvgIntrinsicSize(dataUrl);
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const w = (vbSize && vbSize.w) || img.naturalWidth || 320;
          const h = (vbSize && vbSize.h) || img.naturalHeight || 200;
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, w * 2);
          canvas.height = Math.max(1, h * 2);
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(async (blob) => {
            if (!blob) return resolve(null);
            const ab = await blob.arrayBuffer();
            resolve({ bytes: new Uint8Array(ab), ext: 'png', width: w, height: h });
          }, 'image/png');
        } catch (_) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  async function exportEnglishWordDoc(paperOverride = null) {
    if (!window.EnglishBank) {
      if (typeof showToast === 'function') showToast('英语模块未就绪，请稍候重试', 'warn');
      return;
    }
    if (typeof window.ensureEnglishBankLoaded === 'function') {
      await window.ensureEnglishBankLoaded();
    }

    const shared = paperOverride || null;
    const isShared = Boolean(shared);
    const items = isShared
      ? (shared.questionIds || []).map(id => getEnglishQuestionById(id)).filter(Boolean)
      : (typeof getSelectedEnglishQuestions === 'function' ? getSelectedEnglishQuestions() : []);

    if (!items.length) {
      if (typeof showToast === 'function') showToast('英语试题篮为空，请先选题后再导出 Word', 'warn');
      return;
    }

    if (typeof showToast === 'function') showToast('正在生成标准中考版式英语 Word 试卷...', 'info');

    const isTeacher = (isShared ? shared.paperViewMode : state.englishPaperViewMode) === 'teacher';
    const isDouble = Boolean(isShared ? shared.isDoubleColumn : state.englishIsDoubleColumn);
    const orderMode = isShared ? (shared.paperOrderMode || 'type') : (state.englishPaperOrderMode || 'type');
    const rawEnTitle = ((isShared ? shared.title : state.englishPaperTitle) || '').trim();
    const autoEnTitle = typeof window.generatePaperTitleFromKps === 'function'
      ? window.generatePaperTitleFromKps(items.map(it => it.id), 'english')
      : '';
    const paperTitle = rawEnTitle || autoEnTitle || '初中英语练习卷';
    const paperSubtitle = ((isShared ? shared.subtitle : state.englishPaperSubtitle) || '').trim();
    const showBindingLine = (isShared && typeof shared.showBindingLine === 'boolean')
      ? shared.showBindingLine
      : Boolean(typeof state !== 'undefined' && state.showBindingLine);
    const leftMarginDxa = showBindingLine ? 1440 : MARGIN_DXA;
    const effectiveContentW = PAGE_W_DXA - leftMarginDxa - MARGIN_DXA;
    const colWidthDxa = isDouble ? Math.floor((effectiveContentW - 425) / 2) : effectiveContentW;

    // Collect all image srcs used in selected English items
    const imgSrcSet = new Set();
    const imgTagRe = /<img[^>]+src=["']([^"']+)["']/gi;
    const scanImgs = (str) => {
      if (!str || typeof str !== 'string') return;
      let m;
      imgTagRe.lastIndex = 0;
      while ((m = imgTagRe.exec(str)) !== null) {
        imgSrcSet.add(m[1]);
      }
    };
    items.forEach(it => {
      scanImgs(it.passageHtml);
      (it.qs || []).forEach(q => {
        scanImgs(q.q);
        (q.opts || []).forEach(scanImgs);
      });
    });

    // Resolve image bytes (fetch on http/https first; fallback to lazy images-base64-en.js)
    const isFileProtocol = typeof location !== 'undefined' && location.protocol === 'file:';
    const fetchedImageCache = new Map();

    const lookupB64 = (rawSrc) => {
      const map = window.IMAGE_BASE64_MAP || {};
      const clean = String(rawSrc || '').replace(/^\.?\//, '').split('?')[0].split('#')[0];
      const base = clean.split('/').pop();
      return map[clean] || map[rawSrc] || (base ? map[`assets/images/${base}`] : null) || null;
    };

    if (imgSrcSet.size > 0) {
      let needB64 = isFileProtocol;
      if (!isFileProtocol) {
        await Promise.all([...imgSrcSet].map(async (src) => {
          if (src.startsWith('data:')) return;
          try {
            const resp = await fetch(src);
            if (!resp.ok) { needB64 = true; return; }
            const ab = await resp.arrayBuffer();
            fetchedImageCache.set(src, new Uint8Array(ab));
          } catch (_) {
            needB64 = true;
          }
        }));
      }
      if (needB64 && typeof window.ensureEnglishImageBase64Loaded === 'function') {
        try { await window.ensureEnglishImageBase64Loaded(); } catch (_) {}
      }
    }

    const mediaFiles = [];
    const mediaRels = [];
    const usedExts = new Set();
    let mediaCounter = 1;
    let docPrCounter = 1;

    async function registerImgEl(imgEl, maxDxa) {
      const src = imgEl.getAttribute('src') || '';
      if (!src) return '';
      let bytes = null;
      let ext = 'png';
      let natW = 0;
      let natH = 0;

      const b64Val = src.startsWith('data:') ? src : lookupB64(src);
      if (src.toLowerCase().endsWith('.svg') || (b64Val && b64Val.includes('image/svg+xml'))) {
        const converted = await svgDataUrlToPngBytes(b64Val || src);
        if (converted) {
          bytes = converted.bytes;
          ext = 'png';
          natW = converted.width;
          natH = converted.height;
        }
      }

      if (!bytes && fetchedImageCache.has(src) && !src.toLowerCase().endsWith('.svg')) {
        bytes = fetchedImageCache.get(src);
        ext = typeof detectImageExtensionFromBytes === 'function' ? detectImageExtensionFromBytes(bytes, src) : 'png';
      }

      if (!bytes && b64Val && b64Val.startsWith('data:')) {
        const comma = b64Val.indexOf(',');
        if (comma !== -1) {
          bytes = base64ToUint8Array(b64Val.slice(comma + 1));
          ext = typeof detectImageExtensionFromBytes === 'function' ? detectImageExtensionFromBytes(bytes, src) : 'png';
        }
      }

      if (!bytes || !bytes.length) return makeRun(`[图片：${imgEl.getAttribute('alt') || '插图'}]`);

      if ((!natW || !natH) && typeof getImageDimensionsFromBytes === 'function') {
        const dims = getImageDimensionsFromBytes(bytes);
        if (dims) { natW = dims.width; natH = dims.height; }
      }
      if (!natW || !natH) { natW = 240; natH = 150; }

      const maxPxW = Math.max(60, Math.floor((maxDxa - 240) / 20));
      const attrW = parseInt(imgEl.getAttribute('width') || '0', 10);
      const styleW = parseInt((imgEl.style && imgEl.style.width) || '0', 10);
      const styleMaxW = parseInt((imgEl.style && imgEl.style.maxWidth) || '0', 10);
      const explicitWidths = [attrW, styleW, styleMaxW].filter(n => Number.isFinite(n) && n > 0);
      const explicitW = explicitWidths.length ? Math.min(...explicitWidths) : 0;
      const limitW = explicitW > 0 ? Math.min(maxPxW, explicitW) : Math.min(maxPxW, 360);
      const scale = Math.min(1, limitW / natW, 240 / natH);
      const twPx = Math.max(1, Math.round(natW * scale));
      const thPx = Math.max(1, Math.round(natH * scale));
      const cx = String(Math.round(twPx * 9525));
      const cy = String(Math.round(thPx * 9525));

      const rId = `rIdImg${mediaCounter}`;
      const fname = `image${mediaCounter}.${ext}`;
      mediaCounter++;
      usedExts.add(ext);
      mediaFiles.push({ path: `word/media/${fname}`, bytes });
      mediaRels.push(`<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${fname}"/>`);
      return makeDrawingXml(rId, cx, cy, docPrCounter++);
    }

    async function htmlToWordXml(html, maxDxa = colWidthDxa) {
      const root = new DOMParser().parseFromString(html || '', 'text/html').body;
      const out = [];
      let curRuns = [];

      const flush = (align = '', ind = false) => {
        if (!curRuns.length) return;
        out.push(makePara(curRuns.join(''), {
          align,
          firstLine: ind ? 480 : 0,
          after: 40,
          line: 280
        }));
        curRuns = [];
      };

      const walk = async (node, fmt = {}, align = '', isInd = false, availDxa = maxDxa) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const txt = node.nodeValue.replace(/[ \t\r\n]+/g, ' ');
          if (txt.trim() || curRuns.length) {
            curRuns.push(makeRun(txt, fmt));
          }
          return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        const tag = node.tagName.toLowerCase();

        if (tag === 'img') {
          curRuns.push(await registerImgEl(node, availDxa));
          return;
        }
        if (tag === 'br') {
          curRuns.push(makeBrRun(fmt));
          return;
        }

        // Word-bank centered bordered box (.bx.ct)
        if (tag === 'div' && node.classList.contains('bx') && node.classList.contains('ct') && !node.querySelector('div, p, table')) {
          flush(align, isInd);
          const bxTxt = (node.textContent || '').replace(/\s+/g, '   ').trim();
          const cell = makeCellXml(makePara(makeRun(bxTxt, { bold: false }), { align: 'center', after: 0, line: 260 }), availDxa, { padTop: 80, padBottom: 80, padLeft: 140, padRight: 140 });
          out.push(makeTableXml(`<w:tr>${cell}</w:tr>`, [availDxa], true));
          return;
        }

        // General bordered box (.bx)
        if (tag === 'div' && node.classList.contains('bx') && !node.classList.contains('ct') && !node.querySelector('div, table')) {
          flush(align, isInd);
          const subXml = await htmlToWordXml(node.innerHTML, availDxa - 280);
          const cell = makeCellXml(subXml, availDxa, { padTop: 80, padBottom: 80, padLeft: 140, padRight: 140 });
          out.push(makeTableXml(`<w:tr>${cell}</w:tr>`, [availDxa], true));
          return;
        }

        // Two-column grid (.g2)
        if (tag === 'div' && node.classList.contains('g2')) {
          flush(align, isInd);
          const directDivs = Array.from(node.children).filter(ch => ch.tagName.toLowerCase() === 'div');
          if (directDivs.length) {
            const cW = Math.floor(availDxa / 2);
            const rowXmls = [];
            for (let i = 0; i < directDivs.length; i += 2) {
              const pair = directDivs.slice(i, i + 2);
              const cellXmls = [];
              for (const d of pair) {
                const inner = await htmlToWordXml(d.innerHTML, cW - 200);
                cellXmls.push(makeCellXml(inner, cW, { padTop: 60, padBottom: 60, padLeft: 100, padRight: 100 }));
              }
              if (cellXmls.length === 1) {
                cellXmls.push(makeCellXml('', cW, { padTop: 60, padBottom: 60, padLeft: 100, padRight: 100 }));
              }
              rowXmls.push(`<w:tr>${cellXmls.join('')}</w:tr>`);
            }
            out.push(makeTableXml(rowXmls.join(''), [cW, cW], true));
          }
          return;
        }

        // HTML table (including .match-table)
        if (tag === 'table') {
          flush(align, isInd);
          const trs = Array.from(node.querySelectorAll(':scope > tbody > tr, :scope > tr'));
          if (trs.length) {
            const isMatch = node.classList.contains('match-table');
            const maxCols = Math.max(1, ...trs.map(tr =>
              Array.from(tr.children).reduce((s, td) => s + (parseInt(td.getAttribute('colspan'), 10) || 1), 0)
            ));
            const colWidths = isMatch && maxCols === 2
              ? [Math.round(availDxa * 0.42), availDxa - Math.round(availDxa * 0.42)]
              : Array(maxCols).fill(Math.floor(availDxa / maxCols));
            const rowXmls = [];
            for (const tr of trs) {
              const tds = Array.from(tr.children);
              const singleCellSpan = tds.length === 1 && maxCols > 1;
              const cellXmls = [];
              for (let ci = 0; ci < tds.length; ci++) {
                const td = tds[ci];
                const span = singleCellSpan ? maxCols : (parseInt(td.getAttribute('colspan'), 10) || 1);
                const cW = isMatch && maxCols === 2 ? (span > 1 ? colWidths.slice(ci, ci + span).reduce((a, b) => a + b, 0) : colWidths[ci]) : Math.min(availDxa, colWidths[0] * span);
                const inner = await htmlToWordXml(td.innerHTML, cW - 240);
                cellXmls.push(makeCellXml(inner, cW, {
                  colSpan: span,
                  padTop: isMatch ? 100 : 60,
                  padBottom: isMatch ? 100 : 60,
                  padLeft: isMatch ? 140 : 100,
                  padRight: isMatch ? 140 : 100
                }));
              }
              if (cellXmls.length) rowXmls.push(`<w:tr>${cellXmls.join('')}</w:tr>`);
            }
            out.push(makeTableXml(rowXmls.join(''), colWidths, true));
          }
          return;
        }

        const hasCt = node.classList.contains('ct');
        const isCenter = (hasCt && !node.classList.contains('l')) || (node.style && node.style.textAlign === 'center');
        const nextAlign = isCenter ? 'center' : align;
        const isBlock = ['p', 'div', 'tr', 'li'].includes(tag);
        if (isBlock) flush(align, isInd);

        let nextInd = isInd;
        if (tag === 'p' || tag === 'div') {
          nextInd = node.classList.contains('ind') || Boolean(node.querySelector && node.querySelector('.ind'));
        } else if (tag === 'span' && node.classList.contains('ind')) {
          nextInd = true;
        }

        const nextFmt = { ...fmt };
        if (tag === 'b' || tag === 'strong' || hasCt) nextFmt.bold = true;
        if (tag === 'i' || tag === 'em') nextFmt.italics = true;
        if (tag === 'u') nextFmt.underline = true;

        for (const ch of node.childNodes) {
          await walk(ch, nextFmt, nextAlign, nextInd, availDxa);
        }
        if (isBlock) flush(nextAlign, nextInd);
      };

      for (const node of root.childNodes) {
        await walk(node);
      }
      flush();
      return out.join('');
    }

    async function renderOptionsXml(opts, prefix = '') {
      if (!opts || !opts.length) return '';
      const optIndent = prefix ? 0 : (isDouble ? 320 : 420);
      if (opts.some(o => /<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s+[^<>]*?)?\s*\/?>/.test(String(o)))) {
        const per = opts.some(o => String(o).includes('<img')) ? 2 : 4;
        const chunks = [];
        for (let i = 0; i < opts.length; i += per) {
          const row = opts.slice(i, i + per);
          const htmlRow = row.map((x, k) => `${(i === 0 && k === 0 ? prefix : '') + (LETTERS[i + k] || '')}. ${x}`).join('&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;');
          chunks.push(await htmlToWordXml(htmlRow, colWidthDxa));
        }
        return chunks.join('');
      }
      const maxLen = Math.max(...opts.map(visualWidth));
      const per = isDouble ? (maxLen <= 12 ? 2 : 1) : (maxLen <= 16 ? 4 : (maxLen <= 36 ? 2 : 1));
      const availOptW = Math.max(2400, colWidthDxa - optIndent);
      const tabs = Array.from({ length: per - 1 }, (_, k) => optIndent + Math.round(((k + 1) * availOptW) / per));
      const out = [];
      for (let i = 0; i < opts.length; i += per) {
        const row = opts.slice(i, i + per);
        const runs = [];
        row.forEach((optText, k) => {
          if (k > 0) runs.push(makeTabRun());
          const lead = (i === 0 && k === 0) ? prefix : '';
          runs.push(makeRun(`${lead}${LETTERS[i + k] || ''}. ${optText}`));
        });
        out.push(makePara(runs.join(''), { left: optIndent, tabs, after: 40, line: 280 }));
      }
      return out.join('');
    }

    function renderClozeLinesXml(startNo, count) {
      const per = isDouble ? 2 : 5;
      const tabs = Array.from({ length: per - 1 }, (_, k) => Math.round(((k + 1) * colWidthDxa) / per));
      const out = [];
      for (let i = 0; i < count; i += per) {
        const runs = [];
        for (let k = 0; k < per && i + k < count; k++) {
          if (k > 0) runs.push(makeTabRun());
          runs.push(makeRun(`${startNo + i + k}. ____________`));
        }
        out.push(makePara(runs.join(''), { tabs, before: 60, after: 60, line: 300 }));
      }
      return out.join('');
    }

    // Build Document Body XML
    const EB = window.EnglishBank;
    const groups = EB.getEnglishPaperGroups(items, orderMode);
    const bodyParts = [];

    const firstHeaderRefXml = showBindingLine
      ? '<w:headerReference w:type="first" r:id="rIdHeaderFirst"/><w:footerReference w:type="first" r:id="rIdFooter1"/>'
      : '';
    const titlePgXml = showBindingLine ? '<w:titlePg/>' : '';

    // Title, Subtitle & Student Info
    bodyParts.push(makePara(makeRun(paperTitle, { bold: true, sz: 32 }), { align: 'center', after: paperSubtitle ? 80 : 120, line: 300 }));
    if (paperSubtitle) {
      bodyParts.push(makePara(makeRun(paperSubtitle, { sz: 20, color: '555555' }), { align: 'center', after: 100 }));
    }
    if (!showBindingLine) {
      const infoBlank = makeRun('\u00A0'.repeat(10), { sz: 20, underline: true });
      const infoRuns = [
        makeRun('学校：', { sz: 20 }), infoBlank,
        makeRun('　　姓名：', { sz: 20 }), infoBlank,
        makeRun('　　班级：', { sz: 20 }), infoBlank,
        makeRun('　　考号：', { sz: 20 }), infoBlank
      ].join('');
      bodyParts.push(makePara(infoRuns, { align: 'center', after: 140 }));
    }
    if (isTeacher) {
      bodyParts.push(makePara(makeRun('（教师解析版）', { bold: true, sz: 21, color: '1F6FB5' }), { align: 'center', after: 120 }));
    }
    // 双栏模式下在卷头后插入连续分节符，确保主标题通栏居中、正文双栏排布
    if (isDouble) {
      bodyParts.push(`<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/><w:sectPr><w:headerReference w:type="default" r:id="rIdHeader1"/><w:footerReference w:type="default" r:id="rIdFooter1"/>${firstHeaderRefXml}<w:pgSz w:w="${PAGE_W_DXA}" w:h="${PAGE_H_DXA}"/><w:pgMar w:top="${MARGIN_DXA}" w:right="${MARGIN_DXA}" w:bottom="${MARGIN_DXA}" w:left="${leftMarginDxa}" w:header="720" w:footer="720" w:gutter="0"/><w:cols w:space="425"/>${titlePgXml}</w:sectPr></w:pPr></w:p>`);
    }

    const fullLine = '_'.repeat(isDouble ? 42 : 84);
    let runningNum = 1;

    const showPaperKp = typeof window.isPaperKpVisible === 'function'
      ? window.isPaperKpVisible(orderMode, 'english', shared)
      : (orderMode === 'kp');

    for (let gi = 0; gi < groups.length; gi++) {
      const [secName, list] = groups[gi];
      if (orderMode === 'type' || (orderMode === 'kp' && showPaperKp)) {
        const cn = EB.CN_NUMS[gi] || String(gi + 1);
        const secHeading = orderMode === 'kp' ? `考点${cn}：${secName}` : `${cn}、${secName}`;
        bodyParts.push(makePara(makeRun(secHeading, { bold: true, sz: 24 }), { before: 160, after: 80, keepNext: true }));
      }

      for (const it of list) {
        const startNo = runningNum;
        runningNum += EB.getSubCount(it);

        // Passage
        if (it.passageHtml) {
          bodyParts.push(await htmlToWordXml(EB.shiftBlanks(it.passageHtml, startNo, true), colWidthDxa));
          bodyParts.push(makePara(makeRun(''), { after: 20, line: 240 }));
        } else if (it.passage) {
          const shifted = EB.shiftBlanks(it.passage, startNo, false);
          shifted.split('\n').filter(l => l.trim()).forEach(line => {
            const isHeading = /^(A．|B．|Dear |Yours,|\||【)/.test(line);
            bodyParts.push(makePara(makeRun(line), { firstLine: isHeading ? 0 : 480, after: 30, line: 280 }));
          });
          bodyParts.push(makePara(makeRun(''), { after: 20, line: 240 }));
        }

        // Sub-questions
        if (EB.isSentenceTrans(it)) {
          for (let i = 0; i < it.qs.length; i++) {
            bodyParts.push(makePara(makeRun(`${startNo + i}. ${'_'.repeat(isDouble ? 36 : 78)}`), { before: 50, after: 80, line: 320 }));
          }
        } else if (it.type === '选词填空') {
          bodyParts.push(renderClozeLinesXml(startNo, it.qs.length));
        } else if (!EB.isEmbeddedBlankOpts(it)) {
          for (let i = 0; i < it.qs.length; i++) {
            const q = it.qs[i];
            const qText = String(q.q || '');
            if (it.type === '语法选择' || it.type === '完形填空') {
              bodyParts.push(await renderOptionsXml(q.opts, `${startNo + i}. `));
            } else {
              const isWriting = (it.type === '读写综合' && (qText.includes('B．书面表达') || qText.includes('B. 书面表达') || qText.includes('B.书面表达'))) || it.type === '书面表达';
              const prefix = isWriting ? '' : `${startNo + i}. `;
              if (/<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s+[^<>]*?)?\s*\/?>/.test(qText)) {
                const mergedHtml = (prefix && /^\s*<(p|div)(?:\s+[^<>]*?)?>/i.test(qText))
                  ? qText.replace(/^(\s*<(?:p|div)(?:\s+[^<>]*?)?>)/i, `$1${prefix}`)
                  : (prefix + qText);
                bodyParts.push(await htmlToWordXml(mergedHtml, colWidthDxa));
              } else {
                const hang = prefix ? (isDouble ? 320 : 420) : 0;
                bodyParts.push(makePara(makeRun(prefix + qText), { left: hang, hanging: hang, after: 40, line: 280 }));
              }
              if (it.type === '读写综合' && !isWriting) {
                bodyParts.push(makePara(makeRun(fullLine), { before: 40, after: 80 }));
              }
              if (isWriting) {
                for (let k = 0; k < 10; k++) {
                  bodyParts.push(makePara(makeRun(fullLine), { before: 30, after: 60, line: 340 }));
                }
              }
              bodyParts.push(await renderOptionsXml(q.opts));
            }
          }
        }

        // Teacher Analysis
        if (isTeacher) {
          const multi = it.qs.length > 1;
          const isLong = it.type === '读写综合' || it.type === '书面表达';
          if (isLong) {
            bodyParts.push(makePara(makeRun('【答案】', { color: '1F6FB5', bold: true }), { before: 60, after: 30 }));
            it.qs.forEach((q, i) => {
              String(q.ans || '').split('\n').filter(Boolean).forEach((ln, li) => {
                bodyParts.push(makePara(makeRun(((li === 0 && multi) ? `【小题${startNo + i}】` : '') + ln), { after: 30 }));
              });
            });
          } else {
            const ansJoined = it.qs.map((q, i) => `${multi ? `【小题${startNo + i}】` : ''}${q.ans || ''}`).join('  ');
            bodyParts.push(makePara(makeRun('【答案】', { color: '1F6FB5', bold: true }) + makeRun(ansJoined), { before: 60, after: 30 }));
          }
          if (it.intro) {
            bodyParts.push(makePara(makeRun('【导语】', { color: '1F6FB5', bold: true }) + makeRun(it.intro), { after: 30 }));
          }
          if (isLong) {
            bodyParts.push(makePara(makeRun('【详解】', { color: '1F6FB5', bold: true }), { after: 30 }));
            it.qs.forEach((q, i) => {
              String(q.exp || '').split('\n').filter(Boolean).forEach((ln, li) => {
                bodyParts.push(makePara(makeRun(((li === 0 && multi) ? `【小题${startNo + i}】` : '') + ln), { after: 30 }));
              });
            });
          } else {
            const expJoined = it.qs.map((q, i) => `${multi ? `【小题${startNo + i}】` : ''}${q.exp || ''}`).join(' ');
            bodyParts.push(makePara(makeRun('【详解】', { color: '1F6FB5', bold: true }) + makeRun(expJoined), { after: 40 }));
          }
        }

        bodyParts.push(makePara(makeRun(''), { after: 60, line: 240 }));
      }
    }

    const colsXml = isDouble ? '<w:type w:val="continuous"/><w:cols w:num="2" w:sep="1" w:space="425"/>' : '<w:cols w:space="425"/>';
    const finalFirstRef = (!isDouble && showBindingLine) ? firstHeaderRefXml : '';
    const finalTitlePg = (!isDouble && showBindingLine) ? titlePgXml : '';
    const sectPr = `<w:sectPr><w:headerReference w:type="default" r:id="rIdHeader1"/><w:footerReference w:type="default" r:id="rIdFooter1"/>${finalFirstRef}<w:pgSz w:w="${PAGE_W_DXA}" w:h="${PAGE_H_DXA}"/><w:pgMar w:top="${MARGIN_DXA}" w:right="${MARGIN_DXA}" w:bottom="${MARGIN_DXA}" w:left="${leftMarginDxa}" w:header="720" w:footer="720" w:gutter="0"/>${colsXml}${finalTitlePg}</w:sectPr>`;

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
  <w:body>${bodyParts.join('')}${sectPr}</w:body>
</w:document>`;

    const buildEnBindingPictXml = (includeFields) => {
      if (!showBindingLine) return '';
      const midY = 421;
      const labelLen = 190;
      const labelLeft = Math.round(58 - labelLen / 2);
      const labelTop = Math.round(midY - 10);
      let shapes = `
        <v:line id="_x0000_s_en_bind_line" style="position:absolute;left:0;top:0;z-index:251658240;mso-position-horizontal-relative:page;mso-position-vertical-relative:page" from="58pt,28pt" to="58pt,814pt" strokecolor="#94A3B8" strokeweight="0.9pt">
          <v:stroke dashstyle="dash"/>
        </v:line>
        <v:rect id="_x0000_s_en_bind_label" style="position:absolute;left:${labelLeft}pt;top:${labelTop}pt;width:${labelLen}pt;height:20pt;rotation:270;z-index:251659264;mso-position-horizontal-relative:page;mso-position-vertical-relative:page" fillcolor="#FFFFFF" stroked="f">
          <v:textbox inset="0,0,0,0"><w:txbxContent><w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="宋体" w:hAnsi="宋体" w:eastAsia="宋体"/><w:sz w:val="18"/><w:color w:val="64748B"/></w:rPr><w:t>密 封 线 内 不 要 答 题</w:t></w:r></w:p></w:txbxContent></v:textbox>
        </v:rect>`;
      if (includeFields) {
        const fieldLen = 720;
        const fieldLeft = Math.round(30 - fieldLen / 2);
        const fieldTop = Math.round(midY - 12);
        shapes += `
        <v:rect id="_x0000_s_en_bind_fields" style="position:absolute;left:${fieldLeft}pt;top:${fieldTop}pt;width:${fieldLen}pt;height:24pt;rotation:270;z-index:251660288;mso-position-horizontal-relative:page;mso-position-vertical-relative:page" filled="f" stroked="f">
          <v:textbox inset="0,0,0,0"><w:txbxContent><w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体"/><w:sz w:val="20"/><w:color w:val="334155"/></w:rPr><w:t xml:space="preserve">学校：___________　班级：_________　姓名：_________　考号：___________</w:t></w:r></w:p></w:txbxContent></v:textbox>
        </v:rect>`;
      }
      return `<w:r><w:pict>${shapes}</w:pict></w:r>`;
    };

    const buildEnHeaderXml = (includeFields) => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:hdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
  <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr>${buildEnBindingPictXml(includeFields)}${makeRun(paperTitle, { sz: 18, color: '666666' })}</w:p>
</w:hdr>`;

    const headerXml = buildEnHeaderXml(false);
    const headerFirstXml = showBindingLine ? buildEnHeaderXml(true) : '';

    const footerXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:p><w:pPr><w:jc w:val="center"/></w:pPr>
    ${makeRun('第 ', { sz: 18, color: '666666' })}
    <w:fldSimple w:instr="PAGE"><w:r>${makeRPr({ sz: 18, color: '666666' })}<w:t>1</w:t></w:r></w:fldSimple>
    ${makeRun(' 页 共 ', { sz: 18, color: '666666' })}
    <w:fldSimple w:instr="NUMPAGES"><w:r>${makeRPr({ sz: 18, color: '666666' })}<w:t>1</w:t></w:r></w:fldSimple>
    ${makeRun(' 页', { sz: 18, color: '666666' })}
  </w:p>
</w:ftr>`;

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults><w:rPrDefault>${makeRPr({ sz: 21 })}</w:rPrDefault></w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
</w:styles>`;

    const extDefaults = [
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
      '<Default Extension="xml" ContentType="application/xml"/>'
    ];
    if (usedExts.has('png')) extDefaults.push('<Default Extension="png" ContentType="image/png"/>');
    if (usedExts.has('jpeg') || usedExts.has('jpg')) {
      extDefaults.push('<Default Extension="jpeg" ContentType="image/jpeg"/>');
      extDefaults.push('<Default Extension="jpg" ContentType="image/jpeg"/>');
    }
    if (usedExts.has('gif')) extDefaults.push('<Default Extension="gif" ContentType="image/gif"/>');
    if (usedExts.has('webp')) extDefaults.push('<Default Extension="webp" ContentType="image/webp"/>');

    const headerFirstOverrideXml = showBindingLine
      ? '<Override PartName="/word/headerFirst.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>'
      : '';
    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  ${extDefaults.join('')}
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>
  ${headerFirstOverrideXml}
  <Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>
</Types>`;

    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

    const headerFirstRelXml = showBindingLine
      ? '<Relationship Id="rIdHeaderFirst" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="headerFirst.xml"/>'
      : '';
    const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  <Relationship Id="rIdHeader1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/>
  ${headerFirstRelXml}
  <Relationship Id="rIdFooter1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>
  ${mediaRels.join('')}
</Relationships>`;

    const enc = new TextEncoder();
    const zipEntries = [
      { name: '[Content_Types].xml', data: enc.encode(contentTypesXml) },
      { name: '_rels/.rels', data: enc.encode(rootRelsXml) },
      { name: 'word/_rels/document.xml.rels', data: enc.encode(docRelsXml) },
      { name: 'word/styles.xml', data: enc.encode(stylesXml) },
      { name: 'word/header1.xml', data: enc.encode(headerXml) },
      ...(showBindingLine ? [{ name: 'word/headerFirst.xml', data: enc.encode(headerFirstXml) }] : []),
      { name: 'word/footer1.xml', data: enc.encode(footerXml) },
      { name: 'word/document.xml', data: enc.encode(documentXml) },
      ...mediaFiles.map(m => ({ name: m.path, data: m.bytes }))
    ];

    const zipBytes = await buildZipBlobBytes(zipEntries);
    const blob = new Blob([zipBytes], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
    const safeName = paperTitle.replace(/[\\/:*?"<>|]+/g, '_').slice(0, 60);
    const suffix = isTeacher ? '_教师解析版' : '_学生作答版';
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeName}${suffix}.docx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
    if (typeof showToast === 'function') {
      showToast(`已导出《${safeName}${suffix}.docx》（共 ${items.length} 题组 / ${EB.getTotalSubCount(items)} 小题）`, 'success');
    }
  }

  window.exportEnglishWordDoc = exportEnglishWordDoc;
})();
