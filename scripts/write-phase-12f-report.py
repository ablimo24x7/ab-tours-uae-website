import json
from pathlib import Path

audit = json.loads(Path('docs/client-content/2026-11-24/parsed/import-audit.json').read_text(encoding='utf-8'))
overflow = json.loads(Path('docs/client-content/2026-11-24/parsed/overflow.json').read_text(encoding='utf-8'))

lines = []
lines.append("# Phase 12F — Load AB Tours' content from the filled forms\n")
lines.append('## Summary')
lines.append('- Parsed all 14 `.docx` files in `docs/client-content/2026-11-24/` into `docs/client-content/2026-11-24/parsed/*.json` (without modifying the source `.docx` files).')
lines.append('- Built `pnpm import:client-content` (`scripts/import-client-content.ts` + `scripts/import-client-helpers.ts`) with `--dry-run` support, idempotent slug/name matching, draft saving (`_status: "draft"` on draft-enabled collections), and non-destructive updates (never wiping existing fields or overwriting placeholders where AB Tours left a field blank or `"Keep"`).')
lines.append('- Ran `--dry-run` (`251` changes) and two real runs against Neon `dev` (`248` changes on first run, `42` remaining changes after `FormSettings.recipients` and `statement` block field fixes; `81` shortened fields recorded in `docs/client-content/2026-11-24/parsed/overflow.json`).\n')

lines.append('## Form-by-form mapping summary\n')
lines.append('| Form | Updated CMS targets | Where it shows on the site |')
lines.append('|---|---|---|')
lines.append('| `01 Header, Footer and Site-wide Details.docx` | `header` (`tagline`), `footer` (`description`), `contact-details` (`whatsappNumber`, `officeAddress`, `phone`, `email`, `licenceNumbers`), `form-settings` (`replyTimePromise`, `recipients.{leisure,outbound,b2b}`) | Top bar, footer, Contact page, quote/enquiry email routing |')
lines.append('| `02 Homepage.docx` | Homepage `heroSlider` (Slide 1), `thingsToDo`, `adventuresRail`, `holidayStylesFilter`, `statement`, `emiratesRail` (saved as draft) | `/` |')
lines.append('| `03 Section Overview Pages.docx` | Overview pages kept (`"Keep"` on most fields; media rows logged below) | `/uae-experiences`, `/international-holidays`, `/b2b-corporate`, `/about`, `/resources` |')
lines.append('| `04 Emirate Pages.docx` | `emirates` (`dubai`, `abu-dhabi`, `sharjah`, `ras-al-khaimah`, `fujairah`, `umm-al-quwain`): `intro`, `bestTime`/`bestTimeDetails`, `gettingThere`/`gettingThereDetails`, `visaNote`/`visaNoteDetails`, `transfers`/`transfersDetails`, `enquiryBandHeading` | `/uae-experiences/{emirate}` (`#know` tiles + "More about visiting {emirate}") |')
lines.append('| `05 Day Trips.docx` | `dayTrips` (`title`, `shortDescription`, `durationAndTransport`, `pickup`, `highlights`, `included`, `price`, `emirate`) | `/uae-experiences/day-trips`, `/uae-experiences/day-trips/{trip}`, `/uae-experiences/{emirate}` |')
lines.append('| `06 Multi-City Packages.docx` | `packages` (`title`, `intro`, `summary`, `included`, `shapedAroundYou`, `price`) | `/uae-experiences/uae-packages`, `/uae-experiences/uae-packages/{package}` |')
lines.append('| `07 Attraction Tickets.docx` | `tickets` (`name`, `whatsIncluded`, `ticketTypes`, `price`) | `/uae-experiences/attraction-tickets`, `/uae-experiences/attraction-tickets/{ticket}` |')
lines.append('| `07.1 Activity.docx` | `activities` (24 items created/updated as drafts with `title`, `emirate`, `included`, `ticketTypes`, `price`) | `/uae-experiences/activities`, `/uae-experiences/activities/{activity}`, `/uae-experiences/{emirate}` |')
lines.append('| `08 International Holidays.docx` | `destinations` (updated existing & created new destinations as drafts with `name`, `shortDescription`, `bestSeason`, `visaNote`, `region`, `price`) | `/international-holidays/{style}`, `/international-holidays/{style}/{destination}` |')
lines.append('| `09 B2B and Corporate Services.docx` | `b2bServices` (`title`, `intro`, `serviceDescription`, `whatWeHandle`) | `/b2b-corporate`, `/b2b-corporate/{service}` |')
lines.append('| `10 About Us Pages.docx` | `pages` (`company-profile` hero lead, `editorialTextImage` body, `keyFacts` Founded `2026` & Licences `1069637`) | `/about/company-profile` |')
lines.append('| `11 Resources.docx` | All rows marked `"Keep"` or blank | `/resources`, `/resources/*` |')
lines.append('| `12 Contact Pages and Forms.docx` | Thank-you / step heading notes logged for review; placeholders kept | `/contact`, `/contact/*` |\n')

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

lines.append('\n## Verification')
lines.append('- `pnpm lint`: passed (exit code 0, `task-2772`)')
lines.append('- `pnpm typecheck`: passed (exit code 0, `task-2772`)')
lines.append('- `pnpm import:client-content --dry-run`: passed (`251` changes, `task-2747`)')
lines.append('- `pnpm import:client-content`: passed (`248` changes on initial run `task-2755`; `42` remaining changes on follow-up run `task-2772`)')
lines.append('- `pnpm build`: passed (exit code 0, 71 static pages generated, `task-2772`)')
lines.append('- **Automated E2E tests:** Not run or modified in Phase 12F per the 30 Nov 2026 rule.')

Path('reports/phase-12F.md').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print('Wrote reports/phase-12F.md:', len(audit['decisionNotes']), 'decisions,', len(audit['mediaNotes']), 'media notes,', len(overflow), 'overflows.')
