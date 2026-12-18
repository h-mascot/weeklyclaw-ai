# Live-artifact content verification

Use this reference before assigning an approved `media-manifest.json` type to a news-slide asset. A file can be a valid image, a real page capture, and still fail to support the claim the slide makes.

## The claim-support test

For each proposed artifact, write three short fields before publication:

- **Claim:** the exact fact or visual beat the slide needs to support.
- **Visible evidence:** the identifying text, chart labels/axes, faces, product UI, account identity, or playable media that is actually visible in the capture.
- **Not proven:** the nearby facts the capture does not establish.

Approve the artifact only when the visible evidence supports the claim at the level the slide implies. Keep the live source link and corroborating receipts separate from the visual verdict.

## Minimum evidence by artifact class

| Intended type | Minimum visible evidence | Downgrade/reject when |
|---|---|---|
| `RECEIPT_PAGE` | Recognizable publisher/source identity, relevant headline or page title, and the subject named on the slide | Page is an error, soft 404, consent wall, generic landing page, or unrelated article |
| `SCREEN_CAPTURE` / `SOCIAL_POST_CAPTURE` | Account/platform identity plus the full relevant post or UI state | Only a reaction, clipped quote card, fragment, or cropped timestamp is visible; underlying content is not shown |
| `LIVE_CHART` / `BENCHMARK_CAPTURE` | Chart/table title or publisher, model/entity labels, metric/axis context, and values relevant to the claim | Table is unattributed, synthetic-looking without provenance, or cannot be tied to the cited original post/page; legibility alone is insufficient |
| `VIDEO_CLIP` / `VIDEO_CLIP_POSTER` | Official source/media URL, identifiable subject in the poster/frame, and verified playable media | Frame has no subject/source identity, download is not the cited media, or codec/duration cannot be verified |
| `LIVE_DEMO` | Product identity and the relevant interactive/demo state | Generic docs, placeholder UI, or text-only announcement is being presented as a demo |

## Capture checklist

1. State the slide claim before opening the source. Do not let a visually impressive asset redefine the claim.
2. Capture at presentation scale, then inspect the actual crop used on the slide, not only the original full-size file.
3. Verify source identity: publisher/account, platform chrome, title, date, and URL should agree. Treat mismatches as an identity question, not as proof of authenticity.
4. Use OCR and/or vision to list concrete visible evidence. Do not report only `HTTP 200`, a nonzero file, or a page title.
5. Search for an independent or first-party receipt when the asset contains a poll result, benchmark number, launch claim, or other material fact. A secondary reaction does not prove the underlying object.
6. Record negative findings explicitly: cropped, obscured, overlay present, no publisher, no axes, no poll, no identifying text, or only commentary visible.
7. Assign the manifest type only after the claim-support verdict. If the capture is useful but weaker than the claim, mark it `WEAK-VISUAL` or use it as a fallback and flag the card for review.

## Common traps

- **Poll vs reaction:** "20% is such a high number" proves that someone posted a reaction. It does not prove the poll question, result set, sample, or even that the quoted card is the referenced poll when the card is clipped.
- **Polished benchmark mockup:** A clean comparison table can be readable and still be unverifiable. Require source attribution and a receipt before calling it a benchmark artifact; do not infer authenticity from realistic formatting, model names, footnotes, or plausible scores.
- **Page title vs historical truth:** A page title proves that the page displayed that title at capture time. It does not independently establish that a future-dated or unusual launch is historically confirmed. Keep `title_verified` and `claim_verified` as separate fields.
- **Cookie/consent contamination:** Clicking an accept control is not proof that the overlay disappeared. Re-capture and inspect the final crop; if a panel remains, record it and downgrade or recapture.
- **Error page in a valid image container:** `file`, dimensions, and HTTP status do not establish content. Check for `Access Denied`, `NotFound`, generic error copy, and unrelated navigation before accepting the asset.

## Suggested manifest evidence fields

When the existing manifest schema permits, include:

```json
{
  "claim": "short exact slide claim",
  "visible_evidence": ["verbatim headline", "account identity", "chart labels"],
  "not_proven": ["poll denominator", "historical confirmation"],
  "identity_check": "publisher/account/platform agrees with source URL",
  "verification_method": ["OCR", "vision", "independent receipt"],
  "verdict": "PASS | WEAK-VISUAL | UNVERIFIED | REJECT",
  "fallback_reason": null
}
```

These fields are an evidence aid, not permission to invent schema keys when a consumer requires a fixed contract. Preserve the source URL, creator, capture time, verification method, poster/fallback, and relative path required by the main live-artifact contract.