// ==========================================================================
// 题典网 · 课堂投屏数位板手写与数学作图引擎 (Spotlight Ink Engine)
// 纯原生 Pointer Events + Canvas 2D 矢量笔画栈（零外部依赖，支持 file:// 离线）
// 支持：200Hz+ getCoalescedEvents 高频采样、数位板压感笔锋、笔尾橡皮擦识别、
// 二次贝塞尔平滑、实/虚线辅助线、箭头、圆、矩形、直角坐标系、激光笔、整笔擦除与撤销重做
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

  const WIDTH_PRESETS = [
    { id: 'thin', label: '细', width: 2.2 },
    { id: 'medium', label: '中', width: 3.8 },
    { id: 'thick', label: '粗', width: 6.4 }
  ];

  const SHAPE_TOOLS = ['line', 'dashed', 'arrow', 'rect', 'circle', 'axes'];
  const MAX_HISTORY = 60;

  let _strokeIdSeq = 1;
  function nextStrokeId() {
    return `st_${_strokeIdSeq++}`;
  }

  function resolveColor(colorKey, theme, isHighlighter) {
    const t = theme === 'dark' ? 'dark' : 'light';
    const map = isHighlighter ? HIGHLIGHTER_PALETTE[t] : COLOR_PALETTE[t];
    return map[colorKey] || (colorKey && colorKey.startsWith('#') ? colorKey : map.primary);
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

  function cloneStrokes(strokes) {
    return strokes.map(s => {
      if (s.points) {
        return Object.assign({}, s, { points: s.points.map(pt => ({ x: pt.x, y: pt.y, p: pt.p })) });
      }
      return Object.assign({}, s);
    });
  }

  // 会话级内存板书状态存储（不写入 localStorage）
  // key: questionId -> { stem: BoardData, scratchPages: BoardData[], activeScratchPage: 0, pattern: 'blank' }
  const sessionStore = new Map();

  function createEmptyBoardData() {
    return {
      strokes: [],
      undoStack: [],
      redoStack: []
    };
  }

  function ensureQuestionInkRecord(questionId) {
    if (!questionId) return null;
    if (!sessionStore.has(questionId)) {
      sessionStore.set(questionId, {
        stem: createEmptyBoardData(),
        scratchPages: [createEmptyBoardData()],
        activeScratchPage: 0
      });
    }
    return sessionStore.get(questionId);
  }

  function hasAnyInkForQuestion(questionId) {
    const rec = sessionStore.get(questionId);
    if (!rec) return false;
    if (rec.stem.strokes.length > 0) return true;
    return rec.scratchPages.some(pg => pg.strokes.length > 0);
  }

  // Draw a single vector stroke on ctx given logical canvas width `w`
  function drawStrokeOnCtx(ctx, stroke, w, theme, isPreview) {
    if (!stroke || w <= 0) return;
    const isHl = stroke.kind === 'highlighter';
    const color = resolveColor(stroke.colorKey, theme, isHl);
    const baseW = stroke.width || 3.5;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;

    if (isHl) {
      ctx.globalAlpha = 0.32;
      ctx.lineWidth = baseW * 4.4;
      const pts = stroke.points || [];
      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].x * w, pts[0].y * w, (baseW * 4.4) / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (pts.length >= 2) {
        ctx.beginPath();
        ctx.moveTo(pts[0].x * w, pts[0].y * w);
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = ((pts[i].x + pts[i + 1].x) * 0.5) * w;
          const yc = ((pts[i].y + pts[i + 1].y) * 0.5) * w;
          ctx.quadraticCurveTo(pts[i].x * w, pts[i].y * w, xc, yc);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x * w, last.y * w);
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
        const r = Math.max(0.8, (baseW * (pts[0].p || 0.65)) * 0.65);
        ctx.beginPath();
        ctx.arc(pts[0].x * w, pts[0].y * w, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      if (!stroke.usePressure) {
        ctx.lineWidth = baseW;
        ctx.beginPath();
        ctx.moveTo(pts[0].x * w, pts[0].y * w);
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = ((pts[i].x + pts[i + 1].x) * 0.5) * w;
          const yc = ((pts[i].y + pts[i + 1].y) * 0.5) * w;
          ctx.quadraticCurveTo(pts[i].x * w, pts[i].y * w, xc, yc);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x * w, last.y * w);
        ctx.stroke();
      } else {
        // Variable-width quadratic Bézier segments for natural tablet ink feel
        let prevMidX = pts[0].x * w;
        let prevMidY = pts[0].y * w;
        for (let i = 1; i < pts.length; i++) {
          const p0 = pts[i - 1];
          const p1 = pts[i];
          const x0 = p0.x * w;
          const y0 = p0.y * w;
          const x1 = p1.x * w;
          const y1 = p1.y * w;
          const midX = i === pts.length - 1 ? x1 : (x0 + x1) * 0.5;
          const midY = i === pts.length - 1 ? y1 : (y0 + y1) * 0.5;
          const pressure = ((p0.p || 0.5) + (p1.p || 0.5)) * 0.5;
          const lw = Math.max(1.0, baseW * (0.42 + pressure * 1.12));
          ctx.lineWidth = lw;
          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(x0, y0, midX, midY);
          ctx.stroke();
          prevMidX = midX;
          prevMidY = midY;
        }
      }
      ctx.restore();
      return;
    }

    // Geometric shapes
    const x1 = stroke.x1 * w;
    const y1 = stroke.y1 * w;
    const x2 = stroke.x2 * w;
    const y2 = stroke.y2 * w;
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
    } else if (stroke.kind === 'circle') {
      const r = Math.hypot(x2 - x1, y2 - y1);
      ctx.beginPath();
      ctx.arc(x1, y1, r, 0, Math.PI * 2);
      ctx.stroke();
      // Draw subtle center mark while previewing or as tiny dot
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
      ctx.beginPath();
      ctx.arc(x1, y1, Math.max(2, baseW * 0.7), 0, Math.PI * 2);
      ctx.fill();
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

        // X axis
        ctx.beginPath();
        ctx.moveTo(left, cy);
        ctx.lineTo(right, cy);
        ctx.lineTo(right - head, cy - head * 0.55);
        ctx.moveTo(right, cy);
        ctx.lineTo(right - head, cy + head * 0.55);
        ctx.stroke();

        // Y axis
        ctx.beginPath();
        ctx.moveTo(cx, bottom);
        ctx.lineTo(cx, top);
        ctx.lineTo(cx - head * 0.55, top + head);
        ctx.moveTo(cx, top);
        ctx.lineTo(cx + head * 0.55, top + head);
        ctx.stroke();

        // Ticks
        const step = Math.max(24, Math.min(44, Math.round(Math.min(boxW, boxH) / 7)));
        ctx.save();
        ctx.lineWidth = Math.max(1.2, baseW * 0.55);
        ctx.beginPath();
        for (let tx = cx + step; tx < right - head - 4; tx += step) {
          ctx.moveTo(tx, cy - 4);
          ctx.lineTo(tx, cy + 4);
        }
        for (let tx = cx - step; tx > left + 4; tx -= step) {
          ctx.moveTo(tx, cy - 4);
          ctx.lineTo(tx, cy + 4);
        }
        for (let ty = cy - step; ty > top + head + 4; ty -= step) {
          ctx.moveTo(cx - 4, ty);
          ctx.lineTo(cx + 4, ty);
        }
        for (let ty = cy + step; ty < bottom - 4; ty += step) {
          ctx.moveTo(cx - 4, ty);
          ctx.lineTo(cx + 4, ty);
        }
        ctx.stroke();

        // Labels x, y, O
        ctx.font = `italic 600 ${Math.max(13, Math.round(baseW * 4.4))}px Georgia, serif`;
        ctx.textBaseline = 'middle';
        ctx.fillText('x', right - 10, cy + 16);
        ctx.fillText('y', cx + 12, top + 10);
        ctx.fillText('O', cx - 16, cy + 15);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  function hitTestStroke(stroke, px, py, w, radius) {
    if (!stroke || w <= 0) return false;
    const tol = Math.max(radius, (stroke.width || 3.5) * (stroke.kind === 'highlighter' ? 2.5 : 1.4));

    if (stroke.kind === 'pen' || stroke.kind === 'highlighter') {
      const pts = stroke.points || [];
      if (pts.length === 0) return false;
      if (pts.length === 1) {
        return Math.hypot(px - pts[0].x * w, py - pts[0].y * w) <= tol;
      }
      for (let i = 1; i < pts.length; i++) {
        if (distToSegment(px, py, pts[i - 1].x * w, pts[i - 1].y * w, pts[i].x * w, pts[i].y * w) <= tol) {
          return true;
        }
      }
      return false;
    }

    const x1 = stroke.x1 * w;
    const y1 = stroke.y1 * w;
    const x2 = stroke.x2 * w;
    const y2 = stroke.y2 * w;

    if (stroke.kind === 'line' || stroke.kind === 'dashed' || stroke.kind === 'arrow') {
      return distToSegment(px, py, x1, y1, x2, y2) <= tol;
    }
    if (stroke.kind === 'rect') {
      const l = Math.min(x1, x2);
      const r = Math.max(x1, x2);
      const t = Math.min(y1, y2);
      const b = Math.max(y1, y2);
      return (
        distToSegment(px, py, l, t, r, t) <= tol ||
        distToSegment(px, py, r, t, r, b) <= tol ||
        distToSegment(px, py, r, b, l, b) <= tol ||
        distToSegment(px, py, l, b, l, t) <= tol
      );
    }
    if (stroke.kind === 'circle') {
      const radiusC = Math.hypot(x2 - x1, y2 - y1);
      const distC = Math.hypot(px - x1, py - y1);
      return Math.abs(distC - radiusC) <= tol || distC <= tol;
    }
    if (stroke.kind === 'axes') {
      const l = Math.min(x1, x2);
      const r = Math.max(x1, x2);
      const t = Math.min(y1, y2);
      const b = Math.max(y1, y2);
      const cx = (l + r) * 0.5;
      const cy = (t + b) * 0.5;
      return distToSegment(px, py, l, cy, r, cy) <= tol || distToSegment(px, py, cx, t, cx, b) <= tol;
    }
    return false;
  }

  // InkSurface manages one interactive drawing surface (static canvas + active/laser overlay)
  class InkSurface {
    constructor(hostEl, options = {}) {
      this.hostEl = hostEl;
      this.boardData = options.boardData || createEmptyBoardData();
      this.getConfig = options.getConfig || (() => ({
        tool: 'cursor',
        colorKey: 'red',
        width: 3.8,
        pressureEnabled: true,
        theme: 'light'
      }));
      this.autoPenOnStylus = Boolean(options.autoPenOnStylus);
      this.onAutoActivatePen = options.onAutoActivatePen || null;
      this.onMutated = options.onMutated || null;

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

      this.isDrawing = false;
      this.activePointerId = null;
      this.currentStroke = null;
      this.tempEraser = false;
      this.eraseDirty = false;
      this.eraseSnapshot = null;
      this.lastPressure = 0.5;

      // Laser pointer trail & live hover dot
      this.laserPoints = [];
      this.laserHoverPoint = null;
      this.laserRaf = null;
      this.laserActive = false;

      this._onPointerDown = this.handlePointerDown.bind(this);
      this._onPointerMove = this.handlePointerMove.bind(this);
      this._onPointerUp = this.handlePointerUp.bind(this);
      this._onPointerLeave = this.handlePointerLeave.bind(this);
      this._onContextMenu = (e) => {
        const cfg = this.getConfig();
        if (cfg.tool !== 'cursor') e.preventDefault();
      };

      this.activeCanvas.addEventListener('pointerdown', this._onPointerDown);
      this.activeCanvas.addEventListener('pointermove', this._onPointerMove);
      this.activeCanvas.addEventListener('pointerup', this._onPointerUp);
      this.activeCanvas.addEventListener('pointercancel', this._onPointerUp);
      this.activeCanvas.addEventListener('pointerleave', this._onPointerLeave);
      this.activeCanvas.addEventListener('contextmenu', this._onContextMenu);

      this._resizeObserver = null;
      if (typeof ResizeObserver !== 'undefined') {
        this._resizeObserver = new ResizeObserver(() => {
          this.syncSize();
        });
        this._resizeObserver.observe(this.hostEl);
      }

      this.syncSize();
      this.syncPointerInteraction();
    }

    setBoardData(boardData) {
      this.boardData = boardData || createEmptyBoardData();
      this.cancelActiveStroke();
      this.redrawStatic();
    }

    syncPointerInteraction() {
      const cfg = this.getConfig();
      const interactive = cfg.tool !== 'cursor' || this.autoPenOnStylus;
      this.activeCanvas.style.pointerEvents = interactive ? 'auto' : 'none';
      this.activeCanvas.style.touchAction = cfg.tool !== 'cursor' ? 'none' : (this.autoPenOnStylus ? 'none' : 'auto');
      this.activeCanvas.dataset.tool = cfg.tool;

      // 切换离激光笔时立即清除残留红点与拖尾
      if (cfg.tool !== 'laser' && (this.laserHoverPoint || this.laserPoints.length > 0 || this.laserActive)) {
        this.laserHoverPoint = null;
        this.laserPoints = [];
        this.laserActive = false;
        if (this.laserRaf) {
          cancelAnimationFrame(this.laserRaf);
          this.laserRaf = null;
        }
        this.clearActiveLayer();
      }
    }

    syncSize() {
      const rect = this.hostEl.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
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
    }

    redrawStatic() {
      const ctx = this.staticCtx;
      if (!ctx || this.cssWidth <= 0) return;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);
      const theme = this.getConfig().theme || 'light';
      for (const s of this.boardData.strokes) {
        drawStrokeOnCtx(ctx, s, this.cssWidth, theme, false);
      }
      ctx.restore();
    }

    clearActiveLayer() {
      const ctx = this.activeCtx;
      if (!ctx || this.cssWidth <= 0) return;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);
      ctx.restore();
    }

    redrawActivePreview() {
      this.clearActiveLayer();
      if (!this.currentStroke || this.cssWidth <= 0) return;
      const ctx = this.activeCtx;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      drawStrokeOnCtx(ctx, this.currentStroke, this.cssWidth, this.getConfig().theme || 'light', true);
      ctx.restore();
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
      this.boardData.redoStack.push(cloneStrokes(this.boardData.strokes));
      this.boardData.strokes = this.boardData.undoStack.pop();
      this.redrawStatic();
      if (this.onMutated) this.onMutated();
      return true;
    }

    redo() {
      if (!this.boardData.redoStack.length) return false;
      this.boardData.undoStack.push(cloneStrokes(this.boardData.strokes));
      this.boardData.strokes = this.boardData.redoStack.pop();
      this.redrawStatic();
      if (this.onMutated) this.onMutated();
      return true;
    }

    clearAll() {
      if (!this.boardData.strokes.length) return false;
      this.pushUndoSnapshot(this.boardData.strokes);
      this.boardData.strokes = [];
      this.redrawStatic();
      if (this.onMutated) this.onMutated();
      return true;
    }

    cancelActiveStroke() {
      this.isDrawing = false;
      this.activePointerId = null;
      this.currentStroke = null;
      this.tempEraser = false;
      this.eraseDirty = false;
      this.eraseSnapshot = null;
      this.clearActiveLayer();
    }

    getLocalCoords(e) {
      const rect = this.activeCanvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }

    handlePointerDown(e) {
      const cfg = this.getConfig();

      // 右侧演算板在指针模式下，检测到数位板压感笔落笔时自动切回书写笔，提笔即写
      if (cfg.tool === 'cursor') {
        if (this.autoPenOnStylus && (e.pointerType === 'pen' || e.button === 0)) {
          if (typeof this.onAutoActivatePen === 'function') {
            this.onAutoActivatePen();
          }
        } else {
          return;
        }
      }

      const activeCfg = this.getConfig();
      if (activeCfg.tool === 'cursor') return;

      // Detect tablet pen tail eraser (button === 5 or buttons bit 32)
      const isPenEraser = e.pointerType === 'pen' && (e.button === 5 || (e.buttons & 32) !== 0);
      if (!isPenEraser && e.button !== 0 && e.pointerType === 'mouse') return;

      e.preventDefault();
      e.stopPropagation();

      this.syncSize();
      const w = Math.max(1, this.cssWidth);
      const pt = this.getLocalCoords(e);

      this.activePointerId = e.pointerId;
      try {
        this.activeCanvas.setPointerCapture(e.pointerId);
      } catch (_) {}

      const effectiveTool = isPenEraser ? 'eraser' : activeCfg.tool;

      if (effectiveTool === 'laser') {
        this.laserActive = true;
        this.laserHoverPoint = { x: pt.x, y: pt.y };
        this.addLaserPoint(pt.x, pt.y, true);
        return;
      }

      if (effectiveTool === 'eraser') {
        this.isDrawing = true;
        this.tempEraser = true;
        this.eraseDirty = false;
        this.eraseSnapshot = cloneStrokes(this.boardData.strokes);
        this.eraseAt(pt.x, pt.y);
        return;
      }

      this.isDrawing = true;
      this.tempEraser = false;

      // Shift + pen draws straight line!
      const isShiftLine = effectiveTool === 'pen' && e.shiftKey;
      const strokeKind = isShiftLine ? 'line' : effectiveTool;

      if (SHAPE_TOOLS.includes(strokeKind)) {
        this.currentStroke = {
          id: nextStrokeId(),
          kind: strokeKind,
          colorKey: activeCfg.colorKey,
          width: activeCfg.width,
          x1: pt.x / w,
          y1: pt.y / w,
          x2: pt.x / w,
          y2: pt.y / w
        };
        this.redrawActivePreview();
        return;
      }

      const rawP = e.pointerType === 'pen' ? (e.pressure > 0 ? e.pressure : 0.5) : 0.55;
      this.lastPressure = Math.max(0.15, Math.min(1, rawP));

      this.currentStroke = {
        id: nextStrokeId(),
        kind: strokeKind === 'highlighter' ? 'highlighter' : 'pen',
        colorKey: activeCfg.colorKey,
        width: activeCfg.width,
        usePressure: Boolean(activeCfg.pressureEnabled && e.pointerType === 'pen' && strokeKind === 'pen'),
        points: [{ x: pt.x / w, y: pt.y / w, p: this.lastPressure }]
      };
      this.redrawActivePreview();
    }

    handlePointerMove(e) {
      const cfg = this.getConfig();

      if (cfg.tool === 'laser') {
        this.syncSize();
        const events = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];
        const lastEv = events[events.length - 1] || e;
        const headPt = this.getLocalCoords(lastEv);
        this.laserHoverPoint = { x: headPt.x, y: headPt.y };

        if (this.laserActive) {
          e.preventDefault();
          for (const ce of events) {
            const pt = this.getLocalCoords(ce);
            this.addLaserPoint(pt.x, pt.y, false);
          }
        } else {
          // 悬停移动时即时渲染明亮激光红点，不留拖尾也不隐藏光标导致“失踪”
          this.scheduleLaserRender();
        }
        return;
      }

      if (!this.isDrawing || e.pointerId !== this.activePointerId) return;
      e.preventDefault();

      const w = Math.max(1, this.cssWidth);
      const events = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];

      if (this.tempEraser) {
        for (const ce of events) {
          const pt = this.getLocalCoords(ce);
          this.eraseAt(pt.x, pt.y);
        }
        return;
      }

      if (!this.currentStroke) return;

      if (SHAPE_TOOLS.includes(this.currentStroke.kind)) {
        const pt = this.getLocalCoords(e);
        let nx = pt.x;
        let ny = pt.y;
        const x1 = this.currentStroke.x1 * w;
        const y1 = this.currentStroke.y1 * w;
        if (e.shiftKey) {
          if (this.currentStroke.kind === 'rect') {
            const side = Math.max(Math.abs(nx - x1), Math.abs(ny - y1));
            nx = x1 + (nx >= x1 ? side : -side);
            ny = y1 + (ny >= y1 ? side : -side);
          } else if (this.currentStroke.kind !== 'circle' && this.currentStroke.kind !== 'axes') {
            const snapped = snapEndpoint(x1, y1, nx, ny, 15);
            nx = snapped.x;
            ny = snapped.y;
          }
        }
        this.currentStroke.x2 = nx / w;
        this.currentStroke.y2 = ny / w;
        this.redrawActivePreview();
        return;
      }

      const pts = this.currentStroke.points;
      for (const ce of events) {
        const pt = this.getLocalCoords(ce);
        const last = pts[pts.length - 1];
        const dist = Math.hypot(pt.x - last.x * w, pt.y - last.y * w);
        if (dist < 0.9) continue;

        let p = 0.55;
        if (ce.pointerType === 'pen') {
          const rawP = ce.pressure > 0 ? ce.pressure : this.lastPressure;
          p = this.lastPressure * 0.62 + Math.max(0.14, Math.min(1, rawP)) * 0.38;
          this.lastPressure = p;
        }
        pts.push({ x: pt.x / w, y: pt.y / w, p });
      }
      this.redrawActivePreview();
    }

    handlePointerUp(e) {
      if (this.laserActive) {
        this.laserActive = false;
        try {
          if (this.activePointerId !== null) this.activeCanvas.releasePointerCapture(this.activePointerId);
        } catch (_) {}
        this.activePointerId = null;
        return;
      }

      if (!this.isDrawing || e.pointerId !== this.activePointerId) return;
      e.preventDefault();

      try {
        this.activeCanvas.releasePointerCapture(e.pointerId);
      } catch (_) {}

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
        return;
      }

      const committed = this.currentStroke;
      this.isDrawing = false;
      this.activePointerId = null;
      this.currentStroke = null;
      this.clearActiveLayer();

      if (committed) {
        // Ignore zero-length accidental shape clicks
        if (SHAPE_TOOLS.includes(committed.kind)) {
          const dist = Math.hypot((committed.x2 - committed.x1) * this.cssWidth, (committed.y2 - committed.y1) * this.cssWidth);
          if (dist < 4) return;
        }
        this.pushUndoSnapshot(this.boardData.strokes);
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
    }

    eraseAt(px, py) {
      const w = Math.max(1, this.cssWidth);
      const before = this.boardData.strokes.length;
      if (before === 0) return;
      const kept = this.boardData.strokes.filter(s => !hitTestStroke(s, px, py, w, 13));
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

      // Draw fading laser trail (skip connecting across separate drags via p1.isStart)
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

      // Draw bright glowing laser dot at live hover point (or fading trail head)
      const head = this.laserHoverPoint || (this.laserPoints.length > 0 ? this.laserPoints[this.laserPoints.length - 1] : null);
      if (head) {
        const headAlpha = this.laserHoverPoint ? 1 : Math.max(0, 1 - (now - head.t) / TTL);
        // Outer soft glow halo
        ctx.fillStyle = `rgba(255, 45, 85, ${(headAlpha * 0.28).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 13, 0, Math.PI * 2);
        ctx.fill();

        // Vivid red laser core
        ctx.fillStyle = `rgba(255, 36, 76, ${Math.min(1, headAlpha * 1.35).toFixed(3)})`;
        ctx.shadowColor = 'rgba(255, 45, 85, 0.95)';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 6, 0, Math.PI * 2);
        ctx.fill();

        // Bright white center pinpoint
        ctx.fillStyle = `rgba(255, 255, 255, ${headAlpha.toFixed(3)})`;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Keep animating only while there are fading trail points
      if (this.laserPoints.length > 0) {
        this.laserRaf = requestAnimationFrame(() => this.renderLaserFrame());
      }
    }

    destroy() {
      if (this.laserRaf) cancelAnimationFrame(this.laserRaf);
      if (this._resizeObserver) this._resizeObserver.disconnect();
      this.activeCanvas.removeEventListener('pointerdown', this._onPointerDown);
      this.activeCanvas.removeEventListener('pointermove', this._onPointerMove);
      this.activeCanvas.removeEventListener('pointerup', this._onPointerUp);
      this.activeCanvas.removeEventListener('pointercancel', this._onPointerUp);
      this.activeCanvas.removeEventListener('pointerleave', this._onPointerLeave);
      this.activeCanvas.removeEventListener('contextmenu', this._onContextMenu);
      this.staticCanvas.remove();
      this.activeCanvas.remove();
    }
  }

  window.SpotlightInk = {
    COLOR_META,
    WIDTH_PRESETS,
    SHAPE_TOOLS,
    InkSurface,
    createEmptyBoardData,
    ensureQuestionInkRecord,
    hasAnyInkForQuestion,
    resolveColor
  };
})();
