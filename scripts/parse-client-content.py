import json
import os
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}

INPUT_DIR = Path('docs/client-content/2026-11-24')
OUT_DIR = INPUT_DIR / 'parsed'
OUT_DIR.mkdir(parents=True, exist_ok=True)


def para_text(p) -> str:
    parts = []
    for elem in p.iter():
        tag = elem.tag.split('}')[-1]
        if tag == 't' and elem.text:
            parts.append(elem.text)
        elif tag == 'br':
            parts.append('\n')
        elif tag == 'tab':
            parts.append('\t')
    return ''.join(parts).strip()


def cell_text(tc) -> str:
    paras = [para_text(p) for p in tc.findall('.//w:p', NS)]
    paras = [p for p in paras if p != '']
    return '\n'.join(paras).strip()


def slugify_filename(name: str) -> str:
    stem = Path(name).stem.lower()
    return re.sub(r'[^a-z0-9]+', '-', stem).strip('-')


def parse_docx(path: Path) -> dict:
    with zipfile.ZipFile(path) as zf:
        root = ET.fromstring(zf.read('word/document.xml'))
    body = root.find('w:body', NS)
    sections = []
    current_heading = ''
    table_idx = 0

    for child in body:
        tag = child.tag.split('}')[-1]
        if tag == 'p':
            txt = para_text(child)
            if txt:
                current_heading = txt if len(txt) < 180 else txt[:180]
                sections.append({'type': 'paragraph', 'text': txt})
        elif tag == 'tbl':
            rows = []
            for tr in child.findall('w:tr', NS):
                cells = [cell_text(tc) for tc in tr.findall('w:tc', NS)]
                rows.append(cells)
            headers = rows[0] if rows else []
            data_rows = rows[1:] if len(rows) > 1 else []
            sections.append({
                'type': 'table',
                'tableIndex': table_idx,
                'precedingText': current_heading,
                'headers': headers,
                'rows': data_rows,
            })
            table_idx += 1

    return {
        'file': path.name,
        'sections': sections,
    }


def main():
    files = sorted(INPUT_DIR.glob('*.docx'))
    summary = []
    for f in files:
        parsed = parse_docx(f)
        out_name = slugify_filename(f.name) + '.json'
        out_path = OUT_DIR / out_name
        out_path.write_text(json.dumps(parsed, indent=2, ensure_ascii=False), encoding='utf-8')
        tables = [s for s in parsed['sections'] if s['type'] == 'table']
        row_count = sum(len(t['rows']) for t in tables)
        summary.append(f'{f.name} -> {out_name} ({len(tables)} tables, {row_count} data rows)')
    print('\n'.join(summary))


if __name__ == '__main__':
    main()
