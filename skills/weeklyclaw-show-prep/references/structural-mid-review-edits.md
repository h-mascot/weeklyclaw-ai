# Structural mid-review edits (slide removal, reorder, layout rebuild)

Verified on Episode 26 rev5→rev6 (2026-08-21). Henry sends a slide screenshot
plus terse multi-part commands: remove a slide, move Signal From Outside after
all news segments, rebuild the Stripe slide as title-on-top with two artifact
images side by side. Full recipe:

1. Read the screenshot via tesseract OCR to identify which slide (image
   contains segment titles/headers). Do not guess from context.
2. Write `revs/make_rev<N>.py` operating on the previous deck with regex
   block moves: `<div class="slide" id="X">.*?\n</div>\n\n` spans are the
   unit of move/remove. Extract → remove → reinsert at the new anchor.
3. Speaker-notes parity: removing a slide requires deleting its `## s-x`
   notes section AND folding operational content (cut order, pin
   directives) into the cold-open notes section.
4. Regenerate all five derived md files (agenda, talking-points,
   henry-section, andy-section, host-cheat-sheet) from the prior rev even
   when unchanged, so the rev numbering stays coherent. For time-boxed
   surgical edits, copy-and-patch the prior rev instead — then the removal
   sweep and the rev-bump cross-ref sweep below are mandatory; a header-only
   rev bump leaves stale references in section bodies.
5. Layout verification via Playwright `getBoundingClientRect` on the
   rebuilt slide: title.y + title.height < each image.y (title on top),
   img[0].x + img[0].width < img[1].x (side by side), equal widths.
6. Republish the website draft; remember newly-referenced assets (a
   previously-unpublished artifact image must join the git whitelist).
7. Deliver a rendered PNG of the rebuilt slide in the reply.

## Removal sweep — before validating

A segment removal changes DERIVED QUANTITIES, not just the slide. Sweep every
`revs/` artifact (deck + all md files) for all three classes:

- Removed-segment tokens: segment name, section id, video ID, creator/speaker
  names, sponsor/source-card labels, dedicated rules and watch lines.
- Derived counts and clocks that encode the segment: total slide count,
  runtime total, spoken enumeration ("five stories, one video"), segment
  numbers in section heads, recap position ("segment 10" → "9"), clock
  ranges after the removal point, break-glass timing anchors, landing-line
  numbering.
- Cross-references to the removed artifact (sources cards, watch-list items,
  cheat-sheet flow maps, non-negotiable rules).

Assert on exact stale PHRASES ("thirty-five minutes"), never bare tokens
("thirty-five") — legitimate numbers share tokens ("thirty-five billion
parameters") and a token-level assert aborts a clean sweep mid-script.

Duplicated copy: the agenda embeds verbatim copies of fallback talk tracks
(the cold-open track especially). Fixing a sentence in speaker-notes is not
done until the agenda's embedded copy of that sentence is swept too — grep
the sentence text across all artifacts, not just the file you edited.

## Rev-bump cross-refs

When bumping revN → revN+1 by copy-and-patch, grep all revs files for the
previous rev's filename (`rev<N>`): cross-refs live in section bodies
("See `speaker-notes.revN.md` § s-x"), not only headers, and survive multiple
bumps when only headers were updated.

## Slide inventory patterns

Slide divs appear as `<div class="slide" id="s-x">` and variants such as
`<div class="slide news" id="s-x">` with varying attribute order, and ids
may contain digits (`s-seg-step5`). Inventory slides with `id="s-[^"]+"`
and count `class="slide` as a substring — a regex anchored on the exact
string `<div class="slide" id=` undercounts, which corrupts both parity
checks and removal boundaries.