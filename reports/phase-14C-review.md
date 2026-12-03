# Review: phase 14C (commit `d5af1ad`, list, edit and login polish)

Reviewed on 3 Dec 2026.

**How I checked**
- Looked at the login screenshots.
- Checked the local admin in Chrome, logged in: Day Trips list, Home page edit view (tabs and 16 blocks), and the Media list.

## Verdict: pass, after 3 small fixes

## Checked and OK
- **Login:**
  - desktop is a split card: a navy panel with the logo and "AB Tours UAE · Content management", and the form on a white card;
  - on phone, the logo and tagline sit above the white form card;
  - "Forgot password?" is still there.
- **List view:**
  - muted uppercase header row;
  - rows in a white rounded card;
  - Media thumbnails have 10 px rounded corners.
- **Edit view:**
  - the active tab is a blue pill;
  - blocks are 18 px rounded cards;
  - the status bar is a white card with the blue "Changed" pill;
  - no field errors.
- **Media:** the list, Create New and Bulk Upload work.
- **Report:** honest about the list-view `_status` limit, and it lists the internal selectors used.

## Fix
1. **Inactive tabs are hard to read.** On the edit view, the inactive tab ("SEO") has `opacity: 0.5`, which is Payload's default. On the `tint-blue` pill the navy text then fades to about 3:1 contrast, below the 4.5:1 rule.
   - Set `opacity: 1` on `.tabs-field__tab-button`, and its label, when inactive.
   - Show the inactive state with colour only: navy text on `tint-blue`, with a slightly darker tint on hover.
2. **Leftover underline under the active tab.** The active "Content" pill still shows Payload's underline indicator below it. Hide the underline for pill tabs.
3. **Logo contrast on the login's navy panel.** The wordmark uses the website colours, blue "AB." (`#0A66E8`) and green "TOURS" (`#14804A`). On `#18213F` that's only about 2.9:1 and 3.2:1. Use the same light version as the sidebar on the navy panel: a white wordmark, or the blue "AB" badge with white text. Keep the coloured logo on the white phone layout.

## Not in scope
The list-view `_status` column has no colours: Payload renders it as plain text. That's acceptable for now. A custom status cell for each collection can be a later, separate task, if AB Tours wants it.

Commit as "fix(phase-14c): review fixes". Phase 14 is then complete.
