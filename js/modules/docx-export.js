
    async function deflateRawBytes(uint8) {
      if (typeof CompressionStream !== 'undefined') {
        try {
          const cs = new CompressionStream('deflate');
          const writer = cs.writable.getWriter();
          writer.write(uint8);
          writer.close();
          const chunks = [];
          const reader = cs.readable.getReader();
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
          }
          let total = 0;
          for (const c of chunks) total += c.length;
          const out = new Uint8Array(total);
          let pos = 0;
          for (const c of chunks) { out.set(c, pos); pos += c.length; }
          return { method: 8, data: out.subarray(2, out.length - 4) };
        } catch (e) {
          return { method: 0, data: uint8 };
        }
      }
      return { method: 0, data: uint8 };
    }

    async function buildZipBlobBytes(files) {
      const crcTable = new Uint32Array(256);
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) {
          c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        }
        crcTable[n] = c >>> 0;
      }
      function crc32(buf) {
        let c = 0xffffffff;
        for (let i = 0; i < buf.length; i++) {
          c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
        }
        return (c ^ 0xffffffff) >>> 0;
      }

      const encoder = new TextEncoder();
      const localParts = [];
      const centralParts = [];
      let offset = 0;

      for (const file of files) {
        const nameBytes = encoder.encode(file.name);
        const rawBytes = file.data;
        const crc = crc32(rawBytes);
        const uncompressedSize = rawBytes.length;
        const { method, data: compBytes } = await deflateRawBytes(rawBytes);
        const compressedSize = compBytes.length;

        const localHeader = new Uint8Array(30 + nameBytes.length);
        const lv = new DataView(localHeader.buffer);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0, true);
        lv.setUint16(8, method, true);
        lv.setUint16(10, 0, true);
        lv.setUint16(12, 0x5421, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, compressedSize, true);
        lv.setUint32(22, uncompressedSize, true);
        lv.setUint16(26, nameBytes.length, true);
        lv.setUint16(28, 0, true);
        localHeader.set(nameBytes, 30);

        localParts.push(localHeader, compBytes);

        const centralHeader = new Uint8Array(46 + nameBytes.length);
        const cv = new DataView(centralHeader.buffer);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0, true);
        cv.setUint16(10, method, true);
        cv.setUint16(12, 0, true);
        cv.setUint16(14, 0x5421, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, compressedSize, true);
        cv.setUint32(24, uncompressedSize, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint16(30, 0, true);
        cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true);
        cv.setUint16(36, 0, true);
        cv.setUint32(38, 0, true);
        cv.setUint32(42, offset, true);
        centralHeader.set(nameBytes, 46);

        centralParts.push(centralHeader);
        offset += localHeader.length + compressedSize;
      }

      let centralSize = 0;
      for (const cp of centralParts) centralSize += cp.length;

      const eocd = new Uint8Array(22);
      const ev = new DataView(eocd.buffer);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(4, 0, true);
      ev.setUint16(6, 0, true);
      ev.setUint16(8, files.length, true);
      ev.setUint16(10, files.length, true);
      ev.setUint32(12, centralSize, true);
      ev.setUint32(16, offset, true);
      ev.setUint16(20, 0, true);

      const totalLen = offset + centralSize + 22;
      const out = new Uint8Array(totalLen);
      let pos = 0;
      for (const p of localParts) { out.set(p, pos); pos += p.length; }
      for (const p of centralParts) { out.set(p, pos); pos += p.length; }
      out.set(eocd, pos);
      return out;
    }

    function decodeHtmlEntities(str) {
      if (!str) return '';
      return String(str)
        .replace(/&nbsp;/gi, ' ')
        .replace(/&emsp;/gi, '　')
        .replace(/&ensp;/gi, ' ')
        .replace(/&thinsp;/gi, ' ')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&#x27;|&apos;/gi, "'")
        .replace(/&ldquo;/gi, '“')
        .replace(/&rdquo;/gi, '”')
        .replace(/&lsquo;/gi, '‘')
        .replace(/&rsquo;/gi, '’')
        .replace(/&mdash;/gi, '—')
        .replace(/&ndash;/gi, '–')
        .replace(/&hellip;/gi, '…')
        .replace(/&middot;/gi, '·')
        .replace(/&rarr;/gi, '→')
        .replace(/&larr;/gi, '←')
        .replace(/&harr;/gi, '↔')
        .replace(/&times;/gi, '×')
        .replace(/&divide;/gi, '÷')
        .replace(/&le;/gi, '≤')
        .replace(/&ge;/gi, '≥')
        .replace(/&ne;/gi, '≠')
        .replace(/&deg;/gi, '°')
        .replace(/&plusmn;/gi, '±')
        .replace(/&#x([0-9a-fA-F]+);/g, (m, hex) => {
          const cp = parseInt(hex, 16);
          return (cp > 0 && cp <= 0x10FFFF) ? String.fromCodePoint(cp) : m;
        })
        .replace(/&#(\d+);/g, (m, dec) => {
          const cp = parseInt(dec, 10);
          return (cp > 0 && cp <= 0x10FFFF) ? String.fromCodePoint(cp) : m;
        })
        .replace(/&amp;/gi, '&');
    }

    function escXml(str) {
      return decodeHtmlEntities(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
    }

    function ommlRun(text, isText = false) {
      if (!text) return '';
      const sty = isText ? '<m:rPr><m:sty m:val="p"/></m:rPr>' : '';
      return `<m:r>${sty}<w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:eastAsia="宋体" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr><m:t xml:space="preserve">${escXml(text)}</m:t></m:r>`;
    }

    function ommlEnsureSlot(xml) {
      return (xml && String(xml).trim()) ? xml : ommlRun('\u200B', true);
    }

    function ommlSup(baseXml, supXml) {
      return `<m:sSup><m:sSupPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:sSupPr><m:e>${ommlEnsureSlot(baseXml)}</m:e><m:sup>${ommlEnsureSlot(supXml)}</m:sup></m:sSup>`;
    }

    function ommlSub(baseXml, subXml) {
      return `<m:sSub><m:sSubPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:sSubPr><m:e>${ommlEnsureSlot(baseXml)}</m:e><m:sub>${ommlEnsureSlot(subXml)}</m:sub></m:sSub>`;
    }

    function ommlSubSup(baseXml, subXml, supXml) {
      return `<m:sSubSup><m:sSubSupPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:sSubSupPr><m:e>${ommlEnsureSlot(baseXml)}</m:e><m:sub>${ommlEnsureSlot(subXml)}</m:sub><m:sup>${ommlEnsureSlot(supXml)}</m:sup></m:sSubSup>`;
    }

    function ommlRad(radicandXml, degXml = '') {
      const safeRad = ommlEnsureSlot(radicandXml);
      if (degXml && String(degXml).trim()) {
        return `<m:rad><m:radPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:radPr><m:deg>${degXml}</m:deg><m:e>${safeRad}</m:e></m:rad>`;
      }
      return `<m:rad><m:radPr><m:degHide m:val="1"/><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:radPr><m:deg/><m:e>${safeRad}</m:e></m:rad>`;
    }

    function ommlFrac(numXml, denXml) {
      return `<m:f><m:fPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:fPr><m:num>${ommlEnsureSlot(numXml)}</m:num><m:den>${ommlEnsureSlot(denXml)}</m:den></m:f>`;
    }

    function ommlDelim(begChr, endChr, innerXml) {
      return `<m:d><m:dPr><m:begChr m:val="${escXml(begChr)}"/><m:endChr m:val="${escXml(endChr)}"/><m:grow m:val="1"/><m:shp m:val="match"/><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:dPr><m:e>${ommlEnsureSlot(innerXml)}</m:e></m:d>`;
    }

    function ommlBar(baseXml, pos = 'top') {
      return `<m:bar><m:barPr><m:pos m:val="${escXml(pos)}"/><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:barPr><m:e>${ommlEnsureSlot(baseXml)}</m:e></m:bar>`;
    }

    function ommlLimUpp(baseXml, limXml) {
      return `<m:limUpp><m:limUppPr><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:limUppPr><m:e>${ommlEnsureSlot(baseXml)}</m:e><m:lim>${ommlEnsureSlot(limXml)}</m:lim></m:limUpp>`;
    }

    function ommlCases(rowsXml) {
      return `<m:d><m:dPr><m:begChr m:val="{"/><m:endChr m:val=""/><m:grow m:val="1"/><m:shp m:val="match"/><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:dPr><m:e><m:eqArr><m:eqArrPr/>${rowsXml}</m:eqArr></m:e></m:d>`;
    }

    function ommlMatrix(rowsCellsXml, colCount = 1, begChr = '', endChr = '') {
      const safeCols = Math.max(1, colCount);
      const mrXml = rowsCellsXml.map(cells => {
        const padded = cells.slice();
        while (padded.length < safeCols) padded.push('');
        return `<m:mr>${padded.map(c => `<m:e>${c}</m:e>`).join('')}</m:mr>`;
      }).join('');
      const mXml = `<m:m><m:mPr><m:mcs><m:mc><m:mcPr><m:count m:val="${safeCols}"/><m:mcJc m:val="center"/></m:mcPr></m:mc></m:mcs><m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:cs="Cambria Math"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></m:ctrlPr></m:mPr>${mrXml}</m:m>`;
      if (begChr || endChr) {
        return ommlDelim(begChr, endChr, mXml);
      }
      return mXml;
    }

    // 独立封装的环境行拆分函数（供 cases 和各类 matrix 共用）：
    // - 严格追踪花括号深度与嵌套 \begin...\end 环境深度
    // - 仅识别真正的 LaTeX 行分隔符 \\（含可选间距如 \\[2pt]）或顶层换行符
    // - 绝不将 \frac、\text、\ne 等单反斜杠命令误判为换行符
    function splitLatexEnvRows(body) {
      const str = String(body || '');
      const rows = [];
      let cur = '';
      let braceDepth = 0;
      let envDepth = 0;
      let i = 0;

      while (i < str.length) {
        if (str[i] === '\\') {
          if (str[i + 1] === '\\') {
            if (braceDepth === 0 && envDepth === 0) {
              rows.push(cur.trim());
              cur = '';
              i += 2;
              while (i < str.length && str[i] === '\\') i++;
              // 跳过可选行距参数如 \\[4pt]
              let tempI = i;
              while (tempI < str.length && (str[tempI] === ' ' || str[tempI] === '\t')) tempI++;
              if (str[tempI] === '[') {
                const closeB = str.indexOf(']', tempI + 1);
                if (closeB !== -1) i = closeB + 1;
              }
              // 若紧接换行符则一并消费，避免产生空行
              while (i < str.length && (str[i] === ' ' || str[i] === '\t')) i++;
              if (str[i] === '\r') i++;
              if (str[i] === '\n') i++;
              continue;
            }
            cur += '\\\\';
            i += 2;
            continue;
          }
          if (str[i + 1] === '{' || str[i + 1] === '}' || str[i + 1] === '&') {
            cur += str.slice(i, i + 2);
            i += 2;
            continue;
          }
          if (str.startsWith('\\begin{', i)) {
            envDepth++;
          } else if (str.startsWith('\\end{', i)) {
            if (envDepth > 0) envDepth--;
          }
          // 保留单反斜杠及其后的命令名或字符
          cur += str[i];
          i++;
          while (i < str.length && /[A-Za-z]/.test(str[i])) {
            cur += str[i];
            i++;
          }
          continue;
        }
        if (str[i] === '{') {
          braceDepth++;
          cur += str[i];
          i++;
          continue;
        }
        if (str[i] === '}') {
          if (braceDepth > 0) braceDepth--;
          cur += str[i];
          i++;
          continue;
        }
        if ((str[i] === '\n' || str[i] === '\r') && braceDepth === 0 && envDepth === 0) {
          if (cur.trim()) {
            rows.push(cur.trim());
            cur = '';
          }
          if (str[i] === '\r' && str[i + 1] === '\n') i += 2;
          else i++;
          continue;
        }
        cur += str[i];
        i++;
      }
      if (cur.trim()) rows.push(cur.trim());
      return rows.filter(Boolean);
    }

    // 独立封装的环境列拆分函数（按顶层未转义的 & 拆分单元格）
    function splitLatexEnvCols(row) {
      const str = String(row || '');
      const cols = [];
      let cur = '';
      let braceDepth = 0;
      let envDepth = 0;
      let i = 0;

      while (i < str.length) {
        if (str[i] === '\\') {
          if (str[i + 1] === '&' || str[i + 1] === '{' || str[i + 1] === '}' || str[i + 1] === '\\') {
            cur += str.slice(i, i + 2);
            i += 2;
            continue;
          }
          if (str.startsWith('\\begin{', i)) envDepth++;
          else if (str.startsWith('\\end{', i) && envDepth > 0) envDepth--;
          cur += str[i];
          i++;
          while (i < str.length && /[A-Za-z]/.test(str[i])) {
            cur += str[i];
            i++;
          }
          continue;
        }
        if (str[i] === '{') {
          braceDepth++;
          cur += str[i];
          i++;
          continue;
        }
        if (str[i] === '}') {
          if (braceDepth > 0) braceDepth--;
          cur += str[i];
          i++;
          continue;
        }
        if (str[i] === '&' && braceDepth === 0 && envDepth === 0) {
          cols.push(cur.trim());
          cur = '';
          i++;
          continue;
        }
        cur += str[i];
        i++;
      }
      cols.push(cur.trim());
      return cols;
    }

    function findMatchingEnvEnd(str, startAfterBegin, envName) {
      const beginTag = `\\begin{${envName}}`;
      const endTag = `\\end{${envName}}`;
      let depth = 1;
      let k = startAfterBegin;
      while (k < str.length) {
        if (str.startsWith(beginTag, k)) {
          depth++;
          k += beginTag.length;
        } else if (str.startsWith(endTag, k)) {
          depth--;
          if (depth === 0) return k;
          k += endTag.length;
        } else {
          k++;
        }
      }
      return -1;
    }

    // 将题库中常见的紧凑分数写法（如 \frac12、\frac18、\frac32）
    // 规范化为 \frac{1}{2}，供 Word 原生公式解析器使用。
    function normalizeCompactFractions(tex) {
      const input = String(tex);
      let out = '';
      let i = 0;

      function skipSpaces(pos) {
        while (pos < input.length && /\s/.test(input[pos])) pos++;
        return pos;
      }

      function readArgument(pos) {
        pos = skipSpaces(pos);
        if (pos >= input.length) return null;
        if (input[pos] === '{') {
          let depth = 0;
          for (let k = pos; k < input.length; k++) {
            if (input[k] === '\\' && (input[k + 1] === '{' || input[k + 1] === '}')) {
              k++;
              continue;
            }
            if (input[k] === '{') depth++;
            else if (input[k] === '}') {
              depth--;
              if (depth === 0) {
                return { value: input.slice(pos + 1, k), end: k + 1 };
              }
            }
          }
          return { value: input.slice(pos + 1), end: input.length };
        }
        if (input[pos] === '\\') {
          let end = pos + 1;
          while (end < input.length && /[A-Za-z]/.test(input[end])) end++;
          if (end === pos + 1 && end < input.length) end++;
          return { value: input.slice(pos, end), end };
        }
        return { value: input[pos], end: pos + 1 };
      }

      while (i < input.length) {
        if (input.startsWith('\\frac', i) && !/[A-Za-z]/.test(input[i + 5] || '')) {
          const num = readArgument(i + 5);
          const den = num ? readArgument(num.end) : null;
          if (num && den) {
            out += '\\frac{' + num.value + '}{' + den.value + '}';
            i = den.end;
            continue;
          }
        }
        out += input[i];
        i++;
      }
      return out;
    }

    function parseLatexInner(tex) {
      // Convert common LaTeX commands to actual math glyphs before building OMML.
      // Use (?![a-zA-Z]) instead of \b so commands followed immediately by digits (e.g. \cdot3, \ne0, \ge3, \langle1) are accurately matched.
      let s = normalizeCompactFractions(String(tex)
        .replace(/\\(?:dfrac|tfrac)(?![a-zA-Z])/g, '\\frac'))
        .replace(/\\%/g, '%')
        .replace(/\\&/g, '&')
        .replace(/\\(?:Big|big|bigg|Bigg)[lrm]?\s*(\\[{}]|\\langle|\\rangle|[(\[\]|)])/g, '$1')
        .replace(/\\underset\{\\cdot\}\{([^{}]*)\}/g, '$1\u0323')
        .replace(/\\dot\{([^{}]*)\}/g, '$1\u0307')
        .replace(/\\dot\s+([0-9A-Za-z])/g, '$1\u0307')
        .replace(/\\,/g, ' ')
        .replace(/\\(?:qquad|quad|enspace)(?![a-zA-Z])/g, '  ')
        .replace(/\\[;:!]/g, ' ')
        .replace(/[\u00a0\u2002-\u200a\u202f\u205f\u3000]/g, ' ')
        .replace(/\\overset\s*\{\s*\\frown\s*\}\s*\{([^{}]*)\}/g, '\\wideparen{$1}')
        .replace(/\\overset\{\\rightarrow\}\{([^{}]*)\}/g, '$1\u20d7')
        .replace(/\\overset\{([^{}]*)\}\{([^{}]*)\}/g, '($1)$2')
        .replace(/\^\s*\{\s*\\circ\s*\}/g, '°')
        .replace(/\^\s*\\circ(?![a-zA-Z])\s*/g, '°')
        .replace(/\^\s*\{\s*°\s*\}/g, '°')
        .replace(/\^\s*°/g, '°')
        .replace(/\\(?:implies|Rightarrow)(?![a-zA-Z])\s*/g, '⇒')
        .replace(/\\(?:iff|Leftrightarrow)(?![a-zA-Z])\s*/g, '⇔')
        .replace(/\\leftrightarrow(?![a-zA-Z])\s*/g, '↔')
        .replace(/\\(?:rightarrow|to)(?![a-zA-Z])\s*/g, '→')
        .replace(/\\leftarrow(?![a-zA-Z])\s*/g, '←')
        .replace(/\\uparrow(?![a-zA-Z])\s*/g, '↑')
        .replace(/\\downarrow(?![a-zA-Z])\s*/g, '↓')
        .replace(/\\otimes(?![a-zA-Z])\s*/g, '⊗')
        .replace(/\\oplus(?![a-zA-Z])\s*/g, '⊕')
        .replace(/\\odot(?![a-zA-Z])\s*/g, '⊙')
        .replace(/\\langle(?![a-zA-Z])\s*/g, '⟨')
        .replace(/\\rangle(?![a-zA-Z])\s*/g, '⟩')
        .replace(/\\Omega(?![a-zA-Z])\s*/g, 'Ω')
        .replace(/\\Phi(?![a-zA-Z])\s*/g, 'Φ')
        .replace(/\\checkmark(?![a-zA-Z])\s*/g, '✓')
        .replace(/\\varnothing(?![a-zA-Z])\s*/g, '∅')
        .replace(/\\blacksquare(?![a-zA-Z])\s*/g, '■')
        .replace(/\\star(?![a-zA-Z])\s*/g, '⋆')
        .replace(/\\ast(?![a-zA-Z])\s*/g, '∗')
        .replace(/\\sum(?![a-zA-Z])\s*/g, '∑')
        .replace(/\\backsim(?![a-zA-Z])\s*/g, '∽')
        .replace(/\\sim(?![a-zA-Z])\s*/g, '∽')
        .replace(/\\angle(?![a-zA-Z])\s*/g, '∠')
        .replace(/\\circ(?![a-zA-Z])\s*/g, '°')
        .replace(/\\parallel(?![a-zA-Z])\s*/g, '∥')
        .replace(/\\perp(?![a-zA-Z])\s*/g, '⊥')
        .replace(/\\cong(?![a-zA-Z])\s*/g, '≅')
        .replace(/\\alpha(?![a-zA-Z])\s*/g, 'α')
        .replace(/\\beta(?![a-zA-Z])\s*/g, 'β')
        .replace(/\\gamma(?![a-zA-Z])\s*/g, 'γ')
        .replace(/\\theta(?![a-zA-Z])\s*/g, 'θ')
        .replace(/\\lambda(?![a-zA-Z])\s*/g, 'λ')
        .replace(/\\mu(?![a-zA-Z])\s*/g, 'μ')
        .replace(/\\rho(?![a-zA-Z])\s*/g, 'ρ')
        .replace(/\\eta(?![a-zA-Z])\s*/g, 'η')
        .replace(/\\sigma(?![a-zA-Z])\s*/g, 'σ')
        .replace(/\\omega(?![a-zA-Z])\s*/g, 'ω')
        .replace(/\\pi(?![a-zA-Z])\s*/g, 'π')
        .replace(/\\pm(?![a-zA-Z])\s*/g, '±')
        .replace(/\\mp(?![a-zA-Z])\s*/g, '∓')
        .replace(/\\leq?(?![a-zA-Z])\s*/g, '≤')
        .replace(/\\geq?(?![a-zA-Z])\s*/g, '≥')
        .replace(/\\lt(?![a-zA-Z])\s*/g, '<')
        .replace(/\\gt(?![a-zA-Z])\s*/g, '>')
        .replace(/\\notin(?![a-zA-Z])\s*/g, '∉')
        .replace(/\\in(?![a-zA-Z])\s*/g, '∈')
        .replace(/\\infty(?![a-zA-Z])\s*/g, '∞')
        .replace(/\\cdots(?![a-zA-Z])\s*/g, '⋯')
        .replace(/\\dots(?![a-zA-Z])\s*/g, '…')
        .replace(/\\cdot(?![a-zA-Z])\s*/g, '·')
        .replace(/\\times(?![a-zA-Z])\s*/g, '×')
        .replace(/\\div(?![a-zA-Z])\s*/g, '÷')
        .replace(/\\neq?(?![a-zA-Z])\s*/g, '≠')
        .replace(/\\approx(?![a-zA-Z])\s*/g, '≈')
        .replace(/\\because(?![a-zA-Z])\s*/g, '∵')
        .replace(/\\therefore(?![a-zA-Z])\s*/g, '∴')
        .replace(/\\triangle(?![a-zA-Z])\s*/g, '△')
        .replace(/\\Delta(?![a-zA-Z])\s*/g, 'Δ')
        .replace(/\\square(?![a-zA-Z])\s*/g, '□')
        .replace(/\\Box(?![a-zA-Z])\s*/g, '□')
        .replace(/\\underbrace\{([^{}]*)\}_\{([^{}]*)\}/g, '$1（共 $2）')
        .replace(/\\underbrace\{([^{}]*)\}/g, '$1')
        .replace(/_\{\s*\^\{([^{}]*)\}\s*\}/g, '_{$1}')
        .replace(/\^\{\s*\^(?:\{([^{}]*)\}|([0-9a-zA-Z+\-]+))\s*\}/g, '^{$1$2}')
        .replace(/_\{\s*\}|\^\{\s*\}/g, '')
        .replace(/(?<!\\)\\[ \t]+/g, ' ')
        .trim();

      function readBraceGroup(str, i) {
        let depth = 0;
        let start = i + 1;
        for (let k = i; k < str.length; k++) {
          if (str[k] === '\\' && (str[k + 1] === '{' || str[k + 1] === '}')) {
            k++;
            continue;
          }
          if (str[k] === '{') depth++;
          else if (str[k] === '}') {
            depth--;
            if (depth === 0) return { content: str.slice(start, k), nextIdx: k + 1 };
          }
        }
        return { content: str.slice(start), nextIdx: str.length };
      }

      function readDelimiterToken(str, pos) {
        while (pos < str.length && str[pos] === ' ') pos++;
        if (pos >= str.length) return { chr: '', nextIdx: pos };
        if (str.startsWith('\\{', pos)) return { chr: '{', nextIdx: pos + 2 };
        if (str.startsWith('\\}', pos)) return { chr: '}', nextIdx: pos + 2 };
        if (str.startsWith('\\langle', pos)) return { chr: '⟨', nextIdx: pos + 7 };
        if (str.startsWith('\\rangle', pos)) return { chr: '⟩', nextIdx: pos + 7 };
        if (str.startsWith('\\vert', pos)) return { chr: '|', nextIdx: pos + 5 };
        if (str.startsWith('\\Vert', pos)) return { chr: '‖', nextIdx: pos + 5 };
        if (str[pos] === '.') return { chr: '', nextIdx: pos + 1 };
        return { chr: str[pos], nextIdx: pos + 1 };
      }

      const atoms = [];
      let i = 0;
      while (i < s.length) {
        if (s.startsWith('\\begin{cases}', i)) {
          const bodyStart = i + 13;
          const endIdx = findMatchingEnvEnd(s, bodyStart, 'cases');
          const body = endIdx !== -1 ? s.slice(bodyStart, endIdx) : s.slice(bodyStart);
          const rows = splitLatexEnvRows(body);
          const eqArrInner = rows.map(r => {
            const cols = splitLatexEnvCols(r);
            const rowXml = cols.map(c => parseLatexInner(c)).join(ommlRun('　', true));
            return `<m:e>${rowXml}</m:e>`;
          }).join('');
          atoms.push(ommlCases(eqArrInner));
          i = endIdx !== -1 ? endIdx + 11 : s.length;
        } else if (/^\\begin\{(p?matrix|bmatrix|Bmatrix|vmatrix|Vmatrix)\}/.test(s.slice(i))) {
          const envMatch = s.slice(i).match(/^\\begin\{(p?matrix|bmatrix|Bmatrix|vmatrix|Vmatrix)\}/);
          const envName = envMatch[1];
          const bodyStart = i + envMatch[0].length;
          const endIdx = findMatchingEnvEnd(s, bodyStart, envName);
          const body = endIdx !== -1 ? s.slice(bodyStart, endIdx) : s.slice(bodyStart);
          const rawRows = splitLatexEnvRows(body);
          let maxCols = 1;
          const parsedRows = rawRows.map(r => {
            const cols = splitLatexEnvCols(r);
            if (cols.length > maxCols) maxCols = cols.length;
            return cols.map(c => parseLatexInner(c));
          });
          const delimMap = {
            matrix: ['', ''],
            pmatrix: ['(', ')'],
            bmatrix: ['[', ']'],
            Bmatrix: ['{', '}'],
            vmatrix: ['|', '|'],
            Vmatrix: ['‖', '‖']
          };
          const [begChr, endChr] = delimMap[envName] || ['', ''];
          atoms.push(ommlMatrix(parsedRows, maxCols, begChr, endChr));
          i = endIdx !== -1 ? endIdx + envName.length + 6 : s.length;
        } else if (s.startsWith('\\\\', i)) {
          atoms.push(ommlRun(' '));
          i += 2;
        } else if (s.startsWith('\\{', i)) {
          atoms.push(ommlRun('{'));
          i += 2;
        } else if (s.startsWith('\\}', i)) {
          atoms.push(ommlRun('}'));
          i += 2;
        } else if (s.startsWith('\\wideparen', i) && !/[A-Za-z]/.test(s[i + 10] || '')) {
          let nextI = i + 10;
          while (nextI < s.length && s[nextI] === ' ') nextI++;
          if (s[nextI] === '{') {
            const g = readBraceGroup(s, nextI);
            atoms.push(ommlLimUpp(parseLatexInner(g.content), ommlRun('⌢', true)));
            i = g.nextIdx;
          } else if (nextI < s.length) {
            atoms.push(ommlLimUpp(ommlRun(s[nextI]), ommlRun('⌢', true)));
            i = nextI + 1;
          } else {
            i = nextI;
          }
        } else if (s.startsWith('\\overline', i) && !/[A-Za-z]/.test(s[i + 9] || '')) {
          let nextI = i + 9;
          while (nextI < s.length && s[nextI] === ' ') nextI++;
          if (s[nextI] === '{') {
            const g = readBraceGroup(s, nextI);
            atoms.push(ommlBar(parseLatexInner(g.content), 'top'));
            i = g.nextIdx;
          } else if (nextI < s.length) {
            atoms.push(ommlBar(ommlRun(s[nextI]), 'top'));
            i = nextI + 1;
          } else {
            i = nextI;
          }
        } else if (s.startsWith('\\text{', i) || s.startsWith('\\mathrm{', i) || s.startsWith('\\mathbf{', i)) {
          const cmdLen = s.startsWith('\\text{', i) ? 5 : 7;
          const g = readBraceGroup(s, i + cmdLen);
          atoms.push(ommlRun(g.content, true));
          i = g.nextIdx;
        } else if (/^\\(min|max|sin|cos|tan|log|ln)(?![a-zA-Z])/.test(s.slice(i))) {
          const fnMatch = s.slice(i).match(/^\\(min|max|sin|cos|tan|log|ln)(?![a-zA-Z])/);
          atoms.push(ommlRun(fnMatch[1], true));
          i += fnMatch[0].length;
        } else if (s.startsWith('\\sqrt', i) && !/[A-Za-z]/.test(s[i + 5] || '')) {
          let nextI = i + 5;
          while (nextI < s.length && s[nextI] === ' ') nextI++;
          let degXml = '';
          if (s[nextI] === '[') {
            const closeBracket = s.indexOf(']', nextI + 1);
            if (closeBracket !== -1) {
              degXml = parseLatexInner(s.slice(nextI + 1, closeBracket));
              nextI = closeBracket + 1;
              while (nextI < s.length && s[nextI] === ' ') nextI++;
            }
          }
          if (s[nextI] === '{') {
            const g = readBraceGroup(s, nextI);
            atoms.push(ommlRad(parseLatexInner(g.content), degXml));
            i = g.nextIdx;
          } else if (nextI < s.length) {
            atoms.push(ommlRad(ommlRun(s[nextI]), degXml));
            i = nextI + 1;
          } else {
            i = nextI;
          }
        } else if (s.startsWith('\\frac{', i)) {
          const g1 = readBraceGroup(s, i + 5);
          let nextI = g1.nextIdx;
          while (nextI < s.length && s[nextI] === ' ') nextI++;
          if (s[nextI] === '{') {
            const g2 = readBraceGroup(s, nextI);
            atoms.push(ommlFrac(parseLatexInner(g1.content), parseLatexInner(g2.content)));
            i = g2.nextIdx;
          } else {
            atoms.push(ommlRun(g1.content));
            i = nextI;
          }
        } else if (s.startsWith('\\left', i) && !/[A-Za-z]/.test(s[i + 5] || '')) {
          const begTok = readDelimiterToken(s, i + 5);
          const begChr = begTok.chr;
          i = begTok.nextIdx;
          let depth = 1;
          let startInner = i;
          let endInner = s.length;
          let endChr = begChr === '(' ? ')' : (begChr === '[' ? ']' : (begChr === '{' ? '}' : begChr));
          let afterRight = s.length;
          while (i < s.length) {
            if (s.startsWith('\\left', i) && !/[A-Za-z]/.test(s[i + 5] || '')) {
              depth++;
              i += 5;
            } else if (s.startsWith('\\right', i) && !/[A-Za-z]/.test(s[i + 6] || '')) {
              depth--;
              if (depth === 0) {
                endInner = i;
                const endTok = readDelimiterToken(s, i + 6);
                endChr = endTok.chr;
                afterRight = endTok.nextIdx;
                break;
              }
              i += 6;
            } else {
              i++;
            }
          }
          const innerStr = s.slice(startInner, endInner);
          atoms.push(ommlDelim(begChr, endChr, parseLatexInner(innerStr)));
          i = afterRight;
        } else if (s[i] === '\\' && /[A-Za-z]/.test(s[i + 1] || '')) {
          // 未被前置映射消耗的命令：保持完整命令标记，不拆碎为单字符，也不静默丢弃
          let endCmd = i + 1;
          while (endCmd < s.length && /[A-Za-z]/.test(s[endCmd])) endCmd++;
          atoms.push(ommlRun(s.slice(i, endCmd), true));
          i = endCmd;
        } else if (s[i] === '(' || s[i] === '[') {
          const begChr = s[i];
          const endChr = begChr === '(' ? ')' : ']';
          let depth = 1;
          let k = i + 1;
          while (k < s.length && depth > 0) {
            if (s[k] === begChr) depth++;
            else if (s[k] === endChr) depth--;
            k++;
          }
          if (depth === 0) {
            const innerStr = s.slice(i + 1, k - 1);
            if (begChr === '(' && innerStr.trim() === '') {
              atoms.push(ommlRun('(\u00A0\u00A0)', true));
            } else if (/\\(?:frac|dfrac|tfrac|sqrt|begin)(?![a-zA-Z])/.test(innerStr)) {
              atoms.push(ommlDelim(begChr, endChr, parseLatexInner(innerStr)));
            } else {
              atoms.push(ommlRun(begChr) + parseLatexInner(innerStr) + ommlRun(endChr));
            }
            i = k;
          } else {
            atoms.push(ommlRun(begChr));
            i++;
          }
        } else if (s[i] === '|') {
          let matchBar = -1;
          let bDepth = 0;
          let pDepth = 0;
          for (let scan = i + 1; scan < s.length; scan++) {
            const ch = s[scan];
            if (ch === '\\' && (s[scan + 1] === '{' || s[scan + 1] === '}' || s[scan + 1] === '|')) {
              scan++;
              continue;
            }
            if (ch === '{') bDepth++;
            else if (ch === '}') {
              bDepth--;
              if (bDepth < 0) break;
            } else if (ch === '(' || ch === '[') pDepth++;
            else if (ch === ')' || ch === ']') {
              pDepth--;
              if (pDepth < 0) break;
            } else if (ch === '|' && bDepth === 0 && pDepth === 0) {
              matchBar = scan;
              break;
            }
          }
          if (matchBar > i + 1) {
            const innerStr = s.slice(i + 1, matchBar);
            atoms.push(ommlDelim('|', '|', parseLatexInner(innerStr)));
            i = matchBar + 1;
          } else {
            atoms.push(ommlRun('|'));
            i++;
          }
        } else if (s[i] === '{') {
          const g = readBraceGroup(s, i);
          atoms.push(parseLatexInner(g.content));
          i = g.nextIdx;
        } else if (s[i] === '_') {
          i++;
          let subXml = '';
          if (i < s.length && s[i] === '{') {
            const g = readBraceGroup(s, i);
            subXml = parseLatexInner(g.content);
            i = g.nextIdx;
          } else if (i < s.length) {
            subXml = ommlRun(s[i]);
            i++;
          }
          const prevAtom = atoms.length > 0 ? atoms.pop() : ommlRun('\u200B', true);
          if (i < s.length && s[i] === '^') {
            i++;
            let supXml = '';
            if (i < s.length && s[i] === '{') {
              const g = readBraceGroup(s, i);
              supXml = parseLatexInner(g.content);
              i = g.nextIdx;
            } else if (i < s.length) {
              supXml = ommlRun(s[i]);
              i++;
            }
            atoms.push(ommlSubSup(prevAtom, subXml, supXml));
          } else {
            atoms.push(ommlSub(prevAtom, subXml));
          }
        } else if (s[i] === '^') {
          i++;
          let supXml = '';
          if (i < s.length && s[i] === '{') {
            const g = readBraceGroup(s, i);
            supXml = parseLatexInner(g.content);
            i = g.nextIdx;
          } else if (i < s.length) {
            supXml = ommlRun(s[i]);
            i++;
          }
          const prevAtom = atoms.length > 0 ? atoms.pop() : ommlRun('\u200B', true);
          if (i < s.length && s[i] === '_') {
            i++;
            let subXml = '';
            if (i < s.length && s[i] === '{') {
              const g = readBraceGroup(s, i);
              subXml = parseLatexInner(g.content);
              i = g.nextIdx;
            } else if (i < s.length) {
              subXml = ommlRun(s[i]);
              i++;
            }
            atoms.push(ommlSubSup(prevAtom, subXml, supXml));
          } else {
            atoms.push(ommlSup(prevAtom, supXml));
          }
        } else if (/^(?:kWh|km\/h|m\/min|m\/s|cm|dm|mm|km|nm|kg|mg|min|mL|ml|kW|Rt)(?![a-zA-Z])/.test(s.slice(i))) {
          const unitMatch = s.slice(i).match(/^(?:kWh|km\/h|m\/min|m\/s|cm|dm|mm|km|nm|kg|mg|min|mL|ml|kW|Rt)(?![a-zA-Z])/);
          atoms.push(ommlRun(unitMatch[0], true));
          i += unitMatch[0].length;
        } else if (s[i] === 'L' && !/[a-zA-Z]/.test(s[i + 1] || '') && /[0-9}]\s*$/.test(s.slice(0, i))) {
          atoms.push(ommlRun('L', true));
          i++;
        } else if (/[0-9a-zA-Z.]/.test(s[i])) {
          let start = i;
          if (/[0-9.]/.test(s[i])) {
            while (i < s.length && /[0-9.]/.test(s[i])) i++;
          } else {
            i++;
          }
          atoms.push(ommlRun(s.slice(start, i)));
        } else if (/[\u3000-\u303F\u4E00-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/.test(s[i])) {
          let start = i;
          while (i < s.length && /[\u3000-\u303F\u4E00-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/.test(s[i])) i++;
          atoms.push(ommlRun(s.slice(start, i), true));
        } else {
          atoms.push(ommlRun(s[i]));
          i++;
        }
      }
      return atoms.join('');
    }

    function latexToOmml(tex) {
      return `<m:oMath>${parseLatexInner(tex)}</m:oMath>`;
    }

    if (typeof window !== 'undefined') {
      window.splitLatexEnvRows = splitLatexEnvRows;
      window.splitLatexEnvCols = splitLatexEnvCols;
      window.normalizeCompactFractions = normalizeCompactFractions;
      window.parseLatexInner = parseLatexInner;
      window.latexToOmml = latexToOmml;
    }

    function textWithMathToRuns(text, opts = {}) {
      const sz = opts.sz || 21;
      const bold = opts.bold ? '<w:b/><w:bCs/>' : '';
      const color = opts.color ? `<w:color w:val="${opts.color}"/>` : '';
      const font = opts.font || '宋体';
      const rPr = `<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="${font}" w:cs="Times New Roman"/>${bold}${color}<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr>`;

      const parts = String(text).split(/\$([^$]+)\$/g);
      let xml = '';
      for (let i = 0; i < parts.length; i++) {
        if (i % 2 === 0) {
          const t = parts[i];
          if (t) {
            xml += `<w:r>${rPr}<w:t xml:space="preserve">${escXml(t)}</w:t></w:r>`;
          }
        } else {
          let expr = parts[i].trim();
          let prefixText = '';
          let suffixText = '';
          if (expr.startsWith('=')) {
            prefixText = ' = ';
            expr = expr.slice(1).trim();
          }
          if (expr.endsWith('=')) {
            suffixText = ' = ';
            expr = expr.slice(0, -1).trim();
          }
          if (prefixText) xml += `<w:r>${rPr}<w:t xml:space="preserve">${escXml(prefixText)}</w:t></w:r>`;
          if (expr) xml += latexToOmml(expr);
          if (suffixText) xml += `<w:r>${rPr}<w:t xml:space="preserve">${escXml(suffixText)}</w:t></w:r>`;
        }
      }
      return xml;
    }

    // 仅匹配语法合法的真实 HTML 标签（要求标签名后紧跟空白属性、/ 或 >），
    // 绝不误吞数学不等式如 $a<b$...$c>d$ 或 <10、<c_{铝} 等小于号文本
    const SAFE_BLOCK_END_HTML_RE = /<\/(?:p|li|h[1-6]|tr|blockquote|pre|section|article|header|footer|figure|figcaption)\s*>/gi;
    const SAFE_HR_HTML_RE = /<hr(?:\s+[^<>]*?)?\s*\/?>/gi;
    const SAFE_STRIP_ALL_HTML_RE = /<\/?(?:span|div|p|b|strong|i|em|u|s|del|ins|sub|sup|font|small|big|center|blockquote|pre|code|ul|ol|li|h[1-6]|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|a|hr|section|article|header|footer|nav|main|figure|figcaption|label)(?:\s+[^<>]*?)?\s*\/?>/gi;
    // 保留 <b>/<strong>/<u> 供 Word run 级加粗与下划线渲染，其余非图片标签安全剥离
    const SAFE_STRIP_EXCEPT_INLINE_FMT_RE = /<\/?(?:span|div|p|i|em|s|del|ins|font|small|big|center|blockquote|pre|code|ul|ol|li|h[1-6]|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|a|hr|section|article|header|footer|nav|main|figure|figcaption|label)(?:\s+[^<>]*?)?\s*\/?>/gi;

    function convertHtmlSubSupToMath(str) {
      return String(str)
        .replace(/<sup(?:\s+[^<>]*?)?>([^{}<>$]+)<\/sup>/gi, (_, inner) => `$^{${inner.trim()}}$`)
        .replace(/<sub(?:\s+[^<>]*?)?>([^{}<>$]+)<\/sub>/gi, (_, inner) => `$_{${inner.trim()}}$`)
        .replace(/<\/?(?:sub|sup)(?:\s+[^<>]*?)?>/gi, '');
    }

    function splitHtmlBlocks(htmlStr) {
      let s = convertHtmlSubSupToMath(htmlStr)
        .replace(/<div\s+class=['"][^'"]*grid[^'"]*['"][^>]*>([\s\S]*?)<\/div>\s*<\/div>/g, (match) => {
          const items = [];
          const re = /<div>([\s\S]*?)<\/div>/g;
          let m;
          while ((m = re.exec(match)) !== null) {
            items.push(m[1].trim());
          }
          if (items.length > 0) {
            const rows = [];
            for (let i = 0; i < items.length; i += 3) {
              rows.push('　　' + items.slice(i, i + 3).join('　　　　'));
            }
            return '\n' + rows.join('\n');
          }
          return match;
        })
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(SAFE_HR_HTML_RE, '\n')
        .replace(SAFE_BLOCK_END_HTML_RE, '\n')
        .replace(/<\/div>\s*<div(?:\s+[^<>]*?)?>/gi, '\n')
        .replace(/<div(?:\s+[^<>]*?)?>/gi, '\n')
        .replace(/<\/div\s*>/gi, '')
        .replace(SAFE_STRIP_ALL_HTML_RE, '');
      return s.split('\n').map(l => l.trim()).filter(Boolean);
    }

    // 注意：不在段落级输出 <w:keepNext/> / <w:keepLines/>，
    // 因为中文版 Word 默认开启段落标记时会在任何含分页控制属性的段落题号前渲染黑色小方块 ▪，
    // 且串联 keepNext 会导致带图题或选择题整块跨页留出大片空白。
    function makeParagraph(runsXml, pOpts = {}) {
      const align = pOpts.align ? `<w:jc w:val="${pOpts.align}"/>` : '';
      const textAlign = pOpts.textAlign ? `<w:textAlignment w:val="${pOpts.textAlign}"/>` : '';
      const before = pOpts.before !== undefined ? ` w:before="${pOpts.before}"` : ' w:before="60"';
      const after = pOpts.after !== undefined ? ` w:after="${pOpts.after}"` : ' w:after="60"';
      const line = pOpts.line || 320;
      const indent = pOpts.indent
        ? `<w:ind w:left="${pOpts.indent}"${pOpts.hanging ? ` w:hanging="${pOpts.hanging}"` : ''}/>`
        : '';
      const borderBottom = pOpts.borderBottom ? `<w:pBdr><w:bottom w:val="${pOpts.borderBottom}" w:sz="6" w:space="4" w:color="333333"/></w:pBdr>` : '';
      return `<w:p><w:pPr>${borderBottom}<w:spacing${before}${after} w:line="${line}" w:lineRule="auto"/>${indent}${align}${textAlign}</w:pPr>${runsXml}</w:p>`;
    }

    function makeDrawingXml(rId, cx = '2232000', cy = '600923', docPrId = 1) {
      return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="${docPrId}" name="Picture ${docPrId}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${docPrId}" name="image${docPrId}.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"/></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
    }

    function base64ToUint8Array(b64) {
      const binStr = atob(b64);
      const len = binStr.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = binStr.charCodeAt(i);
      return bytes;
    }

    function getImageDimensionsFromBytes(bytes) {
      if (!bytes || bytes.length < 16) return null;
      // PNG: 89 50 4E 47 0D 0A 1A 0A, IHDR width/height at offset 16..23
      if (bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) {
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const width = view.getUint32(16, false);
        const height = view.getUint32(20, false);
        if (width > 0 && height > 0) return { width, height };
      }
      // GIF: GIF87a / GIF89a
      if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) {
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const width = view.getUint16(6, true);
        const height = view.getUint16(8, true);
        if (width > 0 && height > 0) return { width, height };
      }
      // WebP: RIFF....WEBP (VP8 / VP8L / VP8X)
      if (bytes.length >= 30
        && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
        && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) {
        const chunk = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
        if (chunk === 'VP8X') {
          const width = 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16));
          const height = 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16));
          if (width > 0 && height > 0) return { width, height };
        } else if (chunk === 'VP8 ' && bytes[23] === 0x9D && bytes[24] === 0x01 && bytes[25] === 0x2A) {
          const width = (bytes[26] | (bytes[27] << 8)) & 0x3FFF;
          const height = (bytes[28] | (bytes[29] << 8)) & 0x3FFF;
          if (width > 0 && height > 0) return { width, height };
        } else if (chunk === 'VP8L' && bytes[20] === 0x2F) {
          const b0 = bytes[21], b1 = bytes[22], b2 = bytes[23], b3 = bytes[24];
          const width = 1 + (((b1 & 0x3F) << 8) | b0);
          const height = 1 + (((b3 & 0x0F) << 10) | (b2 << 2) | ((b1 & 0xC0) >> 6));
          if (width > 0 && height > 0) return { width, height };
        }
      }
      // JPEG: FF D8 ... SOF0..SOF15 (supports 0xFF fill bytes & standalone markers)
      if (bytes[0] === 0xFF && bytes[1] === 0xD8) {
        let offset = 2;
        while (offset + 4 < bytes.length) {
          if (bytes[offset] !== 0xFF) { offset++; continue; }
          while (offset < bytes.length && bytes[offset] === 0xFF) offset++;
          if (offset >= bytes.length) break;
          const marker = bytes[offset++];
          if (marker === 0xD9 || marker === 0xDA) break;
          if (marker === 0x00 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD8)) continue;
          if (offset + 2 > bytes.length) break;
          const segLen = (bytes[offset] << 8) | bytes[offset + 1];
          if (segLen < 2) break;
          if (marker >= 0xC0 && marker <= 0xCF && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC) {
            if (offset + 7 <= bytes.length) {
              const height = (bytes[offset + 3] << 8) | bytes[offset + 4];
              const width = (bytes[offset + 5] << 8) | bytes[offset + 6];
              if (width > 0 && height > 0) return { width, height };
            }
            break;
          }
          offset += segLen;
        }
      }
      return null;
    }

    function detectImageExtensionFromBytes(bytes, src = '') {
      if (bytes && bytes.length >= 12) {
        if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return 'png';
        if (bytes[0] === 0xFF && bytes[1] === 0xD8) return 'jpeg';
        if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return 'gif';
        if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
          && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return 'webp';
      } else if (bytes && bytes.length >= 4) {
        if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return 'png';
        if (bytes[0] === 0xFF && bytes[1] === 0xD8) return 'jpeg';
        if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return 'gif';
      }
      const lower = String(src || '').toLowerCase();
      if (lower.includes('image/jpeg') || lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'jpeg';
      if (lower.includes('image/gif') || lower.endsWith('.gif')) return 'gif';
      if (lower.includes('image/webp') || lower.endsWith('.webp')) return 'webp';
      return 'png';
    }

    const IMAGE_BASE64_PARTS = [
      'js/data/images-base64-part1.js',
      'js/data/images-base64-part2.js',
      'js/data/images-base64-part3.js',
      'js/data/images-base64-part4.js'
    ];

    async function ensureImageBase64Loaded() {
      window.IMAGE_BASE64_MAP = window.IMAGE_BASE64_MAP || {};
      window._imageBase64LoadedParts = window._imageBase64LoadedParts || new Set();
      window._imageBase64PendingLoads = window._imageBase64PendingLoads || new Map();

      if (window._imageBase64AllPartsLoaded && IMAGE_BASE64_PARTS.every(src => window._imageBase64LoadedParts.has(src))) {
        window._imageBase64LastResult = { ok: true, failedParts: [] };
        return window.IMAGE_BASE64_MAP;
      }

      function loadPart(src) {
        if (window._imageBase64LoadedParts.has(src)) {
          return Promise.resolve({ src, ok: true });
        }
        if (window._imageBase64PendingLoads.has(src)) {
          return window._imageBase64PendingLoads.get(src);
        }

        const promise = new Promise((resolve) => {
          let settled = false;
          const finish = (ok, scriptEl) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            window._imageBase64PendingLoads.delete(src);
            if (ok) {
              if (scriptEl) scriptEl.dataset.loaded = 'true';
              window._imageBase64LoadedParts.add(src);
            } else {
              console.warn('Failed to load image map chunk:', src);
              if (scriptEl && scriptEl.parentNode) {
                scriptEl.parentNode.removeChild(scriptEl);
              }
            }
            resolve({ src, ok });
          };

          const existing = document.querySelector(`script[src="${src}"]`);
          if (existing && existing.dataset.loaded === 'true') {
            window._imageBase64LoadedParts.add(src);
            window._imageBase64PendingLoads.delete(src);
            resolve({ src, ok: true });
            return;
          }
          if (existing && existing.parentNode) {
            existing.parentNode.removeChild(existing);
          }

          const s = document.createElement('script');
          s.src = src;
          s.async = true;
          const timer = setTimeout(() => finish(false, s), 15000);
          s.onload = () => finish(true, s);
          s.onerror = () => finish(false, s);
          document.body.appendChild(s);
        });

        window._imageBase64PendingLoads.set(src, promise);
        return promise;
      }

      const results = await Promise.all(IMAGE_BASE64_PARTS.map(loadPart));
      const failedParts = results.filter(r => !r.ok).map(r => r.src);
      window._imageBase64AllPartsLoaded = failedParts.length === 0 && IMAGE_BASE64_PARTS.every(src => window._imageBase64LoadedParts.has(src));
      window._imageBase64LastResult = {
        ok: window._imageBase64AllPartsLoaded,
        failedParts
      };

      return window.IMAGE_BASE64_MAP;
    }
    window.ensureImageBase64Loaded = ensureImageBase64Loaded;

    async function exportWordDoc(paperOverride = null) {
      const hasOverride = Boolean(paperOverride && Array.isArray(paperOverride.questionIds));
      const isOverridePhysics = hasOverride && paperOverride.subject === 'physics';
      if (isOverridePhysics && typeof window.ensurePhysicsDataLoaded === 'function') {
        try { await window.ensurePhysicsDataLoaded(); } catch (_) {}
      } else if (!isOverridePhysics && !(typeof isPhysicsSubject === 'function' && isPhysicsSubject() && !hasOverride)) {
        if (!window.__MATH_FULL_BANK_LOADED__ && typeof window.ensureFullMathBankLoaded === 'function') {
          try { await window.ensureFullMathBankLoaded(); } catch (_) {}
        }
        if (hasOverride && paperOverride.paperType === 'ab_spaced' && !paperOverride.abConfig && typeof window.ensureAbSpacedDataLoaded === 'function') {
          try {
            await window.ensureAbSpacedDataLoaded();
            const hydrated = (window.AB_SPACED_CURATED_PAPERS || []).find(p => p.id === paperOverride.id);
            if (hydrated && hydrated.abConfig) {
              paperOverride.abConfig = JSON.parse(JSON.stringify(hydrated.abConfig));
            }
          } catch (_) {}
        }
      }
      let selected = [];
      if (hasOverride) {
        const srcBank = isOverridePhysics
          ? (window.PHYSICS_QUESTION_BANK || window.QUESTION_BANK || [])
          : ((window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
              ? window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
              : (window.QUESTION_BANK || []));
        const byId = new Map(srcBank.map(q => [q.id, q]));
        selected = paperOverride.questionIds.map(id => byId.get(id)).filter(Boolean);
      } else {
        selected = getSelectedQuestions();
      }
      if (selected.length === 0) {
        showToast('试卷为空，请先选题', 'warn');
        return;
      }

      const isTeacher = hasOverride
        ? ((paperOverride.paperViewMode || state.paperViewMode) === 'teacher')
        : (state.paperViewMode === 'teacher');
      const activeAbConfig = (hasOverride && paperOverride.paperType === 'ab_spaced' && paperOverride.abConfig)
        ? paperOverride.abConfig
        : (!hasOverride && window.ABPaperModule && typeof window.ABPaperModule.isAbModeActive === 'function' && window.ABPaperModule.isAbModeActive()
            ? window.ABPaperModule.getActiveAbConfig()
            : null);
      const isAbResearchMode = (typeof state === 'undefined' || state.abViewMode !== 'student_print');
      const isDouble = hasOverride
        ? Boolean(paperOverride.isDoubleColumn)
        : state.isDoubleColumn;
      const orderMode = hasOverride
        ? (paperOverride.paperOrderMode || 'type')
        : state.paperOrderMode;
      const answerHeightsMap = hasOverride
        ? (paperOverride.answerSpaceHeights || {})
        : (state.answerSpaceHeights || {});

      const mediaFiles = [];
      const relsExtra = [];
      let imgCounter = 1;

      // 1. Collect only images actually needed for the current paper
      window._wordImageBytesCache = window._wordImageBytesCache || new Map();
      window._wordSvgLogicalDimsCache = window._wordSvgLogicalDimsCache || new Map();
      const imageBufferCache = new Map();
      const svgLogicalDimsCache = window._wordSvgLogicalDimsCache;
      const imageSrcList = new Set();

      function parseSvgIntrinsicDimensions(svgDataUri) {
        try {
          if (typeof svgDataUri !== 'string' || !svgDataUri.startsWith('data:image/svg+xml')) return null;
          const comma = svgDataUri.indexOf(',');
          if (comma === -1) return null;
          const meta = svgDataUri.slice(0, comma);
          const body = svgDataUri.slice(comma + 1);
          const svgText = meta.includes(';base64') ? atob(body) : decodeURIComponent(body);
          if (!svgText) return null;
          const vb = svgText.match(/viewBox=["']([^"']+)["']/i);
          if (vb) {
            const nums = vb[1].trim().split(/[\s,]+/).map(Number);
            if (nums.length === 4 && nums[2] > 0 && nums[3] > 0) {
              return { width: Math.round(nums[2]), height: Math.round(nums[3]) };
            }
          }
          const wm = svgText.match(/\bwidth=["']([\d.]+)/i);
          const hm = svgText.match(/\bheight=["']([\d.]+)/i);
          if (wm && hm && Number(wm[1]) > 0 && Number(hm[1]) > 0) {
            return { width: Math.round(Number(wm[1])), height: Math.round(Number(hm[1])) };
          }
        } catch (_) {}
        return null;
      }

      function collectSrcs(text) {
        if (!text) return;
        const re = /<img[^>]+src=["']([^"']+)["']/gi;
        let m;
        while ((m = re.exec(text)) !== null) {
          imageSrcList.add(m[1]);
        }
      }

      for (const q of selected) {
        collectSrcs(q.stem);
        if (q.image) imageSrcList.add(q.image);
        if (q.options) q.options.forEach(collectSrcs);
        if (isTeacher || activeAbConfig) {
          collectSrcs(q.answer);
          collectSrcs(q.analysis);
          collectSrcs(q.detail);
        }
      }
      if (activeAbConfig && activeAbConfig.sheets) {
        ['A', 'B'].forEach(sk => {
          (activeAbConfig.sheets[sk]?.parts || []).forEach(part => {
            (part.items || []).forEach(it => {
              if (it.figureSrc) imageSrcList.add(it.figureSrc);
              collectSrcs(it.stemOverrideHtml);
              collectSrcs(it.feedbackBodyHtml);
              (it.workedBox?.steps || []).forEach(st => collectSrcs(st.html));
            });
          });
        });
      }

      async function rasterizeSvgDataUriToPngBytes(svgDataUri, srcKey = '') {
        const vbDims = parseSvgIntrinsicDimensions(svgDataUri);
        return new Promise((resolve) => {
          try {
            const img = new Image();
            img.onload = () => {
              try {
                const logicalW = Math.max(40, Math.round((vbDims && vbDims.width) || img.naturalWidth || img.width || 360));
                const logicalH = Math.max(24, Math.round((vbDims && vbDims.height) || img.naturalHeight || img.height || 200));
                if (srcKey) svgLogicalDimsCache.set(srcKey, { width: logicalW, height: logicalH });
                const scale = 2;
                const w = logicalW * scale;
                const h = logicalH * scale;
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, w, h);
                ctx.drawImage(img, 0, 0, w, h);
                const pngDataUri = canvas.toDataURL('image/png');
                const m = pngDataUri.match(/base64,([A-Za-z0-9+/=]+)/);
                resolve(m ? base64ToUint8Array(m[1]) : null);
              } catch (_) {
                resolve(null);
              }
            };
            img.onerror = () => resolve(null);
            img.src = svgDataUri;
          } catch (_) {
            resolve(null);
          }
        });
      }

      async function resolveImageBytesFromDataUriOrMap(src) {
        const cleanKey = src.replace(/^\.?\//, '');
        const mapped = window.IMAGE_BASE64_MAP && (window.IMAGE_BASE64_MAP[cleanKey] || window.IMAGE_BASE64_MAP[src]);
        const dataUri = mapped || (src.startsWith('data:image/') ? src : null);
        if (dataUri && dataUri.startsWith('data:image/svg+xml')) {
          return await rasterizeSvgDataUriToPngBytes(dataUri, src);
        }
        if (dataUri && dataUri.startsWith('data:image/')) {
          const m = dataUri.match(/data:image\/[^;]+;base64,([A-Za-z0-9+/=]+)/);
          if (m) return base64ToUint8Array(m[1]);
        }
        return null;
      }

      // 2. Skip all image loading if the paper has no images; otherwise fetch only needed images first
      if (imageSrcList.size > 0) {
        const isFileProtocol = typeof location !== 'undefined' && location.protocol === 'file:';
        const unresolvedSrcs = [];

        await Promise.all(Array.from(imageSrcList).map(async (src) => {
          if (window._wordImageBytesCache.has(src)) {
            imageBufferCache.set(src, window._wordImageBytesCache.get(src));
            return;
          }

          const fromMap = await resolveImageBytesFromDataUriOrMap(src);
          if (fromMap) {
            window._wordImageBytesCache.set(src, fromMap);
            imageBufferCache.set(src, fromMap);
            return;
          }

          if (!isFileProtocol) {
            try {
              const res = await fetch(src);
              if (res.ok) {
                const ct = (res.headers && res.headers.get('content-type')) || '';
                if (ct.includes('svg') || src.toLowerCase().endsWith('.svg')) {
                  const svgTxt = await res.text();
                  const svgUri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgTxt);
                  const pngBytes = await rasterizeSvgDataUriToPngBytes(svgUri, src);
                  if (pngBytes) {
                    window._wordImageBytesCache.set(src, pngBytes);
                    imageBufferCache.set(src, pngBytes);
                    return;
                  }
                } else {
                  const buf = await res.arrayBuffer();
                  const bytes = new Uint8Array(buf);
                  window._wordImageBytesCache.set(src, bytes);
                  imageBufferCache.set(src, bytes);
                  return;
                }
              }
            } catch (err) {
              console.warn('Word export: direct fetch failed, will try Base64 fallback:', src, err);
            }
          }

          unresolvedSrcs.push(src);
        }));

        // 3. Fallback to Base64 chunks only when some images could not be fetched directly (e.g. file:// mode)
        if (unresolvedSrcs.length > 0) {
          const needsPhyB64 = isOverridePhysics
            || (typeof isPhysicsSubject === 'function' && isPhysicsSubject())
            || unresolvedSrcs.some(s => /(?:^|\/)physics\/|(?:^|\/)phy_/.test(s));
          if (needsPhyB64 && typeof window.ensurePhysicsImageBase64Loaded === 'function') {
            try { await window.ensurePhysicsImageBase64Loaded(); } catch (_) {}
          }
          const needsMathB64 = unresolvedSrcs.some(s => {
            const k = s.replace(/^\.?\//, '');
            return !(window.IMAGE_BASE64_MAP && (window.IMAGE_BASE64_MAP[k] || window.IMAGE_BASE64_MAP[s]));
          });
          if (needsMathB64) {
            await ensureImageBase64Loaded();
          }
          let stillMissing = 0;
          for (const src of unresolvedSrcs) {
            const fromMap = await resolveImageBytesFromDataUriOrMap(src);
            if (fromMap) {
              window._wordImageBytesCache.set(src, fromMap);
              imageBufferCache.set(src, fromMap);
            } else {
              stillMissing++;
            }
          }
          if (stillMissing > 0 && window._imageBase64LastResult && !window._imageBase64LastResult.ok) {
            showToast(`部分图片资源包加载失败（缺失 ${stillMissing} 张图），可稍后重新导出以自动重试`, 'warn');
          }
        }
      }

      const defaultMaxCx = isDouble ? 1650000 : 2500000;
      const defaultMaxCy = isDouble ? 1450000 : 2100000;

      function registerImageTag(imgTag, maxCx = defaultMaxCx, maxCy = defaultMaxCy, minCx = 0, forceMinCx = false) {
        const srcM = imgTag.match(/src=["']([^"']+)["']/i);
        if (!srcM) return '';
        const src = srcM[1];
        let imgBytes = imageBufferCache.get(src);
        if (!imgBytes) {
          const cleanKey = src.replace(/^\.?\//, '');
          const mapped = window.IMAGE_BASE64_MAP && (window.IMAGE_BASE64_MAP[cleanKey] || window.IMAGE_BASE64_MAP[src]);
          const dataUri = mapped || (src.startsWith('data:image/') ? src : null);
          if (dataUri && dataUri.startsWith('data:image/')) {
            const m = dataUri.match(/base64,([A-Za-z0-9+/=]+)/);
            if (m) imgBytes = base64ToUint8Array(m[1]);
          }
        }
        if (!imgBytes) return '';

        const cxM = imgTag.match(/data-cx="(\d+)"/);
        const cyM = imgTag.match(/data-cy="(\d+)"/);
        let cx;
        let cy;
        if (cxM && cyM) {
          cx = parseInt(cxM[1], 10);
          cy = parseInt(cyM[1], 10);
          if (forceMinCx && minCx > 0 && cx > 0 && cx < minCx) {
            const up = minCx / cx;
            cx = minCx;
            cy = Math.round(cy * up);
          }
        } else {
          const dims = svgLogicalDimsCache.get(src) || getImageDimensionsFromBytes(imgBytes);
          const styleWidthM = imgTag.match(/(?:max-)?width\s*:\s*(\d+)px/i);
          if (styleWidthM) {
            cx = parseInt(styleWidthM[1], 10) * 9525;
          } else if (dims) {
            cx = dims.width * 9525;
          } else {
            cx = maxCx;
          }
          if (forceMinCx && minCx > 0 && cx < minCx) {
            cx = minCx;
          } else if (minCx > 0 && cx < minCx && (!dims || dims.width >= 60)) {
            cx = Math.min(minCx, Math.round(cx * 1.45));
          }
          if (dims && dims.width > 0 && dims.height > 0) {
            cy = Math.round(cx * (dims.height / dims.width));
          } else {
            cy = Math.round(cx * 0.75);
          }
        }
        const scale = Math.min(1, maxCx / cx, maxCy / cy);
        if (scale < 1) {
          cx = Math.round(cx * scale);
          cy = Math.round(cy * scale);
        }
        const idNum = imgCounter++;
        const rId = `rIdImg${idNum}`;
        const ext = detectImageExtensionFromBytes(imgBytes, src);
        const fileName = `image${idNum}.${ext}`;
        mediaFiles.push({ name: `word/media/${fileName}`, data: imgBytes });
        relsExtra.push(`<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${fileName}"/>`);
        return makeDrawingXml(rId, String(cx), String(cy), idNum);
      }

      const qContentIndent = isDouble ? 360 : 420;

      // 将题库中未带下划线的多空格填空位（4+ 连续空格）规范化为填空横线，
      // 自动排除并排枚举项间距（如 "① ...    ② ..."、"甲：...     乙：..."、"A. ...    B. ..."、"（   ①   ）"）
      function normalizeUnlinedSpaceBlanks(plainText, isChoiceQuestion = false) {
        let s = String(plainText || '');
        if (isChoiceQuestion) {
          s = s.replace(/ {3,}(?=[（(][\s\u00A0\u3000]*[）)])/g, '');
        }
        // 保护括号内带圈序号如（   ①   ）
        const protectedTokens = [];
        s = s.replace(/[（(][ \t]*[①-⑳][ \t]*[）)]/g, (m) => {
          const idx = protectedTokens.length;
          protectedTokens.push(m);
          return `@@PAREN_CIRC_${idx}@@`;
        });
        s = s.replace(/ {4,}/g, (spaces, offset, full) => {
          const after = full.slice(offset + spaces.length).trimStart();
          if (/^(?:[①-⑳]|[乙丙丁戊己][：:]|[A-F][.．、]|（[2-9]）|\([2-9]\)|[\u4e00-\u9fff]{2,6}集合[：:])/.test(after)) {
            return spaces;
          }
          return '______';
        });
        s = s.replace(/(?<![A-Za-z0-9_])[_＿]{1,2}(?=\s*[（(](?:选填|填))/g, '______');
        if (protectedTokens.length > 0) {
          s = s.replace(/@@PAREN_CIRC_(\d+)@@/g, (_, idx) => protectedTokens[Number(idx)] || '');
        }
        return s;
      }

      // 合并半包裹上下标公式（如 S$_{2}$ -> $S_{2}$、R$_{1}$ -> $R_{1}$、c$_{铁}$ -> $c_{铁}$、
      // S$_{\triangle ABC}$ -> $S_{\triangle ABC}$、cm$^{3}$ -> $\mathrm{cm}^{3}$、______$^{\circ}$ -> ______°），
      // 消除同一题内公式斜体/正体割裂、中西文间距不一、\circ/\triangle 裸命令泄漏及零宽空格悬空上下标
      function normalizeSegmentedMathTokens(seg) {
        const rawParts = String(seg || '').split(/\$([^$]+)\$/g);
        const tokens = [];
        const pushPlain = (val) => {
          if (!val) return;
          if (tokens.length > 0 && !tokens[tokens.length - 1].isMath) {
            tokens[tokens.length - 1].val += val;
          } else {
            tokens.push({ isMath: false, val });
          }
        };

        for (let i = 0; i < rawParts.length; i++) {
          if (i % 2 === 0) {
            pushPlain(rawParts[i]);
          } else {
            const trimmed = rawParts[i].trim();
            if (!trimmed) continue;
            if (/^\^\s*(?:\{\s*(?:\\circ|°)\s*\}|\\circ|°)$/.test(trimmed)) {
              pushPlain('°');
            } else {
              tokens.push({ isMath: true, val: trimmed });
            }
          }
        }

        for (let k = 0; k < tokens.length; k++) {
          const cur = tokens[k];
          if (!cur.isMath || !/^[_^]/.test(cur.val)) continue;
          if (k > 0 && tokens[k - 1].isMath) {
            tokens[k - 1].val = `{${tokens[k - 1].val}}${cur.val}`;
            tokens.splice(k, 1);
            k--;
            continue;
          }
          if (k > 0 && !tokens[k - 1].isMath) {
            const prev = tokens[k - 1].val;
            if (cur.val.startsWith('^')) {
              const unitM = prev.match(/^([\s\S]*?(?:^|[\d./·•\s\u00A0\u3000_＿)）]))(cm|dm|mm|km|nm|kg|mg|mL|ml|m|s|g|h)$/);
              if (unitM) {
                tokens[k - 1].val = unitM[1];
                cur.val = `\\mathrm{${unitM[2]}}${cur.val}`;
                if (!tokens[k - 1].val) {
                  tokens.splice(k - 1, 1);
                  k--;
                }
                continue;
              }
            }
            const baseM = prev.match(/^([\s\S]*?)((?:Δ|ρ|η|μ)[A-Za-z]{0,3}|[A-Za-z]{1,4}|\d+(?:\.\d+)?)$/);
            if (baseM) {
              tokens[k - 1].val = baseM[1];
              cur.val = `${baseM[2]}${cur.val}`;
              if (!tokens[k - 1].val) {
                tokens.splice(k - 1, 1);
                k--;
              }
            }
          }
        }
        return tokens;
      }

      function textWithMathAndImgToRuns(text, opts = {}) {
        const sz = opts.sz || 21;
        const color = opts.color ? `<w:color w:val="${opts.color}"/>` : '';
        const font = opts.font || '宋体';
        const maxCx = opts.maxCx || defaultMaxCx;
        const maxCy = opts.maxCy || defaultMaxCy;
        const minCx = opts.minCx || 0;
        const forceMinCx = Boolean(opts.forceMinCx);
        const blankToLine = Boolean(opts.blankToLine);
        const isChoiceQuestion = Boolean(opts.isChoiceQuestion);
        const enableSpaceBlank = opts.enableSpaceBlank !== false;
        const useNativeBlankUnderline = opts.nativeBlankUnderline !== false;

        const buildRPr = (isBold, isUnderline) => {
          const boldXml = isBold ? '<w:b/><w:bCs/>' : '';
          const uXml = isUnderline ? '<w:u w:val="single"/>' : '';
          return `<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="${font}" w:cs="Times New Roman"/>${boldXml}${uXml}${color}<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr>`;
        };

        const emitPlainTextWithBlanks = (rawPlain, isBold, isUnderline) => {
          if (!rawPlain) return '';
          const curRPr = buildRPr(isBold, isUnderline);
          const blankRPr = buildRPr(isBold, true);
          // 拆分为填空横线槽位（_{3,}）与普通文本片段，填空槽位输出 Word 原生单下划线不换行空白 run
          const pieces = useNativeBlankUnderline ? String(rawPlain).split(/([_＿]{3,})/g) : [String(rawPlain)];
          let out = '';
          for (const piece of pieces) {
            if (!piece) continue;
            if (useNativeBlankUnderline && /^[_＿]{3,}$/.test(piece)) {
              const blankUnits = Math.max(8, Math.min(24, Math.round(piece.length * 1.35)));
              out += `<w:r>${blankRPr}<w:t xml:space="preserve">${'\u00A0'.repeat(blankUnits)}</w:t></w:r>`;
              continue;
            }
            if (/[ \u00A0\u3000][○◯][ \u00A0\u3000]/.test(piece)) {
              const circleSz = Math.max(36, sz + 14);
              const boldXml = isBold ? '<w:b/><w:bCs/>' : '';
              const circleRPr = `<w:rPr><w:rFonts w:ascii="宋体" w:hAnsi="宋体" w:eastAsia="宋体" w:cs="宋体"/>${boldXml}${color}<w:sz w:val="${circleSz}"/><w:szCs w:val="${circleSz}"/><w:position w:val="-4"/></w:rPr>`;
              const cParts = piece.split(/([ \u00A0\u3000]+[○◯][ \u00A0\u3000]+)/g);
              for (const cp of cParts) {
                if (!cp) continue;
                if (/^[ \u00A0\u3000]+[○◯][ \u00A0\u3000]+$/.test(cp)) {
                  out += `<w:r>${curRPr}<w:t xml:space="preserve"> </w:t></w:r><w:r>${circleRPr}<w:t xml:space="preserve">○</w:t></w:r><w:r>${curRPr}<w:t xml:space="preserve"> </w:t></w:r>`;
                } else {
                  out += `<w:r>${curRPr}<w:t xml:space="preserve">${escXml(cp)}</w:t></w:r>`;
                }
              }
            } else {
              out += `<w:r>${curRPr}<w:t xml:space="preserve">${escXml(piece)}</w:t></w:r>`;
            }
          }
          return out;
        };

        const normalizedText = String(text)
          .replace(/\$\$([^$]+)\$\$/g, (_, inner) => `$${inner}$`)
          .replace(/\$([^$]+)\$[ \t]*=([ \t]*(?:[（(]|_{2,}))/g, (_, inner, tail) => `$${inner}=$${tail}`);
        const inlineSplit = normalizedText.split(/(<img\b[^>]*>|<\/?(?:b|strong|u)(?:\s+[^<>]*?)?>)/gi);
        let boldDepth = opts.bold ? 1 : 0;
        let underlineDepth = opts.underline ? 1 : 0;
        let xml = '';

        for (const seg of inlineSplit) {
          if (!seg) continue;
          const lowerSeg = seg.toLowerCase();
          if (lowerSeg.startsWith('<img')) {
            xml += registerImageTag(seg, maxCx, maxCy, minCx, forceMinCx);
            continue;
          }
          if (/^<(?:b|strong)(?:\s|>)/.test(lowerSeg)) {
            boldDepth++;
            continue;
          }
          if (lowerSeg === '</b>' || lowerSeg === '</strong>') {
            boldDepth = Math.max(opts.bold ? 1 : 0, boldDepth - 1);
            continue;
          }
          if (/^<u(?:\s|>)/.test(lowerSeg)) {
            underlineDepth++;
            continue;
          }
          if (lowerSeg === '</u>') {
            underlineDepth = Math.max(opts.underline ? 1 : 0, underlineDepth - 1);
            continue;
          }

          const isBold = boldDepth > 0;
          const isUnderline = underlineDepth > 0;
          const rPr = buildRPr(isBold, isUnderline);
          const tokens = normalizeSegmentedMathTokens(seg);

          for (let i = 0; i < tokens.length; i++) {
            const tok = tokens[i];
            if (!tok.isMath) {
              let t = tok.val;
              if (enableSpaceBlank) {
                t = normalizeUnlinedSpaceBlanks(t, isChoiceQuestion);
              }
              if (blankToLine) {
                t = t.replace(/[（(][\s\u00A0\u3000_＿]*[）)]/g, '______');
              } else {
                t = t.replace(/[（(][\s\u00A0\u3000]*[）)]/g, '（\u2060\u3000\u3000\u2060）');
              }
              t = t
                .replace(/([\u4e00-\u9fff：，。；])[ \t]+([_＿]{3,})/g, '$1$2')
                .replace(/([_＿]{3,})[ \t]+([，。；？！、%])/g, '$1$2');
              if (t) {
                xml += emitPlainTextWithBlanks(t, isBold, isUnderline);
              }
            } else {
              let expr = tok.val.trim();
              if (/^[+\-=±]+$/.test(expr)) {
                xml += `<w:r>${rPr}<w:t xml:space="preserve">${escXml(expr)}</w:t></w:r>`;
                continue;
              }
              const pureSupM = expr.match(/^\^(?:\{([^{}\\]+)\}|([0-9a-zA-Z+\-]+))$/);
              if (pureSupM) {
                const supTxt = (pureSupM[1] || pureSupM[2] || '').trim();
                const supRPr = rPr.replace('</w:rPr>', '<w:vertAlign w:val="superscript"/></w:rPr>');
                xml += `<w:r>${supRPr}<w:t xml:space="preserve">${escXml(supTxt)}</w:t></w:r>`;
                continue;
              }
              const pureSubM = expr.match(/^_(?:\{([^{}\\]+)\}|([0-9a-zA-Z]+))$/);
              if (pureSubM) {
                const subTxt = (pureSubM[1] || pureSubM[2] || '').trim();
                const subRPr = rPr.replace('</w:rPr>', '<w:vertAlign w:val="subscript"/></w:rPr>');
                xml += `<w:r>${subRPr}<w:t xml:space="preserve">${escXml(subTxt)}</w:t></w:r>`;
                continue;
              }
              const prevPlain = (i > 0 && !tokens[i - 1].isMath) ? tokens[i - 1].val : '';
              if (/^m\s*\^(?:\{[23]\}|[23])$/.test(expr) && /[）)_＿0-9\s\u00A0\u3000]$/.test(prevPlain)) {
                expr = expr.replace(/^m/, '\\mathrm{m}');
              } else if (/^\d+(?:\.\d+)?\s*m(?:\s*(?:\\times|×)\s*\d+(?:\.\d+)?\s*m)*$/.test(expr)) {
                expr = expr.replace(/(\d+(?:\.\d+)?\s*)m/g, '$1\\mathrm{m}');
              }
              let prefixText = '';
              if (expr.startsWith('=')) {
                prefixText = ' = ';
                expr = expr.slice(1).trim();
              }
              if (prefixText) xml += `<w:r>${rPr}<w:t xml:space="preserve">${escXml(prefixText)}</w:t></w:r>`;
              if (expr) xml += latexToOmml(expr);
            }
          }
        }
        return xml;
      }

      function splitHtmlLinesPreserveImg(htmlStr) {
        let s = convertHtmlSubSupToMath(htmlStr)
          .replace(/<div\s+class=['"][^'"]*grid[^'"]*['"][^>]*>([\s\S]*?)<\/div>\s*<\/div>/g, (match) => {
            const items = [];
            const re = /<div>([\s\S]*?)<\/div>/g;
            let m;
            while ((m = re.exec(match)) !== null) {
              items.push(m[1].trim());
            }
            if (items.length > 0) {
              const rows = [];
              for (let i = 0; i < items.length; i += 3) {
                rows.push('　　' + items.slice(i, i + 3).join('　　　　'));
              }
              return '\n' + rows.join('\n');
            }
            return match;
          })
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(SAFE_HR_HTML_RE, '\n')
          .replace(SAFE_BLOCK_END_HTML_RE, '\n')
          .replace(/<\/div>\s*<div(?:\s+[^<>]*?)?>/gi, '\n')
          .replace(/<div(?:\s+[^<>]*?)?>/gi, '\n')
          .replace(/<\/div\s*>/gi, '')
          .replace(SAFE_STRIP_EXCEPT_INLINE_FMT_RE, '');
        s = decodeHtmlEntities(s);
        return s.split('\n').map(l => l.trim()).filter(Boolean);
      }

      function extractOptionCellsFromTableHtml(tableHtml) {
        const trMatches = [...String(tableHtml || '').matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
        if (trMatches.length === 0) return null;
        const cells = [];
        for (const trM of trMatches) {
          const tds = [...trM[1].matchAll(/<t([hd])([^>]*)>([\s\S]*?)<\/t\1>/gi)];
          for (const tdM of tds) {
            const raw = tdM[3].trim();
            if (!raw) continue;
            cells.push(raw);
          }
        }
        if (cells.length < 2 || cells.length > 6) return null;
        const optionLabelRe = /^\s*(?:<[a-zA-Z][^>]*>\s*)*([A-F])[.．、]/;
        const labels = [];
        for (const c of cells) {
          const m = c.match(optionLabelRe);
          if (!m) return null;
          labels.push(m[1]);
        }
        if (labels[0] !== 'A' || labels[1] !== 'B') return null;
        return cells;
      }

      function isOptionTableInHtml(htmlStr) {
        const tables = [...String(htmlStr || '').matchAll(/<table[\s\S]*?<\/table>/gi)];
        return tables.some(m => Boolean(extractOptionCellsFromTableHtml(m[0])));
      }

      function htmlTableToWordTbl(tableHtml) {
        const optCells = extractOptionCellsFromTableHtml(tableHtml);
        if (optCells) {
          return makeOptionsTable(optCells);
        }

        const trMatches = [...tableHtml.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
        if (trMatches.length === 0) return '';
        let maxCols = 1;
        const parsedRows = trMatches.map(trM => {
          const tds = [...trM[1].matchAll(/<t([hd])([^>]*)>([\s\S]*?)<\/t\1>/gi)].map(tdM => {
            const isHeader = tdM[1].toLowerCase() === 'h';
            const attrs = tdM[2] || '';
            const csM = attrs.match(/colspan="(\d+)"/i);
            const span = csM ? parseInt(csM[1], 10) : 1;
            return { span, isHeader, content: tdM[3] };
          });
          const rowCols = tds.reduce((s, c) => s + c.span, 0);
          if (rowCols > maxCols) maxCols = rowCols;
          return tds;
        });

        const totalTblW = isDouble ? 6400 : 8400;
        const tblInd = qContentIndent;
        const baseColW = Math.floor(totalTblW / maxCols);
        const tblGridXml = `<w:tblGrid>${Array.from({ length: maxCols }, () => `<w:gridCol w:w="${baseColW}"/>`).join('')}</w:tblGrid>`;
        let rowsXml = '';
        for (const tds of parsedRows) {
          let cellsXml = '';
          let usedCols = 0;
          for (const td of tds) {
            usedCols += td.span;
            const w = baseColW * td.span;
            const gridSpanXml = td.span > 1 ? `<w:gridSpan w:val="${td.span}"/>` : '';
            const cellLines = splitHtmlLinesPreserveImg(td.content);
            const pXml = cellLines.length > 0
              ? cellLines.map(cl => makeParagraph(textWithMathAndImgToRuns(cl, { sz: 19, bold: td.isHeader, maxCx: Math.max(800000, w * 550) }), { align: 'center', before: 20, after: 20, line: 260 })).join('')
              : makeParagraph('', { align: 'center', before: 20, after: 20, line: 260 });
            cellsXml += `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${gridSpanXml}<w:vAlign w:val="center"/></w:tcPr>${pXml}</w:tc>`;
          }
          while (usedCols < maxCols) {
            cellsXml += `<w:tc><w:tcPr><w:tcW w:w="${baseColW}" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>${makeParagraph('', { align: 'center', before: 20, after: 20, line: 260 })}</w:tc>`;
            usedCols++;
          }
          rowsXml += `<w:tr><w:trPr><w:cantSplit/></w:trPr>${cellsXml}</w:tr>`;
        }

        return `<w:tbl><w:tblPr><w:tblW w:w="${totalTblW}" w:type="dxa"/><w:tblInd w:w="${tblInd}" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="64748B"/><w:left w:val="single" w:sz="4" w:space="0" w:color="64748B"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="64748B"/><w:right w:val="single" w:sz="4" w:space="0" w:color="64748B"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="64748B"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="64748B"/></w:tblBorders></w:tblPr>${tblGridXml}${rowsXml}</w:tbl>`;
      }

      function tryMakeMultiExprGridTable(line, textOpts) {
        const trimmed = String(line || '').trim();
        if (!trimmed || /<img/i.test(trimmed)) return '';
        // Match lines consisting strictly of 2..4 standalone $...$ math expressions separated by spaces
        const exprRe = /^\$([^$]+)\$(?:[ \t\u00A0\u3000]+\$([^$]+)\$){1,3}$/;
        if (!exprRe.test(trimmed)) return '';
        const exprs = [...trimmed.matchAll(/\$([^$]+)\$/g)].map(m => m[0]);
        if (exprs.length < 2 || exprs.length > 4) return '';
        // Only apply when expressions look like standalone calculation items (contain operators)
        if (!exprs.every(e => /[+\-×÷=]|\\(?:times|div|cdot)/.test(e))) return '';
        const maxW = Math.max(...exprs.map(estimateOptionVisualWidth));
        const cols = isDouble ? (maxW > 18 ? 1 : 2) : (exprs.length <= 3 && maxW <= 26 ? exprs.length : 2);
        const totalTblW = isDouble ? 6600 : 9000;
        const tblInd = qContentIndent;
        const colWidth = Math.floor(totalTblW / cols);
        const tblGridXml = `<w:tblGrid>${Array.from({ length: cols }, () => `<w:gridCol w:w="${colWidth}"/>`).join('')}</w:tblGrid>`;
        let rowsXml = '';
        for (let r = 0; r < exprs.length; r += cols) {
          const slice = exprs.slice(r, r + cols);
          let cellsXml = '';
          for (let c = 0; c < cols; c++) {
            const item = slice[c] || '';
            const pXml = item
              ? makeParagraph(textWithMathAndImgToRuns(item, textOpts), { before: 40, after: 40, line: 300, textAlign: 'center' })
              : makeParagraph('', { before: 20, after: 20, line: 280 });
            cellsXml += `<w:tc><w:tcPr><w:tcW w:w="${colWidth}" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>${pXml}</w:tc>`;
          }
          rowsXml += `<w:tr><w:trPr><w:cantSplit/></w:trPr>${cellsXml}</w:tr>`;
        }
        return `<w:tbl><w:tblPr><w:tblW w:w="${totalTblW}" w:type="dxa"/><w:tblInd w:w="${tblInd}" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:left w:w="0" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>${tblGridXml}${rowsXml}</w:tbl>`;
      }

      function lineIsStandaloneImagesOnly(lineStr) {
        const rest = String(lineStr || '').replace(/<img\b[^>]*>/gi, '').replace(/<\/?(?:b|strong|u)(?:\s+[^<>]*?)?>/gi, '').trim();
        return Boolean(/<img\b/i.test(lineStr) && rest === '');
      }

      function subLineNeedsWrittenSteps(lineStr, blankToLine = false) {
        const plain = String(lineStr || '').replace(/<img\b[^>]*>/gi, '').replace(SAFE_STRIP_ALL_HTML_RE, '').trim();
        if (!/^[（(]\s*[1-9]\s*[）)]/.test(plain)) return false;
        const normalized = normalizeUnlinedSpaceBlanks(plain, false);
        const hasFillSlot = /[_＿]{3,}/.test(normalized) || (blankToLine && /[（(][\s\u00A0\u3000_＿]*[）)]/.test(normalized));
        if (!hasFillSlot) return true;
        return /求|计算|解答|证明|解方程|化简|简述|说明理由|为什么|推导/.test(normalized);
      }

      function renderRichContentToWordXml(htmlStr, firstPrefixXml = '', firstSuffixText = '', textOpts = { sz: 21 }, pOpts = {}) {
        const subQBlankLines = pOpts.subQuestionBlankLines || 0;
        const subIndent = pOpts.subIndent || qContentIndent;
        const firstPOpts = pOpts.hangingFirst
          ? { ...pOpts, indent: subIndent, hanging: subIndent }
          : pOpts;
        const blocks = String(htmlStr || '').split(/(<table[\s\S]*?<\/table>)/gi);
        let outXml = '';
        let usedFirst = false;

        for (const blk of blocks) {
          if (!blk || !blk.trim()) continue;
          if (blk.trim().toLowerCase().startsWith('<table')) {
            if (!usedFirst && (firstPrefixXml || firstSuffixText)) {
              outXml += makeParagraph(firstPrefixXml + textWithMathAndImgToRuns(firstSuffixText, textOpts), firstPOpts);
              usedFirst = true;
            }
            outXml += htmlTableToWordTbl(blk);
          } else {
            const lines = splitHtmlLinesPreserveImg(blk);
            for (let i = 0; i < lines.length; i++) {
              const standaloneImg = lineIsStandaloneImagesOnly(lines[i]);
              const lineTextOpts = standaloneImg ? textOpts : { ...textOpts, minCx: 0, forceMinCx: false };
              if (!usedFirst) {
                if (firstPrefixXml && standaloneImg) {
                  outXml += makeParagraph(firstPrefixXml + textWithMathAndImgToRuns(firstSuffixText, lineTextOpts), firstPOpts);
                  outXml += makeParagraph(textWithMathAndImgToRuns(lines[i], textOpts), { ...pOpts, indent: subIndent, hanging: 0, before: 30, after: 30 });
                } else {
                  const lineStr = lines[i] + (firstSuffixText ? ` ${firstSuffixText}` : '');
                  outXml += makeParagraph(firstPrefixXml + textWithMathAndImgToRuns(lineStr, lineTextOpts), firstPOpts);
                }
                usedFirst = true;
              } else {
                const multiExprTbl = tryMakeMultiExprGridTable(lines[i], lineTextOpts);
                if (multiExprTbl) {
                  outXml += multiExprTbl;
                } else {
                  outXml += makeParagraph(textWithMathAndImgToRuns(lines[i], standaloneImg ? textOpts : lineTextOpts), { ...pOpts, indent: subIndent, hanging: 0, before: 20, after: 20 });
                }
              }
              if (subQBlankLines > 0 && subLineNeedsWrittenSteps(lines[i], Boolean(textOpts.blankToLine))) {
                for (let b = 0; b < subQBlankLines; b++) {
                  outXml += makeParagraph('', { before: 0, after: 0, line: 340 });
                }
              }
            }
          }
        }
        if (!usedFirst && (firstPrefixXml || firstSuffixText)) {
          outXml += makeParagraph(firstPrefixXml + textWithMathAndImgToRuns(firstSuffixText, textOpts), firstPOpts);
        }
        return outXml;
      }

      function estimateOptionVisualWidth(option) {
        const plain = String(option || '')
          .replace(/<img\b[^>]*>/gi, ' image ')
          .replace(SAFE_STRIP_ALL_HTML_RE, '')
          .replace(/\$([^$]+)\$/g, (_, tex) => tex
            .replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, (__, a, b) => (a.length >= b.length ? a : b))
            .replace(/\\(?:overset\{\\frown\}|wideparen|overline|text|mathrm|mathbf)\{([^{}]*)\}/g, '$1')
            .replace(/\\(?:times|div|cdot|pm|mp|leq?|geq?|neq?|approx|circ|pi|angle|triangle|odot|parallel|perp|cong|sim|backsim)(?![a-zA-Z])\s*/g, 'x')
            .replace(/\\[a-zA-Z]+/g, 'x')
            .replace(/[{}_^]/g, ''));
        let width = 0;
        for (const ch of plain) {
          width += /[\u2E80-\u9FFF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF]/.test(ch) ? 2 : 1;
        }
        return width;
      }

      function makeOptionsTable(options) {
        // 4 columns for short text options, 2 columns for medium options, 1 column for long options.
        const normOptions = options.map(opt => String(opt || '').replace(/^(\s*(?:<[a-zA-Z][^>]*>\s*)*[A-F])[.．、]\s*/, '$1. '));
        const hasImg = normOptions.some(option => /<img/i.test(option));
        const maxVisualW = Math.max(...normOptions.map(estimateOptionVisualWidth));
        const fourColLimit = isDouble ? 13 : 18;
        const oneColLimit = isDouble ? 26 : 38;
        const rawCols = (!hasImg && maxVisualW <= fourColLimit) ? 4 : (maxVisualW > oneColLimit ? 1 : 2);
        const cols = Math.max(1, Math.min(rawCols, normOptions.length));
        const totalTblW = isDouble ? 6600 : 9000;
        const tblInd = qContentIndent;
        const colWidth = Math.floor(totalTblW / cols);
        const maxImgCx = cols === 1 ? (isDouble ? 1650000 : 2100000) : (cols === 4 ? 1100000 : (isDouble ? 1300000 : 1550000));
        const maxImgCy = cols === 1 ? 1450000 : (cols === 4 ? 950000 : 1250000);
        const minOptImgCx = (hasImg && cols <= 2) ? (isDouble ? 620000 : 720000) : 0;
        const tblGridXml = `<w:tblGrid>${Array.from({ length: cols }, () => `<w:gridCol w:w="${colWidth}"/>`).join('')}</w:tblGrid>`;

        let rowsXml = '';
        for (let r = 0; r < normOptions.length; r += cols) {
          const slice = normOptions.slice(r, r + cols);
          const rowNeedsCenter = slice.some(opt => /<img/i.test(opt) || /\\(?:dfrac|tfrac|frac)(?![a-zA-Z])/.test(opt));
          let cellsXml = '';
          for (let c = 0; c < cols; c++) {
            const optText = slice[c] || '';
            const optLines = splitHtmlLinesPreserveImg(optText);
            const pOpts = rowNeedsCenter ? { before: 30, after: 30, line: 280, textAlign: 'center' } : { before: 20, after: 20, line: 280 };
            const cellContentXml = optLines.length > 0
              ? optLines.map(line => {
                  const standaloneImg = lineIsStandaloneImagesOnly(line);
                  return makeParagraph(textWithMathAndImgToRuns(line, { sz: 21, maxCx: maxImgCx, maxCy: maxImgCy, minCx: standaloneImg ? minOptImgCx : 0, enableSpaceBlank: false }), pOpts);
                }).join('')
              : makeParagraph('', { before: 20, after: 20, line: 280 });
            const vAlignXml = rowNeedsCenter ? '<w:vAlign w:val="center"/>' : '';
            cellsXml += `<w:tc><w:tcPr><w:tcW w:w="${colWidth}" w:type="dxa"/>${vAlignXml}</w:tcPr>${cellContentXml}</w:tc>`;
          }
          rowsXml += `<w:tr><w:trPr><w:cantSplit/></w:trPr>${cellsXml}</w:tr>`;
        }

        return `<w:tbl><w:tblPr><w:tblW w:w="${totalTblW}" w:type="dxa"/><w:tblInd w:w="${tblInd}" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:left w:w="0" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar><w:tblBorders><w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/><w:insideH w:val="none"/><w:insideV w:val="none"/></w:tblBorders></w:tblPr>${tblGridXml}${rowsXml}</w:tbl>`;
      }

      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const year = now.getFullYear();
      const month = pad(now.getMonth() + 1);
      const date = pad(now.getDate());
      const hours = pad(now.getHours());
      const minutes = pad(now.getMinutes());
      const timeStr = `${year}年${month}月${date}日 ${hours}:${minutes}`;
      const customTitle = (hasOverride ? (paperOverride.title || '') : (state.paperTitle || '')).trim();
      const customSubtitle = (hasOverride ? (paperOverride.subtitle || '') : (state.paperSubtitle || '')).trim();
      const isPhyExport = (hasOverride && paperOverride.subject === 'physics') || (typeof isPhysicsSubject === 'function' && isPhysicsSubject());
      const autoKpTitle = typeof window.generatePaperTitleFromKps === 'function'
        ? window.generatePaperTitleFromKps(selected.map(q => q.id), isPhyExport ? 'physics' : 'math')
        : '';
      const paperTitle = customTitle || autoKpTitle || `题典网_${timeStr}`;
      const showPaperKp = typeof window.isPaperKpVisible === 'function'
        ? window.isPaperKpVisible(orderMode, isPhyExport ? 'physics' : 'math', hasOverride ? paperOverride : null)
        : (orderMode === 'kp');

      const showBindingLine = (hasOverride && typeof paperOverride.showBindingLine === 'boolean')
        ? paperOverride.showBindingLine
        : Boolean(typeof state !== 'undefined' && state.showBindingLine);
      const leftMarginDxa = showBindingLine ? 1680 : 1134;
      const pageW = isDouble ? '16838' : '11906';
      const pageH = isDouble ? '11906' : '16838';
      const orient = isDouble ? ' w:orient="landscape"' : '';
      const firstHeaderRefXml = showBindingLine
        ? '<w:headerReference w:type="first" r:id="rIdHeaderFirst"/><w:footerReference w:type="first" r:id="rIdFooter1"/>'
        : '';
      const titlePgXml = showBindingLine ? '<w:titlePg/>' : '';

      let bodyXml = makeParagraph(
        textWithMathAndImgToRuns(paperTitle, { sz: 32, bold: true, font: '黑体', enableSpaceBlank: false, nativeBlankUnderline: false }),
        { align: 'center', before: 180, after: customSubtitle ? 40 : 80 }
      );
      if (customSubtitle) {
        bodyXml += makeParagraph(
          textWithMathAndImgToRuns(customSubtitle, { sz: 21, color: '475569', enableSpaceBlank: false, nativeBlankUnderline: false }),
          { align: 'center', before: 0, after: 80 }
        );
      }
      if (!showBindingLine) {
        bodyXml += makeParagraph(
          textWithMathAndImgToRuns('学校：________　　姓名：________　　班级：________　　考号：________', { sz: 20, enableSpaceBlank: false }),
          { align: 'center', before: 20, after: 100 }
        );
      }
      if (isTeacher) {
        bodyXml += makeParagraph(
          textWithMathAndImgToRuns('（教师解析版）', { sz: 20, bold: true, color: '0F766E', enableSpaceBlank: false }),
          { align: 'center', before: 0, after: 120 }
        );
      }
      // 双栏模式下在卷头后插入连续分节符，确保主标题与考生信息跨通栏居中、下方正文分为两栏
      if (isDouble) {
        bodyXml += `<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/><w:sectPr><w:headerReference w:type="default" r:id="rIdHeader1"/><w:footerReference w:type="default" r:id="rIdFooter1"/>${firstHeaderRefXml}<w:pgSz w:w="${pageW}" w:h="${pageH}"${orient}/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="${leftMarginDxa}" w:header="720" w:footer="720" w:gutter="0"/><w:cols w:space="425"/>${titlePgXml}</w:sectPr></w:pPr></w:p>`;
      }

      const getNormType = (q) => {
        if (typeof normalizeQuestionType === 'function') return normalizeQuestionType(q);
        if (!q) return 'calc';
        if (['choice', 'blank', 'judge', 'draw', 'experiment', 'calc', 'comprehensive'].includes(q.type)) return q.type;
        if (q.typeName === '单选题') return 'choice';
        if (q.typeName === '填空题') return 'blank';
        if (q.typeName === '判断题') return 'judge';
        if (q.typeName === '作图题') return 'draw';
        if (q.typeName === '实验探究题') return 'experiment';
        if (q.typeName === '综合能力题') return 'comprehensive';
        return 'calc';
      };

      const choices = selected.filter(q => getNormType(q) === 'choice');
      const blanks = selected.filter(q => getNormType(q) === 'blank');
      const judges = selected.filter(q => getNormType(q) === 'judge');
      const draws = selected.filter(q => getNormType(q) === 'draw');
      const exps = selected.filter(q => getNormType(q) === 'experiment');
      const calcs = selected.filter(q => getNormType(q) === 'calc');
      const comps = selected.filter(q => getNormType(q) === 'comprehensive');

      function renderQuestionListXml(list, isChoice, isCalc, startAt = 1) {
        let out = '';
        let questionIndex = startAt;
        for (const q of list) {
          const num = questionIndex++;
          const qType = getNormType(q);
          const stemStr = String(q.stem || '');
          const hasOptTblInStem = isOptionTableInHtml(stemStr);
          const qIsChoice = isChoice !== null ? isChoice : (qType === 'choice' || hasOptTblInStem);
          const hasCustomH = Boolean(answerHeightsMap && answerHeightsMap[q.id]);
          const hasStemImg = Boolean(q.image || /<img\b/i.test(stemStr));
          const hasStemTbl = /<table\b/i.test(stemStr);
          const isBlankSlotToLine = (qType === 'blank' || qType === 'experiment') && !hasOptTblInStem && !/^[√×对错✓✗]$/.test(String(q.answer || '').trim());
          const stemPlainNoTbl = stemStr.replace(/<table[\s\S]*?<\/table>/gi, '').replace(/<img\b[^>]*>/gi, '').replace(SAFE_STRIP_ALL_HTML_RE, '');
          const normStemForBlankCheck = normalizeUnlinedSpaceBlanks(stemPlainNoTbl, qIsChoice);
          const isPureFillInCalc = !hasCustomH
            && (qType === 'calc' || qType === 'comprehensive')
            && /[_＿]{3,}/.test(normStemForBlankCheck)
            && !/求|计算|解答|证明|解方程|化简|画出|作图|简述|说明理由|为什么|推导/.test(normStemForBlankCheck);
          const isInPlaceTask = !hasCustomH && (
            isPureFillInCalc ||
            ((hasStemImg || hasStemTbl) && /用阴影表示|按要求涂阴影|涂出对应|涂(?:色|阴影|一涂)|连一连/.test(stemStr)) ||
            (hasStemTbl && !hasOptTblInStem && /把表格补充完整|补全表格|填表|完成下表|填写下表/.test(stemStr)) ||
            (!hasStemImg && !/[？?]/.test(stemStr) && /选择合适的.*填入|填入下列/.test(stemStr) && /[（(][\s\u00A0\u3000_＿]+[）)]/.test(stemStr))
          );
          const qIsCalc = isCalc !== null
            ? (isCalc && !isInPlaceTask)
            : (!isInPlaceTask && (qType === 'calc' || qType === 'comprehensive' || (qType === 'draw' && (!hasStemImg || hasCustomH))));
          const isGridDrawQuestion = (/<img/i.test(stemStr) || Boolean(q.image)) && /网格|方格|格点|坐标系/.test(stemStr) && /画|作图/.test(stemStr);
          const stemImgMinCx = isGridDrawQuestion ? (isDouble ? 1900000 : 2450000) : (isDouble ? 1050000 : 1235000);
          const stemImgMaxCx = isGridDrawQuestion ? (isDouble ? 2400000 : 3200000) : defaultMaxCx;
          const stemImgMaxCy = isGridDrawQuestion ? (isDouble ? 2200000 : 2800000) : defaultMaxCy;
          const inlineKpRuns = (orderMode !== 'kp' && showPaperKp)
            ? (() => {
                const kpName = typeof window.getQuestionPrimaryKpMeta === 'function'
                  ? window.getQuestionPrimaryKpMeta(q).kpName
                  : String(q.knowledge || '').split(/[、；;，,]/)[0].trim();
                return kpName ? textWithMathAndImgToRuns(`【考点：${kpName}】`, { sz: 19, bold: true, color: '0071E3', enableSpaceBlank: false }) : '';
              })()
            : '';

          // Multi-subquestion calc items: distribute blank lines only under sub-questions that require written steps
          let distributedSubBlankLines = 0;
          if (qIsCalc && !isTeacher) {
            const stemLinesForSub = splitHtmlLinesPreserveImg(stemStr.replace(/<table[\s\S]*?<\/table>/gi, ''));
            const subQLines = stemLinesForSub.filter(l => /^[（(]\s*[1-9]\s*[）)]/.test(l));
            const writtenSubCount = subQLines.filter(l => subLineNeedsWrittenSteps(l, isBlankSlotToLine)).length;
            if (subQLines.length >= 2 && writtenSubCount >= 1) {
              const answerSpaceTwips = Math.round((answerHeightsMap[q.id] || 168) * 15);
              const totalLines = Math.max(3, Math.round(answerSpaceTwips / 360));
              distributedSubBlankLines = Math.max(2, Math.round(totalLines / writtenSubCount));
            }
          }

          out += renderRichContentToWordXml(
            q.stem,
            textWithMathAndImgToRuns(`${num}．`, { sz: 21, bold: true, enableSpaceBlank: false }) + inlineKpRuns,
            '',
            { sz: 21, maxCx: stemImgMaxCx, maxCy: stemImgMaxCy, minCx: stemImgMinCx, forceMinCx: isGridDrawQuestion, blankToLine: isBlankSlotToLine, isChoiceQuestion: qIsChoice },
            { before: 120, after: 40, hangingFirst: true, subIndent: qContentIndent, subQuestionBlankLines: distributedSubBlankLines }
          );

          if (q.image) {
            out += makeParagraph(registerImageTag(`<img src="${q.image}">`, stemImgMaxCx, stemImgMaxCy, stemImgMinCx, isGridDrawQuestion), { indent: qContentIndent, before: 50, after: 50 });
          }

          if (qIsChoice && q.options && q.options.length > 0) {
            out += makeOptionsTable(q.options);
          }

          if (qIsCalc && !isTeacher && distributedSubBlankLines === 0) {
            const answerSpaceTwips = Math.round((answerHeightsMap[q.id] || 168) * 15);
            const blankLineCount = Math.max(3, Math.round(answerSpaceTwips / 360));
            for (let b = 0; b < blankLineCount; b++) {
              out += makeParagraph('', { before: 0, after: 0, line: 340 });
            }
          }

          if (isTeacher) {
            if (String(q.answer || '').trim()) {
              out += renderRichContentToWordXml(
                q.answer,
                textWithMathAndImgToRuns('【答案】', { sz: 19, bold: true, color: '0F766E', enableSpaceBlank: false }),
                '',
                { sz: 19, color: '0F766E', enableSpaceBlank: false, nativeBlankUnderline: false },
                { indent: qContentIndent, subIndent: qContentIndent, before: 40, after: 20 }
              );
            }
            if (q.difficulty) {
              out += makeParagraph(
                textWithMathAndImgToRuns('【难度】', { sz: 19, bold: true, color: '475569', enableSpaceBlank: false }) + textWithMathAndImgToRuns(q.difficulty, { sz: 19, color: '475569', enableSpaceBlank: false }),
                { indent: qContentIndent, before: 20, after: 20 }
              );
            }
            if (q.knowledge) {
              out += makeParagraph(
                textWithMathAndImgToRuns('【知识点】', { sz: 19, bold: true, color: '475569', enableSpaceBlank: false }) + textWithMathAndImgToRuns(q.knowledge, { sz: 19, color: '475569', enableSpaceBlank: false }),
                { indent: qContentIndent, before: 20, after: 20 }
              );
            }
            if (q.analysis && String(q.analysis).trim() !== '略') {
              out += renderRichContentToWordXml(
                q.analysis,
                textWithMathAndImgToRuns('【分析】', { sz: 19, bold: true, color: '475569', enableSpaceBlank: false }),
                '',
                { sz: 19, color: '475569', enableSpaceBlank: false, nativeBlankUnderline: false },
                { indent: qContentIndent, subIndent: qContentIndent, before: 20, after: 20 }
              );
            }
            if (q.detail && String(q.detail).trim() !== '略') {
              out += renderRichContentToWordXml(
                q.detail,
                textWithMathAndImgToRuns('【详解】', { sz: 19, bold: true, color: '334155', enableSpaceBlank: false }),
                '',
                { sz: 19, color: '334155', enableSpaceBlank: false, nativeBlankUnderline: false },
                { indent: qContentIndent, subIndent: qContentIndent, before: 20, after: 20 }
              );
            }
          }
        }
        return out;
      }

      if (activeAbConfig && activeAbConfig.sheets) {
        const srcById = new Map(((window.__MATH_DATA_SNAPSHOT__ && Array.isArray(window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK))
          ? window.__MATH_DATA_SNAPSHOT__.QUESTION_BANK
          : (window.QUESTION_BANK || [])).map(q => [q.id, q]));
        const boxTotalW = isDouble ? 6600 : 9400;

        const replaceAbBlanksForWord = (str, fillAnswer = false) => String(str || '').replace(/\[\[(blank_wide|blank):([^\]]*)\]\]/g, (_, kind, inner) => {
          const parts = inner.split('|');
          const firstAns = (parts[1] || '').trim();
          if (fillAnswer && firstAns) return `【${firstAns}】`;
          return kind === 'blank_wide' ? '____________' : '________';
        });

        const makeAbCalloutTable = (innerParasXml, borderColor = 'C7D2FE', fillColor = 'F8FAFF', borderStyle = 'single', leftWidthSz = '18') => `
          <w:tbl>
            <w:tblPr>
              <w:tblW w:w="${boxTotalW}" w:type="dxa"/>
              <w:tblCellMar>
                <w:top w:w="100" w:type="dxa"/><w:bottom w:w="100" w:type="dxa"/>
                <w:left w:w="160" w:type="dxa"/><w:right w:w="140" w:type="dxa"/>
              </w:tblCellMar>
              <w:tblBorders>
                <w:top w:val="${borderStyle}" w:sz="6" w:space="0" w:color="${borderColor}"/>
                <w:left w:val="single" w:sz="${leftWidthSz}" w:space="0" w:color="${borderColor}"/>
                <w:bottom w:val="${borderStyle}" w:sz="6" w:space="0" w:color="${borderColor}"/>
                <w:right w:val="${borderStyle}" w:sz="6" w:space="0" w:color="${borderColor}"/>
              </w:tblBorders>
            </w:tblPr>
            <w:tblGrid><w:gridCol w:w="${boxTotalW}"/></w:tblGrid>
            <w:tr>
              <w:tc>
                <w:tcPr>
                  <w:tcW w:w="${boxTotalW}" w:type="dxa"/>
                  <w:shd w:val="clear" w:color="auto" w:fill="${fillColor}"/>
                </w:tcPr>
                ${innerParasXml}
              </w:tc>
            </w:tr>
          </w:tbl>
        `;

        const tonePalette = (tone) => {
          if (tone === 'amber') return { border: 'F59E0B', softBorder: 'FDE68A', fill: 'FFFDF5', text: 'B45309' };
          if (tone === 'emerald') return { border: '10B981', softBorder: 'A7F3D0', fill: 'F5FDF9', text: '047857' };
          return { border: '3730A3', softBorder: 'C7D2FE', fill: 'F8FAFF', text: '3730A3' };
        };

        let abBodyXml = '';
        const feedbackCollector = { A: [], B: [] };

        ['A', 'B'].forEach((sk, sIdx) => {
          const sheet = activeAbConfig.sheets[sk];
          if (!sheet) return;
          if (sIdx > 0) {
            abBodyXml += `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;
          }
          const isB = sk === 'B';
          const stratOpts = Array.isArray(sheet.strategyOptions) ? sheet.strategyOptions : [];

          // 卷眉与标题
          const kickerLine = [activeAbConfig.kickerLeft, sheet.kickerRight].filter(Boolean).join('　·　');
          if (kickerLine) {
            abBodyXml += makeParagraph(
              textWithMathAndImgToRuns(kickerLine, { sz: 18, color: '64748B' }),
              { align: 'center', before: 40, after: 40 }
            );
          }
          abBodyXml += makeParagraph(
            textWithMathAndImgToRuns(sheet.title || `${paperTitle}（${sk} 卷）`, { sz: 30, bold: true, font: '黑体' }),
            { align: 'center', before: 40, after: 80 }
          );
          const metaLine = isB
            ? `班级：__________　姓名：__________　距 A 卷间隔：____天　${sheet.selfEvalText || ''}`
            : `班级：__________　姓名：__________　日期：__________　${sheet.selfEvalText || ''}`;
          abBodyXml += makeParagraph(
            textWithMathAndImgToRuns(metaLine, { sz: 19, color: '334155' }),
            { align: 'center', before: 20, after: 120, borderBottom: 'single' }
          );

          // 教研说明横幅（仅教研标注版导出）
          if (isAbResearchMode && sheet.theoryBanner && (sheet.theoryBanner.heading || sheet.theoryBanner.bodyHtml)) {
            const pal = tonePalette(isB ? 'amber' : 'indigo');
            let tbParas = '';
            if (sheet.theoryBanner.heading) {
              tbParas += makeParagraph(textWithMathAndImgToRuns(`【${sheet.theoryBanner.heading}】`, { sz: 20, bold: true, color: pal.text }), { before: 20, after: 40 });
            }
            if (sheet.theoryBanner.bodyHtml) {
              tbParas += renderRichContentToWordXml(sheet.theoryBanner.bodyHtml, '', '', { sz: 19, color: '1E293B' }, { before: 20, after: 20, line: 280 });
            }
            abBodyXml += makeAbCalloutTable(tbParas, pal.border, pal.fill, 'single', '24');
          }

          // Gate 0 分流提示（A 卷）
          if (!isB && sheet.gate0 && sheet.gate0.enabled && sheet.gate0.promptHtml) {
            const gateParas = renderRichContentToWordXml(sheet.gate0.promptHtml, '', '', { sz: 19, color: '92400E' }, { before: 20, after: 20, line: 280 });
            abBodyXml += makeAbCalloutTable(gateParas, 'F59E0B', 'FFFDF5', 'dashed', '18');
          }

          // 各教学模块与题卡
          (sheet.parts || []).forEach(part => {
            const pal = tonePalette(part.tone || (isB ? 'amber' : 'indigo'));
            const partSub = (isAbResearchMode && part.researchSub) ? `（${part.researchSub}）` : '';
            abBodyXml += makeParagraph(
              textWithMathAndImgToRuns(`${part.title || ''}${partSub}`, { sz: 23, bold: true, font: '黑体', color: pal.text }),
              { before: 200, after: 80, keepNext: true }
            );

            if (part.schemaCardHtml) {
              const scParas = renderRichContentToWordXml(part.schemaCardHtml, '', '', { sz: 20, color: '1E293B' }, { before: 20, after: 20, line: 290 });
              abBodyXml += makeAbCalloutTable(scParas, pal.border, pal.fill, 'dashed', '18');
            }

            (part.items || []).forEach((item, idx) => {
              const q = srcById.get(item.questionId);
              const slotCode = item.slotCode || `${sk}${idx + 1}`;
              const extracted = (window.ABPaperModule && typeof window.ABPaperModule.extractStemAndFigure === 'function')
                ? window.ABPaperModule.extractStemAndFigure(item, q)
                : { stemHtml: item.stemOverrideHtml || q?.stem || '', figureSrc: item.figureSrc || q?.image || '' };

              // B 卷前置策略预判栏 + 元认知把握度勾选
              if (isB && item.strategyAnswer && stratOpts.length > 0) {
                const stratCheckLine = `【思路预判】 ${stratOpts.map(o => `□ ${o.label}`).join('　')}　｜　把握：□笃定 □犹豫`;
                abBodyXml += makeParagraph(
                  textWithMathAndImgToRuns(stratCheckLine, { sz: 18, bold: true, color: 'B45309' }),
                  { before: 110, after: 30, keepNext: true }
                );
              } else if (isB) {
                abBodyXml += makeParagraph(
                  textWithMathAndImgToRuns('【把握自评】 □ 笃定　□ 犹豫', { sz: 18, color: '64748B' }),
                  { before: 110, after: 24, keepNext: true }
                );
              }

              const badgeParts = [];
              if (item.badge) badgeParts.push(`【${item.badge}】`);
              if (isAbResearchMode && item.researchBadge) badgeParts.push(`[${item.researchBadge}]`);
              if (isAbResearchMode) badgeParts.push(`(${item.questionId}${item.partLabel || ''})`);
              const prefixRuns = textWithMathAndImgToRuns(`${slotCode}．`, { sz: 21, bold: true, color: pal.text })
                + (badgeParts.length ? textWithMathAndImgToRuns(`${badgeParts.join(' ')} `, { sz: 19, bold: true, color: pal.text }) : '');

              const cleanStemForWord = replaceAbBlanksForWord(extracted.stemHtml, false);
              const abQIsChoice = Boolean(q && (q.type === 'choice' || q.typeName === '单选题') && Array.isArray(q.options) && q.options.length > 0);
              abBodyXml += renderRichContentToWordXml(
                cleanStemForWord,
                prefixRuns,
                '',
                { sz: 21, blankToLine: Boolean(q && q.type === 'blank'), isChoiceQuestion: abQIsChoice },
                { before: (isB && item.strategyAnswer) ? 30 : 130, after: 40, hangingFirst: true, subIndent: qContentIndent }
              );

              if (extracted.figureSrc) {
                abBodyXml += makeParagraph(
                  registerImageTag(`<img src="${extracted.figureSrc}">`, defaultMaxCx, defaultMaxCy, 1050000, false),
                  { indent: qContentIndent, before: 50, after: 50 }
                );
              }

              // 选择题选项
              if (abQIsChoice && item.role !== 'worked') {
                abBodyXml += makeOptionsTable(q.options);
              }

              // 样例示范框 / 半成品补全框
              if (item.workedBox && (item.workedBox.labelHtml || (item.workedBox.steps && item.workedBox.steps.length > 0))) {
                const wbPal = tonePalette(item.workedBox.tone || part.tone || 'indigo');
                let wbParas = '';
                if (item.workedBox.labelHtml) {
                  wbParas += renderRichContentToWordXml(replaceAbBlanksForWord(item.workedBox.labelHtml, false), '', '', { sz: 19, bold: true, color: wbPal.text }, { before: 20, after: 30, line: 280 });
                }
                (item.workedBox.steps || []).forEach(st => {
                  const codePrefix = st.code ? textWithMathAndImgToRuns(`【${st.code}】`, { sz: 19, bold: true, color: wbPal.text }) : '';
                  wbParas += renderRichContentToWordXml(replaceAbBlanksForWord(st.html || '', false), codePrefix, '', { sz: 20, color: '1E293B' }, { before: 20, after: 20, line: 290 });
                });
                const se = item.workedBox.selfExplain;
                if (se && se.promptHtml && Array.isArray(se.options) && se.options.length >= 2) {
                  const seLine = `${se.promptHtml}　□ ${se.options[0]}　　□ ${se.options[1]}`;
                  const sePrefix = textWithMathAndImgToRuns('【思考】', { sz: 18, bold: true, color: wbPal.text });
                  wbParas += renderRichContentToWordXml(seLine, sePrefix, '', { sz: 18, color: '334155' }, { before: 40, after: 16, line: 270 });
                }
                abBodyXml += makeAbCalloutTable(wbParas, wbPal.border, wbPal.fill, 'single', '18');
              }

              // 规范横线作答空间
              if (item.writeSpace && Number(item.writeSpace.lines) > 0) {
                if (item.writeSpace.headHtml) {
                  abBodyXml += renderRichContentToWordXml(item.writeSpace.headHtml, '', '', { sz: 19, color: '64748B' }, { indent: 360, before: 40, after: 20 });
                }
                const lc = Math.min(10, Math.max(1, Number(item.writeSpace.lines)));
                for (let l = 0; l < lc; l++) {
                  abBodyXml += `<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="4" w:space="1" w:color="CBD5E1"/></w:pBdr><w:spacing w:before="60" w:after="40" w:line="420" w:lineRule="exact"/><w:ind w:left="360"/></w:pPr><w:r><w:t xml:space="preserve"> </w:t></w:r></w:p>`;
                }
              }

              const fb = (item.feedbackHeadHtml || item.feedbackBodyHtml)
                ? { headHtml: item.feedbackHeadHtml || slotCode, bodyHtml: item.feedbackBodyHtml || '' }
                : (window.ABPaperModule && typeof window.ABPaperModule.buildFeedbackFromQuestion === 'function'
                    ? window.ABPaperModule.buildFeedbackFromQuestion(slotCode, q)
                    : { headHtml: slotCode, bodyHtml: q?.answer || '' });
              feedbackCollector[sk].push(fb);
            });
          });
        });

        // 独立分页输出「A/B 卷答案解析与易错总结」
        abBodyXml += `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;
        abBodyXml += makeParagraph(
          textWithMathAndImgToRuns(`${paperTitle} · 答案解析与易错总结`, { sz: 28, bold: true, font: '黑体' }),
          { align: 'center', before: 60, after: 120 }
        );

        ['A', 'B'].forEach(sk => {
          const sheet = activeAbConfig.sheets[sk];
          if (!sheet) return;
          abBodyXml += makeParagraph(
            textWithMathAndImgToRuns(`${sk} 卷核对解析`, { sz: 23, bold: true, font: '黑体', color: sk === 'B' ? 'B45309' : '3730A3' }),
            { before: 160, after: 80, keepNext: true }
          );

          const dt = sheet.decisionTable;
          if (dt && Array.isArray(dt.headers) && Array.isArray(dt.rows) && dt.rows.length > 0) {
            const dtHtml = `<table><thead><tr>${dt.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${dt.rows.map(r => `<tr>${(r || []).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
            abBodyXml += htmlTableToWordTbl(dtHtml);
          }

          feedbackCollector[sk].forEach(fb => {
            abBodyXml += renderRichContentToWordXml(
              fb.headHtml,
              '',
              '',
              { sz: 20, bold: true, color: sk === 'B' ? 'B45309' : '3730A3', enableSpaceBlank: false, nativeBlankUnderline: false },
              { before: 80, after: 20 }
            );
            if (fb.bodyHtml) {
              abBodyXml += renderRichContentToWordXml(
                fb.bodyHtml,
                '',
                '',
                { sz: 19, color: '334155', enableSpaceBlank: false, nativeBlankUnderline: false },
                { indent: 320, subIndent: 320, before: 10, after: 40, line: 280 }
              );
            }
          });
        });

        bodyXml = abBodyXml;
      } else if (orderMode === 'added') {
        bodyXml += renderQuestionListXml(selected, null, null, 1);
      } else if (orderMode === 'kp') {
        const kpGroups = typeof window.getMathKnowledgePaperGroups === 'function'
          ? window.getMathKnowledgePaperGroups(selected)
          : [{ kpKey: 'raw:综合考点', kpName: '综合考点', questions: selected }];
        if (!showPaperKp) {
          bodyXml += renderQuestionListXml(kpGroups.flatMap(g => g.questions), null, null, 1);
        } else {
          let runningIdx = 1;
          kpGroups.forEach((grp, grpIdx) => {
            const cn = typeof window.toChineseSectionNum === 'function'
              ? window.toChineseSectionNum(grpIdx + 1)
              : String(grpIdx + 1);
            bodyXml += makeParagraph(
              textWithMathAndImgToRuns(`考点${cn}：${grp.kpName}（共 ${grp.questions.length} 题）`, { sz: 22, bold: true, font: '黑体' }),
              { before: grpIdx === 0 ? 180 : 220, after: 80, keepNext: true }
            );
            bodyXml += renderQuestionListXml(grp.questions, null, null, runningIdx);
            runningIdx += grp.questions.length;
          });
        }
      } else {
        const cnSectionNums = ['一', '二', '三', '四', '五', '六'];
        let sectionIdx = 0;
        let runningQNum = 1;
        const sections = isPhyExport
          ? [
              { list: choices, title: '单选题', isChoice: true, isCalc: false },
              { list: blanks, title: '填空题', isChoice: false, isCalc: false },
              { list: draws, title: '作图题', isChoice: false, isCalc: null },
              { list: exps, title: '实验探究题', isChoice: false, isCalc: false },
              { list: calcs, title: '计算题', isChoice: false, isCalc: true },
              { list: comps, title: '综合能力题', isChoice: false, isCalc: true }
            ]
          : [
              { list: choices, title: '单选题', isChoice: true, isCalc: false },
              { list: blanks, title: '填空题', isChoice: false, isCalc: false },
              { list: judges, title: '判断题', isChoice: false, isCalc: false },
              { list: calcs, title: '解答题', isChoice: false, isCalc: true }
            ];
        for (const sec of sections) {
          if (!sec.list.length) continue;
          const secNo = cnSectionNums[sectionIdx++] || String(sectionIdx);
          bodyXml += makeParagraph(
            textWithMathAndImgToRuns(`${secNo}、${sec.title}`, { sz: 22, bold: true, font: '黑体' }),
            { before: sectionIdx === 1 ? 180 : 200, after: 80, keepNext: true }
          );
          bodyXml += renderQuestionListXml(sec.list, sec.isChoice, sec.isCalc, runningQNum);
          runningQNum += sec.list.length;
        }
      }

      const colsXml = isDouble ? `<w:type w:val="continuous"/><w:cols w:num="2" w:sep="1" w:space="425"/>` : '';

      // 构建左侧竖排装订线（密封线）VML 图形（兼容 Microsoft Word / WPS / LibreOffice）
      function buildBindingLinePictXml(includeStudentFields) {
        if (!showBindingLine) return '';
        const pageHPt = isDouble ? 595 : 842;
        const midY = Math.round(pageHPt / 2);
        const lineTop = 28;
        const lineBot = pageHPt - 28;
        const labelLen = 190;
        const labelLeft = Math.round(66 - labelLen / 2);
        const labelTop = Math.round(midY - 10);
        let shapes = `
          <v:line id="_x0000_s_bind_line" style="position:absolute;left:0;top:0;z-index:251658240;mso-position-horizontal-relative:page;mso-position-vertical-relative:page" from="66pt,${lineTop}pt" to="66pt,${lineBot}pt" strokecolor="#94A3B8" strokeweight="0.9pt">
            <v:stroke dashstyle="dash"/>
          </v:line>
          <v:rect id="_x0000_s_bind_label" style="position:absolute;left:${labelLeft}pt;top:${labelTop}pt;width:${labelLen}pt;height:20pt;rotation:270;z-index:251659264;mso-position-horizontal-relative:page;mso-position-vertical-relative:page" fillcolor="#FFFFFF" stroked="f">
            <v:textbox inset="0,0,0,0">
              <w:txbxContent>
                <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr>
                  <w:r><w:rPr><w:rFonts w:ascii="宋体" w:hAnsi="宋体" w:eastAsia="宋体"/><w:sz w:val="18"/><w:color w:val="64748B"/></w:rPr><w:t>密 封 线 内 不 要 答 题</w:t></w:r>
                </w:p>
              </w:txbxContent>
            </v:textbox>
          </v:rect>`;
        if (includeStudentFields) {
          const fieldLen = isDouble ? 500 : 720;
          const fieldLeft = Math.round(36 - fieldLen / 2);
          const fieldTop = Math.round(midY - 12);
          shapes += `
          <v:rect id="_x0000_s_bind_fields" style="position:absolute;left:${fieldLeft}pt;top:${fieldTop}pt;width:${fieldLen}pt;height:24pt;rotation:270;z-index:251660288;mso-position-horizontal-relative:page;mso-position-vertical-relative:page" filled="f" stroked="f">
            <v:textbox inset="0,0,0,0">
              <w:txbxContent>
                <w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr>
                  <w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体"/><w:sz w:val="20"/><w:color w:val="334155"/></w:rPr><w:t xml:space="preserve">学校：___________　班级：_________　姓名：_________　考号：___________</w:t></w:r>
                </w:p>
              </w:txbxContent>
            </v:textbox>
          </v:rect>`;
        }
        return `<w:r><w:pict>${shapes}</w:pict></w:r>`;
      }

      function buildHeaderXml(includeStudentFields) {
        return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:hdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
  <w:p>
    <w:pPr>
      <w:pStyle w:val="Header"/>
      <w:jc w:val="center"/>
      <w:pBdr>
        <w:bottom w:val="single" w:sz="6" w:space="1" w:color="CCCCCC"/>
      </w:pBdr>
    </w:pPr>
    ${buildBindingLinePictXml(includeStudentFields)}
    <w:r>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体" w:cs="Times New Roman"/>
        <w:sz w:val="18"/>
        <w:szCs w:val="18"/>
        <w:color w:val="666666"/>
      </w:rPr>
      <w:t xml:space="preserve">${escXml(paperTitle)}</w:t>
    </w:r>
  </w:p>
</w:hdr>`;
      }

      const headerXml = buildHeaderXml(false);
      const headerFirstXml = showBindingLine ? buildHeaderXml(true) : '';

      const footerXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:p>
    <w:pPr>
      <w:pStyle w:val="Footer"/>
      <w:jc w:val="center"/>
    </w:pPr>
    <w:r>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体"/>
        <w:sz w:val="18"/>
        <w:szCs w:val="18"/>
        <w:color w:val="666666"/>
      </w:rPr>
      <w:t xml:space="preserve">第 </w:t>
    </w:r>
    <w:fldSimple w:instr="PAGE">
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体"/>
          <w:sz w:val="18"/>
          <w:szCs w:val="18"/>
          <w:color w:val="666666"/>
        </w:rPr>
        <w:t>1</w:t>
      </w:r>
    </w:fldSimple>
    <w:r>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体"/>
        <w:sz w:val="18"/>
        <w:szCs w:val="18"/>
        <w:color w:val="666666"/>
      </w:rPr>
      <w:t xml:space="preserve"> 页 共 </w:t>
    </w:r>
    <w:fldSimple w:instr="NUMPAGES">
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体"/>
          <w:sz w:val="18"/>
          <w:szCs w:val="18"/>
          <w:color w:val="666666"/>
        </w:rPr>
        <w:t>1</w:t>
      </w:r>
    </w:fldSimple>
    <w:r>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体"/>
        <w:sz w:val="18"/>
        <w:szCs w:val="18"/>
        <w:color w:val="666666"/>
      </w:rPr>
      <w:t xml:space="preserve"> 页</w:t>
    </w:r>
  </w:p>
</w:ftr>`;

      const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体" w:cs="Times New Roman"/>
        <w:sz w:val="21"/>
        <w:szCs w:val="21"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:before="0" w:after="0" w:line="320" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Header">
    <w:name w:val="header"/>
    <w:basedOn w:val="Normal"/>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Footer">
    <w:name w:val="footer"/>
    <w:basedOn w:val="Normal"/>
  </w:style>
</w:styles>`;

      const settingsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math">
  <w:zoom w:percent="100"/>
  <w:kinsoku/>
  <w:defaultTabStop w:val="420"/>
  <m:mathPr>
    <m:mathFont m:val="Cambria Math"/>
    <m:brkBin m:val="before"/>
    <m:brkBinSub m:val="--"/>
    <m:smallFrac m:val="0"/>
    <m:dispDef/>
    <m:lMargin m:val="0"/>
    <m:rMargin m:val="0"/>
    <m:defJc m:val="centerGroup"/>
    <m:wrapIndent m:val="1440"/>
    <m:intLim m:val="subSup"/>
    <m:naryLim m:val="undOvr"/>
  </m:mathPr>
</w:settings>`;

      const hasSplitFirstSection = Boolean(isDouble && !(activeAbConfig && activeAbConfig.sheets));
      const finalSectFirstRef = (!hasSplitFirstSection && showBindingLine) ? firstHeaderRefXml : '';
      const finalSectTitlePg = (!hasSplitFirstSection && showBindingLine) ? titlePgXml : '';
      const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"><w:body>${bodyXml}<w:sectPr><w:headerReference w:type="default" r:id="rIdHeader1"/><w:footerReference w:type="default" r:id="rIdFooter1"/>${finalSectFirstRef}<w:pgSz w:w="${pageW}" w:h="${pageH}"${orient}/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="${leftMarginDxa}" w:header="720" w:footer="720" w:gutter="0"/>${colsXml}${finalSectTitlePg}</w:sectPr></w:body></w:document>`;

      const headerFirstOverrideXml = showBindingLine
        ? '<Override PartName="/word/headerFirst.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>'
        : '';
      const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Default Extension="jpg" ContentType="image/jpeg"/><Default Extension="gif" ContentType="image/gif"/><Default Extension="webp" ContentType="image/webp"/><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/><Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>${headerFirstOverrideXml}<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>`;

      const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;

      const headerFirstRelXml = showBindingLine
        ? '<Relationship Id="rIdHeaderFirst" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="headerFirst.xml"/>'
        : '';
      const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdStyles1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rIdSettings1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/><Relationship Id="rIdHeader1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/>${headerFirstRelXml}<Relationship Id="rIdFooter1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>${relsExtra.join('')}</Relationships>`;

      const enc = new TextEncoder();
      const zipEntries = [
        { name: '[Content_Types].xml', data: enc.encode(contentTypesXml) },
        { name: '_rels/.rels', data: enc.encode(rootRelsXml) },
        { name: 'word/document.xml', data: enc.encode(documentXml) },
        { name: 'word/styles.xml', data: enc.encode(stylesXml) },
        { name: 'word/settings.xml', data: enc.encode(settingsXml) },
        { name: 'word/_rels/document.xml.rels', data: enc.encode(docRelsXml) },
        { name: 'word/header1.xml', data: enc.encode(headerXml) },
        ...(showBindingLine ? [{ name: 'word/headerFirst.xml', data: enc.encode(headerFirstXml) }] : []),
        { name: 'word/footer1.xml', data: enc.encode(footerXml) },
        ...mediaFiles
      ];

      const zipBytes = await buildZipBlobBytes(zipEntries);
      const blob = new Blob([zipBytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const fileTimeStr = `${year}${month}${date}_${hours}${minutes}`;
      const suffix = activeAbConfig
        ? (isAbResearchMode ? '_AB双卷_教研版' : '_AB双卷_学生版')
        : (isTeacher ? '_教师解析版' : '_学生用卷');
      const effectiveBaseTitle = (customTitle || autoKpTitle || '').trim();
      const safeBaseName = effectiveBaseTitle
        ? effectiveBaseTitle.replace(/[\\/:*?"<>|]+/g, '_').replace(/\s+/g, ' ').trim().slice(0, 60)
        : `题典网_${fileTimeStr}`;
      a.download = `${safeBaseName}${suffix}.docx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('已导出 Word 试卷 (.docx)', 'success');
    }

