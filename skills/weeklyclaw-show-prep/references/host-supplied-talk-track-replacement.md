# Host-Supplied Talk-Track Replacement

Use when Henry or Andy says an existing WeeklyClaw segment is superseded and provides a replacement document, reply-linked attachment, or long-form script — or supplies only a replacement VIDEO pick (title + URL, no script), in which case the agent verifies the video and writes the talk track in the presenting host's voice (worked example: `references/signal-from-outside-video-selection.md` § Host override).

## Authority and recovery

1. Treat `disregard/replace/use this instead` as an explicit supersession boundary. The previous talk track becomes stale immediately and must not survive in current host-facing artifacts.
2. Treat reply text plus attachment as one instruction packet. If the attachment is not visible in the active message, recover the original message/asset using the reply-linked attachment recipe before declaring it missing.
3. Preserve the supplied document verbatim in `showprep/sources/<segment>.md`, alongside provenance: supplying host, host topic/message when available, original filename, date, and hash.
4. Verify source metadata independently where possible: canonical URL, current platform title, channel/speaker, publication date, duration, chapters/timestamps, transcript, poster URL. Keep host editorial title distinct from platform title when they differ.

## Replacement closure

Update every current revision surface, not one convenient file:

- canonical source file;
- agenda and runtime;
- speaker notes;
- talking points;
- owning host view;
- host cheat sheet;
- slide-content source and final Sources slide;
- state/media metadata and asset provenance;
- local poster/fallback asset;
- append-only evidence/runlog.

If the supplied script is long, keep the complete script in the source file and put an explicit `read full canonical talk track` pointer plus opening, spine, landing, source, and runtime in derived host artifacts. Do not silently condense away the host's prose.

## Verification

1. Rebuild the deck from the canonical slide-content source.
2. Run the canonical deck validator against the prior approved authority deck.
3. Render every slide at 1600×900.
4. Visually inspect the changed slide for correct poster/title, clipping, overlap, and readability.
5. Search all current revision artifacts and rebuilt deck for the old video ID, old title/channel, stale runtime/date, and old poster provenance. Zero current-revision hits required. **Four EP34 pitfalls, all observed live on 2026-10-15: (a) the final Sources slide carries its own copy of the anchor link + channel tag in `_slides_content.html` — patch that block too, rebuild, then grep the BUILT deck for the old ID (the validator does not catch it); (b) `state.json` carries free-text `asset_canaries` strings naming poster files — a poster rename must update those prose strings, not just the structured poster field; (c) the SINGLE ON-AIR RECAP sentence in `agenda.rev1.md` + `andy-section.rev1.md` often names the old pick by name ("Theo gave us the practitioner's answer…") — it is the one line the presenting host actually reads aloud, so a missed swap there is the highest-consequence error in the package, and no validator gate checks it; (d) the segment's on-slide `<h2>` heading and the `talking-points.rev1.md` segment-summary row frequently encode the OLD framing (e.g. "The practitioner autopsies the week's biggest launch") even when the card body is fully updated.** Sweep the recap line, the slide heading, and the summary row explicitly by hand on every replacement. Two more surfaces the EP34 list missed: (e) the speaker-notes production-rules footer can carry old-pick-specific lines (e.g. a sponsor-isolation note about the previous video's in-read) — include it in the sweep regex; (f) the cheat-sheet timing-checkpoint table encodes old-pick cue timestamps in its cut-order cells ("drop 13:31 + 15:11 cues") — retime them to the new pick's cut order. When driving the sweep replacements by script, copy old strings byte-exact from the file — these artifacts use straight apostrophes and real em-dashes, and a retyped curly quote fails the one-hit assert mid-script; if the script dies after patching a file edited in place (e.g. `_slides_content.html`), restore it from its rev backup before re-running, because the script re-stages the per-rev copies itself but not in-place files.
6. Recompute hashes and update state/evidence only after final edits (including `deck_sha256` if present in state.json).
7. On a passing material rebuild, republish the standing-authorized WeeklyClaw website draft and verify live deck, agenda-draft, host-cheat-sheet, and representative asset URLs with decoded-content canaries. Approval is still required for canonical root promotion and final multi-platform episode publication. **A host-lane session that applies the override locally is NOT proof of publication: on EP34 the host-chat-lane session rewrote deck + host sections at 18:08–18:14Z, reported "locked in" to the host, and never pushed — live still served the pre-override deck. Always assert live content carries a marker unique to the NEW revision (new video ID present, old ID count 0); SHA-equality alone can match the wrong copy. Republish after ANY post-publish artifact edit, not only on the initial rebuild — EP34 needed two commits (`25bfcdc` full override, `4ec8986` for the recap/wording fixes that landed after the first push).**
8. **Lint/validator scripts themselves can hold the stale value.** On EP34 `qa/lint_package.py` hardcoded the old poster filename `sfo-poster.jpg` and therefore returned a false FAIL for the renamed `sfo-poster-34.jpg`. When a lint fails right after a rename or swap, check whether the lint encodes the old literal before "fixing" correct content.

## Delivery contract

Do not report only `replacement done` or worker status. Deliver:

- replacement source URL;
- where the full host script lives;
- artifacts updated;
- validator/render result;
- mobile-openable draft links after publication;
- explicit gaps or pending approval state.

A worker result sitting in a transcript is not delivered work. Surface the requested answer or link in the thread.