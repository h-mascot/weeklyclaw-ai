# Weekly Claw #40 — Host Cheat Sheet (rev2 · UNVALIDATED)

Print or keep on second screen. Air: Friday Dec 4, 4:00 PM ET. Deck: `revs/deck.rev2.html` — arrows/space to navigate, F for fullscreen.

## The numbers (memorize these six)

| Number | What | Attribution |
|---|---|---|
| **0.39 s** | Gemini 4 Live time-to-first-audio (>3x faster than 3.8 Live) | Google-published, Dec 2 |
| **<2 s** | Live Translate initial translation latency (from >3 s); 2,000+ voices | Google-published |
| **40 vs 29** | Step 5 AA Intelligence Index vs Preview; 53% fewer tokens; cost/task −36% | AA-measured index / StepFun-published rest |
| **35B / 3B** | Qwen4-35B-A3B total/active (+20B n-gram embedding, 256 experts); 1M ctx, Apache-2.0, day-0 llama.cpp + vLLM | Model card, Dec 4 |
| **514 tok/s** | Qwen4-35B-A3B single-stream FP8 on one B300; full 1M ctx on a single GPU | vLLM team, day-0 post |
| **2.74T / 66B** | MiniMax M4; natively multimodal, 1M ctx; open weights "in coming weeks"; Ascend 950DT + T-Head | minimax.io + GitHub, Dec 3 |

## Segment map (13 slides)

1. Title → 2. Cold open → 3. **Sponsor: Herald Labs** → 4. Gemini 4 Live → 5. Dots + Wallet → 6. Step 5 → 7. Qwen4-35B-A3B → 8. MiniMax M4 → 9. SFO video → 10. Hot take → 11. **Sponsor: Heritage** → 12. Watch + close → 13. Sources.

## Hard rules on air

- **Recap ONCE** — Andy, before the watch cards (segment 10). Not again in the close.
- **Henry leads** What-Happened-This-Week; Andy carries fallbacks.
- **Label every number**: AA-measured vs vendor-published vs announcement-grade. Qwen4's chart is ALWAYS "vendor-published — Alibaba's own comparison." M4 is announcement-grade: "weights not yet released."
- **Step 5 is API-first** — never call it open weights.
- **SFO video: manual open, never autoplay.** Beats: 2:40 (~90s) → 13:09 (~60s). Re-locate before air.
- Sponsor order **inverted vs EP38**: Herald first, Heritage second.

## Break-glass (running long at 29:30)

Cut Story 5 story B (M4 GitHub/report detail) to one line; drop second SFO beat to 30 s. Never cut: Qwen4 vendor-chart label, sources caveat block.

## Landing lines (one per segment)

1. Cold open: "Open weights had its week. Speed answered."
2. Gemini: "The eval era didn't end. It got demoted."
3. Dots: "Checkout was the last permission slip. It's signed."
4. Step 5: "The frontier isn't a point anymore. It's a price curve."
5. Qwen4: "Qwen4 is the generation that ships. This is the one that runs."
6. MiniMax M4: "M4 isn't a model yet. It's a promise with a date."
7. SFO: "The launch told us the number. This tells us the philosophy."
8. Hot take: "Latency is the new leaderboard."
9. Close: "Open weights had its week. Speed answered. See you next Friday."

## Watch list (for the close)

1. Does 0.39 s survive real networks/accents; Live Translate → Meet/Assistant?
2. Does Step 5's −36% hold under real workloads; open Step 5 ever?
3. M4's weights clock — checkpoint date, license, real hardware footprint; repo: "We will release the weights soon."

Next episode: **Friday, December 11 · 4 PM ET.**
