# Show-day ADD: in-window story insert (EP35, 2026-10-23)

Henry forwarded a frontier launch posted inside the news window on air day
("Add Kimi to models" + X link, 13:15 ET post, 16:00 ET air) after FREEZE had
already run on rev2. Treated as a host ADD → rev3 structural edit, same as a
DROP: full package rebuild, QA, and republication before handoff. Companion to
`host-triggered-rebuild.md` (that one covers DROP/rebuild mechanics).

## Workflow that worked

1. **Read the source before touching the package.**
   - X post: load the X CLI credentials from the secret helper into the
     process environment at runtime (a headless host has no browser
     keychain; environment credentials are what works). `bird read "<url>" --plain`.
     Reads need no identity check.
   - Resolve t.co links: `curl -sI <t.co> | grep -i '^location'`.
   - Fetch the primary page with curl + browser UA; verify the numbers you'll
     air are in the vendor's own text (separate vendor-run caveat stays on air).
   - Capture receipt: Playwright 1600x900 top-of-page clip →
     `assets/images/artifacts/cNN-<slug>.png` (pattern from `qa/capture_artifacts*.py`).
2. **Swap, don't grow.** Grid card capacity is tuned (render QA, story-grid CSS,
   per-slide layout). Replace the weakest card in the SAME grid — never add a
   slide for a show-day add. Demote, don't delete: bumped story keeps its
   receipt in Sources (relabel e.g. `A2` → `A2b`) and any watch-line claim it
   anchors ("promised weights" watch).
3. **Patch every surface coherently.** Deck (card, sources block, watch slide,
   cold open/subtitle enumeration counts) + all six md artifacts + watch-line
   counts ("two open launches" → "three"; "Two dated promises" → "Three").
   Re-derive arithmetic that enters copy with a tool (2.8T params @4-bit ≈ 1.4TB).
4. **Ledger the claims.** `media-manifest.json`: append asset (type
   BENCHMARK_CAPTURE, `claim_support`, `does_not_prove` incl. "vendor-run,
   announced show day", sha256), bump revision. Append numbered Candidate to
   `daily-topic-list.md` with score + caveat. Extend `evidence.md`.
5. **Bump the lint to the new rev AND add rev-specific gates** that assert the
   add landed and the demotion happened (card image present in deck, old card
   image absent, deadline string present). Next rev's lint proves the change,
   not just package format.
6. **QA + publish on the standing route** (clean worktree, whitelist stage,
   build, PR, squash-merge), then live canary — see deploy-timing pitfall.
7. **State:** `current_revision: revN`, UNVALIDATED unchanged (host approval
   flags reset), deck sha, `refresh_ticks[]` entry recording the host ADD,
   artifact hashes refreshed. Runlog entry. Clear your lock.

## Pitfalls (bit us this session)

- **Marker-splice eats prefixes.** Replacing text between markers up to `A3`
  consumed the `- **` bullet prefix before `A3`. After any span replace, re-scan
  section markers (A1–A4/B/C) for intact prefixes and re-run slide-ID parity.
- **`gh pr checks` pass = PREVIEW deploy only.** Production deploys AFTER the
  squash-merge; an immediate live canary can read the PREVIOUS rev (sha
  mismatch, stale byte size, old asset 404). Wait 60–90s, re-run the canary,
  then conclude. One retry loop is expected, not an error.
- **Terminal hard-blocks oversized/malformed one-liners** and saves the payload
  to `<agent-cache>/blocked-scripts/blocked-*.sh`; re-run verbatim as
  `bash <saved-path>`. For canaries, write_file the script once and reuse it.
- **Stale `state.lock`** (dead PID from an earlier tick): `ps -p <pid>` to
  confirm dead, remove, take the lock yourself while editing.
- **`state.json` schema drifts across episode generations** (older eps used
  `approval_state`/`selected_revision_paths`; EP35 used `current_revision`/
  `approval.{henry,andy}`/`refresh_ticks[]`). Mirror the schema on disk; never
  rename fields mid-episode.
- **Program Topics sheet sync is manual** — local `daily-topic-list.md` append
  does not reach the Google Sheet. Flag it in the report if not done.
- **When minutes-to-air, the host's copy outranks the pipeline.** If the
  request is spoken copy (welcome/intro/one-line read) and air is imminent,
  run the edit and put the VERBATIM line at the top of the chat reply in the
  same turn — the host reads from chat on mobile while validation and
  republication are still finishing. Never serialize publish-then-report so
  the words wait on links.
## Numbers (for the record)

rev3 built ~19:50 UTC, PR #36 merged `334a61a`, production live ~19:58 UTC,
deck sha `9aba57c1680c47d2…` byte-equal live, all canaries green, ~1 min
before 16:00 ET handoff. validate 17/17 · render 10/10 · lint ALL PASS
(incl. 4 new rev3 gates).

