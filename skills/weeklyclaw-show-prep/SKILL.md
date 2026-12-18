---
name: weeklyclaw-show-prep
description: "Prepare a WeeklyClaw episode as a reviewable, reversible draft. Use for episode discovery, research and story selection, agenda, deck, speaker-notes and host-view drafts, deck validation, host review and freeze, mid-review rebuilds, and draft publication to the website."
---

# WeeklyClaw Show Prep

Prepare a Friday WeeklyClaw episode as a reviewable, reversible draft. This skill covers discovery, source verification, story selection, agenda/deck/notes generation, validation, review-card delivery, refreshes, freeze, and handoff. Show-day host edits after FREEZE — ADD: `references/show-day-add-ep35.md`; RESTRUCTURE (content combine / card retitle): `references/show-day-restructure-ep35.md`. It does not publish publicly or overwrite canonical episode files before approval.

## Scope and boundaries

- Workspace: the WeeklyClaw show workspace, which holds `episodes/<N>/`, `template.md`, `council/`, `sources/`, and scripts (operator-supplied path).
- Canonical host social handles: AndyML → `@alauppe` (a-l-a-u-p-p-e); HiM → `@Iamhenrymascot`. Never render the transposition `@aluappe` — that known typo shipped on-air in E36; treat it as a pre-export validation failure.
- Canonical site repo: github.com/h-mascot/weeklyclaw-ai (`SITE-MAP.md` is the update contract — episodes.json row order drives summaries/feed/timeline, homepage players come from sync).
- Work only under `episodes/<N>/showprep/` until approval. Read prior episodes; never modify them.
- Never touch the separate SuperAda/OpenClaw changelog workspace.
- No public YouTube, X, Bilibili, Discord (outside lifecycle authority), guest, sponsor, purchase, or production write without explicit approval.
- Approval is **Henry OR Andy**, not a two-host quorum. One authenticated explicit host instruction is sufficient for its stated scope. Preserve separate approval flags as provenance; never require both flags to be true or ask again for the same authorization.
- When a host explicitly authorizes episode publication, completion covers the full episode on **YouTube, native X video, and Bilibili**. Hand release to the [weekly-claw-youtube-publisher](../weekly-claw-youtube-publisher/SKILL.md) skill; YouTube-only publication is partial progress.
- **Website draft publication is a standing authorized action where the operator has granted it**: on every BUILD that produces a passing package, publish the deck draft to the WeeklyClaw website repo under `episodes/<N>/`. This is an internal deploy to a site Henry controls, not an external publication.
- Never modify the scheduler definition from inside a show-prep run.

## Draft publication to weeklyclaw.ai (standing authority)

Publishing the draft packet to the website repo is part of the BUILD contract for every passing seven-artifact package; material rebuilds republish the same way. The full route — worktree, whitelist packet, page generation, build, push, live canaries, and relay publishing when the prep host lacks the repo — is `references/website-draft-publication.md`; follow it rather than re-deriving steps. On Henry/Andy APPROVE, `references/publication-runbook.md` takes over.

**HARD GATE (Henry, 2026-08-28): every weekly-content message — BUILD review card, material-rev report, FREEZE, HANDOFF, draft-publication report — MUST also include the WeeklyClaw Program Topics spreadsheet link** (sync it first if the lineup changed: append `- **Score:**` blocks to `episodes/<N>/daily-topic-list.md`, run `python3 scripts/weeklyclaw-program-sheet.py`, verify via the public CSV export). Sheet: the operator-supplied Program Topics spreadsheet. A content delivery without the sheet link is an incomplete delivery.

**Draft-publication self-check on the first REFRESH tick after BUILD.** Before claiming "no action," curl `/deck`, `/agenda-draft`, and `/host-cheat-sheet` for HTTP 200. If any is missing, the BUILD skipped the standing-authorized publication — repair it during that tick via the reference route and record it in `state.json.draft_publication` and `runlog.md`; "no action" while the draft is missing is a contract failure.

## Authoritative deck template (prior APPROVED episode)

- The canonical visual/layout template for a new episode is the **prior APPROVED episode deck**, discovered at BUILD by scanning `episodes/*/showprep/state.json` for the highest episode whose `approval_state` is `APPROVED` with a non-empty root `episodes/<N>/deck.html`. Record the authority path, episode number, and sha256 in evidence.md. As of this skill the authority is Episode 23: `episodes/23/deck.html` (sha256 `3548178052bb0c8e151b61ca230930885af8b7b3016072de1bfaa38aea598785`). Henry may explicitly name a replacement; absent that instruction, use the prior APPROVED episode.
- Copy the authority deck's full `<style>` block, `<script>` block, SVG `<symbol>`/`<defs>` (including the real `<symbol id="weeklyclaw-logo">`), CSS custom properties, layout classes, and navigation/fullscreen JS **verbatim**. Replace episode-specific content only. Do not invent new CSS class systems, new SVG symbols, new brand marks, or new logo paths.
- The WeeklyClaw logo is the `<symbol id="weeklyclaw-logo">` SVG inside the authority deck, referenced via `<use href="#weeklyclaw-logo"/>`. Any `<symbol>`, `<path>`, or inline SVG that draws a claw/logo/brand mark not present in the authority deck is an invention and fails the build.
- Do NOT use the site repo's `episodes/22/deck-website-theme.html` as a template. That file is the former dark/neon theme Henry explicitly rejected during Episode 23 prep. It is retained for history only.
- Copy the prior episode's `assets/sponsors/` directory into the new showprep asset tree verbatim. Every sponsor `<img>` `src` must resolve to a file on disk whose sha256 matches the prior-episode sponsor asset. Sponsor marks are real brand assets, not invented inline icons.
- Theme traits inherited from Episode 23: light cream paper background (`--site-paper`), fine grid, teal/cyan accents (`--claw-red: #2a7e6b`), Barlow Condensed display type, IBM Plex Mono utility type, rounded editorial cards, the real `weeklyclaw-logo` SVG symbol, `claw-bg` background watermark, `glow-orb` accents, and `part-label`/`story-num` section markers.
- Read `references/prior-episode-template-authority.md` for the full deterministic template-comparison and render-QA gate recipe before any BUILD or material deck rebuild.

## Mid-show lineup refresh (green-highlight swap)

When Henry points at the Program Topics sheet ("update the stories to the ones highlighted green"), the green-highlighted candidate set IS the lineup contract: keep green stories already in the show, add missing green candidates, cut every non-green story already built — even if that lineup was validated and published. Explicit merge instructions (e.g. "merge the PrismML and Qwen launches") mean one combined card with both source sets, a combined official-artifact image, and one shared caveat label.

Cell highlights are readable ONLY through the Sheets API with formatting data — the public CSV export strips colors. Use a Google Workspace service account with domain-wide delegation (operator-supplied; scopes `drive` + `spreadsheets` — READONLY scopes fail with `unauthorized_client`), per `scripts/weeklyclaw-program-sheet.py`, and read `userEnteredFormat` background colors on the episode tab.

A story swap touches ~15 sync points beyond the deck cards: both grid subtitles, cold-open subtitle + all 3 hooks, title-slide meta description, sources-slide blocks AND the mega-caveat paragraph, s-watch items, speaker-notes sections, agenda (lineup, runtime table, beat list), host-cheat-sheet (number table, run sheet, never-say list), talking-points, review-card, evidence.md, `qa/annotate_manifest.py` TYPES map, and `build_state.py` hardcoded runtime + state.json rebuild. After editing, grep every cut story's distinctive tokens across deck + all md docs — title meta, watch items, and the mega caveat are the usual silent leftovers. Rebuild beat times from card count (5 cards × 2:00 → 29:00 on EP30), re-run the full QA battery + render, republish via the standing draft route. Checklist, commands, receipts: `references/lineup-refresh-ep30-2026-09-18.md`.

## Time gate and roles

Run the New York gate first:

```bash
TZ=America/New_York date '+%u %H %Y-%m-%d %Z'
```

Continue only on Thursday (4) or Friday (5) during hours 11–16 ET:

- Thursday 11: BUILD: discover the episode for TOMORROW's Friday show, research, select stories, build the full draft package a day early.
- Thursday 12–15: REFRESH: inspect only changes since the last successful tick and apply explicit feedback.
- Friday 11–14: REFRESH (late-news check): additive-first — verify developments since the last successful tick; prefer ADD (new segment, bench promotion, One To Watch upgrade) over rewriting the built lineup; never silently swap an approved or pinned story.
- Friday 15: FREEZE: final verification and lock current package; late stories become One To Watch unless exceptional.
- Friday 16: HANDOFF: read-only, maximum 12 lines, no regeneration.

Outside that window, return exactly `NO_REPLY` without taking a lock or changing files.

Exception: when a host explicitly orders an immediate tick outside the
gate ("run the Thursday cron now"), the operator re-fires the job with a
transient override prompt via the scheduler tool — never by weakening the
gate itself. Outside the window the no-op signature is exact: `NO_REPLY`,
0 API calls, no lock, no new files.

## Episode discovery and locking

1. Determine the active Friday episode from show dates, never by adding one to the highest existing directory. On the Thursday BUILD tick, the target show date is TOMORROW's New York Friday; on Friday ticks it is today. Inspect numeric episode `showprep/state.json`, `daily-topic-list.md`, and `agenda.md` for `show_date_ny` or `Show date`. If an episode is dated for the target show date, resume it. Otherwise choose exactly one more than the highest episode whose show date is earlier than that Friday. A pre-existing directory created by daily intelligence is the upcoming episode intake, not evidence to skip another number.
2. If today's New York date already exists in `showprep/state.json`, resume that episode. Never assign a second episode for the same show date.
3. Recovery bootstrap: any Thursday or Friday 11:00–14:00 tick without valid same-week state performs full BUILD. At Friday 15:00 without state, do a bounded abbreviated build-and-freeze only if it can pass; otherwise deliver BLOCKED. At Friday 16:00 without a usable package, deliver a read-only BLOCKED handoff.
4. Cross-check the selected episode's intended show date and the prior agenda's stated next-show date. If evidence disagrees with today, record a concise BLOCKED card instead of guessing.
5. Acquire `showprep/state.lock` atomically before writes. Lock expiry must be shorter than the hourly cadence; heartbeat long Cursor runs so healthy work remains fresh. A fresh lock means quiet exit. Recover stale locks and record why.
6. Make reruns idempotent by using a tick ID `<episode>-<NY date>-<NY hour>` and checking persisted state before duplicating artifacts or messages.
7. Remove the lock after the run, including blocked or failed paths where safe.

## Research and story selection

- Before scoring the raw candidate pool, check the active episode for a finished, ordered host document: talking-points file, run-of-show, host agenda, or equivalent. If one exists, it is authoritative for selection, order, lines, questions, and ownership. Use it directly. Score the raw pool only to fill gaps the host did not cover, or when no finished host document exists. Record the authoritative path and any gap-filling decisions.
- Treat the week's verified daily program-intelligence output as a raw candidate pool subordinate to a finished host document. When no finished host document exists, prefer that pool and add only a focused gap sweep of primary sources and credible independent reporting.
- Before research or drafting, inspect the originating WeeklyClaw host topic and active episode files for links, posts, videos, demos, screenshots, or documents shared by Henry or Andy. Host-shared resources are authoritative editorial inputs: preserve every exact URL in a dedicated `sources/host-shared-resources.md` ledger, associate each with its segment, retrieve/read it where tooling permits, and carry it into the agenda's `Sources and production notes`, slide-by-slide speaker notes, and a clickable deck Sources/Host Resources appendix. Never silently replace, omit, or "improve away" a host-shared link. Host-shared resources do not waive fact-checking: classify official/primary sources separately from community commentary, corroborate material factual claims, and label unresolved claims.
- For each selected topic, find equivalent presenter resources even when hosts supplied none: at least one primary/official receipt plus one useful visual, demo, video, or credible practitioner discussion when available. Record direct URL, creator/account, what it demonstrates, source tier, retrieval result, presenter use, cue/timestamp for video, and fallback. If no useful equivalent exists after materially different searches, record the failed searches rather than inventing one.
- Keep a source ledger per story with URL, retrieval time, source tier, claims, caveats, and verification status.
- Score candidates 0–10 using consequence/industry shift (25%), Henry/operator angle (20%), evidence quality (20%), novelty (15%), narrative connection (10%), and clip-ability (10%).
- Target up to five segments at >=8.5. Five is a target, not a padding quota. If only three or four qualify, select those, enlarge the bench, and state the shorter lineup on the review card. A lower-scoring story remains bench-only unless Henry explicitly promotes it.
- **Henry's X signal is a NEWS FILTER first, a topic source second (Henry, 2026-08-21: "The idea is not to use all tweets but only breaking news topics for the week").** Before scoring, read the tweet backup at `sources/henry-tweets/` in the show workspace (per-day `YYYY-MM-DD.jsonl`, canonical `all.jsonl`, refreshed every 4h by the tweet-backup job). From his week's tweets, extract only launch-grade news (new model/chip/product releases, first-ever facts, confirmed deals) that broke inside the episode window; his topic volume, opinion posts, and engagement counts calibrate ordering and the Henry-section, but NEVER add a segment for a topic he tweeted heavily if the underlying launch is not this-week news (Qwen3.8-27B, Grok Bot, GLM-5.3, Ultrafast were all correctly excluded from Episode 26 despite heavy tweeting). Direct posts/quote commentary outrank bare reposts for ordering only. On backup staleness (>24h), fall back to an authorized X CLI read of his recent posts (`user-tweets iAmHenryMascot -n 40 --json`) and mark `HENRY_X_PULSE_INCOMPLETE` on failure.
- **Episode news window = previous episode AIRTIME, not the last daily-intake completion (Henry, 2026-08-21: "did anything happen on it this week?").** A story qualifies for episode N only if its primary launch receipt landed AFTER episode N-1 aired (Friday 16:00 ET / 20:00 UTC). The daily-intelligence freshness cutoff is the Friday ~09:05 EDT intake completion, which finishes pre-show — so a Friday-morning launch (e.g. Qwen3.8-2.4T posted Aug 14 15:02 UTC, ~5h before Episode 25 aired) wrongly gets promoted as next-episode news. When scoring a candidate, compare its launch timestamp against the PRIOR EPISODE'S AIRTIME, not against the last intake cursor. Follow-on developments of an aired story (community quants, demand metrics, new variant routes) are supporting color at most, never a fresh segment.
- Deduplicate against the week's lists and the last three aired editions, INCLUDING Henry's tweeted topics already covered on a prior episode — a follow-on development is news, a re-tread of last week's release is not (e.g. Qwen3.8-27B weights aired on Episode 25; only a genuinely new release qualifies again). Merge related developments when they share an entity or causal thread and can land cleanly in about five minutes; each cluster names its umbrella thesis, sub-stories, narrative order, shared landing line, and one host question, rescored as one editorial unit while preserving constituent scores. Each constituent belongs to one selected cluster unless an explicit cross-reference explains the overlap.
- Treat release ecosystems as evidence layers, not separate filler stories: Hugging Face model cards, files, licenses, quantizations, demos, and deployment recipes should deepen the relevant model-launch cluster unless they create a materially different audience takeaway.
- Require two independent receipts for aired factual claims where possible. If the first corroboration search fails, retry with materially different terms, entity names, date ranges, and source types before excluding the claim; record the retries and result. Label vendor-reported figures. Never turn a secondary comparison into a primary receipt.
- For video/image launches, find official playable examples and record creator, direct URL, cue/timestamps, poster/fallback, provenance, and embedding/rights status. For language/reasoning model comparisons, build sourced tables covering architecture/active parameters, context, modality, license/weights, benchmark source, API price, quantization, hardware/runtime claims, and caveats; unknown cells stay unknown.
- Sequence by a named narrative arc, not raw score order. Mark the first optional cut.

## Draft package

Create only under `episodes/<N>/showprep/`:

- `state.json`, `candidates.json`, `candidates.md`
- `sources/<slug>.md`
- `revs/agenda.rev<N>.md`, `deck.rev<N>.html`, `talking-points.rev<N>.md`, `speaker-notes.rev<N>.md`, `henry-section.rev<N>.md`, `andy-section.rev<N>.md`, `host-cheat-sheet.rev<N>.md`
- `assets/images/`, `assets/videos/`, `media-manifest.json`
- `workflow-feedback.md`, `evidence.md`, append-only `runlog.md`
- A concise review card with exact commands: `APPROVE`, `SWAP <slot> <candidate>`, `DROP <slot>`, `PIN <candidate>`, `ORDER ...`, or free text.

## Agenda talk-track contract

- **Standing ownership rule (Henry, 2026-08-20): What Happened This Week segments are ALWAYS Henry-led.** Never assign Andy the lead on a news segment and never rotate/flip segment leads between rebuilds. Andy participates via caveat, support angle, or fallback prose only, unless Henry explicitly assigns him a lead for a specific segment in that episode. The rule is recorded in `template.md`, the cron prompt, and here; a revision that marks a What Happened This Week segment "Andy lead" (Episode 26 rev1 did exactly this on S2/S4) fails host-format lint and must be reassigned at the next revision.

- **Close recap rule (Andy, 2026-08-21): recap the episode exactly ONCE at the end of the show; never recap the recap.** Applies to close scripts, host cheat sheets, and any end-of-show copy drafted from the show. A close section that re-summarizes items already covered in the recap, or a cheat sheet whose end-of-show block repeats the recap, fails host-format lint. Recorded in `template.md`, `templates/agenda-template.md`, the cron prompt, and here.

- Read the workspace `template.md` before generating any agenda revision. The packaged baseline is `templates/agenda-template.md`; if the workspace copy is absent or intentionally refreshed, seed/reconcile it from that template rather than inventing a new structure.
- Match each host's working style. Henry gets concise segment/talking-point bullets, an optional landing line, and a handoff cue. Never force a word-for-word Henry script.
- Andy gets a complete natural fallback talk track wherever he participates, followed by the handoff cue. It is a safety net he may paraphrase, not a requirement to read verbatim.
- General segment bullets may precede the host material. Do not duplicate them verbatim in Andy's fallback prose, and do not force rigid alternating-speaker dialogue where the run of show does not need it.
- Integrate verified facts, caveats, transitions, host questions, landing lines, and video talk content into the appropriate bullets or Andy fallback prose.
- Video research should contribute its talk content directly to the relevant section. If it lacks a usable talk-track, write one from verified evidence rather than assuming it exists.
- Keep target runtime at 32–38 minutes and hard stop at 45 minutes. Signal From Outside is the permanent weekly video-review anchor; cut or compress the optional rotating block first.

Use the authoritative deck template described above (prior APPROVED episode). The default shape is cold open, first sponsor read, up to five story segments, **Signal From Outside / weekly video review**, one optional rotating block, hot take, second sponsor read, close, and a non-air build reference. **Sponsor position is a weekly rotation, not a permanent Herald-first layout:** inspect the prior aired/approved episode's two sponsor slots and invert them for the current episode unless Henry or Andy specifies a different order. Apply the same order to the deck, agenda, speaker notes, talking points, Henry view, Andy view, and host cheat sheet, while preserving the latest approved sponsor language until a host returns revised copy. Reserve Hot Take before drafting news and verify that its proposition, framing, and question do not repeat a news segment; replace or omit it if they do. Signal From Outside is a permanent weekly anchor, not part of the rotation. The optional rotating block may be Tool Fight, Builder Demo, or Audience Question. Target 32–38 minutes and a 45-minute hard stop; cut or compress the optional rotating block before cutting the video anchor.

### Signal From Outside — weekly video selection contract

The anchor video is chosen by an explicit selection pass, not by story-score spill-over. Clip-ability in the 0–10 story rubric scores the STORY; it is never the anchor-video criterion.

**Segment identity (Andy, 2026-09-13):** WeeklyClaw is a live builder show about AI, agents, devtools, startups, and the weird edge of software — agentic engineering wherever it happens. It is not an OpenClaw community-update show. OpenClaw-adjacent content earns the slot only by generalizing (their scar tissue is everyone's forecast), never as project news, roadmap, or community update. Never announce or meta-comment the broader-show posture; justify picks with stakes for the viewer.

Selection pass:

1. **Sweep the last 7 days** — expand to 14 when the week is thin, and say so in the output. Priority sources: named voices (Steinberger, frontier-lab leadership, Karpathy, Willison, DHH, swyx), institutional channels (GitHub, OpenAI, Anthropic, Microsoft Developer, Y Combinator, Latent Space, Lex, conference channels), then practitioners (Theo t3.gg, The Neuron). Verified sweep/transcript commands and channel-handle traps: `references/signal-from-outside-video-selection.md`.
2. **Select on content, not titles or thumbnails** — read the transcript of the leading candidate(s) before committing. One strong verified pick beats a mandatory five-candidate bake-off.
3. **Criteria:** thesis fit with a concrete on-air receipt (a number, a demo beat, or a contradiction); cue-able beats (30s–2m windows) or a live demo sequence; primary-source provenance recorded with creator, direct URL, measured cue/timestamps, poster still, and rights note; audience generality. Sub-3-minute launchers are news-grid material, not the anchor; multi-hour interviews rate a news-card mention at most.
4. **Record the bench** with one-line reasons in the episode intake/candidates file. A Henry/Andy override of the pick is a normal edit, not an error.

Production rules unchanged: manual start, no autoplay, poster fallback, measured timestamps only (auto-caption cues get a pre-air spot-check), local trim under `showprep/assets/videos/` when the segment depends on playback.

**Talk track:** the selection pass writes the host talk track, agenda-verbatim as clean spoken prose — why-picked open, cue beats with timestamps and react lines, handoff cue. Never paste ad-hoc chat drafts into the agenda. Tooling, worked examples (EP27–EP30), and the host-override-of-pick procedure: `references/signal-from-outside-video-selection.md`.

## Mandatory build route (Cursor) and the documented direct-authoring alternative

The default route is to run a coding agent (Cursor Agent) on the operator's
build host. It derives the six presentation/host views from the immutable
agenda revision. Stage a bounded
run directory at:

`<deck-builder>/runs/<show-date>-ep<N>/`

Copy only the canonical agenda revision, source receipts, media manifest, authoritative theme, and required prior references into `input/`. Record the agenda revision/story-set hash before Cursor starts. Run non-interactively with:

```text
--print --output-format json --model <exact-id> --force --trust
```

Try the operator's ordered fallback list of exact model IDs, one per
attempt; never a default or unnamed model.

A model is not successful because Cursor exited 0. It must create every required derived artifact, produce valid HTML, preserve source/visual sections, and pass local readback/validation. If a model hangs or returns a partial set, record the attempted model, exit/timeout, produced artifact list, hashes when available, and precise fallback reason before moving to the next route. Never call partial output a success. If every route fails, deliver the verified agenda and any valid notes/cheat-sheet artifacts, mark the deck BLOCKED, preserve evidence, and name the exact missing contract instead of disappearing.

The complete package contract is seven artifacts: canonical agenda, deck, speaker notes, consolidated talking points, Henry view, Andy view, and host cheat sheet. Cursor must produce the six derived artifacts and a receipt binding them to the staged agenda revision/story-set hash. A route passes only when all seven exist, read back, and agree on revision/story identity; any missing or invalid artifact triggers fallback.

### Direct-authoring build path (documented alternative)

When ALL of these are true, the seven-artifact package can be authored
directly in the agent session in a single 11:00 BUILD tick without invoking Cursor:

- The deck is ≤ 14 slides with a clear linear arc and uses the prior APPROVED episode's deck as the verbatim template (cream paper, teal-cyan, Barlow Condensed + IBM Plex Mono, real `weeklyclaw-logo` SVG symbol).
- The full package fits in one context window (deck HTML ≤ ~40 KB;
  total package ≤ ~140 KB across all seven files).
- No required visual asset is missing (posters retrievable via
  `yt-dlp --write-thumbnail --convert-thumbnails jpg`; sponsor marks
  copyable from the prior episode's `revs/assets/sponsors/`).

See `references/direct-build-path.md` for the full recipe, including
the agent shell guard workarounds and the `validate_deck.py` invocation. That
reference also documents the recovery BUILD pattern (verified on Episode 26
from a non-existent prior `showprep/` directory), the Henry X pulse
placeholder when X CLIs lack cookies, and the render-script divergence between
the per-frame screenshot-only QA pass and the full Playwright overlap-detection
QA pass required before APPROVE-triggered publication.

## Multimedia and notes contract

- **What Happened This Week slides are visual prompts, not briefing documents.** Use one dominant picture, video, demo, chart, or live webpage per story. On-slide copy is limited to a headline plus zero to two short context lines. No body paragraphs, bullet lists, comparison cards, metadata panels, evidence blocks, or talking points. Put details, caveats, citations, numbers, and presenter guidance in speaker notes.
- Every major story needs a verified visual cue where available: primary-source screenshot, official image, chart, UI, clip cue, or explicit fallback still.
- **Live-artifact rule (EP24/EP25 aired-video review, corrected 2026-08-21): on air the deck is a beat marker; the show is the artifact, and the artifact must dominate the slide.** Each news slide embeds a large real capture or playable video from the primary source plus a discreet `▶ LIVE` link for on-air screen share. Do not put the artifact inside a small "ON-AIR LIVE ARTIFACT" card beside dense copy. Tag artifact `type` in `media-manifest.json` (`LIVE_DEMO | LIVE_CHART | RECEIPT_PAGE | SCREEN_CAPTURE | VIDEO_CLIP`); prefer live over static. Docs-page/text-only artifacts are `WEAK-VISUAL`: propose merge/swap. Capture provenance (URL, UTC time, title verified), use relative paths, no autoplay.
- **Launch-type-aware artifact matching (Henry, 2026-08-21: "if there is a video we should use that, or a demo or a benchmark").** Match the artifact to what the story IS: hardware/chip/product launch → the vendor's official launch video; model release → the benchmark (live leaderboard/chart where possible); feature/deal → live demo, receipt page only as fallback. A receipt-page screenshot is NOT acceptable when an official video, demo, or benchmark exists — search for them BEFORE defaulting to a page capture. Episode 26 rev3 shipped static screenshots on all five news segments and dropped the `▶ LIVE` links; both were violations. See `references/on-slide-live-artifacts.md` §1 for the full preference order and the sourcing recipe (vendor launch videos often live only on the X launch post; launch-post images may BE the benchmark chart — OCR to verify).
- **Media selection hard gates (Henry: "benchmarks are more important to us than news").** Priority order for every news-slide image: (1) **benchmark/chart comparing the model or chip against peers** — beats ANY article screenshot for model and chip launches; (2) **magazine COVER page** when the story involves one — cover stories use the cover, high-profile-personality stories use the person; (3) **collage of multiple high-profile tweets** for funding/valuation/raise news — better than one article screenshot; (4) official demo video/graphs. Article-headline screenshots are the LAST resort. For Chinese/open models, CHECK HENRY'S OWN TWEETS FIRST — he runs internal benchmarks and posts the charts; his benchmark artifact is a first-class slide asset when it covers the story. **For any NEW model launch card the benchmark table IS the required primary visual — not the announcement page, not the launch-post hero image.** Order: (1) the vendor's own launch-post score-table image (OCR to verify it is a scores table), (2) live leaderboard/chart capture, (3) a rendered score card built from ledger-verified numbers citing the primary source — use when the vendor page is Cloudflare-walled to headless capture; tag it in the manifest as a rendered capture with source URL. If a launch has no published scores yet, flag the card `NO-BENCH` for the hosts instead of quietly using a page capture. Also encoded in `references/on-slide-live-artifacts.md` § Capture-failure policy.
- **Vision-verify image CONTENT and claim support, not just presence.** Every slide image gets a content check that names what is actually visible (headline text, chart axes, faces, account/platform identity), maps that evidence to the exact story claim, and records what the image does **not** prove. A reaction post about a poll is not the poll receipt: clipped quote-card text, a reaction quote, or a `Show results` fragment does not prove the poll question, options, or percentages. A legible but unattributed or uncorroborated benchmark table is `UNVERIFIED`, not `BENCHMARK_CAPTURE`; plausible model names and scores never upgrade it. A source-UI identity mismatch, cookie/consent overlay, soft-404 body, abstract sign/logo, or other content mismatch is a failure or an explicit downgrade, not a successful capture. Record the claim-to-visible-evidence mapping, provenance, negative findings, and final verdict in the manifest/runlog before publishing. Use `references/live-artifact-content-verification.md` for the evidence matrix and capture checklist.
- **Cluster same-entity / same-class news onto one slide (Henry, 2026-08-28).** Two news items about the same entity (Jalapeño + Altman AGI claim, both OpenAI) go on ONE slide. Models launched close together in the same class (GLM-5.3-Flash + Qwen Flash-Next) go on ONE slide. Under the shorter-but-more-items format ("now that we are doing shorter but more items"), target 3-4 clustered news slides instead of 9-10 single-story slides — "cluster things that are related or easily transitionable per slide."
- **Sponsor slots: beginning and end of show only (Henry, 2026-08-28: "for the sponsors, lets leave them in the beginning of the show and at the end").** No mid-show sponsor slides. The two reads stay first (after cold open) and last (before close). Rotation of WHICH sponsor leads still applies; the POSITION is fixed.
- **No internal scaffolding labels on news slides (Henry, 2026-08-21, Ep26 rev8: "The titles of these aren't the way I talk").** What Happened This Week slides must NOT carry the `story-num` kicker line (`SEG 1 · SUPERVISORY JUDGEMENT` etc.) or the owner segment tag (`S1 · HENRY`); replace the `slide-tag` content with `WHAT HAPPENED THIS WEEK` and delete the kicker div. The h2 headline IS the voice — anything that reads like run-of-show scaffolding (SEG N, S#, owner, theme codename) stays in speaker notes, not on the slide. Numbered tags on non-news slides (cold open, `03 / SIGNAL FROM OUTSIDE`, hot take, close) are unaffected.
- **News-slide h2 titles use plain launch phrasing, not editorial punchlines (Henry, 2026-08-21, Ep26 rev9→rev10: "The titles of these aren't the way I talk … keep it simple").** Two verified patterns: (a) **launch pattern** — `[Company] launches [their newest <thing>]: the [name].` / `DHH launches the Omacom Foundation with $8M.` — subject-verb-object, the launch IS the headline; (b) **statement pattern** — `Stripe buys OpenRouter, & the hot stealth model.` — one plain sentence, may name two related entities. NEVER slogan/copywriter constructions ("the chart is the launch", "Agents can pay mid-task without ever holding your keys", "A 27B model is the boss of GPT-5.5 now"). Write titles the way Henry would SAY the first line of the segment. When a host tweets about the story, mirror his tweet's plain phrasing (his Faraday RT: "a 27B model can beat GPT-5.5 … by learning when and how to use GPT-5.5 as a tool").
- **Henry-supplied artifact images (host reply "Use this for X image").** The image lands in the agent's received-image cache. Identify content via tesseract OCR when vision_analyze is unavailable (usage charts OCR cleanly: model names + token totals). Copy to `assets/images/artifacts/sN-<slug>.<ext>` as the canonical asset — never reference the cache path — then update slide src/alt/caption, bump rev, and record provenance in `media-manifest.json` (source = Henry-supplied chat image, verbatim instruction, OCR'd values; the chart data is the receipt). Publish asset + deck in the same commit and verify the live asset sha256 matches local.
- Never fabricate screenshots, quotes, charts, or media. Video cues need source URL, start/end or cue, poster/fallback, clickable link, and no autoplay.
- Every story slide exposes a clickable source link. Add a final Sources/Links slide.
- **Close-slide Discord QR (Henry, 2026-08-23): the LAST slide must include a QR code that leads to the WeeklyClaw Discord.** Use the authority deck's `.discord-qr` card verbatim: local image `assets/socials/weeklyclaw-discord-qr.png` (copy it from the prior episode's showprep `assets/socials/`), anchored to `https://weeklyclaw.ai/discord` — the rotating invite route, never a hardcoded `discord.gg/<code>` (invites expire ~30 days; resolve the route at runtime and validate the invite through the Discord API rather than embedding a code). `validate_deck.py` check 5b fails the build if the QR card, link target, or image file is missing.
- Store local media under the showprep asset directories and resolve every local path before promotion.
- Give slides stable IDs. Speaker notes must have exactly one entry per slide, and every entry must include owner, purpose, opening line or optional landing line, 3–5 talking points, evidence/caveat, question or handoff, visual cue, source links, target time, and cut contingency. Henry's view stays bullet-first; Andy's view carries complete fallback prose.
- Henry and Andy views contain only their sections plus shared transitions. Tag each host only where they have an actionable review.

## Verification gates

Before reporting a draft as ready:

1. Read back every required file and verify non-empty content.
2. Parse JSON with `python3 -m json.tool`.
3. Run `python3 scripts/validate_deck.py <deck.html> <speaker-notes.md> [authority-deck.html]`.
   The script runs 17 gate checks when the authority deck is supplied as the
   third argument (14 base + authority comparisons): slide-ID parity, JS syntax
   via `node --check -`, autoplay detection (allowing "do NOT autoplay" prose),
   **live-artifact manifest typing** (`media-manifest.json` must bind the deck's
   news paths and tag each one `VIDEO_CLIP | LIVE_DEMO | LIVE_CHART |
   SCREEN_CAPTURE | RECEIPT_PAGE`; untyped or `GENERATED_EDITORIAL_BANNER`
   artifacts fail), ≥ 10 clickable source links, final Sources slide, close-slide
   Discord QR resolution, canonical theme markers (requiring the real
   `weeklyclaw-logo` symbol, not the `claw-mark` string), local media resolution,
   segment-ID discovery, then CSS custom-property parity, SVG symbol parity,
   invented-logo rejection, layout-class coverage, sponsor-asset provenance,
   deck-size sanity, and a **document-title gate** that fails any deck whose
   `<title>` names an episode other than the one in its directory.
   Always pass the prior APPROVED episode's `deck.html` as the third argument
   on BUILD and material rebuilds. Exit 0 = PASS.
4. Parse slide IDs from the deck and note headings; assert equal order,
   count, and uniqueness.
5. Resolve every local media path and record external-link verification in `media-manifest.json`.
6. Hash the candidate set and revision artifacts. Put hashes and model attempts in `state.json`/`evidence.md`. Record the build lane's RESOLVED concrete model and effort in the BUILD runlog entry — serving-proxy aliases are opaque later, so resolve them via the proxy's alias/discovery receipts at build time. "Which model built this deck" must be answerable from the episode's own records, not reconstructed from cron configs after the fact.
7. Record gate time, inputs, candidate/source counts, story hash, artifacts, validation, approval state, and delivery purpose in `evidence.md` and `runlog.md`.
8. Run deterministic lints before review-card delivery and again before promotion: host-format structure (Henry bullets/optional line/handoff; Andy fallback prose/handoff); Hot Take/news non-duplication; cluster exclusivity/post-merge score; no staging `output/` paths in promoted files; seven-artifact manifest and shared revision/story hash; deck/notes slide-ID parity; media/cue/fallback/no-autoplay, with an `ffprobe -v error` decode gate on every `VIDEO_CLIP` asset (zero decode errors and sane bitrate — hashes alone pass truncated files); canonical theme markers/hash; runtime target 32–38 and hard stop under 45 minutes; **template-authority comparison** (the new deck's `<style>` block, SVG `<symbol>`/`<defs>`, CSS custom properties, layout classes, and JS must derive from the prior APPROVED episode deck, not be invented); **invented-logo rejection** (no `<symbol>`, `<path>`, or inline SVG drawing a claw/logo/brand mark absent from the authority deck); **sponsor-asset provenance** (every `assets/sponsors/` file resolves and matches a prior-episode sponsor asset by sha256); and **1600x900 render QA** (render both the authority deck and the new deck at 1600x900 via headless Chromium, confirm no text clipping, no element overlap, no report-like text density, and visual consistency with the authority deck's layout). See `references/prior-episode-template-authority.md` for the exact gate recipe.
9. Treat any lint failure or missing evidence receipt as a failed package, not a warning.
10. Do not promote to root `agenda.md`, `deck.html`, `henry-talking-points.md`, or `host-cheat-sheet.md` unless state is explicitly approved by Henry or Andy. Back up existing root artifacts before promotion.
11. If an authorized instruction includes `publish`, continue through website sync/deploy and live verification; changing approval state or promoting root files alone is not completion.
12. Before website publication, trace every deck-relative media path and include those files in the staged/public artifact set. A live deck with missing local media is a failed publication.
13. After publication, verify the user-facing page with content canaries and representative local media URLs, not only deploy-command success.
14. After any post-freeze fact-check or asset correction, search every public and host-facing artifact for superseded wording, compare canonical files with generator output byte-for-byte, copy in the authoritative direction, include newly referenced assets, recompute receipts/state hashes, and verify the exact public URLs return canonical bytes.

## Refresh, freeze, authority, and handoff

### Host-feedback delegation and thread availability

When Henry or Andy sends a screenshot/list of several independent review tasks and explicitly asks for subagents:

1. Translate each item into one bounded worker brief with episode, current revision, source paths, read/write authority, and required receipts.
2. Dispatch every requested worker in background mode. Keep the originating host thread available for normal conversation; do not block, wait, or poll in-thread.
3. If the user says all work should be handled by subagents, the coordinator must not begin a competing implementation. Coordinator only routes, resolves conflicts, verifies receipts, and synthesizes the final revision.
4. Use read-only scouts for discovery/research/audit and exactly one implementation owner for artifact writes. Never let multiple workers edit the same revision files.
5. If runtime concurrency is lower than requested worker count, queue remaining briefs or use an approved independent worker route. State the constraint plainly; do not silently reduce team size or make the coordinator an unrequested substitute worker.
6. Treat reply-to text, attached documents, and screenshots as one instruction packet. Preserve supersession language such as “disregard the last talk track; use this instead.” The agent's session transcript may retain only the reply caption while omitting the original message's file metadata. Before declaring the replacement payload missing, search the underlying host-chat archive for the exact quoted phrase, inspect the original message object, resolve any `mxc://` attachment through the supported asset API, and verify filename/size/hash. If the original channel archive and accessible asset stores still do not yield the replacement, stop that workstream as BLOCKED rather than retaining superseded copy.
7. Worker completion is not package completion. Read back changes, reconcile all seven artifacts, validate, render-check, update state/evidence, and only then publish the standing-authorized website draft.
8. If any worker exceeds five minutes, post one compact progress block per worker every five minutes until all finish. Use an ASCII bar, label percentages as estimated unless measured, and include `Done` plus `Left`. Completed workers stay visible at 100% while others run.
9. Never use a progress card as the final delivery. A worker marked 100% is not delivered until the coordinator surfaces the requested payload in-thread: direct mobile-openable sheet/link, substantive answer, edited artifact, or explicit blocker. Do not make Henry or Andy ask “where is it?” after reporting completion.
10. When a host supplies a replacement talk-track document, follow `references/host-supplied-talk-track-replacement.md`: preserve the full script, close every stale-reference surface, rebuild, validate, render, republish the website draft, and deliver the actual links/results.

See `references/host-feedback-parallel-execution.md` for routing and receipt templates.

- Each host, from their own authenticated account, may issue lineup `APPROVE`, `SWAP`, `DROP`, `PIN`, `ORDER`, trigger root promotion, and authorize website publication.
- Andy may also change workflow, production, video cues, ownership, and section content inside drafts; record changes in `workflow-feedback.md`. Other senders cannot approve/promote; ignore and log those commands.
- Refresh only developments since the last successful tick and explicit feedback. No-change refreshes return `NO_REPLY` while still recording successful source cursor/tick evidence.
- Refresh tick evidence path: on every REFRESH tick, append a `## YYYY-MM-DD HH:00 EDT — REFRESH tick (<tick-id>)` block to `runlog.md` that records (1) gate time and tick ID, (2) lock state on entry, (3) inputs inspected since the last successful tick (showprep directory mtime, workflow-feedback.md, host chat topic), (4) story-set unchanged or swap proposed, (5) hash readback of all seven rev artifacts against `state.json` artifact_hashes (no drift = no rebuild), (6) finding on any new >=9.0 candidate, (7) approval state, (8) pending human action. Treat the wire-output as `OK · WeeklyClaw Episode <N> Friday show prep · no action (REFRESH tick HH:00 EDT, ...)` so the cron output contract is satisfied without producing a fresh review card.
- Two-hour reminder rule: the canonical cron prompt allows one reminder at 2 PM ET FRIDAY (= 14:00 ET / 14:00 EDT during summer) if the package is still UNVALIDATED. Thursday BUILD and Thursday refreshes do not send reminders. Do not repost the full review card; a single short pointer to the review-card artifact paths and the exact APPROVE/SWAP/DROP/PIN/ORDER commands is enough. Do not send a reminder at 12:00 — the BUILD review card is already in the same host topic. **Do not confuse "two hours after BUILD" with "2 PM ET": BUILD is at 11:00 ET, so the literal 2 PM ET reminder fires at 14:00 ET, not 13:00 ET. The 13:00 tick is a plain no-change REFRESH, not a reminder slot. Computing "BUILD + 2h = 13:00" is a common mistake — pin the reminder to the literal 14:00 ET hour.** When in doubt, read the canonical cron prompt (`council/current-friday-cron-prompt.md` in the show workspace) — the skill text and cron prompt are authoritative; ad-hoc interpretations of "two-hour reminder" are not.
- Before 3 PM, propose a replacement only if it is verified, scores >=9.0, and beats the lowest unpinned story by >=0.5. Never silently swap an approved or pinned story.
- Standing interpretation: watch until showtime, mutate until 3 PM. At freeze, state APPROVED or UNVALIDATED, final revision, paths, verification time, unresolved claims, cut order, and remaining human actions. From freeze to handoff, exceptional news may trigger proposal-only alerts; do not mutate artifacts.
- **Coverage-gap check at FREEZE (Henry-approved 2026-08-21).** Before locking, match the episode window's Henry tweets (`sources/henry-tweets/all.jsonl`, originals weighted over RTs, with garble-variant regexes for auto-caption mis-hearings) against the selected lineup. Any breaking-news topic with >=5 tweets and zero segment presence gets one flag line in the FREEZE message for host decision — flagged, never auto-added. Apply the airtime news-window and launch filters first; tweet volume alone never qualifies a topic, and Henry's lived/first-hand material belongs in the Henry section, not the news rundown. Burn case: Episode 25's Grok Bot had 36 tweets (including Henry's top-engaged original of the window) and got one passing mention at 26:47.
- If unvalidated at freeze, leave root artifacts byte-identical. Handoff names exact usable `revs/` paths and labels them UNVALIDATED.
- Handoff is read-only and maximum 12 lines: State, Done, Now, Blocker, Next, final paths, approval, late story.

## Structural mid-review edits (slide removal, reorder, layout rebuild)

Full recipe in `references/structural-mid-review-edits.md` (OCR slide ID, regex block moves, speaker-notes parity, Playwright layout verification, asset whitelist, rendered-PNG delivery). Verified on Episode 26 rev5→rev6.

## References

- Read `references/host-supplied-talk-track-replacement.md` when Henry or Andy supersedes a video/talk track with a document, attachment, or reply-linked script: authority recovery, verbatim preservation, cross-artifact replacement closure, stale-reference checks, rebuild/render/publication gates, actual-result delivery.
- Read `references/show-day-restructure-ep35.md` when a host orders show-day content combines/card retitles/watch swaps: artifact-sync order, assert-based replacement discipline, demote-not-delete, negative lint gates.
- Read `references/structural-mid-review-edits.md` for slide removal/reorder/layout-rebuild edits.
- Read `references/host-shared-resources.md` before drafting or when any host shares links, posts, videos, or demos in the WeeklyClaw host topic. It defines the retrieval technique (bird/yt-dlp/curl), the three-tier classification (official/primary, practitioner/hands-on, community/discussion), the four output artifacts (source ledger, agenda production notes, deck Host Resources slide, speaker-notes appendix), the equivalent-resource finding workflow for topics where no host link was shared, and the reusable CSS/slide template for the resources card.
- Read `references/prior-episode-template-authority.md` before any BUILD or material deck rebuild. It defines how to discover the prior APPROVED episode as the verbatim visual template, the deterministic template-comparison gate (CSS/SVG/layout-marker parity), the invented-logo rejection rule, sponsor-asset provenance check, the 1600x900 headless-Chromium render-QA recipe, and — for rebuilds after a theme regression — the exact reference values (logo SVG paths, type scale, must-present/must-absent class lists, controls-parity greps) and the working CDP per-slide overflow measurement recipe.
- Read `references/cursor-deck-contract.md` for the exact fallback evidence and validation recipe.
- Read `references/direct-build-path.md` for the documented alternative to the mandatory Cursor route: when the package is small (≤ 14 slides, ≤ ~140 KB total) and the author can produce canonical-theme HTML by hand, the seven-artifact package can be authored in the agent session in a single 11:00 BUILD tick and pass every gate. Includes the agent shell guard gotchas, `node --check -` pattern, lock-release protocol, and the validate_deck.py script invocation.
- Read `references/deck-builder-pitfalls.md` before running or repairing the deck builder: nav-wiring gates, tail-splice guards, full-bleed sponsor-video slides, media-slide probe timeouts, the program-sheet parser contract, and interrupted-tick recovery order.
- `scripts/validate_deck.py` is the canonical deck validator. Copy the skill's current copy into the episode's `qa/` before claiming a PASS; episode-local copies can be laxer.
- Read `references/post-freeze-verification-and-handoff.md` after late fact-checks, asset corrections, presenter-link requests, or reports of deck slowness.
- Read `references/publication-runbook.md` whenever Henry or Andy approves, requests canonical promotion, or says to publish; it defines authority, asset closure, live canaries, and completion evidence.
- Hand every authorized finished-episode release (YouTube, native X video, Bilibili, website listing) to the [weekly-claw-youtube-publisher](../weekly-claw-youtube-publisher/SKILL.md) skill.
- Read `references/late-visual-asset-and-qr-edits.md` before post-freeze sponsor-logo, social-link, or QR-code edits; it covers concurrent-edit preservation, authoritative-direction sync, and rendered QR decode proof.
- Read `references/website-draft-publication.md` before any BUILD or first REFRESH after a BUILD. It defines the git worktree route, what to copy, what NOT to touch (gallery/homepage), the `validate.mjs` constraints that block naive card additions, the sponsor-order byte-offset check, the missing-publication recovery recipe, and the full sync script path for APPROVE-triggered listing. This is the standing-authorized publication recipe, not a one-off.
- Read `references/on-slide-live-artifacts.md` before any BUILD or material news-slide rebuild. It defines the corrected visual-first contract: one dominant picture/video/live artifact, headline, zero to two short context lines, details moved to speaker notes, source capture/provenance, sparse-layout recovery, DOM/render gates, and website asset verification. The former small `ON-AIR LIVE ARTIFACT` panel beside dense copy is explicitly rejected.
- Read `references/host-triggered-rebuild.md` whenever Henry or Andy explicitly commands a deck regeneration/material rebuild between scheduled ticks (or the Friday 11 ET REFRESH acts on deferred lint debt). It defines the authorized trigger classes, the rev-derivation-by-script sequence, the validator setup gotchas (copy `qa/validate_deck.py` from the prior episode; `revs/assets` symlink for relative media resolution), the two recurring slide-ID parity failure shapes (missing `s-title`, duplicate `s-sources`/`s-outro`), the regression-vs-prior-rev render-QA gate, and the republish + receipt contract. Verified on Episode 26 rev1 → rev2.
- Use `templates/agenda-template.md` as the packaged agenda baseline; reconcile the workspace `template.md` against it.
- Hand thumbnail work to the [thumbnail-skill](../thumbnail-skill/SKILL.md); this skill does not generate artwork.

## Pitfalls

- **Artifact present is not artifact dominant.** Do not treat a loaded image, screenshot thumbnail, or small labeled artifact card as compliance. For What Happened This Week, the picture/video/live artifact must visually dominate; on-slide copy stays at headline plus zero to two short lines. If layout pressure leads to shrinking the artifact or fitting dense prose, delete the prose and move it to speaker notes. Use `references/on-slide-live-artifacts.md`.
- **Logged in somewhere is not logged in on the operable target.** A user screenshot, cookie-domain presence, Chrome profile name, saved tab, or prior receipt cannot authorize a write from another browser instance. Immediately before X/Bilibili publication, prove the required account in the exact connected host + browser/profile that will perform the write. If identities differ, stop without posting, name both identities, and ask for the required account to be opened there. Hand release to the [weekly-claw-youtube-publisher](../weekly-claw-youtube-publisher/SKILL.md) skill.
- **Episode 24 invented its theme instead of cloning Episode 23.** The BUILD produced a 37 KB deck (vs the 74 KB Episode 23 authority) with an invented inline `<symbol id="claw-mark">` SVG, an invented `brand-mark`/`claw-text` CSS class system, sponsor `<img>` refs to non-existent asset files, and a stripped layout. The old `validate_deck.py` passed it because its theme marker looked for the string `claw-mark`, which the invented deck contained and the real Episode 23 deck did not (Episode 23 uses `weeklyclaw-logo`). Always run the template-authority comparison and render-QA gates from `references/prior-episode-template-authority.md`. Never trust theme-marker string matching alone.
- **The `episodes/22/deck-website-theme.html` file is the rejected dark theme, not the canonical template.** Earlier skill text called it the authoritative website theme. It uses `--bg-dark:#0a0a0a`, Inter/JetBrains Mono fonts, and a red/orange gradient. Henry rejected it during Episode 23 prep and it must never be used as a template again. The canonical template is the prior APPROVED episode deck (currently Episode 23).
- Do not report model success from process exit alone. Artifact completeness plus readback is the contract.
- Do not overwrite canonical episode artifacts while approval is UNVALIDATED.
- Do not claim independent corroboration when the packet contains only an official source and a secondary mention.
- Do not treat a visual placeholder or textual metric card as a verified screenshot. Mark the fallback honestly.
- Do not regenerate the deck at the 4 PM handoff tick.
- Do not let a broad news scan replace the verified daily candidate pool and focused primary-source sweep.
- Do not deliver show prep as raw filesystem paths Henry can't open on mobile. Provide an accessible link (a hosted URL or a shared link) alongside file paths. Henry consuming on mobile cannot open a workspace file path.
- Do not leave show recordings untrimmed before upload. At least one WeeklyClaw recording ran all night; others rolled past the show end. Pre-upload scrubbing to show-only content is a required step.
- Do not collapse official leaderboard results, organizer-verified public-set runs, and vendor alternative-harness results into one benchmark number.
- Do not infer that a security product fixed or answered a nearby incident without a primary-source causal statement.
- Do not generalize a hardware verdict from full/unpruned weights to pruned or expert-reduced derivatives; name the exact artifact and quality caveats.
- Do not claim canonical/generator parity from matching filenames. Prove byte equality, asset resolution, updated receipt hashes, and public-byte readback.
- **state.json can lag behind `revs/` and the live website between BUILD and FREEZE.** Revisions authored outside the cron (Henry's manual edit, a non-Cursor rebuild, a talk-track-only refresh where slide markup is unchanged but `_slides_content.rev<N>.html` is) leave `state.json` pointing at the previous revision while rev files and the live site already moved. The FREEZE tick must reconcile this: recompute the highest existing revision, compare to `state.json` `selected_revision` + `artifacts.*`, promote state.json to match, re-run the validator on the promoted rev, and byte-check the live `weeklyclaw.ai/episodes/<N>/deck` URL against the local rev file before locking.
- If presentation feels slow, check host contention before rewriting deck code; report load and ask before terminating processes.
- **Henry asks "which skill/tool generates this?" — answer precisely.** The deck is generated by Cursor Agent on the operator's build host (ordered model route: operator-supplied exact IDs), orchestrated by the `weeklyclaw-friday-show-prep` cron following this skill. Similarly, when Henry assumes topics come "from the spreadsheet": the Sheet is an audit ledger only; the topic source is the verified daily candidate-intelligence pool plus Henry's X pulse, scored 0–10. State the actual source chain plainly; don't let a wrong mental model of the pipeline stand.
- **Do not leave a `state.lock` file behind at the end of a tick.** If a stale
  lock is present (PID not running, prior session interrupted), verify with
  `ps -p <pid>` and remove it; record the reason in `runlog.md`. A lock
  held across an interrupted run will block the next hourly tick and force
  it into a no-op recovery. Always `rm` the lock on every exit path —
  success, failure, blocked, validation-fail.
- The cron output contract demands a compact line from every tick: emit `OK · WeeklyClaw Episode <N> Friday show prep · no action (REFRESH tick HH:00 EDT, ...)` even when nothing changed. NO_REPLY applies to non-Friday hours (no gate pass) only, never to in-window no-change REFRESH ticks — the orchestrator treats silence as delivery failure.
- Do not interpret "two-hour reminder" as BUILD-relative. "One reminder at 2 PM ET" = 14:00 ET on SHOW DAY (Friday), always; since the 2026-08-20 Thursday-BUILD move, Thursday 14:00 (BUILD+3h) is a plain no-change REFRESH (runlog block + OK line, no reminder). The 13:00 ET tick never posts the reminder. Pin reminders to (show day, literal hour) and verify state is still UNVALIDATED before posting.
- On every no-change REFRESH, still inspect: (a) `episodes/<N>/showprep/`
  directory mtime for new files, (b) `workflow-feedback.md` for new
  authoritative-host entries, (c) the originating host topic via a topic
  listing and recent message reads if reachable,
  (d) all seven `revs/` artifact hashes — SHA-256 each file. If
  `state.json` carries an `artifact_hashes` block, compare against
  it directly; if only `artifacts` paths + `validation` receipt are
  stored (Episode 25+ pattern), assert non-empty + size-stable
  vs the BUILD-time `validation` block. Either way, no drift = no
  rebuild. Skip the broadcast reminder at 13:00.
- When posting any reminder message to the originating host topic
  (operator-supplied chat and thread IDs), use the messaging tool's
  file-based send with the exact review-card artifact paths and the
  `APPROVE`/`SWAP`/`DROP`/`PIN`/`ORDER` command list. Never post the
  reminder at any hour other than 14:00 ET unless state changed.
- **Do not treat tweet volume as news-worthiness.** When proposing a weekly lineup from Henry's tweets, filter to breaking-news launches inside the episode window FIRST; then order by engagement. Presenting last-week's launches (already-aired topics) or non-launch opinion threads (e.g. Anthropic criticism, Merge product launches Henry dismissed) as news segments gets corrected by Henry. His lived/first-hand material (local benchmarks, harness setups) belongs in the Henry section, not the news rundown. Verified on Episode 26 lineup review, 2026-08-21.
- **Host-supplied product/model/version names are not verified naming.** Henry will say "Qwen 2.8 Max" from memory; the official @Alibaba_Qwen account says "Qwen3.8-Max" and "Qwen3.8-27B". When a host supplies a product, model, company, or version name from memory, treat it as a lead, not a verified fact. Retrieve the official source and use the official naming in the deck, agenda, and slides. Preserve the host's original wording in the source ledger with a correction note so the discrepancy is visible. This applies to company names (acquired vs acquirer), model version strings, release dates, and feature naming.
- **Mid-review full-segment replacement (Ep26 rev10: AWS AgentCore → DHH Omacom Foundation, 2026-08-21).** Henry replaces a whole segment by sending a tweet/launch link: "replace the last amazon news with launch of Omarchy by DHH <URL>". This is a material rebuild: (1) fetch the launch tweet first — X read routes may 401; fall back to the linked vendor post via plain `curl -sL` + tag-strip (firecrawl credits can be exhausted), then corroborate with search results; (2) rewrite the slide (launch-pattern title, `▶ LIVE` link to the host's tweet, artifact = official announcement page/benchmark, not a screenshot if a stronger type exists), speaker notes, and ALL surfaces; (3) **closure sweep: grep the deck (including the Sources slide) for the removed story's entity name and swap every source link** — AgentCore links survived rev10's first push and needed a fix commit; (4) republish and byte-verify. Title-check every new receipt URL.
- **Tone passes are Henry-section-only.** When Henry asks for anti-slop / tone work on titles ("just my section not the whole slides"), edit only What Happened This Week slide h2s and Henry-owned slides. Andy's sections, sponsor slides, Signal From Outside, and the cold open stay byte-identical. Verify with a diff scoped to the changed slide IDs.
- **Henry changes the lineup mid-build.** He will send a completely different set of topics via the host topic while the deck is being built or reviewed. This is not an error in the process; it is Henry adjusting in real time. When this happens: keep the template (CSS, SVG, chrome, script) from the authority deck unchanged, rebuild only the content slides with the new topics, research the new topics with source verification (no fabrication), and republish. Do not argue about the prior lineup. Do not try to preserve old segments. The deck template is immutable across lineup changes; only slide content moves.
- **execute_code calls are isolated.** Each `execute_code` invocation starts fresh; variables and string literals from one call do not persist to the next. When building a large deck HTML (50+ KB), do not attempt to build it across multiple execute_code calls. Instead: (1) write the content slides to a file via `write_file`, (2) write a small Python builder script via `write_file` that reads the authority deck, extracts the head/CSS/SVG/chrome/script blocks, reads the content slides file, and assembles the full deck, (3) run the builder via `terminal`. This is the reliable pattern for any deck rebuild or generation that exceeds what a single write_file can handle.
- Do not interpret "make changes to the agenda" as edits to a single file. **The agenda is produced by TWO workspace files, and host feedback must be routed to the correct one:** format/structure changes (Henry bullets vs Andy prose, section layout, speaker alternation, handoff-cue pattern) → edit the workspace `template.md`; selection/scoring/workflow changes (host-document precedence, hot-take-before-news ordering, source-retry policy, reminder timing, runtime targets) → edit `council/current-friday-cron-prompt.md` in the show workspace. Runtime targets (32–38 min scripted, 45 hard stop) must be unified across BOTH files — if they disagree, the BUILD produces inconsistent guidance. When a host asks to "review the prompt" or "see the agenda prompt," show them BOTH files — the cron prompt alone does not control agenda output, and template.md alone does not control story selection.
- **Draft deployment and editorial approval are separate states.** A passing BUILD or material rebuild may be live at `/episodes/<N>/deck`, `/agenda-draft`, and `/host-cheat-sheet` while `approval_state` correctly remains `UNVALIDATED`. Record both facts explicitly: preserve editorial approval as UNVALIDATED, but add/update a draft-publication receipt with pushed commit, deploy time, live canaries, and changed-asset hashes. Do not leave a later runlog/state claim saying “not deployed” after the standing-authorized draft route has been verified live. Repeat draft updates may stage only the subset that changed because unchanged whitelisted assets already match `origin/main`; that is not a missing-file failure. See `references/website-draft-publication.md`.
- **Website validator enforces homepage/gallery consistency.** The site's
  `validate.mjs` asserts the homepage's newest 6 `episode-week` cards
  match the episodes gallery's newest 6 `week-number` cards. Adding a new
  episode card to `episodes/index.html` WITHOUT also adding it to the
  homepage `index.html` breaks `npm run build`. For draft publication,
  push the deck + assets + agenda to `episodes/<N>/` only — do NOT touch
  the gallery or homepage. The full gallery listing, homepage featured
  episode, and archive count update happen atomically via the sync script
  (`sync-weeklyclaw-archive.py`) on APPROVE. See
  `references/website-draft-publication.md` for the full route and
  validator constraints.
- **Messaging-tool body quoting triggers a shell-guard false-positive `redirect-truncate`.** Trailing shell syntax (`2>&1`, `| tail -10`, `> /tmp/...`) inside a quoted inline body, or a bare `...` anywhere in it, gets blocked as a file truncation. Workaround: write the body to `/tmp/<short>.txt` via `write_file` and send with the tool's file option; that is the only reliable way to send multi-line review-card bodies with the APPROVE/SWAP/DROP/PIN/ORDER list to the host topic. Verified on Episode 26 (third attempt with the file option returned `sent`).
- **BUILD can pass without publishing the standing-authorized draft.** The seven-artifact gate (`validate_deck.py`, render, parity, template-authority) is independent of the website push. Episode 26's 12 ET BUILD shipped rev1 PASS and never touched `/episodes/26/` on `weeklyclaw.ai`; the 14 ET REFRESH caught it via a 404 `curl -I` and repaired. Repair receipt must include: pushed commit SHA, `npm run build` PASS, live canary counts on the three URLs plus referenced assets, sponsor-order byte-offset proof, and `approval_state_after: UNVALIDATED`. Never skip the draft-publication self-check on a REFRESH tick just because the BUILD succeeded.
- **A passing BUILD can still ship known lint failures (e.g. host-ownership rule).** `workflow-feedback.md` directives are authoritative: if one says reassign a segment lead and the current rev still carries the old owner, that is a deferred fix, not a clean state. Thursday 12–16 ET REFRESH ticks log the deferred item in `runlog.md` and do NOT rebuild unsolicited — unsolicited rebuilds (a) change content the host has not reviewed, (b) risk drift on the published draft from a still-UNVALIDATED revision, (c) bypass the host-approval gate. The fix lands on the next material rebuild trigger: host APPROVE/SWAP/DROP/ORDER, the Friday 11 ET REFRESH if still UNVALIDATED, or documented host escalation. Verified Episode 26 (S2/S4 `Andy lead` deferred to next rebuild).
- **A hand-rolled "PASS" receipt is not the canonical validator's PASS.**
  Episode 26 rev1 shipped with a `qa/rev1_validation.md` claiming PASS from a
  structural checklist, while the canonical `qa/validate_deck.py` actually
  FAILED slide-ID parity (duplicate `s-sources`/`s-outro` notes sections,
  missing `s-title` entry). Discovered only when the rev2 rebuild ran the
  canonical validator. On any material rebuild, also run the canonical
  validator against the PREVIOUS revision; if it fails, record the hidden
  failure in `runlog.md` so the fix reads as a fix, not an unexplained diff.
  See `references/host-triggered-rebuild.md` for the full rebuild recipe and
  the validator setup gotchas (validator not auto-copied into new episodes'
  `qa/`; local-media check resolves relative to the deck file, requiring the
  `revs/assets -> ../assets` symlink).
- **Ownership strings live in more artifact surfaces than grep first shows.**
  Reassigning a segment lead touches: agenda `**Henry (lead):**` paragraphs,
  speaker-note `## s-seg-x — Owner` heads AND their `- **Owner:**` bullets,
  cheat-sheet `| S2 Faraday | Andy lead |` rows, host-section
  `## s-seg-x (Andy lead)` headings, talking-points labels, and the deck map
  slide's `<td>Andy</td>` ownership column. Grep
  `Andy (lead)\|Andy lead` across ALL rev files and require zero hits on news
  segments before validating; per-file spot fixes leave stragglers.
- **A host rule acknowledged in chat is not a rule recorded in the control plane.** When Henry or Andy states a durable editorial rule mid-review (e.g. Andy's 2026-08-21 "one recap at the end, never recap the recap") and any agent replies "noted and saved", that acknowledgment changes nothing until the rule is written into the layers that generate output. Verified 2026-08-22: the recap rule existed in ZERO layers (SKILL.md, cron prompt, template.md, agenda-template, the job store) a full day after the acknowledgment, and would have been dropped by the next BUILD. When a host gives a durable editorial rule: (1) grep every layer for any existing wording, (2) patch ALL layers in the same pass — workspace `template.md`, packaged `templates/agenda-template.md`, `council/current-friday-cron-prompt.md`, this SKILL.md, and the stored cron job prompt — (3) verify with a final grep across all five plus a scheduler reload. A rule that lives only in memory or a chat acknowledgment is a rule the next tick does not have. Also record host directives in the episode's `workflow-feedback.md` with date, verbatim quote, and the command for the next tick.
- **A rule patched into SKILL.md does not reach the job that reads a
  reference file or a separate cron prompt.** The 2026-08-21 airtime
  news-window rule was written into SKILL.md but the daily-intelligence job
  executes its own intake reference file, whose line "prior intake
  completion timestamp as the cutoff" still governed — so Qwen3.8-2.4T
  (launched pre-airtime) kept qualifying as next-episode news. WeeklyClaw
  rules live in up to FOUR layers that can drift independently: SKILL.md,
  the relevant `references/` file, `council/current-friday-cron-prompt.md`,
  and the stored cron job prompt. When patching an editorial rule, grep
  every layer for the old wording before calling it done, and patch the job
  store by loading it, editing the target job's `prompt` field, dumping back
  with `json.dump(..., indent=2)`, then re-loading to verify — never by
  string-replacing the raw file. The job wrapper clones the job record at
  run time, so an edit takes effect on the next tick without a scheduler
  restart.
- **Before asserting "no prior comment exists," read the episode's
  `workflow-feedback.md` end to end.** When Henry asks "haven't I already
  commented on this?", that file is the authoritative record of host
  directives — pins, drops, rules — and `state.json`'s `pins` array is a
  separate, smaller record. Answer from those files, then append the new
  directive there (with date, verbatim quote, and the command for the next
  tick) so the next session finds it in one place.
- **A staged artifact is not a shipped artifact.** Recording a sourced
  video/benchmark in `workflow-feedback.md` and `media-manifest.json` does
  nothing until a revision's slide actually references it. Episode 26: the
  Cerebras launch video and DeepSeek benchmark were staged and logged at
  ~15:10 ET; the 15 ET cron tick built rev4 minutes later and re-shipped the
  old screenshots. On any host-triggered regen, FIRST grep the current deck
  for every staged asset filename and the old asset filenames; a rebuild
  that swaps neither is a wasted revision. Full rev5 recipe (script-based
  rev derivation, wrong-arxiv-URL title-check, slide-activation render QA,
  vision-free artifact proof, AWS H1-anchored captures) is in
  `references/host-triggered-rebuild.md` § "Lessons verified on Episode 26
  rev5".
- **Title-check every receipt URL on the slide, not just in the source
  ledger.** Episode 26 rev3/rev4 linked the Faraday segment to
  `arxiv.org/abs/2508.14251` — an unrelated relativistic-gas physics paper —
  while the source ledger carried the correct 2608.13331. `curl -sL <url> |
  grep '<title>'` on each slide's LIVE link catches this in seconds. When
  found, fix across deck, speaker notes, agenda, host views, and cheat sheet
  in the same revision.
- **Slide-deck render QA: activate slides via the deck's own `.active` class,
  not `scrollIntoView()`.** All slides sit stacked in the DOM; scrolling
  captures slide 1 every time. Remove `.active` from all `.slide` elements,
  add it to the target, wait ~700ms for the CSS fade (an 80ms wait captures
  the PREVIOUS slide), then screenshot. On material rebuilds, additionally
  vision-inspect the CHANGED slides' PNGs for content identity (right
  poster/figure shown, right copy, no mid-word wraps) — geometry gates pass
  while the wrong poster renders.
- **Structural mid-review edits arrive as a screenshot + terse multi-part
  commands (Henry, 2026-08-21 Episode 26 rev6).** Pattern: one slide
  screenshot plus instructions like "remove this slide", "put everything that
  happened this week together not split", "move X after the news segments",
  "split A and B", "title on top, two images side by side". These are
  host-triggered material rebuilds: bump the rev via a `make_rev<N>.py`
  script (regex-based block moves, not manual edits), and watch three
  couplings: (1) removing a slide breaks speaker-notes slide-ID parity —
  delete the notes section AND fold its operational content (cut order,
  pins) into the cold-open notes so nothing is lost; (2) a rebuilt slide may
  reference an asset never published before (e.g. `s4-stripe-newsroom.png`)
  — add it to the website draft whitelist; (3) renumbering is
  self-adjusting via the slide counter, but part labels (`03 / SIGNAL...`)
  should be sanity-checked. Reorder rules seen so far: Signal From Outside
  goes AFTER all news segments; a segment-map/overview slide before the
  segments is removable. Verify layout programmatically (getBoundingClientRect:
  title above both images, image lefts disjoint = side by side), republish
  the draft, and deliver a rendered screenshot of the rebuilt slide.

- **Superseding a partial cron push (verified 2026-08-21 Ep26 rev6 final): treat as another material rebuild, not a no-op refresh.** Four traps — stale local main (fetch + ff-only first); `git worktree add` silently reusing a stale branch (verify worktree HEAD shows the partial cron commit before staging, else remove/branch -D/re-create); asset subdirs need recursive copy (`shutil.copy` of `assets/images/` skips `artifacts/`, and missing artifacts still pass the validator's top-level local-media check); mirror `agenda-draft/index.html` to `agenda/index.html` or gallery deep links stay stale. Full sequence: `references/host-triggered-rebuild.md` § "Supersede a partial cron push".

- **Scope post-edit assertions to the elements you changed, never to whole-file grep patterns.** Editing Ep26 rev8 (removing SEG kickers + S-tags), an assertion `'S5 &middot;' not in t` kept failing — the remaining matches were `tag tag-red` spans on the Sources slide, which legitimately keep their labels. Over-broad assertions (`'S1 &middot;'`, generic `'S5'`) produce false-failure loops; assert on exact full strings like `slide-tag">WHAT HAPPENED THIS WEEK` count == 5 and `story-num">SEG` absent instead.
- **Slides are `<div class="slide" id="...">`, not `<section>`; regex block edits must match the actual container and verify non-zero subn() counts. Hidden slides still get label edits. See `references/deck-rebuild-mechanics.md`.**
- **Live SHA-equality is the strongest deploy proof.** After pushing any
  rev (full or supersede), poll `curl -s <live-url> | sha256sum` until it
  equals `sha256sum revs/deck.rev<N>.html`. curl 200 + grep canary is
  necessary but not sufficient; the only way to be sure Vercel is serving
  the bytes you pushed is byte equality. Live SHA-equality proves (a) Vercel
  deployed, (b) the deployed SHA matches the local one, (c) no
  CDN/proxy/cache returned stale content.

- **A fix that changes a canonical link must sweep every consumer, not just the surface that failed.** The Aug 16 SEV-2 fix created the invite-rotation cron but left the hardcoded invite in `weeklyclaw-beeper-promo.py`, which republished the dead link on Aug 21. Publishing scripts resolve `weeklyclaw.ai/discord` at runtime through the invite-API gate; no `discord.gg` literal may live in any script. Contract for link-posting automation: resolve the route without following redirects, require HTTP 200 from the Discord invite API, assert the expected guild and an expiry margin, and fail closed.

- **Worktree dance requires pre-flight HEAD verification.** After
  `git worktree add`, run `git -C <worktree> rev-parse HEAD` and
  `git rev-parse origin/main` and assert equality before staging anything.
  Two failure modes: (a) stale branch (above pitfall), (b) the tool call's
  `workdir` was set to the canonical checkout, not the worktree, so
  subsequent `terminal` calls run `git add` and `git commit` against the
  dirty canonical repo (with untracked `episodes/<N>/` directories from
  prior crons). Always use `git -C <worktree>` or `cd <worktree>` inside the
  same shell command; don't trust the `workdir` parameter alone.

- **CSS present is not element present; vision reads can hallucinate (Ep26 rev11) — see `references/deck-rebuild-mechanics.md` for the QR proof chain (DOM naturalWidth → zxingcpp → vision).**
- **A reassembly rebuild can silently drop nav chrome and the slide-container wrapper (Ep27 rev2/rev3) — see `references/deck-rebuild-mechanics.md` for the guard (grep navDots/slideTotal/slide-container + in-browser ArrowRight check).**
- **Never hand-roll new slide markup in a cluster rebuild — clone the prior rev's per-slide block structure (Ep27 rev4) — see `references/deck-rebuild-mechanics.md` for the clone regex unit and flex-row structure.**
- **Tweet-collage fallback when browser capture of x.com fails.** x.com may network-error (`chrome-error://chromewebdata/`) or hang CDP screenshot calls. Fallback: fetch the real tweets via an authorized X CLI read (`read <id> --json --plain`), render authentic-content cards into one collage with PIL (see `qa/make_instinct_collage.py` in the Ep27 workspace as the pattern), OCR the collage to verify text, and label it in media-manifest as a rendered collage of verbatim tweets — never fabricate engagement numbers.

- **daily-topic-list candidate blocks have a strict parser contract (Ep27 rev4 sheet sync, 2026-08-28).** `scripts/weeklyclaw-program-sheet.py` parses `^### Candidate \d+ <title>` headings (a bare `### Candidate 11` with the title only in a `- **Title:**` bullet is SILENTLY skipped) and hard-fails (`RuntimeError: missing fields`) unless the block carries `- **Tier:**`, `- **Sub-stories:**`, `- **Why discuss:**`, `- **Suggested host question:**`, `- **Visual plan:**`, `- **Media URLs:**`, `- **Status:**`, `- **Sources:**`. Copy the full field set from an existing candidate when appending. Also: the public CSV export URL returns 0 bytes unless fetched with `curl -sL -A "Mozilla/5.0"` (redirect + UA required); a plain `curl -s` grep shows a false "row missing".
- **A gateway restart mid-tick leaves three artifacts of damage, not one (EP28 rev5, 2026-09-04).** A killed tick worker leaves (1) a stale `state.lock` whose PID is dead, (2) `state.json`/`revs/` registered but with gates unfinished (no render QA, no runlog entry), and (3) possibly a PARTIAL commit already pushed — EP28's killed tick pushed a commit that only deleted an asset PNG the live deck still referenced, breaking the live B4 image. Recovery order: `ps -p <pid>` to confirm dead → remove the stale lock → take the lock yourself while completing the gates (so the next hourly tick cannot collide) → curl every deck-referenced asset URL after any partial push → finish validation/render/runlog → publish the complete revision → release the lock. After any interrupted run with push access, live asset 404s are expected damage, not a surprise.
- **SHA-equality gates pass truncated media — decode-gate every VIDEO_CLIP.** A "carried from prior episode" sponsor mp4 arrived truncated (52KB for a declared 47s spot); every hash/size/live-SHA gate passed because both copies held the same broken bytes, and it shipped unplayable. Rule: before freeze AND before draft publication, run `ffprobe -v error` on every `assets/videos/*` entry in `media-manifest.json` — zero decode errors, bitrate >100kbps, and size ≲100KB for a >10s spot means truncation. Restore failing assets from their provenance source or the prior-episode git blob (re-verify with ffprobe, fix the manifest sha), never ship as-is.
- **Sponsor-video slides are full-bleed (Henry host directive, 2026-11-12, standing template rule).** On slides carrying a `<video>` embed (`class="slide sponsor-video"`), the video covers the entire slide edge-to-edge; the "Brought to you by" label is a top overlay and the link footer a scrimmed pill near the bottom (raised ~64px so it clears the native control bar). Implementation traps (both hit on EP38): (1) `.slide` has padding 52/68/64 and `.content` is the positioned anchor — a `100%`-sized video letterboxes inside that padding unless the slide sets `padding:0` and `.content` goes `position:static` so the absolute video anchors to the slide itself; also hide the decorative `::before` frame on video slides. (2) Put the override in the BUILDER (appended scoped CSS), never hand-patch the deck, or the next rebuild silently reverts it. SFO stays poster + manual-open link — never an embed, never autoplay.
- **Headless-chromium probes of media-bearing slides hang with `--virtual-time-budget` (EP38, 2026-11-12).** Deterministic: virtual time never advances past media loading, so `--dump-dom`/`--screenshot` stall until the subprocess timeout, and piled-up zombie instances can OOM the box (kernel SIGKILL). Use `--timeout=8000` (wall-clock) instead for any probe/screenshot of slides with `<video>`; check `free -m` and `pkill -9 -f chromium` when headless runs start timing out.
- **Tail-splice builders can drop the nav script — gate nav wiring, not just JS syntax (EP38 rev1, 2026-11-12).** A builder assembled its tail with `deck.rfind('<script>')`, but the authority deck ends with TWO script blocks (nav IIFE, then video-pause observer), so the tail kept only the observer and shipped nav chrome (slideNum/navDots/progressBar) with zero wiring — keys, buttons, dots, swipe all dead. Every existing gate passed: JS-syntax checks validate what survives, and geometry render QA activates slides directly without exercising nav. Rules: (1) splice tails from the FIRST `<script>` and assert the nav bits (`keydown`, `navDots`, `go(`) exist in the slice; (2) the canonical validator now hard-fails any deck that has nav chrome but lacks the wiring; (3) functional nav proof = load the deck with a deep-link `#slide-id` in headless Chromium and confirm go() ran (active slide, slideNum text, progress width) — no key injection needed.
- **Host feedback arriving while a tick is mid-flight: append, don't race.** When `state.lock` is held by a LIVE PID and fresh `revs/` mtimes show an active build, do not edit the revision files concurrently. Confirm the in-flight revision does not yet contain the directive (grep the draft deck), stage any needed assets under `showprep/assets/` (new filenames cannot collide), append the directive with verbatim quotes and scope notes to `workflow-feedback.md`, let the tick finish, then verify the OUTPUT deck contains the directive before reporting success. Only if the tick's output misses the directive, take the lock and build the next rev yourself.
- **Publication helper scripts must take the output tree as an argument, never hardcode the repo path.** A hardcoded destination root wrote the agenda/host pages into the canonical repo while the publish worktree got only the deck — the push went out without them. Parameterize every publish helper's destination root, and on route verification assert the live bytes contain a marker of the NEW revision (new asset filename, new headline) — SHA-equality against the wrong local copy proves nothing.
- **A deck spliced from a prior episode's `<head>` inherits that episode's identity, including its `<title>`.** A spliced head carried the prior episode's title byte-for-byte and passed every gate, because no gate inspected the document title. The canonical validator's document-title gate now fails a deck whose `<title>` names another episode, but when splicing any prior-episode head, grep the head for the prior episode number/date before publishing, and never treat "the validator passed" as covering document metadata.
- **The canonical validator's live-artifact gate requires typed news artifacts (EP30, 2026-09-17).** `media-manifest.json` must bind every deck-referenced news path and give each an approved type (`VIDEO_CLIP | LIVE_DEMO | LIVE_CHART | SCREEN_CAPTURE | RECEIPT_PAGE`); an untyped manifest fails at gate 3 with "N news artifacts have no type", and `GENERATED_EDITORIAL_BANNER` fails outright. An older episode-local `qa/validate_deck.py` copy can be laxer than the canonical skill script — always copy the skill's current validator before claiming a PASS, and if the manifest is untyped, annotate it with the type taxonomy (see EP30's `qa/annotate_manifest.py`) rather than downgrading the check.
- **`sync-weeklyclaw-archive.py` page builders (`deck_meta`, `write_agenda_html`, `write_markdown_page`) require `pathlib.Path`, not `str`** — they do `repo / "episodes"`, so a `str` worktree raises TypeError. Import the module and pass the `Path`.
- **Google service-account JWT: the grant_type URN has no "2.0" (RFC 7523).** `urn:ietf:params:oauth:2.0:grant-type:jwt-bearer` returns HTTP 400 `unsupported_grant_type` — it masquerades as a Google outage; the correct URN is `urn:ietf:params:oauth:grant-type:jwt-bearer`. On any token-endpoint rejection, POST `grant_type=thisdoesntexist` — if the error echoes the bogus value, the body parsed fine and the URN string itself is the bug.
- **Text-only model lanes cannot run the local tool loop.** Their adapter executes tools inside a hosted sandbox, so a cron tick or build assigned there fails with `Operation not permitted` on the local workspace and produces no files. For "rerun with model X" requests: run the model as a text-only authorship pass (frozen-facts prompt from the current rev, FIND/REPLACE edits), apply and validate locally, and report the author model separately from the pipeline model.

## Secrets

Secrets live only in the operator's vault and reach the job at runtime through its secret helper. Read a credential ONLY in the process environment or via an in-memory fetch, and never print it. Never read, write, append to, or restore any `.env` file or any on-disk secrets directory. If a credential is missing, stop that step and report it as a blocker in the output.
