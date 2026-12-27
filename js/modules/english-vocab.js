// 题典网 · 英语高频词句核心模块 (js/modules/english-vocab.js)
// 网页端（桌面端）为「教师课堂版」：极简投影界面，去除个人刷词噪音，聚焦带读、释义、中文提示开关与出词；
// 手机端（移动端）为「学生版」：纯粹掌上背词体验，聚焦看词查义、收藏/掌握标记与单手切词。
(function () {
  if (window.EnglishVocabModule) return;

  const DEFAULT_APP_TITLE = '题典网 · 好题成典，组卷有方';
  const STORAGE_KEY = 'vocab-high-freq-v1';

  const IRR = {
    be: 'am|is|are|was|were|been|being',
    have: 'has|had|having',
    do: 'does|did|done|doing',
    go: 'goes|going|went|gone',
    say: 'said',
    get: 'got|gotten',
    make: 'made',
    know: 'knew|known',
    take: 'took|taken',
    see: 'saw|seen',
    come: 'came',
    give: 'gave|given',
    find: 'found',
    think: 'thought',
    tell: 'told',
    leave: 'left',
    feel: 'felt',
    bring: 'brought',
    begin: 'began|begun',
    keep: 'kept',
    hold: 'held',
    write: 'wrote|written',
    stand: 'stood',
    hear: 'heard',
    mean: 'meant',
    meet: 'met',
    run: 'ran',
    pay: 'paid',
    sit: 'sat',
    speak: 'spoke|spoken',
    grow: 'grew|grown',
    lose: 'lost',
    spend: 'spent',
    win: 'won',
    foot: 'feet',
    buy: 'bought',
    send: 'sent',
    build: 'built',
    fall: 'fell|fallen',
    drive: 'drove|driven',
    break: 'broke|broken',
    wear: 'wore|worn',
    teach: 'taught',
    sing: 'sang|sung',
    swim: 'swam|swum',
    draw: 'drew|drawn',
    choose: 'chose|chosen',
    lead: 'led',
    throw: 'threw|thrown',
    man: 'men',
    woman: 'women',
    child: 'children',
    i: 'me|my|mine|myself',
    he: 'him|his|himself',
    she: 'her|hers|herself',
    we: 'us|our|ours|ourselves',
    they: 'them|their|theirs',
    you: 'your|yours|yourself',
    it: 'its|itself',
    this: 'these',
    that: 'those',
    a: 'an',
    become: 'became'
  };

  const TOK = /[A-Za-z]+(?:['’][A-Za-z]+)*/g;
  const GL = /(\([^()]*[\u4e00-\u9fff][^()]*\))/;
  const FL_STUDENT = [['all', '全部'], ['star', '收藏'], ['todo', '未掌握'], ['done', '已掌握']];

  const POS_UNIT_SRC =
    '(?:modal\\s+v\\.|aux\\.\\s*v\\.|(?:n|v|vt|vi|adj|adv|prep|pron|conj|num|art|int|interj|aux|pl|abbr|det|excl|link)\\.)';
  const POS_COMPOUND_SRC = POS_UNIT_SRC + '(?:\\s*(?:/|&)\\s*' + POS_UNIT_SRC + ')*';
  const POS_LEAD_RE = new RegExp('^(' + POS_COMPOUND_SRC + ')\\s*(.*)$');
  const POS_CONT_RE = new RegExp('^([&/]\\s*' + POS_COMPOUND_SRC + ')\\s*(.*)$');
  const POS_SPLIT_RE = new RegExp('(\\s*(?:[;；/])\\s*)(' + POS_COMPOUND_SRC + ')\\s*', 'g');

  const SVG_SPEAKER =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
      '<path class="ev-wave-1" d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>' +
      '<path class="ev-wave-2" d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>' +
    '</svg>';

  const INK_SCOPE = 'en_vocab';
  const SVG_INK = {
    cursor: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M5 3l14 8.5-6.2 1.8L9.5 19.5 5 3z"/></svg>',
    pen: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M16.86 3.49a2.1 2.1 0 0 1 2.97 2.97L7.5 18.8 3 20l1.2-4.5L16.86 3.49z"/><path d="M14.5 5.85l3.65 3.65"/></svg>',
    highlighter: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M15.5 3.5l5 5-8.5 8.5-5-5 8.5-8.5z"/><path d="M7 12l-3.5 5.5 3 3L12 17"/><path d="M4 21h16" opacity="0.45"/></svg>',
    eraser: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M16.2 4.8l4 4a1.5 1.5 0 0 1 0 2.1L11.6 19.5H7.2l-3.4-3.4a1.5 1.5 0 0 1 0-2.1l10.3-9.2a1.5 1.5 0 0 1 2.1 0z"/><path d="M9.5 9.2l6.2 6.2M11.6 19.5h8.4"/></svg>',
    undo: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    redo: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg>',
    clear: '<svg class="sp-svg" viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7"/></svg>',
    close: '<svg class="sp-svg-sm" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
  };

  let initialized = false;
  let root = null;
  let W = [];
  let st = null;
  let shown = false;
  let FORM = {};
  let NT = 0;
  let vcache = {};
  let WORD_ID = {};
  let MEAN_CACHE = {};
  let availableVoices = [];
  let viewHistory = [];
  let viewHistoryIndex = -1;
  let tipT = null;
  let activeTipEl = null;
  let tt = null;
  let exampleClickTimer = null;
  let pendingExampleWord = null;
  let pendingExampleAt = 0;
  let exampleJumping = false;
  let tocEl = null;
  let speakingTarget = null;
  let speakFallbackTimer = null;
  let activeUtterance = null;
  let lastMobileMode = false;
  let inkSurface = null;
  let inkDockOpen = false;
  let inkStyleMenuOpen = false;
  let inkTool = 'cursor';
  let inkColorKey = 'red';
  let inkWidthIdx = 1;
  let inkPressureEnabled = true;
  let inkHydrateBound = false;

  const EXAMPLE_CLICK_DELAY = 280;

  const $ = (sel) => (root ? root.querySelector(sel) : null);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = (s) => s.replace(/\([^()]*[\u4e00-\u9fff][^()]*\)/g, '').replace(/\s+/g, ' ').trim();

  function isMobileStudent() {
    return Boolean(window.matchMedia && window.matchMedia('(max-width: 767px)').matches);
  }

  function isCoarsePointer() {
    return Boolean(
      isMobileStudent() ||
      (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches)
    );
  }

  function parenDepth(str) {
    let d = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '(' || ch === '（') d++;
      else if (ch === ')' || ch === '）') d = Math.max(0, d - 1);
    }
    return d;
  }

  function splitMeaningRows(it) {
    if (!it) return [];
    if (MEAN_CACHE[it.id]) return MEAN_CACHE[it.id];
    const out = [];
    (it.m || []).forEach((pair) => {
      let pos = String(pair[0] || '').trim();
      let text = String(pair[1] || '').trim();
      if (pos === '搭配') {
        out.push([pos, text]);
        return;
      }
      if (!pos) {
        const m0 = text.match(POS_LEAD_RE);
        if (m0) {
          pos = m0[1].trim();
          text = m0[2].trim();
        }
      } else if (pos === 'modal' && /^v\.\s*/.test(text)) {
        pos = 'modal v.';
        text = text.replace(/^v\.\s*/, '').trim();
      } else if (/^[&/]/.test(text)) {
        const m0 = text.match(POS_CONT_RE);
        if (m0) {
          pos = (pos + ' ' + m0[1]).replace(/\s+/g, ' ').trim();
          text = m0[2].trim();
        }
      }
      POS_SPLIT_RE.lastIndex = 0;
      let lastIdx = 0;
      let curPos = pos;
      let match;
      while ((match = POS_SPLIT_RE.exec(text)) !== null) {
        if (parenDepth(text.slice(0, match.index)) === 0) {
          const seg = text.slice(lastIdx, match.index).trim();
          if (seg) out.push([curPos, seg]);
          curPos = match[2].replace(/\s+/g, ' ').trim();
          lastIdx = match.index + match[0].length;
        }
      }
      const rem = text.slice(lastIdx).trim();
      if (rem || !out.length) out.push([curPos, rem]);
    });
    MEAN_CACHE[it.id] = out;
    return out;
  }

  function defaultRanges() {
    const n = W.length;
    const s1 = Math.ceil(n / 3);
    const s2 = Math.ceil((n * 2) / 3);
    return [[1, s1], [s1 + 1, s2], [s2 + 1, n]];
  }

  function isVocabActive() {
    if (!root || root.classList.contains('hidden')) return false;
    if (typeof window.isEnglishSubject === 'function' && !window.isEnglishSubject()) return false;
    if (typeof state !== 'undefined' && state.currentView !== 'vocab') return false;
    return true;
  }

  function hasBlockingGlobalOverlay() {
    const basket = document.getElementById('basketDrawer');
    if (basket && !basket.classList.contains('translate-x-full')) return true;
    const tour = document.getElementById('tourSpotlight');
    if (tour && tour.style.display === 'block') return true;
    const blockingIds = ['similarQuestionsModal', 'englishAutoPaperModal', 'imageLightboxModal', 'classroomSpotlightModal'];
    for (let i = 0; i < blockingIds.length; i++) {
      const el = document.getElementById(blockingIds[i]);
      if (el && !el.classList.contains('hidden')) return true;
    }
    return false;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function positionTip(el) {
    const tp = $('#evTip');
    if (!tp || !el || !el.isConnected) return;
    const r = el.getBoundingClientRect();
    const w = tp.offsetWidth;
    const h = tp.offsetHeight;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const left = Math.max(10, Math.min(vw - w - 10, r.left + r.width / 2 - w / 2));
    const preferTop = r.top - h - 8;
    const top = preferTop < 10 ? Math.min(vh - h - 10, r.bottom + 8) : preferTop;
    tp.style.left = Math.round(left) + 'px';
    tp.style.top = Math.round(top) + 'px';
  }

  function showTip(el, ms) {
    const tp = $('#evTip');
    if (!tp || !el || !el.dataset.tip) return;
    if (activeTipEl && activeTipEl !== el) {
      activeTipEl.classList.remove('is-tip-active');
    }
    activeTipEl = el;
    el.classList.add('is-tip-active');

    tp.textContent = el.dataset.tip;
    tp.classList.add('on');
    positionTip(el);
    clearTimeout(tipT);
    if (ms) tipT = setTimeout(hideTip, ms);
  }

  function hideTip() {
    const tp = $('#evTip');
    if (tp) tp.classList.remove('on');
    if (activeTipEl) {
      activeTipEl.classList.remove('is-tip-active');
      activeTipEl = null;
    }
    clearTimeout(tipT);
  }

  function toast(msg) {
    const t = $('#evToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('on'), 1400);
  }

  function activeFilter() {
    return isMobileStudent() ? st.filter : 'all';
  }

  function pass(w) {
    const f = activeFilter();
    return (
      f === 'all' ||
      (f === 'star' && st.star[w.id]) ||
      (f === 'todo' && !st.done[w.id]) ||
      (f === 'done' && st.done[w.id])
    );
  }

  function list() {
    return W.filter(pass);
  }

  function variants(b) {
    const a = [b];
    if (b.length >= 3) {
      ['s', 'es', 'ed', 'd', 'ing', 'er', 'ers', 'est', 'ly'].forEach((x) => a.push(b + x));
      if (/e$/.test(b)) ['ing', 'ed', 'er', 'ers', 'est'].forEach((x) => a.push(b.slice(0, -1) + x));
      if (/[^aeiou]y$/.test(b)) ['ies', 'ied', 'ier', 'iest', 'ily'].forEach((x) => a.push(b.slice(0, -1) + x));
      if (/[^aeiou][aeiou][^aeiouwxy]$/.test(b)) {
        ['ing', 'ed', 'er', 'ers', 'est', 'y'].forEach((x) => a.push(b + b.slice(-1) + x));
      }
    }
    if (IRR[b]) a.push(...IRR[b].split('|'));
    return a;
  }

  const baseOf = (w) => w.split(/[\s\/]/)[0].toLowerCase().replace(/[^a-z'’-]/g, '');
  const vset = (w) => vcache[w] || (vcache[w] = new Set(variants(baseOf(w))));

  function buildIndexes() {
    FORM = {};
    NT = 0;
    vcache = {};
    WORD_ID = {};
    MEAN_CACHE = {};
    W.forEach((o, i) => {
      if (!o.id) o.id = i + 1;
    });
    W.forEach((o) => {
      if (/n['’]t/i.test(o.w)) {
        NT = o.id;
        return;
      }
      const b = baseOf(o.w);
      if (/^[a-z]+$/.test(b)) {
        variants(b).forEach((v) => {
          if (!(v in FORM)) FORM[v] = o.id;
        });
      }
    });
    W.forEach((o) => {
      const b = baseOf(o.w);
      if (/^[a-z]+$/.test(b)) FORM[b] = o.id;
      const key = b.replace(/[^a-z]/g, '');
      if (key && !WORD_ID[key]) WORD_ID[key] = o.id;
    });
  }

  function wordIdOf(tok) {
    const lo = tok.toLowerCase();
    let id = FORM[lo];
    if (id === undefined) {
      const key = lo.replace(/[^a-z]/g, '');
      id = WORD_ID[key];
    }
    if (id === undefined && /['’]/.test(lo)) {
      if (/n['’]t$/.test(lo)) {
        let s = lo.slice(0, -3);
        if (s === 'ca') s = 'can';
        else if (s === 'wo') s = 'will';
        id = FORM[s];
      } else {
        id = FORM[lo.split(/['’]/)[0]];
      }
    }
    return id === undefined ? null : id;
  }

  function tipOf(tok) {
    const lo = tok.toLowerCase();
    let id = FORM[lo];
    let base = lo;
    if (id === undefined && /['’]/.test(lo)) {
      if (/n['’]t$/.test(lo)) {
        let s = lo.slice(0, -3);
        if (s === 'ca') s = 'can';
        else if (s === 'wo') s = 'will';
        const a = FORM[s];
        if (a === undefined) return null;
        return W[a - 1].w + ' ' + a + (NT ? " · n't " + NT : '');
      }
      base = lo.split(/['’]/)[0];
      id = FORM[base];
    }
    if (id === undefined) return null;
    return W[id - 1].w.toLowerCase() === base ? String(id) : id + ' · ' + W[id - 1].w;
  }

  function hl(s, word) {
    const set = vset(word);
    const nt = /n['’]t/i.test(word);
    const parts = s.split(GL);
    return parts
      .map((p, i) => {
        if (i % 2) return '<span class="ev-g">' + esc(p) + '</span>';
        const toks = [...p.matchAll(TOK)];
        const glossNext = i + 1 < parts.length;
        let out = '';
        let last = 0;
        toks.forEach((m, k) => {
          const tok = m[0];
          const lo = tok.toLowerCase();
          out += esc(p.slice(last, m.index));
          last = m.index + tok.length;
          const glossed = glossNext && k === toks.length - 1 && !p.slice(last).trim();
          const tip = glossed ? null : tipOf(tok);
          const wordId = wordIdOf(tok);
          let h = esc(tok);
          let isTargetWord = false;
          if (nt && /n['’]t$/.test(lo)) {
            const cut = tok.length - 3;
            h = esc(tok.slice(0, cut)) + '<mark>' + esc(tok.slice(cut)) + '</mark>';
            isTargetWord = true;
          } else if (set.has(lo) || set.has(lo.split(/['’]/)[0])) {
            h = '<mark>' + h + '</mark>';
            isTargetWord = true;
          }
          const cls = tip ? (isTargetWord ? 'ev-wordToken ev-t is-self' : 'ev-wordToken ev-t') : 'ev-wordToken';
          h =
            '<span class="' +
            cls +
            '"' +
            (wordId ? ' data-word-id="' + wordId + '"' : '') +
            (tip ? ' data-tip="' + esc(tip) + '"' : '') +
            '>' +
            h +
            '</span>';
          out += h;
        });
        return out + esc(p.slice(last));
      })
      .join('');
  }

  function findSamanthaVoice(voices) {
    if (!Array.isArray(voices) || !voices.length) return null;
    return (
      voices.find((v) => v.name === 'Samantha') ||
      voices.find((v) => /^samantha\b/i.test(v.name)) ||
      voices.find((v) => /samantha/i.test(v.name)) ||
      null
    );
  }

  function loadVoices() {
    if (!('speechSynthesis' in window) || !root) return;
    availableVoices = speechSynthesis.getVoices().filter((v) => /^en(-|_)/i.test(v.lang));
    const sel = $('#evOVoice');
    if (!sel) return;
    sel.innerHTML =
      '<option value="">系统默认英语语音</option>' +
      availableVoices
        .map((v) => '<option value="' + esc(v.name) + '">' + esc(v.name) + '（' + esc(v.lang) + '）</option>')
        .join('');
    if (!availableVoices.length) return;
    const current = st.voiceName;
    const matchedCurrent = current ? availableVoices.find((v) => v.name === current) : null;
    if (matchedCurrent) {
      sel.value = matchedCurrent.name;
      return;
    }
    if (!st.voiceExplicitDefault) {
      const samantha = findSamanthaVoice(availableVoices);
      if (samantha) {
        st.voiceName = samantha.name;
        sel.value = samantha.name;
        save();
        return;
      }
    }
    sel.value = '';
  }

  function setSpeakingUi(target) {
    speakingTarget = target || null;
    clearTimeout(speakFallbackTimer);
    if (!root) return;
    root.querySelectorAll('.is-speaking').forEach((el) => el.classList.remove('is-speaking'));
    if (!speakingTarget) return;
    if (speakingTarget === 'word') {
      $('#evCard .ev-hd')?.classList.add('is-speaking');
    } else if (speakingTarget.startsWith('ex-')) {
      const idx = speakingTarget.slice(3);
      const li = $('#evCard ol.ev-ex li[data-i="' + idx + '"]');
      if (li) li.classList.add('is-speaking');
    }
  }

  function speak(t, targetKey, retryWithoutVoice) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      return toast('此浏览器不支持朗读');
    }
    const synth = window.speechSynthesis;
    try {
      if (synth.speaking || synth.pending) synth.cancel();
      if (synth.paused) synth.resume();
    } catch (e) {}
    if (!availableVoices.length) {
      try {
        availableVoices = synth.getVoices().filter((v) => /^en(-|_)/i.test(v.lang));
      } catch (e) {}
    }
    const u = new SpeechSynthesisUtterance(t);
    const rate = Number(st.voiceRate);
    const vol = Number(st.voiceVolume);
    const pitch = Number(st.voicePitch);
    u.rate = Number.isFinite(rate) ? Math.max(0.3, Math.min(2, rate)) : 0.9;
    u.volume = Number.isFinite(vol) ? Math.max(0, Math.min(1, vol)) : 1;
    u.pitch = Number.isFinite(pitch) ? Math.max(0.5, Math.min(2, pitch)) : 1;
    const voice = retryWithoutVoice
      ? null
      : (availableVoices.find((v) => v.name === st.voiceName) ||
         (!st.voiceExplicitDefault ? findSamanthaVoice(availableVoices) : null));
    if (voice) {
      u.voice = voice;
      u.lang = (voice.lang || 'en-US').replace('_', '-');
    } else {
      u.lang = 'en-US';
    }
    activeUtterance = u;
    setSpeakingUi(targetKey || null);
    const clearSpeak = () => {
      if (activeUtterance === u) activeUtterance = null;
      if (speakingTarget === (targetKey || null)) setSpeakingUi(null);
    };
    u.onend = clearSpeak;
    u.onerror = () => {
      if (!retryWithoutVoice && voice) {
        speak(t, targetKey, true);
        return;
      }
      clearSpeak();
    };
    const estMs = Math.max(1600, Math.min(30000, (t.length * 95) / Math.max(0.3, u.rate)));
    speakFallbackTimer = setTimeout(clearSpeak, estMs);
    try {
      synth.speak(u);
      if (synth.paused) synth.resume();
    } catch (e) {
      clearSpeak();
    }
  }

  const cur = () => W[st.cur - 1];
  const speakWord = () => {
    const it = cur();
    if (it) speak(it.w.replace(/\/.*/, ''), 'word');
  };

  function isDarkTheme() {
    if (st && st.theme === 'dark') return true;
    if (st && st.theme === 'light') return false;
    return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function getInkColorMeta() {
    return (window.SpotlightInk && Array.isArray(window.SpotlightInk.COLOR_META))
      ? window.SpotlightInk.COLOR_META
      : [
          { key: 'primary', label: '主墨色 (1)', lightHex: '#1D1D1F', darkHex: '#F5F5F7' },
          { key: 'red', label: '批注红 (2)', lightHex: '#E11D48', darkHex: '#FF5C77' },
          { key: 'blue', label: '演算蓝 (3)', lightHex: '#0071E3', darkHex: '#64D2FF' },
          { key: 'green', label: '重点绿 (4)', lightHex: '#15803D', darkHex: '#4ADE80' },
          { key: 'orange', label: '辅助橙 (5)', lightHex: '#EA580C', darkHex: '#FBBF24' }
        ];
  }

  function getInkWidthPresets() {
    return (window.SpotlightInk && Array.isArray(window.SpotlightInk.WIDTH_PRESETS))
      ? window.SpotlightInk.WIDTH_PRESETS
      : [
          { id: 'thin', label: '细', width: 2.2 },
          { id: 'medium', label: '中', width: 3.8 },
          { id: 'thick', label: '粗', width: 6.4 }
        ];
  }

  function getInkColorHex(key) {
    const dark = isDarkTheme();
    const isHl = inkTool === 'highlighter';
    if (window.SpotlightInk && typeof window.SpotlightInk.resolveColor === 'function') {
      return window.SpotlightInk.resolveColor(key, dark ? 'dark' : 'light', isHl);
    }
    const meta = getInkColorMeta().find((c) => c.key === key) || getInkColorMeta()[1];
    return dark ? meta.darkHex : meta.lightHex;
  }

  function getInkConfig() {
    const widths = getInkWidthPresets();
    const preset = widths[inkWidthIdx] || widths[1] || { width: 3.8 };
    return {
      tool: inkTool,
      colorKey: inkColorKey,
      width: preset.width,
      pressureEnabled: inkPressureEnabled,
      theme: isDarkTheme() ? 'dark' : 'light',
      pattern: 'blank',
      eraserMode: 'stroke',
      eraserSizeIdx: 1,
      holdToShape: false,
      snapToGrid: false,
      spacePanning: false
    };
  }

  function destroyInkSurface() {
    if (inkSurface) {
      try {
        inkSurface.destroy();
      } catch (e) {}
      inkSurface = null;
    }
  }

  function syncInkToolbarUi() {
    if (!root) return;
    const dark = isDarkTheme();
    root.classList.toggle('ev-ink-drawing', inkTool !== 'cursor');
    const btnInk = $('#evBtnInk');
    if (btnInk) {
      btnInk.classList.toggle('is-active', inkDockOpen);
      btnInk.setAttribute('aria-pressed', String(inkDockOpen));
    }
    const dock = $('#evInkDock');
    if (!dock) return;
    dock.hidden = !inkDockOpen;
    dock.classList.toggle('ev-ink-dark', dark);
    dock.classList.toggle('ev-ink-light', !dark);

    dock.querySelectorAll('[data-ev-ink-tool]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.evInkTool === inkTool);
    });

    const styleBtn = $('#evInkStyleBtn');
    const stylePop = $('#evInkStylePopover');
    const previewDot = $('#evInkPreviewDot');
    if (styleBtn) styleBtn.classList.toggle('is-open', inkStyleMenuOpen);
    if (stylePop) stylePop.hidden = !inkStyleMenuOpen;
    if (previewDot) {
      const dotPx = [8, 11, 14][inkWidthIdx] || 11;
      previewDot.style.width = dotPx + 'px';
      previewDot.style.height = dotPx + 'px';
      previewDot.style.backgroundColor = getInkColorHex(inkColorKey);
    }

    const colors = getInkColorMeta();
    dock.querySelectorAll('[data-ev-ink-color]').forEach((dot) => {
      const key = dot.dataset.evInkColor;
      dot.style.backgroundColor = getInkColorHex(key);
      dot.classList.toggle('is-active', key === inkColorKey);
    });
    dock.querySelectorAll('[data-ev-ink-width]').forEach((pill) => {
      pill.classList.toggle('is-active', Number(pill.dataset.evInkWidth) === inkWidthIdx);
    });
    const pressBtn = $('#evInkPressureBtn');
    if (pressBtn) pressBtn.classList.toggle('is-on', inkPressureEnabled);
    if (inkSurface) inkSurface.syncPointerInteraction();

    const bd = inkSurface && inkSurface.boardData;
    const undoBtn = $('#evInkUndo');
    const redoBtn = $('#evInkRedo');
    const clearBtn = $('#evInkClear');
    if (undoBtn) undoBtn.disabled = !(bd && bd.undoStack && bd.undoStack.length > 0);
    if (redoBtn) redoBtn.disabled = !(bd && bd.redoStack && bd.redoStack.length > 0);
    if (clearBtn) clearBtn.disabled = !(bd && bd.strokes && bd.strokes.length > 0);
  }

  function setInkTool(nextTool) {
    inkTool = nextTool || 'cursor';
    if (inkTool !== 'cursor') hideTip();
    if (inkSurface) inkSurface.syncPointerInteraction();
    syncInkToolbarUi();
  }

  function toggleInkDock(force) {
    const next = typeof force === 'boolean' ? force : !inkDockOpen;
    inkDockOpen = next;
    inkStyleMenuOpen = false;
    if (inkDockOpen) {
      if (inkTool === 'cursor') inkTool = 'pen';
      hideTip();
    } else {
      inkTool = 'cursor';
    }
    if (inkSurface) inkSurface.syncPointerInteraction();
    syncInkToolbarUi();
  }

  function mountInkSurface(it) {
    destroyInkSurface();
    if (!it || !root || !window.SpotlightInk || !window.SpotlightInk.InkSurface) {
      syncInkToolbarUi();
      return;
    }
    const card = $('#evCard');
    if (!card) return;
    const wordKey = 'vocab_' + it.id;
    const rec = window.SpotlightInk.ensureQuestionInkRecord(wordKey, INK_SCOPE);
    if (!rec || !rec.stem) return;
    inkSurface = new window.SpotlightInk.InkSurface(card, {
      mode: 'anchored',
      boardData: rec.stem,
      getConfig: getInkConfig,
      autoPenOnStylus: false,
      onMutated: () => {
        if (window.SpotlightInk && typeof window.SpotlightInk.scheduleSave === 'function') {
          window.SpotlightInk.scheduleSave(window.SpotlightInk.makeBoardKey(wordKey, INK_SCOPE));
        }
        syncInkToolbarUi();
      }
    });
    if (!inkHydrateBound && typeof window.SpotlightInk.onHydrated === 'function') {
      inkHydrateBound = true;
      window.SpotlightInk.onHydrated(() => {
        if (inkSurface) inkSurface.redrawStatic();
        syncInkToolbarUi();
      });
    }
    syncInkToolbarUi();
  }

  function applyTheme() {
    if (!root) return;
    if (st.theme === 'auto') root.removeAttribute('data-vocab-theme');
    else root.setAttribute('data-vocab-theme', st.theme);
    if (inkSurface) {
      inkSurface.syncPointerInteraction();
      inkSurface.redrawStatic();
    }
    syncInkToolbarUi();
  }

  function syncUrlHashSilently(id) {
    if (!isVocabActive()) return;
    const nextHash = '#/en/vocab/' + id;
    if (window.location.hash === nextHash) return;
    try {
      window.history.replaceState(null, '', nextHash);
    } catch (e) {}
  }

  function updToc() {
    if (!tocEl || !root) return;
    const student = isMobileStudent();
    const qInput = $('#evQ');
    const q = qInput ? qInput.value.trim().toLowerCase() : '';
    const qTokens = q ? q.split(/\s+/).filter(Boolean) : [];
    let n = 0;
    const btns = tocEl.querySelectorAll('button');
    btns.forEach((b, i) => {
      const w = W[i];
      const hay = qTokens.length ? (w.w + ' ' + w.m.map((s) => s[1]).join(' ')).toLowerCase() : '';
      const ok =
        pass(w) &&
        (!qTokens.length ||
          (qTokens.length === 1 && /^\d+$/.test(qTokens[0]) && (String(w.id) === qTokens[0] || String(w.id).startsWith(qTokens[0]))) ||
          qTokens.every((tok) => hay.includes(tok)));
      b.hidden = !ok;
      if (ok) n++;
      b.classList.toggle('cur', w.id === st.cur);
      b.classList.toggle('d', student && !!st.done[w.id]);
      b.lastChild.textContent = student ? (st.star[w.id] ? '★' : '') + (st.done[w.id] ? '✓' : '') : '';
    });
    const noneEl = tocEl.querySelector('.ev-none');
    if (noneEl) noneEl.hidden = n > 0;

    const chipsEl = $('#evChips');
    if (chipsEl) {
      if (!student) {
        chipsEl.innerHTML = '';
      } else {
        const starCount = Object.keys(st.star).length;
        const doneCount = Object.keys(st.done).length;
        const cnt = {
          all: W.length,
          star: starCount,
          done: doneCount,
          todo: W.length - doneCount
        };
        chipsEl.innerHTML = FL_STUDENT.map(
          (f) =>
            '<button type="button" data-f="' +
            f[0] +
            '" class="' +
            (st.filter === f[0] ? 'on' : '') +
            '">' +
            f[1] +
            ' ' +
            cnt[f[0]] +
            '</button>'
        ).join('');
      }
    }
  }

  function render() {
    if (!root || !W.length) return;
    hideTip();
    const it = cur();
    if (!it) return;
    const student = isMobileStudent();
    lastMobileMode = student;
    root.dataset.evEdition = student ? 'student' : 'teacher';

    const L = list();
    const k = L.findIndex((x) => x.id === it.id);
    const meanRows = splitMeaningRows(it);
    const isStar = !!st.star[it.id];
    const isDone = !!st.done[it.id];

    const btnGlossTop = $('#evBtnGloss');
    if (btnGlossTop) {
      btnGlossTop.textContent = st.nog ? '显示提示' : '隐藏提示';
      btnGlossTop.classList.toggle('is-active', st.nog);
    }

    destroyInkSurface();
    const card = $('#evCard');
    if (card) {
      const studentTopHtml = student
        ? '<div class="ev-student-bar">' +
            '<span class="ev-rank-badge">#' + it.id + '</span>' +
            '<div class="ev-acts">' +
              '<button type="button" class="ev-act-quick ev-act-star' + (isStar ? ' on' : '') + '" data-a="star" aria-pressed="' + isStar + '" aria-label="收藏">' +
                '<svg viewBox="0 0 24 24" fill="' + (isStar ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' +
              '</button>' +
              '<button type="button" class="ev-act-quick ev-act-done' + (isDone ? ' on' : '') + '" data-a="done" aria-pressed="' + isDone + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>' +
                '<span>' + (isDone ? '已掌握' : '掌握') + '</span>' +
              '</button>' +
            '</div>' +
          '</div>'
        : '';

      card.innerHTML =
        studentTopHtml +
        '<div class="ev-hd' + (speakingTarget === 'word' ? ' is-speaking' : '') + '">' +
          '<h1 class="ev-w" data-a="say" role="button" tabindex="0">' + esc(it.w) + '</h1>' +
          '<button type="button" class="ev-ph-btn" data-a="say" aria-label="朗读 ' + esc(it.w) + '">' +
            '<span class="ev-ph">' + esc(it.p) + '</span>' +
            '<span class="ev-say-ico">' + SVG_SPEAKER + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="ev-ans">' +
        (shown
          ? '<ul class="ev-mean" data-a="ans" role="button" tabindex="0" aria-expanded="true">' +
            meanRows
              .map(
                (s) =>
                  '<li' + (s[0] === '搭配' ? ' class="is-colloc"' : '') + '>' +
                    '<b>' + esc(s[0]) + '</b>' +
                    '<span>' + esc(s[1]) + '</span>' +
                  '</li>'
              )
              .join('') +
            '</ul>'
          : '<button type="button" class="ev-ansbtn" data-a="ans" aria-expanded="false">查看中文</button>') +
        '</div>' +
        '<ol class="ev-ex">' +
        it.e
          .map(
            (e, i) =>
              '<li data-i="' + i + '"' + (speakingTarget === 'ex-' + i ? ' class="is-speaking"' : '') + '>' +
                '<i>' + (i + 1) + '</i>' +
                '<span class="ev-ex-body">' + hl(e, it.w) + '</span>' +
                (student
                  ? '<button type="button" class="ev-ex-say" data-say-ex="' + i + '" aria-label="朗读例句 ' + (i + 1) + '">' + SVG_SPEAKER + '</button>'
                  : '') +
              '</li>'
          )
          .join('') +
        '</ol>';
      mountInkSurface(it);
    }

    const posN = $('#evPosN');
    const posT = $('#evPosT');
    const bar = $('#evBar');
    if (posN) posN.textContent = it.id;
    if (posT) {
      const filterInfo = student && st.filter !== 'all' && k >= 0 ? '　（' + (k + 1) + '/' + L.length + '）' : '';
      posT.textContent = ' / ' + W.length + filterInfo;
    }
    if (bar) bar.style.width = (it.id / W.length) * 100 + '%';
    if (isVocabActive()) {
      document.title = it.w + ' · 高频词句 · 题典网';
    }
    root.classList.toggle('ev-nog', st.nog);
    updToc();
  }

  function recordView(id) {
    if (viewHistoryIndex < 0) {
      viewHistory = [id];
      viewHistoryIndex = 0;
      return;
    }
    if (viewHistory[viewHistoryIndex] === id) return;
    viewHistory = viewHistory.slice(0, viewHistoryIndex + 1);
    viewHistory.push(id);
    viewHistoryIndex = viewHistory.length - 1;
  }

  function showWord(id, say) {
    st.cur = id;
    shown = st.showAns;
    setSpeakingUi(null);
    save();
    syncUrlHashSilently(id);
    render();
    const mn = $('#evMain');
    if (mn) mn.scrollTop = 0;
    if (say && st.auto && isVocabActive()) speakWord();
  }

  function go(id, say) {
    if (!W.length) return;
    id = Math.max(1, Math.min(W.length, id | 0));
    if (viewHistoryIndex < 0) recordView(st.cur);
    if (id !== st.cur) recordView(id);
    showWord(id, say);
  }

  function previousViewed() {
    if (viewHistoryIndex > 0) {
      viewHistoryIndex--;
      showWord(viewHistory[viewHistoryIndex], true);
      return;
    }
    if (st.cur > 1) {
      step(-1);
      return;
    }
    toast('已是第一个单词');
  }

  function step(d) {
    const L = list();
    if (!L.length) return toast('当前筛选下没有单词');
    if (!isMobileStudent() && st.shuf && d > 0) return rand();
    let i = L.findIndex((x) => x.id === st.cur);
    if (i < 0) {
      const j = d > 0 ? L.findIndex((x) => x.id > st.cur) : L.map((x) => x.id).reverse().findIndex((x) => x < st.cur);
      i = j < 0 ? (d > 0 ? 0 : L.length - 1) : d > 0 ? j : L.length - 1 - j;
    } else {
      i += d;
      if (i >= L.length) {
        i = 0;
        toast('已到末尾，回到开头');
      } else if (i < 0) {
        i = L.length - 1;
        toast('已到开头，跳到末尾');
      }
    }
    go(L[i].id, true);
  }

  function rand() {
    const base = list().filter((x) => x.id !== st.cur);
    if (isMobileStudent()) {
      if (!base.length) return toast('当前筛选下没有其他单词');
      go(base[Math.floor(Math.random() * base.length)].id, true);
      return;
    }
    const pools = st.ranges.map(([a, b]) => base.filter((x) => x.id >= a && x.id <= b)).filter((x) => x.length);
    if (!pools.length) return toast('当前随机范围内没有其他单词');
    const pool = pools[Math.floor(Math.random() * pools.length)];
    go(pool[Math.floor(Math.random() * pool.length)].id, true);
  }

  function toggle(map) {
    const id = st.cur;
    if (map[id]) delete map[id];
    else map[id] = 1;
    save();
    render();
  }

  function toggleGloss() {
    st.nog = !st.nog;
    const nogEl = $('#evONog');
    if (nogEl) nogEl.checked = st.nog;
    save();
    render();
  }

  function openDrawer(on) {
    const drawer = $('#evDrawer');
    const sheet = $('#evSheet');
    const mask = $('#evMask');
    if (!drawer || !mask) return;
    hideTip();
    drawer.classList.toggle('on', on);
    mask.classList.toggle('on', on || (sheet && sheet.classList.contains('on')));
    if (on && tocEl) {
      const c = tocEl.querySelector('.cur');
      if (c) c.scrollIntoView({ block: 'center' });
    }
  }

  function openSheet(on) {
    const sheet = $('#evSheet');
    const drawer = $('#evDrawer');
    const mask = $('#evMask');
    if (!sheet || !mask) return;
    hideTip();
    sheet.classList.toggle('on', on);
    sheet.setAttribute('aria-hidden', String(!on));
    mask.classList.toggle('on', on || (drawer && drawer.classList.contains('on')));
  }

  function openJumpPrompt() {
    const raw = window.prompt('输入序号（1 - ' + W.length + '）或英文单词：', String(st.cur));
    if (raw === null) return;
    const val = raw.trim();
    if (!val) return;
    if (/^\d+$/.test(val)) {
      const n = parseInt(val, 10);
      if (n >= 1 && n <= W.length) {
        go(n, true);
      } else {
        toast('请输入 1 至 ' + W.length + ' 之间的序号');
      }
      return;
    }
    const lo = val.toLowerCase();
    const exact = W.find((x) => x.w.toLowerCase() === lo);
    const id = exact ? exact.id : wordIdOf(val);
    if (id && W[id - 1]) {
      go(id, true);
    } else {
      openDrawer(true);
      const qEl = $('#evQ');
      if (qEl) {
        qEl.value = val;
        updToc();
        qEl.focus();
      }
    }
  }

  function closeAll() {
    const drawer = $('#evDrawer');
    const sheet = $('#evSheet');
    const mask = $('#evMask');
    if (drawer) drawer.classList.remove('on');
    if (sheet) {
      sheet.classList.remove('on');
      sheet.setAttribute('aria-hidden', 'true');
    }
    if (mask) mask.classList.remove('on');
  }

  function jumpToWordWithAnim(id, el) {
    if (!(id > 0 && W[id - 1])) return;
    if (id === st.cur) {
      toast('当前已经是该单词');
      return;
    }
    if (exampleJumping) return;
    hideTip();

    const card = $('#evCard');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !card) {
      go(id, false);
      return;
    }

    exampleJumping = true;
    if (el) el.classList.add('jump-target');
    card.classList.remove('jump-in', 'jump-out');
    card.classList.add('jump-pending');

    window.setTimeout(() => {
      card.classList.add('jump-out');
      window.setTimeout(() => {
        card.classList.remove('jump-pending', 'jump-out');
        go(id, false);
        card.classList.remove('jump-in');
        void card.offsetWidth;
        card.classList.add('jump-in');
        window.setTimeout(() => {
          card.classList.remove('jump-in');
          exampleJumping = false;
        }, 200);
      }, 100);
    }, 55);
  }

  function jumpFromExampleWord(el) {
    const id = Number(el && el.dataset.wordId);
    if (!(id > 0 && W[id - 1])) {
      const word = el && el.textContent.trim();
      toast(word ? '词库暂未收录：' + word : '词库中没有对应词条');
      return;
    }
    jumpToWordWithAnim(id, el);
  }

  function mountDom() {
    root.innerHTML =
      '<div id="evBar"></div>' +
      '<div class="ev-topbar">' +
        '<div class="ev-topbar-left">' +
          '<button id="evBtnToc" type="button" aria-label="打开目录">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="16" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>' +
            '<span>目录</span>' +
          '</button>' +
        '</div>' +
        '<div class="ev-topbar-right">' +
          '<button id="evBtnInk" type="button" aria-label="手写批注" aria-pressed="false" title="开启/关闭手写批注">' + SVG_INK.pen + '<span>手写</span></button>' +
          '<button id="evBtnGloss" type="button" class="ev-only-teacher" aria-label="切换例句中文提示">隐藏提示</button>' +
          '<button id="evBtnRand" type="button" class="ev-only-teacher" aria-label="随机抽词">随机抽词</button>' +
          '<button id="evBtnExitFs" type="button" aria-label="退出全屏">退出全屏</button>' +
          '<button id="evBtnSet" type="button" aria-label="设置">设置</button>' +
        '</div>' +
      '</div>' +
      '<div id="evMain">' +
        '<button id="evPrev" type="button" class="ev-arr" aria-label="上一个">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>' +
        '</button>' +
        '<article id="evCard" aria-live="polite"></article>' +
        '<div id="evPosBar">' +
          '<button id="evMobilePrev" type="button" class="ev-pos-nav" aria-label="上一词">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>' +
            '<span>上一词</span>' +
          '</button>' +
          '<button id="evPos" type="button" aria-label="词频位置"><b id="evPosN"></b><span id="evPosT"></span></button>' +
          '<button id="evMobileNext" type="button" class="ev-pos-nav is-primary" aria-label="下一词">' +
            '<span>下一词</span>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>' +
          '</button>' +
        '</div>' +
        '<button id="evNext" type="button" class="ev-arr" aria-label="下一个">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>' +
        '</button>' +
      '</div>' +
      '<div id="evInkDock" class="ev-ink-dock" hidden role="toolbar" aria-label="手写工具栏">' +
        '<button type="button" class="ev-ink-icon-btn" data-ev-ink-tool="cursor" title="指针模式 (V)：点击朗读与查词">' + SVG_INK.cursor + '</button>' +
        '<span class="ev-ink-sep"></span>' +
        '<button type="button" class="ev-ink-icon-btn" data-ev-ink-tool="pen" title="书写笔 (P)：再次点击调色与粗细，按住 Shift 拉直线">' + SVG_INK.pen + '</button>' +
        '<button type="button" class="ev-ink-icon-btn" data-ev-ink-tool="highlighter" title="荧光笔：半透明标出重点词句">' + SVG_INK.highlighter + '</button>' +
        '<button type="button" class="ev-ink-icon-btn" data-ev-ink-tool="eraser" title="橡皮擦 (E)：整笔擦除">' + SVG_INK.eraser + '</button>' +
        '<span class="ev-ink-sep"></span>' +
        '<div class="ev-ink-style-wrap">' +
          '<button type="button" id="evInkStyleBtn" class="ev-ink-swatch-btn" title="笔触颜色 (1~5) 与粗细">' +
            '<span id="evInkPreviewDot" class="ev-ink-preview-dot"></span>' +
          '</button>' +
          '<div id="evInkStylePopover" class="ev-ink-popover" hidden>' +
            '<div class="ev-ink-pop-sec">' +
              '<div class="ev-ink-pop-label">墨水颜色（快捷键 1–5）</div>' +
              '<div class="ev-ink-colors">' +
                getInkColorMeta().map((c) => '<button type="button" class="ev-ink-color-dot" data-ev-ink-color="' + c.key + '" title="' + esc(c.label) + '"></button>').join('') +
              '</div>' +
            '</div>' +
            '<div class="ev-ink-pop-sec ev-ink-pop-div">' +
              '<div class="ev-ink-pop-label">笔触粗细</div>' +
              '<div class="ev-ink-widths">' +
                getInkWidthPresets().map((w, idx) => '<button type="button" class="ev-ink-width-pill" data-ev-ink-width="' + idx + '"><span class="ev-ink-width-dot" style="width:' + (4 + idx * 3) + 'px;height:' + (4 + idx * 3) + 'px;"></span><span>' + esc(w.label) + '</span></button>').join('') +
              '</div>' +
            '</div>' +
            '<div class="ev-ink-pop-sec ev-ink-pop-div">' +
              '<button type="button" id="evInkPressureBtn" class="ev-ink-switch-row"><span>数位板压感笔锋</span><span class="ev-ink-switch"></span></button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<span class="ev-ink-sep"></span>' +
        '<button type="button" id="evInkUndo" class="ev-ink-icon-btn" title="撤销 (Ctrl/Cmd + Z)">' + SVG_INK.undo + '</button>' +
        '<button type="button" id="evInkRedo" class="ev-ink-icon-btn" title="重做 (Ctrl/Cmd + Shift + Z)">' + SVG_INK.redo + '</button>' +
        '<button type="button" id="evInkClear" class="ev-ink-icon-btn is-danger" title="清空当前词卡手写（可 Ctrl+Z 撤回）">' + SVG_INK.clear + '</button>' +
        '<span class="ev-ink-sep"></span>' +
        '<button type="button" id="evInkClose" class="ev-ink-icon-btn" title="收起手写栏 (Esc)">' + SVG_INK.close + '</button>' +
      '</div>' +
      '<div id="evMask"></div>' +
      '<aside id="evDrawer" aria-label="目录">' +
        '<div class="ev-dh">' +
          '<input id="evQ" type="search" placeholder="搜索单词、释义或序号" autocomplete="off">' +
          '<div class="ev-chips ev-only-student" id="evChips"></div>' +
        '</div>' +
        '<div id="evToc"></div>' +
      '</aside>' +
      '<div id="evSheet" role="dialog" aria-label="设置" aria-modal="true" aria-hidden="true">' +
        '<div class="ev-sheetHead"><h2>设置</h2><button id="evCloseSheet" type="button" aria-label="关闭设置">×</button></div>' +
        '<label class="ev-row">隐藏例句中的中文提示<input type="checkbox" id="evONog"></label>' +
        '<label class="ev-row">切换单词时直接显示中文<input type="checkbox" id="evOAns"></label>' +
        '<label class="ev-row">切换单词时自动朗读<input type="checkbox" id="evOAuto"></label>' +
        '<label class="ev-row"><span>朗读速度 <output id="evVoiceRateVal">0.9×</output></span><input type="range" id="evOVoiceRate" min="0.3" max="1.4" step="0.1" value="0.9"></label>' +
        '<div class="ev-only-teacher">' +
          '<label class="ev-row ev-voiceRow"><span>发音人</span><select id="evOVoice"><option value="">系统默认英语语音</option></select></label>' +
          '<label class="ev-row"><span>音量 <output id="evVoiceVolumeVal">100%</output></span><input type="range" id="evOVoiceVolume" min="0" max="1" step="0.1" value="1"></label>' +
          '<label class="ev-row"><span>音调 <output id="evVoicePitchVal">100%</output></span><input type="range" id="evOVoicePitch" min="0.7" max="1.3" step="0.1" value="1"></label>' +
          '<div class="ev-row"><span>试听语音</span><button id="evVoiceTest" type="button">试听</button></div>' +
          '<label class="ev-row">“下一个”随机抽词<input type="checkbox" id="evOShuf"></label>' +
          '<div class="ev-row"><span>课堂抽词范围 1</span><div class="ev-rng"><input id="evR1Min" type="number" min="1" inputmode="numeric" aria-label="范围1起始"><span>至</span><input id="evR1Max" type="number" min="1" inputmode="numeric" aria-label="范围1结束"></div></div>' +
          '<div class="ev-row"><span>课堂抽词范围 2</span><div class="ev-rng"><input id="evR2Min" type="number" min="1" inputmode="numeric" aria-label="范围2起始"><span>至</span><input id="evR2Max" type="number" min="1" inputmode="numeric" aria-label="范围2结束"></div></div>' +
          '<div class="ev-row"><span>课堂抽词范围 3</span><div class="ev-rng"><input id="evR3Min" type="number" min="1" inputmode="numeric" aria-label="范围3起始"><span>至</span><input id="evR3Max" type="number" min="1" inputmode="numeric" aria-label="范围3结束"></div></div>' +
          '<div class="ev-row"><span>抽词范围</span><button id="evRAll" type="button">恢复默认</button></div>' +
        '</div>' +
        '<label class="ev-row">字号<input type="range" id="evOSize" min="0.85" max="1.4" step="0.05"></label>' +
        '<label class="ev-row">主题<select id="evOTheme"><option value="auto">跟随系统</option><option value="light">浅色</option><option value="dark">深色</option></select></label>' +
        '<div class="ev-row ev-only-student"><span>清空收藏和已掌握记录</span><button id="evOReset" type="button">清空</button></div>' +
      '</div>' +
      '<div id="evToast"></div>' +
      '<div id="evTip"></div>';
  }

  function bindEvents() {
    const card = $('#evCard');
    const mn = $('#evMain');

    card.addEventListener('mouseover', (e) => {
      if (isCoarsePointer() || inkTool !== 'cursor') return;
      const x = e.target.closest('.ev-t');
      if (x) showTip(x);
    });
    card.addEventListener('mouseout', (e) => {
      if (isCoarsePointer() || inkTool !== 'cursor') return;
      if (e.target.closest('.ev-t')) hideTip();
    });

    card.addEventListener('click', (e) => {
      if (inkTool !== 'cursor') return;
      const sayExBtn = e.target.closest('[data-say-ex]');
      if (sayExBtn) {
        e.stopPropagation();
        const idx = Number(sayExBtn.dataset.sayEx);
        const item = cur();
        if (item && item.e[idx]) {
          speak(plain(item.e[idx]), 'ex-' + idx);
        }
        return;
      }

      const li = e.target.closest('ol.ev-ex li[data-i]');
      if (li) {
        const word = e.target.closest('.ev-wordToken');
        const tipEl = e.target.closest('.ev-t');
        const now = Date.now();
        const isDouble = !!word && word === pendingExampleWord && now - pendingExampleAt <= EXAMPLE_CLICK_DELAY;
        if (exampleClickTimer) {
          clearTimeout(exampleClickTimer);
          exampleClickTimer = null;
        }
        if (isDouble) {
          pendingExampleWord = null;
          pendingExampleAt = 0;
          jumpFromExampleWord(word);
          return;
        }
        pendingExampleWord = word;
        pendingExampleAt = now;

        // 手机学生端：轻点例句中无注释单词，立即显示纯净词频序号浮窗，不误触整句朗读
        if (tipEl && isCoarsePointer()) {
          showTip(tipEl, 2600);
          exampleClickTimer = setTimeout(() => {
            exampleClickTimer = null;
            pendingExampleWord = null;
            pendingExampleAt = 0;
          }, EXAMPLE_CLICK_DELAY);
          return;
        }

        const idx = li.dataset.i;
        const sentence = plain(cur().e[idx]);
        if (!word || isCoarsePointer()) {
          pendingExampleWord = null;
          pendingExampleAt = 0;
          speak(sentence, 'ex-' + idx);
          return;
        }
        exampleClickTimer = setTimeout(() => {
          exampleClickTimer = null;
          pendingExampleWord = null;
          pendingExampleAt = 0;
          if (!isVocabActive()) return;
          if (tipEl && tipEl.isConnected) showTip(tipEl, 2000);
          speak(sentence, 'ex-' + idx);
        }, EXAMPLE_CLICK_DELAY);
        return;
      }

      const a = e.target.closest('[data-a]');
      if (!a) return;
      if (a.dataset.a === 'ans') {
        const sel = window.getSelection && window.getSelection();
        if (shown && sel && !sel.isCollapsed && String(sel).trim().length > 0) return;
      }
      const actions = {
        ans: () => {
          shown = !shown;
          render();
        },
        star: () => toggle(st.star),
        done: () => toggle(st.done),
        say: speakWord,
        gloss: toggleGloss
      };
      if (actions[a.dataset.a]) actions[a.dataset.a]();
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.matches('.ev-w')) {
          e.preventDefault();
          e.stopPropagation();
          speakWord();
        } else if (e.target.matches('.ev-mean')) {
          e.preventDefault();
          e.stopPropagation();
          shown = !shown;
          render();
        }
      }
    });

    if (mn) {
      mn.addEventListener(
        'scroll',
        () => {
          if (activeTipEl) positionTip(activeTipEl);
        },
        { passive: true }
      );
    }
    window.addEventListener(
      'resize',
      () => {
        if (!isVocabActive()) return;
        const nowMobile = isMobileStudent();
        if (nowMobile !== lastMobileMode) {
          render();
        } else if (activeTipEl) {
          positionTip(activeTipEl);
        }
      },
      { passive: true }
    );

    tocEl.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) {
        go(+b.dataset.id, true);
        closeAll();
      }
    });
    $('#evChips').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) {
        st.filter = b.dataset.f;
        save();
        render();
      }
    });
    $('#evQ').addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.code === 'Space') {
        e.stopPropagation();
      }
    });
    $('#evQ').addEventListener('input', updToc);
    $('#evBtnToc').onclick = () => openDrawer(true);
    $('#evBtnInk').onclick = () => toggleInkDock();
    $('#evBtnGloss').onclick = toggleGloss;
    $('#evBtnRand').onclick = () => rand();
    $('#evBtnSet').onclick = () => openSheet(true);
    $('#evBtnExitFs').onclick = () => {
      if (typeof window.exitAppFullscreen === 'function') window.exitAppFullscreen();
    };
    $('#evPos').onclick = openJumpPrompt;
    $('#evCloseSheet').onclick = closeAll;
    $('#evMask').onclick = closeAll;

    const inkDock = $('#evInkDock');
    if (inkDock) {
      inkDock.addEventListener('click', (e) => {
        const toolBtn = e.target.closest('[data-ev-ink-tool]');
        if (toolBtn) {
          const t = toolBtn.dataset.evInkTool;
          if (t === inkTool && (t === 'pen' || t === 'highlighter')) {
            inkStyleMenuOpen = !inkStyleMenuOpen;
            syncInkToolbarUi();
          } else {
            inkStyleMenuOpen = false;
            setInkTool(t);
          }
          return;
        }
        if (e.target.closest('#evInkStyleBtn')) {
          inkStyleMenuOpen = !inkStyleMenuOpen;
          syncInkToolbarUi();
          return;
        }
        const colorBtn = e.target.closest('[data-ev-ink-color]');
        if (colorBtn) {
          inkColorKey = colorBtn.dataset.evInkColor;
          if (inkTool === 'cursor' || inkTool === 'eraser') setInkTool('pen');
          else syncInkToolbarUi();
          return;
        }
        const widthBtn = e.target.closest('[data-ev-ink-width]');
        if (widthBtn) {
          inkWidthIdx = Number(widthBtn.dataset.evInkWidth) || 0;
          if (inkTool === 'cursor' || inkTool === 'eraser') setInkTool('pen');
          else syncInkToolbarUi();
          return;
        }
        if (e.target.closest('#evInkPressureBtn')) {
          inkPressureEnabled = !inkPressureEnabled;
          syncInkToolbarUi();
          return;
        }
        if (e.target.closest('#evInkUndo')) {
          if (inkSurface) inkSurface.undo();
          syncInkToolbarUi();
          return;
        }
        if (e.target.closest('#evInkRedo')) {
          if (inkSurface) inkSurface.redo();
          syncInkToolbarUi();
          return;
        }
        if (e.target.closest('#evInkClear')) {
          if (inkSurface && inkSurface.clearAll()) {
            toast('已清空当前词卡手写（Ctrl+Z 可撤回）');
          }
          syncInkToolbarUi();
          return;
        }
        if (e.target.closest('#evInkClose')) {
          toggleInkDock(false);
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (!isVocabActive()) return;
      if (inkStyleMenuOpen && !e.target.closest('.ev-ink-style-wrap') && !e.target.closest('[data-ev-ink-tool]')) {
        inkStyleMenuOpen = false;
        syncInkToolbarUi();
      }
      if (activeTipEl && !e.target.closest('.ev-t') && !e.target.closest('#evTip')) {
        hideTip();
      }
    });

    if (window.matchMedia) {
      const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
      const onSchemeChange = () => {
        if (st && st.theme === 'auto') {
          if (inkSurface) {
            inkSurface.syncPointerInteraction();
            inkSurface.redrawStatic();
          }
          syncInkToolbarUi();
        }
      };
      if (mqDark.addEventListener) mqDark.addEventListener('change', onSchemeChange);
      else if (mqDark.addListener) mqDark.addListener(onSchemeChange);
    }
    $('#evPrev').onclick = previousViewed;
    $('#evNext').onclick = () => step(1);
    $('#evMobilePrev').onclick = previousViewed;
    $('#evMobileNext').onclick = () => step(1);

    function setRange(i) {
      let a = parseInt($('#evR' + i + 'Min').value, 10);
      let b = parseInt($('#evR' + i + 'Max').value, 10);
      if (!(a >= 1)) a = 1;
      if (!(b >= 1)) b = W.length;
      a = Math.min(a, W.length);
      b = Math.min(b, W.length);
      if (a > b) [a, b] = [b, a];
      st.ranges[i - 1] = [a, b];
      $('#evR' + i + 'Min').value = a;
      $('#evR' + i + 'Max').value = b;
      save();
    }
    [1, 2, 3].forEach((i) => {
      $('#evR' + i + 'Min').onchange = () => setRange(i);
      $('#evR' + i + 'Max').onchange = () => setRange(i);
    });
    $('#evRAll').onclick = () => {
      st.ranges = defaultRanges();
      [1, 2, 3].forEach((i) => {
        $('#evR' + i + 'Min').value = st.ranges[i - 1][0];
        $('#evR' + i + 'Max').value = st.ranges[i - 1][1];
      });
      save();
      toast('已恢复默认范围');
    };
    $('#evONog').onchange = (e) => {
      st.nog = e.target.checked;
      save();
      render();
    };
    $('#evOAns').onchange = (e) => {
      st.showAns = e.target.checked;
      save();
    };
    $('#evOAuto').onchange = (e) => {
      st.auto = e.target.checked;
      save();
    };

    function updateVoiceSetting(key, value) {
      st[key] = Number(value);
      save();
      const output = { voiceRate: '#evVoiceRateVal', voiceVolume: '#evVoiceVolumeVal', voicePitch: '#evVoicePitchVal' }[key];
      if (output) {
        const outEl = $(output);
        if (outEl) outEl.textContent = key === 'voiceRate' ? st[key].toFixed(1) + '×' : Math.round(st[key] * 100) + '%';
      }
    }
    $('#evOVoice').onchange = (e) => {
      st.voiceName = e.target.value;
      st.voiceExplicitDefault = e.target.value === '';
      save();
    };
    $('#evOVoiceRate').oninput = (e) => updateVoiceSetting('voiceRate', e.target.value);
    $('#evOVoiceVolume').oninput = (e) => updateVoiceSetting('voiceVolume', e.target.value);
    $('#evOVoicePitch').oninput = (e) => updateVoiceSetting('voicePitch', e.target.value);
    $('#evVoiceTest').onclick = () =>
      speak('Hello! This is a voice test. You can adjust the voice settings to find a comfortable sound.');
    $('#evOShuf').onchange = (e) => {
      st.shuf = e.target.checked;
      save();
    };
    $('#evOSize').oninput = (e) => {
      st.size = +e.target.value;
      root.style.setProperty('--ev-fs', st.size);
      save();
    };
    $('#evOTheme').onchange = (e) => {
      st.theme = e.target.value;
      applyTheme();
      save();
    };
    $('#evOReset').onclick = () => {
      if (confirm('确定清空所有收藏和已掌握记录？')) {
        st.star = {};
        st.done = {};
        save();
        render();
        toast('已清空');
      }
    };

    document.addEventListener('keydown', (e) => {
      if (!isVocabActive() || hasBlockingGlobalOverlay()) return;
      if (e.target && (e.target.matches('input,select,textarea') || e.target.isContentEditable)) return;
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && !e.altKey) {
        if (k === 'z' && !e.shiftKey && inkSurface) {
          if (inkSurface.undo()) {
            e.preventDefault();
            syncInkToolbarUi();
          }
          return;
        }
        if (((k === 'z' && e.shiftKey) || k === 'y') && inkSurface) {
          if (inkSurface.redo()) {
            e.preventDefault();
            syncInkToolbarUi();
          }
          return;
        }
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (k === 'escape') {
        const drawerOpen = $('#evDrawer')?.classList.contains('on');
        const sheetOpen = $('#evSheet')?.classList.contains('on');
        if (drawerOpen || sheetOpen) {
          closeAll();
        } else if (inkStyleMenuOpen) {
          inkStyleMenuOpen = false;
          syncInkToolbarUi();
        } else if (inkTool !== 'cursor') {
          setInkTool('cursor');
        } else if (inkDockOpen) {
          toggleInkDock(false);
        } else if (activeTipEl) {
          hideTip();
        } else if (document.body.classList.contains('is-ev-fullscreen') && typeof window.exitAppFullscreen === 'function') {
          window.exitAppFullscreen();
        }
      } else if (inkDockOpen && (k === 'v' || k === 'p' || k === 'e')) {
        e.preventDefault();
        inkStyleMenuOpen = false;
        setInkTool(k === 'v' ? 'cursor' : k === 'p' ? 'pen' : 'eraser');
      } else if (inkDockOpen && k >= '1' && k <= '5') {
        const colors = getInkColorMeta();
        const picked = colors[Number(k) - 1];
        if (picked) {
          e.preventDefault();
          inkColorKey = picked.key;
          if (inkTool === 'cursor' || inkTool === 'eraser') setInkTool('pen');
          else syncInkToolbarUi();
        }
      } else if (e.key === 'ArrowRight') {
        step(1);
      } else if (e.key === 'ArrowLeft') {
        previousViewed();
      } else if (k === 's' || e.key === ' ') {
        e.preventDefault();
        speakWord();
      } else if (k === 'a' || (e.key === 'Enter' && (e.target === document.body || e.target === root))) {
        e.preventDefault();
        shown = !shown;
        render();
      } else if (k === 'h') {
        toggleGloss();
      } else if (k === 'r') {
        rand();
      } else if (k === 't') {
        e.preventDefault();
        openDrawer(!$('#evDrawer').classList.contains('on'));
      } else if (isMobileStudent() && k === 'f') {
        toggle(st.star);
      } else if (isMobileStudent() && k === 'm') {
        toggle(st.done);
      }
    });

    let sx = 0;
    let sy = 0;
    mn.addEventListener(
      'touchstart',
      (e) => {
        if (inkTool !== 'cursor') return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      },
      { passive: true }
    );
    mn.addEventListener('touchend', (e) => {
      if (inkTool !== 'cursor') return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dy) < 48) {
        if (dx < 0) step(1);
        else previousViewed();
      }
    });
  }

  function init() {
    if (initialized) return true;
    root = document.getElementById('viewEnglishVocab');
    W = Array.isArray(window.ENGLISH_VOCAB_WORDS) ? window.ENGLISH_VOCAB_WORDS : [];
    if (!root || !W.length) return false;

    buildIndexes();

    st = {
      cur: 1,
      star: {},
      done: {},
      nog: false,
      auto: false,
      shuf: false,
      showAns: false,
      size: 1,
      theme: 'auto',
      filter: 'all',
      ranges: defaultRanges(),
      voiceRate: 0.9,
      voiceVolume: 1,
      voicePitch: 1,
      voiceName: 'Samantha',
      voiceExplicitDefault: false
    };
    try {
      Object.assign(st, JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch (e) {}
    if (!st.voiceName && !st.voiceExplicitDefault) st.voiceName = 'Samantha';
    if (!Array.isArray(st.ranges) || st.ranges.length !== 3) st.ranges = defaultRanges();
    st.ranges = st.ranges.map((r) => (Array.isArray(r) && r.length === 2 ? r : [1, W.length]));
    if (!(st.cur >= 1 && st.cur <= W.length)) st.cur = 1;

    mountDom();
    tocEl = $('#evToc');
    tocEl.innerHTML =
      W.map((w) => '<button type="button" data-id="' + w.id + '"><span><em>' + w.id + '</em>' + esc(w.w) + '</span><b></b></button>').join('') +
      '<div class="ev-none" hidden>没有匹配的单词</div>';

    bindEvents();

    if ('speechSynthesis' in window) {
      loadVoices();
      speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    }

    $('#evONog').checked = st.nog;
    $('#evOAuto').checked = st.auto;
    $('#evOAns').checked = st.showAns;
    shown = st.showAns;
    $('#evOShuf').checked = st.shuf;
    $('#evOVoiceRate').value = st.voiceRate;
    $('#evOVoiceVolume').value = st.voiceVolume;
    $('#evOVoicePitch').value = st.voicePitch;
    $('#evVoiceRateVal').textContent = Number(st.voiceRate).toFixed(1) + '×';
    $('#evVoiceVolumeVal').textContent = Math.round(st.voiceVolume * 100) + '%';
    $('#evVoicePitchVal').textContent = Math.round(st.voicePitch * 100) + '%';
    [1, 2, 3].forEach((i) => {
      $('#evR' + i + 'Min').value = st.ranges[i - 1][0];
      $('#evR' + i + 'Max').value = st.ranges[i - 1][1];
    });
    $('#evOSize').value = st.size;
    $('#evOTheme').value = st.theme;
    root.style.setProperty('--ev-fs', st.size);
    applyTheme();

    recordView(st.cur);
    initialized = true;
    render();
    return true;
  }

  function onEnterView(targetWordId) {
    if (!init()) return;
    if (Number.isInteger(targetWordId) && targetWordId >= 1 && targetWordId <= W.length) {
      go(targetWordId, false);
    } else {
      syncUrlHashSilently(st.cur);
      render();
    }
  }

  function onLeaveView() {
    destroyInkSurface();
    inkStyleMenuOpen = false;
    inkTool = 'cursor';
    inkDockOpen = false;
    syncInkToolbarUi();
    if (window.SpotlightInk && typeof window.SpotlightInk.flushPendingSaves === 'function') {
      try {
        window.SpotlightInk.flushPendingSaves();
      } catch (e) {}
    }
    if (exampleClickTimer) {
      clearTimeout(exampleClickTimer);
      exampleClickTimer = null;
      pendingExampleWord = null;
      pendingExampleAt = 0;
    }
    setSpeakingUi(null);
    if ('speechSynthesis' in window) {
      try {
        speechSynthesis.cancel();
      } catch (e) {}
    }
    closeAll();
    hideTip();
    document.title = DEFAULT_APP_TITLE;
  }

  function getCurrentWordId() {
    return st && st.cur ? st.cur : null;
  }

  window.EnglishVocabModule = {
    init,
    onEnterView,
    onLeaveView,
    openWord: (id) => {
      if (!init()) return;
      go(id, false);
    },
    getCurrentWordId,
    isInitialized: () => initialized
  };
})();
