import json
import sys
from pathlib import Path

targets = sys.argv[1:]
for p in sorted(Path('docs/client-content/2026-11-24/parsed').glob('*.json')):
    if p.name == 'overflow.json':
        continue
    if targets and not any(t in p.name for t in targets):
        continue
    data = json.loads(p.read_text(encoding='utf-8'))
    print('=== ' + data['file'] + ' ===')
    for s in data['sections']:
        if s['type'] != 'table':
            continue
        headers = s['headers']
        val_idx = len(headers) - 1
        for r in s['rows']:
            if len(r) <= val_idx:
                continue
            val = r[val_idx].strip()
            if not val or val.lower() in ('keep', 'keep.'):
                continue
            item = r[0] if r else ''
            typ = r[1] if len(r) > 1 else ''
            ti = s['tableIndex']
            pt = s['precedingText'][:45]
            preview = val.replace('\n', ' | ')
            if len(preview) > 140:
                preview = preview[:140] + '...'
            print(f'  [T{ti} | {pt}] {item} ({typ}) => {preview}')
