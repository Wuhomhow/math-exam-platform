// ==========================================================================
// 题典网 · 零后端 URL 试卷分享与直达预览模块
// 支持：平台精选短链 (#/share/f/<id>)、自组卷 Deflate+Base64URL 自包含链接 (#/share/z.<data>)、
// 微信/教研群文案复制、SVG 扫码二维码、粘贴分享链接直达与无损只读预览
// ==========================================================================
(function () {
  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function uint8ToBase64Url(bytes) {
    let bin = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function base64UrlToUint8(b64url) {
    let b64 = String(b64url || '').replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function compressString(str) {
    const rawBytes = new TextEncoder().encode(str);
    if (typeof CompressionStream === 'function') {
      try {
        const cs = new CompressionStream('deflate-raw');
        const writer = cs.writable.getWriter();
        writer.write(rawBytes);
        writer.close();
        const buf = await new Response(cs.readable).arrayBuffer();
        const compressed = new Uint8Array(buf);
        if (compressed.length < rawBytes.length) {
          return 'z.' + uint8ToBase64Url(compressed);
        }
      } catch (_) {
        // Fallback to uncompressed token
      }
    }
    return 'u.' + uint8ToBase64Url(rawBytes);
  }

  async function decompressString(token) {
    if (!token || typeof token !== 'string') throw new Error('Invalid share token');
    if (token.startsWith('z.')) {
      const bytes = base64UrlToUint8(token.slice(2));
      if (typeof DecompressionStream !== 'function') {
        throw new Error('当前浏览器不支持解压该分享链接，请升级浏览器或使用最新版 Chrome / Edge / Safari');
      }
      const ds = new DecompressionStream('deflate-raw');
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const buf = await new Response(ds.readable).arrayBuffer();
      return new TextDecoder().decode(buf);
    }
    if (token.startsWith('u.')) {
      const bytes = base64UrlToUint8(token.slice(2));
      return new TextDecoder().decode(bytes);
    }
    throw new Error('无法识别的分享链接格式');
  }

  function getBasePageUrl() {
    if (typeof window === 'undefined' || !window.location) return '';
    return `${window.location.origin}${window.location.pathname}`;
  }

  function compactAbConfigForShare(abConfig) {
    if (!abConfig || !abConfig.sheets) return null;
    const raw = JSON.parse(JSON.stringify(abConfig));
    ['A', 'B'].forEach(sk => {
      const sh = raw.sheets[sk];
      if (!sh) return;
      (sh.parts || []).forEach(p => {
        if (!p.schemaCardHtml) delete p.schemaCardHtml;
        if (!p.researchSub) delete p.researchSub;
        (p.items || []).forEach(it => {
          ['partLabel', 'procTag', 'badge', 'researchBadge', 'stemOverrideHtml', 'figureSrc', 'figureAlt', 'strategyAnswer', 'feedbackHeadHtml', 'feedbackBodyHtml'].forEach(k => {
            if (!it[k]) delete it[k];
          });
          if (!it.workedBox) delete it.workedBox;
          if (!it.writeSpace) delete it.writeSpace;
        });
      });
    });
    return raw;
  }

  async function buildShareHash(paper, isFeatured = false) {
    if (!paper) return '';
    if (isFeatured || paper.sourceType === 'featured') {
      return `#/share/f/${encodeURIComponent(paper.id)}`;
    }
    const qIds = Array.isArray(paper.questionIds) ? paper.questionIds.filter(id => typeof id === 'string' && id) : [];
    const heights = {};
    if (paper.answerSpaceHeights && typeof paper.answerSpaceHeights === 'object') {
      qIds.forEach(id => {
        const h = paper.answerSpaceHeights[id];
        if (Number.isFinite(h) && h >= 56 && h <= 600) heights[id] = Math.round(h);
      });
    }
    const payload = {
      v: paper.paperType === 'ab_spaced' && paper.abConfig ? 2 : 1,
      t: String(paper.title || '共享组卷').trim().slice(0, 80),
      s: String(paper.subtitle || '').trim().slice(0, 100),
      g: String(paper.grade || '综合'),
      tg: Array.isArray(paper.tags) ? paper.tags.filter(t => t && t !== '平台精选').slice(0, 8) : [],
      m: (paper.paperOrderMode === 'type' || paper.paperOrderMode === 'kp') ? paper.paperOrderMode : 'added',
      skp: typeof paper.showPaperKp === 'boolean' ? (paper.showPaperKp ? 1 : 0) : (paper.paperOrderMode === 'kp' ? 1 : 0),
      c: paper.isDoubleColumn ? 1 : 0,
      q: qIds
    };
    if (paper.paperType === 'ab_spaced' && paper.abConfig) {
      payload.pt = 'ab';
      payload.ab = compactAbConfigForShare(paper.abConfig);
    }
    if (paper.subject === 'english') payload.sub = 'en';
    else if (paper.subject === 'physics') payload.sub = 'phy';
    if (Object.keys(heights).length > 0) payload.h = heights;
    const token = await compressString(JSON.stringify(payload));
    return `#/share/${token}`;
  }

  async function buildShareUrl(paper, isFeatured = false) {
    const hash = await buildShareHash(paper, isFeatured);
    return `${getBasePageUrl()}${hash}`;
  }

  function extractShareHashFromText(input) {
    const text = String(input || '').trim();
    if (!text) return '';
    const match = text.match(/#\/share\/[^\s"'<>）)】]+/);
    if (match) return match[0];
    if (/^(?:f\/|[zu]\.)[A-Za-z0-9._%-]+$/.test(text)) {
      return `#/share/${text}`;
    }
    return '';
  }

  function extractAllShareHashesFromText(input) {
    const text = String(input || '');
    if (!text.trim()) return [];
    const seen = new Set();
    const out = [];
    const pushUnique = (h) => {
      const clean = String(h || '').trim().replace(/[.,;!?，。；！？]+$/, '');
      if (!clean || seen.has(clean)) return;
      seen.add(clean);
      out.push(clean);
    };
    const matches = text.match(/#\/share\/[^\s"'<>）)】]+/g) || [];
    matches.forEach(pushUnique);
    text.split(/[\r\n]+/).forEach((line) => {
      const trimmed = line.trim();
      if (/^(?:f\/|[zu]\.)[A-Za-z0-9._%-]+$/.test(trimmed)) {
        pushUnique(`#/share/${trimmed}`);
      }
    });
    return out;
  }

  async function decodeShareHash(hashStr) {
    const extracted = extractShareHashFromText(hashStr);
    if (!extracted) return null;
    const rest = extracted.slice('#/share/'.length);

    // 1. 平台精选卷短链: #/share/f/<id>
    if (rest.startsWith('f/')) {
      const fid = decodeURIComponent(rest.slice(2));
      let featuredList = typeof window.getAllFeaturedPapers === 'function' ? window.getAllFeaturedPapers() : [];
      let found = featuredList.find(p => p.id === fid);
      if (!found && !window.__MATH_FULL_BANK_LOADED__ && typeof window.ensureFullMathBankLoaded === 'function') {
        await window.ensureFullMathBankLoaded();
        featuredList = typeof window.getAllFeaturedPapers === 'function' ? window.getAllFeaturedPapers() : [];
        found = featuredList.find(p => p.id === fid);
      }
      if (!found) {
        throw new Error('未找到对应的平台精选试卷，可能链接已失效');
      }
      if (found.paperType === 'ab_spaced' && !found.abConfig && typeof window.ensureAbSpacedDataLoaded === 'function') {
        await window.ensureAbSpacedDataLoaded();
        const hydrated = (window.AB_SPACED_CURATED_PAPERS || []).find(p => p.id === found.id);
        if (hydrated && hydrated.abConfig) {
          found.abConfig = JSON.parse(JSON.stringify(hydrated.abConfig));
        }
      }
      const isEn = found.subject === 'english';
      const isPhy = found.subject === 'physics';
      if (isEn && typeof window.ensureEnglishBankLoaded === 'function') {
        await window.ensureEnglishBankLoaded();
      } else if (isPhy && typeof window.ensurePhysicsDataLoaded === 'function') {
        await window.ensurePhysicsDataLoaded();
      } else if (!window.__MATH_FULL_BANK_LOADED__ && typeof window.ensureFullMathBankLoaded === 'function') {
        await window.ensureFullMathBankLoaded();
      }
      const mathSrc = (window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
        ? window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
        : (window.QUESTION_BANK || []);
      const idSet = isEn
        ? new Set((window.ENGLISH_QUESTION_BANK || []).map(it => it.id))
        : (isPhy ? new Set((window.PHYSICS_QUESTION_BANK || []).map(it => it.id)) : new Set(mathSrc.map(q => q.id)));
      const validIds = (found.questionIds || []).filter(id => idSet.has(id));
      return {
        id: found.id,
        subject: isEn ? 'english' : (isPhy ? 'physics' : 'math'),
        ...(found.paperType === 'ab_spaced' && found.abConfig ? {
          paperType: 'ab_spaced',
          sectionId: found.sectionId || found.abConfig.sectionId || '',
          sectionCode: found.sectionCode || found.abConfig.sectionCode || '',
          abConfig: JSON.parse(JSON.stringify(found.abConfig))
        } : {}),
        sourceType: 'featured',
        title: found.title,
        subtitle: found.subtitle || '',
        grade: found.grade || '综合',
        tags: Array.isArray(found.tags) ? found.tags.slice() : ['平台精选'],
        questionIds: validIds,
        missingCount: (found.questionIds || []).length - validIds.length,
        paperOrderMode: (found.paperOrderMode === 'type' || found.paperOrderMode === 'kp') ? found.paperOrderMode : 'added',
        showPaperKp: typeof found.showPaperKp === 'boolean' ? found.showPaperKp : (found.paperOrderMode === 'kp'),
        paperViewMode: 'student',
        isDoubleColumn: Boolean(found.isDoubleColumn),
        answerSpaceHeights: { ...(found.answerSpaceHeights || {}) },
        rawHash: extracted
      };
    }

    // 2. 自组卷压缩短链: #/share/z.<...> 或 #/share/u.<...>
    const jsonStr = await decompressString(rest);
    const data = JSON.parse(jsonStr);
    if (!data || !Array.isArray(data.q)) {
      throw new Error('分享链接内容不完整，无法解析试卷');
    }
    const isEn = data.sub === 'en';
    const isPhy = data.sub === 'phy';
    if (isEn && typeof window.ensureEnglishBankLoaded === 'function') {
      await window.ensureEnglishBankLoaded();
    } else if (isPhy && typeof window.ensurePhysicsDataLoaded === 'function') {
      await window.ensurePhysicsDataLoaded();
    } else if (!window.__MATH_FULL_BANK_LOADED__ && typeof window.ensureFullMathBankLoaded === 'function') {
      await window.ensureFullMathBankLoaded();
    }
    const mathSrc = (window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
      ? window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
      : (window.QUESTION_BANK || []);
    const idSet = isEn
      ? new Set((window.ENGLISH_QUESTION_BANK || []).map(it => it.id))
      : (isPhy ? new Set((window.PHYSICS_QUESTION_BANK || []).map(it => it.id)) : new Set(mathSrc.map(q => q.id)));
    const validIds = data.q.filter(id => typeof id === 'string' && idSet.has(id));
    if (validIds.length === 0) {
      throw new Error('分享试卷中的题目均不在当前题库中');
    }
    const cleanHeights = {};
    if (data.h && typeof data.h === 'object') {
      validIds.forEach(id => {
        const h = Number(data.h[id]);
        if (Number.isFinite(h) && h >= 56 && h <= 600) cleanHeights[id] = h;
      });
    }
    return {
      id: `shared_${Date.now().toString(36)}`,
      subject: isEn ? 'english' : (isPhy ? 'physics' : 'math'),
      ...(data.pt === 'ab' && data.ab && data.ab.sheets ? {
        paperType: 'ab_spaced',
        sectionId: String(data.ab.sectionId || ''),
        sectionCode: String(data.ab.sectionCode || ''),
        abConfig: data.ab
      } : {}),
      sourceType: 'shared',
      title: String(data.t || '好友分享的组卷').trim().slice(0, 80),
      subtitle: String(data.s || '').trim().slice(0, 100),
      grade: String(data.g || '综合'),
      tags: Array.isArray(data.tg) ? data.tg.map(x => String(x).trim()).filter(Boolean).slice(0, 8) : [],
      questionIds: validIds,
      missingCount: data.q.length - validIds.length,
      paperOrderMode: (data.m === 'type' || data.m === 'kp') ? data.m : 'added',
      showPaperKp: typeof data.skp === 'number' ? Boolean(data.skp) : (data.m === 'kp'),
      paperViewMode: 'student',
      isDoubleColumn: Boolean(data.c),
      answerSpaceHeights: cleanHeights,
      rawHash: extracted
    };
  }

  function ensureQrLibraryLoaded() {
    if (typeof window.qrcode === 'function') return Promise.resolve(true);
    const urls = [
      'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'
    ];
    return new Promise(resolve => {
      const tryLoad = (idx) => {
        if (typeof window.qrcode === 'function') return resolve(true);
        if (idx >= urls.length) return resolve(false);
        const url = urls[idx];
        const s = document.createElement('script');
        s.src = url;
        s.onload = () => resolve(typeof window.qrcode === 'function');
        s.onerror = () => tryLoad(idx + 1);
        document.head.appendChild(s);
      };
      tryLoad(0);
    });
  }

  function renderQrSvg(url) {
    if (typeof window.qrcode !== 'function') return '';
    try {
      const qr = window.qrcode(0, 'L');
      qr.addData(url);
      qr.make();
      return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    } catch (err) {
      console.warn('QR generation failed:', err);
      return '';
    }
  }

  function summarizePaperTypes(questionIds, subject = 'math') {
    if (subject === 'english') {
      const enBank = Array.isArray(window.ENGLISH_QUESTION_BANK) ? window.ENGLISH_QUESTION_BANK : [];
      const byId = new Map(enBank.map(it => [it.id, it]));
      const typeMap = new Map();
      let totalGroups = 0;
      let totalSubs = 0;
      (questionIds || []).forEach(id => {
        const it = byId.get(id);
        if (!it) { totalGroups++; return; }
        totalGroups++;
        totalSubs += Array.isArray(it.qs) ? it.qs.length : 0;
        typeMap.set(it.type, (typeMap.get(it.type) || 0) + 1);
      });
      const parts = [...typeMap.entries()].map(([t, c]) => `${t}${c}`);
      const subText = totalSubs > 0 ? `共 ${totalSubs} 小题` : '';
      return { total: totalGroups, unit: '个题组', summary: [subText, parts.join('·')].filter(Boolean).join(' / ') };
    }
    const isPhy = subject === 'physics';
    const bank = isPhy ? (window.PHYSICS_QUESTION_BANK || window.QUESTION_BANK || []) : (window.QUESTION_BANK || []);
    const byId = new Map(bank.map(q => [q.id, q]));
    const counts = { choice: 0, blank: 0, judge: 0, draw: 0, experiment: 0, calc: 0, comprehensive: 0 };
    let total = 0;
    (questionIds || []).forEach(id => {
      const q = byId.get(id);
      if (!q) return;
      total++;
      const t = typeof normalizeQuestionType === 'function' ? normalizeQuestionType(q) : (q.type || 'calc');
      if (counts[t] !== undefined) counts[t]++;
    });
    const parts = [];
    if (counts.choice) parts.push(`单选${counts.choice}`);
    if (counts.blank) parts.push(`填空${counts.blank}`);
    if (counts.judge) parts.push(`判断${counts.judge}`);
    if (counts.draw) parts.push(`作图${counts.draw}`);
    if (counts.experiment) parts.push(`实验探究${counts.experiment}`);
    if (counts.calc) parts.push(`${isPhy ? '计算' : '解答'}${counts.calc}`);
    if (counts.comprehensive) parts.push(`综合能力${counts.comprehensive}`);
    return { total, unit: '题', summary: parts.join('·') };
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      if (typeof showToast === 'function') showToast(successMsg || '已复制到剪贴板', 'success');
      return true;
    } catch (err) {
      if (typeof showToast === 'function') showToast('复制失败，请手动选中文本框复制', 'warn');
      return false;
    }
  }

  async function openShareModal(paper, isFeatured = false) {
    if (!paper) return;
    document.getElementById('paperShareModal')?.remove();

    if (paper.subject === 'english' && typeof window.ensureEnglishBankLoaded === 'function') {
      try { await window.ensureEnglishBankLoaded(); } catch (_) {}
    } else if (paper.subject === 'physics' && typeof window.ensurePhysicsDataLoaded === 'function') {
      try { await window.ensurePhysicsDataLoaded(); } catch (_) {}
    }
    const shareUrl = await buildShareUrl(paper, isFeatured);
    const { total, unit, summary } = summarizePaperTypes(paper.questionIds, paper.subject || 'math');
    const gradePrefix = paper.grade && paper.grade !== '综合' ? `${paper.grade} ` : '';
    const subTag = paper.subject === 'english' ? '[英语] ' : (paper.subject === 'physics' ? '[物理] ' : '');
    const wechatText = `【题典网组卷分享】${subTag}${gradePrefix}《${paper.title}》（共 ${total} ${unit || '题'}${summary ? `：${summary}` : ''}）\n点击链接免登录直达预览 / 课堂投屏 / 导出 Word：\n${shareUrl}`;

    const modal = document.createElement('div');
    modal.id = 'paperShareModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-lg w-full overflow-hidden">
        <div class="px-5 py-4 border-b border-black/5 flex items-center justify-between">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-8 h-8 rounded-xl bg-[#F2F7FF] text-[#0071E3] flex items-center justify-center shrink-0">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>
            </span>
            <div class="min-w-0">
              <h3 class="text-sm sm:text-base font-bold text-[#1D1D1F] truncate">分享试卷直达链接</h3>
              <p class="text-xs text-[#6E6E73] truncate">对方打开 URL 即可免登录预览、投屏、导出 Word 或存入个人组卷</p>
            </div>
          </div>
          <button type="button" class="ps-modal-close text-[#6E6E73] hover:text-[#1D1D1F] p-1 rounded-lg hover:bg-[#F5F5F7] transition text-lg leading-none">✕</button>
        </div>

        <div class="p-5 space-y-4">
          <!-- 试卷摘要 + 二维码 -->
          <div class="flex flex-col sm:flex-row items-center gap-4 p-3.5 rounded-xl bg-[#F5F5F7] border border-black/5">
            <div id="psQrBox" class="w-28 h-28 rounded-xl bg-white border border-black/10 p-2 flex items-center justify-center shrink-0 shadow-sm">
              <span class="text-xs text-[#6E6E73] text-center">生成二维码...</span>
            </div>
            <div class="min-w-0 flex-1 space-y-1.5 text-center sm:text-left">
              <div class="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                <span class="px-2 py-0.5 rounded text-xs font-semibold bg-white border border-black/10 text-[#1D1D1F]">${escapeHtml(paper.grade || '综合')}</span>
                <span class="px-2 py-0.5 rounded text-xs font-semibold bg-[#F2F7FF] text-[#0071E3] border border-[#E8F2FF]">${total} 题</span>
                ${isFeatured ? '<span class="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">精选短链</span>' : ''}
              </div>
              <div class="text-sm font-bold text-[#1D1D1F] leading-snug break-words">${escapeHtml(paper.title)}</div>
              ${summary ? `<div class="text-xs text-[#6E6E73]">${escapeHtml(summary)}</div>` : ''}
              <div class="text-xs text-[#6E6E73] pt-0.5">微信 / 教室平板扫码可直接打开预览与投屏</div>
            </div>
          </div>

          <!-- 直达链接 -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-[#1D1D1F]">直达 URL 链接</span>
              <span class="text-xs text-[#6E6E73]">${shareUrl.length} 字符 · 永久有效</span>
            </div>
            <div class="flex items-center gap-2">
              <input type="text" id="psShareUrlInput" readonly value="${escapeHtml(shareUrl)}" class="flex-1 min-w-0 px-3 py-2 rounded-lg border border-black/10 bg-[#F5F5F7] text-xs text-[#1D1D1F] font-mono focus:outline-none focus:border-[#0071E3]">
              <button type="button" id="psCopyUrlBtn" class="btn-primary px-3.5 py-2 rounded-lg text-xs font-semibold shrink-0 transition">复制链接</button>
            </div>
          </div>

          <!-- 教研群分享文案 -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-[#1D1D1F]">教研群 / 微信推荐文案</span>
              <button type="button" id="psCopyWechatBtn" class="text-xs font-semibold text-[#0071E3] hover:underline">一键复制文案</button>
            </div>
            <textarea id="psWechatTextarea" readonly rows="3" class="w-full px-3 py-2 rounded-lg border border-black/10 bg-[#F5F5F7] text-xs text-[#6E6E73] leading-relaxed resize-none focus:outline-none">${escapeHtml(wechatText)}</textarea>
          </div>
        </div>

        <div class="px-5 py-3 bg-[#F5F5F7] border-t border-black/5 flex items-center justify-between gap-2">
          <button type="button" id="psOpenPreviewTestBtn" class="text-xs font-medium text-[#0071E3] hover:underline">预览对方打开效果 &rarr;</button>
          <button type="button" class="ps-modal-close btn-secondary px-4 py-1.5 rounded-lg text-xs font-semibold">完成</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelectorAll('.ps-modal-close').forEach(btn => btn.addEventListener('click', close));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    modal.querySelector('#psShareUrlInput')?.addEventListener('click', e => e.target.select());
    modal.querySelector('#psCopyUrlBtn')?.addEventListener('click', () => copyText(shareUrl, '直达链接已复制，发给对方即可直接打开！'));
    modal.querySelector('#psCopyWechatBtn')?.addEventListener('click', () => copyText(wechatText, '教研群分享文案已复制！'));
    modal.querySelector('#psOpenPreviewTestBtn')?.addEventListener('click', () => {
      close();
      openSharedHash(shareUrl);
    });

    // Render QR Code asynchronously
    const qrBox = modal.querySelector('#psQrBox');
    if (qrBox) {
      const ok = await ensureQrLibraryLoaded();
      const svg = ok ? renderQrSvg(shareUrl) : '';
      if (svg) {
        qrBox.innerHTML = svg;
        const svgEl = qrBox.querySelector('svg');
        if (svgEl) {
          svgEl.style.width = '100%';
          svgEl.style.height = '100%';
        }
      } else {
        qrBox.innerHTML = shareUrl.length > 2600
          ? '<span class="text-xs text-[#6E6E73] text-center leading-snug">双卷支架信息丰富<br>请复制右侧链接分享</span>'
          : '<span class="text-xs text-[#6E6E73] text-center leading-snug">二维码离线暂不可用<br>请复制右侧链接</span>';
      }
    }
  }

  function openReceiveShareModal() {
    document.getElementById('receiveShareModal')?.remove();
    const modal = document.createElement('div');
    modal.id = 'receiveShareModal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 no-print';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl border border-black/10 shadow-2xl max-w-md w-full overflow-hidden">
        <div class="px-5 py-4 border-b border-black/5 flex items-center justify-between">
          <h3 class="text-sm sm:text-base font-bold text-[#1D1D1F]">打开好友分享的试卷</h3>
          <button type="button" class="ps-modal-close text-[#6E6E73] hover:text-[#1D1D1F] p-1 rounded-lg hover:bg-[#F5F5F7] transition text-lg leading-none">✕</button>
        </div>
        <form id="psReceiveForm" class="p-5 space-y-3.5">
          <p class="text-xs text-[#6E6E73] leading-relaxed">粘贴对方发来的完整分享链接或整段微信分享文案，系统将自动识别并在独立只读模式下预览（不会覆盖您当前的试题篮）。</p>
          <textarea id="psReceiveInput" rows="4" required placeholder="粘贴包含 #/share/... 的链接或分享文案..." class="w-full px-3 py-2 rounded-xl border border-black/10 text-xs focus:outline-none focus:border-[#0071E3] resize-none"></textarea>
          <div class="flex items-center justify-end gap-2 pt-1">
            <button type="button" class="ps-modal-close btn-secondary px-4 py-1.5 rounded-lg text-xs font-semibold">取消</button>
            <button type="submit" class="btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold">立即打开预览</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelectorAll('.ps-modal-close').forEach(btn => btn.addEventListener('click', close));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    const inputEl = modal.querySelector('#psReceiveInput');
    setTimeout(() => inputEl?.focus(), 30);

    modal.querySelector('#psReceiveForm')?.addEventListener('submit', async e => {
      e.preventDefault();
      const raw = (inputEl?.value || '').trim();
      const ok = await openSharedHash(raw);
      if (ok) close();
    });
  }

  async function openSharedHash(hashOrText, options = {}) {
    try {
      const decoded = await decodeShareHash(hashOrText);
      if (!decoded) {
        if (typeof showToast === 'function') showToast('未识别到有效的试卷分享链接（需包含 #/share/...）', 'warn');
        return false;
      }
      state.sharedPaperSession = decoded;
      if (!options.skipHashWrite && typeof window !== 'undefined' && window.location) {
        if (window.location.hash !== decoded.rawHash) {
          window._suppressAppHashChange = true;
          try {
            window.location.hash = decoded.rawHash;
          } finally {
            setTimeout(() => { window._suppressAppHashChange = false; }, 0);
          }
        }
      }
      if (typeof switchView === 'function') {
        switchView('paper', { keepSharedSession: true, skipHashSync: true });
      }
      if (decoded.missingCount > 0 && typeof showToast === 'function') {
        showToast(`已打开分享试卷「${decoded.title}」（${decoded.missingCount} 题已下架自动跳过）`, 'warn');
      } else if (!options.silent && typeof showToast === 'function') {
        showToast(`已打开分享试卷「${decoded.title}」（只读预览，未影响您的试题篮）`, 'success');
      }
      return true;
    } catch (err) {
      console.error('Failed to open shared paper:', err);
      if (typeof showToast === 'function') showToast(err.message || '分享链接解析失败', 'warn');
      return false;
    }
  }

  window.PaperShareModule = {
    buildShareHash,
    buildShareUrl,
    extractShareHashFromText,
    extractAllShareHashesFromText,
    decodeShareHash,
    openShareModal,
    openReceiveShareModal,
    openSharedHash
  };
})();
