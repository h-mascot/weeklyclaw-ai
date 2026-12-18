# WeeklyClaw website draft publication route

How to publish a draft deck to weeklyclaw.ai during BUILD, and how the
full listing works on APPROVE.

## Repositories

- **Website repo:** `<site-repo>` on hosts that carry it; otherwise the repo-owning host. Check the local path first, then the repo-owning host over SSH. An absent local repo is a routing problem with a relay fix (below), not a publication blocker.
- **Remote:** `https://github.com/h-mascot/weeklyclaw-ai.git` (branch `main`)
- **Hosting:** Vercel, auto-deploys on push to main
- **Workspace archive (showprep source):** `<show-workspace>`

## Relay route: publishing when the prep host lacks the repo

When the working host has the showprep workspace but not the website repo,
publish through the repo-owning host instead of recording the tick BLOCKED:

1. On the prep host, stage the exact whitelist packet (the four renamed docs
   plus deck-referenced assets only) into a temp dir mirroring
   `episodes/<N>/...`, `tar czf` it, and `scp` it to the repo host.
2. On the repo host: `git fetch origin && git worktree add -b <branch> <dir>
   origin/main`, untar into it, run the same `python3 -B` page-regen helper
   (below) against the WORKTREE path, `npm run build` (the build is
   `node scripts/validate.mjs` — dependency-free, no node_modules needed),
   stage the same whitelist, commit, and push from the repo host (its gh
   credential store is the one that works).
3. Verify live routes from either host; then update showprep
   `state.json`/`runlog.md`/`evidence.md` on the PREP host — it stays the
   episode state source of truth.
4. Asset-only repairs (e.g. swapping one corrupt binary) skip page regen:
   worktree, overwrite the file, build, push.
5. A corrupt carried-over asset can be restored from the git blob of the
   episode it was carried from: `git cat-file -p <rev>:episodes/<M>/<path>`
   — then decode-verify (`ffprobe -v error` for video) before shipping.
6. macOS repo-host gotchas: a `mktemp -d /tmp/x` worktree reports as
   `/private/tmp/x` from `git rev-parse --show-toplevel`, so an equality
   test on the mktemp string fails spuriously — use `git -C "$W"` with the
   mktemp path directly; and `stat -f%z` (not `-c%s`) is the size flag.

## Draft publication (BUILD tick, standing authority)

On every BUILD that produces a passing seven-artifact package:

1. Create a clean git worktree off `origin/main` with a unique branch:
   ```bash
   repo=<site-repo>
   git -C "$repo" fetch origin
   worktree=$(mktemp -d /tmp/weeklyclaw-draft-publish-XXXXXX)
   branch="draft-publication-$(date +%s)"
   git -C "$repo" worktree add -b "$branch" "$worktree" origin/main
   test "$(git -C "$worktree" rev-parse --show-toplevel)" = "$worktree"
   ```
   Keep using `git -C "$worktree"` for every build-adjacent git command. Do not rely on the tool call's `workdir` or on a shell variable that is never used by later commands. A clean worktree does nothing if `npm` and `git` still run in the dirty canonical checkout.

2. Copy only the selected revision artifacts into `episodes/<N>/`:
   - `deck.rev<N>.html` → `episodes/<N>/deck.html`
   - `agenda.rev<N>.md` → `episodes/<N>/agenda.md`
   - `henry-section.rev<N>.md` → `episodes/<N>/henry-talking-points.md`
   - `host-cheat-sheet.rev<N>.md` → `episodes/<N>/host-cheat-sheet.md`
   - only assets referenced by the public deck/host pages → `episodes/<N>/assets/`

   Never copy or stage `showprep/`, QA renders, source ledgers, state locks, or unrelated intake files. Stage an explicit whitelist, not `git add episodes/<N>/`.

3. Generate the agenda and host HTML pages using the sync script's helpers, then duplicate the generated agenda page to the non-redirected draft route. Run the helper with `python3 -B` (or `PYTHONDONTWRITEBYTECODE=1`) so importing the sync module does not leave an untracked `scripts/__pycache__/` that blocks clean worktree removal:
   ```python
   # Invoke this helper as: python3 -B <helper-script.py>
   import importlib.util
   from pathlib import Path
   spec = importlib.util.spec_from_file_location("wc_sync", "<worktree>/scripts/sync-weeklyclaw-archive.py")
   wc_sync = importlib.util.module_from_spec(spec)
   spec.loader.exec_module(wc_sync)
   meta = wc_sync.deck_meta("<worktree>", <N>)
   wc_sync.write_agenda_html("<worktree>", <N>, meta)
   wc_sync.write_markdown_page("<worktree>", <N>, "host-cheat-sheet.md", "host-cheat-sheet", "Host Cheat Sheet", meta)
   episode = Path("<worktree>") / "episodes" / str(<N>)
   direct = episode / "agenda-draft"
   direct.mkdir(exist_ok=True)
   (direct / "index.html").write_bytes((episode / "agenda" / "index.html").read_bytes())
   ```

   `/episodes/<N>/agenda` is intentionally redirected to `/episodes?week=<N>&deck=main`. An unapproved draft is absent from the gallery, so that redirect is not a usable draft-agenda handoff. Use `/episodes/<N>/agenda-draft` until approval.

4. Validate, assert repository identity again, stage exact paths, and push:
   ```bash
   (cd "$worktree" && npm run build)
   test "$(git -C "$worktree" rev-parse --show-toplevel)" = "$worktree"
   git -C "$worktree" add \
     "episodes/<N>/deck.html" \
     "episodes/<N>/agenda.md" \
     "episodes/<N>/agenda/index.html" \
     "episodes/<N>/agenda-draft/index.html" \
     "episodes/<N>/henry-talking-points.md" \
     "episodes/<N>/host-cheat-sheet.md" \
     "episodes/<N>/host-cheat-sheet/index.html" \
     "episodes/<N>/assets/<exact-referenced-asset-1>" \
     "episodes/<N>/assets/<exact-referenced-asset-2>"
   git -C "$worktree" diff --cached --name-only
   git -C "$worktree" commit -m "feat: publish Weekly Claw episode <N> draft deck and agenda"
   git -C "$worktree" push origin HEAD:main
   ```
   Inspect the staged-name list before commit. It must contain only the intended public episode packet. On a repeat draft publication, files already identical to `origin/main` will not appear in the staged list; that is expected. Require the changed-file set to be a subset of the whitelist, not an exact match to every copied path.

5. Verify live after Vercel deploy, using decoded content canaries rather than headers alone:
   ```bash
   curl -fsS "https://weeklyclaw.ai/episodes/<N>/deck" | grep '<episode-specific-canary>'
   curl -fsS "https://weeklyclaw.ai/episodes/<N>/agenda-draft" | grep '<agenda-specific-canary>'
   curl -fsS "https://weeklyclaw.ai/episodes/<N>/host-cheat-sheet" | grep '<host-doc-canary>'
   curl -fsS "https://weeklyclaw.ai/episodes/<N>/assets/<asset>" -o /tmp/weeklyclaw-live-asset
   sha256sum /tmp/weeklyclaw-live-asset "<local-asset>"
   ```
   Poll with a bounded retry loop while Vercel deploys; do not treat the first stale response as final. Choose canaries that prove the material correction itself, not generic episode text. For changed binary assets, require matching byte length and SHA-256. For ordered edits such as sponsor rotation, verify both sponsor canaries and assert that the first sponsor's byte/DOM position precedes the second sponsor's position on the deck, agenda, and host cheat sheet.

6. Prove `origin/main` points to the pushed commit, sync the canonical checkout only if doing so preserves its unrelated dirty state, then remove the temporary worktree. Never reset or clean the canonical checkout as part of draft publication. A helper import should not create bytecode when step 3 uses `python3 -B`; if any generated untracked file still appears, inspect it before cleanup. Remove only the temporary worktree and its temporary branch. Report the canonical checkout's pre-existing dirty state as preserved, not as publication drift.

7. Include all three mobile-friendly links in the BUILD message:
   - `https://weeklyclaw.ai/episodes/<N>/deck`
   - `https://weeklyclaw.ai/episodes/<N>/agenda-draft`
   - `https://weeklyclaw.ai/episodes/<N>/host-cheat-sheet`

## What NOT to touch during draft publication

- **`episodes/index.html`** — the episode gallery. Adding a card here
  without updating the homepage breaks `validate.mjs` (see below).
- **`index.html`** — the homepage. The featured episode and archive grid
  are updated atomically by the sync script on APPROVE.
- **`scripts/validate.mjs`** — the validator. The sync script updates it
  on full publication.

Draft publication is deck + assets + agenda pages only. The gallery and
homepage listing is the approval-to-publication step.

## Validator constraints (validate.mjs)

The site's `npm run build` runs `scripts/validate.mjs`, which enforces:

1. **Homepage/gallery consistency:** the homepage's newest 6
   `episode-week` spans must match the episodes gallery's newest 6
   `week-number` spans (sorted descending). Adding a card to one without
   the other fails the build.

2. **Required files:** specific deck/agenda paths per episode are
   hardcoded. New episodes must be added to the `required` array (the
   sync script does this via `update_validate()`).

3. **Content canaries:** homepage must contain specific copy strings
   (titles, sponsor names, links). Gallery must contain specific YouTube
   video IDs for episodes with published videos.

4. **No public `.html` URLs:** pages must not expose `.html` extensions
   in href/src/action/data-url attributes (clean URLs only).

5. **No forbidden nav items:** desktop/mobile/footer nav must not contain
   newsletter, X, YouTube, or other removed links.

6. **Deck sanity:** every episode deck must contain "Weekly" or "OpenClaw".

## Full publication (APPROVE trigger)

On Henry/Andy APPROVE, the publication runbook
(`references/publication-runbook.md`) takes over. The sync script
(`scripts/sync-weeklyclaw-archive.py`) handles:

- Copying all episode files from the workspace archive into the repo
- `update_homepage()` — updates featured episode number, title, date,
  description, CTA, and archive grid card
- `update_episodes_index()` — updates the gallery card, archive count,
  and YouTube video wiring
- `update_validate()` — adds the new episode to the required-files list
  and updates canary references
- Downloading YouTube thumbnails for published videos
- Writing agenda and host-cheat-sheet HTML pages

Run it with:
```bash
python3 scripts/sync-weeklyclaw-archive.py --commit --push
```

The sync script is the atomic path: it updates gallery + homepage +
validator together, so the build passes on first try.

## Vercel clean URL behavior

`vercel.json` has `"cleanUrls": true`, so:
- `/episodes/24/deck.html` redirects (308) to `/episodes/24/deck`
- The clean URL is the canonical public URL
- Always verify using the clean URL, not the `.html` extension

## Vercel redirects

- `/discord` → Discord invite
- `/weeklyclaw-archive` → `/episodes`
- `/episodes/:N/agenda` and `/episodes/:N/agenda.md` → `/episodes?week=:N&deck=main`
- Because draft episodes are deliberately absent from the gallery until approval, `/episodes/:N/agenda` can return 200 after redirect while still failing the user's agenda-discovery need. Publish and verify `/episodes/:N/agenda-draft` as the direct review route; retire or stop advertising it after the approved episode enters the gallery.

## Session-proven failure modes

- **Helper scripts must take the destination tree as a parameter (EP28 rev5, 2026-09-04).** A page-builder helper with the repo path hardcoded as a module constant wrote the rev5 agenda/host pages into the CANONICAL checkout while the publish worktree received only the deck — the first push went live without the updated pages. The bug was caught by route verification that asserted live content contains a NEW-revision marker (new card headline, new asset filename), not by SHA-equality (the live bytes matched the wrong local copy, so byte checks passed). Rules: (1) parameterize every publish/build helper's output root — never a hardcoded repo constant; (2) verify routes by asserting the live bytes contain a marker unique to the NEW revision; (3) when a multi-commit repair is needed, verify the FULL route set again after the final commit, not only the files the last commit touched.
- **Live-asset 404 after a partial push (EP28 rev5).** An interrupted run can leave a commit that deletes or renames an asset the live deck still references (killed tick deleted `b4-henry-sentience.png` while the live rev4 deck still pointed at it). After ANY interrupted/partial publication, curl every deck-referenced asset URL — a 200 deck with a 404 image is a broken live draft. The complete-revision push is the repair.
- **`git push` can fail on a missing `pyyaml`, not on auth.** A custom git credential helper may run under `#!/usr/bin/env python3` and import `yaml`; when the PATH python lacks it, push dies with `ModuleNotFoundError: No module named 'yaml'` after a successful commit. Fix in place with `uv pip install --python $(readlink -f $(which python3)) pyyaml` and retry the same push — no re-commit needed.
- **Canonical checkout can be many commits behind `origin/main` (EP28).** Publish worktrees must always branch off `origin/main` after a fetch, never off the canonical checkout's HEAD — the canonical tree sat three commits behind while live routes served newer revs. `git fetch origin && git worktree add ... origin/main` is the safe sequence.
- **`npm run build` never regenerates episode agenda/host pages — a revision that edits the `.md` sources ships stale HTML unless the pages are updated explicitly.** The build chain validates; it does not convert. For copy-level revisions, either re-run the sync-script page helpers against the worktree or apply the same FIND/REPLACE to the generated HTML. Those pages are converter output: `html.escape(quote=True)` renders `"` as `&quot;` and `'` as `&#x27;`, `**x**` becomes `<strong>x</strong>`, and a `- item` in the `.md` is an `<li>` with no `- ` prefix — build FIND strings from the ESCAPED form, assert every replacement landed, grep the pages for zero remnants of the old revision marker, and update `agenda/index.html` and `agenda-draft/index.html` both (byte-identical twins).
- **Deck byte-verification must go through a file, not shell capture.** `$(curl …)` command substitution strips trailing newlines, so piping the captured body through `printf '%s' | sha256sum` never matches the local file's hash even when the content is identical — the check reports a false mismatch on every correct deploy. Use the file-based pattern already used for assets: `curl -fsS <url> -o /tmp/live.html`, then `diff`/`sha256sum` against the local rev file. In-shell content canaries (grep) are fine; equality checks are not.