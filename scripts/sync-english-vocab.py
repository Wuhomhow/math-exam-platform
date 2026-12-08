#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
将 high-frequent-word/words.js 同步并校验转换为题典网按需加载数据文件
js/data/english-vocab-words.js（挂载至 window.ENGLISH_VOCAB_WORDS）。

用法：
  python3 scripts/sync-english-vocab.py
  python3 scripts/sync-english-vocab.py --src /path/to/words.js
"""

import argparse
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_SRC = os.path.join(os.path.dirname(ROOT), 'high-frequent-word', 'words.js')
DEFAULT_DST = os.path.join(ROOT, 'js', 'data', 'english-vocab-words.js')


def extract_words_array(raw_text, src_path):
    start = raw_text.find('[')
    end = raw_text.rfind(']')
    if start == -1 or end == -1 or end <= start:
        raise ValueError(f'无法在 {src_path} 中定位词库 JSON 数组')
    return json.loads(raw_text[start:end + 1])


def has_unbalanced_parens(text):
    depth = 0
    for ch in text:
        if ch == '(':
            depth += 1
        elif ch == ')':
            depth -= 1
            if depth < 0:
                return True
    return depth != 0


def validate_words(words):
    if not isinstance(words, list) or len(words) == 0:
        raise ValueError('词库数据必须为非空数组')

    errors = []
    for idx, item in enumerate(words, start=1):
        if not isinstance(item, dict):
            errors.append(f'第 {idx} 条不是对象')
            continue

        wid = item.get('id')
        if wid != idx:
            errors.append(f'第 {idx} 条 id 不连续（期望 {idx}，实际 {wid!r}）')

        w = item.get('w')
        if not isinstance(w, str) or not w.strip():
            errors.append(f'词条 #{idx} 缺少有效单词字段 w')

        p = item.get('p')
        if not isinstance(p, str) or not p.strip():
            errors.append(f'词条 #{idx} ({w!r}) 缺少有效音标字段 p')

        examples = item.get('e')
        if not isinstance(examples, list) or len(examples) == 0:
            errors.append(f'词条 #{idx} ({w!r}) 例句数组 e 为空')
        else:
            for e_idx, sent in enumerate(examples, start=1):
                if not isinstance(sent, str) or not sent.strip():
                    errors.append(f'词条 #{idx} ({w!r}) 第 {e_idx} 条例句为空')
                elif has_unbalanced_parens(sent):
                    errors.append(f'词条 #{idx} ({w!r}) 第 {e_idx} 条例句存在未闭合英文括号: {sent[:60]}')

        meanings = item.get('m')
        if not isinstance(meanings, list) or len(meanings) == 0:
            errors.append(f'词条 #{idx} ({w!r}) 词性释义数组 m 为空')
        else:
            for m_idx, pair in enumerate(meanings, start=1):
                if (
                    not isinstance(pair, list)
                    or len(pair) != 2
                    or not isinstance(pair[0], str)
                    or not isinstance(pair[1], str)
                    or not pair[1].strip()
                ):
                    errors.append(f'词条 #{idx} ({w!r}) 第 {m_idx} 条释义格式非法: {pair!r}')

        if len(errors) >= 20:
            errors.append('错误数量过多，已截断显示')
            break

    if errors:
        raise ValueError('词库数据校验失败:\n  - ' + '\n  - '.join(errors))


def write_output(words, dst_path):
    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    lines = [
        '// 题典网 · 英语高频词句数据（由 scripts/sync-english-vocab.py 自动同步生成）',
        f'// 当前词条总数：{len(words)}',
        'window.ENGLISH_VOCAB_WORDS = ['
    ]
    total = len(words)
    for i, item in enumerate(words):
        suffix = ',' if i < total - 1 else ''
        lines.append('  ' + json.dumps(item, ensure_ascii=False) + suffix)
    lines.append('];')
    lines.append('')
    with open(dst_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))


def main():
    parser = argparse.ArgumentParser(description='同步高频词库至题典网按需加载数据文件')
    parser.add_argument('--src', default=DEFAULT_SRC, help=f'源 words.js 路径（默认：{DEFAULT_SRC}）')
    parser.add_argument('--dst', default=DEFAULT_DST, help=f'输出 JS 路径（默认：{DEFAULT_DST}）')
    args = parser.parse_args()

    src_path = os.path.abspath(args.src)
    dst_path = os.path.abspath(args.dst)

    if not os.path.isfile(src_path):
        print(f'[ERROR] 找不到源文件：{src_path}', file=sys.stderr)
        sys.exit(1)

    with open(src_path, 'r', encoding='utf-8') as f:
        raw_text = f.read()

    words = extract_words_array(raw_text, src_path)
    validate_words(words)
    write_output(words, dst_path)

    size_kb = os.path.getsize(dst_path) / 1024
    print(f'[OK] 已同步 {len(words)} 个高频词条 -> {dst_path} ({size_kb:.1f} KB)')


if __name__ == '__main__':
    main()
