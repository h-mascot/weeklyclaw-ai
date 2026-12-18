# Deck rebuild mechanics — worked pitfalls (Ep26/Ep27)

Session-detail companion to `weeklyclaw-show-prep` § Pitfalls. Relocated 2026-09-17 to keep SKILL.md under the size cap. The one-line rule lives in SKILL.md; full mechanics here.

## Slides are `<div class="slide" id="...">`, not `<section>` (Ep27 rev edits)

A `<section[^>]*id="X">` pattern matched nothing and silently reported zero replacements. Use `<div[^>]*id="X"` and verify the `re.subn()` replacement counts are non-zero before asserting success. Some slides exist in the deck but are hidden (e.g. `s-seg-deepseek` display:none) — apply label edits to them anyway for consistency.

## CSS present is not element present; vision reads can hallucinate (Ep26 rev11, 2026-08-23)

The Ep26 rebuild chain (rev1–rev10) inherited the `.discord-qr` CSS from the authority deck while dropping the `<a class="discord-qr">` element — a class-name grep returned 4 hits (all in `<style>`), so grep "verification" passed while the live deck had no QR at all, and no validator gate checked for it.

- Verify ELEMENTS (`<a class="discord-qr"` + child `<img src>`), never bare class names; `validate_deck.py` check 5b enforces this for the QR card.
- During rev11 render QA, the vision tool confidently described a QR card in a render whose img had `naturalWidth: 0` (broken relative path — QA renders must run from inside `revs/` where the `assets/` symlink resolves).
- Proof chain for rendered-slide evidence: (1) DOM `img.naturalWidth > 0`, (2) programmatic decode of the screenshot — `zxingcpp.read_barcodes` (pip `zxing-cpp`) decodes a browser-scaled QR from the full 1600×900 render where `cv2.QRCodeDetector` returns empty, (3) vision only for layout/clipping inspection. A snap-packaged Chromium cannot `--screenshot` to `/tmp` (AppArmor); write QA screenshots under `$HOME`. Full recipe in `references/late-visual-asset-and-qr-edits.md` § "QR decode toolchain".

## A reassembly rebuild can silently drop nav chrome and the slide-container wrapper (Ep27 rev2/rev3, found 2026-08-28 as "slides arent scrolling")

When a new deck is assembled from content pieces rather than cloned slide-by-slide from the authority, the `slide-counter`/`slideNum`/`slideTotal`, `nav-dots`/`navDots`, `kb-hint` elements AND the `.slide-container` wrapper can vanish. The nav script then crashes on load (`slideTotalEl.textContent` on null), so the deck has NO working navigation — keyboard included — while validate_deck.py still passes (it checks CSS/SVG/symbols, not runtime chrome elements).

Guard after every rebuild: grep the deck HTML for `id="navDots"`, `id="slideTotal"`, and `class="slide-container"`, and in the live browser assert `document.getElementById('slideTotal')` exists and an ArrowRight keydown advances the active slide. Decks built before 2026-08-28 were keyboard-only (no wheel/touch handlers) — unusable on mobile; the Ep27 fix added wheel + touch-swipe handlers (650ms lock) and the kb-hint reads "arrows · scroll/swipe · F".

## Never hand-roll new slide markup in a cluster rebuild — clone the prior rev's per-slide block structure (Ep27 rev4, 2026-08-28)

First attempt wrote simplified `<figure class="artifact">` markup that passed validate_deck.py but FAILED render-QA overflow on every rebuilt slide, because it skipped the real structure: `slide-brand` div, `glow-orb`, `content` flex row (`flex:1.1` text column / `flex:1.3` image column), inline-styled LIVE pill link, and inline-styled `img` with `max-height` + `object-fit:cover`.

Correct pattern: extract a known-good slide block from the prior rev with the regex unit `<div class="slide" id="X">.*?\n</div>\n\n`, then substitute only h2/sub/link/img hrefs/srcs inside it. Two images side-by-side = two `flex:1` children inside the image column. When sed-cloning the render-QA script for a new rev, also update its CANARIES slide-ID list — renamed/clustered slides will otherwise fail canary checks that no longer exist.
