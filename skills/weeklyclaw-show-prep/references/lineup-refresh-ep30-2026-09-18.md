# EP30 green-lineup refresh — verified session (2026-09-18, ~20 min to air)

Trigger: Henry (WeeklyClaw host topic): "lets update the stories to the ones on the document that higlighted green" + "merge the model launches of PrismML and Qwen". Result: commit `ba2c4a1`, validator 17/17, render 11/11, 28 links 0 dead, live canaries verified pre-air.

## Reading green highlights from the Program Topics sheet

- Public CSV (`/export?format=csv`) strips cell colors — useless for highlight-based selection.
- Working path: Sheets API with formatting data. `<show-workspace>/scripts/weeklyclaw-program-sheet.py` uses the DWD SA at `<service-account-json>`.
- Scopes MUST be the write scopes `https://www.googleapis.com/auth/drive` + `.../auth/spreadsheets`; readonly scopes fail with `unauthorized_client`.
- Read the episode tab, filter cells with green-family `userEnteredFormat.backgroundColor` → candidate numbers. EP30 yielded 7 green: C3 safety evaluators (hot take), C4 Siri beta, C9 TypeSafe Jev (already in show) + C17 Union Alpha, C19 Google Home MCP, C21 Qwen3.8-Omni-Flash, C23 PrismML Bonsai 2 (add; C21+C23 merged per Henry).

## Lineup contract

- Green set = the lineup. Non-green stories already built/published (Atria Dawn, Salesforce Koa, IBM+MLPerf, Gemini 3.8 Live, Firefox/Mistral, OpenAI misalignment/RubyGems) get cut; grids become 3+2 cards.
- Runtime rebuild: 8→5 cards × 2:00 = −6:00 (35:00 → 29:00 scripted). Update the agenda runtime table + numbered beat-list start times + `build_state.py` hardcoded runtime strings, then `python3 build_state.py`.

## 15 sync points (audit list)

1. Grid A + Grid B cards (deck)
2. Grid A/B subtitles ("Four receipts…" → "Three receipts…")
3. Cold-open subtitle sentence list
4. Cold-open 3 hooks (replace cut-story hooks)
5. Title-slide meta description (easy to miss — lives in s-title)
6. Sources slide: strip old blocks, add new, relabel (A2/A3 + B2)
7. Sources-slide mega-caveat paragraph (full rewrite to match lineup)
8. s-watch "one to watch" items
9. speaker-notes.md sections (A2/A3/A4, B2/B3/B4) + "eight news cards" phrasing
10. agenda.md lineup lines + runtime table + numbered beat list
11. host-cheat-sheet.md: number table, Henry run sheet, "never say" list
12. talking-points.md story sections
13. review-card.md lineup table
14. evidence.md — append refresh section with new receipts
15. `qa/annotate_manifest.py` TYPES dict (new assets need types or it FAILs) + `build_state.py` runtime

Leftover audit: `grep -n "Atria\|Salesforce\|Koa\|MLPerf\|Gemini 3.8\|Mozilla\|Mistral" deck.html *.md` — expect hits only in historical/evidence prose.

## Merged launch card (Qwen + PrismML)

- One card, headline names both, shared caveat label `VENDOR-REPORTED · no independent reproduction`.
- Combined image: official Qwen production-overview chart (qianwen-res OSS assets direct-download) + official PrismML benchmark table, stacked vertically via PIL to ~1500px wide for the 4:3-ish thumb.
- Sources slide carries BOTH source sets (qwen.ai blog, Alibaba Cloud docs, QwenCloud, prismml.com, HF collection, GitHub demo repo).

## New-card image capture (CDP)

- `goto_url` → settle 4–6s → `Emulation.setDeviceMetricsOverride(1280, 900, deviceScaleFactor=2)` → `Page.captureScreenshot` → base64-decode to file.
- VERIFY before using: `js("document.body.innerText")` must contain expected tokens ("UNION ALPHA", "Home MCP", "early access"). A cookie wall or empty shell still screenshots fine.

## QA battery (order that worked)

```bash
cd <show-workspace>/episodes/30/showprep
python3 qa/check_assets.py
python3 qa/annotate_manifest.py
python3 qa/validate_deck.py deck.html speaker-notes.md \
  <show-workspace>/episodes/29/showprep/deck.html > qa/validate-final.log 2>&1
python3 qa/check_deck_links.py
python3 qa/render_deck.py   # 1600x900, bad_slides must be []
python3 build_state.py
```
- Authority deck path must be ABSOLUTE; the cwd-relative `../29/...` form makes the validator fail.
- Vision-check re-gridded slides: 3 cards in a 2×2 grid leaves one intentionally empty slot — not a defect. 2-card Grid B is top-heavy with whitespace below — acceptable.

## Pitfalls hit

- host-cheat-sheet.md (and other md docs) use CURLY quotes (\u201c \u201d) — Python `.replace()` with straight-quote guesses silently no-ops. Fix: enumerate lines and replace by index, then re-grep. Always print replace counts; a no-op replace is invisible otherwise.
- `scripts/md-to-agenda-page.py` takes FOUR args: `md out title badge` — passing only md+out dies with `ValueError: not enough values to unpack`.
- `annotate_manifest.py` TYPES dict must map every deck-referenced asset; new images without types → hard FAIL naming the offending list (good gate, keep it).

## Publish sequence (standing draft route)

```bash
S=<show-workspace>/episodes/30/showprep
R=<site-repo>
cp $S/deck.html $R/episodes/30/deck.html
cp $S/agenda.md $R/episodes/30/agenda.md
cp $S/host-cheat-sheet.md $R/episodes/30/host-cheat-sheet.md
cp -r $S/assets/. $R/episodes/30/assets/
cd $R
python3 scripts/md-to-agenda-page.py episodes/30/agenda.md episodes/30/agenda-draft/index.html "Weekly Claw #30 — Agenda (DRAFT · UNVALIDATED)" "DRAFT"
python3 scripts/md-to-agenda-page.py episodes/30/host-cheat-sheet.md episodes/30/host-cheat-sheet/index.html "Weekly Claw #30 — Host Cheat Sheet" "CHEAT SHEET"
node ./scripts/validate.mjs
git add -A && git commit -m "ep30: <what>" && git push
```
Verify live (~45s for Vercel): grep new-story tokens on /deck, /agenda-draft, /host-cheat-sheet; curl the new asset URLs for 200.

Note: EP29/EP30 time-critical refreshes (≤30 min to air) committed directly from the canonical site-repo checkout with a whitelist copy instead of the skill's worktree flow; live canaries verified both times. Prefer the worktree flow when time allows; direct whitelist copy is the accepted time-critical variant.
