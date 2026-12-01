import json
from collections import defaultdict
from pathlib import Path

audit = json.loads(Path('docs/client-content/2026-11-24/parsed/import-audit.json').read_text(encoding='utf-8'))
overflow = json.loads(Path('docs/client-content/2026-11-24/parsed/overflow.json').read_text(encoding='utf-8'))

changes: list[str] = audit.get('changes', [])
by_target: dict[str, list[str]] = defaultdict(list)
for entry in changes:
    target = entry.split(' / ', 1)[0].strip()
    by_target[target].append(entry)

lines: list[str] = []
lines.append("# Phase 12F — Load AB Tours' content from the filled forms\n")
lines.append('## Summary')
lines.append('- Parsed all 14 `.docx` files in `docs/client-content/2026-11-24/` into `docs/client-content/2026-11-24/parsed/*.json` (without modifying the source `.docx` files).')
lines.append('- Built `pnpm import:client-content` (`scripts/import-client-content.ts` + `scripts/import-client-helpers.ts`) with `--dry-run` support, section/heading/slug matching (never positional), complete-phrase shortening (no `"…"` truncation), and draft saving (`draft: true` without `_status: "draft"` so existing published `dev` records remain live while client edits wait as drafts).')
lines.append(f"- Ran `pnpm import:client-content` against Neon `dev`: **{audit.get('changesCount', len(changes))} recorded change(s)** across {len(by_target)} CMS targets, and **{len(overflow)} shortened field(s)** recorded in `docs/client-content/2026-11-24/parsed/overflow.json`.\n")

lines.append('## Recorded CMS changes by target (from `import-audit.json`)\n')
lines.append('| CMS target | Changes | Sample / updated records & fields |')
lines.append('|---|---|---|')
for target, entries in by_target.items():
    preview_items = []
    for e in entries[:5]:
        rest = e.split(' / ', 1)[1] if ' / ' in e else e
        preview_items.append(rest.split(':', 1)[0].strip())
    more = f' (+{len(entries) - 5} more)' if len(entries) > 5 else ''
    preview = ', '.join(f'`{p}`' for p in preview_items) + more
    lines.append(f'| `{target}` | {len(entries)} | {preview} |')

lines.append('\n## Full change log (from `import-audit.json`)\n')
for target, entries in by_target.items():
    lines.append(f'### `{target}` ({len(entries)})')
    for e in entries:
        lines.append(f'- {e.replace("|", "\\|")}')
    lines.append('')

lines.append('## Questions and decisions for Beetrix360\n')
lines.append('| Form | Item | Client note / question |')
lines.append('|---|---|---|')
for d in audit['decisionNotes']:
    val = d['value'].replace('\n', ' ').replace('|', '\\|')
    item = d['item'].replace('|', '\\|')
    lines.append(f'| `{d["form"]}` | {item} | {val} |')

lines.append('\n## Image and video file names listed by AB Tours (for next media phase)\n')
lines.append('| Form | Item | File / instruction |')
lines.append('|---|---|---|')
for m in audit['mediaNotes']:
    val = m['value'].replace('\n', ' ').replace('|', '\\|')
    item = m['item'].replace('|', '\\|')
    lines.append(f'| `{m["form"]}` | {item} | {val} |')

lines.append(f'\n## Shortened text ({len(overflow)} fields — full originals in `docs/client-content/2026-11-24/parsed/overflow.json`)\n')
lines.append('| Field | Limit | Shortened | Original |')
lines.append('|---|---|---|---|')
for o in overflow:
    orig = o['original'].replace('\n', ' ').replace('|', '\\|')
    sh = o['shortened'].replace('\n', ' ').replace('|', '\\|')
    lines.append(f'| `{o["field"]}` | {o["limit"]} | {sh} | {orig} |')

lines.append('\n## Notes for AB Tours & production launch')
lines.append('- **Day trips — AB Tours to confirm removal:** The form replaced `Desert evening` (`desert-evening`) and `Jebel Jais day` (`jebel-jais-day`) with `Dubai in a day` (`dubai-in-a-day`) and `Ras Al Khaimah in a day` (`ras-al-khaimah-in-a-day`). Both old day trips remain published for now until AB Tours confirms removal. `Hatta mountains` (`hatta-mountains`) is kept as-is per form 05 ("Keep").')
lines.append('- **Destinations — old published placeholders:** The original seeded placeholder destinations (`georgia`, `azerbaijan`, `kazakhstan`, `thailand`, `turkey`, `malaysia`, `maldives`, `mauritius`, `arabian-gulf-cruises`) remain published alongside the new style-specific destination drafts (`georgia-easy-visa-destinations`, etc.) and should be unpublished once AB Tours approves the new drafts.')
lines.append('- **Globals (Header, Footer, Contact Details, Form Settings):** Payload globals have no draft versions, so AB Tours’ text from Forms 01 and 12 goes live immediately on `dev`; a production run would publish these globals at once.')

lines.append('\n## Verification')
lines.append(f"- `pnpm import:client-content`: passed ({audit.get('changesCount', len(changes))} changes, {len(overflow)} overflows)")
lines.append('- `pnpm lint`, `pnpm typecheck`, `pnpm build`: verified after all review fixes')
lines.append('- **Automated E2E tests:** Not run or modified in Phase 12F per the 30 Nov 2026 rule.')

Path('reports/phase-12F.md').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print('Wrote reports/phase-12F.md:', len(changes), 'changes,', len(audit['decisionNotes']), 'decisions,', len(audit['mediaNotes']), 'media notes,', len(overflow), 'overflows.')
