// 题典网 · 英语高频词句核心模块 (js/modules/english-vocab.js)
// 单例闭包封装：100% 保留原版零超纲高频词句交互，严格隔离 DOM/主题/快捷键/语音生命周期。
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
  const FL = [['all', '全部'], ['star', '收藏'], ['todo', '未掌握'], ['done', '已掌握']];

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

  const EXAMPLE_CLICK_DELAY = 290;

  const $ = (sel) => (root ? root.querySelector(sel) : null);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = (s) => s.replace(/\([^()]*[\u4e00-\u9fff][^()]*\)/g, '').replace(/\s+/g, ' ').trim();

  function isCoarsePointer() {
    return Boolean(
      (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches) ||
      navigator.maxTouchPoints > 0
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

    const rawTip = el.dataset.tip;
    const wid = Number(el.dataset.wordId);
    const canJump = wid > 0 && wid !== st.cur && Boolean(W[wid - 1]);
    if (canJump && isCoarsePointer()) {
      tp.innerHTML =
        '<span class="ev-tip-main">#' + esc(rawTip) + '</span>' +
        '<button type="button" class="ev-tip-jump" data-jump-id="' + wid + '">跳转 ›</button>';
      tp.classList.add('is-interactive');
    } else {
      tp.innerHTML =
        '<span class="ev-tip-main">#' + esc(rawTip) + '</span>' +
        (canJump ? '<em class="ev-tip-hint">双击跳转</em>' : '');
      tp.classList.remove('is-interactive');
    }

    tp.classList.add('on');
    positionTip(el);
    clearTimeout(tipT);
    if (ms) tipT = setTimeout(hideTip, ms);
  }

  function hideTip() {
    const tp = $('#evTip');
    if (tp) {
      tp.classList.remove('on', 'is-interactive');
    }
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
    tt = setTimeout(() => t.classList.remove('on'), 1500);
  }

  function pass(w) {
    return (
      st.filter === 'all' ||
      (st.filter === 'star' && st.star[w.id]) ||
      (st.filter === 'todo' && !st.done[w.id]) ||
      (st.filter === 'done' && st.done[w.id])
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

  function loadVoices() {
    if (!('speechSynthesis' in window) || !root) return;
    availableVoices = speechSynthesis.getVoices().filter((v) => /^en(-|_)/i.test(v.lang));
    const sel = $('#evOVoice');
    if (!sel) return;
    const current = st.voiceName;
    sel.innerHTML =
      '<option value="">系统默认英语语音</option>' +
      availableVoices
        .map((v) => '<option value="' + esc(v.name) + '">' + esc(v.name) + '（' + esc(v.lang) + '）</option>')
        .join('');
    if (current && availableVoices.some((v) => v.name === current)) {
      sel.value = current;
    } else if (current) {
      st.voiceName = '';
      sel.value = '';
      save();
    }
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

  function speak(t, targetKey) {
    if (!('speechSynthesis' in window)) return toast('此浏览器不支持朗读');
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'en-US';
    u.rate = Number(st.voiceRate) || 0.9;
    u.volume = Number(st.voiceVolume);
    u.pitch = Number(st.voicePitch) || 1;
    const voice = availableVoices.find((v) => v.name === st.voiceName);
    if (voice) u.voice = voice;
    setSpeakingUi(targetKey || null);
    const clearSpeak = () => {
      if (speakingTarget === (targetKey || null)) setSpeakingUi(null);
    };
    u.onend = clearSpeak;
    u.onerror = clearSpeak;
    // 部分浏览器在某些语音引擎下不触发 onend，加兜底超时
    const estMs = Math.max(1600, Math.min(12000, t.length * 95));
    speakFallbackTimer = setTimeout(clearSpeak, estMs);
    speechSynthesis.speak(u);
  }

  const cur = () => W[st.cur - 1];
  const speakWord = () => {
    const it = cur();
    if (it) speak(it.w.replace(/\/.*/, ''), 'word');
  };

  function applyTheme() {
    if (!root) return;
    if (st.theme === 'auto') root.removeAttribute('data-vocab-theme');
    else root.setAttribute('data-vocab-theme', st.theme);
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
    const qInput = $('#evQ');
    const q = qInput ? qInput.value.trim().toLowerCase() : '';
    let n = 0;
    const btns = tocEl.querySelectorAll('button');
    btns.forEach((b, i) => {
      const w = W[i];
      const ok =
        pass(w) &&
        (!q ||
          String(w.id) === q ||
          w.w.toLowerCase().includes(q) ||
          w.m.some((s) => s[1].includes(q)) ||
          (String(w.id).startsWith(q) && /^\d+$/.test(q)));
      b.hidden = !ok;
      if (ok) n++;
      b.classList.toggle('cur', w.id === st.cur);
      b.classList.toggle('d', !!st.done[w.id]);
      b.lastChild.textContent = (st.star[w.id] ? '★' : '') + (st.done[w.id] ? '✓' : '');
    });
    const noneEl = tocEl.querySelector('.ev-none');
    if (noneEl) noneEl.hidden = n > 0;
    const starCount = Object.keys(st.star).length;
    const doneCount = Object.keys(st.done).length;
    const cnt = {
      all: W.length,
      star: starCount,
      done: doneCount,
      todo: W.length - doneCount
    };
    const chipsEl = $('#evChips');
    if (chipsEl) {
      chipsEl.innerHTML = FL.map(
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
    const statEl = $('#evTopStats');
    if (statEl) {
      statEl.innerHTML =
        '<button type="button" class="ev-stat-pill' + (st.filter === 'done' ? ' is-active' : '') + '" data-top-filter="done" title="点击筛选已掌握单词">' +
          '<span class="ev-stat-dot is-done">✓</span><span>已掌握 ' + doneCount + '</span>' +
        '</button>' +
        (starCount > 0
          ? '<button type="button" class="ev-stat-pill' + (st.filter === 'star' ? ' is-active is-star' : '') + '" data-top-filter="star" title="点击筛选收藏单词">' +
              '<span class="ev-stat-dot is-star">★</span><span>' + starCount + '</span>' +
            '</button>'
          : '');
    }
  }

  function render() {
    if (!root || !W.length) return;
    hideTip();
    const it = cur();
    if (!it) return;
    const L = list();
    const k = L.findIndex((x) => x.id === it.id);
    const meanRows = splitMeaningRows(it);
    const isStar = !!st.star[it.id];
    const isDone = !!st.done[it.id];
    const card = $('#evCard');
    if (card) {
      card.innerHTML =
        '<div class="ev-card-top">' +
          '<span class="ev-rank-badge" title="高频词序 #' + it.id + ' / 共 ' + W.length + ' 词">#' + it.id + '</span>' +
          '<div class="ev-acts">' +
            '<button type="button" class="ev-act-quick ev-act-star' + (isStar ? ' on' : '') + '" data-a="star" aria-pressed="' + isStar + '" aria-label="' + (isStar ? '取消收藏' : '收藏单词') + '" title="' + (isStar ? '取消收藏（F）' : '收藏单词（F）') + '">' +
              '<svg viewBox="0 0 24 24" fill="' + (isStar ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' +
            '</button>' +
            '<button type="button" class="ev-act-quick ev-act-done' + (isDone ? ' on' : '') + '" data-a="done" aria-pressed="' + isDone + '" aria-label="' + (isDone ? '取消已掌握' : '标记已掌握') + '" title="' + (isDone ? '已掌握，点击取消（M）' : '标记已掌握（M）') + '">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>' +
              '<span>' + (isDone ? '已掌握' : '掌握') + '</span>' +
            '</button>' +
            '<button type="button" class="ev-acts-trigger" data-a="acts-toggle" aria-haspopup="menu" aria-expanded="false" aria-label="更多操作" title="更多操作">' +
              '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>' +
            '</button>' +
            '<div class="ev-acts-menu" role="menu" hidden>' +
              '<button type="button" role="menuitem" class="s' + (isStar ? ' on s' : '') + '" data-a="star">' + (isStar ? '★ 已收藏' : '☆ 收藏单词') + '</button>' +
              '<button type="button" role="menuitem" data-a="done" class="' + (isDone ? 'on' : '') + '">' + (isDone ? '✓ 已掌握' : '标记已掌握') + '</button>' +
              '<button type="button" role="menuitem" data-a="gloss" class="' + (st.nog ? 'on' : '') + '">' + (st.nog ? '显示例句中文' : '隐藏例句中文') + '</button>' +
              '<button type="button" role="menuitem" data-a="rand">随机跳一词</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ev-hd' + (speakingTarget === 'word' ? ' is-speaking' : '') + '">' +
          '<h1 class="ev-w" data-a="say" role="button" tabindex="0" title="点击朗读单词（S / 空格）">' + esc(it.w) + '</h1>' +
          '<button type="button" class="ev-ph-btn" data-a="say" title="点击朗读单词（S / 空格）" aria-label="朗读单词 ' + esc(it.w) + '">' +
            '<span class="ev-ph">' + esc(it.p) + '</span>' +
            '<span class="ev-say-ico">' + SVG_SPEAKER + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="ev-ans">' +
        (shown
          ? '<ul class="ev-mean" data-a="ans" role="button" tabindex="0" aria-expanded="true" aria-label="中文释义（再次点击隐藏）" title="再次点击隐藏中文（A / Enter）">' +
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
                '<button type="button" class="ev-ex-say" data-say-ex="' + i + '" aria-label="朗读例句 ' + (i + 1) + '" title="朗读此例句">' +
                  SVG_SPEAKER +
                '</button>' +
              '</li>'
          )
          .join('') +
        '</ol>';
    }
    const posN = $('#evPosN');
    const posT = $('#evPosT');
    const bar = $('#evBar');
    if (posN) posN.textContent = it.id;
    if (posT) {
      posT.textContent = ' / ' + W.length + (st.filter !== 'all' && k >= 0 ? '　（筛选内 ' + (k + 1) + '/' + L.length + '）' : '');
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
    if (st.shuf && d > 0) return rand();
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
    const pools = st.ranges.map(([a, b]) => base.filter((x) => x.id >= a && x.id <= b)).filter((x) => x.length);
    if (!pools.length) return toast('当前筛选和随机范围内没有其他单词');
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
    const raw = window.prompt('输入要跳转的单词序号（1 - ' + W.length + '）或英文单词：', String(st.cur));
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

  function closeActsMenu() {
    const menu = $('#evCard .ev-acts-menu');
    const trigger = $('#evCard .ev-acts-trigger');
    if (menu) menu.hidden = true;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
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
    closeActsMenu();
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
          '<div id="evTopStats" class="ev-top-stats"></div>' +
        '</div>' +
        '<div class="ev-topbar-right">' +
          '<button id="evBtnExitFs" type="button" aria-label="退出全屏" title="退出全屏">退出全屏</button>' +
          '<button id="evBtnRand" type="button" aria-label="随机抽词" title="随机抽词（R）">随机</button>' +
          '<button id="evBtnSet" type="button" aria-label="设置">设置</button>' +
        '</div>' +
      '</div>' +
      '<div id="evMain">' +
        '<button id="evPrev" type="button" class="ev-arr" aria-label="返回上一个查看的单词" title="上一个（←）">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>' +
        '</button>' +
        '<article id="evCard" aria-live="polite"></article>' +
        '<div id="evPosBar">' +
          '<button id="evMobilePrev" type="button" class="ev-pos-nav" aria-label="上一个单词">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>' +
            '<span>上一词</span>' +
          '</button>' +
          '<button id="evPos" type="button" title="点击输入序号或单词快速跳转" aria-label="当前词频位置，点击快速跳转"><b id="evPosN"></b><span id="evPosT"></span></button>' +
          '<button id="evMobileNext" type="button" class="ev-pos-nav is-primary" aria-label="下一个单词">' +
            '<span>下一词</span>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>' +
          '</button>' +
        '</div>' +
        '<button id="evNext" type="button" class="ev-arr" aria-label="下一个" title="下一个（→）">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>' +
        '</button>' +
      '</div>' +
      '<div id="evMask"></div>' +
      '<aside id="evDrawer" aria-label="目录">' +
        '<div class="ev-dh">' +
          '<input id="evQ" type="search" placeholder="搜索单词、释义或序号" autocomplete="off">' +
          '<div class="ev-chips" id="evChips"></div>' +
        '</div>' +
        '<div id="evToc"></div>' +
      '</aside>' +
      '<div id="evSheet" role="dialog" aria-label="设置" aria-modal="true" aria-hidden="true">' +
        '<div class="ev-sheetHead"><h2>设置</h2><button id="evCloseSheet" type="button" aria-label="关闭设置" title="关闭">×</button></div>' +
        '<label class="ev-row">隐藏例句中的中文提示<input type="checkbox" id="evONog"></label>' +
        '<label class="ev-row">切换单词时直接显示答案<input type="checkbox" id="evOAns"></label>' +
        '<label class="ev-row">切换单词时自动朗读<input type="checkbox" id="evOAuto"></label>' +
        '<h3 class="ev-setTitle">语音调节</h3>' +
        '<label class="ev-row ev-voiceRow"><span>发音人</span><select id="evOVoice"><option value="">系统默认英语语音</option></select></label>' +
        '<label class="ev-row ev-voiceRow"><span>朗读速度 <output id="evVoiceRateVal">0.9×</output></span><input type="range" id="evOVoiceRate" min="0.6" max="1.4" step="0.1" value="0.9"></label>' +
        '<label class="ev-row ev-voiceRow"><span>音量 <output id="evVoiceVolumeVal">100%</output></span><input type="range" id="evOVoiceVolume" min="0" max="1" step="0.1" value="1"></label>' +
        '<label class="ev-row ev-voiceRow"><span>音调 <output id="evVoicePitchVal">100%</output></span><input type="range" id="evOVoicePitch" min="0.7" max="1.3" step="0.1" value="1"></label>' +
        '<div class="ev-row"><span>试听当前语音</span><button id="evVoiceTest" type="button">试听</button></div>' +
        '<label class="ev-row">“下一个”随机出词<input type="checkbox" id="evOShuf"></label>' +
        '<div class="ev-row"><span>随机范围 1</span><div class="ev-rng"><input id="evR1Min" type="number" min="1" inputmode="numeric" aria-label="范围1起始序号"><span>至</span><input id="evR1Max" type="number" min="1" inputmode="numeric" aria-label="范围1结束序号"></div></div>' +
        '<div class="ev-row"><span>随机范围 2</span><div class="ev-rng"><input id="evR2Min" type="number" min="1" inputmode="numeric" aria-label="范围2起始序号"><span>至</span><input id="evR2Max" type="number" min="1" inputmode="numeric" aria-label="范围2结束序号"></div></div>' +
        '<div class="ev-row"><span>随机范围 3</span><div class="ev-rng"><input id="evR3Min" type="number" min="1" inputmode="numeric" aria-label="范围3起始序号"><span>至</span><input id="evR3Max" type="number" min="1" inputmode="numeric" aria-label="范围3结束序号"></div></div>' +
        '<div class="ev-row"><span>恢复默认范围</span><button id="evRAll" type="button" title="恢复为三个均分范围">恢复默认</button></div>' +
        '<label class="ev-row">字号<input type="range" id="evOSize" min="0.85" max="1.4" step="0.05"></label>' +
        '<label class="ev-row">主题<select id="evOTheme"><option value="auto">跟随系统</option><option value="light">浅色</option><option value="dark">深色</option></select></label>' +
        '<div class="ev-row"><span>清空收藏和已掌握记录</span><button id="evOReset" type="button">清空</button></div>' +
        '<p class="ev-keys">快捷键：← 上一个单词　→ 下一个单词　A 或 Enter 显示/隐藏中文　S 或空格 朗读　F 收藏　M 已掌握　H 中文提示　R 随机　T 目录　Esc 关闭。<br>交互提示：点击中文释义区即可再次隐藏；桌面端悬停、手机端轻点例句中的无注释单词可查看词频序号并一键跳转，点击例句右侧喇叭或空白处可朗读整句。</p>' +
      '</div>' +
      '<div id="evToast"></div>' +
      '<div id="evTip"></div>';
  }

  function bindEvents() {
    const card = $('#evCard');
    const tipPopup = $('#evTip');
    const mn = $('#evMain');

    card.addEventListener('mouseover', (e) => {
      if (isCoarsePointer()) return;
      const x = e.target.closest('.ev-t');
      if (x) showTip(x);
    });
    card.addEventListener('mouseout', (e) => {
      if (isCoarsePointer()) return;
      if (e.target.closest('.ev-t')) hideTip();
    });

    if (tipPopup) {
      tipPopup.addEventListener('click', (e) => {
        const jumpBtn = e.target.closest('[data-jump-id]');
        if (!jumpBtn) return;
        e.stopPropagation();
        const wid = Number(jumpBtn.dataset.jumpId);
        const targetEl = activeTipEl;
        jumpToWordWithAnim(wid, targetEl);
      });
    }

    card.addEventListener('click', (e) => {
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

        // 触屏端（手机/平板）：轻点带序号的例句单词，立即弹出词频序号与“跳转”气泡，不误触整句朗读
        if (tipEl && isCoarsePointer()) {
          showTip(tipEl, 3600);
          exampleClickTimer = setTimeout(() => {
            exampleClickTimer = null;
            pendingExampleWord = null;
            pendingExampleAt = 0;
          }, EXAMPLE_CLICK_DELAY);
          return;
        }

        const idx = li.dataset.i;
        const sentence = plain(cur().e[idx]);
        exampleClickTimer = setTimeout(() => {
          exampleClickTimer = null;
          pendingExampleWord = null;
          pendingExampleAt = 0;
          if (!isVocabActive()) return;
          if (tipEl && tipEl.isConnected) showTip(tipEl, 2400);
          speak(sentence, 'ex-' + idx);
        }, word ? EXAMPLE_CLICK_DELAY : 0);
        return;
      }

      const a = e.target.closest('[data-a]');
      if (!a) return;
      if (a.dataset.a === 'acts-toggle') {
        const menu = $('#evCard .ev-acts-menu');
        if (menu) {
          const willOpen = menu.hidden;
          menu.hidden = !willOpen;
          a.setAttribute('aria-expanded', String(willOpen));
        }
        return;
      }
      if (a.dataset.a === 'ans') {
        // 如果用户在释义区内拖拽选中文本进行复制，不误触收起
        const sel = window.getSelection && window.getSelection();
        if (shown && sel && !sel.isCollapsed && String(sel).trim().length > 0) return;
      }
      const actions = {
        ans: () => {
          shown = !shown;
          render();
        },
        star: () => {
          closeActsMenu();
          toggle(st.star);
        },
        done: () => {
          closeActsMenu();
          toggle(st.done);
        },
        say: speakWord,
        rand: () => {
          closeActsMenu();
          rand();
        },
        gloss: () => {
          closeActsMenu();
          st.nog = !st.nog;
          const nogEl = $('#evONog');
          if (nogEl) nogEl.checked = st.nog;
          save();
          render();
        }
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
        if (activeTipEl && isVocabActive()) positionTip(activeTipEl);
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
    $('#evTopStats').addEventListener('click', (e) => {
      const b = e.target.closest('[data-top-filter]');
      if (!b) return;
      const targetFilter = b.dataset.topFilter;
      st.filter = st.filter === targetFilter ? 'all' : targetFilter;
      save();
      render();
      toast(st.filter === 'all' ? '已恢复显示全部单词' : '已切换为「' + (targetFilter === 'done' ? '已掌握' : '收藏') + '」筛选');
    });
    $('#evQ').addEventListener('input', updToc);
    $('#evBtnToc').onclick = () => openDrawer(true);
    $('#evBtnRand').onclick = () => rand();
    $('#evBtnSet').onclick = () => openSheet(true);
    $('#evBtnExitFs').onclick = () => {
      if (typeof window.exitAppFullscreen === 'function') window.exitAppFullscreen();
    };
    $('#evPos').onclick = openJumpPrompt;
    $('#evCloseSheet').onclick = closeAll;
    $('#evMask').onclick = closeAll;
    document.addEventListener('click', (e) => {
      if (!isVocabActive()) return;
      if (!e.target.closest('#evCard .ev-acts')) closeActsMenu();
      if (activeTipEl && !e.target.closest('.ev-t') && !e.target.closest('#evTip')) {
        hideTip();
      }
    });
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
      toast('已恢复三个默认范围');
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
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'escape') {
        const drawerOpen = $('#evDrawer')?.classList.contains('on');
        const sheetOpen = $('#evSheet')?.classList.contains('on');
        const menuOpen = $('#evCard .ev-acts-menu') && !$('#evCard .ev-acts-menu').hidden;
        if (drawerOpen || sheetOpen || menuOpen) {
          closeAll();
        } else if (activeTipEl) {
          hideTip();
        } else if (document.body.classList.contains('is-ev-fullscreen') && typeof window.exitAppFullscreen === 'function') {
          window.exitAppFullscreen();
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
      } else if (k === 'f') {
        toggle(st.star);
      } else if (k === 'm') {
        toggle(st.done);
      } else if (k === 'h') {
        st.nog = !st.nog;
        const nogEl = $('#evONog');
        if (nogEl) nogEl.checked = st.nog;
        save();
        render();
      } else if (k === 'r') {
        rand();
      } else if (k === 't') {
        e.preventDefault();
        openDrawer(!$('#evDrawer').classList.contains('on'));
      }
    });

    let sx = 0;
    let sy = 0;
    mn.addEventListener(
      'touchstart',
      (e) => {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      },
      { passive: true }
    );
    mn.addEventListener('touchend', (e) => {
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
      voiceName: ''
    };
    try {
      Object.assign(st, JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch (e) {}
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
