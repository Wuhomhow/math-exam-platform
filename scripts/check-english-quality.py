#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
题典网（初中英语）题库质量自动化门禁脚本
检查项：
1. 英语题组 ID 唯一性，且与数学 QUESTION_BANK ID 零冲突
2. 8 套 ENGLISH_FAMOUS_PAPERS 引用的 itemIds 100% 存在
3. 题型、年级、学期、难度枚举合法性，子题列表与答案非空
4. 语法选择 / 完形填空正文空位数量与 qs.length 一致性及 shiftBlanks 重排验证
5. 英语题组引用的全部 assets/images/* 原图文件存在且 images-base64-en.js 100% 覆盖
"""

import os
import re
import sys
import json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EN_DATA_PATH = os.path.join(ROOT, 'js', 'data', 'english-questions.js')
MATH_DATA_PATH = os.path.join(ROOT, 'js', 'data', 'questions.js')
EN_B64_PATH = os.path.join(ROOT, 'js', 'data', 'images-base64-en.js')

VALID_TYPES = {'语法选择', '完形填空', '阅读理解', '配对阅读', '选词填空', '读写综合', '书面表达'}
VALID_GRADES = {'初一', '初二', '初三'}
VALID_SEMESTERS = {'上册', '下册'}
VALID_DIFFS = {'易', '中', '难'}


def load_english_data():
    with open(EN_DATA_PATH, 'r', encoding='utf-8') as f:
        text = f.read()
    b_idx = text.find('window.ENGLISH_QUESTION_BANK =')
    f_idx = text.find('window.ENGLISH_FAMOUS_PAPERS =')
    if b_idx == -1 or f_idx == -1:
        raise RuntimeError('english-questions.js 缺少 ENGLISH_QUESTION_BANK 或 ENGLISH_FAMOUS_PAPERS 定义')
    b_start = text.find('[', b_idx)
    b_end = text.rfind(']', b_start, f_idx) + 1
    f_start = text.find('[', f_idx)
    f_end = text.rfind(']') + 1
    return json.loads(text[b_start:b_end]), json.loads(text[f_start:f_end])


def load_math_ids():
    with open(MATH_DATA_PATH, 'r', encoding='utf-8') as f:
        text = f.read()
    return set(re.findall(r'"id"\s*:\s*"([^"]+)"', text))


def load_en_b64_keys():
    with open(EN_B64_PATH, 'r', encoding='utf-8') as f:
        text = f.read()
    marker = 'Object.assign(window.IMAGE_BASE64_MAP,'
    idx = text.find(marker)
    s = text.find('{', idx if idx != -1 else 0)
    e = text.rfind('}') + 1
    return set(json.loads(text[s:e]).keys())


def shift_blanks(s, start, is_html):
    if not start or start == 1:
        return s
    if is_html:
        return re.sub(
            r'<u>((?:\s|&nbsp;)*)(\d+)((?:\s|&nbsp;)*)</u>',
            lambda m: f"<u>{m.group(1)}{start + int(m.group(2)) - 1}{m.group(3)}</u>",
            s
        )
    return re.sub(
        r'___(\d+)___',
        lambda m: f"___{start + int(m.group(1)) - 1}___",
        s
    )


def main():
    errors = []
    warnings = []

    en_items, famous_papers = load_english_data()
    math_ids = load_math_ids()
    en_b64_keys = load_en_b64_keys()

    print(f'[INFO] 英语题组总数: {len(en_items)}，名校套卷数: {len(famous_papers)}，Base64 覆盖数: {len(en_b64_keys)}')

    # 1. ID 唯一性与跨科零冲突
    seen_ids = set()
    dup_ids = []
    for it in en_items:
        qid = it.get('id')
        if not qid:
            errors.append('存在缺少 id 的英语题组')
            continue
        if qid in seen_ids:
            dup_ids.append(qid)
        seen_ids.add(qid)
    if dup_ids:
        errors.append(f'英语题库存在重复 ID: {dup_ids[:10]}')

    cross_overlap = seen_ids & math_ids
    if cross_overlap:
        errors.append(f'英语与数学题库存在 ID 冲突: {list(cross_overlap)[:10]}')

    # 2. 名校卷引用完整性
    for paper in famous_papers:
        pid = paper.get('id')
        item_ids = paper.get('itemIds') or []
        if not item_ids:
            errors.append(f'名校卷 {pid} 缺少 itemIds')
        for iid in item_ids:
            if iid not in seen_ids:
                errors.append(f'名校卷 {pid} 引用了不存在的题组 ID: {iid}')

    # 3. 枚举合法性与子题非空
    img_pat = re.compile(r'assets/images/[^"\'\s<>\\)]+')
    all_img_refs = set()
    blank_mismatch_count = 0

    for it in en_items:
        qid = it.get('id', '<unknown>')
        qtype = it.get('type')
        grade = it.get('grade')
        sem = it.get('semester')
        diff = it.get('difficulty')
        qs = it.get('qs') or []

        if qtype not in VALID_TYPES:
            errors.append(f'{qid}: 非法题型 {qtype}')
        if grade not in VALID_GRADES:
            errors.append(f'{qid}: 非法年级 {grade}')
        if sem not in VALID_SEMESTERS:
            errors.append(f'{qid}: 非法学期 {sem}')
        if diff not in VALID_DIFFS:
            errors.append(f'{qid}: 非法难度 {diff}')
        if not qs:
            errors.append(f'{qid}: qs 子题列表为空')
        else:
            for idx, q in enumerate(qs):
                if not str(q.get('ans', '')).strip():
                    errors.append(f'{qid} 第 {idx+1} 小题缺少 ans')

        # 4. 语法选择/完形填空正文空位校验 + shiftBlanks 校验
        if qtype in ('语法选择', '完形填空'):
            p_html = it.get('passageHtml') or ''
            p_txt = it.get('passage') or ''
            if p_html:
                html_blanks = re.findall(r'<u>(?:\s|&nbsp;)*(\d+)(?:\s|&nbsp;)*</u>', p_html)
                if len(html_blanks) != len(qs):
                    blank_mismatch_count += 1
                    warnings.append(f'{qid} ({qtype}): passageHtml 空位数 {len(html_blanks)} != 子题数 {len(qs)}')
                elif html_blanks:
                    shifted = shift_blanks(p_html, 11, True)
                    shifted_nums = re.findall(r'<u>(?:\s|&nbsp;)*(\d+)(?:\s|&nbsp;)*</u>', shifted)
                    if int(shifted_nums[0]) != int(html_blanks[0]) + 10:
                        errors.append(f'{qid}: shiftBlanks(html) 偏移异常')
            elif p_txt:
                txt_blanks = re.findall(r'___(\d+)___', p_txt)
                if len(txt_blanks) != len(qs):
                    blank_mismatch_count += 1
                    warnings.append(f'{qid} ({qtype}): passage 空位数 {len(txt_blanks)} != 子题数 {len(qs)}')

        # 收集图片引用
        for field in (it.get('passageHtml') or '', it.get('passage') or ''):
            all_img_refs.update(img_pat.findall(field))
        for q in qs:
            all_img_refs.update(img_pat.findall(str(q.get('q') or '')))
            for opt in (q.get('opts') or []):
                all_img_refs.update(img_pat.findall(str(opt or '')))

    # 5. 图片文件存在性与 Base64 覆盖率
    missing_disk = []
    missing_b64 = []
    for ref in sorted(all_img_refs):
        full_path = os.path.join(ROOT, ref)
        if not os.path.isfile(full_path):
            missing_disk.append(ref)
        if ref not in en_b64_keys:
            missing_b64.append(ref)

    if missing_disk:
        errors.append(f'磁盘缺失英语配图 ({len(missing_disk)} 张): {missing_disk[:10]}')
    if missing_b64:
        errors.append(f'images-base64-en.js 缺失英语配图 ({len(missing_b64)} 张): {missing_b64[:10]}')

    print(f'[INFO] 英语配图引用总数: {len(all_img_refs)}，磁盘缺失: {len(missing_disk)}，Base64 缺失: {len(missing_b64)}')
    if warnings:
        print(f'[WARN] 发现 {len(warnings)} 条非阻断提示（空位数量差异: {blank_mismatch_count} 条），前 5 条:')
        for w in warnings[:5]:
            print('  -', w)

    if errors:
        print(f'\n[FAIL] 英语题库质检发现 {len(errors)} 个错误:')
        for e in errors:
            print('  ✗', e)
        sys.exit(1)

    print('\n[PASS] 英语题库 5 项质量门禁全部通过！')


if __name__ == '__main__':
    main()
