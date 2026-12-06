#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
题典网（初中英语）- 批量 Word (.docx) 题目自动化导入与插图提取管线
使用方式:
    python3 scripts/import-english-docx.py --file "九上语法选择.docx" --grade "初三" --sem "上册" --type "语法选择"
"""

import os
import re
import json
import base64
import zipfile
import argparse
import xml.etree.ElementTree as ET

CN_NUMS = [
    '一','二','三','四','五','六','七','八','九','十',
    '十一','十二','十三','十四','十五','十六','十七','十八','十九','二十',
    '二十一','二十二','二十三','二十四','二十五','二十六','二十七','二十八','二十九','三十'
]

GRADE_NORMALIZE = {
    '七年级': '初一', '八年级': '初二', '九年级': '初三',
    '初一': '初一', '初二': '初二', '初三': '初三'
}
GRADE_LABEL = {'初一': '七年级', '初二': '八年级', '初三': '九年级'}
DIFF_LABEL = {1: '易', 2: '中', 3: '难'}


def is_explanation(p):
    if not p:
        return False
    keywords = [
        '句意', '根据“', '故选', '固定搭配', '表特指', '表泛指', '固定结构', '；',
        '动词原形', '过去式', '比较级', '最高级', '副词', '形容词', '名词', '代词', '介词'
    ]
    if re.match(r'^\d+[\.．]', p):
        return True
    return any(kw in p for kw in keywords)


def split_opts(line):
    m = re.match(r'^\d+[\.．]\s*(.*)$', line)
    if not m:
        return []
    rest = m.group(1).strip()
    parts = re.split(r'[A-D][\.．]\s*', rest)
    return [p.strip() for p in parts[1:] if p.strip()]


def normalize_grade_sem(grade_arg, sem_arg):
    grade = GRADE_NORMALIZE.get(grade_arg, '初一')
    grade_label = GRADE_LABEL[grade]
    semester = '下册' if '下' in str(sem_arg) else '上册'
    full_semester = f'{grade_label}{semester}'
    return grade, semester, full_semester


def parse_docx(file_path, grade, semester, full_semester, q_type, id_prefix, img_dir):
    with zipfile.ZipFile(file_path, 'r') as z:
        doc_xml = z.read('word/document.xml')
        try:
            rels_xml = z.read('word/_rels/document.xml.rels')
            rels_tree = ET.fromstring(rels_xml)
            rel_map = {r.attrib.get('Id'): r.attrib.get('Target') for r in rels_tree}
        except Exception:
            rel_map = {}

    tree = ET.fromstring(doc_xml)
    namespaces = {
        'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main',
        'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
        'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
    }

    p_nodes = list(tree.iterfind('.//w:p', namespaces))
    paragraphs = []
    p_images = []

    with zipfile.ZipFile(file_path, 'r') as z:
        for p in p_nodes:
            text = (''.join(p.itertext())).strip()
            paragraphs.append(text)
            xml_str = ET.tostring(p, encoding='utf-8').decode('utf-8')
            r_ids = re.findall(r'r:embed="([^"]+)"', xml_str)
            imgs = []
            for rid in r_ids:
                target = rel_map.get(rid, '')
                if target.startswith('media/'):
                    target = 'word/' + target
                if target in z.namelist():
                    imgs.append((rid, target, z.read(target)))
            p_images.append(imgs)

    ans_indices = [i for i, p in enumerate(paragraphs) if '【答案】' in p]
    if not ans_indices:
        print('未在文档中检测到【答案】标记。')
        return []

    print(f'在文档中检测到 {len(ans_indices)} 个题组，开始解析...')

    parsed_items = []
    for i, ans_idx in enumerate(ans_indices):
        opt_lines_idx = []
        j = ans_idx - 1
        while j >= 0 and len(opt_lines_idx) < 10:
            p = paragraphs[j]
            if re.match(r'^\d+[\.．]\s*[A-D][\.．]', p):
                opt_lines_idx.insert(0, j)
            j -= 1
        if not opt_lines_idx:
            continue
        opt_start = opt_lines_idx[0]

        passage_paras_indices = []
        k = opt_start - 1
        while k >= 0:
            p = paragraphs[k]
            if not p and not p_images[k]:
                k -= 1
                continue
            if not is_explanation(p) and (len(p) > 20 or p_images[k]):
                if not re.match(r'^[请阅通]*读下面短文', p):
                    passage_paras_indices.insert(0, k)
                k -= 1
            else:
                break

        ans_line = paragraphs[ans_idx + 1] if ans_idx + 1 < len(paragraphs) else ''
        ans_matches = re.findall(r'(\d+)[\.．]\s*([A-D])', ans_line)

        diff_val = 2
        intro_val = ''
        for k in range(ans_idx + 1, min(len(paragraphs), ans_idx + 10)):
            p = paragraphs[k].strip()
            if '【难度】' in p:
                v = p.replace('【难度】', '').strip()
                try:
                    dv = float(v)
                    diff_val = 1 if dv >= 0.85 else (3 if dv < 0.6 else 2)
                except Exception:
                    diff_val = 2
            elif '【导语】' in p:
                intro_val = p.replace('【导语】', '').strip()

        exp_paras = []
        start_collecting = False
        for k in range(ans_idx + 1, min(len(paragraphs), ans_idx + 45)):
            p = paragraphs[k].strip()
            if '【详解】' in p:
                start_collecting = True
                rem = p.replace('【详解】', '').strip()
                if rem:
                    exp_paras.append(rem)
                continue
            if not start_collecting and re.match(r'^\d+[\.．]\s*句意', p):
                start_collecting = True
                exp_paras.append(p)
                continue
            if start_collecting:
                if re.match(r'^\d+[\.．]\s*[A-D][\.．]', p) or (
                    re.match(r'^[A-Z][a-zA-Z\s,]+', p)
                    and len(p) > 40
                    and not re.search(r'[\u4e00-\u9fa5]', p[:20])
                ):
                    break
                if p:
                    exp_paras.append(p)

        q_exps = {}
        cur_q = None
        cur_lines = []
        for p in exp_paras:
            m = re.match(r'^(\d+)[\.．]', p)
            if m:
                if cur_q is not None:
                    q_exps[cur_q] = '\n'.join(cur_lines)
                cur_q = int(m.group(1))
                cur_lines = [re.sub(r'^\d+[\.．]\s*', '', p)]
            else:
                if cur_q is not None:
                    cur_lines.append(p)
        if cur_q is not None:
            q_exps[cur_q] = '\n'.join(cur_lines)

        qid = f'{id_prefix}{i+1}'
        q_nums = [int(m[0]) for m in ans_matches]

        pass_text_paras = []
        pass_html_paras = []
        img_counter = 0

        for p_idx in passage_paras_indices:
            pt = paragraphs[p_idx]
            pht = pt
            for idx_in_set, qn in enumerate(q_nums):
                pat = r'(\s{2,}|_{2,})\s*' + str(qn) + r'\s*(\s{2,}|_{2,})'
                pt = re.sub(pat, f' ___{(idx_in_set+1)}___ ', pt)
                pht = re.sub(pat, f' <u>&nbsp;&nbsp;{idx_in_set+1}&nbsp;&nbsp;</u> ', pht)

            for _, img_target, raw_bytes in p_images[p_idx]:
                img_counter += 1
                ext = os.path.splitext(img_target)[1].lower() or '.png'
                img_fname = f'{qid}_{img_counter}{ext}'
                img_fpath = os.path.join(img_dir, img_fname)
                with open(img_fpath, 'wb') as img_out:
                    img_out.write(raw_bytes)
                img_tag = f'<p class="ct"><img src="assets/images/{img_fname}" alt="插图" width="200"></p>'
                pht += img_tag

            if pt:
                pass_text_paras.append(pt)
            if pht:
                pass_html_paras.append(f'<p><span class="ind">{pht}</span></p>')

        passage = '\n'.join(pass_text_paras)
        passage_html = ''.join(pass_html_paras)

        qs = []
        for idx_in_set, qn in enumerate(q_nums):
            opt_line = paragraphs[opt_lines_idx[idx_in_set]]
            opts = split_opts(opt_line)
            ans = ans_matches[idx_in_set][1]
            exp = q_exps.get(qn, '')
            qs.append({
                'q': f'({idx_in_set+1})',
                'opts': opts,
                'ans': ans,
                'exp': exp
            })

        theme = ''
        if intro_val:
            m_intro = re.search(r'本文(?:主要)?(?:讲述|介绍|讲述了|介绍了|通过)(?:了)?([^，。]{2,15})', intro_val)
            if m_intro:
                theme = m_intro.group(1).strip()
                theme = re.sub(r'的故事|的生平事迹|的经历|的来历', '', theme)
        if not theme or len(theme) < 2:
            num_str = CN_NUMS[i] if i < len(CN_NUMS) else str(i + 1)
            theme = f'篇目{num_str}'

        num_str = CN_NUMS[i] if i < len(CN_NUMS) else str(i + 1)
        sem_short = full_semester.replace('年级', '').replace('册', '')
        title = f'{sem_short}{q_type} · {num_str} {theme}'

        kp = ['记叙文', full_semester]
        if '说明文' in intro_val:
            kp[0] = '说明文'
        if '寓言' in intro_val:
            kp.insert(1, '寓言故事')

        parsed_items.append({
            'id': qid,
            'stage': 'junior',
            'type': q_type,
            'grade': grade,
            'semester': semester,
            'fullSemester': full_semester,
            'diff': diff_val,
            'difficulty': DIFF_LABEL.get(diff_val, '中'),
            'kp': kp,
            'title': title,
            'passage': passage,
            'passageHtml': passage_html,
            'intro': intro_val,
            'qs': qs
        })

    return parsed_items


def main():
    parser = argparse.ArgumentParser(description='批量解析英语 Word (.docx) 题目并自动提取插图导入题典网')
    parser.add_argument('--file', required=True, help='待导入的 .docx 试卷文件路径')
    parser.add_argument('--grade', default='初三', help='年级（初一/初二/初三 或 七年级/八年级/九年级）')
    parser.add_argument('--sem', default='上册', help='学期（上册/下册 或 九年级上册）')
    parser.add_argument('--type', default='语法选择', help='题型（如：语法选择、完形填空、阅读理解）')
    parser.add_argument('--id-prefix', default='jr_gram9a_', help='题目ID前缀')
    parser.add_argument('--data-file', default='js/data/english-questions.js', help='题典网英语题库数据文件路径')
    parser.add_argument('--b64-file', default='js/data/images-base64-en.js', help='英语离线 Base64 图片映射文件路径')
    parser.add_argument('--assets-dir', default='assets/images', help='插图保存目录')
    parser.add_argument('--dry-run', action='store_true', help='仅试运行解析并打印统计，不写入数据文件')

    args = parser.parse_args()
    os.makedirs(args.assets_dir, exist_ok=True)
    grade, semester, full_semester = normalize_grade_sem(args.grade, args.sem)

    items = parse_docx(
        file_path=args.file,
        grade=grade,
        semester=semester,
        full_semester=full_semester,
        q_type=args.type,
        id_prefix=args.id_prefix,
        img_dir=args.assets_dir
    )

    print(f'成功解析得到 {len(items)} 个标准化题组！')
    if args.dry_run:
        print('[--dry-run] 试运行模式，未写入任何题库或 Base64 文件。')
        return

    if os.path.exists(args.data_file):
        with open(args.data_file, 'r', encoding='utf-8') as f:
            content = f.read()
        bank_marker = 'window.ENGLISH_QUESTION_BANK ='
        famous_marker = 'window.ENGLISH_FAMOUS_PAPERS ='
        b_idx = content.find(bank_marker)
        f_idx = content.find(famous_marker)
        if b_idx == -1:
            raise RuntimeError(f'无法在 {args.data_file} 中找到 {bank_marker}')
        b_start = content.find('[', b_idx)
        b_end = content.rfind(']', b_start, f_idx if f_idx != -1 else len(content)) + 1
        existing = json.loads(content[b_start:b_end])
        tail = content[f_idx:] if f_idx != -1 else ''

        new_ids = {x['id'] for x in items}
        merged = [x for x in existing if x['id'] not in new_ids] + items
        with open(args.data_file, 'w', encoding='utf-8') as f:
            f.write('// 初中英语真题题库与广东名校真题卷索引（按需懒加载）\n')
            f.write('window.ENGLISH_QUESTION_BANK = ')
            f.write(json.dumps(merged, ensure_ascii=False, separators=(',', ':')))
            f.write(';\n\n')
            if tail:
                f.write(tail)
        print(f'已同步更新至 {args.data_file}，英语题库总量现有 {len(merged)} 个题组。')

        # 同步将新增配图编码并合并至 images-base64-en.js，保障 check-english-quality.py 门禁通过
        referenced_imgs = set()
        for it in items:
            raw_json = json.dumps(it, ensure_ascii=False)
            for m in re.findall(r'assets/images/[A-Za-z0-9_.-]+', raw_json):
                referenced_imgs.add(m)
        if referenced_imgs and os.path.exists(args.b64_file):
            with open(args.b64_file, 'r', encoding='utf-8') as bf:
                b64_src = bf.read()
            marker = 'Object.assign(window.IMAGE_BASE64_MAP,'
            m_idx = b64_src.find(marker)
            if m_idx != -1:
                o_start = b64_src.find('{', m_idx)
                o_end = b64_src.rfind('}') + 1
                b64_map = json.loads(b64_src[o_start:o_end])
                mime_map = {'.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml'}
                added_b64 = 0
                for rel_img in sorted(referenced_imgs):
                    if rel_img in b64_map:
                        continue
                    disk_path = rel_img if os.path.exists(rel_img) else os.path.join(args.assets_dir, os.path.basename(rel_img))
                    if not os.path.exists(disk_path):
                        continue
                    ext = os.path.splitext(disk_path)[1].lower()
                    mime = mime_map.get(ext, 'image/png')
                    with open(disk_path, 'rb') as imgf:
                        b64_map[rel_img] = f'data:{mime};base64,{base64.b64encode(imgf.read()).decode("ascii")}'
                        added_b64 += 1
                if added_b64 > 0:
                    with open(args.b64_file, 'w', encoding='utf-8') as bf:
                        bf.write('// 初中英语离线配图增量 Base64 映射（按需懒加载）\n')
                        bf.write('window.IMAGE_BASE64_MAP = window.IMAGE_BASE64_MAP || {};\n')
                        bf.write('Object.assign(window.IMAGE_BASE64_MAP, ')
                        bf.write(json.dumps(b64_map, ensure_ascii=False, separators=(',', ':')))
                        bf.write(');\n')
                    print(f'已同步补充 {added_b64} 张新配图至 {args.b64_file}（总量 {len(b64_map)} 张）。')


if __name__ == '__main__':
    main()
