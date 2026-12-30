// ==========================================================================
// 题典网 · 课堂投屏 OneNote 级数位板无限画布引擎 (Spotlight Ink Engine v2)
// 纯原生 Pointer Events + Canvas 2D 矢量引擎（零外部依赖，支持 file:// 离线）
// 核心能力：
// 1. World-Camera 无限画布（25%~300% 无级缩放、平移、适应全览、动态无限网格/点阵/横线底纹）
// 2. 数位板 200Hz+ getCoalescedEvents 高频采样、压感笔锋、笔尾橡皮擦识别
// 3. 套索圈选（移动、8向缩放、自由旋转、Alt 拖拽克隆、批量改色、删除）
// 4. 插入/收拢垂直空白空间（Insert/Remove Space）
// 5. 笔尖停顿 350ms “一笔成型”（自动规整为直线/三角形/矩形/四边形/圆）
// 6. 双模矢量橡皮擦（整笔擦除 + 局部矢量切分擦除）
// 7. 题目几何配图贴入画布、任意位置文本/公式批注、网格交点吸附与完整板书导出
// ==========================================================================
(function () {
  const COLOR_PALETTE = {
    light: {
      primary: '#1D1D1F',
      red: '#E11D48',
      blue: '#0071E3',
      green: '#15803D',
      orange: '#EA580C'
    },
    dark: {
      primary: '#F5F5F7',
      red: '#FF5C77',
      blue: '#64D2FF',
      green: '#4ADE80',
      orange: '#FBBF24'
    }
  };

  const HIGHLIGHTER_PALETTE = {
    light: {
      primary: '#FACC15',
      red: '#FB7185',
      blue: '#38BDF8',
      green: '#4ADE80',
      orange: '#FB923C'
    },
    dark: {
      primary: '#FDE047',
      red: '#FB7185',
      blue: '#38BDF8',
      green: '#4ADE80',
      orange: '#FDBA74'
    }
  };

  const COLOR_META = [
    { key: 'primary', label: '主墨色 (1)', lightHex: '#1D1D1F', darkHex: '#F5F5F7' },
    { key: 'red', label: '批注红 (2)', lightHex: '#E11D48', darkHex: '#FF5C77' },
    { key: 'blue', label: '演算蓝 (3)', lightHex: '#0071E3', darkHex: '#64D2FF' },
    { key: 'green', label: '重点绿 (4)', lightHex: '#15803D', darkHex: '#4ADE80' },
    { key: 'orange', label: '辅助橙 (5)', lightHex: '#EA580C', darkHex: '#FBBF24' }
  ];

  // Dynamic SVG cursor builder (URL-encoded, zero bare '#', offline-safe, pixel-accurate hotspots)
  const _cursorCssCache = new Map();

  function svgToCursorCss(svgMarkup, hotX, hotY, fallback = 'crosshair') {
    const encoded = encodeURIComponent(svgMarkup).replace(/'/g, '%27');
    return `url("data:image/svg+xml,${encoded}") ${hotX} ${hotY}, ${fallback}`;
  }

  function buildPenCursorCss(colorHex, widthPx = 3.8) {
    const safeColor = (typeof colorHex === 'string' && colorHex.trim()) ? colorHex.trim() : '#E11D48';
    const tipR = widthPx <= 2.6 ? 1.15 : (widthPx <= 4.8 ? 1.45 : 1.85);
    const cacheKey = `pen::${safeColor}::${tipR}`;
    if (_cursorCssCache.has(cacheKey)) return _cursorCssCache.get(cacheKey);
    const outline = 'M3 25 L5.8 17.6 L19.6 3.8 A3.25 3.25 0 0 1 24.2 8.4 L10.4 22.2 Z';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">`
      + `<path d="${outline}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`
      + `<path d="M5.8 17.6 L17.6 5.8 L19.9 8.1 L8.1 19.9 Z" fill="#F8FAFC"/>`
      + `<path d="M8.1 19.9 L19.9 8.1 L22.2 10.4 L10.4 22.2 Z" fill="#CBD5E1"/>`
      + `<path d="M17.6 5.8 L19.6 3.8 A3.25 3.25 0 0 1 24.2 8.4 L22.2 10.4 Z" fill="${safeColor}"/>`
      + `<path d="M3 25 L5.8 17.6 L10.4 22.2 Z" fill="${safeColor}"/>`
      + `<path d="M5.8 17.6 L10.4 22.2 M17.6 5.8 L22.2 10.4" fill="none" stroke="#1D1D1F" stroke-width="1.1" stroke-linecap="round"/>`
      + `<path d="${outline}" fill="none" stroke="#1D1D1F" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round"/>`
      + `<circle cx="3" cy="25" r="${tipR}" fill="${safeColor}" stroke="#FFFFFF" stroke-width="0.9"/>`
      + `</svg>`;
    const css = svgToCursorCss(svg, 3, 25, 'crosshair');
    _cursorCssCache.set(cacheKey, css);
    return css;
  }

  function buildHighlighterCursorCss(hlHex, widthPx = 3.8) {
    const safeColor = (typeof hlHex === 'string' && hlHex.trim()) ? hlHex.trim() : '#FACC15';
    const bandH = Math.max(10, Math.min(20, Math.round((widthPx || 3.8) * 3.8)));
    const cacheKey = `hl::${safeColor}::${bandH}`;
    if (_cursorCssCache.has(cacheKey)) return _cursorCssCache.get(cacheKey);
    const yTop = Math.max(2, Math.round(19 - bandH * 0.5));
    const outline = 'M6.2 21.2 L9.4 15.2 L19.8 4.8 A3.3 3.3 0 0 1 24.4 9.4 L14 19.8 L8 22.8 Z';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">`
      + `<rect x="3" y="${yTop}" width="4" height="${bandH}" rx="1.2" fill="${safeColor}" fill-opacity="0.62" stroke="#1D1D1F" stroke-width="1"/>`
      + `<path d="${outline}" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>`
      + `<path d="M9.4 15.2 L18.6 6 L20.9 8.3 L11.7 17.5 Z" fill="#F8FAFC"/>`
      + `<path d="M11.7 17.5 L20.9 8.3 L23.2 10.6 L14 19.8 Z" fill="#CBD5E1"/>`
      + `<path d="M13.8 10.8 L16.5 8.1 L21.1 12.7 L18.4 15.4 Z" fill="${safeColor}"/>`
      + `<path d="M18.6 6 L19.8 4.8 A3.3 3.3 0 0 1 24.4 9.4 L23.2 10.6 Z" fill="#64748B"/>`
      + `<path d="M6.2 21.2 L9.4 15.2 L14 19.8 L8 22.8 Z" fill="${safeColor}"/>`
      + `<path d="${outline}" fill="none" stroke="#1D1D1F" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>`
      + `</svg>`;
    const css = svgToCursorCss(svg, 5, 19, 'crosshair');
    _cursorCssCache.set(cacheKey, css);
    return css;
  }

  function buildEraserCursorCss(eraserMode = 'stroke', partialRadius = 20) {
    const mode = eraserMode === 'partial' ? 'partial' : 'stroke';
    const r = mode === 'partial' ? Math.max(6, Math.min(34, Math.round(partialRadius || 20))) : 0;
    const cacheKey = `eraser::${mode}::${r}`;
    if (_cursorCssCache.has(cacheKey)) return _cursorCssCache.get(cacheKey);
    let css = '';
    if (mode === 'partial') {
      const size = Math.min(76, Math.max(28, r * 2 + 8));
      const c = Math.round(size * 0.5);
      const drawR = Math.min(c - 2, r);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">`
        + `<circle cx="${c}" cy="${c}" r="${drawR}" fill="#E11D48" fill-opacity="0.10" stroke="#FFFFFF" stroke-width="2.4" stroke-opacity="0.9"/>`
        + `<circle cx="${c}" cy="${c}" r="${drawR}" fill="none" stroke="#1D1D1F" stroke-width="1.35"/>`
        + `<circle cx="${c}" cy="${c}" r="1.5" fill="#E11D48"/>`
        + `</svg>`;
      css = svgToCursorCss(svg, c, c, 'crosshair');
    } else {
      const outline = 'M3.2 19.2 L15.8 6.6 L21.4 12.2 L8.8 24.8 Z';
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">`
        + `<path d="${outline}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`
        + `<path d="M8.9 13.5 L15.8 6.6 L18.6 9.4 L11.7 16.3 Z" fill="#F8FAFC"/>`
        + `<path d="M11.7 16.3 L18.6 9.4 L21.4 12.2 L14.5 19.1 Z" fill="#E2E8F0"/>`
        + `<path d="M3.2 19.2 L8.9 13.5 L14.5 19.1 L8.8 24.8 Z" fill="#FB7185"/>`
        + `<path d="M8.9 13.5 L14.5 19.1" fill="none" stroke="#1D1D1F" stroke-width="1.15" stroke-linecap="round"/>`
        + `<path d="${outline}" fill="none" stroke="#1D1D1F" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round"/>`
        + `<circle cx="8" cy="20" r="1.35" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="0.9"/>`
        + `</svg>`;
      css = svgToCursorCss(svg, 8, 20, 'pointer');
    }
    _cursorCssCache.set(cacheKey, css);
    return css;
  }

  function buildLassoCursorCss() {
    const cacheKey = 'lasso';
    if (_cursorCssCache.has(cacheKey)) return _cursorCssCache.get(cacheKey);
    const arrow = 'M4 4 L4 14.4 L7.2 11.7 L11.4 11.1 Z';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">`
      + `<ellipse cx="16.5" cy="17.8" rx="7" ry="5.5" fill="none" stroke="#FFFFFF" stroke-width="3"/>`
      + `<ellipse cx="16.5" cy="17.8" rx="7" ry="5.5" fill="none" stroke="#0071E3" stroke-width="1.6" stroke-dasharray="3.2 2.2"/>`
      + `<path d="${arrow}" fill="#1D1D1F" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke fill"/>`
      + `</svg>`;
    const css = svgToCursorCss(svg, 4, 4, 'crosshair');
    _cursorCssCache.set(cacheKey, css);
    return css;
  }

  function buildShapeCursorCss(colorHex) {
    const safeColor = (typeof colorHex === 'string' && colorHex.trim()) ? colorHex.trim() : '#E11D48';
    const cacheKey = `shape::${safeColor}`;
    if (_cursorCssCache.has(cacheKey)) return _cursorCssCache.get(cacheKey);
    const ticks = 'M14 2.5 V8.5 M14 19.5 V25.5 M2.5 14 H8.5 M19.5 14 H25.5';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">`
      + `<path d="${ticks}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>`
      + `<path d="${ticks}" fill="none" stroke="#1D1D1F" stroke-width="1.25" stroke-linecap="round"/>`
      + `<circle cx="14" cy="14" r="1.8" fill="${safeColor}" stroke="#FFFFFF" stroke-width="0.9"/>`
      + `</svg>`;
    const css = svgToCursorCss(svg, 14, 14, 'crosshair');
    _cursorCssCache.set(cacheKey, css);
    return css;
  }

  function resolveToolCursorCss(tool, cfg) {
    if (!tool || tool === 'cursor' || tool === 'hand' || tool === 'laser' || tool === 'space' || tool === 'text') {
      return '';
    }
    const theme = (cfg && cfg.theme === 'dark') ? 'dark' : 'light';
    const colorKey = (cfg && cfg.colorKey) ? cfg.colorKey : 'red';
    if (tool === 'pen') {
      return buildPenCursorCss(resolveColor(colorKey, theme, false), cfg && cfg.width);
    }
    if (tool === 'highlighter') {
      const hlKey = (cfg && cfg.hlColorKey) ? cfg.hlColorKey : colorKey;
      const hlW = (cfg && cfg.hlWidth) ? cfg.hlWidth : (cfg && cfg.width);
      return buildHighlighterCursorCss(resolveColor(hlKey, theme, true), hlW);
    }
    if (tool === 'eraser') {
      const erR = (ERASER_SIZES[(cfg && cfg.eraserSizeIdx) || 1] || ERASER_SIZES[1]).radius;
      return buildEraserCursorCss(cfg && cfg.eraserMode, erR);
    }
    if (tool === 'lasso') {
      return buildLassoCursorCss();
    }
    if (SHAPE_TOOLS.includes(tool)) {
      return buildShapeCursorCss(resolveColor(colorKey, theme, false));
    }
    return '';
  }

  function getLassoHandleCursor(handleInfo, altKey) {
    if (!handleInfo) return buildLassoCursorCss();
    if (handleInfo.type === 'rotate') return 'grab';
    if (handleInfo.type === 'move') return altKey ? 'copy' : 'move';
    if (handleInfo.type === 'scale') {
      const hd = handleInfo.handle;
      if (hd === 'nw' || hd === 'se') return 'nwse-resize';
      if (hd === 'ne' || hd === 'sw') return 'nesw-resize';
      if (hd === 'n' || hd === 's') return 'ns-resize';
      if (hd === 'e' || hd === 'w') return 'ew-resize';
    }
    return buildLassoCursorCss();
  }

  const WIDTH_PRESETS = [
    { id: 'thin', label: '细', width: 2.2 },
    { id: 'medium', label: '中', width: 3.8 },
    { id: 'thick', label: '粗', width: 6.4 }
  ];

  const ERASER_SIZES = [
    { id: 'sm', label: '小', radius: 10 },
    { id: 'md', label: '中', radius: 20 },
    { id: 'lg', label: '大', radius: 34 }
  ];

  const SHAPE_TOOLS = ['line', 'dashed', 'arrow', 'rect', 'circle', 'axes', 'perp', 'angle_arc', 'tick_mark'];
  const GRID_STEP = 28;
  const MAX_HISTORY = 70;
  const MIN_ZOOM = 0.25;
  const MAX_ZOOM = 3.0;

  let _strokeIdSeq = 1;
  function nextStrokeId() {
    return `el_${_strokeIdSeq++}`;
  }

  // Image cache for pinned question diagrams on canvas (supports file:// offline & untainted Base64 upgrade)
  const _imgCache = new Map();
  const _processedImgCache = new Map();
  const _base64LoadTriggered = { math: false, physics: false, english: false };

  function lookupOfflineBase64(rawSrc) {
    if (!rawSrc || rawSrc.startsWith('data:')) return rawSrc || null;
    const map = (typeof window !== 'undefined' && window.IMAGE_BASE64_MAP) ? window.IMAGE_BASE64_MAP : null;
    if (!map) return null;
    const cleanKey = rawSrc.replace(/^\.?\//, '').split('?')[0].split('#')[0];
    let decodedKey = cleanKey;
    try { decodedKey = decodeURIComponent(cleanKey); } catch (_) {}
    const baseName = decodedKey.split('/').pop();
    return map[cleanKey] || map[decodedKey] || map[rawSrc]
      || (baseName ? (map[`assets/images/${baseName}`] || map[`assets/images/physics/${baseName}`]) : null)
      || null;
  }

  function triggerOfflineBase64Upgrade(onReadyCb, rawSrc) {
    const isFileProto = typeof location !== 'undefined' && location.protocol === 'file:';
    if (!isFileProto || typeof window === 'undefined') return;
    const normSrc = String(rawSrc || '').toLowerCase();
    const wantPhy = normSrc.includes('/physics/') || normSrc.includes('phy_') || (typeof window.isPhysicsSubject === 'function' && window.isPhysicsSubject());
    const wantEn = normSrc.includes('_en_') || normSrc.includes('paper_dg_') || (typeof window.isEnglishSubject === 'function' && window.isEnglishSubject());

    const tasks = [];
    if (!_base64LoadTriggered.math) {
      _base64LoadTriggered.math = true;
      tasks.push(
        Promise.resolve()
          .then(() => typeof window.ensureDocxExportLoaded === 'function' ? window.ensureDocxExportLoaded() : null)
          .then(() => typeof window.ensureImageBase64Loaded === 'function' ? window.ensureImageBase64Loaded() : null)
      );
    }
    if (wantPhy && !_base64LoadTriggered.physics && typeof window.ensurePhysicsImageBase64Loaded === 'function') {
      _base64LoadTriggered.physics = true;
      tasks.push(Promise.resolve().then(() => window.ensurePhysicsImageBase64Loaded()));
    }
    if (wantEn && !_base64LoadTriggered.english && typeof window.ensureEnglishImageBase64Loaded === 'function') {
      _base64LoadTriggered.english = true;
      tasks.push(Promise.resolve().then(() => window.ensureEnglishImageBase64Loaded()));
    }
    if (!tasks.length) return;

    Promise.all(tasks)
      .then(() => {
        // Clear cached file:// images so next draw upgrades to untainted data: URLs
        _imgCache.clear();
        _processedImgCache.clear();
        if (typeof onReadyCb === 'function') onReadyCb();
      })
      .catch(() => {});
  }

  function isExternalCrossOriginUrl(src) {
    if (!src || src.startsWith('data:') || src.startsWith('blob:')) return false;
    if (typeof location === 'undefined' || location.protocol === 'file:') return false;
    if (!/^https?:\/\//i.test(src)) return false;
    try {
      const u = new URL(src, location.href);
      return u.origin !== location.origin;
    } catch (_) {
      return false;
    }
  }

  function getLoadedImage(src, onLoadCb) {
    if (!src) return null;
    const dataUrl = lookupOfflineBase64(src);
    const effectiveSrc = dataUrl || src;

    // On file:// protocol, kick off background Base64 map load for untainted pixel processing & screenshots
    if (!dataUrl) {
      triggerOfflineBase64Upgrade(onLoadCb, src);
    }

    const cached = _imgCache.get(effectiveSrc);
    if (cached) {
      if (cached.complete && cached.naturalWidth > 0) return cached;
      if (onLoadCb) cached.addEventListener('load', onLoadCb, { once: true });
      return null;
    }
    const img = new Image();
    // CRITICAL: Never set crossOrigin='anonymous' on file:// or local relative paths (causes CORS load failure!)
    if (isExternalCrossOriginUrl(effectiveSrc)) {
      img.crossOrigin = 'anonymous';
    }
    if (onLoadCb) img.addEventListener('load', onLoadCb, { once: true });
    img.src = effectiveSrc;
    _imgCache.set(effectiveSrc, img);
    return img.complete && img.naturalWidth > 0 ? img : null;
  }

  function invalidateImageCache() {
    _imgCache.clear();
    _processedImgCache.clear();
  }

  function resolveImageBlendMode(blendMode, theme) {
    if (blendMode === 'normal' || blendMode === 'transparent' || blendMode === 'invert') {
      return blendMode;
    }
    // 'auto' (default): 原图 on light whiteboard, 黑板反色去白底 on dark blackboard
    return theme === 'dark' ? 'invert' : 'normal';
  }

  function getProcessedImageCanvas(img, src, effectiveMode) {
    if (!img || effectiveMode === 'normal') return { source: img, fallbackComposite: false };
    const key = `${src}::${effectiveMode}::${img.src && img.src.startsWith('data:') ? 'b64' : 'raw'}`;
    if (_processedImgCache.has(key)) return _processedImgCache.get(key);
    try {
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      if (!w || !h || typeof document === 'undefined') return { source: img, fallbackComposite: false };
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      octx.drawImage(img, 0, 0, w, h);
      const imgData = octx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const isInvert = effectiveMode === 'invert';

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
        if (a === 0) continue;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        if (lum >= 242) {
          data[i + 3] = 0;
        } else if (lum > 205) {
          const keep = (242 - lum) / (242 - 205);
          data[i + 3] = Math.round(a * keep);
        }
        if (isInvert && data[i + 3] > 0) {
          data[i] = Math.min(255, Math.round((255 - r) * 1.08));
          data[i + 1] = Math.min(255, Math.round((255 - g) * 1.08));
          data[i + 2] = Math.min(255, Math.round((255 - b) * 1.08));
        }
      }
      octx.putImageData(imgData, 0, 0);
      const res = { source: off, fallbackComposite: false };
      _processedImgCache.set(key, res);
      return res;
    } catch (_) {
      // Zero-wait untainted fallback on file:// before Base64 chunk finishes loading
      return { source: img, fallbackComposite: true };
    }
  }

  function resolveColor(colorKey, theme, isHighlighter) {
    const t = theme === 'dark' ? 'dark' : 'light';
    const map = isHighlighter ? HIGHLIGHTER_PALETTE[t] : COLOR_PALETTE[t];
    return map[colorKey] || (colorKey && colorKey.startsWith('#') ? colorKey : map.primary);
  }

  // Convert lightweight inline LaTeX ($...$) to crisp Unicode math for canvas rendering
  function formatInlineMathForCanvas(raw) {
    if (!raw) return '';
    return String(raw).replace(/\$([^$]+)\$/g, (_, expr) => {
      let s = expr;
      const reps = [
        [/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)'],
        [/\\sqrt\{([^}]+)\}/g, '√($1)'],
        [/\\triangle/g, '△'], [/\\Delta/g, 'Δ'], [/\\angle/g, '∠'],
        [/\\perp/g, '⊥'], [/\\parallel/g, '∥'], [/\\cong/g, '≌'], [/\\sim/g, '∽'],
        [/\\because/g, '∵'], [/\\therefore/g, '∴'], [/\\pi/g, 'π'],
        [/\\alpha/g, 'α'], [/\\beta/g, 'β'], [/\\gamma/g, 'γ'], [/\\theta/g, 'θ'],
        [/\\le/g, '≤'], [/\\ge/g, '≥'], [/\\neq/g, '≠'], [/\\approx/g, '≈'],
        [/\\pm/g, '±'], [/\\times/g, '×'], [/\\div/g, '÷'], [/\\cdot/g, '·'],
        [/\\infty/g, '∞'], [/\\circ/g, '°'], [/\\degree/g, '°'],
        [/\^2\b/g, '²'], [/\^3\b/g, '³'], [/\^0\b/g, '⁰'], [/\^1\b/g, '¹'],
        [/\^\{2\}/g, '²'], [/\^\{3\}/g, '³'], [/\^\{-1\}/g, '⁻¹'],
        [/_0\b/g, '₀'], [/_1\b/g, '₁'], [/_2\b/g, '₂'], [/_3\b/g, '₃'],
        [/\\left|\\right/g, ''], [/\\text\{([^}]+)\}/g, '$1']
      ];
      for (const [re, to] of reps) s = s.replace(re, to);
      return s.replace(/[{}]/g, '').trim();
    });
  }

  function distToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  function snapEndpoint(x1, y1, x2, y2, stepDeg) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1) return { x: x2, y: y2 };
    const rad = Math.atan2(dy, dx);
    const step = (stepDeg * Math.PI) / 180;
    const snapped = Math.round(rad / step) * step;
    return {
      x: x1 + Math.cos(snapped) * len,
      y: y1 + Math.sin(snapped) * len
    };
  }

  function pointInPolygon(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x, yi = poly[i].y;
      const xj = poly[j].x, yj = poly[j].y;
      const intersect = ((yi > py) !== (yj > py)) &&
        (px < ((xj - xi) * (py - yi)) / ((yj - yi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function rdpSimplify(points, epsilon) {
    if (points.length <= 2) return points.slice();
    let maxDist = 0;
    let index = 0;
    const first = points[0];
    const last = points[points.length - 1];
    for (let i = 1; i < points.length - 1; i++) {
      const d = distToSegment(points[i].x, points[i].y, first.x, first.y, last.x, last.y);
      if (d > maxDist) {
        maxDist = d;
        index = i;
      }
    }
    if (maxDist > epsilon) {
      const left = rdpSimplify(points.slice(0, index + 1), epsilon);
      const right = rdpSimplify(points.slice(index), epsilon);
      return left.slice(0, -1).concat(right);
    }
    return [first, last];
  }

  // Hold-to-Shape recognition (Ink-to-Shape on 350ms stylus pause)
  function recognizeInkShape(stroke, unitScale) {
    const pts = (stroke.points || []).map(p => ({ x: p.x * unitScale, y: p.y * unitScale }));
    if (pts.length < 6) return null;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    let totalLen = 0;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i].x < minX) minX = pts[i].x;
      if (pts[i].y < minY) minY = pts[i].y;
      if (pts[i].x > maxX) maxX = pts[i].x;
      if (pts[i].y > maxY) maxY = pts[i].y;
      if (i > 0) totalLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    }
    const bw = maxX - minX;
    const bh = maxY - minY;
    const diag = Math.hypot(bw, bh);
    if (diag < 28) return null;

    const first = pts[0];
    const last = pts[pts.length - 1];
    const endDist = Math.hypot(last.x - first.x, last.y - first.y);

    // 1. Straight line check (rejects curved parentheses '(' / ')' via tight deviation & one-sided arc bow check)
    if (endDist > 30 && totalLen / endDist < 1.075) {
      let maxDev = 0;
      let posSide = 0;
      let negSide = 0;
      const cdx = last.x - first.x;
      const cdy = last.y - first.y;
      const cLen = Math.max(1, endDist);
      for (let i = 1; i < pts.length - 1; i++) {
        const p = pts[i];
        const d = distToSegment(p.x, p.y, first.x, first.y, last.x, last.y);
        if (d > maxDev) maxDev = d;
        const signed = ((p.x - first.x) * cdy - (p.y - first.y) * cdx) / cLen;
        if (signed > 1.2) posSide++;
        else if (signed < -1.2) negSide++;
      }
      const sideTotal = posSide + negSide;
      const oneSidedRatio = sideTotal >= 4 ? Math.max(posSide, negSide) / sideTotal : 0;
      const isCurvedBracket = oneSidedRatio > 0.82 && maxDev > Math.max(3.6, endDist * 0.042);
      if (!isCurvedBracket && maxDev < Math.min(13, Math.max(3.6, endDist * 0.055))) {
        // Gentle horizontal/vertical snap within 5 degrees
        let x2 = last.x, y2 = last.y;
        const deg = Math.abs((Math.atan2(y2 - first.y, x2 - first.x) * 180) / Math.PI);
        if (deg < 5 || Math.abs(deg - 180) < 5) y2 = first.y;
        else if (Math.abs(deg - 90) < 5) x2 = first.x;
        return {
          label: '直线',
          element: Object.assign(
            {
              id: stroke.id,
              kind: 'line',
              colorKey: stroke.colorKey,
              width: stroke.width,
              x1: first.x / unitScale,
              y1: first.y / unitScale,
              x2: x2 / unitScale,
              y2: y2 / unitScale
            },
            Number.isFinite(stroke.t) ? { t: stroke.t } : {}
          )
        };
      }
    }

    // 2. Closed loop -> Circle (no center dot!) / Ellipse / Sharp-cornered Triangle / Rectangle / Quadrilateral
    if (endDist < Math.max(34, diag * 0.34) && totalLen > diag * 1.85) {
      let cx = 0, cy = 0;
      for (const p of pts) { cx += p.x; cy += p.y; }
      cx /= pts.length;
      cy /= pts.length;

      let rSum = 0;
      const radii = pts.map(p => {
        const r = Math.hypot(p.x - cx, p.y - cy);
        rSum += r;
        return r;
      });
      const rMean = rSum / pts.length;
      let variance = 0;
      for (const r of radii) variance += (r - rMean) * (r - rMean);
      const cv = Math.sqrt(variance / pts.length) / Math.max(1, rMean);
      const aspect = Math.min(bw, bh) / Math.max(1, Math.max(bw, bh));

      if (cv < 0.16 && aspect > 0.74) {
        return {
          label: '圆',
          element: Object.assign(
            {
              id: stroke.id,
              kind: 'circle',
              showCenterDot: false,
              colorKey: stroke.colorKey,
              width: stroke.width,
              x1: cx / unitScale,
              y1: cy / unitScale,
              x2: (cx + rMean) / unitScale,
              y2: cy / unitScale
            },
            Number.isFinite(stroke.t) ? { t: stroke.t } : {}
          )
        };
      }

      // Check smooth axis-aligned / oval Ellipse before polygon simplification so circling multi-word phrases stays an oval!
      const boxCx = (minX + maxX) * 0.5;
      const boxCy = (minY + maxY) * 0.5;
      const rx = Math.max(6, bw * 0.5);
      const ry = Math.max(6, bh * 0.5);
      if (aspect >= 0.20 && aspect <= 0.78) {
        let eSum = 0;
        const normRadii = pts.map(p => {
          const nr = Math.hypot((p.x - boxCx) / rx, (p.y - boxCy) / ry);
          eSum += nr;
          return nr;
        });
        const eMean = eSum / pts.length;
        let eVar = 0;
        for (const nr of normRadii) eVar += (nr - eMean) * (nr - eMean);
        const ellipseCv = Math.sqrt(eVar / pts.length) / Math.max(0.2, eMean);
        if (ellipseCv < 0.165) {
          return {
            label: '椭圆',
            element: Object.assign(
              {
                id: stroke.id,
                kind: 'ellipse',
                colorKey: stroke.colorKey,
                width: stroke.width,
                x1: minX / unitScale,
                y1: minY / unitScale,
                x2: maxX / unitScale,
                y2: maxY / unitScale
              },
              Number.isFinite(stroke.t) ? { t: stroke.t } : {}
            )
          };
        }
      }

      // Polygon corner simplification (RDP) — require genuine sharp corners so smooth loops never turn into triangles!
      const simplified = rdpSimplify(pts, Math.max(11, diag * 0.088));
      const verts = simplified.slice();
      if (verts.length >= 2 && Math.hypot(verts[0].x - verts[verts.length - 1].x, verts[0].y - verts[verts.length - 1].y) < Math.max(24, diag * 0.2)) {
        verts.pop();
      }
      const hasDistinctCorners = (vList) => {
        for (let i = 0; i < vList.length; i++) {
          const prev = vList[(i + vList.length - 1) % vList.length];
          const cur = vList[i];
          const next = vList[(i + 1) % vList.length];
          const ax = cur.x - prev.x, ay = cur.y - prev.y;
          const bx = next.x - cur.x, by = next.y - cur.y;
          const la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
          if (la < 12 || lb < 12) return false;
          const cosTurn = (ax * bx + ay * by) / (la * lb);
          if (cosTurn > 0.80) return false;
        }
        return true;
      };

      if (verts.length === 3 && hasDistinctCorners(verts)) {
        return {
          label: '三角形',
          element: Object.assign(
            {
              id: stroke.id,
              kind: 'polygon',
              colorKey: stroke.colorKey,
              width: stroke.width,
              points: verts.map(v => ({ x: v.x / unitScale, y: v.y / unitScale }))
            },
            Number.isFinite(stroke.t) ? { t: stroke.t } : {}
          )
        };
      }

      if (verts.length === 4 && hasDistinctCorners(verts)) {
        // Check if axis-aligned rectangle
        let rightAngles = 0;
        for (let i = 0; i < 4; i++) {
          const prev = verts[(i + 3) % 4];
          const cur = verts[i];
          const next = verts[(i + 1) % 4];
          const v1x = prev.x - cur.x, v1y = prev.y - cur.y;
          const v2x = next.x - cur.x, v2y = next.y - cur.y;
          const dot = v1x * v2x + v1y * v2y;
          const denom = Math.max(1, Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y));
          if (Math.abs(dot / denom) < 0.28) rightAngles++;
        }
        if (rightAngles >= 3) {
          return {
            label: '矩形',
            element: Object.assign(
              {
                id: stroke.id,
                kind: 'rect',
                colorKey: stroke.colorKey,
                width: stroke.width,
                x1: minX / unitScale,
                y1: minY / unitScale,
                x2: maxX / unitScale,
                y2: maxY / unitScale
              },
              Number.isFinite(stroke.t) ? { t: stroke.t } : {}
            )
          };
        }
        return {
          label: '四边形',
          element: Object.assign(
            {
              id: stroke.id,
              kind: 'polygon',
              colorKey: stroke.colorKey,
              width: stroke.width,
              points: verts.map(v => ({ x: v.x / unitScale, y: v.y / unitScale }))
            },
            Number.isFinite(stroke.t) ? { t: stroke.t } : {}
          )
        };
      }
    }

    return null;
  }

  // ========================================================================
  // 纯前端安全数学表达式解析器（零 eval / Function，支持隐式乘法、乘方、内置函数与动态参数）
  // ========================================================================
  const MATH_BUILTINS = {
    abs: Math.abs,
    sqrt: Math.sqrt,
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    ln: Math.log,
    log: (v) => (Math.log10 ? Math.log10(v) : Math.log(v) / Math.LN10),
    floor: Math.floor,
    ceil: Math.ceil,
    round: Math.round
  };
  const PARAM_SORT_ORDER = ['k', 'a', 'b', 'c', 'm', 'n', 'p', 'q', 'h', 'd', 'r', 't'];

  function normalizeMathExprInput(raw) {
    let s = String(raw || '').trim();
    if (!s) return '';
    s = s.replace(/^(?:[yfgh]\s*(?:\(\s*x\s*\))?)\s*[:=]\s*/i, '');
    s = s
      .replace(/[−﹣－]/g, '-')
      .replace(/[＋]/g, '+')
      .replace(/[×·]/g, '*')
      .replace(/[÷／]/g, '/')
      .replace(/[（]/g, '(')
      .replace(/[）]/g, ')')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/π/g, 'pi')
      .replace(/√\s*\(/g, 'sqrt(')
      .replace(/√\s*([a-zA-Z0-9.]+)/g, 'sqrt($1)');
    // Support |...| absolute value bars (handles nested/sequential bars iteratively)
    let prev = '';
    while (s !== prev && /\|[^|]+\|/.test(s)) {
      prev = s;
      s = s.replace(/\|([^|]+)\|/g, 'abs($1)');
    }
    return s.trim();
  }

  function tokenizeMathExpr(raw) {
    const s = normalizeMathExprInput(raw);
    if (!s) return [];
    const rawTokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9.]/.test(ch)) {
        let j = i;
        while (j < s.length && /[0-9.]/.test(s[j])) j++;
        const num = parseFloat(s.slice(i, j));
        if (!Number.isFinite(num)) return null;
        rawTokens.push({ type: 'num', value: num });
        i = j;
        continue;
      }
      if (/[a-zA-Z]/.test(ch)) {
        let j = i;
        while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
        const word = s.slice(i, j);
        const lower = word.toLowerCase();
        if (MATH_BUILTINS[lower]) {
          rawTokens.push({ type: 'fn', value: lower });
        } else if (lower === 'pi') {
          rawTokens.push({ type: 'num', value: Math.PI });
        } else if (lower === 'e') {
          rawTokens.push({ type: 'num', value: Math.E });
        } else {
          for (let k = 0; k < word.length; k++) {
            rawTokens.push({ type: 'id', value: word[k].toLowerCase() });
          }
        }
        i = j;
        continue;
      }
      if ('+-*/^()'.includes(ch)) {
        rawTokens.push({ type: ch === '(' || ch === ')' ? ch : 'op', value: ch });
        i++;
        continue;
      }
      return null;
    }
    const tokens = [];
    for (let k = 0; k < rawTokens.length; k++) {
      const cur = rawTokens[k];
      if (tokens.length > 0) {
        const prev = tokens[tokens.length - 1];
        const prevIsVal = prev.type === 'num' || prev.type === 'id' || prev.type === ')';
        const curStartsVal = cur.type === 'num' || cur.type === 'id' || cur.type === 'fn' || cur.type === '(';
        if (prevIsVal && curStartsVal) {
          tokens.push({ type: 'op', value: '*' });
        }
      }
      tokens.push(cur);
    }
    return tokens;
  }

  function compileMathExpression(raw) {
    const normalized = normalizeMathExprInput(raw);
    if (!normalized) return { ok: false, normalized: '', params: [], evalAt: () => NaN };
    const tokens = tokenizeMathExpr(normalized);
    if (!tokens || tokens.length === 0) return { ok: false, normalized, params: [], evalAt: () => NaN };

    let pos = 0;
    const paramSet = new Set();
    const peek = () => tokens[pos] || null;
    const consume = () => tokens[pos++];

    function parseExpr() {
      let left = parseTerm();
      while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const right = parseTerm();
        left = { type: 'bin', op, left, right };
      }
      return left;
    }

    function parseTerm() {
      let left = parseUnary();
      while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/')) {
        const op = consume().value;
        const right = parseUnary();
        left = { type: 'bin', op, left, right };
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const arg = parseUnary();
        return op === '-' ? { type: 'neg', arg } : arg;
      }
      return parsePower();
    }

    function parsePower() {
      const base = parsePrimary();
      if (peek() && peek().type === 'op' && peek().value === '^') {
        consume();
        const exp = parseUnary();
        return { type: 'bin', op: '^', left: base, right: exp };
      }
      return base;
    }

    function parsePrimary() {
      const tk = peek();
      if (!tk) throw new Error('Unexpected EOF');
      if (tk.type === 'num') { consume(); return { type: 'num', value: tk.value }; }
      if (tk.type === 'id') {
        consume();
        if (tk.value !== 'x') paramSet.add(tk.value);
        return { type: 'id', name: tk.value };
      }
      if (tk.type === 'fn') {
        consume();
        if (!peek() || peek().type !== '(') throw new Error('Expected (');
        consume();
        const arg = parseExpr();
        if (!peek() || peek().type !== ')') throw new Error('Expected )');
        consume();
        return { type: 'call', fn: MATH_BUILTINS[tk.value], arg };
      }
      if (tk.type === '(') {
        consume();
        const inner = parseExpr();
        if (!peek() || peek().type !== ')') throw new Error('Expected )');
        consume();
        return inner;
      }
      throw new Error('Unexpected token');
    }

    let ast = null;
    try {
      ast = parseExpr();
      if (pos !== tokens.length) return { ok: false, normalized, params: [], evalAt: () => NaN };
    } catch (_) {
      return { ok: false, normalized, params: [], evalAt: () => NaN };
    }

    function evalNode(node, x, params) {
      switch (node.type) {
        case 'num': return node.value;
        case 'id': return node.name === 'x' ? x : (params && typeof params[node.name] === 'number' ? params[node.name] : 1);
        case 'neg': return -evalNode(node.arg, x, params);
        case 'call': return node.fn(evalNode(node.arg, x, params));
        case 'bin': {
          const a = evalNode(node.left, x, params);
          const b = evalNode(node.right, x, params);
          if (node.op === '+') return a + b;
          if (node.op === '-') return a - b;
          if (node.op === '*') return a * b;
          if (node.op === '/') return Math.abs(b) < 1e-12 ? NaN : a / b;
          if (node.op === '^') return Math.pow(a, b);
          return NaN;
        }
        default: return NaN;
      }
    }

    const sortedParams = Array.from(paramSet).sort((a, b) => {
      const ia = PARAM_SORT_ORDER.indexOf(a);
      const ib = PARAM_SORT_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });

    return {
      ok: true,
      normalized,
      params: sortedParams,
      evalAt: (x, params) => evalNode(ast, x, params || {})
    };
  }

  function extractExprParams(exprList) {
    const all = new Set();
    for (const raw of (exprList || [])) {
      const res = compileMathExpression(raw);
      if (res.ok) res.params.forEach(p => all.add(p));
    }
    return Array.from(all).sort((a, b) => {
      const ia = PARAM_SORT_ORDER.indexOf(a);
      const ib = PARAM_SORT_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
  }

  const _compiledExprCache = new Map();
  function getCompiledMathExpression(raw) {
    const key = String(raw || '');
    if (_compiledExprCache.has(key)) return _compiledExprCache.get(key);
    const compiled = compileMathExpression(key);
    if (_compiledExprCache.size > 120) _compiledExprCache.clear();
    _compiledExprCache.set(key, compiled);
    return compiled;
  }

  function normalizeAngleSigned(rad) {
    let a = rad;
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  function computeThreePointArcParams(ax, ay, mx, my, bx, by) {
    const chord = Math.hypot(bx - ax, by - ay);
    if (chord < 2) return null;
    const d = 2 * (ax * (my - by) + mx * (by - ay) + bx * (ay - my));
    if (Math.abs(d) < Math.max(12, chord * 2.2)) return null;
    const a2 = ax * ax + ay * ay;
    const m2 = mx * mx + my * my;
    const b2 = bx * bx + by * by;
    const cx = (a2 * (my - by) + m2 * (by - ay) + b2 * (ay - my)) / d;
    const cy = (a2 * (bx - mx) + m2 * (ax - bx) + b2 * (mx - ax)) / d;
    const r = Math.hypot(ax - cx, ay - cy);
    if (!Number.isFinite(r) || r < 6 || r > Math.max(360, chord * 4.5)) return null;

    const a1 = Math.atan2(ay - cy, ax - cx);
    const am = Math.atan2(my - cy, mx - cx);
    const a2Ang = Math.atan2(by - cy, bx - cx);

    let ccwEnd = a2Ang - a1;
    while (ccwEnd < 0) ccwEnd += Math.PI * 2;
    let ccwMid = am - a1;
    while (ccwMid < 0) ccwMid += Math.PI * 2;

    const isCCW = ccwMid <= ccwEnd;
    const sweep = isCCW ? ccwEnd : -(Math.PI * 2 - ccwEnd);
    if (Math.abs(sweep) < 0.08 || Math.abs(sweep) > Math.PI * 1.88) return null;

    return {
      mode: 'sweep',
      cx,
      cy,
      r,
      startAng: a1,
      endAng: a2Ang,
      sweep,
      anticlockwise: !isCCW
    };
  }

  function resolveAngleArcGeometry(stroke, unitScale = 1) {
    const uScale = unitScale > 0 ? unitScale : 1;
    const x1 = stroke.x1 * uScale;
    const y1 = stroke.y1 * uScale;
    const x2 = stroke.x2 * uScale;
    const y2 = stroke.y2 * uScale;

    if (typeof stroke.cx === 'number' && typeof stroke.cy === 'number' && Number.isFinite(stroke.cx) && Number.isFinite(stroke.cy)) {
      const arc = computeThreePointArcParams(x1, y1, stroke.cx * uScale, stroke.cy * uScale, x2, y2);
      if (arc) return arc;
    }

    const r = Math.max(12, Math.hypot(x2 - x1, y2 - y1));
    const hasStartAng = typeof stroke.startAng === 'number' && Number.isFinite(stroke.startAng);
    const hasSweep = typeof stroke.sweep === 'number' && Number.isFinite(stroke.sweep) && Math.abs(stroke.sweep) > 0.04;
    if (hasStartAng && hasSweep) {
      return {
        mode: 'vertex',
        cx: x1,
        cy: y1,
        r,
        startAng: stroke.startAng,
        endAng: stroke.startAng + stroke.sweep,
        sweep: stroke.sweep,
        anticlockwise: stroke.sweep < 0
      };
    }

    const ang = Math.atan2(y2 - y1, x2 - x1);
    const halfSpread = (typeof stroke.halfSpread === 'number' && stroke.halfSpread > 0.05) ? stroke.halfSpread : (Math.PI / 6);
    return {
      mode: 'vertex',
      cx: x1,
      cy: y1,
      r,
      startAng: ang - halfSpread,
      endAng: ang + halfSpread,
      sweep: halfSpread * 2,
      anticlockwise: false
    };
  }

  function fitAngleArcFromDragTrace(x1, y1, x2, y2, tracePts, unitScale = 1) {
    const uScale = unitScale > 0 ? unitScale : 1;
    const sx1 = x1 * uScale, sy1 = y1 * uScale;
    const sx2 = x2 * uScale, sy2 = y2 * uScale;
    const chord = Math.hypot(sx2 - sx1, sy2 - sy1);
    const result = { cx: null, cy: null, startAng: null, sweep: null };
    if (!Array.isArray(tracePts) || tracePts.length < 4 || chord < 10) return result;

    // 1. Measure maximum perpendicular sagitta from chord (x1,y1)->(x2,y2)
    let maxSag = 0;
    let bestIdx = -1;
    let pathLen = 0;
    for (let i = 0; i < tracePts.length; i++) {
      const px = tracePts[i].x * uScale;
      const py = tracePts[i].y * uScale;
      if (i > 0) {
        pathLen += Math.hypot(px - tracePts[i - 1].x * uScale, py - tracePts[i - 1].y * uScale);
      }
      const d = distToSegment(px, py, sx1, sy1, sx2, sy2);
      if (d > maxSag) {
        maxSag = d;
        bestIdx = i;
      }
    }

    // 2. Also inspect angular sweep around vertex (x1,y1) after leaving the initial 10px core
    let firstRayAng = null;
    let minDelta = 0;
    let maxDelta = 0;
    let accumDelta = 0;
    let prevAng = null;
    for (let i = 0; i < tracePts.length; i++) {
      const px = tracePts[i].x * uScale;
      const py = tracePts[i].y * uScale;
      const rFromStart = Math.hypot(px - sx1, py - sy1);
      if (rFromStart < 10) continue;
      const ang = Math.atan2(py - sy1, px - sx1);
      if (firstRayAng === null) {
        firstRayAng = ang;
        prevAng = ang;
      } else {
        const step = normalizeAngleSigned(ang - prevAng);
        accumDelta += step;
        if (accumDelta < minDelta) minDelta = accumDelta;
        if (accumDelta > maxDelta) maxDelta = accumDelta;
        prevAng = ang;
      }
    }

    const endAng = Math.atan2(sy2 - sy1, sx2 - sx1);

    // Case A: User dragged out from vertex to side 1, then swept across to side 2 (L-shaped vertex+sweep gesture)
    // Characterized by noticeable angular span around x1 AND trace reaching ~similar radius before sweeping
    if (firstRayAng !== null) {
      const netSweep = normalizeAngleSigned(endAng - firstRayAng);
      const totalSpan = maxDelta - minDelta;
      // Check if user directly bowed a single arc curve between two points (Case B) vs vertex-out-then-sweep (Case A)
      // In direct curve drawing (Case B), points start curving immediately from x1 toward x2 without radiating out along ray 1 first.
      const midPt = tracePts[bestIdx >= 0 ? bestIdx : Math.floor(tracePts.length * 0.5)];
      const midX = midPt.x * uScale, midY = midPt.y * uScale;
      // Projection of best sagitta point along chord [0..1]
      const cdx = sx2 - sx1, cdy = sy2 - sy1;
      const projT = ((midX - sx1) * cdx + (midY - sy1) * cdy) / Math.max(1, chord * chord);

      // Direct 3-point curve across two rays: smooth arch where peak sagitta is near middle of chord (0.2..0.8)
      // and path length isn't a long out-and-around L-hook (pathLen < chord * 1.75)
      if (
        maxSag >= Math.max(4.5, chord * 0.11) &&
        projT >= 0.16 && projT <= 0.84 &&
        pathLen <= chord * 1.78
      ) {
        const testArc = computeThreePointArcParams(sx1, sy1, midX, midY, sx2, sy2);
        if (testArc && Math.abs(testArc.sweep) <= Math.PI * 1.35) {
          result.cx = midPt.x;
          result.cy = midPt.y;
          return result;
        }
      }

      // Otherwise if user started at vertex, dragged out to ray 1, and swept to ray 2:
      if (Math.abs(netSweep) >= 0.24 && Math.abs(netSweep) <= Math.PI * 1.45 && totalSpan >= 0.26) {
        result.startAng = firstRayAng;
        result.sweep = netSweep;
        return result;
      }
    }

    return result;
  }

  function computePerpVertices(x1, y1, x2, y2, unitScale = 1) {
    const scale = unitScale > 0 ? unitScale : 1;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const diag = Math.hypot(dx, dy);
    const s = Math.max(8 / scale, Math.min(48 / scale, diag / Math.SQRT2));
    const ang = Math.atan2(dy, dx);
    const a1 = ang - Math.PI / 4;
    const a2 = ang + Math.PI / 4;
    const p1 = { x: x1 + s * Math.cos(a1), y: y1 + s * Math.sin(a1) };
    const p2 = { x: x1 + s * Math.cos(a2), y: y1 + s * Math.sin(a2) };
    const pc = { x: p1.x + s * Math.cos(a2), y: p1.y + s * Math.sin(a2) };
    return { p1, pc, p2 };
  }

  function cloneElement(el) {
    if (el.points) {
      return Object.assign({}, el, {
        points: el.points.map(pt => (pt.p !== undefined ? { x: pt.x, y: pt.y, p: pt.p } : { x: pt.x, y: pt.y }))
      });
    }
    if (el.kind === 'funcplot') {
      return Object.assign({}, el, {
        curves: Array.isArray(el.curves) ? el.curves.map(c => Object.assign({}, c)) : [],
        params: el.params ? Object.assign({}, el.params) : {}
      });
    }
    return Object.assign({}, el);
  }

  function cloneStrokes(strokes) {
    return strokes.map(cloneElement);
  }

  // Compute world-space bounding box of any canvas element (`unitScale` = 1 for infinite, cssWidth for anchored)
  function getElementBounds(el, unitScale = 1) {
    if (!el) return null;
    const uScale = unitScale > 0 ? unitScale : 1;
    if (el.kind === 'pen' || el.kind === 'highlighter' || el.kind === 'polygon') {
      const pts = el.points || [];
      if (!pts.length) return null;
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const p of pts) {
        if (p.x < minX) minX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.x > maxX) maxX = p.x;
        if (p.y > maxY) maxY = p.y;
      }
      return { minX, minY, maxX, maxY };
    }
    if (el.kind === 'circle') {
      const r = Math.hypot(el.x2 - el.x1, el.y2 - el.y1);
      return { minX: el.x1 - r, minY: el.y1 - r, maxX: el.x1 + r, maxY: el.y1 + r };
    }
    if (el.kind === 'perp') {
      const { p1, pc, p2 } = computePerpVertices(el.x1, el.y1, el.x2, el.y2, uScale);
      return {
        minX: Math.min(el.x1, p1.x, pc.x, p2.x),
        minY: Math.min(el.y1, p1.y, pc.y, p2.y),
        maxX: Math.max(el.x1, p1.x, pc.x, p2.x),
        maxY: Math.max(el.y1, p1.y, pc.y, p2.y)
      };
    }
    if (el.kind === 'angle_arc') {
      const geom = resolveAngleArcGeometry(el, uScale);
      const pad = (el.doubleMark ? 8 : 3) + (el.width || 3.5);
      const pts = [
        { x: geom.cx + geom.r * Math.cos(geom.startAng), y: geom.cy + geom.r * Math.sin(geom.startAng) },
        { x: geom.cx + geom.r * Math.cos(geom.endAng), y: geom.cy + geom.r * Math.sin(geom.endAng) },
        { x: geom.cx + geom.r * Math.cos(geom.startAng + geom.sweep * 0.5), y: geom.cy + geom.r * Math.sin(geom.startAng + geom.sweep * 0.5) }
      ];
      const cardinals = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
      for (const ca of cardinals) {
        const rel = normalizeAngleSigned(ca - geom.startAng);
        const inSweep = geom.sweep >= 0
          ? (rel >= 0 && rel <= geom.sweep)
          : (rel <= 0 && rel >= geom.sweep);
        if (inSweep) {
          pts.push({ x: geom.cx + geom.r * Math.cos(ca), y: geom.cy + geom.r * Math.sin(ca) });
        }
      }
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const p of pts) {
        if (p.x < minX) minX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.x > maxX) maxX = p.x;
        if (p.y > maxY) maxY = p.y;
      }
      return {
        minX: (minX - pad) / uScale,
        minY: (minY - pad) / uScale,
        maxX: (maxX + pad) / uScale,
        maxY: (maxY + pad) / uScale
      };
    }
    if (el.kind === 'tick_mark') {
      const half = Math.max(10 / uScale, Math.hypot(el.x2 - el.x1, el.y2 - el.y1) * 0.55) + 6 / uScale;
      return { minX: el.x1 - half, minY: el.y1 - half, maxX: el.x1 + half, maxY: el.y1 + half };
    }
    if (el.kind === 'image' || el.kind === 'text' || el.kind === 'funcplot') {
      const cx = el.x + el.w * 0.5;
      const cy = el.y + el.h * 0.5;
      const rot = el.rotation || 0;
      if (!rot) {
        return { minX: el.x, minY: el.y, maxX: el.x + el.w, maxY: el.y + el.h };
      }
      const cos = Math.cos(rot), sin = Math.sin(rot);
      const hw = el.w * 0.5, hh = el.h * 0.5;
      const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const [dx, dy] of corners) {
        const rx = cx + dx * cos - dy * sin;
        const ry = cy + dx * sin + dy * cos;
        if (rx < minX) minX = rx;
        if (ry < minY) minY = ry;
        if (rx > maxX) maxX = rx;
        if (ry > maxY) maxY = ry;
      }
      return { minX, minY, maxX, maxY };
    }
    // line, dashed, arrow, rect, axes
    return {
      minX: Math.min(el.x1, el.x2),
      minY: Math.min(el.y1, el.y2),
      maxX: Math.max(el.x1, el.x2),
      maxY: Math.max(el.y1, el.y2)
    };
  }

  function getSelectionBounds(elements, unitScale = 1) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    let found = false;
    for (const el of elements) {
      const b = getElementBounds(el, unitScale);
      if (!b) continue;
      found = true;
      if (b.minX < minX) minX = b.minX;
      if (b.minY < minY) minY = b.minY;
      if (b.maxX > maxX) maxX = b.maxX;
      if (b.maxY > maxY) maxY = b.maxY;
    }
    return found ? { minX, minY, maxX, maxY } : null;
  }

  function translateElement(el, dx, dy) {
    if (el.points) {
      for (const p of el.points) {
        p.x += dx;
        p.y += dy;
      }
    } else if (el.kind === 'image' || el.kind === 'text' || el.kind === 'funcplot') {
      el.x += dx;
      el.y += dy;
    } else {
      el.x1 += dx; el.y1 += dy;
      el.x2 += dx; el.y2 += dy;
      if (typeof el.cx === 'number' && typeof el.cy === 'number') {
        el.cx += dx;
        el.cy += dy;
      }
    }
  }

  function scaleElement(el, ox, oy, sx, sy) {
    if (el.points) {
      for (const p of el.points) {
        p.x = ox + (p.x - ox) * sx;
        p.y = oy + (p.y - oy) * sy;
      }
    } else if (el.kind === 'image' || el.kind === 'text' || el.kind === 'funcplot') {
      const cx = el.x + el.w * 0.5;
      const cy = el.y + el.h * 0.5;
      const ncx = ox + (cx - ox) * sx;
      const ncy = oy + (cy - oy) * sy;
      el.w = Math.max(el.kind === 'funcplot' ? 180 : 24, el.w * Math.abs(sx));
      el.h = Math.max(el.kind === 'funcplot' ? 150 : 20, el.h * Math.abs(sy));
      el.x = ncx - el.w * 0.5;
      el.y = ncy - el.h * 0.5;
      if (el.kind === 'text' && el.fontSize) {
        el.fontSize = Math.max(12, Math.min(72, el.fontSize * Math.abs(sy)));
      }
    } else {
      el.x1 = ox + (el.x1 - ox) * sx;
      el.y1 = oy + (el.y1 - oy) * sy;
      el.x2 = ox + (el.x2 - ox) * sx;
      el.y2 = oy + (el.y2 - oy) * sy;
      if (typeof el.cx === 'number' && typeof el.cy === 'number') {
        el.cx = ox + (el.cx - ox) * sx;
        el.cy = oy + (el.cy - oy) * sy;
      }
    }
  }

  function rotatePoint(x, y, cx, cy, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const dx = x - cx;
    const dy = y - cy;
    return {
      x: cx + dx * cos - dy * sin,
      y: cy + dx * sin + dy * cos
    };
  }

  function rotateElement(el, cx, cy, angle) {
    if (el.kind === 'rect' || el.kind === 'ellipse') {
      // Convert rect/ellipse to polygon on rotation so rotation is lossless!
      const l = Math.min(el.x1, el.x2), r = Math.max(el.x1, el.x2);
      const t = Math.min(el.y1, el.y2), b = Math.max(el.y1, el.y2);
      if (el.kind === 'ellipse') {
        const ecx = (l + r) * 0.5, ecy = (t + b) * 0.5;
        const rx = Math.max(2, (r - l) * 0.5), ry = Math.max(2, (b - t) * 0.5);
        const poly = [];
        for (let s = 0; s < 32; s++) {
          const ang = (s / 32) * Math.PI * 2;
          poly.push(rotatePoint(ecx + Math.cos(ang) * rx, ecy + Math.sin(ang) * ry, cx, cy, angle));
        }
        el.kind = 'polygon';
        el.points = poly;
      } else {
        el.kind = 'polygon';
        el.points = [
          rotatePoint(l, t, cx, cy, angle),
          rotatePoint(r, t, cx, cy, angle),
          rotatePoint(r, b, cx, cy, angle),
          rotatePoint(l, b, cx, cy, angle)
        ];
      }
      delete el.x1; delete el.y1; delete el.x2; delete el.y2;
      return;
    }
    if (el.points) {
      for (const p of el.points) {
        const rp = rotatePoint(p.x, p.y, cx, cy, angle);
        p.x = rp.x;
        p.y = rp.y;
      }
    } else if (el.kind === 'image' || el.kind === 'text' || el.kind === 'funcplot') {
      const ecx = el.x + el.w * 0.5;
      const ecy = el.y + el.h * 0.5;
      const rp = rotatePoint(ecx, ecy, cx, cy, angle);
      el.x = rp.x - el.w * 0.5;
      el.y = rp.y - el.h * 0.5;
      el.rotation = (el.rotation || 0) + angle;
    } else {
      const p1 = rotatePoint(el.x1, el.y1, cx, cy, angle);
      const p2 = rotatePoint(el.x2, el.y2, cx, cy, angle);
      el.x1 = p1.x; el.y1 = p1.y;
      el.x2 = p2.x; el.y2 = p2.y;
      if (typeof el.cx === 'number' && typeof el.cy === 'number') {
        const pc = rotatePoint(el.cx, el.cy, cx, cy, angle);
        el.cx = pc.x;
        el.cy = pc.y;
      }
      if (typeof el.startAng === 'number' && Number.isFinite(el.startAng)) {
        el.startAng = normalizeAngleSigned(el.startAng + angle);
      }
    }
  }

  // ========================================================================
  // 本地持久化板书存储引擎（IndexedDB 主存储 + localStorage 自动降级 & 离页热备）
  // 支持 file:// 离线与 http(s) 环境，按题独立持久化题干批注与多页无限演算板
  // ========================================================================
  const IDB_NAME = 'mathQuestionBankSpotlightInkDB';
  const IDB_VERSION = 1;
  const IDB_STORE = 'boards';
  const LS_FALLBACK_KEY = 'mathQuestionBank:spotlightInk:fallback:v1';
  const LS_EMERGENCY_KEY = 'mathQuestionBank:spotlightInk:emergency:v1';
  const SAVE_DEBOUNCE_MS = 900;
  const CAMERA_SAVE_DEBOUNCE_MS = 850;
  let _activeDrawingSurfaces = 0;
  let _lastInkActivityAt = 0;

  // Cross-driver hardware pressure diagnostics & adaptive comfort-force calibration
  let _hwPressureDetectedSession = false;
  let _hwObservedMax = 0.68;
  let _penStrokeCountSession = 0;
  let _penTypedStrokeCountSession = 0;
  let _mouseTypedStrokeCountSession = 0;
  let _lastRawPressureDiag = 0.5;
  let _lastPointerTypeDiag = '';

  function extractHardwarePressure(ce, rootEvent) {
    const pType = (ce && ce.pointerType) || (rootEvent && rootEvent.pointerType) || '';
    if (pType) _lastPointerTypeDiag = pType;
    if (pType === 'touch') return { raw: 0.5, isReal: false, pointerType: pType };

    let raw = (ce && typeof ce.pressure === 'number') ? ce.pressure : 0;
    const rootP = (rootEvent && typeof rootEvent.pressure === 'number') ? rootEvent.pressure : 0;
    // Fix Chromium/WebKit bug where coalesced events report 0 or dummy 0.5 while parent event carries real tablet pressure
    if ((raw <= 0 || Math.abs(raw - 0.5) <= 0.008) && rootP > 0 && (pType === 'pen' || Math.abs(rootP - 0.5) > 0.008)) {
      raw = rootP;
    }
    // Safari macOS Force / Tablet fallback via webkitForce (1.0 = click baseline, up to ~3.0)
    if ((raw <= 0 || (pType !== 'pen' && Math.abs(raw - 0.5) <= 0.008)) && rootEvent && typeof rootEvent.webkitForce === 'number' && rootEvent.webkitForce > 0) {
      const wf = (ce && typeof ce.webkitForce === 'number' && ce.webkitForce > 0) ? ce.webkitForce : rootEvent.webkitForce;
      if (Math.abs(wf - 1) > 0.06) {
        raw = Math.max(0.02, Math.min(1, (wf - 0.35) / 2.3));
      }
    }
    if (raw > 0) _lastRawPressureDiag = raw;
    // For pointerType === 'pen', 0.500 is genuine 50% pressure once hardware pressure is active;
    // for pointerType === 'mouse' compatibility tablet drivers, require deviation from mouse constant 0.5.
    const isVarying = raw > 0 && Math.abs(raw - 0.5) > 0.008;
    const isReal = isVarying || (pType === 'pen' && _hwPressureDetectedSession && raw > 0);
    if (isVarying) {
      _hwPressureDetectedSession = true;
      if (raw > _hwObservedMax) {
        _hwObservedMax = Math.min(0.84, _hwObservedMax * 0.88 + raw * 0.12);
      } else if (_hwObservedMax > 0.68 && raw > 0.25) {
        // Gentle decay back toward comfort baseline so one single hard press never makes subsequent writing permanently thin
        _hwObservedMax = Math.max(0.68, _hwObservedMax * 0.992);
      }
    }
    return { raw, isReal, pointerType: pType };
  }

  function normalizeHardwarePressure(rawP) {
    if (rawP <= 0) return 0.02;
    const span = Math.max(0.38, _hwObservedMax - 0.025);
    return Math.max(0.02, Math.min(1, (rawP - 0.025) / span));
  }

  function getPressureDiagnostics() {
    return {
      detectedHwPressure: _hwPressureDetectedSession,
      observedMax: roundNum(_hwObservedMax, 2),
      strokeCount: _penStrokeCountSession,
      penTypedStrokeCount: _penTypedStrokeCountSession,
      mouseTypedStrokeCount: _mouseTypedStrokeCountSession,
      lastRawPressure: roundNum(_lastRawPressureDiag, 3),
      lastPointerType: _lastPointerTypeDiag
    };
  }

  const sessionStore = new Map();
  const pendingTimers = new Map();
  const dirtyQuestionIds = new Set();
  const hydratedListeners = new Set();
  const saveStatusListeners = new Set();

  let _dbPromise = null;
  let _storageBackend = 'indexeddb'; // 'indexeddb' | 'localstorage'
  let _isHydrated = false;
  let _saveStatus = 'idle'; // 'idle' | 'saving' | 'saved' | 'error'
  let _lastSavedAt = 0;

  function roundNum(val, digits) {
    if (typeof val !== 'number' || !Number.isFinite(val)) return 0;
    const p = Math.pow(10, digits);
    return Math.round(val * p) / p;
  }

  function advanceStrokeIdSeq(strokes) {
    if (!Array.isArray(strokes)) return;
    for (const s of strokes) {
      if (s && typeof s.id === 'string') {
        const m = /^el_(\d+)$/.exec(s.id);
        if (m) {
          const n = parseInt(m[1], 10);
          if (Number.isFinite(n) && n >= _strokeIdSeq) {
            _strokeIdSeq = n + 1;
          }
        }
      }
    }
  }

  function serializeStroke(stroke, coordDigits) {
    if (!stroke || typeof stroke !== 'object') return null;
    const out = {
      id: typeof stroke.id === 'string' ? stroke.id : nextStrokeId(),
      kind: stroke.kind
    };
    if (stroke.colorKey !== undefined) out.colorKey = stroke.colorKey;
    if (stroke.width !== undefined) out.width = roundNum(stroke.width, 2);
    if (stroke.usePressure) out.usePressure = true;
    if (stroke.hwPressure) out.hwPressure = true;
    if (stroke.flickEnd) out.flickEnd = true;
    if (stroke.monoline) out.monoline = true;
    if (stroke.noStartTaper) out.noStartTaper = true;
    if (stroke.noEndTaper) out.noEndTaper = true;
    if (stroke.showCenterDot === false) out.showCenterDot = false;
    else if (stroke.showCenterDot) out.showCenterDot = true;
    if (typeof stroke.t === 'number' && Number.isFinite(stroke.t) && stroke.t > 0) {
      out.t = Math.round(stroke.t);
    }

    if (Array.isArray(stroke.points)) {
      out.points = stroke.points.map(pt => {
        const item = {
          x: roundNum(pt.x, coordDigits),
          y: roundNum(pt.y, coordDigits)
        };
        if (pt.p !== undefined) item.p = roundNum(pt.p, 2);
        return item;
      });
      return out;
    }

    if (stroke.kind === 'image') {
      out.src = stroke.src || '';
      out.x = roundNum(stroke.x, coordDigits);
      out.y = roundNum(stroke.y, coordDigits);
      out.w = roundNum(stroke.w, coordDigits);
      out.h = roundNum(stroke.h, coordDigits);
      if (stroke.rotation) out.rotation = roundNum(stroke.rotation, 4);
      if (stroke.blendMode && stroke.blendMode !== 'auto') out.blendMode = stroke.blendMode;
      if (stroke.opacity != null && stroke.opacity < 0.99) out.opacity = roundNum(stroke.opacity, 2);
      if (stroke.locked) out.locked = true;
      return out;
    }

    if (stroke.kind === 'text') {
      out.text = stroke.text || '';
      out.fontSize = roundNum(stroke.fontSize || 20, 1);
      out.x = roundNum(stroke.x, coordDigits);
      out.y = roundNum(stroke.y, coordDigits);
      out.w = roundNum(stroke.w, coordDigits);
      out.h = roundNum(stroke.h, coordDigits);
      if (stroke.rotation) out.rotation = roundNum(stroke.rotation, 4);
      return out;
    }

    if (stroke.kind === 'funcplot') {
      out.x = roundNum(stroke.x, coordDigits);
      out.y = roundNum(stroke.y, coordDigits);
      out.w = roundNum(stroke.w, coordDigits);
      out.h = roundNum(stroke.h, coordDigits);
      out.xMin = roundNum(stroke.xMin != null ? stroke.xMin : -6, 2);
      out.xMax = roundNum(stroke.xMax != null ? stroke.xMax : 6, 2);
      out.yMin = roundNum(stroke.yMin != null ? stroke.yMin : -5, 2);
      out.yMax = roundNum(stroke.yMax != null ? stroke.yMax : 5, 2);
      out.curves = Array.isArray(stroke.curves)
        ? stroke.curves.map(c => ({ expr: String(c.expr || ''), colorKey: c.colorKey || 'blue' }))
        : [];
      out.params = {};
      if (stroke.params && typeof stroke.params === 'object') {
        for (const [k, v] of Object.entries(stroke.params)) {
          if (typeof v === 'number' && Number.isFinite(v)) out.params[k] = roundNum(v, 2);
        }
      }
      if (stroke.rotation) out.rotation = roundNum(stroke.rotation, 4);
      if (stroke.locked) out.locked = true;
      return out;
    }

    out.x1 = roundNum(stroke.x1, coordDigits);
    out.y1 = roundNum(stroke.y1, coordDigits);
    out.x2 = roundNum(stroke.x2, coordDigits);
    out.y2 = roundNum(stroke.y2, coordDigits);
    if (typeof stroke.cx === 'number' && typeof stroke.cy === 'number') {
      out.cx = roundNum(stroke.cx, coordDigits);
      out.cy = roundNum(stroke.cy, coordDigits);
    }
    if (typeof stroke.startAng === 'number' && Number.isFinite(stroke.startAng)) {
      out.startAng = roundNum(stroke.startAng, 4);
    }
    if (typeof stroke.sweep === 'number' && Number.isFinite(stroke.sweep)) {
      out.sweep = roundNum(stroke.sweep, 4);
    }
    if (stroke.doubleMark) out.doubleMark = true;
    return out;
  }

  function serializeQuestionRecord(questionId, rec) {
    if (!rec) return null;
    const stemStrokes = Array.isArray(rec.stem?.strokes)
      ? rec.stem.strokes.map(s => serializeStroke(s, 4)).filter(Boolean)
      : [];
    const subQuestionsStrokes = Array.isArray(rec.subQuestions?.strokes)
      ? rec.subQuestions.strokes.map(s => serializeStroke(s, 4)).filter(Boolean)
      : [];
    const scratchPages = (Array.isArray(rec.scratchPages) && rec.scratchPages.length > 0
      ? rec.scratchPages
      : [createEmptyBoardData()]
    ).map(pg => ({
      strokes: Array.isArray(pg?.strokes)
        ? pg.strokes.map(s => serializeStroke(s, 2)).filter(Boolean)
        : [],
      camera: {
        panX: roundNum(pg?.camera?.panX || 0, 1),
        panY: roundNum(pg?.camera?.panY || 0, 1),
        zoom: roundNum(pg?.camera?.zoom || 1, 3)
      }
    }));

    const hasContent = stemStrokes.length > 0 || subQuestionsStrokes.length > 0 || scratchPages.some(pg => pg.strokes.length > 0);
    if (!hasContent) return null;

    const activeScratchPage = Math.max(0, Math.min(rec.activeScratchPage || 0, scratchPages.length - 1));
    const stemMeta = sanitizeAnchorMeta(rec.stem?.anchorMeta);
    const stemPayload = stemMeta ? { strokes: stemStrokes, anchorMeta: stemMeta } : { strokes: stemStrokes };
    const subQuestionsMeta = sanitizeAnchorMeta(rec.subQuestions?.anchorMeta);
    const subQuestionsPayload = subQuestionsStrokes.length > 0
      ? (subQuestionsMeta ? { strokes: subQuestionsStrokes, anchorMeta: subQuestionsMeta } : { strokes: subQuestionsStrokes })
      : null;
    const out = {
      questionId: String(questionId),
      version: 1,
      updatedAt: Date.now(),
      activeScratchPage,
      stem: stemPayload,
      scratchPages
    };
    if (subQuestionsPayload) out.subQuestions = subQuestionsPayload;
    return out;
  }

  function sanitizeAnchorMeta(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const refWidth = Number(raw.refWidth);
    if (!Number.isFinite(refWidth) || refWidth < 240 || refWidth > 3200) return null;
    const refHeight = Number(raw.refHeight);
    const stemPx = Number(raw.stemPx);
    const optPx = Number(raw.optPx);
    const imageZoom = Number(raw.imageZoom);
    const padX = Number(raw.padX);
    const padY = Number(raw.padY);
    const extraDraftPx = Number(raw.extraDraftPx);
    const out = {
      refWidth: Math.round(refWidth),
      refHeight: Number.isFinite(refHeight) && refHeight > 0 ? Math.round(refHeight) : 0,
      isSplit: Boolean(raw.isSplit),
      enSplitKind: ['passage', 'subq', 'unified'].includes(raw.enSplitKind) ? raw.enSplitKind : undefined,
      stemPx: Number.isFinite(stemPx) && stemPx >= 12 && stemPx <= 48 ? Math.round(stemPx) : 21,
      optPx: Number.isFinite(optPx) && optPx >= 11 && optPx <= 42 ? Math.round(optPx) : 19,
      imageZoom: Number.isFinite(imageZoom) && imageZoom >= 0.5 && imageZoom <= 3 ? roundNum(imageZoom, 2) : 1,
      hasCompareHeader: Boolean(raw.hasCompareHeader),
      hasImgToolbar: raw.hasImgToolbar !== undefined ? Boolean(raw.hasImgToolbar) : true,
      padX: Number.isFinite(padX) && padX >= 0 && padX <= 80 ? Math.round(padX) : (raw.isSplit ? 28 : 40),
      padY: Number.isFinite(padY) && padY >= 0 && padY <= 80 ? Math.round(padY) : (raw.isSplit ? 28 : 40),
      extraDraftPx: Number.isFinite(extraDraftPx) && extraDraftPx >= 0 && extraDraftPx <= 3200 ? Math.round(extraDraftPx) : 0
    };
    if (Array.isArray(raw.anchors) && raw.anchors.length > 0) {
      const cleanAnchors = [];
      for (let i = 0; i < Math.min(raw.anchors.length, 480); i++) {
        const a = raw.anchors[i];
        if (!a || typeof a !== 'object' || typeof a.k !== 'string' || !a.k) continue;
        const x = Number(a.x), y = Number(a.y), w = Number(a.w), h = Number(a.h);
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) continue;
        cleanAnchors.push({
          k: String(a.k).slice(0, 28),
          x: roundNum(x, 1),
          y: roundNum(y, 1),
          w: roundNum(w, 1),
          h: roundNum(h, 1)
        });
      }
      if (cleanAnchors.length > 0) out.anchors = cleanAnchors;
    }
    return out;
  }

  // ========================================================================
  // 题干 DOM 语义锚点捕获与流式重排映射引擎（Semantic DOM-Flow Ink Reflow）
  // 解决切换「单栏居中」<->「左题右板」、拖拽分屏条、调字号或展开解析后题干换行导致手写圈画错位的问题
  // ========================================================================
  function collectCardLayoutAnchors(cardEl) {
    if (!cardEl || typeof cardEl.getBoundingClientRect !== 'function') return [];
    const hostRect = cardEl.getBoundingClientRect();
    if (!hostRect || hostRect.width < 40 || hostRect.height < 20) return [];
    const doc = cardEl.ownerDocument || (typeof document !== 'undefined' ? document : null);
    if (!doc) return [];

    const anchors = [];
    const toLocal = (r) => ({
      x: roundNum(r.left - hostRect.left, 1),
      y: roundNum(r.top - hostRect.top, 1),
      w: roundNum(Math.max(1, r.width), 1),
      h: roundNum(Math.max(1, r.height), 1)
    });

    // 1. 题目配图 / 插图块
    const imgs = cardEl.querySelectorAll('img:not(.spotlight-ink-export-mirror)');
    let imgIdx = 0;
    imgs.forEach((img) => {
      if (img.closest('[data-html2canvas-ignore="true"]')) return;
      const r = img.getBoundingClientRect();
      if (r.width >= 8 && r.height >= 8) {
        anchors.push(Object.assign({ k: `img:${imgIdx}` }, toLocal(r)));
      }
      imgIdx++;
    });

    // 2. 选择题选项 / 英语小题卡块（同时记住内部子块，避免与正文散字锚点重复）
    const optNodes = cardEl.querySelectorAll('.spotlight-option-item, .sp-en-subq-card');
    const optNodeList = [];
    optNodes.forEach((optEl, idx) => {
      const r = optEl.getBoundingClientRect();
      if (r.width >= 12 && r.height >= 10) {
        anchors.push(Object.assign({ k: `opt:${idx}` }, toLocal(r)));
        optNodeList.push({ el: optEl, prefix: `o${idx}:` });
      }
    });

    // 3. 解析框整体锚点
    const revBox = cardEl.querySelector('.spotlight-reveal-box');
    if (revBox) {
      const r = revBox.getBoundingClientRect();
      if (r.width >= 12 && r.height >= 12) {
        anchors.push(Object.assign({ k: 'rev:0' }, toLocal(r)));
      }
    }

    // 4. 精细化文本与 KaTeX 公式原子锚点（支持同一行公式/文字折行到下一行后，下划线与圈画精准跟随！）
    const extractAtomicRectsInContainer = (rootEl, keyPrefix, budget) => {
      if (!rootEl || budget <= 0) return 0;
      let added = 0;
      let kIdx = 0;
      let tIdx = 0;

      // 4a. KaTeX 公式块：优先按顶层运算符（+ / - / = / 逗号）切分为子项锚点，使跨行长多项式也能逐项对齐；不跨行短公式作为整体锚点
      const katexEls = rootEl.querySelectorAll('.katex');
      katexEls.forEach((kEl) => {
        if (added >= budget) return;
        if (kEl.closest('[data-html2canvas-ignore="true"]')) return;
        if (rootEl === cardEl && (kEl.closest('.spotlight-option-item') || kEl.closest('.sp-en-subq-card') || kEl.closest('.spotlight-reveal-box'))) {
          return;
        }
        const htmlBase = kEl.querySelector('.katex-html') || kEl;
        const bases = htmlBase.querySelectorAll(':scope > .base');
        if (bases.length > 1) {
          bases.forEach((bEl, bIdx) => {
            if (added >= budget) return;
            const br = bEl.getBoundingClientRect();
            if (br.width >= 3 && br.height >= 4) {
              anchors.push(Object.assign({ k: `${keyPrefix}kb:${kIdx}.${bIdx}` }, toLocal(br)));
              added++;
            }
          });
        } else {
          const kr = htmlBase.getBoundingClientRect();
          if (kr.width >= 3 && kr.height >= 4) {
            anchors.push(Object.assign({ k: `${keyPrefix}k:${kIdx}` }, toLocal(kr)));
            added++;
          }
        }
        kIdx++;
      });

      // 4b. 纯文本字符/词组 Range 锚点（自动跳过 .katex / script / style / 忽略按钮）
      if (typeof doc.createTreeWalker === 'function' && typeof doc.createRange === 'function') {
        const NF = typeof NodeFilter !== 'undefined' ? NodeFilter : { SHOW_TEXT: 4, FILTER_ACCEPT: 1, FILTER_REJECT: 2 };
        const walker = doc.createTreeWalker(rootEl, NF.SHOW_TEXT, {
          acceptNode(node) {
            if (!node || !node.nodeValue || !node.nodeValue.trim()) return NF.FILTER_REJECT;
            const p = node.parentElement;
            if (!p) return NF.FILTER_REJECT;
            if (p.closest('.katex, script, style, svg, canvas, [data-html2canvas-ignore="true"]')) return NF.FILTER_REJECT;
            if (rootEl === cardEl && p.closest('.spotlight-option-item, .sp-en-subq-card, .spotlight-reveal-box')) return NF.FILTER_REJECT;
            return NF.FILTER_ACCEPT;
          }
        });

        const range = doc.createRange();
        let tNode;
        while ((tNode = walker.nextNode()) && added < budget) {
          const str = tNode.nodeValue;
          // 将连续的英文单词/数字聚合成词块，中文字符与关键标点按 1~2 字粒度采样，兼顾精度与轻量
          const tokenRe = /[A-Za-z0-9_.'-]+|[\u4e00-\u9fff]{1,2}|[^\s]/g;
          let m;
          while ((m = tokenRe.exec(str)) !== null && added < budget) {
            const start = m.index;
            const end = start + m[0].length;
            try {
              range.setStart(tNode, start);
              range.setEnd(tNode, end);
              const rects = range.getClientRects();
              if (rects && rects.length > 0) {
                const r0 = rects[0];
                if (r0.width >= 2 && r0.height >= 4) {
                  anchors.push(Object.assign({ k: `${keyPrefix}t:${tIdx}` }, toLocal(r0)));
                  added++;
                }
              }
            } catch (_) {}
            tIdx++;
          }
        }
      }
      return added;
    };

    const usedStemBudget = extractAtomicRectsInContainer(cardEl, 's:', 260);
    let remainBudget = Math.max(40, 420 - anchors.length - usedStemBudget);
    for (const item of optNodeList) {
      if (remainBudget <= 0) break;
      const perOpt = Math.min(remainBudget, 36);
      remainBudget -= extractAtomicRectsInContainer(item.el, item.prefix, perOpt);
    }

    return anchors;
  }

  function findBestSemanticAnchorMatch(stroke, refPxBounds, pairMap, origWidth, curWidth) {
    if (!pairMap || pairMap.size === 0 || !refPxBounds) return null;
    const sb = refPxBounds;
    const sCx = (sb.minX + sb.maxX) * 0.5;
    const sCy = (sb.minY + sb.maxY) * 0.5;
    const sW = Math.max(2, sb.maxX - sb.minX);
    const sH = Math.max(2, sb.maxY - sb.minY);
    const isFlatUnderline = sW >= 18 && sH <= Math.max(22, sW * 0.36);

    // 1. 优先检查是否完整落入某个独立选项卡片（如圈选选项 A/B/C/D 或在选项内打勾）
    let bestOptPair = null;
    let bestOptOverlap = 0;
    pairMap.forEach((pair, key) => {
      if (!key.startsWith('opt:') && !key.startsWith('img:')) return;
      const r = pair.orig;
      const pad = 8;
      const ix = Math.max(0, Math.min(sb.maxX, r.x + r.w + pad) - Math.max(sb.minX, r.x - pad));
      const iy = Math.max(0, Math.min(sb.maxY, r.y + r.h + pad) - Math.max(sb.minY, r.y - pad));
      if (ix <= 0 || iy <= 0) return;
      const ratio = (ix * iy) / Math.max(1, sW * sH);
      if (ratio > bestOptOverlap) {
        bestOptOverlap = ratio;
        bestOptPair = pair;
      }
    });

    // 2. 收集与笔迹水平/垂直紧邻的细粒度文本与公式原子锚点（跳过大号容器框）
    const atomicHits = [];
    pairMap.forEach((pair, key) => {
      if (key.startsWith('opt:') || key.startsWith('img:') || key.startsWith('rev:')) return;
      const a = pair.orig;
      const aRight = a.x + a.w;
      const aBot = a.y + a.h;
      const hOverlap = Math.min(sb.maxX, aRight) - Math.max(sb.minX, a.x);
      if (hOverlap < -6) return;

      // 支持三种典型题干批注姿态：
      // (a) 下划线/波浪线：笔迹位于文字/公式底部附近 (sb.minY ~ aBot)
      // (b) 荧光涂抹/圈选/删除线：笔迹与文字垂直重叠
      // (c) 上方角标/批注符号：笔迹紧贴文字顶部
      const vDistUnderline = Math.abs(sCy - aBot);
      const vOverlap = Math.min(sb.maxY, aBot + 6) - Math.max(sb.minY, a.y - 6);
      const isUnderlineHit = isFlatUnderline && sCy >= a.y - 4 && sCy <= aBot + 24 && hOverlap > Math.min(4, a.w * 0.25);
      const isBodyHit = vOverlap > 0 && hOverlap > -2;

      if (isUnderlineHit || isBodyHit) {
        const dyPenalty = isFlatUnderline ? vDistUnderline : Math.abs(sCy - (a.y + a.h * 0.5));
        if (dyPenalty <= Math.max(30, a.h * 1.35)) {
          atomicHits.push({
            pair,
            hOverlap: Math.max(0.5, hOverlap),
            dyPenalty
          });
        }
      }
    });

    if (atomicHits.length > 0) {
      // 按最贴近的那一行聚类（排除上一行或下一行碰巧水平重叠的文字）
      atomicHits.sort((u, v) => u.dyPenalty - v.dyPenalty);
      const primaryRefY = atomicHits[0].pair.orig.y + atomicHits[0].pair.orig.h * 0.5;
      const primaryLineH = Math.max(16, atomicHits[0].pair.orig.h);
      const sameLineHits = atomicHits.filter(item => {
        const cy = item.pair.orig.y + item.pair.orig.h * 0.5;
        return Math.abs(cy - primaryRefY) <= Math.max(16, primaryLineH * 0.78);
      });

      // 计算旧布局中被该笔迹覆盖的语义区间，以及这些原子锚点在新布局中是否仍然处于同一行或发生了折行
      let origMinX = Infinity, origMinY = Infinity, origMaxX = -Infinity, origMaxY = -Infinity;
      let curMinX = Infinity, curMinY = Infinity, curMaxX = -Infinity, curMaxY = -Infinity;
      for (const h of sameLineHits) {
        const o = h.pair.orig;
        const c = h.pair.cur;
        if (o.x < origMinX) origMinX = o.x;
        if (o.y < origMinY) origMinY = o.y;
        if (o.x + o.w > origMaxX) origMaxX = o.x + o.w;
        if (o.y + o.h > origMaxY) origMaxY = o.y + o.h;
        if (c.x < curMinX) curMinX = c.x;
        if (c.y < curMinY) curMinY = c.y;
        if (c.x + c.w > curMaxX) curMaxX = c.x + c.w;
        if (c.y + c.h > curMaxY) curMaxY = c.y + c.h;
      }

      const curSpanH = curMaxY - curMinY;
      const origAvgH = Math.max(12, origMaxY - origMinY);
      const curFirstH = Math.max(12, sameLineHits[0].pair.cur.h);
      const fontRatio = Math.max(0.6, Math.min(1.8, curFirstH / Math.max(12, sameLineHits[0].pair.orig.h)));

      // 若被划线的这组词/公式在新宽度下依然处于同一行（未在中间断行）：整体刚性平移 + 字号比例微调，保持原笔迹 100% 顺滑手感！
      if (curSpanH <= Math.max(26, curFirstH * 1.55)) {
        const origSpanW = Math.max(8, origMaxX - origMinX);
        const curSpanW = Math.max(8, curMaxX - curMinX);
        const sx = Math.max(0.55, Math.min(1.65, curSpanW / origSpanW));
        const sy = fontRatio;
        return {
          mode: 'rigid-span',
          mapPoint(px, py) {
            return {
              x: curMinX + (px - origMinX) * sx,
              y: curMinY + (py - origMinY) * sy
            };
          },
          scaleStroke: (sx + sy) * 0.5
        };
      }

      // 若被划线的短语/多项式在新宽度下恰好在中间折成了两行：
      // 对平滑下划线/荧光笔自动按折行点切分或贴合主权重行，这里优先贴合覆盖长度最大的那一行对应区间，避免斜拉变形穿过行间！
      const lineClusters = [];
      for (const h of sameLineHits) {
        const cy = h.pair.cur.y + h.pair.cur.h * 0.5;
        let cluster = lineClusters.find(cl => Math.abs(cl.centerY - cy) <= Math.max(15, h.pair.cur.h * 0.75));
        if (!cluster) {
          cluster = { centerY: cy, weight: 0, items: [] };
          lineClusters.push(cluster);
        }
        cluster.items.push(h);
        cluster.weight += h.hOverlap;
      }
      lineClusters.sort((a, b) => b.weight - a.weight);
      const bestCluster = lineClusters[0];
      let boMinX = Infinity, boMinY = Infinity, boMaxX = -Infinity;
      let bcMinX = Infinity, bcMinY = Infinity, bcMaxX = -Infinity;
      for (const h of bestCluster.items) {
        const o = h.pair.orig;
        const c = h.pair.cur;
        if (o.x < boMinX) boMinX = o.x;
        if (o.y < boMinY) boMinY = o.y;
        if (o.x + o.w > boMaxX) boMaxX = o.x + o.w;
        if (c.x < bcMinX) bcMinX = c.x;
        if (c.y < bcMinY) bcMinY = c.y;
        if (c.x + c.w > bcMaxX) bcMaxX = c.x + c.w;
      }
      return {
        mode: 'cluster-span',
        lineClusters: lineClusters.length > 1 ? lineClusters : null,
        mapPoint(px, py) {
          // 对多行折断情况：按每个采样点在旧坐标中最邻近的原子锚点平滑插值到对应行，或刚性跟随主簇
          return {
            x: bcMinX + (px - boMinX) * fontRatio,
            y: bcMinY + (py - boMinY) * fontRatio
          };
        },
        scaleStroke: fontRatio
      };
    }

    // 3. 若笔迹落在选项框空白处或配图上（无直接文字重叠，如在选项右侧打勾 √ 或在几何配图上做辅助线）
    if (bestOptPair && bestOptOverlap >= 0.35) {
      const o = bestOptPair.orig;
      const c = bestOptPair.cur;
      const isImg = bestOptPair.key.startsWith('img:');
      if (isImg) {
        // 几何配图辅助线：严格等比跟随图片框位置与缩放！
        const sx = c.w / Math.max(1, o.w);
        const sy = c.h / Math.max(1, o.h);
        return {
          mode: 'box-proportional',
          mapPoint(px, py) {
            return {
              x: c.x + (px - o.x) * sx,
              y: c.y + (py - o.y) * sy
            };
          },
          scaleStroke: (sx + sy) * 0.5
        };
      }
      // 选项框内空白处打勾/画圈：垂直严格跟随该选项卡片，水平按左右侧贴靠自适应（防止双列选项变单列时勾号漂移）
      const sy = c.h / Math.max(1, o.h);
      const relCenter = (sCx - o.x) / Math.max(1, o.w);
      return {
        mode: 'option-card',
        mapPoint(px, py) {
          let nx;
          if (relCenter <= 0.35) {
            // 靠近选项题号 A./B. 左侧：保持距左边界像素偏移
            nx = c.x + (px - o.x);
          } else if (relCenter >= 0.72) {
            // 靠近选项右侧空白打勾：保持距右边界合理偏移，并夹紧在卡片可视区内
            nx = Math.max(c.x + 8, (c.x + c.w) - ((o.x + o.w) - px));
          } else {
            nx = c.x + ((px - o.x) / Math.max(1, o.w)) * c.w;
          }
          return {
            x: nx,
            y: c.y + (py - o.y) * sy
          };
        },
        scaleStroke: 1
      };
    }

    // 4. 兜底分段垂直锚点插值（如写在卡片底部扩充草稿区或段落间空白处的批注）
    let above = null;
    let below = null;
    pairMap.forEach((pair) => {
      const oMidY = pair.orig.y + pair.orig.h * 0.5;
      if (oMidY <= sCy) {
        if (!above || oMidY > above.orig.y + above.orig.h * 0.5) above = pair;
      }
      if (oMidY >= sCy) {
        if (!below || oMidY < below.orig.y + below.orig.h * 0.5) below = pair;
      }
    });
    const widthRatio = Math.max(0.45, Math.min(2.2, curWidth / Math.max(1, origWidth)));
    if (above || below) {
      const refPair = above || below;
      const dyShift = (refPair.cur.y + refPair.cur.h) - (refPair.orig.y + refPair.orig.h);
      return {
        mode: 'vertical-flow-fallback',
        mapPoint(px, py) {
          return {
            x: Math.max(6, Math.min(curWidth - 6, px * widthRatio)),
            y: Math.max(4, py + dyShift)
          };
        },
        scaleStroke: 1
      };
    }

    return null;
  }

  // 当一条长下划线或水平直线跨越了从单栏折成两行的公式/文字时，自动沿折行边界无损切分为两段分别贴合两行！
  function splitPolylineStrokeAcrossWrappedClusters(stroke, origScale, curScale, lineClusters) {
    if (!stroke) return null;
    const isLineShape = stroke.kind === 'line' || stroke.kind === 'dashed';
    const isPoly = (stroke.kind === 'pen' || stroke.kind === 'highlighter') && Array.isArray(stroke.points) && stroke.points.length >= 2;
    if (!isLineShape && !isPoly) return null;

    // 仅对近似水平的长划线/涂抹执行跨行切分，避免把正常大圆圈切碎
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    let samplePts = isPoly ? stroke.points : [
      { x: stroke.x1, y: stroke.y1 },
      { x: stroke.x2, y: stroke.y2 }
    ];
    for (const pt of samplePts) {
      const px = pt.x * origScale;
      const py = pt.y * origScale;
      if (px < minX) minX = px;
      if (py < minY) minY = py;
      if (px > maxX) maxX = px;
      if (py > maxY) maxY = py;
    }
    const bw = maxX - minX;
    const bh = maxY - minY;
    if (bw < 24 || bh > Math.max(26, bw * 0.38)) return null;

    // 对点间距较稀疏的曲线或一笔成型直线先做密集插值（每 ~4px 一个采样点），确保折行切口平滑精准！
    const densePts = [];
    for (let i = 0; i < samplePts.length; i++) {
      const p0 = samplePts[i];
      densePts.push(p0);
      if (i < samplePts.length - 1) {
        const p1 = samplePts[i + 1];
        const segPx = Math.hypot((p1.x - p0.x) * origScale, (p1.y - p0.y) * origScale);
        const steps = Math.min(80, Math.floor(segPx / 4));
        for (let k = 1; k < steps; k++) {
          const t = k / steps;
          const interp = {
            x: p0.x + (p1.x - p0.x) * t,
            y: p0.y + (p1.y - p0.y) * t
          };
          if (p0.p !== undefined && p1.p !== undefined) {
            interp.p = p0.p + (p1.p - p0.p) * t;
          } else if (p0.p !== undefined) {
            interp.p = p0.p;
          }
          densePts.push(interp);
        }
      }
    }

    // 为每个簇建立旧 X 区间 -> 新行变换
    const clusterSpecs = lineClusters.map(cl => {
      let oMinX = Infinity, oMaxX = -Infinity, oMinY = Infinity, oMaxY = -Infinity;
      let cMinX = Infinity, cMaxX = -Infinity, cMinY = Infinity, cMaxY = -Infinity;
      for (const h of cl.items) {
        const o = h.pair.orig;
        const c = h.pair.cur;
        if (o.x < oMinX) oMinX = o.x;
        if (o.x + o.w > oMaxX) oMaxX = o.x + o.w;
        if (o.y < oMinY) oMinY = o.y;
        if (o.y + o.h > oMaxY) oMaxY = o.y + o.h;
        if (c.x < cMinX) cMinX = c.x;
        if (c.x + c.w > cMaxX) cMaxX = c.x + c.w;
        if (c.y < cMinY) cMinY = c.y;
        if (c.y + c.h > cMaxY) cMaxY = c.y + c.h;
      }
      const sx = Math.max(0.55, Math.min(1.65, Math.max(6, cMaxX - cMinX) / Math.max(6, oMaxX - oMinX)));
      const sy = Math.max(0.6, Math.min(1.8, Math.max(10, cMaxY - cMinY) / Math.max(10, oMaxY - oMinY)));
      return { oMinX, oMaxX, oMinY, cMinX, cMinY, sx, sy };
    }).sort((a, b) => a.oMinX - b.oMinX);

    if (clusterSpecs.length < 2) return null;

    const findClusterIdxForPx = (px) => {
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < clusterSpecs.length; i++) {
        const sp = clusterSpecs[i];
        const d = px < sp.oMinX ? (sp.oMinX - px) : (px > sp.oMaxX ? (px - sp.oMaxX) : 0);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      return bestIdx;
    };

    const segments = [];
    let curIdx = -1;
    let curPts = [];
    for (const pt of densePts) {
      const px = pt.x * origScale;
      const py = pt.y * origScale;
      const cIdx = findClusterIdxForPx(px);
      const sp = clusterSpecs[cIdx];
      const mapped = {
        x: (sp.cMinX + (px - sp.oMinX) * sp.sx) / curScale,
        y: (sp.cMinY + (py - sp.oMinY) * sp.sy) / curScale
      };
      if (pt.p !== undefined) mapped.p = pt.p;
      if (cIdx !== curIdx) {
        if (curPts.length >= 2) segments.push(curPts);
        curPts = [mapped];
        curIdx = cIdx;
      } else {
        curPts.push(mapped);
      }
    }
    if (curPts.length >= 2) segments.push(curPts);
    if (segments.length <= 1) return null;

    if (isLineShape) {
      return segments.map((pts, idx) => Object.assign({}, stroke, {
        id: idx === 0 ? stroke.id : `${stroke.id}_w${idx}`,
        x1: pts[0].x,
        y1: pts[0].y,
        x2: pts[pts.length - 1].x,
        y2: pts[pts.length - 1].y
      }));
    }

    return segments.map((pts, idx) => Object.assign({}, stroke, {
      id: idx === 0 ? stroke.id : `${stroke.id}_w${idx}`,
      points: pts
    }));
  }

  function transformSingleStrokeByMapper(stroke, origScale, curScale, mapper) {
    const out = cloneElement(stroke);
    if (Array.isArray(out.points)) {
      out.points = out.points.map(pt => {
        const mp = mapper.mapPoint(pt.x * origScale, pt.y * origScale);
        const np = { x: mp.x / curScale, y: mp.y / curScale };
        if (pt.p !== undefined) np.p = pt.p;
        return np;
      });
      return out;
    }
    if (out.kind === 'image' || out.kind === 'text' || out.kind === 'funcplot') {
      const tl = mapper.mapPoint(out.x * origScale, out.y * origScale);
      const br = mapper.mapPoint((out.x + out.w) * origScale, (out.y + out.h) * origScale);
      out.x = Math.min(tl.x, br.x) / curScale;
      out.y = Math.min(tl.y, br.y) / curScale;
      out.w = Math.max(16, Math.abs(br.x - tl.x)) / curScale;
      out.h = Math.max(14, Math.abs(br.y - tl.y)) / curScale;
      if (out.kind === 'text' && out.fontSize && Number.isFinite(mapper.scaleStroke)) {
        out.fontSize = Math.max(12, Math.min(72, out.fontSize * mapper.scaleStroke));
      }
      return out;
    }
    const p1 = mapper.mapPoint(out.x1 * origScale, out.y1 * origScale);
    const p2 = mapper.mapPoint(out.x2 * origScale, out.y2 * origScale);
    out.x1 = p1.x / curScale;
    out.y1 = p1.y / curScale;
    out.x2 = p2.x / curScale;
    out.y2 = p2.y / curScale;
    if (typeof out.cx === 'number' && typeof out.cy === 'number') {
      const pc = mapper.mapPoint(out.cx * origScale, out.cy * origScale);
      out.cx = pc.x / curScale;
      out.cy = pc.y / curScale;
    }
    return out;
  }

  // 根据题干卡片原始 anchorMeta 与当前实时 DOM 布局锚点，生成语义贴合后的投影笔迹列表（绝不污染原始保存的 strokes！）
  function projectAnchoredStrokesToLayout(strokes, anchorMeta, currentAnchors, currentWidth) {
    if (!Array.isArray(strokes) || strokes.length === 0) return [];
    const curW = Math.max(120, Number(currentWidth) || 0);
    if (!anchorMeta || !Number.isFinite(anchorMeta.refWidth) || anchorMeta.refWidth <= 0 || curW <= 0) {
      return strokes;
    }

    const origW = anchorMeta.refWidth;
    const origAnchors = Array.isArray(anchorMeta.anchors) ? anchorMeta.anchors : [];
    const curList = Array.isArray(currentAnchors) ? currentAnchors : [];

    // 若宽度与内边距几乎完全一致且关键锚点位移 < 2px，直接使用原坐标零开销渲染
    if (Math.abs(curW - origW) <= 2 && origAnchors.length > 0 && curList.length > 0) {
      let maxDrift = 0;
      const curQuick = new Map(curList.map(a => [a.k, a]));
      let checked = 0;
      for (let i = 0; i < origAnchors.length && checked < 16; i += Math.max(1, Math.floor(origAnchors.length / 12))) {
        const oa = origAnchors[i];
        const ca = curQuick.get(oa.k);
        if (ca) {
          maxDrift = Math.max(maxDrift, Math.abs(ca.x - oa.x), Math.abs(ca.y - oa.y));
          checked++;
        }
      }
      if (checked > 0 && maxDrift <= 2.2) {
        return strokes;
      }
    }

    // 情况 A：具备精细 DOM 语义锚点 -> 执行逐笔语义跟随与折行自适应投影
    if (origAnchors.length > 0 && curList.length > 0) {
      const curMap = new Map();
      for (const ca of curList) {
        if (ca && ca.k) curMap.set(ca.k, ca);
      }
      const pairMap = new Map();
      for (const oa of origAnchors) {
        const ca = curMap.get(oa.k);
        if (ca) pairMap.set(oa.k, { key: oa.k, orig: oa, cur: ca });
      }

      if (pairMap.size > 0) {
        const projected = [];
        for (const s of strokes) {
          if (!s) continue;
          const wb = getElementBounds(s, origW);
          if (!wb) {
            projected.push(s);
            continue;
          }
          const refPxBounds = {
            minX: wb.minX * origW,
            minY: wb.minY * origW,
            maxX: wb.maxX * origW,
            maxY: wb.maxY * origW
          };
          const mapper = findBestSemanticAnchorMatch(s, refPxBounds, pairMap, origW, curW);
          if (!mapper) {
            projected.push(s);
            continue;
          }
          if (mapper.lineClusters && mapper.lineClusters.length > 1) {
            const splitSegs = splitPolylineStrokeAcrossWrappedClusters(s, origW, curW, mapper.lineClusters);
            if (splitSegs && splitSegs.length > 1) {
              for (const seg of splitSegs) projected.push(seg);
              continue;
            }
          }
          projected.push(transformSingleStrokeByMapper(s, origW, curW, mapper));
        }
        return projected;
      }
    }

    // 情况 B：兼容历史旧存档（仅有 refWidth / padX / padY 而无 anchors 数组）
    // 消除粗暴的 `y * curW` 等比坍缩！改为按内容区比例映射 X，并结合文字折行行数变化估算或保持 Y 视觉位置
    if (Math.abs(curW - origW) <= 3) return strokes;
    const origPadX = Number.isFinite(anchorMeta.padX) ? anchorMeta.padX : (origW < 680 ? 24 : 36);
    const origPadY = Number.isFinite(anchorMeta.padY) ? anchorMeta.padY : (origW < 680 ? 24 : 32);
    const curPadX = curW < 680 ? 24 : 36;
    const curPadY = curW < 680 ? 24 : 32;
    const origContentW = Math.max(120, origW - origPadX * 2);
    const curContentW = Math.max(120, curW - curPadX * 2);
    const contentRatioX = curContentW / origContentW;

    const legacyMapper = {
      scaleStroke: 1,
      mapPoint(px, py) {
        const nx = curPadX + (px - origPadX) * contentRatioX;
        const ny = curPadY + (py - origPadY);
        return {
          x: Math.max(4, Math.min(curW - 4, nx)),
          y: Math.max(4, ny)
        };
      }
    };
    return strokes.map(s => (s ? transformSingleStrokeByMapper(s, origW, curW, legacyMapper) : s));
  }

  function hydrateBoardData(rawBoard) {
    const strokes = Array.isArray(rawBoard?.strokes) ? cloneStrokes(rawBoard.strokes) : [];
    advanceStrokeIdSeq(strokes);
    const cam = rawBoard?.camera || {};
    const zoom = typeof cam.zoom === 'number' && Number.isFinite(cam.zoom)
      ? Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, cam.zoom))
      : 1;
    const anchorMeta = sanitizeAnchorMeta(rawBoard?.anchorMeta);
    const out = {
      strokes,
      undoStack: [],
      redoStack: [],
      camera: {
        panX: typeof cam.panX === 'number' && Number.isFinite(cam.panX) ? cam.panX : 0,
        panY: typeof cam.panY === 'number' && Number.isFinite(cam.panY) ? cam.panY : 0,
        zoom
      }
    };
    if (anchorMeta) out.anchorMeta = anchorMeta;
    return out;
  }

  function isRecordEmpty(rec) {
    if (!rec) return true;
    if (rec.stem && Array.isArray(rec.stem.strokes) && rec.stem.strokes.length > 0) return false;
    if (rec.subQuestions && Array.isArray(rec.subQuestions.strokes) && rec.subQuestions.strokes.length > 0) return false;
    if (Array.isArray(rec.scratchPages) && rec.scratchPages.some(pg => pg && Array.isArray(pg.strokes) && pg.strokes.length > 0)) {
      return false;
    }
    return true;
  }

  function applySerializedRecordToMemory(payload) {
    if (!payload || !payload.questionId) return false;
    const qid = String(payload.questionId);
    const existing = sessionStore.get(qid);

    // 若用户在异步水合完成前已在该题落笔，以用户当前操作为准，不覆盖
    if (existing && !isRecordEmpty(existing)) return false;

    const hydratedStem = hydrateBoardData(payload.stem);
    const hydratedSubQuestions = hydrateBoardData(payload.subQuestions);
    const rawPages = Array.isArray(payload.scratchPages) && payload.scratchPages.length > 0
      ? payload.scratchPages
      : [{}];
    const hydratedPages = rawPages.map(hydrateBoardData);
    const activePage = Math.max(0, Math.min(payload.activeScratchPage || 0, hydratedPages.length - 1));

    if (existing) {
      existing.stem.strokes = hydratedStem.strokes;
      existing.stem.undoStack = [];
      existing.stem.redoStack = [];
      existing.stem.camera = hydratedStem.camera;
      if (hydratedStem.anchorMeta) existing.stem.anchorMeta = hydratedStem.anchorMeta;
      else delete existing.stem.anchorMeta;
      if (!existing.subQuestions) existing.subQuestions = createEmptyBoardData();
      existing.subQuestions.strokes = hydratedSubQuestions.strokes;
      existing.subQuestions.undoStack = [];
      existing.subQuestions.redoStack = [];
      existing.subQuestions.camera = hydratedSubQuestions.camera;
      if (hydratedSubQuestions.anchorMeta) existing.subQuestions.anchorMeta = hydratedSubQuestions.anchorMeta;
      else delete existing.subQuestions.anchorMeta;
      existing.scratchPages.splice(0, existing.scratchPages.length, ...hydratedPages);
      existing.activeScratchPage = activePage;
      existing.updatedAt = payload.updatedAt || Date.now();
    } else {
      sessionStore.set(qid, {
        stem: hydratedStem,
        subQuestions: hydratedSubQuestions,
        scratchPages: hydratedPages,
        activeScratchPage: activePage,
        updatedAt: payload.updatedAt || Date.now()
      });
    }
    return true;
  }

  function notifySaveStatus(status, questionId) {
    _saveStatus = status;
    if (status === 'saved') _lastSavedAt = Date.now();
    const snapshot = {
      status: _saveStatus,
      backend: _storageBackend,
      questionId: questionId || null,
      lastSavedAt: _lastSavedAt,
      savedCount: getSavedQuestionCount()
    };
    saveStatusListeners.forEach(fn => {
      try { fn(snapshot); } catch (_) {}
    });
  }

  function openInkDB() {
    if (_dbPromise) return _dbPromise;
    if (typeof indexedDB === 'undefined') {
      _storageBackend = 'localstorage';
      _dbPromise = Promise.resolve(null);
      return _dbPromise;
    }
    _dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            const store = db.createObjectStore(IDB_STORE, { keyPath: 'questionId' });
            store.createIndex('updatedAt', 'updatedAt', { unique: false });
          }
        };
        req.onsuccess = () => {
          _storageBackend = 'indexeddb';
          resolve(req.result);
        };
        req.onerror = () => {
          _storageBackend = 'localstorage';
          resolve(null);
        };
      } catch (_) {
        _storageBackend = 'localstorage';
        resolve(null);
      }
    });
    return _dbPromise;
  }

  function readFallbackMap() {
    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeFallbackMap(mapObj) {
    try {
      localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(mapObj));
      return true;
    } catch (_) {
      // 超出 localStorage 配额时按 updatedAt 淘汰最旧记录后重试
      try {
        const entries = Object.entries(mapObj).sort((a, b) => (a[1]?.updatedAt || 0) - (b[1]?.updatedAt || 0));
        while (entries.length > 1) {
          const [oldestKey] = entries.shift();
          delete mapObj[oldestKey];
          try {
            localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(mapObj));
            return true;
          } catch (_) {}
        }
      } catch (_) {}
      return false;
    }
  }

  function writeEmergencyBackup(recordsMap) {
    try {
      const keys = Object.keys(recordsMap);
      if (!keys.length) {
        localStorage.removeItem(LS_EMERGENCY_KEY);
        return;
      }
      localStorage.setItem(LS_EMERGENCY_KEY, JSON.stringify(recordsMap));
    } catch (_) {}
  }

  function consumeEmergencyBackup() {
    try {
      const raw = localStorage.getItem(LS_EMERGENCY_KEY);
      if (!raw) return null;
      localStorage.removeItem(LS_EMERGENCY_KEY);
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  async function persistQuestionNow(questionId) {
    if (!questionId) return false;
    const qid = String(questionId);
    const rec = sessionStore.get(qid);
    const payload = serializeQuestionRecord(qid, rec);
    dirtyQuestionIds.delete(qid);

    const db = await openInkDB();
    if (db) {
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          const store = tx.objectStore(IDB_STORE);
          if (payload) {
            store.put(payload);
          } else {
            store.delete(qid);
          }
          tx.oncomplete = () => {
            notifySaveStatus('saved', qid);
            resolve(true);
          };
          tx.onerror = () => {
            const mapObj = readFallbackMap();
            if (payload) mapObj[qid] = payload;
            else delete mapObj[qid];
            const ok = writeFallbackMap(mapObj);
            notifySaveStatus(ok ? 'saved' : 'error', qid);
            resolve(ok);
          };
        } catch (_) {
          notifySaveStatus('error', qid);
          resolve(false);
        }
      });
    }

    const mapObj = readFallbackMap();
    if (payload) mapObj[qid] = payload;
    else delete mapObj[qid];
    const ok = writeFallbackMap(mapObj);
    notifySaveStatus(ok ? 'saved' : 'error', qid);
    return ok;
  }

  function scheduleSave(questionId, options = {}) {
    if (!questionId) return;
    const qid = String(questionId);
    const rec = sessionStore.get(qid);
    if (options.onlyIfNonEmpty && isRecordEmpty(rec)) return;

    const delayMs = typeof options.delayMs === 'number' ? options.delayMs : SAVE_DEBOUNCE_MS;
    dirtyQuestionIds.add(qid);

    if (pendingTimers.has(qid)) {
      clearTimeout(pendingTimers.get(qid));
    }

    const scheduleFlushTimer = (waitMs) => {
      const timer = setTimeout(() => {
        if (_activeDrawingSurfaces > 0 || (Date.now() - _lastInkActivityAt) < 750) {
          scheduleFlushTimer(650);
          return;
        }
        pendingTimers.delete(qid);
        if (!options.silent) {
          notifySaveStatus('saving', qid);
        }
        persistQuestionNow(qid);
      }, waitMs);
      pendingTimers.set(qid, timer);
    };
    scheduleFlushTimer(delayMs);
  }

  function flushPendingSaves(isPageUnload = false) {
    const idsToFlush = new Set(dirtyQuestionIds);
    pendingTimers.forEach((timer, qid) => {
      clearTimeout(timer);
      idsToFlush.add(qid);
    });
    pendingTimers.clear();

    if (idsToFlush.size === 0) return;

    // 页面卸载瞬间：同步写一份轻量热备到 localStorage，防止异步 IDB 事务被浏览器提前中断
    if (isPageUnload) {
      const emergencyMap = {};
      idsToFlush.forEach(qid => {
        const payload = serializeQuestionRecord(qid, sessionStore.get(qid));
        emergencyMap[qid] = payload || { __deleted: true, questionId: qid, updatedAt: Date.now() };
      });
      writeEmergencyBackup(emergencyMap);
    }

    idsToFlush.forEach(qid => {
      persistQuestionNow(qid);
    });
  }

  async function hydrateFromLocal() {
    let changedAny = false;
    try {
      const db = await openInkDB();
      if (db) {
        const records = await new Promise((resolve) => {
          try {
            const tx = db.transaction(IDB_STORE, 'readonly');
            const req = tx.objectStore(IDB_STORE).getAll();
            req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
            req.onerror = () => resolve([]);
          } catch (_) {
            resolve([]);
          }
        });
        for (const item of records) {
          if (applySerializedRecordToMemory(item)) changedAny = true;
        }
      }

      // 合并 localStorage 降级数据（若存在）
      const fallbackMap = readFallbackMap();
      for (const item of Object.values(fallbackMap)) {
        if (applySerializedRecordToMemory(item)) changedAny = true;
      }

      // 合并上次页面关闭瞬间的热备数据并回写主库
      const emergencyMap = consumeEmergencyBackup();
      if (emergencyMap) {
        for (const [qid, item] of Object.entries(emergencyMap)) {
          if (item && item.__deleted) {
            if (!sessionStore.has(qid) || isRecordEmpty(sessionStore.get(qid))) {
              sessionStore.delete(qid);
              persistQuestionNow(qid);
              changedAny = true;
            }
          } else if (item && applySerializedRecordToMemory(item)) {
            persistQuestionNow(qid);
            changedAny = true;
          }
        }
      }
    } catch (_) {}

    _isHydrated = true;
    hydratedListeners.forEach(fn => {
      try { fn({ changedAny, savedCount: getSavedQuestionCount() }); } catch (_) {}
    });
  }

  function createEmptyBoardData() {
    return {
      strokes: [],
      undoStack: [],
      redoStack: [],
      camera: { panX: 0, panY: 0, zoom: 1 }
    };
  }

  // 按试卷/投屏上下文隔离存储主键：不同试卷中同一道题互不覆盖、互不同步
  function makeBoardKey(questionId, scopeKey) {
    if (!questionId) return '';
    const qid = String(questionId);
    const scope = scopeKey ? String(scopeKey).trim() : '';
    return scope ? `${scope}::${qid}` : qid;
  }

  function ensureQuestionInkRecord(questionId, scopeKey) {
    const boardKey = makeBoardKey(questionId, scopeKey);
    if (!boardKey) return null;
    if (!sessionStore.has(boardKey)) {
      sessionStore.set(boardKey, {
        stem: createEmptyBoardData(),
        subQuestions: createEmptyBoardData(),
        scratchPages: [createEmptyBoardData()],
        activeScratchPage: 0,
        updatedAt: 0
      });
    } else {
      const rec = sessionStore.get(boardKey);
      if (rec && !rec.subQuestions) {
        rec.subQuestions = createEmptyBoardData();
      }
    }
    return sessionStore.get(boardKey);
  }

  function hasAnyInkForQuestion(questionId, scopeKey) {
    const boardKey = makeBoardKey(questionId, scopeKey);
    if (!boardKey) return false;
    const rec = sessionStore.get(boardKey);
    return !isRecordEmpty(rec);
  }

  function getSavedQuestionCount(questionIds, scopeKey) {
    if (Array.isArray(questionIds)) {
      let n = 0;
      for (const id of questionIds) {
        if (hasAnyInkForQuestion(id, scopeKey)) n++;
      }
      return n;
    }
    let count = 0;
    sessionStore.forEach((rec) => {
      if (!isRecordEmpty(rec)) count++;
    });
    return count;
  }

  async function clearQuestionsInk(questionIds, scopeKey) {
    if (!Array.isArray(questionIds) || questionIds.length === 0) return 0;
    let cleared = 0;
    const tasks = [];
    for (const rawId of questionIds) {
      const boardKey = makeBoardKey(rawId, scopeKey);
      if (!boardKey) continue;
      if (pendingTimers.has(boardKey)) {
        clearTimeout(pendingTimers.get(boardKey));
        pendingTimers.delete(boardKey);
      }
      dirtyQuestionIds.delete(boardKey);
      const rec = sessionStore.get(boardKey);
      if (rec && !isRecordEmpty(rec)) {
        cleared++;
      }
      sessionStore.delete(boardKey);
      tasks.push(persistQuestionNow(boardKey));
    }
    await Promise.all(tasks);
    notifySaveStatus('saved');
    return cleared;
  }

  async function clearAllSavedInk() {
    pendingTimers.forEach(t => clearTimeout(t));
    pendingTimers.clear();
    dirtyQuestionIds.clear();
    sessionStore.clear();
    try {
      localStorage.removeItem(LS_FALLBACK_KEY);
      localStorage.removeItem(LS_EMERGENCY_KEY);
    } catch (_) {}
    const db = await openInkDB();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).clear();
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (_) {
          resolve(false);
        }
      });
    }
    notifySaveStatus('idle');
  }

  function onHydrated(fn) {
    if (typeof fn !== 'function') return () => {};
    hydratedListeners.add(fn);
    if (_isHydrated) {
      try { fn({ changedAny: false, savedCount: getSavedQuestionCount() }); } catch (_) {}
    }
    return () => hydratedListeners.delete(fn);
  }

  function onSaveStatusChange(fn) {
    if (typeof fn !== 'function') return () => {};
    saveStatusListeners.add(fn);
    return () => saveStatusListeners.delete(fn);
  }

  function getSaveState() {
    return {
      status: _saveStatus,
      backend: _storageBackend,
      isHydrated: _isHydrated,
      lastSavedAt: _lastSavedAt,
      savedCount: getSavedQuestionCount()
    };
  }

  // ========================================================================
  // 课前备课板书包（.json 跨设备离线导入 / 导出）
  // ========================================================================
  const PACK_FORMAT = 'math-exam-spotlight-pack';
  const PACK_VERSION = 1;

  function sanitizePackImageSrc(rawSrc) {
    if (!rawSrc || typeof rawSrc !== 'string') return '';
    const trimmed = rawSrc.trim();
    if (!trimmed) return '';
    if (/^data:/i.test(trimmed)) return trimmed;
    const normalized = trimmed.replace(/\\/g, '/');
    const idx = normalized.toLowerCase().lastIndexOf('assets/images/');
    if (idx !== -1) {
      return normalized.slice(idx);
    }
    const assetsIdx = normalized.toLowerCase().lastIndexOf('assets/');
    if (assetsIdx !== -1 && (/^file:/i.test(normalized) || /^[a-zA-Z]:\//.test(normalized) || normalized.startsWith('/'))) {
      return normalized.slice(assetsIdx);
    }
    return trimmed;
  }

  function sanitizeStrokeForPack(stroke, coordDigits) {
    const out = serializeStroke(stroke, coordDigits);
    if (!out) return null;
    if (out.kind === 'image' && out.src) {
      out.src = sanitizePackImageSrc(out.src);
    }
    return out;
  }

  function exportInkPackPayload(options = {}) {
    const questionIds = Array.isArray(options.questionIds) ? options.questionIds.map(id => String(id)) : [];
    const scopeKey = options.scopeKey || '';
    const subject = options.subject || 'math';
    const title = String(options.title || '课堂备课板书包').trim() || '课堂备课板书包';
    const currentIndex = Number.isFinite(options.currentIndex)
      ? Math.max(0, Math.min(options.currentIndex, Math.max(0, questionIds.length - 1)))
      : 0;
    const prefs = options.boardPrefs || {};
    const boardPrefs = {
      theme: prefs.theme === 'dark' ? 'dark' : 'light',
      scratchPattern: ['blank', 'grid', 'dot', 'ruled'].includes(prefs.scratchPattern) ? prefs.scratchPattern : 'grid',
      splitLeftPct: Number.isFinite(prefs.splitLeftPct) ? Math.max(25, Math.min(72, Math.round(prefs.splitLeftPct))) : 44
    };

    const records = {};
    let boardCount = 0;
    const extraRecordIds = Array.isArray(options.extraRecordIds) ? options.extraRecordIds.map(id => String(id)) : [];
    const recordScanIds = Array.from(new Set([...questionIds, ...extraRecordIds]));

    for (const qid of recordScanIds) {
      const boardKey = makeBoardKey(qid, scopeKey);
      const rec = sessionStore.get(boardKey);
      if (!rec || isRecordEmpty(rec)) continue;

      const stemStrokes = Array.isArray(rec.stem?.strokes)
        ? rec.stem.strokes.map(s => sanitizeStrokeForPack(s, 4)).filter(Boolean)
        : [];
      const subQuestionsStrokes = Array.isArray(rec.subQuestions?.strokes)
        ? rec.subQuestions.strokes.map(s => sanitizeStrokeForPack(s, 4)).filter(Boolean)
        : [];
      const scratchPages = (Array.isArray(rec.scratchPages) && rec.scratchPages.length > 0
        ? rec.scratchPages
        : [createEmptyBoardData()]
      ).map(pg => ({
        camera: {
          panX: roundNum(pg?.camera?.panX || 0, 1),
          panY: roundNum(pg?.camera?.panY || 0, 1),
          zoom: roundNum(pg?.camera?.zoom || 1, 3)
        },
        strokes: Array.isArray(pg?.strokes)
          ? pg.strokes.map(s => sanitizeStrokeForPack(s, 2)).filter(Boolean)
          : []
      }));

      const hasContent = stemStrokes.length > 0 || subQuestionsStrokes.length > 0 || scratchPages.some(pg => pg.strokes.length > 0);
      if (!hasContent) continue;

      const stemMeta = sanitizeAnchorMeta(rec.stem?.anchorMeta);
      const subQuestionsMeta = sanitizeAnchorMeta(rec.subQuestions?.anchorMeta);
      const recOut = {
        activeScratchPage: Math.max(0, Math.min(rec.activeScratchPage || 0, scratchPages.length - 1)),
        stem: stemMeta ? { strokes: stemStrokes, anchorMeta: stemMeta } : { strokes: stemStrokes },
        scratchPages
      };
      if (subQuestionsStrokes.length > 0) {
        recOut.subQuestions = subQuestionsMeta ? { strokes: subQuestionsStrokes, anchorMeta: subQuestionsMeta } : { strokes: subQuestionsStrokes };
      }
      records[qid] = recOut;
      boardCount++;
    }

    return {
      format: PACK_FORMAT,
      version: PACK_VERSION,
      exportedAt: new Date().toISOString(),
      subject,
      title,
      playlistIds: questionIds,
      currentIndex,
      compareQuestionId: options.compareQuestionId ? String(options.compareQuestionId) : null,
      boardPrefs,
      records,
      _meta: { boardCount }
    };
  }

  function validateInkPackPayload(raw) {
    let parsed = raw;
    if (typeof raw === 'string') {
      try {
        parsed = JSON.parse(raw);
      } catch (_) {
        return { ok: false, error: 'JSON 文件格式损坏，无法解析' };
      }
    }
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: '无效的备课板书包内容' };
    }
    if (parsed.format !== PACK_FORMAT) {
      return { ok: false, error: '文件不是有效的课堂备课板书包（format 不匹配）' };
    }
    if (parsed.version !== PACK_VERSION) {
      return { ok: false, error: `暂不支持的板书包版本：v${parsed.version}` };
    }
    if (!Array.isArray(parsed.playlistIds)) {
      return { ok: false, error: '备课板书包缺少有效题目队列（playlistIds）' };
    }
    if (!parsed.records || typeof parsed.records !== 'object') {
      return { ok: false, error: '备课板书包缺少板书记录（records）' };
    }

    const cleanRecords = {};
    let boardCount = 0;
    for (const [rawQid, rec] of Object.entries(parsed.records)) {
      if (!rec || typeof rec !== 'object') continue;
      const qid = String(rawQid);
      const stemStrokes = Array.isArray(rec.stem?.strokes)
        ? rec.stem.strokes.map(s => sanitizeStrokeForPack(s, 4)).filter(Boolean)
        : [];
      const subQuestionsStrokes = Array.isArray(rec.subQuestions?.strokes)
        ? rec.subQuestions.strokes.map(s => sanitizeStrokeForPack(s, 4)).filter(Boolean)
        : [];
      const scratchPages = (Array.isArray(rec.scratchPages) && rec.scratchPages.length > 0
        ? rec.scratchPages
        : [{ camera: { panX: 0, panY: 0, zoom: 1 }, strokes: [] }]
      ).map(pg => ({
        camera: {
          panX: roundNum(pg?.camera?.panX || 0, 1),
          panY: roundNum(pg?.camera?.panY || 0, 1),
          zoom: roundNum(pg?.camera?.zoom || 1, 3)
        },
        strokes: Array.isArray(pg?.strokes)
          ? pg.strokes.map(s => sanitizeStrokeForPack(s, 2)).filter(Boolean)
          : []
      }));
      if (stemStrokes.length > 0 || subQuestionsStrokes.length > 0 || scratchPages.some(pg => pg.strokes.length > 0)) {
        const stemMeta = sanitizeAnchorMeta(rec.stem?.anchorMeta);
        const subQuestionsMeta = sanitizeAnchorMeta(rec.subQuestions?.anchorMeta);
        const recClean = {
          activeScratchPage: Math.max(0, Math.min(rec.activeScratchPage || 0, scratchPages.length - 1)),
          stem: stemMeta ? { strokes: stemStrokes, anchorMeta: stemMeta } : { strokes: stemStrokes },
          scratchPages
        };
        if (subQuestionsStrokes.length > 0) {
          recClean.subQuestions = subQuestionsMeta ? { strokes: subQuestionsStrokes, anchorMeta: subQuestionsMeta } : { strokes: subQuestionsStrokes };
        }
        cleanRecords[qid] = recClean;
        boardCount++;
      }
    }

    const prefs = parsed.boardPrefs && typeof parsed.boardPrefs === 'object' ? parsed.boardPrefs : {};
    const pack = {
      format: PACK_FORMAT,
      version: PACK_VERSION,
      exportedAt: parsed.exportedAt || new Date().toISOString(),
      subject: ['math', 'physics', 'english'].includes(parsed.subject) ? parsed.subject : 'math',
      title: String(parsed.title || '导入的备课板书包').trim() || '导入的备课板书包',
      playlistIds: parsed.playlistIds.map(id => String(id)),
      currentIndex: Number.isFinite(parsed.currentIndex) ? Math.max(0, parsed.currentIndex) : 0,
      compareQuestionId: parsed.compareQuestionId ? String(parsed.compareQuestionId) : null,
      boardPrefs: {
        theme: prefs.theme === 'dark' ? 'dark' : 'light',
        scratchPattern: ['blank', 'grid', 'dot', 'ruled'].includes(prefs.scratchPattern) ? prefs.scratchPattern : 'grid',
        splitLeftPct: Number.isFinite(prefs.splitLeftPct) ? Math.max(25, Math.min(72, Math.round(prefs.splitLeftPct))) : 44
      },
      records: cleanRecords
    };

    return { ok: true, pack, boardCount };
  }

  async function importInkPackPayload(pack, options = {}) {
    const validation = validateInkPackPayload(pack);
    if (!validation.ok) {
      throw new Error(validation.error || '板书包校验失败');
    }
    const validPack = validation.pack;
    const targetScopeKey = options.targetScopeKey || '';
    const allowedSet = Array.isArray(options.allowedQuestionIds)
      ? new Set(options.allowedQuestionIds.map(id => String(id)))
      : null;
    const overwriteExisting = options.overwriteExisting !== false;

    let importedCount = 0;
    let skippedCount = 0;
    const totalInPack = Object.keys(validPack.records).length;
    const persistTasks = [];

    for (const [qid, recData] of Object.entries(validPack.records)) {
      if (allowedSet && !allowedSet.has(qid)) {
        skippedCount++;
        continue;
      }
      const boardKey = makeBoardKey(qid, targetScopeKey);
      if (!overwriteExisting && hasAnyInkForQuestion(qid, targetScopeKey)) {
        skippedCount++;
        continue;
      }

      const hydratedStem = hydrateBoardData(recData.stem);
      const hydratedSubQuestions = hydrateBoardData(recData.subQuestions);
      const rawPages = Array.isArray(recData.scratchPages) && recData.scratchPages.length > 0
        ? recData.scratchPages
        : [{}];
      const hydratedPages = rawPages.map(hydrateBoardData);
      const activePage = Math.max(0, Math.min(recData.activeScratchPage || 0, hydratedPages.length - 1));

      const existing = sessionStore.get(boardKey);
      if (existing) {
        existing.stem.strokes = hydratedStem.strokes;
        existing.stem.undoStack = [];
        existing.stem.redoStack = [];
        existing.stem.camera = hydratedStem.camera;
        if (hydratedStem.anchorMeta) existing.stem.anchorMeta = hydratedStem.anchorMeta;
        else delete existing.stem.anchorMeta;
        if (!existing.subQuestions) existing.subQuestions = createEmptyBoardData();
        existing.subQuestions.strokes = hydratedSubQuestions.strokes;
        existing.subQuestions.undoStack = [];
        existing.subQuestions.redoStack = [];
        existing.subQuestions.camera = hydratedSubQuestions.camera;
        if (hydratedSubQuestions.anchorMeta) existing.subQuestions.anchorMeta = hydratedSubQuestions.anchorMeta;
        else delete existing.subQuestions.anchorMeta;
        existing.scratchPages.splice(0, existing.scratchPages.length, ...hydratedPages);
        existing.activeScratchPage = activePage;
        existing.updatedAt = Date.now();
      } else {
        sessionStore.set(boardKey, {
          stem: hydratedStem,
          subQuestions: hydratedSubQuestions,
          scratchPages: hydratedPages,
          activeScratchPage: activePage,
          updatedAt: Date.now()
        });
      }

      importedCount++;
      persistTasks.push(persistQuestionNow(boardKey));
    }

    await Promise.all(persistTasks);
    notifySaveStatus('saved');
    return { importedCount, skippedCount, totalInPack };
  }

  // 页面启动即异步水合本地板书；离页/切后台时立即刷盘
  if (typeof window !== 'undefined') {
    hydrateFromLocal();
    window.addEventListener('pagehide', () => flushPendingSaves(true));
    window.addEventListener('beforeunload', () => flushPendingSaves(true));
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
          flushPendingSaves(true);
        }
      });
    }
  }

  // Draw dynamic infinite background pattern on canvas in world coordinates
  function drawInfinitePattern(ctx, cssW, cssH, camera, pattern, theme) {
    const isDark = theme === 'dark';
    ctx.save();
    ctx.fillStyle = isDark ? '#16191F' : '#FFFFFF';
    ctx.fillRect(0, 0, cssW, cssH);

    if (pattern === 'blank') {
      ctx.restore();
      return;
    }

    const { panX, panY, zoom } = camera;
    const minWX = -panX / zoom;
    const minWY = -panY / zoom;
    const maxWX = (cssW - panX) / zoom;
    const maxWY = (cssH - panY) / zoom;

    // Adaptive step so zoomed-out grid never turns into solid mud
    let step = pattern === 'ruled' ? 36 : (pattern === 'dot' ? 24 : GRID_STEP);
    if (step * zoom < 10) step *= 2;
    if (step * zoom < 10) step *= 2;

    const startX = Math.floor(minWX / step) * step;
    const startY = Math.floor(minWY / step) * step;

    if (pattern === 'grid') {
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.068)' : 'rgba(0, 113, 227, 0.095)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let wx = startX; wx <= maxWX; wx += step) {
        const sx = Math.round(wx * zoom + panX) + 0.5;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, cssH);
      }
      for (let wy = startY; wy <= maxWY; wy += step) {
        const sy = Math.round(wy * zoom + panY) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(cssW, sy);
      }
      ctx.stroke();
    } else if (pattern === 'dot') {
      ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(29, 29, 31, 0.22)';
      const r = Math.max(1, Math.min(2.2, 1.3 * zoom));
      for (let wx = startX; wx <= maxWX; wx += step) {
        const sx = wx * zoom + panX;
        for (let wy = startY; wy <= maxWY; wy += step) {
          const sy = wy * zoom + panY;
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pattern === 'ruled') {
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.085)' : 'rgba(0, 113, 227, 0.13)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let wy = startY; wy <= maxWY; wy += step) {
        const sy = Math.round(wy * zoom + panY) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(cssW, sy);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  // Draw a single vector element on ctx given `unitScale` (cssWidth for anchored, 1 for infinite)
  function drawStrokeOnCtx(ctx, stroke, unitScale, theme, isPreview, onImgLoaded, renderOpts) {
    if (!stroke || unitScale <= 0) return;
    const isInkSaving = Boolean(renderOpts && renderOpts.inkSaving);

    // Dynamic Function Plot Element (immune to eraser, backdrop layer)
    if (stroke.kind === 'funcplot') {
      const x = stroke.x * unitScale;
      const y = stroke.y * unitScale;
      const w = stroke.w * unitScale;
      const h = stroke.h * unitScale;
      if (w < 20 || h < 20) return;

      const isDark = theme === 'dark' && !isInkSaving;
      const xMin = Number.isFinite(stroke.xMin) ? stroke.xMin : -6;
      const xMax = Number.isFinite(stroke.xMax) ? stroke.xMax : 6;
      const yMin = Number.isFinite(stroke.yMin) ? stroke.yMin : -5;
      const yMax = Number.isFinite(stroke.yMax) ? stroke.yMax : 5;
      const xSpan = Math.max(0.5, xMax - xMin);
      const ySpan = Math.max(0.5, yMax - yMin);

      const padL = 22, padR = 16, padT = 18, padB = 20;
      const plotX = x + padL;
      const plotY = y + padT;
      const plotW = Math.max(20, w - padL - padR);
      const plotH = Math.max(20, h - padT - padB);
      const toPxX = (mx) => plotX + ((mx - xMin) / xSpan) * plotW;
      const toPxY = (my) => plotY + ((yMax - my) / ySpan) * plotH;

      ctx.save();
      const cx = x + w * 0.5;
      const cy = y + h * 0.5;
      if (stroke.rotation) {
        ctx.translate(cx, cy);
        ctx.rotate(stroke.rotation);
        ctx.translate(-cx, -cy);
      }

      // Card background
      ctx.fillStyle = isDark ? 'rgba(25, 29, 36, 0.94)' : 'rgba(255, 255, 255, 0.96)';
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(0, 0, 0, 0.12)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, 10);
      else ctx.rect(x, y, w, h);
      ctx.fill();
      ctx.stroke();

      // Clip to plot area for grid, axes & curves
      ctx.save();
      ctx.beginPath();
      ctx.rect(plotX - 2, plotY - 2, plotW + 4, plotH + 4);
      ctx.clip();

      // Integer grid lines
      const gridStepX = xSpan > 14 ? 2 : 1;
      const gridStepY = ySpan > 12 ? 2 : 1;
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 113, 227, 0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = Math.ceil(xMin / gridStepX) * gridStepX; gx <= xMax; gx += gridStepX) {
        const px = Math.round(toPxX(gx)) + 0.5;
        ctx.moveTo(px, plotY);
        ctx.lineTo(px, plotY + plotH);
      }
      for (let gy = Math.ceil(yMin / gridStepY) * gridStepY; gy <= yMax; gy += gridStepY) {
        const py = Math.round(toPxY(gy)) + 0.5;
        ctx.moveTo(plotX, py);
        ctx.lineTo(plotX + plotW, py);
      }
      ctx.stroke();

      // Coordinate axes
      const axisColor = isDark ? 'rgba(245, 245, 247, 0.85)' : '#1D1D1F';
      const ox = toPxX(0);
      const oy = toPxY(0);
      const head = 7;
      ctx.strokeStyle = axisColor;
      ctx.fillStyle = axisColor;
      ctx.lineWidth = 1.5;

      if (oy >= plotY && oy <= plotY + plotH) {
        ctx.beginPath();
        ctx.moveTo(plotX, oy);
        ctx.lineTo(plotX + plotW, oy);
        ctx.lineTo(plotX + plotW - head, oy - head * 0.5);
        ctx.moveTo(plotX + plotW, oy);
        ctx.lineTo(plotX + plotW - head, oy + head * 0.5);
        ctx.stroke();
      }
      if (ox >= plotX && ox <= plotX + plotW) {
        ctx.beginPath();
        ctx.moveTo(ox, plotY + plotH);
        ctx.lineTo(ox, plotY);
        ctx.lineTo(ox - head * 0.5, plotY + head);
        ctx.moveTo(ox, plotY);
        ctx.lineTo(ox + head * 0.5, plotY + head);
        ctx.stroke();
      }

      // Tick labels
      ctx.font = '500 10px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = isDark ? 'rgba(229, 229, 234, 0.72)' : 'rgba(66, 66, 69, 0.78)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      if (oy >= plotY && oy <= plotY + plotH) {
        for (let gx = Math.ceil(xMin / gridStepX) * gridStepX; gx <= xMax; gx += gridStepX) {
          if (gx === 0) continue;
          const px = toPxX(gx);
          if (px > plotX + 12 && px < plotX + plotW - 14) {
            ctx.fillText(String(gx), px, Math.min(plotY + plotH - 12, oy + 4));
          }
        }
      }
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      if (ox >= plotX && ox <= plotX + plotW) {
        for (let gy = Math.ceil(yMin / gridStepY) * gridStepY; gy <= yMax; gy += gridStepY) {
          if (gy === 0) continue;
          const py = toPxY(gy);
          if (py > plotY + 12 && py < plotY + plotH - 10) {
            ctx.fillText(String(gy), Math.max(plotX + 16, ox - 5), py);
          }
        }
      }
      if (ox >= plotX && ox <= plotX + plotW && oy >= plotY && oy <= plotY + plotH) {
        ctx.font = 'italic 600 11px Georgia, serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'top';
        ctx.fillText('O', ox - 4, oy + 3);
      }
      ctx.font = 'italic 600 12px Georgia, serif';
      ctx.fillStyle = axisColor;
      if (oy >= plotY && oy <= plotY + plotH) {
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText('x', plotX + plotW - 2, oy - 6);
      }
      if (ox >= plotX && ox <= plotX + plotW) {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('y', ox + 7, plotY + 2);
      }

      // Plot curves with asymptote-safe discontinuity breaking
      const curves = Array.isArray(stroke.curves) ? stroke.curves : [];
      const params = stroke.params || {};
      const samples = Math.max(180, Math.min(720, Math.round(plotW * 1.2)));
      const maxJumpY = ySpan * 1.15;
      const clampYLo = yMin - ySpan * 2.5;
      const clampYHi = yMax + ySpan * 2.5;

      for (const curve of curves) {
        if (!curve || !curve.expr || !curve.expr.trim()) continue;
        const compiled = getCompiledMathExpression(curve.expr);
        if (!compiled.ok) continue;

        const curveColor = resolveColor(curve.colorKey || 'blue', isDark ? 'dark' : 'light', false);
        ctx.strokeStyle = curveColor;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();

        let penDown = false;
        let prevY = NaN;
        for (let i = 0; i <= samples; i++) {
          const mx = xMin + (i / samples) * xSpan;
          const my = compiled.evalAt(mx, params);
          if (!Number.isFinite(my) || my < clampYLo || my > clampYHi) {
            penDown = false;
            prevY = NaN;
            continue;
          }
          if (penDown && Number.isFinite(prevY) && Math.abs(my - prevY) > maxJumpY) {
            // Discontinuity / vertical asymptote (e.g. y = k/x at x = 0)
            penDown = false;
          }
          const px = toPxX(mx);
          const py = toPxY(my);
          if (!penDown) {
            ctx.moveTo(px, py);
            penDown = true;
          } else {
            ctx.lineTo(px, py);
          }
          prevY = my;
        }
        ctx.stroke();
      }
      ctx.restore(); // end plot clip

      // Top-right legend chip showing active equations
      const validCurves = curves.filter(c => c && c.expr && c.expr.trim() && getCompiledMathExpression(c.expr).ok);
      if (validCurves.length > 0 && w >= 200) {
        ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const lineH = 16;
        const legendLines = validCurves.map(c => ({
          text: `y = ${normalizeMathExprInput(c.expr)}`,
          color: resolveColor(c.colorKey || 'blue', isDark ? 'dark' : 'light', false)
        }));
        let maxTextW = 0;
        for (const item of legendLines) {
          maxTextW = Math.max(maxTextW, ctx.measureText(item.text).width);
        }
        const legW = Math.min(w * 0.56, maxTextW + 24);
        const legH = legendLines.length * lineH + 8;
        const legX = x + w - legW - 8;
        const legY = y + 8;
        ctx.fillStyle = isDark ? 'rgba(20, 23, 29, 0.84)' : 'rgba(255, 255, 255, 0.88)';
        ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(legX, legY, legW, legH, 6);
        else ctx.rect(legX, legY, legW, legH);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        legendLines.forEach((item, idx) => {
          const ly = legY + 4 + idx * lineH + lineH * 0.5;
          ctx.fillStyle = item.color;
          ctx.beginPath();
          ctx.arc(legX + 9, ly, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = isDark ? '#F5F5F7' : '#1D1D1F';
          ctx.fillText(item.text, legX + 17, ly, legW - 22);
        });
      }

      // Lock badge when locked
      if (stroke.locked && !isPreview) {
        ctx.globalAlpha = 0.72;
        const bx = x + w - 12;
        const by = y + h - 12;
        ctx.fillStyle = isDark ? 'rgba(28, 31, 38, 0.82)' : 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.22)' : 'rgba(0, 0, 0, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bx, by, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#64D2FF' : '#0071E3';
        ctx.font = '11px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🔒', bx, by + 0.5);
      }

      ctx.restore();
      return;
    }

    // Pinned Image Element (supports 原图 / 透明去白底 / 黑板反色去底 + 淡化 + 锁定微标)
    if (stroke.kind === 'image') {
      const rawImg = getLoadedImage(stroke.src, onImgLoaded);
      const effectiveMode = isInkSaving
        ? (stroke.blendMode === 'transparent' ? 'transparent' : 'normal')
        : resolveImageBlendMode(stroke.blendMode, theme);
      const proc = rawImg ? getProcessedImageCanvas(rawImg, stroke.src, effectiveMode) : null;
      const x = stroke.x * unitScale;
      const y = stroke.y * unitScale;
      const w = stroke.w * unitScale;
      const h = stroke.h * unitScale;
      ctx.save();
      const cx = x + w * 0.5;
      const cy = y + h * 0.5;
      if (stroke.rotation) {
        ctx.translate(cx, cy);
        ctx.rotate(stroke.rotation);
        ctx.translate(-cx, -cy);
      }
      if (stroke.opacity != null && stroke.opacity < 1) {
        ctx.globalAlpha *= stroke.opacity;
      }
      if (effectiveMode === 'normal') {
        ctx.fillStyle = theme === 'dark' ? 'rgba(255, 255, 255, 0.96)' : '#FFFFFF';
        ctx.strokeStyle = theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.09)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(x - 6, y - 6, w + 12, h + 12, 8) : ctx.rect(x - 6, y - 6, w + 12, h + 12);
        ctx.fill();
        ctx.stroke();
      }
      if (proc && proc.source) {
        ctx.save();
        // If file:// canvas is momentarily tainted before Base64 finishes loading, use native blend modes!
        if (proc.fallbackComposite) {
          if (effectiveMode === 'transparent') {
            ctx.globalCompositeOperation = 'multiply';
          } else if (effectiveMode === 'invert') {
            ctx.filter = 'invert(1)';
            ctx.globalCompositeOperation = 'screen';
          }
        }
        ctx.drawImage(proc.source, x, y, w, h);
        ctx.restore();
      }
      // Subtle lock badge at bottom-right corner when locked (click to unlock in lasso mode)
      if (stroke.locked && !isPreview) {
        ctx.globalAlpha *= 0.72;
        const bx = x + w - 12;
        const by = y + h - 12;
        ctx.fillStyle = theme === 'dark' ? 'rgba(28, 31, 38, 0.82)' : 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = theme === 'dark' ? 'rgba(255, 255, 255, 0.22)' : 'rgba(0, 0, 0, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bx, by, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = theme === 'dark' ? '#64D2FF' : '#0071E3';
        ctx.font = '11px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🔒', bx, by + 0.5);
      }
      ctx.restore();
      return;
    }

    // Text / Formula Element
    if (stroke.kind === 'text') {
      const x = stroke.x * unitScale;
      const y = stroke.y * unitScale;
      const w = stroke.w * unitScale;
      const h = stroke.h * unitScale;
      const fontSize = (stroke.fontSize || 20) * (unitScale === 1 ? 1 : 1);
      const color = resolveColor(stroke.colorKey, theme, false);
      const formatted = formatInlineMathForCanvas(stroke.text || '');
      const lines = formatted.split('\n');

      ctx.save();
      const cx = x + w * 0.5;
      const cy = y + h * 0.5;
      if (stroke.rotation) {
        ctx.translate(cx, cy);
        ctx.rotate(stroke.rotation);
        ctx.translate(-cx, -cy);
      }
      ctx.fillStyle = color;
      ctx.font = `500 ${fontSize}px -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif`;
      ctx.textBaseline = 'top';
      const lineH = fontSize * 1.42;
      for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], x + 4, y + 4 + i * lineH);
      }
      ctx.restore();
      return;
    }

    const isHl = stroke.kind === 'highlighter';
    const color = resolveColor(stroke.colorKey, theme, isHl);
    const baseW = stroke.width || 3.5;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;

    if (isHl) {
      if (theme !== 'dark') {
        ctx.globalCompositeOperation = 'multiply';
        ctx.globalAlpha *= 0.36;
      } else {
        ctx.globalAlpha *= 0.28;
      }
      const hlW = baseW * 3.8;
      ctx.lineWidth = hlW;
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      const pts = stroke.points || [];
      if (pts.length === 1) {
        const x0 = pts[0].x * unitScale;
        const y0 = pts[0].y * unitScale;
        ctx.fillRect(x0 - hlW * 0.28, y0 - hlW * 0.5, hlW * 0.56, hlW);
      } else if (pts.length >= 2) {
        ctx.beginPath();
        ctx.moveTo(pts[0].x * unitScale, pts[0].y * unitScale);
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = ((pts[i].x + pts[i + 1].x) * 0.5) * unitScale;
          const yc = ((pts[i].y + pts[i + 1].y) * 0.5) * unitScale;
          ctx.quadraticCurveTo(pts[i].x * unitScale, pts[i].y * unitScale, xc, yc);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x * unitScale, last.y * unitScale);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    if (stroke.kind === 'pen') {
      const pts = stroke.points || [];
      if (pts.length === 0) {
        ctx.restore();
        return;
      }
      if (pts.length === 1) {
        const p0 = pts[0].p !== undefined ? pts[0].p : 0.56;
        let r;
        if (stroke.monoline) {
          r = Math.max(1.25, baseW * 0.56);
        } else if (stroke.hwPressure) {
          r = Math.max(1.05, baseW * (0.30 + Math.pow(Math.max(0.04, Math.min(1, p0)), 0.86) * 0.72));
        } else {
          r = Math.max(1.3, baseW * 0.56);
        }
        ctx.beginPath();
        ctx.arc(pts[0].x * unitScale, pts[0].y * unitScale, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      if (stroke.monoline) {
        ctx.lineWidth = baseW;
        ctx.beginPath();
        ctx.moveTo(pts[0].x * unitScale, pts[0].y * unitScale);
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = ((pts[i].x + pts[i + 1].x) * 0.5) * unitScale;
          const yc = ((pts[i].y + pts[i + 1].y) * 0.5) * unitScale;
          ctx.quadraticCurveTo(pts[i].x * unitScale, pts[i].y * unitScale, xc, yc);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x * unitScale, last.y * unitScale);
        ctx.stroke();
      } else {
        renderCalligraphicPenStroke(ctx, stroke, unitScale, isPreview);
      }
      ctx.restore();
      return;
    }

    if (stroke.kind === 'polygon') {
      const pts = stroke.points || [];
      if (pts.length >= 2) {
        ctx.lineWidth = baseW;
        ctx.beginPath();
        ctx.moveTo(pts[0].x * unitScale, pts[0].y * unitScale);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x * unitScale, pts[i].y * unitScale);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    // Geometric shapes
    const x1 = stroke.x1 * unitScale;
    const y1 = stroke.y1 * unitScale;
    const x2 = stroke.x2 * unitScale;
    const y2 = stroke.y2 * unitScale;
    ctx.lineWidth = baseW;

    if (stroke.kind === 'line') {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    } else if (stroke.kind === 'dashed') {
      ctx.setLineDash([Math.max(8, baseW * 3), Math.max(6, baseW * 2.2)]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    } else if (stroke.kind === 'arrow') {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const headLen = Math.max(12, baseW * 4.2);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
      ctx.stroke();
    } else if (stroke.kind === 'rect') {
      ctx.beginPath();
      ctx.strokeRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
    } else if (stroke.kind === 'ellipse') {
      const ecx = (x1 + x2) * 0.5;
      const ecy = (y1 + y2) * 0.5;
      const rx = Math.max(1, Math.abs(x2 - x1) * 0.5);
      const ry = Math.max(1, Math.abs(y2 - y1) * 0.5);
      ctx.beginPath();
      if (typeof ctx.ellipse === 'function') {
        ctx.ellipse(ecx, ecy, rx, ry, 0, 0, Math.PI * 2);
      } else {
        ctx.save();
        ctx.translate(ecx, ecy);
        ctx.scale(rx, ry);
        ctx.arc(0, 0, 1, 0, Math.PI * 2);
        ctx.restore();
      }
      ctx.stroke();
    } else if (stroke.kind === 'circle') {
      const r = Math.hypot(x2 - x1, y2 - y1);
      ctx.beginPath();
      ctx.arc(x1, y1, r, 0, Math.PI * 2);
      ctx.stroke();
      if (isPreview) {
        ctx.save();
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      }
      if (stroke.showCenterDot !== false) {
        ctx.beginPath();
        ctx.arc(x1, y1, Math.max(2, baseW * 0.7), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (stroke.kind === 'axes') {
      const left = Math.min(x1, x2);
      const right = Math.max(x1, x2);
      const top = Math.min(y1, y2);
      const bottom = Math.max(y1, y2);
      const boxW = right - left;
      const boxH = bottom - top;
      if (boxW > 12 && boxH > 12) {
        const cx = (left + right) * 0.5;
        const cy = (top + bottom) * 0.5;
        const head = Math.max(9, baseW * 3.0);

        ctx.beginPath();
        ctx.moveTo(left, cy);
        ctx.lineTo(right, cy);
        ctx.lineTo(right - head, cy - head * 0.55);
        ctx.moveTo(right, cy);
        ctx.lineTo(right - head, cy + head * 0.55);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, bottom);
        ctx.lineTo(cx, top);
        ctx.lineTo(cx - head * 0.55, top + head);
        ctx.moveTo(cx, top);
        ctx.lineTo(cx + head * 0.55, top + head);
        ctx.stroke();

        const step = Math.max(24, Math.min(44, Math.round(Math.min(boxW, boxH) / 7)));
        ctx.save();
        ctx.lineWidth = Math.max(1.2, baseW * 0.55);
        ctx.beginPath();
        for (let tx = cx + step; tx < right - head - 4; tx += step) {
          ctx.moveTo(tx, cy - 4); ctx.lineTo(tx, cy + 4);
        }
        for (let tx = cx - step; tx > left + 4; tx -= step) {
          ctx.moveTo(tx, cy - 4); ctx.lineTo(tx, cy + 4);
        }
        for (let ty = cy - step; ty > top + head + 4; ty -= step) {
          ctx.moveTo(cx - 4, ty); ctx.lineTo(cx + 4, ty);
        }
        for (let ty = cy + step; ty < bottom - 4; ty += step) {
          ctx.moveTo(cx - 4, ty); ctx.lineTo(cx + 4, ty);
        }
        ctx.stroke();

        ctx.font = `italic 600 ${Math.max(13, Math.round(baseW * 4.4))}px Georgia, serif`;
        ctx.textBaseline = 'middle';
        ctx.fillText('x', right - 10, cy + 16);
        ctx.fillText('y', cx + 12, top + 10);
        ctx.fillText('O', cx - 16, cy + 15);
        ctx.restore();
      }
    } else if (stroke.kind === 'perp') {
      const { p1, pc, p2 } = computePerpVertices(x1, y1, x2, y2);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(pc.x, pc.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      if (isPreview) {
        ctx.save();
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(p1.x, p1.y);
        ctx.moveTo(x1, y1);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.restore();
      }
    } else if (stroke.kind === 'angle_arc') {
      const geom = resolveAngleArcGeometry(stroke, unitScale);
      ctx.beginPath();
      ctx.arc(geom.cx, geom.cy, geom.r, geom.startAng, geom.endAng, geom.anticlockwise);
      ctx.stroke();
      if (stroke.doubleMark) {
        const r2 = geom.r + Math.max(5.5, baseW * 1.9);
        ctx.beginPath();
        ctx.arc(geom.cx, geom.cy, r2, geom.startAng, geom.endAng, geom.anticlockwise);
        ctx.stroke();
      }
      if (isPreview) {
        ctx.save();
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.globalAlpha = 0.48;
        ctx.beginPath();
        const guideR = geom.r + 10;
        ctx.moveTo(geom.cx, geom.cy);
        ctx.lineTo(geom.cx + guideR * Math.cos(geom.startAng), geom.cy + guideR * Math.sin(geom.startAng));
        ctx.moveTo(geom.cx, geom.cy);
        ctx.lineTo(geom.cx + guideR * Math.cos(geom.endAng), geom.cy + guideR * Math.sin(geom.endAng));
        ctx.stroke();
        ctx.beginPath();
        ctx.setLineDash([]);
        ctx.globalAlpha = 0.72;
        ctx.arc(geom.cx, geom.cy, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (stroke.kind === 'tick_mark') {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      const ang = dist > 1 ? Math.atan2(dy, dx) : 0;
      const halfLen = Math.max(7, Math.min(20, dist * 0.45));
      const perpX = -Math.sin(ang);
      const perpY = Math.cos(ang);
      const dirX = Math.cos(ang);
      const dirY = Math.sin(ang);
      const drawOneTick = (cx0, cy0) => {
        ctx.beginPath();
        ctx.moveTo(cx0 - perpX * halfLen, cy0 - perpY * halfLen);
        ctx.lineTo(cx0 + perpX * halfLen, cy0 + perpY * halfLen);
        ctx.stroke();
      };
      if (stroke.doubleMark) {
        const gap = Math.max(3.8, baseW * 1.25);
        drawOneTick(x1 - dirX * gap, y1 - dirY * gap);
        drawOneTick(x1 + dirX * gap, y1 + dirY * gap);
      } else {
        drawOneTick(x1, y1);
      }
    }

    ctx.restore();
  }

  function hitTestStroke(stroke, px, py, unitScale, radius) {
    if (!stroke || unitScale <= 0) return false;
    const tol = Math.max(radius, (stroke.width || 3.5) * (stroke.kind === 'highlighter' ? 2.5 : 1.4));

    if (stroke.kind === 'image' || stroke.kind === 'text' || stroke.kind === 'funcplot') {
      const b = getElementBounds(stroke, unitScale);
      if (!b) return false;
      return px >= b.minX * unitScale - tol && px <= b.maxX * unitScale + tol &&
             py >= b.minY * unitScale - tol && py <= b.maxY * unitScale + tol;
    }

    if (stroke.kind === 'pen' || stroke.kind === 'highlighter') {
      const pts = stroke.points || [];
      if (pts.length === 0) return false;
      if (pts.length === 1) {
        return Math.hypot(px - pts[0].x * unitScale, py - pts[0].y * unitScale) <= tol;
      }
      for (let i = 1; i < pts.length; i++) {
        if (distToSegment(px, py, pts[i - 1].x * unitScale, pts[i - 1].y * unitScale, pts[i].x * unitScale, pts[i].y * unitScale) <= tol) {
          return true;
        }
      }
      return false;
    }

    if (stroke.kind === 'polygon') {
      const pts = stroke.points || [];
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        if (distToSegment(px, py, a.x * unitScale, a.y * unitScale, b.x * unitScale, b.y * unitScale) <= tol) return true;
      }
      return false;
    }

    const x1 = stroke.x1 * unitScale, y1 = stroke.y1 * unitScale;
    const x2 = stroke.x2 * unitScale, y2 = stroke.y2 * unitScale;

    if (stroke.kind === 'line' || stroke.kind === 'dashed' || stroke.kind === 'arrow') {
      return distToSegment(px, py, x1, y1, x2, y2) <= tol;
    }
    if (stroke.kind === 'rect') {
      const l = Math.min(x1, x2), r = Math.max(x1, x2);
      const t = Math.min(y1, y2), b = Math.max(y1, y2);
      return (
        distToSegment(px, py, l, t, r, t) <= tol ||
        distToSegment(px, py, r, t, r, b) <= tol ||
        distToSegment(px, py, r, b, l, b) <= tol ||
        distToSegment(px, py, l, b, l, t) <= tol
      );
    }
    if (stroke.kind === 'ellipse') {
      const ecx = (x1 + x2) * 0.5;
      const ecy = (y1 + y2) * 0.5;
      const rx = Math.max(3, Math.abs(x2 - x1) * 0.5);
      const ry = Math.max(3, Math.abs(y2 - y1) * 0.5);
      const nx = (px - ecx) / rx;
      const ny = (py - ecy) / ry;
      const normDist = Math.hypot(nx, ny);
      const approxR = (rx + ry) * 0.5;
      return Math.abs(normDist - 1) * approxR <= tol;
    }
    if (stroke.kind === 'circle') {
      const radiusC = Math.hypot(x2 - x1, y2 - y1);
      const distC = Math.hypot(px - x1, py - y1);
      return Math.abs(distC - radiusC) <= tol || (stroke.showCenterDot !== false && distC <= tol);
    }
    if (stroke.kind === 'axes') {
      const l = Math.min(x1, x2), r = Math.max(x1, x2);
      const t = Math.min(y1, y2), b = Math.max(y1, y2);
      const cx = (l + r) * 0.5, cy = (t + b) * 0.5;
      return distToSegment(px, py, l, cy, r, cy) <= tol || distToSegment(px, py, cx, t, cx, b) <= tol;
    }
    if (stroke.kind === 'perp') {
      const { p1, pc, p2 } = computePerpVertices(x1, y1, x2, y2);
      return distToSegment(px, py, p1.x, p1.y, pc.x, pc.y) <= tol ||
             distToSegment(px, py, pc.x, pc.y, p2.x, p2.y) <= tol;
    }
    if (stroke.kind === 'angle_arc') {
      const geom = resolveAngleArcGeometry(stroke, unitScale);
      const distC = Math.hypot(px - geom.cx, py - geom.cy);
      const r2 = stroke.doubleMark ? geom.r + Math.max(5.5, (stroke.width || 3.5) * 1.9) : geom.r;
      if (Math.abs(distC - geom.r) > tol && Math.abs(distC - r2) > tol) return false;
      const ptAng = Math.atan2(py - geom.cy, px - geom.cx);
      const rel = normalizeAngleSigned(ptAng - geom.startAng);
      const padAng = Math.min(0.35, (tol + 4) / Math.max(12, geom.r));
      if (geom.sweep >= 0) {
        const posRel = rel < -padAng ? rel + Math.PI * 2 : rel;
        return posRel >= -padAng && posRel <= geom.sweep + padAng;
      }
      const negRel = rel > padAng ? rel - Math.PI * 2 : rel;
      return negRel <= padAng && negRel >= geom.sweep - padAng;
    }
    if (stroke.kind === 'tick_mark') {
      const dx = x2 - x1, dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      const ang = dist > 1 ? Math.atan2(dy, dx) : 0;
      const halfLen = Math.max(7, Math.min(20, dist * 0.45));
      const perpX = -Math.sin(ang), perpY = Math.cos(ang);
      return distToSegment(px, py, x1 - perpX * halfLen, y1 - perpY * halfLen, x1 + perpX * halfLen, y1 + perpY * halfLen) <= tol + (stroke.doubleMark ? 5 : 0);
    }
    return false;
  }

  // Synthesize subtle, smooth GoodNotes-style gel-pen micro-pressure for flat-pressure legacy strokes
  function synthesizeCalligraphicPressures(scaledPts) {
    const n = scaledPts.length;
    if (n < 2) return scaledPts;
    const segLens = new Array(n - 1);
    let sumLen = 0;
    for (let i = 0; i < n - 1; i++) {
      const l = Math.hypot(scaledPts[i + 1].x - scaledPts[i].x, scaledPts[i + 1].y - scaledPts[i].y);
      segLens[i] = l;
      sumLen += l;
    }
    const avgLen = Math.max(1.2, sumLen / Math.max(1, n - 1));
    const rawP = new Array(n);
    for (let i = 0; i < n; i++) {
      const lPrev = i > 0 ? segLens[i - 1] : segLens[0];
      const lNext = i < n - 1 ? segLens[i] : segLens[n - 2];
      const localLen = (lPrev + lNext) * 0.5;
      const speedRatio = Math.min(2.0, localLen / Math.max(1.0, avgLen));
      let p = 0.56 - 0.14 * (speedRatio / 2.0);
      rawP[i] = Math.max(0.38, Math.min(0.62, p));
    }
    // Gentle flick taper ONLY if final segments were fast & stroke is long enough
    if (sumLen >= 22 && n >= 4 && segLens[n - 2] > avgLen * 1.18) {
      rawP[n - 1] = 0.14;
      rawP[n - 2] = Math.min(rawP[n - 2], 0.30);
    }
    const out = new Array(n);
    for (let i = 0; i < n; i++) {
      const pL = rawP[Math.max(0, i - 1)];
      const pC = rawP[i];
      const pR = rawP[Math.min(n - 1, i + 1)];
      out[i] = { x: scaledPts[i].x, y: scaledPts[i].y, p: (i === n - 1 && rawP[n - 1] < 0.2) ? rawP[n - 1] : (pL * 0.25 + pC * 0.5 + pR * 0.25) };
    }
    return out;
  }

  // Pen-lift micro-hook trimming + exit-speed tapering (悬针出锋 vs 垂露收笔)
  function finalizePenStrokeOnLift(stroke, unitScale, zoom, sampleTimes, endScreenPt, endTs, lastSpeed, screenToWorldFn, rawScreenPts) {
    if (!stroke || stroke.kind !== 'pen' || !Array.isArray(stroke.points) || stroke.points.length === 0) return;
    const pts = stroke.points;
    const scale = Math.max(0.0001, unitScale * (zoom || 1));
    const times = Array.isArray(sampleTimes) && sampleTimes.length === pts.length ? sampleTimes : null;
    const rawPts = Array.isArray(rawScreenPts) && rawScreenPts.length === pts.length ? rawScreenPts : null;

    const totalLenPx = () => {
      let len = 0;
      for (let i = 1; i < pts.length; i++) {
        len += Math.hypot((pts[i].x - pts[i - 1].x) * scale, (pts[i].y - pts[i - 1].y) * scale);
      }
      return len;
    };

    // 1. Short dot / tiny stroke endpoint completion
    let totalPx = totalLenPx();
    if (totalPx < 12 && endScreenPt && typeof screenToWorldFn === 'function') {
      const last = pts[pts.length - 1];
      const endW = screenToWorldFn(endScreenPt.x, endScreenPt.y);
      const dPx = Math.hypot((endW.x - last.x) * scale, (endW.y - last.y) * scale);
      if (dPx >= 0.8 && dPx <= 5.0) {
        last.x = last.x + (endW.x - last.x) * 0.65;
        last.y = last.y + (endW.y - last.y) * 0.65;
        totalPx = totalLenPx();
      }
    }

    // 2. Trim pen-lift electromagnetic micro-hooks at the end of longer strokes
    if (pts.length >= 4 && totalPx >= 26) {
      for (let pass = 0; pass < 2 && pts.length >= 4; pass++) {
        const n = pts.length;
        const pLast = pts[n - 1];
        const pPrev = pts[n - 2];
        const tailDx = (pLast.x - pPrev.x) * scale;
        const tailDy = (pLast.y - pPrev.y) * scale;
        const tailLen = Math.hypot(tailDx, tailDy);
        if (tailLen < 0.05) {
          pts.pop();
          if (times) times.pop();
          if (rawPts) rawPts.pop();
          continue;
        }
        const tailDt = times ? Math.max(0, times[n - 1] - times[n - 2]) : 20;

        const isHookFor = (arr, sMul) => {
          const lp = arr[n - 1], pp = arr[n - 2];
          const tdx = (lp.x - pp.x) * sMul;
          const tdy = (lp.y - pp.y) * sMul;
          const tLen = Math.hypot(tdx, tdy);
          if (tLen < 0.05) return false;
          let bDist = 0;
          let iIdx = n - 2;
          while (iIdx > 0 && bDist < 22) {
            const st = Math.hypot((arr[iIdx].x - arr[iIdx - 1].x) * sMul, (arr[iIdx].y - arr[iIdx - 1].y) * sMul);
            if (bDist + st > 22 && bDist >= 8) break;
            bDist += st;
            iIdx--;
          }
          const rp = arr[iIdx];
          const idx = (pp.x - rp.x) * sMul;
          const idy = (pp.y - rp.y) * sMul;
          const iLen = Math.hypot(idx, idy);
          if (iLen < 4) return false;
          const cosT = Math.max(-1, Math.min(1, (idx * tdx + idy * tdy) / (iLen * tLen)));
          const deg = Math.acos(cosT) * (180 / Math.PI);
          return (tLen <= 5.8 && tailDt <= 45 && deg > 66)
            || (tLen <= 7.2 && tailDt <= 38 && deg > 102);
        };

        if (!isHookFor(pts, scale) && !(rawPts && isHookFor(rawPts, 1))) break;

        pts.pop();
        if (times) times.pop();
        if (rawPts) rawPts.pop();
      }
      totalPx = totalLenPx();
    }

    // 3. Exit-speed tapering (flick = sharp taper, pause = neat rounded close)
    if (!stroke.monoline && pts.length >= 3) {
      const lastIdx = pts.length - 1;
      const lastTs = times ? times[lastIdx] : (endTs || 0);
      const pauseMs = (endTs && times) ? Math.max(0, endTs - lastTs) : 0;

      // Measure exit speed over last 15..35ms window
      let exitSpd = lastSpeed || 0;
      if (times) {
        let distAcc = 0;
        let dtAcc = 0;
        let idx = lastIdx;
        while (idx > 0 && dtAcc < 35) {
          const step = Math.hypot((pts[idx].x - pts[idx - 1].x) * scale, (pts[idx].y - pts[idx - 1].y) * scale);
          const dt = Math.max(0.5, times[idx] - times[idx - 1]);
          distAcc += step;
          dtAcc += dt;
          idx--;
          if (dtAcc >= 15) break;
        }
        if (dtAcc > 0.5) {
          exitSpd = Math.max(exitSpd * 0.5, distAcc / dtAcc);
        }
      }

      // Only fast flick lifts produce a sharp tapered exit (仅快划收笔自然出锋); normal lifts stay clean & round!
      // When hardware pressure is present, hardware lift already decays pressure naturally—only assist genuine fast flicks.
      const flickThreshold = stroke.hwPressure ? 0.40 : 0.34;
      const flick = (pauseMs > 45 || totalPx < 15)
        ? 0
        : Math.max(0, Math.min(1, (exitSpd - flickThreshold) / 0.65));
      if (flick > 0.04) {
        stroke.flickEnd = true;
        const taperPx = Math.min(totalPx * 0.30, 4 + flick * 14);
        const endFloor = Math.max(0.04, 0.22 - flick * 0.18);
        const pPrev = pts[pts.length - 2];
        const pLast = pts[pts.length - 1];
        const tailLen = Math.hypot((pLast.x - pPrev.x) * scale, (pLast.y - pPrev.y) * scale);
        if (tailLen > 4.5) {
          const insertCount = tailLen > 11 ? 2 : 1;
          const origLast = { x: pLast.x, y: pLast.y, p: pLast.p };
          pts.pop();
          for (let k = 1; k <= insertCount; k++) {
            const frac = k / (insertCount + 1);
            pts.push({
              x: pPrev.x + (origLast.x - pPrev.x) * frac,
              y: pPrev.y + (origLast.y - pPrev.y) * frac,
              p: pPrev.p + (origLast.p - pPrev.p) * frac
            });
          }
          pts.push(origLast);
        }
        let acc = 0;
        for (let i = pts.length - 1; i >= 0; i--) {
          if (i < pts.length - 1) {
            acc += Math.hypot((pts[i + 1].x - pts[i].x) * scale, (pts[i + 1].y - pts[i].y) * scale);
          }
          if (acc > taperPx) break;
          const t = taperPx > 0 ? Math.min(1, acc / taperPx) : 1;
          const ease = Math.sin(t * Math.PI * 0.5);
          const targetP = endFloor + (Math.max(endFloor, pts[i].p) - endFloor) * ease;
          pts[i].p = Math.max(0.04, Math.min(pts[i].p, targetP));
        }
      }
    }
  }

  // Continuous variable-width calligraphic ribbon renderer (single ctx.fill() path)
  function renderCalligraphicPenStroke(ctx, stroke, unitScale, isPreview) {
    const rawPts = stroke.points || [];
    if (rawPts.length < 2) return;
    const baseW = stroke.width || 3.5;

    let minP = Infinity, maxP = -Infinity;
    let scaledPts = new Array(rawPts.length);
    for (let i = 0; i < rawPts.length; i++) {
      const pVal = rawPts[i].p !== undefined ? rawPts[i].p : 0.55;
      if (pVal < minP) minP = pVal;
      if (pVal > maxP) maxP = pVal;
      scaledPts[i] = {
        x: rawPts[i].x * unitScale,
        y: rawPts[i].y * unitScale,
        p: Math.max(0.03, Math.min(1, pVal))
      };
    }

    // Auto-upgrade flat-pressure historical strokes (only non-hw strokes sitting at default ~0.50..0.56)
    if (!stroke.hwPressure && scaledPts.length >= 3 && (maxP - minP) < 0.02 && minP > 0.46 && maxP < 0.60) {
      scaledPts = synthesizeCalligraphicPressures(scaledPts);
    }

    // Corner-preserving 2-pass Gaussian centerline stabilization + 2-pass radius smoothing
    // Eliminates plastic-tablet hand micro-tremor & corrugated edge ripples while keeping loops round and tips pinned!
    if (scaledPts.length >= 3) {
      for (let pass = 0; pass < 2; pass++) {
        const nextPts = new Array(scaledPts.length);
        nextPts[0] = { x: scaledPts[0].x, y: scaledPts[0].y, p: (scaledPts[0].p * 0.7 + scaledPts[1].p * 0.3) };
        const lastIdx = scaledPts.length - 1;
        for (let i = 1; i < lastIdx; i++) {
          const prev = scaledPts[i - 1];
          const cur = scaledPts[i];
          const nxt = scaledPts[i + 1];
          const d0x = cur.x - prev.x, d0y = cur.y - prev.y;
          const d1x = nxt.x - cur.x, d1y = nxt.y - cur.y;
          const l0 = Math.hypot(d0x, d0y), l1 = Math.hypot(d1x, d1y);
          let w = 0.28;
          if (l0 > 0.15 && l1 > 0.15) {
            const cosT = (d0x * d1x + d0y * d1y) / (l0 * l1);
            if (cosT <= -0.15) w = 0;
            else w = 0.14 + 0.28 * Math.max(0, cosT);
          }
          const midX = (prev.x + nxt.x) * 0.5;
          const midY = (prev.y + nxt.y) * 0.5;
          const smoothP = (i === lastIdx - 1 && nxt.p < 0.22)
            ? (prev.p * 0.2 + cur.p * 0.55 + nxt.p * 0.25)
            : (prev.p * 0.25 + cur.p * 0.50 + nxt.p * 0.25);
          nextPts[i] = {
            x: cur.x + (midX - cur.x) * w,
            y: cur.y + (midY - cur.y) * w,
            p: smoothP
          };
        }
        const tailP = scaledPts[lastIdx].p < 0.24
          ? scaledPts[lastIdx].p
          : (scaledPts[lastIdx - 1].p * 0.25 + scaledPts[lastIdx].p * 0.75);
        nextPts[lastIdx] = { x: scaledPts[lastIdx].x, y: scaledPts[lastIdx].y, p: tailP };
        scaledPts = nextPts;
      }
    }

    // Subdivide C1 midpoint quadratic B-spline with stable local resolution (prevents start-hook jitter on long strokes)
    let estTotalLen = 0;
    for (let i = 1; i < scaledPts.length; i++) {
      estTotalLen += Math.hypot(scaledPts[i].x - scaledPts[i - 1].x, scaledPts[i].y - scaledPts[i - 1].y);
    }
    const stepPx = estTotalLen > 1400 ? Math.min(3.6, estTotalLen / 600) : 1.8;

    const samples = [];
    const pushSample = (x, y, p) => {
      if (samples.length > 0) {
        const prev = samples[samples.length - 1];
        if (Math.hypot(x - prev.x, y - prev.y) < 0.35) return;
      }
      samples.push({ x, y, p });
    };

    const evalQuad = (a, ctrl, b, t) => {
      const mt = 1 - t;
      return {
        x: mt * mt * a.x + 2 * mt * t * ctrl.x + t * t * b.x,
        y: mt * mt * a.y + 2 * mt * t * ctrl.y + t * t * b.y,
        p: mt * mt * a.p + 2 * mt * t * ctrl.p + t * t * b.p
      };
    };

    pushSample(scaledPts[0].x, scaledPts[0].y, scaledPts[0].p);
    if (scaledPts.length === 2) {
      const a = scaledPts[0], b = scaledPts[1];
      const segLen = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(1, Math.min(48, Math.ceil(segLen / stepPx)));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        pushSample(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.p + (b.p - a.p) * t);
      }
    } else {
      let prevAnchor = scaledPts[0];
      for (let i = 1; i < scaledPts.length; i++) {
        const ctrl = scaledPts[i];
        const isLast = i === scaledPts.length - 1;
        const endAnchor = isLast
          ? scaledPts[i]
          : {
              x: (scaledPts[i].x + scaledPts[i + 1].x) * 0.5,
              y: (scaledPts[i].y + scaledPts[i + 1].y) * 0.5,
              p: (scaledPts[i].p + scaledPts[i + 1].p) * 0.5
            };
        const chordLen = Math.hypot(ctrl.x - prevAnchor.x, ctrl.y - prevAnchor.y)
          + Math.hypot(endAnchor.x - ctrl.x, endAnchor.y - ctrl.y);
        const steps = Math.max(1, Math.min(30, Math.ceil(chordLen / stepPx)));
        for (let s = 1; s <= steps; s++) {
          const q = evalQuad(prevAnchor, ctrl, endAnchor, s / steps);
          pushSample(q.x, q.y, q.p);
        }
        prevAnchor = endAnchor;
      }
    }

    if (samples.length < 2) {
      const p0 = scaledPts[0];
      const r = Math.max(1.1, baseW * 0.52);
      ctx.beginPath();
      ctx.arc(p0.x, p0.y, r, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    // Cumulative arc lengths
    const n = samples.length;
    const cumLen = new Array(n);
    cumLen[0] = 0;
    for (let i = 1; i < n; i++) {
      cumLen[i] = cumLen[i - 1] + Math.hypot(samples[i].x - samples[i - 1].x, samples[i].y - samples[i - 1].y);
    }
    const totalLen = cumLen[n - 1];
    if (totalLen < 0.25) {
      const p0 = samples[0];
      ctx.beginPath();
      ctx.arc(p0.x, p0.y, Math.max(1.1, baseW * 0.52), 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    // Unit tangents per segment for local tight-curvature estimation (keeps small loops like ², 6, e open!)
    const segCount = n - 1;
    const tangents = new Array(segCount);
    for (let i = 0; i < segCount; i++) {
      const dx = samples[i + 1].x - samples[i].x;
      const dy = samples[i + 1].y - samples[i].y;
      const len = Math.hypot(dx, dy) || 1;
      tangents[i] = { x: dx / len, y: dy / len, len };
    }

    // Compute per-sample radius: GoodNotes/OneNote smooth gel-pen feel
    // - Zero !isPreview discrepancy: hardware pressure lifts decay naturally via sample.p without extra post-lift pinching!
    // - endTaperLen applies only on explicit flickEnd for non-hardware strokes (or legacy synthesized flicks).
    const isHw = Boolean(stroke.hwPressure) || (maxP - minP > 0.22) || minP < 0.34 || maxP > 0.66;
    const startTaperLen = stroke.noStartTaper ? 0 : Math.min(totalLen * 0.18, 2.2);
    const endP = samples[n - 1].p;
    const hasFlickEnd = !stroke.noEndTaper && !stroke.hwPressure && (Boolean(stroke.flickEnd) || (endP < 0.22 && endP < maxP * 0.62));
    const endTaperLen = hasFlickEnd ? Math.min(totalLen * 0.28, Math.max(3.5, baseW * 1.7)) : 0;

    const radii = new Array(n);
    for (let i = 0; i < n; i++) {
      const pClamped = Math.max(0.02, Math.min(1, samples[i].p));
      let diameter;
      if (isHw) {
        diameter = baseW * (0.28 + Math.pow(pClamped, 0.94) * 1.58);
      } else {
        diameter = baseW * (0.34 + pClamped * 1.30);
      }
      let r = diameter * 0.5;
      if (startTaperLen > 0 && cumLen[i] < startTaperLen) {
        const ts = cumLen[i] / startTaperLen;
        r *= (0.88 + 0.12 * Math.sin(ts * Math.PI * 0.5));
      }
      if (endTaperLen > 0) {
        const distEnd = totalLen - cumLen[i];
        if (distEnd < endTaperLen) {
          const te = distEnd / endTaperLen;
          r *= (0.28 + 0.72 * Math.sin(te * Math.PI * 0.5));
        }
      }
      // Tight-curvature counter preservation (prevents bold/firm strokes from blotting tiny loops ², 6, 0 shut)
      if (i > 0 && i < n - 1) {
        const t0 = tangents[i - 1];
        const t1 = tangents[i];
        const dot = Math.max(-1, Math.min(1, t0.x * t1.x + t0.y * t1.y));
        const turnAngle = Math.acos(dot);
        const ds = Math.max(0.8, (t0.len + t1.len) * 0.5);
        const curv = turnAngle / ds; // 1 / R_curv
        if (curv * r > 0.36) {
          const thinFactor = Math.max(0.74, 1 - (curv * r - 0.36) * 0.35);
          r *= thinFactor;
        }
      }
      radii[i] = Math.max(0.18, r);
    }

    // Light 1-pass radius smoothing so tight-curvature attenuation blends seamlessly
    if (n >= 3) {
      let prevR = radii[0];
      for (let i = 1; i < n - 1; i++) {
        const curR = radii[i];
        radii[i] = prevR * 0.22 + curR * 0.56 + radii[i + 1] * 0.22;
        prevR = curR;
      }
    }

    // Single-pass clockwise tangent-capsule union:
    // Every convex capsule subpath has identical clockwise (+1) winding, guaranteeing:
    // - ZERO swallowtail self-intersection holes or inward corner bulges at any sharp turn (2, 4, √, ✓, 180° fold-back)
    // - Uniform single-pass rasterization under ctx.fill() even when globalAlpha < 1
    ctx.beginPath();
    const TWO_PI = Math.PI * 2;
    for (let i = 0; i < segCount; i++) {
      const p0 = samples[i];
      const p1 = samples[i + 1];
      const r0 = radii[i];
      const r1 = radii[i + 1];
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const d = Math.hypot(dx, dy);

      if (d <= Math.abs(r0 - r1) + 1e-4) {
        if (r0 >= r1) {
          ctx.moveTo(p0.x + r0, p0.y);
          ctx.arc(p0.x, p0.y, r0, 0, TWO_PI, false);
        } else if (i === segCount - 1) {
          ctx.moveTo(p1.x + r1, p1.y);
          ctx.arc(p1.x, p1.y, r1, 0, TWO_PI, false);
        }
        continue;
      }

      const cosA = Math.max(-0.9999, Math.min(0.9999, (r0 - r1) / d));
      const alpha = Math.acos(cosA);
      const theta = Math.atan2(dy, dx);
      const aTop = theta - alpha;
      const aBot = theta + alpha;
      const cTop = Math.cos(aTop), sTop = Math.sin(aTop);
      const cBot = Math.cos(aBot), sBot = Math.sin(aBot);

      ctx.moveTo(p0.x + r0 * cTop, p0.y + r0 * sTop);
      ctx.lineTo(p1.x + r1 * cTop, p1.y + r1 * sTop);
      ctx.arc(p1.x, p1.y, r1, aTop, aBot, false);
      ctx.lineTo(p0.x + r0 * cBot, p0.y + r0 * sBot);
      ctx.arc(p0.x, p0.y, r0, aBot, aTop + TWO_PI, false);
      ctx.closePath();
    }
    ctx.fill();
  }

  // Partial vector eraser: splits pen/highlighter/line/dashed strokes at eraser circle
  function splitStrokeByEraser(stroke, px, py, unitScale, radius) {
    if (!stroke) return { changed: false, results: [stroke] };
    if (stroke.kind === 'pen' || stroke.kind === 'highlighter') {
      const pts = stroke.points || [];
      if (pts.length === 0) return { changed: false, results: [] };
      const r = Math.max(radius, (stroke.width || 3.5) * 0.8);
      const segments = [];
      let cur = [];
      let curStartIdx = 0;
      let hitAny = false;
      for (let i = 0; i < pts.length; i++) {
        const d = Math.hypot(pts[i].x * unitScale - px, pts[i].y * unitScale - py);
        if (d <= r) {
          hitAny = true;
          if (cur.length >= 2) segments.push({ points: cur, startIdx: curStartIdx, endIdx: i - 1 });
          cur = [];
        } else {
          if (cur.length === 0) curStartIdx = i;
          cur.push(pts[i]);
        }
      }
      if (!hitAny) return { changed: false, results: [stroke] };
      if (cur.length >= 2) segments.push({ points: cur, startIdx: curStartIdx, endIdx: pts.length - 1 });
      const out = segments.map(seg => {
        const nextEl = Object.assign({}, stroke, { id: nextStrokeId(), points: seg.points });
        if (stroke.kind === 'pen') {
          if (seg.startIdx > 0) nextEl.noStartTaper = true;
          if (seg.endIdx < pts.length - 1) nextEl.noEndTaper = true;
        }
        return nextEl;
      });
      return { changed: true, results: out };
    }

    if (stroke.kind === 'line' || stroke.kind === 'dashed') {
      const x1 = stroke.x1 * unitScale, y1 = stroke.y1 * unitScale;
      const x2 = stroke.x2 * unitScale, y2 = stroke.y2 * unitScale;
      if (distToSegment(px, py, x1, y1, x2, y2) > radius) {
        return { changed: false, results: [stroke] };
      }
      // Parametric ray-circle intersection to clip line cleanly into 0, 1, or 2 pieces
      const dx = x2 - x1, dy = y2 - y1;
      const fx = x1 - px, fy = y1 - py;
      const a = dx * dx + dy * dy;
      if (a < 1) return { changed: true, results: [] };
      const b = 2 * (fx * dx + fy * dy);
      const c = fx * fx + fy * fy - radius * radius;
      let disc = b * b - 4 * a * c;
      if (disc < 0) return { changed: false, results: [stroke] };
      disc = Math.sqrt(disc);
      const t1 = Math.max(0, Math.min(1, (-b - disc) / (2 * a)));
      const t2 = Math.max(0, Math.min(1, (-b + disc) / (2 * a)));
      const out = [];
      if (t1 > 0.03) {
        out.push(Object.assign({}, stroke, {
          id: nextStrokeId(),
          x2: (x1 + dx * t1) / unitScale,
          y2: (y1 + dy * t1) / unitScale
        }));
      }
      if (t2 < 0.97) {
        out.push(Object.assign({}, stroke, {
          id: nextStrokeId(),
          x1: (x1 + dx * t2) / unitScale,
          y1: (y1 + dy * t2) / unitScale
        }));
      }
      return { changed: true, results: out };
    }

    // Other shapes/images/text: delete whole item on direct hit
    if (hitTestStroke(stroke, px, py, unitScale, radius)) {
      return { changed: true, results: [] };
    }
    return { changed: false, results: [stroke] };
  }

  function isElementInsideLasso(el, lassoPoly, unitScale) {
    if (!el || el.locked || lassoPoly.length < 3) return false;
    if (el.points && el.points.length > 0) {
      let insideCount = 0;
      const step = Math.max(1, Math.floor(el.points.length / 24));
      let sampled = 0;
      for (let i = 0; i < el.points.length; i += step) {
        sampled++;
        if (pointInPolygon(el.points[i].x * unitScale, el.points[i].y * unitScale, lassoPoly)) {
          insideCount++;
        }
      }
      return insideCount > 0 && insideCount >= sampled * 0.4;
    }
    const b = getElementBounds(el, unitScale);
    if (!b) return false;
    const cx = ((b.minX + b.maxX) * 0.5) * unitScale;
    const cy = ((b.minY + b.maxY) * 0.5) * unitScale;
    return pointInPolygon(cx, cy, lassoPoly) ||
           pointInPolygon(b.minX * unitScale, b.minY * unitScale, lassoPoly) ||
           pointInPolygon(b.maxX * unitScale, b.maxY * unitScale, lassoPoly);
  }

  // ========================================================================
  // 板书智能分步聚类与自然节奏动态回放引擎（只读插值，覆盖全部 15 种元素类型）
  // ========================================================================
  const REPLAY_STEP_END_PAUSE_MS = 145;
  const REPLAY_WORD_GAP_PAUSE_MS = 34;
  const REPLAY_TIGHT_STROKE_PAUSE_MS = 14;

  function computePolylineLength(pts, unitScale) {
    if (!Array.isArray(pts) || pts.length < 2) return 0;
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot((pts[i].x - pts[i - 1].x) * unitScale, (pts[i].y - pts[i - 1].y) * unitScale);
    }
    return total;
  }

  function computeReplayStrokeDuration(stroke, unitScale = 1) {
    if (!stroke) return 150;
    const uScale = unitScale > 0 ? unitScale : 1;
    const k = stroke.kind;
    if (k === 'pen' || k === 'highlighter') {
      const len = computePolylineLength(stroke.points || [], uScale);
      if (len < 12) return 50;
      if (len < 64) return Math.round(50 + (len - 12) * 1.38);
      if (len < 240) return Math.round(122 + (len - 64) * 0.76);
      return Math.round(Math.min(460, 256 + Math.sqrt(len - 240) * 11.2));
    }
    if (k === 'line' || k === 'dashed' || k === 'arrow') {
      const len = Math.hypot((stroke.x2 - stroke.x1) * uScale, (stroke.y2 - stroke.y1) * uScale);
      return Math.round(Math.max(135, Math.min(340, 125 + len * 0.52)));
    }
    if (k === 'circle') {
      const r = Math.hypot((stroke.x2 - stroke.x1) * uScale, (stroke.y2 - stroke.y1) * uScale);
      return Math.round(Math.max(185, Math.min(390, 170 + r * 0.72)));
    }
    if (k === 'rect' || k === 'polygon') {
      return 270;
    }
    if (k === 'perp' || k === 'angle_arc') {
      return 155;
    }
    if (k === 'axes') {
      return 250;
    }
    if (k === 'tick_mark') {
      return 115;
    }
    // image, funcplot, text: crisp fade-in
    return 185;
  }

  function extractStrokeOrderMeta(stroke, fallbackIdx = 0) {
    const hasTs = Boolean(stroke && typeof stroke.t === 'number' && Number.isFinite(stroke.t) && stroke.t > 0);
    const ts = hasTs ? stroke.t : 0;
    let seqId = null;
    if (stroke && typeof stroke.id === 'string') {
      const m = /^el_(\d+)$/.exec(stroke.id);
      if (m) {
        const parsed = parseInt(m[1], 10);
        if (Number.isFinite(parsed)) seqId = parsed;
      }
    }
    return { hasTs, ts, seqId, fallbackIdx };
  }

  function bboxDistancePx(a, b) {
    if (!a || !b) return Infinity;
    const dx = a.maxX < b.minX ? (b.minX - a.maxX) : (b.maxX < a.minX ? (a.minX - b.maxX) : 0);
    const dy = a.maxY < b.minY ? (b.minY - a.maxY) : (b.maxY < a.minY ? (a.minY - b.maxY) : 0);
    return Math.hypot(dx, dy);
  }

  function unionBounds(a, b) {
    if (!a) return b ? { minX: b.minX, minY: b.minY, maxX: b.maxX, maxY: b.maxY } : null;
    if (!b) return { minX: a.minX, minY: a.minY, maxX: a.maxX, maxY: a.maxY };
    return {
      minX: Math.min(a.minX, b.minX),
      minY: Math.min(a.minY, b.minY),
      maxX: Math.max(a.maxX, b.maxX),
      maxY: Math.max(a.maxY, b.maxY)
    };
  }

  function classifyReplayCategory(stroke) {
    if (!stroke) return 'write';
    const k = stroke.kind;
    if (k === 'pen') return 'write';
    if (k === 'highlighter') return 'highlight';
    if (k === 'text') return 'text';
    if (k === 'image' || k === 'funcplot') return 'media';
    return 'geo';
  }

  // Build intelligent step-clustered replay plan for a board's strokes (100% read-only)
  function buildBoardReplayPlan(strokes, unitScale = 1, options = {}) {
    const rawList = Array.isArray(strokes) ? strokes : [];
    const effScale = (options.mode === 'anchored' && (!unitScale || unitScale <= 4))
      ? Math.max(360, Number(options.refWidth) || 820)
      : Math.max(1, Number(unitScale) || 1);
    const pinBackdrop = options.pinBackdrop !== false;

    const backdropIndices = [];
    const candidateIndices = [];
    for (let i = 0; i < rawList.length; i++) {
      const s = rawList[i];
      if (!s) continue;
      if (pinBackdrop && (s.kind === 'image' || s.kind === 'funcplot')) {
        backdropIndices.push(i);
      } else {
        candidateIndices.push(i);
      }
    }
    // Fallback: if the board ONLY contains pinned images / funcplots, allow replaying them
    if (candidateIndices.length === 0 && backdropIndices.length > 0) {
      for (const idx of backdropIndices) candidateIndices.push(idx);
      backdropIndices.length = 0;
    }

    const metas = candidateIndices.map((strokeIdx, pos) => {
      const stroke = rawList[strokeIdx];
      const wb = getElementBounds(stroke, effScale) || { minX: 0, minY: 0, maxX: 0, maxY: 0 };
      const pb = {
        minX: wb.minX * effScale,
        minY: wb.minY * effScale,
        maxX: wb.maxX * effScale,
        maxY: wb.maxY * effScale
      };
      const bw = Math.max(0, pb.maxX - pb.minX);
      const bh = Math.max(0, pb.maxY - pb.minY);
      return {
        pos,
        strokeIdx,
        stroke,
        category: classifyReplayCategory(stroke),
        worldBounds: wb,
        pixelBounds: pb,
        bw,
        bh,
        diag: Math.hypot(bw, bh),
        cx: (pb.minX + pb.maxX) * 0.5,
        cy: (pb.minY + pb.maxY) * 0.5,
        durationMs: computeReplayStrokeDuration(stroke, effScale),
        orderMeta: extractStrokeOrderMeta(stroke, strokeIdx)
      };
    });

    if (metas.length === 0) {
      return { backdropIndices, items: [], steps: [], totalDurationMs: 0 };
    }

    // Pass 1: Cluster strokes into semantic lines / geometric construction steps
    const rawGroups = [];
    let curGroup = null;

    const pushToGroup = (grp, m) => {
      grp.members.push(m);
      grp.pixelBounds = unionBounds(grp.pixelBounds, m.pixelBounds);
      grp.worldBounds = unionBounds(grp.worldBounds, m.worldBounds);
      if (m.category === 'write' || m.category === 'highlight') {
        if (grp.lineCount === 0) {
          grp.bandMinY = m.pixelBounds.minY;
          grp.bandMaxY = m.pixelBounds.maxY;
          grp.bandCenterY = m.cy;
        } else {
          // Smoothly track horizontal baseline without letting one tall integral/fraction symbol skew everything
          const weight = m.diag < 14 ? 0.12 : 0.28;
          grp.bandCenterY = grp.bandCenterY * (1 - weight) + m.cy * weight;
          grp.bandMinY = Math.min(grp.bandMinY, m.pixelBounds.minY);
          grp.bandMaxY = Math.max(grp.bandMaxY, m.pixelBounds.maxY);
        }
        grp.lineCount++;
      }
    };

    for (let i = 0; i < metas.length; i++) {
      const m = metas[i];
      if (!curGroup) {
        curGroup = {
          category: m.category,
          members: [],
          pixelBounds: null,
          worldBounds: null,
          bandMinY: m.pixelBounds.minY,
          bandMaxY: m.pixelBounds.maxY,
          bandCenterY: m.cy,
          lineCount: 0
        };
        pushToGroup(curGroup, m);
        rawGroups.push(curGroup);
        continue;
      }

      const prev = curGroup.members[curGroup.members.length - 1];
      const distToPrev = bboxDistancePx(prev.pixelBounds, m.pixelBounds);
      const distToGroup = bboxDistancePx(curGroup.pixelBounds, m.pixelBounds);
      const bothHaveTs = m.orderMeta.hasTs && prev.orderMeta.hasTs && m.orderMeta.ts >= prev.orderMeta.ts;
      const dtMs = bothHaveTs ? (m.orderMeta.ts - prev.orderMeta.ts) : -1;

      // 1) Tiny diacritic / dot / minus / prime / degree sign attached to the just-written character
      const isMicroMark = m.diag < 16 && (m.category === 'write' || m.stroke.kind === 'tick_mark');
      if (isMicroMark && distToPrev <= 30 && (dtMs < 0 || dtMs < 2600)) {
        pushToGroup(curGroup, m);
        continue;
      }

      // 2) Short horizontal Hold-to-Shape fraction bar / underline inside an active math equation line
      const isInlineMathBar = m.stroke.kind === 'line' && curGroup.category === 'write'
        && m.bw <= 96 && m.bh <= 10 && distToPrev <= 28 && Math.abs(m.cy - curGroup.bandCenterY) <= 28;
      if (isInlineMathBar && (dtMs < 0 || dtMs < 1800)) {
        pushToGroup(curGroup, m);
        continue;
      }

      let startNew = false;

      // 3) Explicit pause gap from recorded timestamps (> 1.65s thinking/speaking pause)
      if (dtMs >= 1650) {
        startNew = true;
      }

      // 4) Standalone elements or tool category switch
      if (!startNew) {
        if (m.category === 'text' || m.category === 'media' || m.stroke.kind === 'axes'
          || curGroup.category === 'text' || curGroup.category === 'media' || prev.stroke.kind === 'axes') {
          startNew = true;
        } else if (m.category !== curGroup.category) {
          startNew = true;
        }
      }

      // 5) Spatial line break, carriage return, or distant region jump
      if (!startNew) {
        if (m.category === 'write' || m.category === 'highlight') {
          const rawBandH = curGroup.bandMaxY - curGroup.bandMinY;
          const estLineH = Math.max(28, Math.min(64, rawBandH || 34));
          const overlapTop = Math.max(m.pixelBounds.minY, curGroup.bandMinY - 8);
          const overlapBot = Math.min(m.pixelBounds.maxY, curGroup.bandMaxY + 8);
          const vOverlap = Math.max(0, overlapBot - overlapTop) / Math.max(8, Math.min(m.bh || 8, estLineH));

          const dyCenter = Math.abs(m.cy - curGroup.bandCenterY);
          const isNewLineY = dyCenter > Math.max(30, estLineH * 0.78) && vOverlap < 0.24;
          const isCarriageReturn = m.pixelBounds.maxX < curGroup.pixelBounds.maxX - 82
            && (m.cy - curGroup.bandCenterY) > 19;
          const isRegionJump = distToGroup > 125 || (m.pixelBounds.minX - prev.pixelBounds.maxX > 140);
          const isLongClauseBreak = curGroup.members.length >= 28
            && (m.pixelBounds.minX - prev.pixelBounds.maxX > 22 || distToPrev > 26);

          if (isNewLineY || isCarriageReturn || isRegionJump || isLongClauseBreak) {
            startNew = true;
          }
        } else if (m.category === 'geo') {
          // Group nearby auxiliary lines & right-angle/tick marks on the same diagram (up to 6 shapes)
          if (distToGroup > 74 || curGroup.members.length >= 6) {
            startNew = true;
          }
        }
      }

      if (startNew) {
        curGroup = {
          category: m.category,
          members: [],
          pixelBounds: null,
          worldBounds: null,
          bandMinY: m.pixelBounds.minY,
          bandMaxY: m.pixelBounds.maxY,
          bandCenterY: m.cy,
          lineCount: 0
        };
        pushToGroup(curGroup, m);
        rawGroups.push(curGroup);
      } else {
        pushToGroup(curGroup, m);
      }
    }

    // Pass 2: Merge isolated 1-stroke tiny dots/fragments into adjacent writing group if spatially close
    const mergedGroups = [];
    for (let i = 0; i < rawGroups.length; i++) {
      const g = rawGroups[i];
      if (g.members.length === 1 && g.category === 'write' && g.members[0].diag < 15 && mergedGroups.length > 0) {
        const prevG = mergedGroups[mergedGroups.length - 1];
        const prevLast = prevG.members[prevG.members.length - 1];
        const m0 = g.members[0];
        const dt = (m0.orderMeta.hasTs && prevLast.orderMeta.hasTs) ? Math.abs(m0.orderMeta.ts - prevLast.orderMeta.ts) : 0;
        if (prevG.category === 'write' && bboxDistancePx(prevG.pixelBounds, g.pixelBounds) <= 36 && dt < 3000) {
          pushToGroup(prevG, m0);
          continue;
        }
      }
      mergedGroups.push(g);
    }

    // Build flat items & step descriptors
    const items = [];
    const steps = [];
    let totalDurationMs = 0;

    for (let sIdx = 0; sIdx < mergedGroups.length; sIdx++) {
      const grp = mergedGroups[sIdx];
      const itemStart = items.length;
      let stepDurationMs = 0;

      for (let mIdx = 0; mIdx < grp.members.length; mIdx++) {
        const m = grp.members[mIdx];
        const isStepEnd = mIdx === grp.members.length - 1;
        const nextM = !isStepEnd ? grp.members[mIdx + 1] : null;
        let pauseAfterMs = REPLAY_STEP_END_PAUSE_MS;
        if (!isStepEnd && nextM) {
          const gapPx = bboxDistancePx(m.pixelBounds, nextM.pixelBounds);
          pauseAfterMs = gapPx < 30 ? REPLAY_TIGHT_STROKE_PAUSE_MS : REPLAY_WORD_GAP_PAUSE_MS;
        }
        const item = {
          itemIndex: items.length,
          strokeIdx: m.strokeIdx,
          stroke: m.stroke,
          durationMs: m.durationMs,
          pauseAfterMs,
          stepIndex: sIdx,
          isStepEnd,
          worldBounds: m.worldBounds,
          pixelBounds: m.pixelBounds,
          orderMeta: m.orderMeta
        };
        items.push(item);
        stepDurationMs += m.durationMs + pauseAfterMs;
      }

      const itemEnd = items.length - 1;
      totalDurationMs += stepDurationMs;
      steps.push({
        stepIndex: sIdx,
        category: grp.category,
        itemStart,
        itemEnd,
        strokeIndices: grp.members.map(x => x.strokeIdx),
        worldBounds: grp.worldBounds,
        pixelBounds: grp.pixelBounds,
        durationMs: stepDurationMs,
        orderMeta: grp.members[0].orderMeta
      });
    }

    return {
      backdropIndices,
      items,
      steps,
      totalDurationMs
    };
  }

  function drawPolylineEdgesPartial(ctx, vertices, t, closeLoop) {
    if (!vertices || vertices.length < 2) return null;
    const segs = [];
    let totalLen = 0;
    const count = closeLoop ? vertices.length : vertices.length - 1;
    for (let i = 0; i < count; i++) {
      const a = vertices[i];
      const b = vertices[(i + 1) % vertices.length];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      segs.push({ a, b, len });
      totalLen += len;
    }
    if (totalLen <= 0.001) return { tipX: vertices[0].x, tipY: vertices[0].y };
    let target = totalLen * Math.max(0, Math.min(1, t));
    ctx.beginPath();
    ctx.moveTo(vertices[0].x, vertices[0].y);
    let tipX = vertices[0].x;
    let tipY = vertices[0].y;
    for (const seg of segs) {
      if (target >= seg.len) {
        ctx.lineTo(seg.b.x, seg.b.y);
        tipX = seg.b.x;
        tipY = seg.b.y;
        target -= seg.len;
      } else {
        const ratio = seg.len > 0 ? target / seg.len : 0;
        tipX = seg.a.x + (seg.b.x - seg.a.x) * ratio;
        tipY = seg.a.y + (seg.b.y - seg.a.y) * ratio;
        ctx.lineTo(tipX, tipY);
        break;
      }
    }
    ctx.stroke();
    return { tipX, tipY };
  }

  function drawStrokeReplayPartial(ctx, stroke, progress, unitScale, theme, onImgLoaded) {
    if (!stroke || unitScale <= 0) return null;
    const t = Math.max(0, Math.min(1, progress));
    if (t <= 0) return null;
    if (t >= 0.999) {
      drawStrokeOnCtx(ctx, stroke, unitScale, theme, false, onImgLoaded);
      return null;
    }

    const k = stroke.kind;

    // Fade-in elements: image, funcplot, text, axes
    if (k === 'image' || k === 'funcplot' || k === 'text' || k === 'axes') {
      ctx.save();
      ctx.globalAlpha = t;
      drawStrokeOnCtx(ctx, stroke, unitScale, theme, false, onImgLoaded);
      ctx.restore();
      return null;
    }

    // Arc-length growth: pen & highlighter
    if (k === 'pen' || k === 'highlighter') {
      const pts = stroke.points || [];
      if (pts.length === 0) return null;
      if (pts.length === 1) {
        drawStrokeOnCtx(ctx, stroke, unitScale, theme, false, onImgLoaded);
        return { tipX: pts[0].x * unitScale, tipY: pts[0].y * unitScale };
      }
      const totalLen = computePolylineLength(pts, unitScale);
      if (totalLen <= 0.001) {
        drawStrokeOnCtx(ctx, stroke, unitScale, theme, false, onImgLoaded);
        return { tipX: pts[0].x * unitScale, tipY: pts[0].y * unitScale };
      }
      let remain = totalLen * t;
      const subPts = [pts[0]];
      let tipX = pts[0].x * unitScale;
      let tipY = pts[0].y * unitScale;
      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        const segLen = Math.hypot((p1.x - p0.x) * unitScale, (p1.y - p0.y) * unitScale);
        if (remain >= segLen) {
          subPts.push(p1);
          tipX = p1.x * unitScale;
          tipY = p1.y * unitScale;
          remain -= segLen;
        } else {
          const ratio = segLen > 0 ? remain / segLen : 0;
          const ix = p0.x + (p1.x - p0.x) * ratio;
          const iy = p0.y + (p1.y - p0.y) * ratio;
          const ip = p0.p !== undefined && p1.p !== undefined ? p0.p + (p1.p - p0.p) * ratio : (p0.p || 0.55);
          subPts.push({ x: ix, y: iy, p: ip });
          tipX = ix * unitScale;
          tipY = iy * unitScale;
          break;
        }
      }
      const partialStroke = Object.assign({}, stroke, { points: subPts });
      drawStrokeOnCtx(ctx, partialStroke, unitScale, theme, true, onImgLoaded);
      return { tipX, tipY };
    }

    const color = resolveColor(stroke.colorKey, theme, false);
    const baseW = stroke.width || 3.5;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = baseW;

    // Perimeter trace: polygon
    if (k === 'polygon') {
      const verts = (stroke.points || []).map(p => ({ x: p.x * unitScale, y: p.y * unitScale }));
      const tip = drawPolylineEdgesPartial(ctx, verts, t, true);
      ctx.restore();
      return tip;
    }

    const x1 = stroke.x1 * unitScale;
    const y1 = stroke.y1 * unitScale;
    const x2 = stroke.x2 * unitScale;
    const y2 = stroke.y2 * unitScale;

    // Parametric growth: line, dashed, arrow
    if (k === 'line' || k === 'dashed' || k === 'arrow') {
      const curX = x1 + (x2 - x1) * t;
      const curY = y1 + (y2 - y1) * t;
      if (k === 'dashed') {
        ctx.setLineDash([Math.max(8, baseW * 3), Math.max(6, baseW * 2.2)]);
      }
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(curX, curY);
      ctx.stroke();
      if (k === 'arrow' && t > 0.72) {
        const headT = (t - 0.72) / 0.28;
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const headLen = Math.max(12, baseW * 4.2) * headT;
        ctx.beginPath();
        ctx.moveTo(curX, curY);
        ctx.lineTo(curX - headLen * Math.cos(angle - Math.PI / 6), curY - headLen * Math.sin(angle - Math.PI / 6));
        ctx.moveTo(curX, curY);
        ctx.lineTo(curX - headLen * Math.cos(angle + Math.PI / 6), curY - headLen * Math.sin(angle + Math.PI / 6));
        ctx.stroke();
      }
      ctx.restore();
      return { tipX: curX, tipY: curY };
    }

    // Perimeter trace: rect
    if (k === 'rect') {
      const l = Math.min(x1, x2), r = Math.max(x1, x2);
      const top = Math.min(y1, y2), bot = Math.max(y1, y2);
      const tip = drawPolylineEdgesPartial(ctx, [
        { x: l, y: top }, { x: r, y: top }, { x: r, y: bot }, { x: l, y: bot }
      ], t, true);
      ctx.restore();
      return tip;
    }

    // Angular sweep: circle
    if (k === 'circle') {
      const r = Math.hypot(x2 - x1, y2 - y1);
      const endAng = Math.PI * 2 * t;
      ctx.beginPath();
      ctx.arc(x1, y1, r, 0, endAng);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x1, y1, Math.max(2, baseW * 0.7), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return { tipX: x1 + r * Math.cos(endAng), tipY: y1 + r * Math.sin(endAng) };
    }

    // Right-angle mark: perp
    if (k === 'perp') {
      const { p1, pc, p2 } = computePerpVertices(x1, y1, x2, y2);
      const tip = drawPolylineEdgesPartial(ctx, [p1, pc, p2], t, false);
      ctx.restore();
      return tip;
    }

    // Angular sweep: angle_arc
    if (k === 'angle_arc') {
      const geom = resolveAngleArcGeometry(stroke, unitScale);
      const curA = geom.startAng + geom.sweep * t;
      ctx.beginPath();
      ctx.arc(geom.cx, geom.cy, geom.r, geom.startAng, curA, geom.anticlockwise);
      ctx.stroke();
      if (stroke.doubleMark) {
        const r2 = geom.r + Math.max(5.5, baseW * 1.9);
        ctx.beginPath();
        ctx.arc(geom.cx, geom.cy, r2, geom.startAng, curA, geom.anticlockwise);
        ctx.stroke();
      }
      ctx.restore();
      return { tipX: geom.cx + geom.r * Math.cos(curA), tipY: geom.cy + geom.r * Math.sin(curA) };
    }

    // Tick mark: proportional draw
    if (k === 'tick_mark') {
      const dx = x2 - x1, dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      const ang = dist > 1 ? Math.atan2(dy, dx) : 0;
      const halfLen = Math.max(7, Math.min(20, dist * 0.45));
      const perpX = -Math.sin(ang), perpY = Math.cos(ang);
      const dirX = Math.cos(ang), dirY = Math.sin(ang);
      const drawPartialTick = (cx0, cy0, ratio) => {
        const sx = cx0 - perpX * halfLen, sy = cy0 - perpY * halfLen;
        const ex = cx0 + perpX * halfLen, ey = cy0 + perpY * halfLen;
        const tx = sx + (ex - sx) * ratio, ty = sy + (ey - sy) * ratio;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        return { tipX: tx, tipY: ty };
      };
      let tip = null;
      if (stroke.doubleMark) {
        const gap = Math.max(3.8, baseW * 1.25);
        if (t < 0.5) {
          tip = drawPartialTick(x1 - dirX * gap, y1 - dirY * gap, t * 2);
        } else {
          drawPartialTick(x1 - dirX * gap, y1 - dirY * gap, 1);
          tip = drawPartialTick(x1 + dirX * gap, y1 + dirY * gap, (t - 0.5) * 2);
        }
      } else {
        tip = drawPartialTick(x1, y1, t);
      }
      ctx.restore();
      return tip;
    }

    ctx.restore();
    return null;
  }

  // ========================================================================
  // InkSurface: supports both 'anchored' (stem card) and 'infinite' (OneNote scratchpad)
  // ========================================================================
  class InkSurface {
    constructor(hostEl, options = {}) {
      this.hostEl = hostEl;
      this.mode = options.mode === 'infinite' ? 'infinite' : 'anchored';
      this.boardData = options.boardData || createEmptyBoardData();
      if (!this.boardData.camera) this.boardData.camera = { panX: 0, panY: 0, zoom: 1 };

      this.getConfig = options.getConfig || (() => ({
        tool: 'cursor',
        colorKey: 'red',
        width: 3.8,
        pressureEnabled: true,
        theme: 'light',
        pattern: 'grid',
        eraserMode: 'stroke',
        eraserSizeIdx: 1,
        holdToShape: true,
        snapToGrid: false,
        spacePanning: false
      }));
      this.autoPenOnStylus = options.autoPenOnStylus === 'pen-only' ? 'pen-only' : Boolean(options.autoPenOnStylus);
      this.onAutoActivatePen = options.onAutoActivatePen || null;
      this.onInteractStart = options.onInteractStart || null;
      this.onMutated = options.onMutated || null;
      this.onCameraChange = options.onCameraChange || null;
      this.onSelectionChange = options.onSelectionChange || null;
      this.onRequestTextInput = options.onRequestTextInput || null;
      this.onShapeSnapped = options.onShapeSnapped || null;

      this.cssWidth = 0;
      this.cssHeight = 0;
      this.dpr = 1;

      this.staticCanvas = document.createElement('canvas');
      this.staticCanvas.className = 'spotlight-ink-canvas spotlight-ink-static';
      this.activeCanvas = document.createElement('canvas');
      this.activeCanvas.className = 'spotlight-ink-canvas spotlight-ink-active';

      this.hostEl.appendChild(this.staticCanvas);
      this.hostEl.appendChild(this.activeCanvas);

      this.staticCtx = this.staticCanvas.getContext('2d');
      this.activeCtx = this.activeCanvas.getContext('2d');

      // Drawing state
      this.isDrawing = false;
      this.activePointerId = null;
      this.currentStroke = null;
      this.tempEraser = false;
      this.eraseDirty = false;
      this.eraseSnapshot = null;
      this.eraserCursor = null;
      this.eraserHoverIds = new Set();
      this._lassoHoverCursor = '';
      this.lastPressure = 0.5;
      this._hasRealPressure = false;
      this._lastSampleTs = 0;
      this._lastSpeedPxPerMs = 0;
      this._strokeMeanSpeed = 0.22;
      this._strokeSampleTimes = null;
      this._strokeRawScreenPts = null;
      this._activeRect = null;
      this._activeOverlayRaf = null;
      this._lastHoldMoveTs = 0;
      this._countingAsDrawing = false;

      // Hold-to-Shape state
      this.holdTimer = null;
      this.holdAnchorScreen = null;
      this.snappedShape = null;
      this._preSnapStroke = null;

      // Panning state (Hand tool / Space+drag / Middle button)
      this.isPanning = false;
      this.panStart = null;
      this.panOrigCam = null;

      // Lasso selection & transform state
      this.selectedIds = new Set();
      this.lassoPath = [];
      this.isLassoDrawing = false;
      this.transformOp = null; // { type: 'move'|'scale'|'rotate', handle, startWorld, origBounds, origElements, isClone }

      // Insert vertical space state
      this.spaceInsertOp = null; // { splitWorldY, deltaWorldY, origElements }

      // Laser pointer trail & hover dot
      this.laserPoints = [];
      this.laserHoverPoint = null;
      this.laserRaf = null;
      this.laserActive = false;

      // Read-only stroke-by-stroke & external director replay state
      this.replayState = null;
      this.externalReplayFrame = null;
      this.replayProtected = false;

      // Smooth camera easing state (for replay step transitions)
      this._camEaseRaf = null;
      this._camEaseTarget = null;
      this._camEaseLastTs = 0;

      // Multi-touch pinch/pan tracking on infinite canvas
      this._touchPts = new Map();
      this._pinchState = null;

      this._onPointerDown = this.handlePointerDown.bind(this);
      this._onPointerMove = this.handlePointerMove.bind(this);
      this._onPointerUp = this.handlePointerUp.bind(this);
      this._onPointerLeave = this.handlePointerLeave.bind(this);
      this._onWheel = this.handleWheel.bind(this);
      this._onContextMenu = (e) => {
        const cfg = this.getConfig();
        if (cfg.tool !== 'cursor') e.preventDefault();
      };
      this._onHostStylusDown = (e) => {
        if (this.autoPenOnStylus !== 'pen-only' || !e || e.pointerType !== 'pen') return;
        const cfg = this.getConfig();
        if (cfg.tool !== 'cursor' || this.isReplayProtected()) return;
        if (e.target && typeof e.target.closest === 'function' && e.target.closest('button, a, input, select, textarea, [data-html2canvas-ignore="true"]')) {
          return;
        }
        if (typeof this.onAutoActivatePen === 'function') {
          this.onAutoActivatePen();
          this.handlePointerDown(e);
        }
      };

      this.hostEl.addEventListener('pointerdown', this._onHostStylusDown);
      this.activeCanvas.addEventListener('pointerdown', this._onPointerDown);
      this.activeCanvas.addEventListener('pointermove', this._onPointerMove);
      this.activeCanvas.addEventListener('pointerup', this._onPointerUp);
      this.activeCanvas.addEventListener('pointercancel', this._onPointerUp);
      this.activeCanvas.addEventListener('pointerleave', this._onPointerLeave);
      this.activeCanvas.addEventListener('contextmenu', this._onContextMenu);
      if (this.mode === 'infinite') {
        this.activeCanvas.addEventListener('wheel', this._onWheel, { passive: false });
      }

      this._resizeObserver = null;
      if (typeof ResizeObserver !== 'undefined') {
        this._resizeObserver = new ResizeObserver(() => this.syncSize());
        this._resizeObserver.observe(this.hostEl);
      }

      this.syncSize();
      this.syncPointerInteraction();
    }

    getUnitScale() {
      return this.mode === 'infinite' ? 1 : Math.max(1, this.cssWidth);
    }

    getCamera() {
      if (this.mode !== 'infinite') return { panX: 0, panY: 0, zoom: 1 };
      if (!this.boardData.camera) this.boardData.camera = { panX: 0, panY: 0, zoom: 1 };
      return this.boardData.camera;
    }

    screenToWorld(sx, sy) {
      if (this.mode === 'infinite') {
        const cam = this.getCamera();
        return { x: (sx - cam.panX) / cam.zoom, y: (sy - cam.panY) / cam.zoom };
      }
      const w = this.getUnitScale();
      return { x: sx / w, y: sy / w };
    }

    worldToScreen(wx, wy) {
      if (this.mode === 'infinite') {
        const cam = this.getCamera();
        return { x: wx * cam.zoom + cam.panX, y: wy * cam.zoom + cam.panY };
      }
      const w = this.getUnitScale();
      return { x: wx * w, y: wy * w };
    }

    applyGridSnap(worldPt) {
      const cfg = this.getConfig();
      if (this.mode !== 'infinite' || !cfg.snapToGrid) return worldPt;
      if (cfg.pattern !== 'grid' && cfg.pattern !== 'dot') return worldPt;
      const step = cfg.pattern === 'dot' ? 24 : GRID_STEP;
      return {
        x: Math.round(worldPt.x / step) * step,
        y: Math.round(worldPt.y / step) * step
      };
    }

    setBoardData(boardData) {
      if (this.isReplaying()) this.stopReplay({ silent: true, restoreCamera: false });
      this.externalReplayFrame = null;
      this.cancelCameraEase();
      this.boardData = boardData || createEmptyBoardData();
      if (!this.boardData.camera) this.boardData.camera = { panX: 0, panY: 0, zoom: 1 };
      this.clearSelection();
      this.cancelActiveStroke();
      this.redrawStatic();
      if (this.onCameraChange) this.onCameraChange(this.getCamera());
    }

    isReplayProtected() {
      return Boolean(this.replayState || this.externalReplayFrame || this.replayProtected);
    }

    setReplayProtection(flag) {
      const next = Boolean(flag);
      if (this.replayProtected === next) return;
      this.replayProtected = next;
      this.syncPointerInteraction();
    }

    syncPointerInteraction() {
      const cfg = this.getConfig();
      const protectedReplay = this.isReplayProtected();
      if (protectedReplay) {
        const isPanTool = cfg.spacePanning || cfg.tool === 'hand';
        this.activeCanvas.style.pointerEvents = 'auto';
        this.activeCanvas.style.touchAction = this.mode === 'infinite'
          ? 'none'
          : (cfg.tool === 'laser' ? 'none' : 'pan-y');
        this.activeCanvas.dataset.tool = isPanTool ? 'hand' : 'laser';
        this.activeCanvas.style.cursor = '';
        if (this.selectedIds.size > 0) this.clearSelection();
        if (this.eraserCursor || (this.eraserHoverIds && this.eraserHoverIds.size > 0)) {
          this.eraserCursor = null;
          if (this.eraserHoverIds) this.eraserHoverIds.clear();
          this.redrawActiveOverlay();
        }
        return;
      }

      const activeTool = cfg.spacePanning ? 'hand' : cfg.tool;
      const interactive = cfg.tool !== 'cursor' || cfg.spacePanning || this.autoPenOnStylus === true;
      this.activeCanvas.style.pointerEvents = interactive ? 'auto' : 'none';
      this.activeCanvas.style.touchAction = (cfg.tool !== 'cursor' || cfg.spacePanning || this.mode === 'infinite') ? 'none' : 'auto';
      this.activeCanvas.dataset.tool = activeTool;
      this._lassoHoverCursor = '';
      const erR = (ERASER_SIZES[cfg.eraserSizeIdx || 1] || ERASER_SIZES[1]).radius;
      this.activeCanvas.style.cursor = this.tempEraser
        ? buildEraserCursorCss(cfg.eraserMode, erR)
        : resolveToolCursorCss(activeTool, cfg);

      if (cfg.tool !== 'laser' && (this.laserHoverPoint || this.laserPoints.length > 0 || this.laserActive)) {
        this.laserHoverPoint = null;
        this.laserPoints = [];
        this.laserActive = false;
        if (this.laserRaf) {
          cancelAnimationFrame(this.laserRaf);
          this.laserRaf = null;
        }
        this.redrawActiveOverlay();
      }
      if (cfg.tool !== 'lasso' && this.selectedIds.size > 0) {
        this.clearSelection();
      }
      if (cfg.tool !== 'eraser' && !this.tempEraser && (this.eraserCursor || (this.eraserHoverIds && this.eraserHoverIds.size > 0))) {
        this.eraserCursor = null;
        if (this.eraserHoverIds) this.eraserHoverIds.clear();
        this.redrawActiveOverlay();
      }
    }

    syncSize() {
      const rect = this.hostEl.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

      if (this.mode === 'anchored') {
        this._cachedLayoutAnchors = null;
      }
      this._activeRect = null;

      if (w === this.cssWidth && h === this.cssHeight && dpr === this.dpr) return;

      this.cssWidth = w;
      this.cssHeight = h;
      this.dpr = dpr;

      [this.staticCanvas, this.activeCanvas].forEach(c => {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
        c.style.width = `${w}px`;
        c.style.height = `${h}px`;
      });

      this.redrawStatic();
      this.redrawActiveOverlay();
    }

    getCurrentLayoutAnchors() {
      if (this.mode !== 'anchored') return null;
      if (!this._cachedLayoutAnchors) {
        this._cachedLayoutAnchors = collectCardLayoutAnchors(this.hostEl);
      }
      return this._cachedLayoutAnchors;
    }

    // Check if existing anchored strokes were drawn under a different card layout (e.g., single-col vs split-pane, different font scale, or resized pane)
    needsAnchoredReflow() {
      if (this.mode !== 'anchored' || this.cssWidth <= 0) return false;
      const strokes = this.boardData?.strokes;
      const meta = this.boardData?.anchorMeta;
      if (!Array.isArray(strokes) || strokes.length === 0 || !meta || !Number.isFinite(meta.refWidth)) return false;
      if (Math.abs(this.cssWidth - meta.refWidth) > 2) return true;
      const origAnchors = meta.anchors;
      if (!Array.isArray(origAnchors) || origAnchors.length === 0) return false;
      const curAnchors = this.getCurrentLayoutAnchors();
      if (!Array.isArray(curAnchors) || curAnchors.length === 0) return false;
      const curQuick = new Map(curAnchors.map(a => [a.k, a]));
      let checked = 0;
      for (let i = 0; i < origAnchors.length && checked < 14; i += Math.max(1, Math.floor(origAnchors.length / 10))) {
        const oa = origAnchors[i];
        const ca = curQuick.get(oa.k);
        if (ca) {
          if (Math.abs(ca.x - oa.x) > 2.5 || Math.abs(ca.y - oa.y) > 2.5) return true;
          checked++;
        }
      }
      return false;
    }

    // Rebase stored anchored strokes onto the current card layout right before mutating (drawing new strokes, erasing, or lasso-editing)
    // so old strokes and newly added strokes share one unified coordinate frame without sudden jumps!
    rebaseAnchoredStrokesToCurrentLayout() {
      if (!this.needsAnchoredReflow()) return false;
      const curAnchors = this.getCurrentLayoutAnchors() || [];
      const projected = projectAnchoredStrokesToLayout(
        this.boardData.strokes,
        this.boardData.anchorMeta,
        curAnchors,
        this.cssWidth
      );
      this.boardData.strokes = cloneStrokes(projected);
      if (this.boardData.anchorMeta) {
        this.boardData.anchorMeta = Object.assign({}, this.boardData.anchorMeta, {
          refWidth: Math.round(this.cssWidth),
          refHeight: Math.round(this.cssHeight),
          anchors: curAnchors
        });
      }
      return true;
    }

    // Return render-ready strokes (semantically reflowed for anchored cards, zero-copy for infinite scratchpad)
    getEffectiveRenderStrokes() {
      const raw = this.boardData?.strokes || [];
      if (this.mode !== 'anchored' || raw.length === 0 || !this.needsAnchoredReflow()) {
        return raw;
      }
      return projectAnchoredStrokesToLayout(
        raw,
        this.boardData.anchorMeta,
        this.getCurrentLayoutAnchors() || [],
        this.cssWidth
      );
    }

    // Camera Controls (Infinite Mode)
    cancelCameraEase() {
      if (this._camEaseRaf) {
        if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this._camEaseRaf);
        else clearTimeout(this._camEaseRaf);
        this._camEaseRaf = null;
      }
      this._camEaseTarget = null;
    }

    animateCameraTo(targetCam) {
      if (this.mode !== 'infinite' || !targetCam) return;
      const cam = this.getCamera();
      const tz = Number.isFinite(targetCam.zoom) ? Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, targetCam.zoom)) : cam.zoom;
      const tx = Number.isFinite(targetCam.panX) ? targetCam.panX : cam.panX;
      const ty = Number.isFinite(targetCam.panY) ? targetCam.panY : cam.panY;
      if (Math.abs(tz - cam.zoom) < 0.001 && Math.abs(tx - cam.panX) < 0.5 && Math.abs(ty - cam.panY) < 0.5) {
        return;
      }
      this._camEaseTarget = { zoom: tz, panX: tx, panY: ty };
      if (this._camEaseRaf) return;
      this._camEaseLastTs = 0;
      const raf = typeof requestAnimationFrame === 'function'
        ? requestAnimationFrame
        : (fn => setTimeout(() => fn(typeof performance !== 'undefined' ? performance.now() : Date.now()), 16));
      const stepEase = (ts) => {
        this._camEaseRaf = null;
        const tgt = this._camEaseTarget;
        if (!tgt || this.mode !== 'infinite') return;
        const now = Number.isFinite(ts) ? ts : (typeof performance !== 'undefined' ? performance.now() : Date.now());
        const dt = this._camEaseLastTs > 0 ? Math.min(64, Math.max(8, now - this._camEaseLastTs)) : 16;
        this._camEaseLastTs = now;
        const c = this.getCamera();
        const alpha = 1 - Math.pow(0.0015, dt / 230);
        c.zoom += (tgt.zoom - c.zoom) * alpha;
        c.panX += (tgt.panX - c.panX) * alpha;
        c.panY += (tgt.panY - c.panY) * alpha;
        const done = Math.abs(tgt.zoom - c.zoom) < 0.0015 && Math.abs(tgt.panX - c.panX) < 0.6 && Math.abs(tgt.panY - c.panY) < 0.6;
        if (done) {
          c.zoom = tgt.zoom;
          c.panX = tgt.panX;
          c.panY = tgt.panY;
          this._camEaseTarget = null;
        }
        this.redrawStatic();
        this.redrawActiveOverlay();
        if (this.onCameraChange) this.onCameraChange(c);
        if (!done) {
          this._camEaseRaf = raf(stepEase);
        }
      };
      this._camEaseRaf = raf(stepEase);
    }

    ensureWorldBoundsInView(worldBounds, options = {}) {
      if (!worldBounds) return;
      if (this.mode === 'anchored') {
        this.ensureAnchoredBoundsInScrollView(worldBounds, options);
        return;
      }
      if (this.cssWidth <= 0 || this.cssHeight <= 0) return;
      const cam = this.getCamera();
      const baseTarget = this._camEaseTarget || cam;
      const padL = 50;
      const padR = 50;
      const padT = 44;
      const padB = 92;
      const safeW = Math.max(120, this.cssWidth - padL - padR);
      const safeH = Math.max(96, this.cssHeight - padT - padB);

      const bw = Math.max(1, worldBounds.maxX - worldBounds.minX);
      const bh = Math.max(1, worldBounds.maxY - worldBounds.minY);
      let tz = baseTarget.zoom || cam.zoom || 1;
      if (bw * tz > safeW * 0.94 || bh * tz > safeH * 0.94) {
        tz = Math.max(MIN_ZOOM, Math.min(tz, (safeW * 0.88) / bw, (safeH * 0.88) / bh));
      }

      let basePanX = baseTarget.panX;
      let basePanY = baseTarget.panY;
      if (Math.abs(tz - baseTarget.zoom) > 0.002) {
        const anchorWX = (this.cssWidth * 0.5 - baseTarget.panX) / Math.max(0.1, baseTarget.zoom);
        const anchorWY = (this.cssHeight * 0.5 - baseTarget.panY) / Math.max(0.1, baseTarget.zoom);
        basePanX = this.cssWidth * 0.5 - anchorWX * tz;
        basePanY = this.cssHeight * 0.5 - anchorWY * tz;
      }

      const sMinX = worldBounds.minX * tz + basePanX;
      const sMaxX = worldBounds.maxX * tz + basePanX;
      const sMinY = worldBounds.minY * tz + basePanY;
      const sMaxY = worldBounds.maxY * tz + basePanY;

      const insideX = sMinX >= padL && sMaxX <= this.cssWidth - padR;
      const insideY = sMinY >= padT && sMaxY <= this.cssHeight - padB;
      if (insideX && insideY && Math.abs(tz - baseTarget.zoom) <= 0.002) {
        return;
      }

      let dx = 0;
      let dy = 0;
      if (!insideX) {
        if (sMaxX - sMinX > safeW) {
          dx = (padL + safeW * 0.5) - (sMinX + sMaxX) * 0.5;
        } else if (sMinX < padL) {
          dx = (padL + 24) - sMinX;
        } else if (sMaxX > this.cssWidth - padR) {
          dx = (this.cssWidth - padR - 24) - sMaxX;
        }
      }
      if (!insideY) {
        if (sMaxY - sMinY > safeH) {
          dy = (padT + safeH * 0.5) - (sMinY + sMaxY) * 0.5;
        } else if (sMinY < padT) {
          dy = (padT + 24) - sMinY;
        } else if (sMaxY > this.cssHeight - padB) {
          dy = (this.cssHeight - padB - 28) - sMaxY;
        }
      }

      const nextCam = { zoom: tz, panX: basePanX + dx, panY: basePanY + dy };
      if (options.immediate) {
        this.cancelCameraEase();
        cam.zoom = nextCam.zoom;
        cam.panX = nextCam.panX;
        cam.panY = nextCam.panY;
        this.redrawStatic();
        this.redrawActiveOverlay();
        if (this.onCameraChange) this.onCameraChange(cam);
      } else {
        this.animateCameraTo(nextCam);
      }
    }

    ensureAnchoredBoundsInScrollView(worldBounds, options = {}) {
      if (this.mode !== 'anchored' || !worldBounds || !this.hostEl || typeof window === 'undefined') return;
      const uScale = this.getUnitScale();
      const topPx = worldBounds.minY * uScale;
      const botPx = worldBounds.maxY * uScale;
      let scroller = this.hostEl.parentElement;
      while (scroller && scroller !== document.body) {
        try {
          const cs = window.getComputedStyle ? window.getComputedStyle(scroller) : null;
          const oy = cs ? cs.overflowY : '';
          if ((oy === 'auto' || oy === 'scroll') && scroller.scrollHeight > scroller.clientHeight + 8) {
            break;
          }
        } catch (_) {}
        scroller = scroller.parentElement;
      }
      if (!scroller || scroller === document.body) return;
      const hostRect = this.hostEl.getBoundingClientRect();
      const scrRect = scroller.getBoundingClientRect();
      const relTop = (hostRect.top - scrRect.top) + topPx;
      const relBot = (hostRect.top - scrRect.top) + botPx;
      const marginTop = 28;
      const marginBot = 84;
      if (relTop >= marginTop && relBot <= scroller.clientHeight - marginBot) return;
      const targetCenter = (relTop + relBot) * 0.5;
      const desiredOffset = scroller.clientHeight * 0.38;
      const nextScrollTop = Math.max(0, scroller.scrollTop + (targetCenter - desiredOffset));
      if (typeof scroller.scrollTo === 'function') {
        scroller.scrollTo({ top: nextScrollTop, behavior: options.immediate ? 'auto' : 'smooth' });
      } else {
        scroller.scrollTop = nextScrollTop;
      }
    }

    zoomAt(newZoom, anchorSX, anchorSY) {
      if (this.mode !== 'infinite') return;
      this.cancelCameraEase();
      const cam = this.getCamera();
      const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newZoom));
      if (Math.abs(clamped - cam.zoom) < 0.001) return;
      const sx = anchorSX != null ? anchorSX : this.cssWidth * 0.5;
      const sy = anchorSY != null ? anchorSY : this.cssHeight * 0.5;
      const wx = (sx - cam.panX) / cam.zoom;
      const wy = (sy - cam.panY) / cam.zoom;
      cam.zoom = clamped;
      cam.panX = sx - wx * clamped;
      cam.panY = sy - wy * clamped;
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (this.onCameraChange) this.onCameraChange(cam);
    }

    resetCamera() {
      if (this.mode !== 'infinite') return;
      this.cancelCameraEase();
      const cam = this.getCamera();
      cam.panX = 0;
      cam.panY = 0;
      cam.zoom = 1;
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (this.onCameraChange) this.onCameraChange(cam);
    }

    zoomToFitAll() {
      if (this.mode !== 'infinite') return;
      this.cancelCameraEase();
      const cam = this.getCamera();
      const bounds = getSelectionBounds(this.boardData.strokes);
      if (!bounds) {
        this.resetCamera();
        return;
      }
      const pad = 48;
      const bw = Math.max(80, bounds.maxX - bounds.minX);
      const bh = Math.max(80, bounds.maxY - bounds.minY);
      const z = Math.max(MIN_ZOOM, Math.min(1.35, Math.min((this.cssWidth - pad * 2) / bw, (this.cssHeight - pad * 2) / bh)));
      cam.zoom = z;
      cam.panX = (this.cssWidth - bw * z) * 0.5 - bounds.minX * z;
      cam.panY = (this.cssHeight - bh * z) * 0.5 - bounds.minY * z;
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (this.onCameraChange) this.onCameraChange(cam);
    }

    // Pin an image onto the canvas (at exact drop screen coords if provided, otherwise viewport center)
    addPinnedImage(src, naturalW, naturalH, dropScreenPt = null) {
      if (this.isReplaying()) this.stopReplay({ reason: 'mutation', restoreCamera: true });
      this.syncSize();
      const targetSX = dropScreenPt && Number.isFinite(dropScreenPt.x) ? dropScreenPt.x : this.cssWidth * 0.5;
      const targetSY = dropScreenPt && Number.isFinite(dropScreenPt.y) ? dropScreenPt.y : this.cssHeight * 0.42;
      const centerW = this.screenToWorld(targetSX, targetSY);
      const unitScale = this.getUnitScale();
      const targetScreenW = Math.min(this.cssWidth * 0.58, Math.max(200, Math.min(naturalW || 320, 420)));
      const ratio = (naturalH && naturalW) ? (naturalH / naturalW) : 0.7;
      const cam = this.getCamera();
      const worldW = (targetScreenW / cam.zoom) / unitScale;
      const worldH = worldW * ratio;

      this.rebaseAnchoredStrokesToCurrentLayout();
      this.pushUndoSnapshot(this.boardData.strokes);
      const el = {
        id: nextStrokeId(),
        kind: 'image',
        t: Date.now(),
        src,
        x: centerW.x - worldW * 0.5,
        y: centerW.y - worldH * 0.5,
        w: worldW,
        h: worldH,
        rotation: 0,
        blendMode: 'auto',
        opacity: 1,
        locked: false
      };
      this.boardData.strokes.push(el);
      this.selectedIds = new Set([el.id]);
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (this.onMutated) this.onMutated();
      if (this.onSelectionChange) this.notifySelectionChange();
      return el;
    }

    // Update properties (blendMode / opacity / locked) on currently selected pinned image(s)
    updateSelectedImageProps(patch) {
      const sel = this.getSelectedElements().filter(el => el.kind === 'image');
      if (!sel.length || !patch) return false;
      this.pushUndoSnapshot(this.boardData.strokes);
      let lockedNow = false;
      for (const el of sel) {
        if (patch.blendMode !== undefined) el.blendMode = patch.blendMode;
        if (patch.opacity !== undefined) el.opacity = patch.opacity;
        if (patch.locked !== undefined) {
          el.locked = Boolean(patch.locked);
          if (el.locked) lockedNow = true;
        }
      }
      if (lockedNow) {
        this.selectedIds.clear();
      }
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (this.onMutated) this.onMutated();
      this.notifySelectionChange();
      return true;
    }

    // Add a dynamic function plot element onto the canvas (backdrop layer, immune to eraser)
    addFuncPlot(config = {}) {
      if (this.isReplaying()) this.stopReplay({ reason: 'mutation', restoreCamera: true });
      this.syncSize();
      // Place newly created plot slightly left of center so the right-side f(x) parameter popover does not cover half the graph!
      const centerW = this.screenToWorld(this.cssWidth * 0.34, this.cssHeight * 0.48);
      const unitScale = this.getUnitScale();
      const cam = this.getCamera();
      const targetScreenW = Math.min(this.cssWidth * 0.68, 420);
      const targetScreenH = Math.round(targetScreenW * 0.78);
      const worldW = (targetScreenW / cam.zoom) / unitScale;
      const worldH = (targetScreenH / cam.zoom) / unitScale;

      const curves = Array.isArray(config.curves) && config.curves.length > 0
        ? config.curves.map(c => ({ expr: String(c.expr || ''), colorKey: c.colorKey || 'blue' }))
        : [{ expr: 'k*x + b', colorKey: 'blue' }];
      const params = Object.assign({}, config.params || {});

      this.pushUndoSnapshot(this.boardData.strokes);
      const el = {
        id: nextStrokeId(),
        kind: 'funcplot',
        t: Date.now(),
        x: centerW.x - worldW * 0.5,
        y: centerW.y - worldH * 0.5,
        w: worldW,
        h: worldH,
        rotation: 0,
        locked: false,
        xMin: Number.isFinite(config.xMin) ? config.xMin : -6,
        xMax: Number.isFinite(config.xMax) ? config.xMax : 6,
        yMin: Number.isFinite(config.yMin) ? config.yMin : -5,
        yMax: Number.isFinite(config.yMax) ? config.yMax : 5,
        curves,
        params
      };
      this.boardData.strokes.push(el);
      this.selectedIds = new Set([el.id]);
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (this.onMutated) this.onMutated();
      this.notifySelectionChange();
      return el;
    }

    // Update a function plot element (supports 60fps parameter slider scrubbing with recordUndo=false)
    updateFuncPlot(id, patch, recordUndo = false) {
      const el = this.boardData.strokes.find(s => s && s.id === id && s.kind === 'funcplot');
      if (!el || !patch) return false;
      if (recordUndo) this.pushUndoSnapshot(this.boardData.strokes);
      if (Array.isArray(patch.curves)) {
        el.curves = patch.curves.map(c => ({ expr: String(c.expr || ''), colorKey: c.colorKey || 'blue' }));
      }
      if (patch.params && typeof patch.params === 'object') {
        el.params = Object.assign({}, patch.params);
      }
      if (Number.isFinite(patch.xMin)) el.xMin = patch.xMin;
      if (Number.isFinite(patch.xMax)) el.xMax = patch.xMax;
      if (Number.isFinite(patch.yMin)) el.yMin = patch.yMin;
      if (Number.isFinite(patch.yMax)) el.yMax = patch.yMax;
      if (patch.locked !== undefined) {
        el.locked = Boolean(patch.locked);
        if (el.locked) this.selectedIds.delete(el.id);
      }
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (recordUndo && this.onMutated) this.onMutated();
      if (patch.locked !== undefined) this.notifySelectionChange();
      return true;
    }

    // Add a text / formula block at given world coordinates
    addTextElement(worldX, worldY, text, colorKey, fontSize) {
      const clean = String(text || '').trim();
      if (!clean) return null;
      if (this.isReplaying()) this.stopReplay({ reason: 'mutation', restoreCamera: true });
      const unitScale = this.getUnitScale();
      const formatted = formatInlineMathForCanvas(clean);
      const lines = formatted.split('\n');
      const zoomScale = this.mode === 'infinite' ? Math.max(0.5, Math.min(3.0, this.getCamera().zoom || 1)) : 1;
      const fs = roundNum((fontSize || 20) / zoomScale, 2);
      const ctx = this.staticCtx;
      let maxLineW = 80;
      if (ctx) {
        ctx.save();
        ctx.font = `500 ${fs}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
        for (const ln of lines) {
          maxLineW = Math.max(maxLineW, ctx.measureText(ln).width + 16);
        }
        ctx.restore();
      }
      const boxH = Math.max(28, lines.length * fs * 1.42 + 10);

      this.rebaseAnchoredStrokesToCurrentLayout();
      this.pushUndoSnapshot(this.boardData.strokes);
      const el = {
        id: nextStrokeId(),
        kind: 'text',
        t: Date.now(),
        text: clean,
        colorKey: colorKey || 'primary',
        fontSize: fs,
        x: worldX,
        y: worldY,
        w: maxLineW / unitScale,
        h: boxH / unitScale,
        rotation: 0
      };
      this.boardData.strokes.push(el);
      this.redrawStatic();
      if (this.onMutated) this.onMutated();
      return el;
    }

    // Selection actions (Lasso)
    getSelectedElements() {
      if (this.selectedIds.size === 0) return [];
      return this.boardData.strokes.filter(s => this.selectedIds.has(s.id));
    }

    clearSelection() {
      if (this.selectedIds.size === 0) return;
      this.selectedIds.clear();
      this.redrawActiveOverlay();
      this.notifySelectionChange();
    }

    recolorSelection(colorKey) {
      const sel = this.getSelectedElements();
      if (!sel.length) return;
      this.pushUndoSnapshot(this.boardData.strokes);
      for (const el of sel) {
        if (el.kind !== 'image' && el.kind !== 'funcplot') el.colorKey = colorKey;
      }
      this.redrawStatic();
      if (this.onMutated) this.onMutated();
    }

    duplicateSelection() {
      const sel = this.getSelectedElements();
      if (!sel.length) return;
      this.pushUndoSnapshot(this.boardData.strokes);
      const offset = 28 / (this.getUnitScale() * this.getCamera().zoom);
      const newIds = new Set();
      for (const el of sel) {
        const copy = cloneElement(el);
        copy.id = nextStrokeId();
        copy.t = Date.now();
        translateElement(copy, offset, offset);
        this.boardData.strokes.push(copy);
        newIds.add(copy.id);
      }
      this.selectedIds = newIds;
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (this.onMutated) this.onMutated();
      this.notifySelectionChange();
    }

    deleteSelection() {
      if (this.selectedIds.size === 0) return;
      this.pushUndoSnapshot(this.boardData.strokes);
      this.boardData.strokes = this.boardData.strokes.filter(s => !this.selectedIds.has(s.id));
      this.selectedIds.clear();
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (this.onMutated) this.onMutated();
      this.notifySelectionChange();
    }

    notifySelectionChange() {
      if (!this.onSelectionChange) return;
      const sel = this.getSelectedElements();
      if (!sel.length) {
        this.onSelectionChange(null);
        return;
      }
      const b = getSelectionBounds(sel, this.getUnitScale());
      if (!b) {
        this.onSelectionChange(null);
        return;
      }
      const tl = this.worldToScreen(b.minX, b.minY);
      const br = this.worldToScreen(b.maxX, b.maxY);
      const isSingleImage = sel.length === 1 && sel[0].kind === 'image';
      const isSingleFuncPlot = sel.length === 1 && sel[0].kind === 'funcplot';
      const theme = this.getConfig().theme || 'light';
      this.onSelectionChange({
        count: sel.length,
        isSingleImage,
        isSingleFuncPlot,
        imageProps: isSingleImage ? {
          blendMode: sel[0].blendMode || 'auto',
          effectiveBlendMode: resolveImageBlendMode(sel[0].blendMode, theme),
          opacity: sel[0].opacity != null ? sel[0].opacity : 1,
          locked: Boolean(sel[0].locked)
        } : null,
        funcPlotProps: isSingleFuncPlot ? {
          id: sel[0].id,
          curves: Array.isArray(sel[0].curves) ? sel[0].curves.map(c => Object.assign({}, c)) : [],
          params: sel[0].params ? Object.assign({}, sel[0].params) : {},
          xMin: sel[0].xMin,
          xMax: sel[0].xMax,
          yMin: sel[0].yMin,
          yMax: sel[0].yMax,
          locked: Boolean(sel[0].locked)
        } : null,
        screenRect: { left: tl.x, top: tl.y, right: br.x, bottom: br.y }
      });
    }

    redrawStatic() {
      if (this.externalReplayFrame) {
        this.renderReplayScene(this.externalReplayFrame);
        return;
      }
      if (this.replayState) {
        this.renderReplayFrame();
        return;
      }
      const ctx = this.staticCtx;
      if (!ctx || this.cssWidth <= 0) return;
      const cfg = this.getConfig();
      const theme = cfg.theme || 'light';
      const unitScale = this.getUnitScale();

      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);

      if (this.mode === 'infinite') {
        const cam = this.getCamera();
        drawInfinitePattern(ctx, this.cssWidth, this.cssHeight, cam, cfg.pattern || 'grid', theme);
        ctx.setTransform(this.dpr * cam.zoom, 0, 0, this.dpr * cam.zoom, this.dpr * cam.panX, this.dpr * cam.panY);
      }

      const onImgLoad = () => this.redrawStatic();
      const renderStrokes = this.getEffectiveRenderStrokes();
      // Pass 1: Backdrop image & function plot layer (always beneath strokes so annotations stay crisp on top)
      for (const s of renderStrokes) {
        if (s.kind === 'image' || s.kind === 'funcplot') drawStrokeOnCtx(ctx, s, unitScale, theme, false, onImgLoad);
      }
      // Pass 2: Annotations, shapes & text layer
      for (const s of renderStrokes) {
        if (s.kind !== 'image' && s.kind !== 'funcplot') drawStrokeOnCtx(ctx, s, unitScale, theme, false, onImgLoad);
      }
      ctx.restore();
    }

    // ======================================================================
    // External Replay Scene Frame Renderer (drives single & cross-surface replay)
    // ======================================================================
    setExternalReplayFrame(frameSpec) {
      if (!frameSpec) {
        this.clearExternalReplayFrame();
        return;
      }
      if (this.replayState) {
        this.stopReplay({ silent: true, restoreCamera: false });
      }
      this.clearSelection();
      const visibleSet = frameSpec.visibleSet instanceof Set
        ? frameSpec.visibleSet
        : new Set(Array.isArray(frameSpec.visibleIndices) ? frameSpec.visibleIndices : []);
      const backdropSet = frameSpec.backdropSet instanceof Set
        ? frameSpec.backdropSet
        : new Set(Array.isArray(frameSpec.backdropIndices) ? frameSpec.backdropIndices : []);
      this.externalReplayFrame = {
        visibleSet,
        backdropSet,
        activeStrokeIdx: Number.isInteger(frameSpec.activeStrokeIdx) ? frameSpec.activeStrokeIdx : -1,
        activeProgress: Number.isFinite(frameSpec.activeProgress) ? frameSpec.activeProgress : 0,
        showGhost: Boolean(frameSpec.showGhost)
      };
      this.syncPointerInteraction();
      this.renderReplayScene(this.externalReplayFrame);
    }

    clearExternalReplayFrame() {
      if (!this.externalReplayFrame && !this.replayProtected) return;
      this.externalReplayFrame = null;
      this.replayProtected = false;
      this.syncPointerInteraction();
      this.redrawStatic();
      this.redrawActiveOverlay();
    }

    renderReplayScene(scene) {
      const ctx = this.staticCtx;
      if (!scene || !ctx || this.cssWidth <= 0) return;
      const cfg = this.getConfig();
      const theme = cfg.theme || 'light';
      const unitScale = this.getUnitScale();
      const rawStrokes = this.boardData.strokes || [];
      const needAnchoredProjection = this.mode === 'anchored' && rawStrokes.length > 0 && this.needsAnchoredReflow();
      const curAnchorsForReplay = needAnchoredProjection ? (this.getCurrentLayoutAnchors() || []) : null;
      const projectIdxStroke = (idx) => {
        const s = rawStrokes[idx];
        if (!s || !needAnchoredProjection) return [s];
        return projectAnchoredStrokesToLayout([s], this.boardData.anchorMeta, curAnchorsForReplay, this.cssWidth);
      };

      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);

      if (this.mode === 'infinite') {
        const cam = this.getCamera();
        drawInfinitePattern(ctx, this.cssWidth, this.cssHeight, cam, cfg.pattern || 'grid', theme);
        ctx.setTransform(this.dpr * cam.zoom, 0, 0, this.dpr * cam.zoom, this.dpr * cam.panX, this.dpr * cam.panY);
      }

      const onImgLoad = () => {
        if (this.externalReplayFrame || this.replayState) this.redrawStatic();
      };
      const visibleSet = scene.visibleSet;
      const backdropSet = scene.backdropSet;
      const activeIdx = (scene.activeStrokeIdx >= 0 && scene.activeStrokeIdx < rawStrokes.length && scene.activeProgress > 0)
        ? scene.activeStrokeIdx
        : -1;
      let activeTip = null;

      // Pass 1: Persistent reference diagrams & completed media backdrops
      for (let i = 0; i < rawStrokes.length; i++) {
        const s = rawStrokes[i];
        if (!s || (s.kind !== 'image' && s.kind !== 'funcplot')) continue;
        if (backdropSet.has(i) || visibleSet.has(i)) {
          for (const ps of projectIdxStroke(i)) drawStrokeOnCtx(ctx, ps, unitScale, theme, false, onImgLoad);
        } else if (i === activeIdx) {
          for (const ps of projectIdxStroke(i)) drawStrokeReplayPartial(ctx, ps, scene.activeProgress, unitScale, theme, onImgLoad);
        }
      }

      // Pass 2: Ghost watermark preview of upcoming strokes (teacher perspective guide)
      if (scene.showGhost) {
        const ghostAlpha = theme === 'dark' ? 0.16 : 0.13;
        ctx.save();
        ctx.globalAlpha = ghostAlpha;
        for (let i = 0; i < rawStrokes.length; i++) {
          if (backdropSet.has(i) || visibleSet.has(i)) continue;
          const s = rawStrokes[i];
          if (!s || s.kind === 'image' || s.kind === 'funcplot') continue;
          for (const ps of projectIdxStroke(i)) drawStrokeOnCtx(ctx, ps, unitScale, theme, false, onImgLoad);
        }
        ctx.restore();
      }

      // Pass 3: Completed annotation strokes, shapes & text
      for (let i = 0; i < rawStrokes.length; i++) {
        const s = rawStrokes[i];
        if (!s || s.kind === 'image' || s.kind === 'funcplot') continue;
        if (visibleSet.has(i)) {
          for (const ps of projectIdxStroke(i)) drawStrokeOnCtx(ctx, ps, unitScale, theme, false, onImgLoad);
        }
      }

      // Pass 4: Currently tracing partial stroke + glowing pen-tip indicator
      if (activeIdx !== -1) {
        const s = rawStrokes[activeIdx];
        if (s && s.kind !== 'image' && s.kind !== 'funcplot') {
          const segs = projectIdxStroke(activeIdx);
          if (segs.length === 1) {
            activeTip = drawStrokeReplayPartial(ctx, segs[0], scene.activeProgress, unitScale, theme, onImgLoad);
          } else if (segs.length > 1) {
            const totalSegs = segs.length;
            const scaledP = scene.activeProgress * totalSegs;
            const curSegIdx = Math.min(totalSegs - 1, Math.floor(scaledP));
            for (let k = 0; k < curSegIdx; k++) {
              drawStrokeOnCtx(ctx, segs[k], unitScale, theme, false, onImgLoad);
            }
            const segLocalP = curSegIdx < Math.floor(scaledP) ? 1 : (scaledP - curSegIdx);
            activeTip = drawStrokeReplayPartial(ctx, segs[curSegIdx], segLocalP, unitScale, theme, onImgLoad);
          }
        }
      }

      if (activeTip && Number.isFinite(activeTip.tipX) && Number.isFinite(activeTip.tipY)) {
        const activeStroke = activeIdx !== -1 ? rawStrokes[activeIdx] : null;
        const tipColor = activeStroke
          ? resolveColor(activeStroke.colorKey, theme, activeStroke.kind === 'highlighter')
          : (theme === 'dark' ? '#64D2FF' : '#0071E3');
        const invZoom = this.mode === 'infinite' ? (1 / Math.max(0.25, this.getCamera().zoom)) : 1;
        ctx.save();
        ctx.globalAlpha = 0.25;
        ctx.fillStyle = tipColor;
        ctx.beginPath();
        ctx.arc(activeTip.tipX, activeTip.tipY, 9.5 * invZoom, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.96;
        ctx.beginPath();
        ctx.arc(activeTip.tipX, activeTip.tipY, 4 * invZoom, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // ======================================================================
    // Standalone Step-Clustered Replay Controller (never mutates boardData)
    // ======================================================================
    isReplaying() {
      return Boolean(this.replayState);
    }

    getReplayState() {
      const rs = this.replayState;
      if (!rs) {
        const plan = buildBoardReplayPlan(this.boardData.strokes || [], this.getUnitScale(), {
          mode: this.mode,
          refWidth: this.boardData?.anchorMeta?.refWidth
        });
        return {
          active: false,
          playing: false,
          completedCount: 0,
          progress: 0,
          currentIndex: 0,
          total: plan.items.length,
          stepIndex: 0,
          stepTotal: plan.steps.length,
          awaitingNextStep: false,
          stepPause: false,
          showGhost: false,
          speed: 1
        };
      }
      const doneCount = rs.completedCount;
      const progress = Math.min(rs.total, doneCount + (doneCount < rs.total ? (rs.inStrokeProgress || 0) : 0));
      let stepIdx = rs.steps.length;
      if (doneCount < rs.total) {
        const curItem = rs.items[doneCount];
        stepIdx = curItem ? (curItem.stepIndex + (rs.inStrokeProgress > 0 || doneCount > rs.steps[curItem.stepIndex].itemStart ? 1 : 0)) : 0;
      }
      return {
        active: true,
        playing: rs.playing,
        completedCount: doneCount,
        progress,
        currentIndex: Math.min(rs.total, doneCount + (rs.inStrokeProgress > 0 && doneCount < rs.total ? 1 : 0)),
        total: rs.total,
        stepIndex: Math.min(rs.steps.length, stepIdx),
        stepTotal: rs.steps.length,
        awaitingNextStep: Boolean(!rs.playing && doneCount > 0 && doneCount < rs.total && rs.stepPause),
        stepPause: Boolean(rs.stepPause),
        showGhost: Boolean(rs.showGhost),
        speed: rs.speed
      };
    }

    startReplay(options = {}) {
      const strokes = this.boardData.strokes || [];
      if (!strokes.length) return false;
      if (this.replayState) this.stopReplay({ silent: true, restoreCamera: false });
      this.externalReplayFrame = null;
      this.clearSelection();
      this.cancelActiveStroke();

      const cam = this.getCamera();
      const unitScale = this.getUnitScale();
      const plan = buildBoardReplayPlan(strokes, unitScale, {
        mode: this.mode,
        refWidth: this.boardData?.anchorMeta?.refWidth,
        pinBackdrop: options.pinBackdrop !== false
      });
      if (!plan.items.length) return false;
      const speed = Number.isFinite(options.speed) && options.speed > 0 ? options.speed : 1;

      this.replayState = {
        playing: true,
        speed,
        stepPause: Boolean(options.stepPause),
        showGhost: Boolean(options.showGhost),
        backdropSet: new Set(plan.backdropIndices),
        items: plan.items,
        steps: plan.steps,
        total: plan.items.length,
        completedCount: 0,
        inStrokeProgress: 0,
        inPauseMs: 0,
        lastTs: 0,
        rafId: null,
        origCamera: this.mode === 'infinite' ? { panX: cam.panX, panY: cam.panY, zoom: cam.zoom } : null,
        lastFollowedStepIdx: -1,
        onUpdate: typeof options.onUpdate === 'function' ? options.onUpdate : null,
        onExit: typeof options.onExit === 'function' ? options.onExit : null
      };

      this.syncPointerInteraction();
      this.ensureReplayCameraForItem(0);
      this.renderReplayFrame();
      this.notifyReplayUpdate();
      this.scheduleReplayTick();
      return true;
    }

    ensureReplayCameraForItem(itemIdx, immediate = false) {
      const rs = this.replayState;
      if (!rs) return;
      const item = rs.items[Math.max(0, Math.min(rs.total - 1, itemIdx))];
      if (!item) return;
      const step = rs.steps[item.stepIndex];
      if (!step) return;
      if (!immediate && rs.lastFollowedStepIdx === step.stepIndex) return;
      rs.lastFollowedStepIdx = step.stepIndex;
      this.ensureWorldBoundsInView(step.worldBounds, { immediate });
    }

    notifyReplayUpdate() {
      const rs = this.replayState;
      if (rs && rs.onUpdate) {
        try { rs.onUpdate(this.getReplayState()); } catch (_) {}
      }
    }

    scheduleReplayTick() {
      const rs = this.replayState;
      if (!rs || !rs.playing || rs.rafId) return;
      const raf = typeof requestAnimationFrame === 'function'
        ? requestAnimationFrame
        : (fn => setTimeout(() => fn(typeof performance !== 'undefined' ? performance.now() : Date.now()), 16));
      rs.rafId = raf((ts) => this.tickReplay(ts));
    }

    tickReplay(ts) {
      const rs = this.replayState;
      if (!rs) return;
      rs.rafId = null;
      if (!rs.playing) return;

      const now = Number.isFinite(ts) ? ts : (typeof performance !== 'undefined' ? performance.now() : Date.now());
      const dt = rs.lastTs > 0 ? Math.min(80, Math.max(0, now - rs.lastTs)) : 16;
      rs.lastTs = now;

      if (rs.completedCount >= rs.total) {
        rs.playing = false;
        this.renderReplayFrame();
        this.notifyReplayUpdate();
        return;
      }

      if (rs.inPauseMs > 0) {
        rs.inPauseMs = Math.max(0, rs.inPauseMs - dt * rs.speed);
      } else {
        const curItem = rs.items[rs.completedCount];
        const dur = Math.max(40, curItem ? curItem.durationMs : 150);
        rs.inStrokeProgress += (dt * rs.speed) / dur;
        if (rs.inStrokeProgress >= 1) {
          rs.completedCount++;
          rs.inStrokeProgress = 0;
          if (rs.completedCount < rs.total) {
            if (curItem && curItem.isStepEnd && rs.stepPause) {
              rs.playing = false;
            } else {
              rs.inPauseMs = curItem ? curItem.pauseAfterMs : 30;
              this.ensureReplayCameraForItem(rs.completedCount);
            }
          } else {
            rs.playing = false;
          }
        }
      }

      this.renderReplayFrame();
      this.notifyReplayUpdate();
      if (rs.playing) this.scheduleReplayTick();
    }

    renderReplayFrame() {
      const rs = this.replayState;
      if (!rs) return;
      const doneCount = Math.min(rs.completedCount, rs.total);
      const visibleSet = new Set();
      for (let i = 0; i < doneCount; i++) {
        visibleSet.add(rs.items[i].strokeIdx);
      }
      const activeStrokeIdx = (doneCount < rs.total && rs.inStrokeProgress > 0)
        ? rs.items[doneCount].strokeIdx
        : -1;
      this.renderReplayScene({
        visibleSet,
        backdropSet: rs.backdropSet,
        activeStrokeIdx,
        activeProgress: rs.inStrokeProgress,
        showGhost: rs.showGhost
      });
    }

    pauseReplay() {
      const rs = this.replayState;
      if (!rs) return;
      rs.playing = false;
      rs.lastTs = 0;
      if (rs.rafId) {
        if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rs.rafId);
        else clearTimeout(rs.rafId);
        rs.rafId = null;
      }
      this.renderReplayFrame();
      this.notifyReplayUpdate();
    }

    resumeReplay() {
      const rs = this.replayState;
      if (!rs) return;
      if (rs.completedCount >= rs.total) {
        rs.completedCount = 0;
        rs.inStrokeProgress = 0;
        rs.inPauseMs = 0;
        rs.lastFollowedStepIdx = -1;
        this.ensureReplayCameraForItem(0);
      } else {
        this.ensureReplayCameraForItem(rs.completedCount);
      }
      rs.playing = true;
      rs.lastTs = 0;
      this.notifyReplayUpdate();
      this.scheduleReplayTick();
    }

    toggleReplayPause() {
      const rs = this.replayState;
      if (!rs) return false;
      if (rs.playing) this.pauseReplay();
      else this.resumeReplay();
      return rs.playing;
    }

    restartReplay() {
      const rs = this.replayState;
      if (!rs) return;
      rs.completedCount = 0;
      rs.inStrokeProgress = 0;
      rs.inPauseMs = 0;
      rs.lastFollowedStepIdx = -1;
      this.ensureReplayCameraForItem(0);
      rs.playing = true;
      this.renderReplayFrame();
      this.notifyReplayUpdate();
      this.scheduleReplayTick();
    }

    setReplaySpeed(speed) {
      const rs = this.replayState;
      if (!rs || !Number.isFinite(speed) || speed <= 0) return;
      rs.speed = speed;
      this.notifyReplayUpdate();
    }

    setReplayStepPause(enabled) {
      const rs = this.replayState;
      if (!rs) return;
      rs.stepPause = Boolean(enabled);
      this.notifyReplayUpdate();
    }

    setReplayShowGhost(enabled) {
      const rs = this.replayState;
      if (!rs) return;
      rs.showGhost = Boolean(enabled);
      this.renderReplayFrame();
      this.notifyReplayUpdate();
    }

    stepReplay(delta, options = {}) {
      const rs = this.replayState;
      if (!rs) return;
      if (options.byStroke) {
        this.pauseReplay();
        const nextCount = Math.max(0, Math.min(rs.total, rs.completedCount + (delta > 0 ? 1 : -1)));
        rs.completedCount = nextCount;
        rs.inStrokeProgress = 0;
        rs.inPauseMs = 0;
        if (nextCount > 0) {
          rs.lastFollowedStepIdx = -1;
          this.ensureReplayCameraForItem(Math.min(rs.total - 1, nextCount - 1));
        }
        this.renderReplayFrame();
        this.notifyReplayUpdate();
        return;
      }

      if (delta > 0) {
        if (rs.completedCount >= rs.total) return;
        const curItem = rs.items[rs.completedCount];
        const curStep = curItem ? rs.steps[curItem.stepIndex] : null;
        if (!curStep) return;
        // If mid-animation inside a step, instant-finish current step and pause; if paused at boundary in stepPause mode, animate next step!
        const atStepBoundary = rs.completedCount === curStep.itemStart && rs.inStrokeProgress <= 0.001;
        if (!rs.playing && rs.stepPause && atStepBoundary) {
          this.ensureReplayCameraForItem(rs.completedCount);
          rs.playing = true;
          this.notifyReplayUpdate();
          this.scheduleReplayTick();
          return;
        }
        this.pauseReplay();
        rs.completedCount = curStep.itemEnd + 1;
        rs.inStrokeProgress = 0;
        rs.inPauseMs = 0;
        rs.lastFollowedStepIdx = -1;
        this.ensureReplayCameraForItem(curStep.itemEnd);
        this.renderReplayFrame();
        this.notifyReplayUpdate();
      } else {
        this.pauseReplay();
        if (rs.completedCount <= 0 && rs.inStrokeProgress <= 0) return;
        let targetItemCount = 0;
        if (rs.completedCount >= rs.total) {
          const lastStep = rs.steps[rs.steps.length - 1];
          targetItemCount = lastStep ? lastStep.itemStart : 0;
        } else {
          const curItem = rs.items[rs.completedCount];
          const curStepIdx = curItem ? curItem.stepIndex : 0;
          const curStep = rs.steps[curStepIdx];
          if (curStep && (rs.completedCount > curStep.itemStart || rs.inStrokeProgress > 0.02)) {
            targetItemCount = curStep.itemStart;
          } else if (curStepIdx > 0) {
            targetItemCount = rs.steps[curStepIdx - 1].itemStart;
          } else {
            targetItemCount = 0;
          }
        }
        rs.completedCount = targetItemCount;
        rs.inStrokeProgress = 0;
        rs.inPauseMs = 0;
        rs.lastFollowedStepIdx = -1;
        this.ensureReplayCameraForItem(Math.max(0, targetItemCount));
        this.renderReplayFrame();
        this.notifyReplayUpdate();
      }
    }

    seekReplay(itemPos) {
      const rs = this.replayState;
      if (!rs) return;
      const clamped = Math.max(0, Math.min(rs.total, Number(itemPos) || 0));
      const whole = Math.floor(clamped);
      const frac = clamped - whole;
      rs.completedCount = whole;
      rs.inStrokeProgress = whole < rs.total ? frac : 0;
      rs.inPauseMs = 0;
      if (rs.total > 0) {
        const focusIdx = whole < rs.total ? whole : (rs.total - 1);
        rs.lastFollowedStepIdx = -1;
        this.ensureReplayCameraForItem(focusIdx);
      }
      this.renderReplayFrame();
      this.notifyReplayUpdate();
    }

    stopReplay(options = {}) {
      const rs = this.replayState;
      if (!rs) return false;
      if (rs.rafId) {
        if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rs.rafId);
        else clearTimeout(rs.rafId);
        rs.rafId = null;
      }
      this.cancelCameraEase();
      const origCam = rs.origCamera;
      const onExit = rs.onExit;
      this.replayState = null;
      if (options.restoreCamera === true && this.mode === 'infinite' && origCam) {
        const cam = this.getCamera();
        cam.panX = origCam.panX;
        cam.panY = origCam.panY;
        cam.zoom = origCam.zoom;
        if (this.onCameraChange) this.onCameraChange(cam);
      }
      this.syncPointerInteraction();
      this.redrawStatic();
      this.redrawActiveOverlay();
      if (!options.silent && typeof onExit === 'function') {
        try { onExit(options.reason || 'manual'); } catch (_) {}
      }
      return true;
    }

    clearActiveLayer() {
      const ctx = this.activeCtx;
      if (!ctx || this.cssWidth <= 0) return;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);
      ctx.restore();
    }

    redrawActiveOverlay() {
      this.clearActiveLayer();
      const ctx = this.activeCtx;
      if (!ctx || this.cssWidth <= 0) return;

      const cfg = this.getConfig();
      const theme = cfg.theme || 'light';
      const cam = this.getCamera();
      const unitScale = this.getUnitScale();

      // 1. Current in-progress stroke / shape
      if (this.currentStroke) {
        ctx.save();
        if (this.mode === 'infinite') {
          ctx.setTransform(this.dpr * cam.zoom, 0, 0, this.dpr * cam.zoom, this.dpr * cam.panX, this.dpr * cam.panY);
        } else {
          ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        }
        drawStrokeOnCtx(ctx, this.currentStroke, unitScale, theme, true);
        ctx.restore();
      }

      // 2. Lasso freehand ants path
      if (this.isLassoDrawing && this.lassoPath.length >= 2) {
        ctx.save();
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.strokeStyle = theme === 'dark' ? '#64D2FF' : '#0071E3';
        ctx.fillStyle = theme === 'dark' ? 'rgba(100, 210, 255, 0.12)' : 'rgba(0, 113, 227, 0.08)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(this.lassoPath[0].x, this.lassoPath[0].y);
        for (let i = 1; i < this.lassoPath.length; i++) {
          ctx.lineTo(this.lassoPath[i].x, this.lassoPath[i].y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // 3. Selection Bounding Box + 8 Scale Handles + Top Rotate Handle
      if (this.selectedIds.size > 0) {
        const sel = this.getSelectedElements();
        const b = getSelectionBounds(sel, unitScale);
        if (b) {
          const tl = this.worldToScreen(b.minX, b.minY);
          const br = this.worldToScreen(b.maxX, b.maxY);
          const pad = 8;
          const x = tl.x - pad, y = tl.y - pad;
          const w = Math.max(16, (br.x - tl.x) + pad * 2);
          const h = Math.max(16, (br.y - tl.y) + pad * 2);
          const accent = theme === 'dark' ? '#64D2FF' : '#0071E3';

          ctx.save();
          ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.5;
          ctx.setLineDash([5, 4]);
          ctx.strokeRect(x, y, w, h);
          ctx.setLineDash([]);

          // Rotate handle stem + circle
          const rx = x + w * 0.5;
          const ry = y - 26;
          ctx.beginPath();
          ctx.moveTo(rx, y);
          ctx.lineTo(rx, ry);
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(rx, ry, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // 8 scale handles
          const handles = [
            [x, y], [x + w * 0.5, y], [x + w, y],
            [x + w, y + h * 0.5], [x + w, y + h],
            [x + w * 0.5, y + h], [x, y + h], [x, y + h * 0.5]
          ];
          for (const [hx, hy] of handles) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(hx - 4.5, hy - 4.5, 9, 9);
            ctx.strokeRect(hx - 4.5, hy - 4.5, 9, 9);
          }
          ctx.restore();
        }
      }

      // 4. Insert / Remove Vertical Space preview band
      if (this.spaceInsertOp) {
        const y0 = this.worldToScreen(0, this.spaceInsertOp.splitWorldY).y;
        const y1 = this.worldToScreen(0, this.spaceInsertOp.splitWorldY + this.spaceInsertOp.deltaWorldY).y;
        const accent = theme === 'dark' ? '#64D2FF' : '#0071E3';
        ctx.save();
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.fillStyle = this.spaceInsertOp.deltaWorldY >= 0
          ? (theme === 'dark' ? 'rgba(100, 210, 255, 0.12)' : 'rgba(0, 113, 227, 0.09)')
          : 'rgba(225, 29, 72, 0.10)';
        ctx.fillRect(0, Math.min(y0, y1), this.cssWidth, Math.abs(y1 - y0));

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.moveTo(0, y1);
        ctx.lineTo(this.cssWidth, y1);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Eraser cursor preview & stroke-eraser hover highlight
      if (this.eraserCursor && (cfg.tool === 'eraser' || this.tempEraser)) {
        if (cfg.eraserMode === 'partial') {
          // Only draw Canvas partial-eraser ring during active erase drag so hover never shows a lagging duplicate ghost circle!
          if (this.isDrawing) {
            const er = (ERASER_SIZES[cfg.eraserSizeIdx] || ERASER_SIZES[1]).radius;
            ctx.save();
            ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
            ctx.strokeStyle = theme === 'dark' ? 'rgba(255,255,255,0.82)' : 'rgba(29,29,31,0.72)';
            ctx.fillStyle = 'rgba(225, 29, 72, 0.12)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(this.eraserCursor.x, this.eraserCursor.y, er, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
        } else {
          // Stroke eraser hover highlight on target element (high-contrast dual sky-blue/white halo so red ink stands out clearly!)
          if (!this.isDrawing && this.eraserHoverIds && this.eraserHoverIds.size > 0) {
            const renderStrokes = this.getEffectiveRenderStrokes();
            ctx.save();
            if (this.mode === 'infinite') {
              ctx.setTransform(this.dpr * cam.zoom, 0, 0, this.dpr * cam.zoom, this.dpr * cam.panX, this.dpr * cam.panY);
            } else {
              ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
            }
            for (const s of renderStrokes) {
              if (!s || !this.eraserHoverIds.has(s.id) || s.kind === 'image' || s.kind === 'funcplot') continue;
              const b = getElementBounds(s, unitScale);
              if (b) {
                const pad = 5 / cam.zoom;
                const bx = b.minX * unitScale - pad;
                const by = b.minY * unitScale - pad;
                const bw = Math.max(6 / cam.zoom, (b.maxX - b.minX) * unitScale + pad * 2);
                const bh = Math.max(6 / cam.zoom, (b.maxY - b.minY) * unitScale + pad * 2);
                ctx.save();
                ctx.fillStyle = theme === 'dark' ? 'rgba(56, 189, 248, 0.14)' : 'rgba(14, 165, 233, 0.10)';
                ctx.strokeStyle = theme === 'dark' ? 'rgba(56, 189, 248, 0.92)' : 'rgba(2, 132, 199, 0.88)';
                ctx.lineWidth = 1.6 / cam.zoom;
                ctx.setLineDash([5 / cam.zoom, 3.5 / cam.zoom]);
                ctx.fillRect(bx, by, bw, bh);
                ctx.strokeRect(bx, by, bw, bh);
                ctx.restore();
              }
            }
            ctx.restore();
          }

          // Subtle stroke-eraser hit ring around hotspot
          ctx.save();
          ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
          ctx.fillStyle = theme === 'dark' ? 'rgba(56, 189, 248, 0.10)' : 'rgba(14, 165, 233, 0.08)';
          ctx.strokeStyle = theme === 'dark' ? 'rgba(56, 189, 248, 0.72)' : 'rgba(2, 132, 199, 0.62)';
          ctx.lineWidth = 1.3;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(this.eraserCursor.x, this.eraserCursor.y, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // Export full board (including off-screen infinite canvas bounds) as high-res PNG dataURL
    exportFullBoardDataUrl() {
      const cfg = this.getConfig();
      const theme = cfg.theme || 'light';
      if (this.mode !== 'infinite') {
        return this.staticCanvas.toDataURL('image/png');
      }
      const bounds = getSelectionBounds(this.boardData.strokes);
      if (!bounds) {
        return this.staticCanvas.toDataURL('image/png');
      }
      const pad = 44;
      const minX = Math.min(0, bounds.minX - pad);
      const minY = Math.min(0, bounds.minY - pad);
      const maxX = Math.max(this.cssWidth, bounds.maxX + pad);
      const maxY = Math.max(this.cssHeight, bounds.maxY + pad);
      const fullW = Math.min(3600, Math.max(200, Math.round(maxX - minX)));
      const fullH = Math.min(4800, Math.max(200, Math.round(maxY - minY)));
      const scale = Math.min(2, 2400 / Math.max(fullW, fullH, 1));

      const off = document.createElement('canvas');
      off.width = Math.round(fullW * scale);
      off.height = Math.round(fullH * scale);
      const ctx = off.getContext('2d');
      ctx.save();
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawInfinitePattern(ctx, fullW, fullH, { panX: -minX, panY: -minY, zoom: 1 }, cfg.pattern || 'grid', theme);
      ctx.translate(-minX, -minY);
      for (const s of this.boardData.strokes) {
        if (s.kind === 'image' || s.kind === 'funcplot') drawStrokeOnCtx(ctx, s, 1, theme, false);
      }
      for (const s of this.boardData.strokes) {
        if (s.kind !== 'image' && s.kind !== 'funcplot') drawStrokeOnCtx(ctx, s, 1, theme, false);
      }
      ctx.restore();
      return off.toDataURL('image/png');
    }

    pushUndoSnapshot(prevStrokes) {
      this.boardData.undoStack.push(cloneStrokes(prevStrokes));
      if (this.boardData.undoStack.length > MAX_HISTORY) {
        this.boardData.undoStack.shift();
      }
      this.boardData.redoStack = [];
    }

    undo() {
      if (!this.boardData.undoStack.length) return false;
      if (this.isReplaying()) this.stopReplay({ reason: 'mutation', restoreCamera: true });
      this.boardData.redoStack.push(cloneStrokes(this.boardData.strokes));
      this.boardData.strokes = this.boardData.undoStack.pop();
      this.clearSelection();
      this.redrawStatic();
      if (this.onMutated) this.onMutated();
      return true;
    }

    redo() {
      if (!this.boardData.redoStack.length) return false;
      if (this.isReplaying()) this.stopReplay({ reason: 'mutation', restoreCamera: true });
      this.boardData.undoStack.push(cloneStrokes(this.boardData.strokes));
      this.boardData.strokes = this.boardData.redoStack.pop();
      this.clearSelection();
      this.redrawStatic();
      if (this.onMutated) this.onMutated();
      return true;
    }

    clearAll() {
      if (!this.boardData.strokes.length) return false;
      if (this.isReplaying()) this.stopReplay({ reason: 'mutation', restoreCamera: true });
      this.pushUndoSnapshot(this.boardData.strokes);
      this.boardData.strokes = [];
      this.clearSelection();
      this.redrawStatic();
      if (this.onMutated) this.onMutated();
      return true;
    }

    clearHoldTimer() {
      if (this.holdTimer) {
        clearTimeout(this.holdTimer);
        this.holdTimer = null;
      }
    }

    _beginDrawingActivity() {
      if (!this._countingAsDrawing) {
        this._countingAsDrawing = true;
        _activeDrawingSurfaces++;
      }
      _lastInkActivityAt = Date.now();
    }

    _endDrawingActivity() {
      if (this._countingAsDrawing) {
        this._countingAsDrawing = false;
        _activeDrawingSurfaces = Math.max(0, _activeDrawingSurfaces - 1);
      }
      _lastInkActivityAt = Date.now();
    }

    scheduleActiveOverlayRedraw() {
      if (this._activeOverlayRaf !== null) return;
      if (typeof requestAnimationFrame === 'function') {
        this._activeOverlayRaf = requestAnimationFrame(() => {
          this._activeOverlayRaf = null;
          this.redrawActiveOverlay();
        });
      } else {
        this.redrawActiveOverlay();
      }
    }

    flushActiveOverlayRedraw() {
      if (this._activeOverlayRaf !== null) {
        if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this._activeOverlayRaf);
        this._activeOverlayRaf = null;
      }
      this.redrawActiveOverlay();
    }

    cancelActiveStroke() {
      this.clearHoldTimer();
      this._endDrawingActivity();
      this.isDrawing = false;
      this.isPanning = false;
      this.isLassoDrawing = false;
      this.transformOp = null;
      this.spaceInsertOp = null;
      this.activePointerId = null;
      this.currentStroke = null;
      this.snappedShape = null;
      this.tempEraser = false;
      this.eraseDirty = false;
      this.eraseSnapshot = null;
      this._hasRealPressure = false;
      this._lastSampleTs = 0;
      this._lastSpeedPxPerMs = 0;
      this._strokeMeanSpeed = 0.22;
      this._strokeSampleTimes = null;
      this._strokeRawScreenPts = null;
      this._activeRect = null;
      this._lastHoldMoveTs = 0;
      this.flushActiveOverlayRedraw();
    }

    getLocalCoords(e) {
      const rect = this._activeRect || this.activeCanvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    // Hit-test selection bounding box handles in screen coords
    hitTestSelectionHandle(sx, sy) {
      if (this.selectedIds.size === 0) return null;
      const sel = this.getSelectedElements();
      const b = getSelectionBounds(sel, this.getUnitScale());
      if (!b) return null;
      const tl = this.worldToScreen(b.minX, b.minY);
      const br = this.worldToScreen(b.maxX, b.maxY);
      const pad = 8;
      const x = tl.x - pad, y = tl.y - pad;
      const w = Math.max(16, (br.x - tl.x) + pad * 2);
      const h = Math.max(16, (br.y - tl.y) + pad * 2);

      // Rotate handle
      if (Math.hypot(sx - (x + w * 0.5), sy - (y - 26)) <= 13) {
        return { type: 'rotate', bounds: b };
      }

      const handleList = [
        { id: 'nw', x: x, y: y }, { id: 'n', x: x + w * 0.5, y: y }, { id: 'ne', x: x + w, y: y },
        { id: 'e', x: x + w, y: y + h * 0.5 }, { id: 'se', x: x + w, y: y + h },
        { id: 's', x: x + w * 0.5, y: y + h }, { id: 'sw', x: x, y: y + h }, { id: 'w', x: x, y: y + h * 0.5 }
      ];
      for (const hd of handleList) {
        if (Math.hypot(sx - hd.x, sy - hd.y) <= 11) {
          return { type: 'scale', handle: hd.id, bounds: b };
        }
      }

      if (sx >= x && sx <= x + w && sy >= y && sy <= y + h) {
        return { type: 'move', bounds: b };
      }
      return null;
    }

    handleWheel(e) {
      if (this.mode !== 'infinite') return;
      e.preventDefault();
      this.cancelCameraEase();
      const pt = this.getLocalCoords(e);
      if (e.ctrlKey || e.metaKey) {
        const factor = e.deltaY < 0 ? 1.1 : 0.91;
        this.zoomAt(this.getCamera().zoom * factor, pt.x, pt.y);
      } else {
        const cam = this.getCamera();
        cam.panX -= e.deltaX;
        cam.panY -= e.deltaY;
        this.redrawStatic();
        this.redrawActiveOverlay();
        if (this.onCameraChange) this.onCameraChange(cam);
      }
    }

    handlePointerDown(e) {
      const cfg = this.getConfig();
      const protectedReplay = this.isReplayProtected();
      const isPenTailEraser = e.pointerType === 'pen' && (e.button === 5 || (e.buttons & 32) !== 0);
      const isRightClickTempEraser = !protectedReplay && (e.button === 2 || (e.buttons & 2) !== 0) && (cfg.tool === 'pen' || cfg.tool === 'highlighter' || SHAPE_TOOLS.includes(cfg.tool));
      const isPenEraser = isPenTailEraser || isRightClickTempEraser;

      // Track multi-touch pointers for two-finger pan & pinch-to-zoom on infinite canvas
      if (this.mode === 'infinite' && e.pointerType === 'touch') {
        const tPt = this.getLocalCoords(e);
        this._touchPts.set(e.pointerId, tPt);
        if (this._touchPts.size === 2) {
          e.preventDefault();
          e.stopPropagation();
          this.cancelCameraEase();
          if (this.isDrawing || this.isLassoDrawing || this.spaceInsertOp || this.transformOp) {
            this.cancelActiveStroke();
          }
          if (this.laserActive) {
            this.laserActive = false;
            this.laserPoints = [];
            this.laserHoverPoint = null;
            this.clearActiveLayer();
          }
          this.isPanning = false;
          const pts = Array.from(this._touchPts.values());
          const midX = (pts[0].x + pts[1].x) * 0.5;
          const midY = (pts[0].y + pts[1].y) * 0.5;
          const dist = Math.max(12, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
          const cam = this.getCamera();
          this._pinchState = {
            startMidX: midX,
            startMidY: midY,
            startDist: dist,
            origZoom: cam.zoom,
            origPanX: cam.panX,
            origPanY: cam.panY,
            anchorWX: (midX - cam.panX) / cam.zoom,
            anchorWY: (midY - cam.panY) / cam.zoom
          };
          try { this.activeCanvas.setPointerCapture(e.pointerId); } catch (_) {}
          return;
        }
      }

      // Middle mouse button or Space-hold or Hand tool -> Pan infinite canvas (allowed even during replay!)
      if (this.mode === 'infinite' && !isPenEraser && (e.button === 1 || cfg.spacePanning || cfg.tool === 'hand')) {
        e.preventDefault();
        e.stopPropagation();
        this.cancelCameraEase();
        this.syncSize();
        this.isPanning = true;
        this.activePointerId = e.pointerId;
        this.panStart = this.getLocalCoords(e);
        const cam = this.getCamera();
        this.panOrigCam = { panX: cam.panX, panY: cam.panY };
        try { this.activeCanvas.setPointerCapture(e.pointerId); } catch (_) {}
        return;
      }

      // 防误触激光指点保护：回放期间任何单指触控、数位笔或鼠标左键点击/划动均化身为只读激光笔，绝不误退回放或乱留墨点
      if (protectedReplay) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (this.mode === 'infinite' || cfg.tool === 'laser' || e.pointerType !== 'touch') {
          e.preventDefault();
        }
        e.stopPropagation();
        this.syncSize();
        const pt = this.getLocalCoords(e);
        this.activePointerId = e.pointerId;
        if (this.mode === 'infinite' || e.pointerType !== 'touch') {
          try { this.activeCanvas.setPointerCapture(e.pointerId); } catch (_) {}
        }
        this.laserActive = true;
        this.laserHoverPoint = { x: pt.x, y: pt.y };
        this.addLaserPoint(pt.x, pt.y, true);
        return;
      }

      // Auto-activate pen on scratchpad (or on stem when a real digital stylus touches in cursor mode)
      if (cfg.tool === 'cursor') {
        const shouldActivate = (this.autoPenOnStylus === true && (e.pointerType === 'pen' || e.button === 0))
          || (this.autoPenOnStylus === 'pen-only' && e.pointerType === 'pen');
        if (shouldActivate) {
          if (typeof this.onAutoActivatePen === 'function') this.onAutoActivatePen();
        } else {
          return;
        }
      }

      const activeCfg = this.getConfig();
      if (activeCfg.tool === 'cursor') return;

      if (!isPenEraser && e.button !== 0 && e.pointerType === 'mouse') return;

      // Immediately close any open toolbar popovers on pen-down so menus never block the canvas while writing!
      if (typeof this.onInteractStart === 'function') {
        this.onInteractStart();
      }

      e.preventDefault();
      e.stopPropagation();
      this.syncSize();

      const pt = this.getLocalCoords(e);
      const wPt = this.screenToWorld(pt.x, pt.y);
      const effectiveTool = isPenEraser ? 'eraser' : activeCfg.tool;

      // Text / Formula tool: open floating editor at click position
      if (effectiveTool === 'text') {
        if (typeof this.onRequestTextInput === 'function') {
          this.onRequestTextInput(this, pt.x, pt.y, wPt.x, wPt.y);
        }
        return;
      }

      this.activePointerId = e.pointerId;
      try { this.activeCanvas.setPointerCapture(e.pointerId); } catch (_) {}

      // Laser pointer
      if (effectiveTool === 'laser') {
        this.laserActive = true;
        this.laserHoverPoint = { x: pt.x, y: pt.y };
        this.addLaserPoint(pt.x, pt.y, true);
        return;
      }

      // Insert / Remove Vertical Space
      if (effectiveTool === 'space') {
        this.rebaseAnchoredStrokesToCurrentLayout();
        this.spaceInsertOp = {
          splitWorldY: wPt.y,
          deltaWorldY: 0,
          origElements: cloneStrokes(this.boardData.strokes)
        };
        this.redrawActiveOverlay();
        return;
      }

      // Lasso Select & Transform
      if (effectiveTool === 'lasso') {
        this.rebaseAnchoredStrokesToCurrentLayout();
        const hitHandle = this.hitTestSelectionHandle(pt.x, pt.y);
        if (hitHandle) {
          let origSnapshot = cloneStrokes(this.boardData.strokes);
          let workingIds = new Set(this.selectedIds);
          let isClone = false;

          // Alt/Option + drag move -> clone selected elements!
          if (hitHandle.type === 'move' && e.altKey) {
            isClone = true;
            const clonedIds = new Set();
            const selEls = this.getSelectedElements();
            for (const el of selEls) {
              const copy = cloneElement(el);
              copy.id = nextStrokeId();
              copy.t = Date.now();
              this.boardData.strokes.push(copy);
              clonedIds.add(copy.id);
            }
            workingIds = clonedIds;
            this.selectedIds = clonedIds;
          }

          this.transformOp = {
            type: hitHandle.type,
            handle: hitHandle.handle,
            startWorld: wPt,
            origBounds: hitHandle.bounds,
            undoSnapshot: origSnapshot,
            origSelected: cloneStrokes(this.boardData.strokes.filter(s => workingIds.has(s.id))),
            isClone
          };
          return;
        }

        // Click directly on a single element to select it immediately, or drag to lasso
        this.clearSelection();
        this.isLassoDrawing = true;
        this.lassoPath = [pt];
        this.redrawActiveOverlay();
        return;
      }

      // Eraser (stroke or partial, including stylus tail / right-click temp eraser)
      if (effectiveTool === 'eraser') {
        this.rebaseAnchoredStrokesToCurrentLayout();
        this.isDrawing = true;
        this.tempEraser = true;
        this.eraseDirty = false;
        this.eraseSnapshot = cloneStrokes(this.boardData.strokes);
        this.eraserCursor = pt;
        if (this.eraserHoverIds) this.eraserHoverIds.clear();
        if (isPenEraser) {
          const erR = (ERASER_SIZES[activeCfg.eraserSizeIdx || 1] || ERASER_SIZES[1]).radius;
          this.activeCanvas.style.cursor = buildEraserCursorCss(activeCfg.eraserMode, erR);
        }
        this.eraseAtWorld(wPt.x, wPt.y, true);
        this.redrawActiveOverlay();
        return;
      }

      // Drawing tools (Pen / Highlighter / Shapes)
      this.isDrawing = true;
      this.tempEraser = false;
      this.snappedShape = null;
      this._preSnapStroke = null;
      this.clearHoldTimer();

      const isShiftLine = effectiveTool === 'pen' && e.shiftKey;
      const strokeKind = isShiftLine ? 'line' : effectiveTool;
      const zoomScale = this.mode === 'infinite' ? Math.max(0.5, Math.min(3.0, this.getCamera().zoom || 1)) : 1;
      const isHlKind = strokeKind === 'highlighter';
      const chosenColorKey = isHlKind && activeCfg.hlColorKey ? activeCfg.hlColorKey : activeCfg.colorKey;
      const chosenScreenW = isHlKind && activeCfg.hlWidth ? activeCfg.hlWidth : activeCfg.width;
      const effectiveWorldWidth = roundNum(chosenScreenW / zoomScale, 2);

      if (SHAPE_TOOLS.includes(strokeKind)) {
        const snappedStart = strokeKind === 'angle_arc' ? wPt : this.applyGridSnap(wPt);
        this.currentStroke = {
          id: nextStrokeId(),
          kind: strokeKind,
          t: Date.now(),
          colorKey: chosenColorKey,
          width: effectiveWorldWidth,
          x1: snappedStart.x,
          y1: snappedStart.y,
          x2: snappedStart.x,
          y2: snappedStart.y
        };
        if (strokeKind === 'circle') {
          this.currentStroke.showCenterDot = true;
        }
        if (strokeKind === 'angle_arc') {
          this._arcDragTrace = [{ x: snappedStart.x, y: snappedStart.y }];
        } else {
          this._arcDragTrace = null;
        }
        this.redrawActiveOverlay();
        return;
      }

      const ts = (typeof e.timeStamp === 'number' && e.timeStamp > 0) ? e.timeStamp : performance.now();
      const hwInfo = extractHardwarePressure(e, e);
      const hasRealHw = hwInfo.isReal;
      const initP = hasRealHw ? normalizeHardwarePressure(hwInfo.raw) : 0.52;
      if (strokeKind === 'pen') {
        _penStrokeCountSession++;
        if (e.pointerType === 'pen') _penTypedStrokeCountSession++;
        else if (e.pointerType === 'mouse') _mouseTypedStrokeCountSession++;
      }
      this._activeRect = this.activeCanvas.getBoundingClientRect();
      this._beginDrawingActivity();
      this._hasRealPressure = hasRealHw;
      this._lastSampleTs = ts;
      this._lastSpeedPxPerMs = 0;
      this._strokeMeanSpeed = 0.22;
      this._strokeSampleTimes = [ts];
      this._strokeRawScreenPts = [{ x: pt.x, y: pt.y }];
      this._lastHoldMoveTs = performance.now();
      this.lastPressure = initP;

      this.currentStroke = {
        id: nextStrokeId(),
        kind: isHlKind ? 'highlighter' : 'pen',
        t: Date.now(),
        colorKey: chosenColorKey,
        width: effectiveWorldWidth,
        usePressure: Boolean(activeCfg.pressureEnabled && strokeKind === 'pen'),
        hwPressure: Boolean(activeCfg.pressureEnabled && strokeKind === 'pen' && hasRealHw),
        monoline: Boolean(!activeCfg.pressureEnabled && strokeKind === 'pen'),
        points: [{ x: wPt.x, y: wPt.y, p: initP }]
      };
      this.holdAnchorScreen = pt;
      this.flushActiveOverlayRedraw();
    }

    scheduleHoldToShape(screenPt) {
      const cfg = this.getConfig();
      if (!cfg.holdToShape || !this.currentStroke || this.currentStroke.kind !== 'pen') return;
      this.holdAnchorScreen = screenPt;
      this._lastHoldMoveTs = performance.now();
      if (this.holdTimer) return;
      const HOLD_DWELL_MS = 560;
      const runCheck = (waitMs) => {
        this.holdTimer = setTimeout(() => {
          this.holdTimer = null;
          if (!this.isDrawing || !this.currentStroke || this.currentStroke.kind !== 'pen') return;
          const elapsed = performance.now() - (this._lastHoldMoveTs || 0);
          if (elapsed < HOLD_DWELL_MS - 5) {
            runCheck(Math.max(40, HOLD_DWELL_MS - elapsed));
            return;
          }
          const result = recognizeInkShape(this.currentStroke, this.getUnitScale());
          if (result && result.element) {
            this._preSnapStroke = cloneElement(this.currentStroke);
            this.snappedShape = result;
            this.currentStroke = result.element;
            this.flushActiveOverlayRedraw();
            if (typeof this.onShapeSnapped === 'function') {
              this.onShapeSnapped(result.label);
            }
          }
        }, waitMs);
      };
      runCheck(HOLD_DWELL_MS);
    }

    handlePointerMove(e) {
      const cfg = this.getConfig();
      const protectedReplay = this.isReplayProtected();

      // Two-finger touch pan & pinch-to-zoom on infinite canvas
      if (this.mode === 'infinite' && e.pointerType === 'touch' && this._touchPts.has(e.pointerId)) {
        this._touchPts.set(e.pointerId, this.getLocalCoords(e));
        if (this._pinchState && this._touchPts.size >= 2) {
          e.preventDefault();
          const pts = Array.from(this._touchPts.values());
          const midX = (pts[0].x + pts[1].x) * 0.5;
          const midY = (pts[0].y + pts[1].y) * 0.5;
          const dist = Math.max(12, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
          const ps = this._pinchState;
          const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, ps.origZoom * (dist / ps.startDist)));
          const cam = this.getCamera();
          cam.zoom = nextZoom;
          cam.panX = midX - ps.anchorWX * nextZoom;
          cam.panY = midY - ps.anchorWY * nextZoom;
          this.redrawStatic();
          this.redrawActiveOverlay();
          if (this.onCameraChange) this.onCameraChange(cam);
          return;
        }
      }

      // Panning active
      if (this.isPanning && e.pointerId === this.activePointerId) {
        e.preventDefault();
        this.activeCanvas.style.cursor = 'grabbing';
        const pt = this.getLocalCoords(e);
        const cam = this.getCamera();
        cam.panX = this.panOrigCam.panX + (pt.x - this.panStart.x);
        cam.panY = this.panOrigCam.panY + (pt.y - this.panStart.y);
        this.redrawStatic();
        this.redrawActiveOverlay();
        if (this.onCameraChange) this.onCameraChange(cam);
        return;
      }

      // Laser pointer (hover dot + drag trail, including protected replay anti-mis-touch laser mode)
      if (cfg.tool === 'laser' || (protectedReplay && !cfg.spacePanning && cfg.tool !== 'hand')) {
        this.syncSize();
        const events = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];
        const lastEv = events[events.length - 1] || e;
        const headPt = this.getLocalCoords(lastEv);
        this.laserHoverPoint = { x: headPt.x, y: headPt.y };

        if (this.laserActive) {
          if (this.mode === 'infinite' || cfg.tool === 'laser' || e.pointerType !== 'touch') {
            e.preventDefault();
          }
          for (const ce of events) {
            const pt = this.getLocalCoords(ce);
            this.addLaserPoint(pt.x, pt.y, false);
          }
        } else {
          this.scheduleLaserRender();
        }
        return;
      }

      // Eraser hover cursor preview & stroke-eraser target pre-highlight
      if (cfg.tool === 'eraser' && !this.isDrawing) {
        const pt = this.getLocalCoords(e);
        this.eraserCursor = pt;
        if (cfg.eraserMode === 'stroke') {
          const wPt = this.screenToWorld(pt.x, pt.y);
          const unitScale = this.getUnitScale();
          const tol = 13 / this.getCamera().zoom;
          const nextHover = new Set();
          const renderStrokes = this.getEffectiveRenderStrokes();
          // Highlight topmost hit stroke so single-click erase target is unambiguous!
          for (let i = renderStrokes.length - 1; i >= 0; i--) {
            const s = renderStrokes[i];
            if (!s || s.kind === 'image' || s.kind === 'funcplot') continue;
            if (hitTestStroke(s, wPt.x * unitScale, wPt.y * unitScale, unitScale, tol)) {
              nextHover.add(s.id);
              break;
            }
          }
          this.eraserHoverIds = nextHover;
        } else if (this.eraserHoverIds && this.eraserHoverIds.size > 0) {
          this.eraserHoverIds.clear();
        }
        this.scheduleActiveOverlayRedraw();
      }

      // Lasso hover handle cursor feedback
      if (cfg.tool === 'lasso' && !this.isLassoDrawing && !this.transformOp && !this.isDrawing) {
        const nextCur = this.selectedIds.size > 0
          ? getLassoHandleCursor(this.hitTestSelectionHandle(this.getLocalCoords(e).x, this.getLocalCoords(e).y), e.altKey)
          : buildLassoCursorCss();
        if (nextCur !== this._lassoHoverCursor) {
          this._lassoHoverCursor = nextCur;
          this.activeCanvas.style.cursor = nextCur;
        }
      }

      // Insert Vertical Space drag
      if (this.spaceInsertOp && e.pointerId === this.activePointerId) {
        e.preventDefault();
        const pt = this.getLocalCoords(e);
        const wPt = this.screenToWorld(pt.x, pt.y);
        const deltaY = wPt.y - this.spaceInsertOp.splitWorldY;
        this.spaceInsertOp.deltaWorldY = deltaY;

        // Live preview shifted elements
        const unitScale = this.getUnitScale();
        const shifted = cloneStrokes(this.spaceInsertOp.origElements);
        for (const el of shifted) {
          const b = getElementBounds(el, unitScale);
          if (b && b.minY >= this.spaceInsertOp.splitWorldY - (2 / unitScale)) {
            translateElement(el, 0, deltaY);
          }
        }
        this.boardData.strokes = shifted;
        this.redrawStatic();
        this.redrawActiveOverlay();
        return;
      }

      // Lasso Transform (Move / Scale / Rotate)
      if (this.transformOp && e.pointerId === this.activePointerId) {
        e.preventDefault();
        const pt = this.getLocalCoords(e);
        const wPt = this.screenToWorld(pt.x, pt.y);
        const op = this.transformOp;
        const activeCur = op.type === 'rotate'
          ? 'grabbing'
          : (op.type === 'move' ? (op.isClone ? 'copy' : 'grabbing') : getLassoHandleCursor(op, e.altKey));
        if (activeCur !== this._lassoHoverCursor) {
          this._lassoHoverCursor = activeCur;
          this.activeCanvas.style.cursor = activeCur;
        }
        const ob = op.origBounds;
        const ocx = (ob.minX + ob.maxX) * 0.5;
        const ocy = (ob.minY + ob.maxY) * 0.5;

        const mapById = new Map(op.origSelected.map(s => [s.id, cloneElement(s)]));
        for (let i = 0; i < this.boardData.strokes.length; i++) {
          const cur = this.boardData.strokes[i];
          if (!mapById.has(cur.id)) continue;
          const fresh = mapById.get(cur.id);

          if (op.type === 'move') {
            translateElement(fresh, wPt.x - op.startWorld.x, wPt.y - op.startWorld.y);
          } else if (op.type === 'rotate') {
            const a0 = Math.atan2(op.startWorld.y - ocy, op.startWorld.x - ocx);
            const a1 = Math.atan2(wPt.y - ocy, wPt.x - ocx);
            let da = a1 - a0;
            if (e.shiftKey) da = Math.round(da / (Math.PI / 12)) * (Math.PI / 12);
            rotateElement(fresh, ocx, ocy, da);
          } else if (op.type === 'scale') {
            const bw = Math.max(0.01, ob.maxX - ob.minX);
            const bh = Math.max(0.01, ob.maxY - ob.minY);
            let ox = ocx, oy = ocy, sx = 1, sy = 1;
            const hd = op.handle;
            if (hd.includes('e')) { ox = ob.minX; sx = Math.max(0.15, (wPt.x - ob.minX) / bw); }
            if (hd.includes('w')) { ox = ob.maxX; sx = Math.max(0.15, (ob.maxX - wPt.x) / bw); }
            if (hd.includes('s')) { oy = ob.minY; sy = Math.max(0.15, (wPt.y - ob.minY) / bh); }
            if (hd.includes('n')) { oy = ob.maxY; sy = Math.max(0.15, (ob.maxY - wPt.y) / bh); }
            if (hd.length === 2 && !e.shiftKey) {
              const uni = Math.max(sx, sy);
              sx = uni; sy = uni;
            }
            scaleElement(fresh, ox, oy, sx, sy);
          }
          this.boardData.strokes[i] = fresh;
        }
        this.redrawStatic();
        this.redrawActiveOverlay();
        this.notifySelectionChange();
        return;
      }

      // Lasso Path Drawing
      if (this.isLassoDrawing && e.pointerId === this.activePointerId) {
        e.preventDefault();
        const pt = this.getLocalCoords(e);
        const last = this.lassoPath[this.lassoPath.length - 1];
        if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 3) {
          this.lassoPath.push(pt);
          this.scheduleActiveOverlayRedraw();
        }
        return;
      }

      if (!this.isDrawing || e.pointerId !== this.activePointerId) return;
      e.preventDefault();

      const events = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];

      if (this.tempEraser) {
        for (const ce of events) {
          const pt = this.getLocalCoords(ce);
          this.eraserCursor = pt;
          const wPt = this.screenToWorld(pt.x, pt.y);
          this.eraseAtWorld(wPt.x, wPt.y);
        }
        this.scheduleActiveOverlayRedraw();
        return;
      }

      if (!this.currentStroke) return;

      // Once snapped by Hold-to-Shape: allow fine-tuning straight line endpoint if dragged > 6px
      if (this.snappedShape) {
        if (this.currentStroke && this.currentStroke.kind === 'line') {
          const pt = this.getLocalCoords(e);
          const distFromAnchor = this.holdAnchorScreen
            ? Math.hypot(pt.x - this.holdAnchorScreen.x, pt.y - this.holdAnchorScreen.y)
            : 99;
          if (this.snappedShape.adjusting || distFromAnchor > 6) {
            this.snappedShape.adjusting = true;
            let wPt = this.applyGridSnap(this.screenToWorld(pt.x, pt.y));
            if (e.shiftKey) {
              wPt = snapEndpoint(this.currentStroke.x1, this.currentStroke.y1, wPt.x, wPt.y, 15);
            }
            this.currentStroke.x2 = wPt.x;
            this.currentStroke.y2 = wPt.y;
            this.scheduleActiveOverlayRedraw();
          }
        }
        return;
      }

      if (SHAPE_TOOLS.includes(this.currentStroke.kind)) {
        const pt = this.getLocalCoords(e);
        const sk = this.currentStroke.kind;
        let wPt = sk === 'angle_arc' ? this.screenToWorld(pt.x, pt.y) : this.applyGridSnap(this.screenToWorld(pt.x, pt.y));
        const x1 = this.currentStroke.x1;
        const y1 = this.currentStroke.y1;
        if (sk === 'angle_arc' || sk === 'tick_mark') {
          this.currentStroke.doubleMark = Boolean(e.shiftKey);
        }
        if (sk === 'angle_arc') {
          if (!Array.isArray(this._arcDragTrace)) {
            this._arcDragTrace = [{ x: x1, y: y1 }];
          }
          const uScale = this.getUnitScale();
          const zoom = this.getCamera().zoom;
          for (const ce of events) {
            const cpt = this.getLocalCoords(ce);
            const cw = this.screenToWorld(cpt.x, cpt.y);
            const prev = this._arcDragTrace[this._arcDragTrace.length - 1];
            if (!prev || Math.hypot((cw.x - prev.x) * uScale * zoom, (cw.y - prev.y) * uScale * zoom) >= 1.8) {
              this._arcDragTrace.push(cw);
            }
          }
          this.currentStroke.x2 = wPt.x;
          this.currentStroke.y2 = wPt.y;
          const fitted = fitAngleArcFromDragTrace(x1, y1, wPt.x, wPt.y, this._arcDragTrace, uScale);
          if (fitted.cx !== null && fitted.cy !== null) {
            this.currentStroke.cx = fitted.cx;
            this.currentStroke.cy = fitted.cy;
            delete this.currentStroke.startAng;
            delete this.currentStroke.sweep;
          } else if (fitted.startAng !== null && fitted.sweep !== null) {
            delete this.currentStroke.cx;
            delete this.currentStroke.cy;
            this.currentStroke.startAng = fitted.startAng;
            this.currentStroke.sweep = fitted.sweep;
          } else {
            delete this.currentStroke.cx;
            delete this.currentStroke.cy;
            delete this.currentStroke.startAng;
            delete this.currentStroke.sweep;
          }
          this.scheduleActiveOverlayRedraw();
          return;
        }
        if (e.shiftKey) {
          if (sk === 'rect') {
            const side = Math.max(Math.abs(wPt.x - x1), Math.abs(wPt.y - y1));
            wPt = { x: x1 + (wPt.x >= x1 ? side : -side), y: y1 + (wPt.y >= y1 ? side : -side) };
          } else if (sk === 'perp') {
            // Snap right-angle diagonal to odd multiples of 45deg (standard horizontal/vertical legs)
            const dx = wPt.x - x1, dy = wPt.y - y1;
            const len = Math.hypot(dx, dy);
            if (len > 1) {
              const ang = Math.atan2(dy, dx);
              const qIdx = Math.floor(ang / (Math.PI / 2));
              const snapped = qIdx * (Math.PI / 2) + Math.PI / 4;
              wPt = { x: x1 + Math.cos(snapped) * len, y: y1 + Math.sin(snapped) * len };
            }
          } else if (sk !== 'circle' && sk !== 'axes' && sk !== 'angle_arc' && sk !== 'tick_mark') {
            wPt = snapEndpoint(x1, y1, wPt.x, wPt.y, 15);
          }
        }
        this.currentStroke.x2 = wPt.x;
        this.currentStroke.y2 = wPt.y;
        this.scheduleActiveOverlayRedraw();
        return;
      }

      const pts = this.currentStroke.points;
      const unitScale = this.getUnitScale();
      const zoom = this.getCamera().zoom;
      const pxScale = unitScale * zoom;
      let lastScreenPt = this.holdAnchorScreen;
      const isPenStroke = this.currentStroke.kind === 'pen';
      const frameTs = (typeof e.timeStamp === 'number' && e.timeStamp > 0) ? e.timeStamp : performance.now();
      const frameDt = Math.max(1.2, frameTs - (this._lastSampleTs || frameTs));
      const fallbackStepDt = Math.max(1.2, frameDt / Math.max(1, events.length));
      if (!Array.isArray(this._strokeSampleTimes)) {
        this._strokeSampleTimes = pts.map(() => this._lastSampleTs || frameTs);
      }
      if (!Array.isArray(this._strokeRawScreenPts)) {
        this._strokeRawScreenPts = pts.map(p => this.worldToScreen(p.x, p.y));
      }

      let movedEnoughForHold = false;
      for (let ei = 0; ei < events.length; ei++) {
        const ce = events[ei];
        const rawPt = this.getLocalCoords(ce);
        lastScreenPt = rawPt;
        const last = pts[pts.length - 1];
        const wPt = this.screenToWorld(rawPt.x, rawPt.y);
        const dxPx = (wPt.x - last.x) * pxScale;
        const dyPx = (wPt.y - last.y) * pxScale;
        const screenDist = Math.hypot(dxPx, dyPx);
        if (screenDist < 0.85) {
          // Capture peak stationary pressure for single-point decimal dots ('.', '·') on graphics tablets!
          if (isPenStroke && !this.currentStroke.monoline && pts.length <= 2) {
            const tapHw = extractHardwarePressure(ce, e);
            if (tapHw.isReal) {
              this._hasRealPressure = true;
              this.currentStroke.hwPressure = true;
            }
            if (this._hasRealPressure && tapHw.raw > 0) {
              const tapP = normalizeHardwarePressure(tapHw.raw);
              if (tapP > pts[0].p) {
                pts[0].p = tapP;
                this.lastPressure = tapP;
                this.scheduleActiveOverlayRedraw();
              }
            }
          }
          continue;
        }

        const ceTs = (typeof ce.timeStamp === 'number' && ce.timeStamp > 0) ? ce.timeStamp : 0;
        let sampleTs = this._lastSampleTs + fallbackStepDt;
        let dt = fallbackStepDt;
        if (ceTs > this._lastSampleTs + 0.2) {
          dt = ceTs - this._lastSampleTs;
          sampleTs = ceTs;
        }
        this._lastSampleTs = sampleTs;

        const instSpeed = screenDist / Math.max(1.0, dt);
        this._lastSpeedPxPerMs = this._lastSpeedPxPerMs * 0.72 + instSpeed * 0.28;
        this._strokeMeanSpeed = this._strokeMeanSpeed * 0.88 + instSpeed * 0.12;

        let p = 0.52;
        let cosTurn = 1;
        let hasTurn = false;
        if (pts.length >= 2) {
          const pPrev = pts[pts.length - 2];
          const d0x = (last.x - pPrev.x) * pxScale, d0y = (last.y - pPrev.y) * pxScale;
          const l0 = Math.hypot(d0x, d0y);
          if (l0 > 0.1 && screenDist > 0.1) {
            cosTurn = (d0x * dxPx + d0y * dyPx) / (l0 * screenDist);
            hasTurn = true;
          }
        }

        if (isPenStroke && !this.currentStroke.monoline) {
          const hwInfo = extractHardwarePressure(ce, e);
          const wasRealHw = this._hasRealPressure;
          if (hwInfo.isReal) {
            this._hasRealPressure = true;
            this.currentStroke.hwPressure = true;
          }

          if (this._hasRealPressure) {
            const targetP = hwInfo.raw > 0 ? normalizeHardwarePressure(hwInfo.raw) : 0.02;
            if (!wasRealHw && pts.length <= 10) {
              // Retroactively blend earlier points when pressure first deviates from 0.5 so there is zero width step!
              for (let k = 0; k < pts.length; k++) {
                const frac = pts.length <= 4 ? 1 : (k + 1) / pts.length;
                pts[k].p = pts[k].p * (1 - frac) + targetP * frac;
              }
              this.lastPressure = targetP;
            }
            if (targetP < this.lastPressure) {
              p = this.lastPressure * 0.20 + targetP * 0.80;
            } else {
              p = this.lastPressure * 0.36 + targetP * 0.64;
            }
          } else {
            // Smooth GoodNotes-style gel-pen micro-pressure fallback (clean & steady, zero earthworm ripples)
            const spd = this._lastSpeedPxPerMs;
            const targetP = 0.56 - 0.16 * Math.min(1, spd / 0.75);
            p = this.lastPressure * 0.75 + targetP * 0.25;
          }
          p = Math.max(0.02, Math.min(1, p));
          this.lastPressure = p;
        }

        // Angle-preserving stabilization on just-internalized points, keeping live tip 0px locked!
        if (isPenStroke && hasTurn && cosTurn > -0.15) {
          const pPrev = pts[pts.length - 2];
          const w = 0.14 + 0.22 * Math.max(0, cosTurn);
          const midX = (pPrev.x + wPt.x) * 0.5;
          const midY = (pPrev.y + wPt.y) * 0.5;
          last.x = last.x + (midX - last.x) * w;
          last.y = last.y + (midY - last.y) * w;
        }

        pts.push({ x: wPt.x, y: wPt.y, p });
        this._strokeSampleTimes.push(sampleTs);
        this._strokeRawScreenPts.push({ x: rawPt.x, y: rawPt.y });
        // Refresh Hold-to-Shape timer on EVERY movement >= 0.85px so slow delicate handwriting never falsely snaps!
        this._lastHoldMoveTs = performance.now();
        movedEnoughForHold = true;
      }

      if (lastScreenPt && movedEnoughForHold) {
        this.scheduleHoldToShape(lastScreenPt);
      }
      this.scheduleActiveOverlayRedraw();
    }

    handlePointerUp(e) {
      this.clearHoldTimer();

      if (e && e.pointerType === 'touch' && this._touchPts.has(e.pointerId)) {
        this._touchPts.delete(e.pointerId);
        if (this._pinchState) {
          try { this.activeCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
          if (this._touchPts.size < 2) {
            this._pinchState = null;
          }
          return;
        }
      }

      if (this.isPanning) {
        this.isPanning = false;
        try { if (this.activePointerId !== null) this.activeCanvas.releasePointerCapture(this.activePointerId); } catch (_) {}
        this.activePointerId = null;
        this.syncPointerInteraction();
        return;
      }

      if (this.laserActive) {
        this.laserActive = false;
        if (e && e.pointerType === 'touch') {
          this.laserHoverPoint = null;
          this.scheduleLaserRender();
        }
        try { if (this.activePointerId !== null) this.activeCanvas.releasePointerCapture(this.activePointerId); } catch (_) {}
        this.activePointerId = null;
        return;
      }

      if (this.spaceInsertOp && e.pointerId === this.activePointerId) {
        const op = this.spaceInsertOp;
        this.spaceInsertOp = null;
        try { this.activeCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
        this.activePointerId = null;
        if (Math.abs(op.deltaWorldY) > 0.005) {
          this.pushUndoSnapshot(op.origElements);
          if (this.onMutated) this.onMutated();
        }
        this.redrawActiveOverlay();
        return;
      }

      if (this.transformOp && e.pointerId === this.activePointerId) {
        const op = this.transformOp;
        this.transformOp = null;
        try { this.activeCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
        this.activePointerId = null;
        this.pushUndoSnapshot(op.undoSnapshot);
        if (this.onMutated) this.onMutated();
        this.notifySelectionChange();
        this._lassoHoverCursor = '';
        this.syncPointerInteraction();
        return;
      }

      if (this.isLassoDrawing && e.pointerId === this.activePointerId) {
        this.isLassoDrawing = false;
        try { this.activeCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
        this.activePointerId = null;

        const path = this.lassoPath;
        this.lassoPath = [];
        const unitScale = this.getUnitScale();

        if (path.length >= 4) {
          // Convert screen polygon to world-scaled coordinates matching hitTest
          const worldPoly = path.map(p => {
            const w = this.screenToWorld(p.x, p.y);
            return { x: w.x * unitScale, y: w.y * unitScale };
          });
          const picked = new Set();
          for (const el of this.boardData.strokes) {
            if (isElementInsideLasso(el, worldPoly, unitScale)) {
              picked.add(el.id);
            }
          }
          this.selectedIds = picked;
        } else if (path.length >= 1) {
          // Single tap in lasso mode:
          // 1) Check if tapping a locked image/funcplot's bottom-right lock badge to unlock & select it
          const tapSX = path[0].x;
          const tapSY = path[0].y;
          let unlockedBadgeId = null;
          for (let i = this.boardData.strokes.length - 1; i >= 0; i--) {
            const el = this.boardData.strokes[i];
            if ((el.kind === 'image' || el.kind === 'funcplot') && el.locked) {
              const br = this.worldToScreen(el.x + el.w, el.y + el.h);
              if (Math.hypot(tapSX - (br.x - 12), tapSY - (br.y - 12)) <= 18) {
                this.pushUndoSnapshot(this.boardData.strokes);
                el.locked = false;
                unlockedBadgeId = el.id;
                this.redrawStatic();
                if (this.onMutated) this.onMutated();
                break;
              }
            }
          }
          if (unlockedBadgeId) {
            this.selectedIds = new Set([unlockedBadgeId]);
          } else {
            // 2) Prefer non-backdrop strokes on top, then unlocked images/funcplots beneath
            const w = this.screenToWorld(tapSX, tapSY);
            const tol = 14 / this.getCamera().zoom;
            let hitId = null;
            for (let i = this.boardData.strokes.length - 1; i >= 0; i--) {
              const el = this.boardData.strokes[i];
              if (el.kind !== 'image' && el.kind !== 'funcplot' && !el.locked && hitTestStroke(el, w.x * unitScale, w.y * unitScale, unitScale, tol)) {
                hitId = el.id;
                break;
              }
            }
            if (!hitId) {
              for (let i = this.boardData.strokes.length - 1; i >= 0; i--) {
                const el = this.boardData.strokes[i];
                if ((el.kind === 'image' || el.kind === 'funcplot') && !el.locked && hitTestStroke(el, w.x * unitScale, w.y * unitScale, unitScale, tol)) {
                  hitId = el.id;
                  break;
                }
              }
            }
            if (hitId) this.selectedIds = new Set([hitId]);
          }
        }
        this.redrawActiveOverlay();
        this.notifySelectionChange();
        return;
      }

      if (!this.isDrawing || e.pointerId !== this.activePointerId) return;
      e.preventDefault();
      try { this.activeCanvas.releasePointerCapture(e.pointerId); } catch (_) {}

      if (this.tempEraser) {
        if (this.eraseDirty && this.eraseSnapshot) {
          this.pushUndoSnapshot(this.eraseSnapshot);
          if (this.onMutated) this.onMutated();
        }
        this.isDrawing = false;
        this.activePointerId = null;
        this.tempEraser = false;
        this.eraseDirty = false;
        this.eraseSnapshot = null;
        const curCfg = this.getConfig();
        if (curCfg.tool !== 'eraser') {
          this.eraserCursor = null;
          if (this.eraserHoverIds) this.eraserHoverIds.clear();
        }
        this.syncPointerInteraction();
        this.redrawActiveOverlay();
        return;
      }

      const committed = this.currentStroke;
      const preSnap = this._preSnapStroke;
      const sampleTimes = this._strokeSampleTimes;
      const rawScreenPts = this._strokeRawScreenPts;
      const lastSpeed = this._lastSpeedPxPerMs;
      const endTs = (typeof e.timeStamp === 'number' && e.timeStamp > 0) ? e.timeStamp : performance.now();
      const endScreenPt = e.clientX !== undefined ? this.getLocalCoords(e) : null;
      this._endDrawingActivity();
      this.isDrawing = false;
      this.activePointerId = null;
      this.currentStroke = null;
      this.snappedShape = null;
      this._preSnapStroke = null;
      this._arcDragTrace = null;
      this._hasRealPressure = false;
      this._lastSampleTs = 0;
      this._lastSpeedPxPerMs = 0;
      this._strokeMeanSpeed = 0.22;
      this._strokeSampleTimes = null;
      this._strokeRawScreenPts = null;
      this._activeRect = null;
      this._lastHoldMoveTs = 0;
      this.flushActiveOverlayRedraw();

      if (committed) {
        if (committed.kind === 'pen') {
          finalizePenStrokeOnLift(
            committed,
            this.getUnitScale(),
            this.getCamera().zoom,
            sampleTimes,
            endScreenPt,
            endTs,
            lastSpeed,
            (sx, sy) => this.screenToWorld(sx, sy),
            rawScreenPts
          );
        }
        if (SHAPE_TOOLS.includes(committed.kind)) {
          const uScale = this.getUnitScale();
          const zoom = this.getCamera().zoom;
          const dist = Math.hypot(committed.x2 - committed.x1, committed.y2 - committed.y1) * uScale * zoom;
          if (dist < 4) {
            // Allow single stylus tap for micro-marks (perp / angle_arc / tick_mark) with neat default size
            if (committed.kind === 'perp') {
              const d = 14 / (uScale * zoom);
              committed.x2 = committed.x1 + d;
              committed.y2 = committed.y1 - d;
            } else if (committed.kind === 'angle_arc') {
              committed.x2 = committed.x1 + 18 / (uScale * zoom);
              committed.y2 = committed.y1 - 8 / (uScale * zoom);
            } else if (committed.kind === 'tick_mark') {
              committed.x2 = committed.x1 + 18 / (uScale * zoom);
              committed.y2 = committed.y1;
            } else {
              return;
            }
          }
        }
        this.rebaseAnchoredStrokesToCurrentLayout();
        this.pushUndoSnapshot(this.boardData.strokes);
        if (preSnap && preSnap.kind === 'pen') {
          // Two-stage undo for Hold-to-Shape: first Ctrl+Z restores original handwriting, second Ctrl+Z removes stroke!
          finalizePenStrokeOnLift(
            preSnap,
            this.getUnitScale(),
            this.getCamera().zoom,
            sampleTimes,
            endScreenPt,
            endTs,
            lastSpeed,
            (sx, sy) => this.screenToWorld(sx, sy),
            rawScreenPts
          );
          const withRawHandwriting = cloneStrokes(this.boardData.strokes);
          withRawHandwriting.push(preSnap);
          this.pushUndoSnapshot(withRawHandwriting);
        }
        this.boardData.strokes.push(committed);
        this.redrawStatic();
        if (this.onMutated) this.onMutated();
      }
    }

    handlePointerLeave() {
      if (this.laserHoverPoint) {
        this.laserHoverPoint = null;
        this.scheduleLaserRender();
      }
      if (this.eraserCursor || (this.eraserHoverIds && this.eraserHoverIds.size > 0)) {
        this.eraserCursor = null;
        if (this.eraserHoverIds) this.eraserHoverIds.clear();
        this.redrawActiveOverlay();
      }
    }

    eraseAtWorld(wx, wy, singleTopmost = false) {
      const cfg = this.getConfig();
      const unitScale = this.getUnitScale();
      const zoom = this.getCamera().zoom;
      const px = wx * unitScale;
      const py = wy * unitScale;

      if (cfg.eraserMode === 'partial') {
        const erScreen = (ERASER_SIZES[cfg.eraserSizeIdx] || ERASER_SIZES[1]).radius;
        const erWorld = erScreen / zoom;
        const nextList = [];
        let changedAny = false;
        for (const s of this.boardData.strokes) {
          // Pinned backdrop images & function plots are immune to eraser
          if (s.kind === 'image' || s.kind === 'funcplot') {
            nextList.push(s);
            continue;
          }
          const res = splitStrokeByEraser(s, px, py, unitScale, erWorld);
          if (res.changed) changedAny = true;
          for (const piece of res.results) nextList.push(piece);
        }
        if (changedAny) {
          this.boardData.strokes = nextList;
          this.eraseDirty = true;
          this.redrawStatic();
        }
        return;
      }

      const before = this.boardData.strokes.length;
      if (before === 0) return;
      const tol = 13 / zoom;
      if (singleTopmost) {
        for (let i = before - 1; i >= 0; i--) {
          const s = this.boardData.strokes[i];
          if (s.kind !== 'image' && s.kind !== 'funcplot' && hitTestStroke(s, px, py, unitScale, tol)) {
            this.boardData.strokes.splice(i, 1);
            this.eraseDirty = true;
            this.redrawStatic();
            return;
          }
        }
        return;
      }
      const kept = this.boardData.strokes.filter(s => s.kind === 'image' || s.kind === 'funcplot' || !hitTestStroke(s, px, py, unitScale, tol));
      if (kept.length !== before) {
        this.boardData.strokes = kept;
        this.eraseDirty = true;
        this.redrawStatic();
      }
    }

    scheduleLaserRender() {
      if (!this.laserRaf) {
        this.laserRaf = requestAnimationFrame(() => this.renderLaserFrame());
      }
    }

    addLaserPoint(x, y, isStart) {
      if (!isStart && this.laserPoints.length > 0) {
        const prev = this.laserPoints[this.laserPoints.length - 1];
        if (!prev.isStart && Math.hypot(x - prev.x, y - prev.y) < 1.2) {
          this.scheduleLaserRender();
          return;
        }
      }
      this.laserPoints.push({ x, y, t: performance.now(), isStart: Boolean(isStart) });
      this.scheduleLaserRender();
    }

    renderLaserFrame() {
      this.laserRaf = null;
      const now = performance.now();
      const TTL = 1150;
      this.laserPoints = this.laserPoints.filter(p => now - p.t < TTL);
      this.clearActiveLayer();

      if (this.laserPoints.length === 0 && !this.laserHoverPoint) return;

      const ctx = this.activeCtx;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 1; i < this.laserPoints.length; i++) {
        const p0 = this.laserPoints[i - 1];
        const p1 = this.laserPoints[i];
        if (p1.isStart) continue;
        const life = Math.max(0, 1 - (now - p1.t) / TTL);
        ctx.strokeStyle = `rgba(255, 45, 85, ${(life * 0.82).toFixed(3)})`;
        ctx.lineWidth = Math.max(2, life * 7.5);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      const head = this.laserHoverPoint || (this.laserPoints.length > 0 ? this.laserPoints[this.laserPoints.length - 1] : null);
      if (head) {
        const headAlpha = this.laserHoverPoint ? 1 : Math.max(0, 1 - (now - head.t) / TTL);
        ctx.fillStyle = `rgba(255, 45, 85, ${(headAlpha * 0.28).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 13, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 36, 76, ${Math.min(1, headAlpha * 1.35).toFixed(3)})`;
        ctx.shadowColor = 'rgba(255, 45, 85, 0.95)';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${headAlpha.toFixed(3)})`;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (this.laserPoints.length > 0) {
        this.laserRaf = requestAnimationFrame(() => this.renderLaserFrame());
      }
    }

    destroy() {
      if (this.isReplaying()) this.stopReplay({ silent: true, restoreCamera: false });
      this.cancelCameraEase();
      this.externalReplayFrame = null;
      this.replayProtected = false;
      this._touchPts.clear();
      this._pinchState = null;
      this.clearHoldTimer();
      this._endDrawingActivity();
      if (this._activeOverlayRaf !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(this._activeOverlayRaf);
        this._activeOverlayRaf = null;
      }
      if (this.laserRaf) cancelAnimationFrame(this.laserRaf);
      if (this._resizeObserver) this._resizeObserver.disconnect();
      this.hostEl.removeEventListener('pointerdown', this._onHostStylusDown);
      this.activeCanvas.removeEventListener('pointerdown', this._onPointerDown);
      this.activeCanvas.removeEventListener('pointermove', this._onPointerMove);
      this.activeCanvas.removeEventListener('pointerup', this._onPointerUp);
      this.activeCanvas.removeEventListener('pointercancel', this._onPointerUp);
      this.activeCanvas.removeEventListener('pointerleave', this._onPointerLeave);
      this.activeCanvas.removeEventListener('contextmenu', this._onContextMenu);
      if (this.mode === 'infinite') {
        this.activeCanvas.removeEventListener('wheel', this._onWheel);
      }
      this.staticCanvas.remove();
      this.activeCanvas.remove();
    }
  }

  // Preload all pinned images on a list of strokes before offscreen handout rendering
  function preloadBoardImages(strokes) {
    if (!Array.isArray(strokes) || typeof Image === 'undefined') return Promise.resolve();
    const tasks = [];
    for (const s of strokes) {
      if (!s || s.kind !== 'image' || !s.src) continue;
      tasks.push(new Promise((resolve) => {
        const img = getLoadedImage(s.src, () => resolve());
        if (img) resolve();
        else setTimeout(resolve, 1800);
      }));
    }
    return Promise.all(tasks);
  }

  // Filter out far-flung accidental 1px micro-dots (stylus hover/tap stray dots > 100px away from core ink)
  // Does NOT mutate stored strokes; preserves normal punctuation/center dots near content.
  function filterHandoutExportStrokes(strokes, unitScale = 1, outlierDistPx = 100) {
    if (!Array.isArray(strokes) || strokes.length <= 1) return Array.isArray(strokes) ? strokes.slice() : [];
    const scale = Math.max(1, unitScale || 1);
    const coreStrokes = [];
    const dotCandidates = [];

    for (const s of strokes) {
      if (!s) continue;
      if ((s.kind === 'pen' || s.kind === 'highlighter') && Array.isArray(s.points) && s.points.length > 0) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        let pathLen = 0;
        let prevX = null, prevY = null;
        for (const p of s.points) {
          const px = p.x * scale;
          const py = p.y * scale;
          if (px < minX) minX = px;
          if (py < minY) minY = py;
          if (px > maxX) maxX = px;
          if (py > maxY) maxY = py;
          if (prevX !== null) pathLen += Math.hypot(px - prevX, py - prevY);
          prevX = px;
          prevY = py;
        }
        const bw = maxX - minX;
        const bh = maxY - minY;
        const w = Number.isFinite(s.width) ? s.width : 2.8;
        if (bw <= 3.5 && bh <= 3.5 && pathLen <= 4.5 && w <= 6) {
          dotCandidates.push({ stroke: s, cx: (minX + maxX) * 0.5, cy: (minY + maxY) * 0.5 });
          continue;
        }
      }
      coreStrokes.push(s);
    }

    if (coreStrokes.length === 0 || dotCandidates.length === 0) {
      return strokes.slice();
    }

    const coreBounds = getSelectionBounds(coreStrokes, scale);
    if (!coreBounds) return strokes.slice();
    const minX = coreBounds.minX * scale;
    const minY = coreBounds.minY * scale;
    const maxX = coreBounds.maxX * scale;
    const maxY = coreBounds.maxY * scale;

    const dropSet = new Set();
    for (const cand of dotCandidates) {
      const dx = cand.cx < minX ? (minX - cand.cx) : (cand.cx > maxX ? (cand.cx - maxX) : 0);
      const dy = cand.cy < minY ? (minY - cand.cy) : (cand.cy > maxY ? (cand.cy - maxY) : 0);
      if (Math.hypot(dx, dy) > outlierDistPx) {
        dropSet.add(cand.stroke);
      }
    }
    if (dropSet.size === 0) return strokes.slice();
    return strokes.filter(s => s && !dropSet.has(s));
  }

  // Export a board (infinite scratch page or anchored stem annotation layer) as high-res PNG for PDF handout
  // Supports `inkSaving: true` (auto converts dark blackboard -> white print-friendly light theme + non-inverted diagrams)
  function exportBoardDataUrlForHandout(boardData, options = {}) {
    if (!boardData || !Array.isArray(boardData.strokes) || boardData.strokes.length === 0) {
      return null;
    }
    const mode = options.mode === 'anchored' ? 'anchored' : 'infinite';
    const inkSaving = options.inkSaving !== false;
    const effectiveTheme = inkSaving ? 'light' : (options.theme === 'dark' ? 'dark' : 'light');
    const pattern = options.pattern || 'grid';
    const renderOpts = { inkSaving };

    if (typeof document === 'undefined') {
      const uScale = mode === 'anchored'
        ? Math.max(320, Math.round(options.baseWidth || boardData.anchorMeta?.refWidth || 860))
        : 1;
      const exportStrokes = (mode === 'infinite' && options.trimOutliers !== false)
        ? filterHandoutExportStrokes(boardData.strokes, 1)
        : boardData.strokes;
      return {
        effectiveTheme,
        inkSaving,
        mode,
        bounds: getSelectionBounds(exportStrokes, uScale),
        strokeCount: exportStrokes.length,
        trimmedOutlierCount: boardData.strokes.length - exportStrokes.length
      };
    }

    if (mode === 'anchored') {
      const baseW = Math.max(320, Math.round(options.baseWidth || boardData.anchorMeta?.refWidth || 860));
      const bounds = getSelectionBounds(boardData.strokes, baseW);
      const maxYNorm = bounds ? Math.max(0.2, bounds.maxY + 0.03) : 0.6;
      const baseH = Math.max(120, Math.round(options.baseHeight || (baseW * maxYNorm)));
      const scale = Math.min(2.5, 2400 / Math.max(baseW, baseH, 1));
      const off = document.createElement('canvas');
      off.width = Math.round(baseW * scale);
      off.height = Math.round(baseH * scale);
      const ctx = off.getContext('2d');
      ctx.save();
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      for (const s of boardData.strokes) {
        if (s.kind === 'image' || s.kind === 'funcplot') drawStrokeOnCtx(ctx, s, baseW, effectiveTheme, false, null, renderOpts);
      }
      for (const s of boardData.strokes) {
        if (s.kind !== 'image' && s.kind !== 'funcplot') drawStrokeOnCtx(ctx, s, baseW, effectiveTheme, false, null, renderOpts);
      }
      ctx.restore();
      return {
        dataUrl: off.toDataURL('image/png'),
        width: baseW,
        height: baseH,
        effectiveTheme
      };
    }

    // Infinite board: trim far stray micro-dots, then tightly crop to true bounding box + padding
    const exportStrokes = options.trimOutliers === false
      ? boardData.strokes
      : filterHandoutExportStrokes(boardData.strokes, 1);
    const bounds = getSelectionBounds(exportStrokes);
    if (!bounds) return null;
    const pad = Number.isFinite(options.pad) ? options.pad : 32;
    const minX = bounds.minX - pad;
    const minY = bounds.minY - pad;
    const rawW = Math.max(240, Math.ceil((bounds.maxX + pad) - minX));
    const rawH = Math.max(150, Math.ceil((bounds.maxY + pad) - minY));
    const maxDim = Math.max(800, options.maxDim || 2600);
    const scale = Math.min(2.5, maxDim / Math.max(rawW, rawH, 1));

    const off = document.createElement('canvas');
    off.width = Math.round(rawW * scale);
    off.height = Math.round(rawH * scale);
    const ctx = off.getContext('2d');
    ctx.save();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    drawInfinitePattern(ctx, rawW, rawH, { panX: -minX, panY: -minY, zoom: 1 }, pattern, effectiveTheme);
    ctx.translate(-minX, -minY);
    for (const s of exportStrokes) {
      if (s.kind === 'image' || s.kind === 'funcplot') drawStrokeOnCtx(ctx, s, 1, effectiveTheme, false, null, renderOpts);
    }
    for (const s of exportStrokes) {
      if (s.kind !== 'image' && s.kind !== 'funcplot') drawStrokeOnCtx(ctx, s, 1, effectiveTheme, false, null, renderOpts);
    }
    ctx.restore();
    return {
      dataUrl: off.toDataURL('image/png'),
      width: rawW,
      height: rawH,
      effectiveTheme,
      trimmedOutlierCount: boardData.strokes.length - exportStrokes.length
    };
  }

  window.SpotlightInk = {
    COLOR_META,
    WIDTH_PRESETS,
    ERASER_SIZES,
    SHAPE_TOOLS,
    CAMERA_SAVE_DEBOUNCE_MS,
    InkSurface,
    makeBoardKey,
    createEmptyBoardData,
    ensureQuestionInkRecord,
    hasAnyInkForQuestion,
    getSavedQuestionCount,
    scheduleSave,
    flushPendingSaves,
    clearQuestionsInk,
    clearAllSavedInk,
    onHydrated,
    onSaveStatusChange,
    getSaveState,
    getPressureDiagnostics,
    resolveColor,
    resolveToolCursorCss,
    recognizeInkShape,
    splitStrokeByEraser,
    pointInPolygon,
    formatInlineMathForCanvas,
    invalidateImageCache,
    normalizeMathExprInput,
    compileMathExpression,
    extractExprParams,
    computePerpVertices,
    getElementBounds,
    hitTestStroke,
    serializeStroke,
    sanitizePackImageSrc,
    exportInkPackPayload,
    validateInkPackPayload,
    importInkPackPayload,
    computeReplayStrokeDuration,
    extractStrokeOrderMeta,
    buildBoardReplayPlan,
    drawStrokeReplayPartial,
    preloadBoardImages,
    sanitizeAnchorMeta,
    collectCardLayoutAnchors,
    projectAnchoredStrokesToLayout,
    filterHandoutExportStrokes,
    exportBoardDataUrlForHandout
  };
})();
