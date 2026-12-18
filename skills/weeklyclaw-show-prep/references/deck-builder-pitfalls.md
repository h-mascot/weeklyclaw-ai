# Deck builder pitfalls and recovery recipes

Depth for adapting/repairing the deck builder, probing decks, and recovering
from interrupted ticks. Always-on cores live in SKILL.md; this file carries
mechanisms, field lists, and recipes.

## Tail-splice: gate nav wiring, not just JS syntax

A tail spliced via `deck.rfind('<script>')` keeps only the LAST script block;
the authority deck ends with TWO script blocks (nav IIFE, then video-pause
observer), so the tail ships nav chrome (`slideNum`/`navDots`/`progressBar`)
unwired — keys, dots, swipe all dead — while JS-syntax checks (they validate
only what survives) and geometry render QA (it activates slides directly,
never exercising nav) both pass.

- Splice tails from the FIRST `<script>` and assert `keydown`/`navDots`/`go(`
  exist in the slice before writing the deck.
- The canonical validator hard-fails any deck that has nav chrome but lacks
  the wiring — a regression-broken deck fails with the exact diagnosis.
- Functional nav proof without key injection: load
  `file://…deck.html#slide-id` in headless Chromium; `go()` runs via
  hash-restore at load. PASS = the target slide has `active`, `slideNum`
  shows its index, and the progress-bar width was set (i.e. `go()` executed).
- When counting nav dots in a DOM dump, match the full class token
  (`class="nav-dot"` / `class="nav-dot `) — the `nav-dots` CONTAINER
  prefix-matches a loose `class="nav-dot` regex and inflates the count by one.

## Full-bleed sponsor-video slides (standing host rule)

`<video>` slides (`class="slide sponsor-video"`) render the video
edge-to-edge over the whole slide; the "Brought to you by" label is a top
overlay and the link footer a scrimmed pill raised ~64px so it clears the
native control bar.

- Anchor trap: `.slide` carries padding (52/68/64) and `.content` is the
  positioned anchor, so a `100%`-sized video letterboxes inside that padding
  even when the override wins the cascade. Fix: `.slide.sponsor-video
  {padding:0}`, `.slide.sponsor-video .content{position:static}`, and hide
  the decorative `.slide::before` frame on video slides; the absolute video
  then anchors to the slide itself.
- Proven override shape at 1600x900 with 16:9 assets:
  `video{position:absolute;top:0;left:0;width:100%;height:100%;
  object-fit:cover;border-radius:0;box-shadow:none;z-index:1}` with
  label/footer lifted to `z-index:3` (scrim pill `rgba(15,13,11,.55)`,
  white links).
- Implement as appended scoped CSS in the BUILDER (idempotence guard: skip
  if the marker comment already exists; the head has TWO `<style>` blocks,
  so insert before the LAST `</style>`), never a hand-patch — a rebuild
  silently reverts hand edits.
- Prove layout CSS on a rendered screenshot (vision-check the PNG), not on
  selector/specificity reasoning — an override can be correctly cascaded and
  still letterbox via the wrong containing block.
- SFO slide stays poster + manual-open link — never an embed, never autoplay.

## Headless-chromium probes of decks

- `--virtual-time-budget` + `<video>` media = deterministic hang: virtual
  time never advances past media loading, so `--dump-dom`/`--screenshot`
  stall to the subprocess timeout. Use `--timeout=8000` (wall-clock) for any
  probe/screenshot of slides with `<video>`.
- Timed-out headless instances linger as zombies and can OOM the box (kernel
  SIGKILL on unrelated shells). When headless runs start timing out, check
  `free -m` and `pkill -9 -f chromium` before assuming the page is broken.
- Media-free slides screenshot fast via
  `--screenshot "file://…deck.html#slide-id"` — hash-restore runs `go()` at
  load, so the deep-linked slide renders active with no key injection.
- DOM-geometry probes that embed the whole deck must be written INSIDE the
  episode directory (like `qa/renders/_audit.html`) so relative asset paths
  resolve; a probe in `/tmp` changes the asset base URL.

## Interrupted-tick recovery (gateway restart mid-tick)

A killed tick worker leaves three damage artifacts: (1) a stale `state.lock`
whose PID is dead, (2) `state.json`/`revs/` registered with gates unfinished
(no render QA, no runlog entry), and (3) possibly a PARTIAL commit already
pushed — e.g. a pushed deletion of an asset the live deck still references.

Recovery order: `ps -p <pid>` to confirm the PID is dead → remove the stale
lock → take the lock yourself while completing the gates (so the next hourly
tick cannot collide) → curl every deck-referenced asset URL after any partial
push (a 200 deck with a 404 image is a broken live draft) → finish
validation/render/runlog → publish the complete revision → release the lock.
After any interrupted run with push access, live asset 404s are expected
damage, not a surprise.

## daily-topic-list program-sheet parser contract

`scripts/weeklyclaw-program-sheet.py` parses `^### Candidate \d+ <title>`
headings — a bare `### Candidate 11` with the title only in a
`- **Title:**` bullet is SILENTLY skipped — and hard-fails
(`RuntimeError: missing fields`) unless the block carries ALL of:

`- **Tier:**`, `- **Sub-stories:**`, `- **Why discuss:**`,
`- **Suggested host question:**`, `- **Visual plan:**`, `- **Media URLs:**`,
`- **Status:**`, `- **Sources:**`

Copy the full field set from an existing candidate when appending. The
public CSV export URL returns 0 bytes unless fetched with
`curl -sL -A "Mozilla/5.0"` (redirect + UA required); a plain `curl -s`
grep shows a false "row missing".
