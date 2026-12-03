# Weekly Claw #40 — Show Agenda (rev1 · UNVALIDATED)

**Episode:** 40 — "Open weights had its week. Speed answered."
**Show date:** Friday, December 4, 2026 · 4:00 PM ET (21:00 UTC)
**Hosts:** Henry Mascot (@HiM) · Andy (@AndyML)
**Target runtime:** ~34.5 min content · **Hard stop:** 45 minutes
**Build path:** direct-hermes (Cursor WeeklyClawDeckBuilder unavailable in this environment)
**Deck:** `revs/deck.rev1.html` (13 slides) · **Speaker notes:** `speaker-notes.rev1.md`
**Research window:** Nov 20 → Dec 3, 2026 (EP39 aired Nov 20; Nov 27 episode skipped — five-day gap window used)

## Episode thesis

Two races ran at once this week. The open-weights community had its biggest seven days of the fall: China Telecom open-sourced Xing4.1-Preview — 285B total parameters trained on 8,192 Ascend 910C chips, Apache-2.0, 1M context; Ant Group open-sourced its 560B medical family under MIT; Mistral shipped 1.2B multimodal embeddings; Ai2 shipped five fully open models from 275M to 2.7B with checkpoints, code and evals. Capability is diffusing at every scale. Meanwhile the closed labs stopped competing on benchmarks and started competing on seconds and dollars: Google led a flagship launch with a latency number — 0.39 seconds to first audio — plus a live translator at under two seconds; StepFun's whole victory lap is "same capability, 53% fewer tokens, 36% cheaper per task"; and OpenAI gave every Plus subscriber a proactive dot with a Wallet built on four card networks behind it. The throughline for the episode: **when intelligence converges, the moat moves from weights to watts — latency, cost-per-task, distribution, and the silicon underneath.**

## Segment map (build reference)

| # | Segment | Minutes | Cumulative |
|---|---|---|---|
| 1 | Cold open | 2.5 | 0:00–2:30 |
| 2 | Sponsor · The Herald Labs | 1.5 | 2:30–4:00 |
| 3 | News 1/5 · Gemini 4 Live + Live Translate | 4.0 | 4:00–8:00 |
| 4 | News 2/5 · Dots worldwide + ChatGPT Wallet | 3.5 | 8:00–11:30 |
| 5 | News 3/5 · Step 5 efficiency frontier | 3.5 | 11:30–15:00 |
| 6 | News 4/5 · Xing4.1 on Ascend | 3.5 | 15:00–18:30 |
| 7 | News 5/5 · Open-weights week (Olmicro, Clipstral, LingSante) | 3.5 | 18:30–22:00 |
| 8 | Signal From Outside · Latent Space Gemini 4 (manual, 2 beats) | 4.0 | 22:00–26:00 |
| 9 | Hot take · weights → watts | 3.5 | 26:00–29:30 |
| 10 | Recap of the week (Andy-led, spoken once) | 1.5 | 29:30–31:00 |
| 11 | Sponsor · Heritage Telecom | 2.0 | 31:00–33:00 |
| 12 | Watch list + close | 1.5 | 33:00–34:30 |

Break-glass: if running long at the 29:30 mark, cut News 5/5 story B (LingSante detail) to one line and drop the second SFO play beat to 30 seconds. Never cut the self-reported-vs-independent caveat on Xing4.1 or the sources caveat block.

---

## 1 · Cold open (2.5 min)

**Visual cue:** Title → cold open slide. Five arc steps, five hooks. Henry opens, reads the frame, hits the numbers, hands off.

**Segment talking points:**
- Frame: two races in one week — open weights diffusing at every scale, closed labs competing on seconds and dollars.
- Gemini 4 Live: 0.39 s to first audio, 3x faster than 3.8 Live; Live Translate under 2 s, 2,000+ voices.
- OpenAI: dots worldwide on Plus; Wallet with Amex/Chase/Mastercard/Visa.
- Step 5: AA index 40 vs 29 on 53% fewer tokens.
- Xing4.1: 285B/17B on 8,192 Ascend 910C chips, Apache-2.0.
- Open week: Olmicro 275M–2.7B, Clipstral 1.2B, LingSante 560B.

**Henry's talking points:**
- "Google launched a model this week and led with a stopwatch."
- "StepFun's victory lap wasn't a benchmark — it was the bill."
- "And in the same seven days, open weights showed up at 275 million parameters and 560 billion."
- "The weights are free. The watts are not."

**Henry landing line:** "Open weights had its week. Speed answered."

**Andy fallback talk track:** It is the first Friday of December, and the AI week that just ended ran two races at once. Google launched Gemini 4 Live and led with a stopwatch — 0.39 seconds to first audio, three times faster than its last live model, plus a translator that keeps up with speech in under two seconds. OpenAI put dots in every Plus account on earth and built a wallet with Amex, Chase, Mastercard and Visa behind agent checkout. StepFun's new Step 5 doubled its intelligence index score while burning half the tokens. And open weights had its biggest week of the fall — a 285-billion-parameter model trained entirely on Chinese Ascend chips, given away under an Apache license, plus medical weights, embeddings, and a five-model suite from Ai2. Five stories, one video, thirty-five minutes. Stay with us.

**Handoff cue:** "First — The Herald Labs."

**Sources / production notes:**
- Primary: blog.google Gemini 4 Live + Live Translate (dated Dec 2, 2026); openai.com dots post; stepfun.com/step-5/; HF XingChen-AGI/Xing4.1-Preview; allenai.org/blog/olmicro; mistral.ai Clipstral post; Business Wire Ant release.
- Cut instruction: if pre-show runs long, cold open compresses to 90 seconds; never drop the frame line.
- Host resources: deck `s-cold-open`; hooks carry the numbers.

## 2 · Sponsor — The Herald Labs (1.5 min)

**Visual cue:** Herald Labs sponsor video, manual play; poster fallback if video stalls.

**Segment talking points:** Newsroom-side partner for teams that ship on signal.

**Henry's talking points:**
- "Thanks to The Herald Labs — first slot this week."
- "heraldlab.si."

**Henry landing line:** (none)

**Andy fallback talk track:** Episode 40 is brought to you by The Herald Labs — the newsroom-side partner for teams whose products live on signal. Research desks, monitoring, and publishing pipelines that never sleep. heraldlab.si.

**Handoff cue:** "Story one — Google leads with a stopwatch."

**Sources / production notes:** Sponsor assets hash-verified carry-forwards (videos + posters + marks; sha256s in showprep intake). **Sponsor order this cycle: Herald Labs first, Heritage Telecom second** — inverted vs EP38 per the alternating pattern; confirm on pre-show.

## 3 · News 1/5 — Gemini 4 Live + Live Translate (4.0 min)

**Visual cue:** `s-seg-gemini`. Left: launch-post TTFA chart (vendor capture). Right: Live Translate receipt card. LIVE link → blog.google.

**Segment talking points:**
- 0.39 s initial latency, >3x faster than Gemini 3.8 Live (which took over a second).
- Optional high thinking level trades latency for multi-step reasoning.
- Launch chart: TTFA vs Deepgram, ElevenLabs, Phonic, OpenAI realtime APIs.
- Live Translate: under 2 s (from over 3 s), 2,000+ voices, proactive video, intelligent eyewear.
- The frame: a flagship launch headlined by seconds, not an eval.

**Henry's talking points:**
- "The headline number is 0.39 seconds. Not a benchmark. A stopwatch."
- "Translation latency under two seconds means the interpreter stops lagging the speaker."
- "When Google leads with latency, every latency number in the industry just became an eval."

**Henry landing line:** "The eval era didn't end. It got demoted."

**Andy fallback talk track:** See `speaker-notes.rev1.md` § s-seg-gemini (complete track).

**Handoff cue:** "Google wants your ears. OpenAI wants your errands — dots and a wallet."

**Sources / production notes:**
- Primary: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/ (datePublished 2026-12-02).
- Chart image is Google's own published benchmark figure (vendor-measured).
- Cut instruction: none — lead story.

## 4 · News 2/5 — Dots worldwide + ChatGPT Wallet (3.5 min)

**Visual cue:** `s-seg-dots`. Left: OpenAI announcement card capture. Right: Wallet receipt card.

**Segment talking points:**
- Dots on ChatGPT Plus worldwide; EEA, UK, Switzerland expansion.
- Wallet: built in partnership with Amex, Chase, Mastercard, Visa; Plus + Pro, US.
- User approves every purchase; card details hidden from dot and business.
- Frame: a proactive agent at subscription scale + payments rails = agentic commerce in production.

**Henry's talking points:**
- "Four card networks don't partner with demos."
- "The dot checks out. You approve. The card number never meets the dot."
- "Proactive assistants just got a default install base."

**Henry landing line:** "Checkout was the last permission slip. It's signed."

**Andy fallback talk track:** See `speaker-notes.rev1.md` § s-seg-dots.

**Handoff cue:** "While the labs fight for your wallet, StepFun is fighting for your bill."

**Sources / production notes:**
- Primary: https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/ (captured Dec 3).
- Page carries no single publish date on the capture — date as "this week" on air; do not state a specific day.

## 5 · News 3/5 — Step 5 efficiency frontier (3.5 min)

**Visual cue:** `s-seg-step5`. Left: official launch-page capture. Right: StepFun + AA receipt card.

**Segment talking points:**
- AA Intelligence Index 40, up from 29 for Preview; AA: "below average in intelligence, but well priced."
- 53% fewer output tokens per task; weighted API cost per task −36%.
- Terminal-Bench 4.1: 44.4% vs 33.8%, 63% fewer tokens; FrontierCode-AA 2.0: 25.1% vs 11.6%.
- Cost per task on TB 4.1: $8.69 → $5.30 (−39%).
- Frame: the efficiency release — competitive axis is capability-per-dollar.

**Henry's talking points:**
- "Their launch line is 'we got smarter and cheaper' — the sentence itself is the news."
- "Doubled the index score and cut the bill at the same time. Pick a lane? No — that IS the lane."
- "AA's verdict: below average in intelligence, well priced. That's a compliment now."

**Henry landing line:** "The frontier isn't a point anymore. It's a price curve."

**Andy fallback talk track:** See `speaker-notes.rev1.md` § s-seg-step5.

**Handoff cue:** "Cheaper intelligence needs cheaper silicon — which brings us to 8,192 Ascend chips."

**Sources / production notes:**
- Primary: https://www.stepfun.com/step-5/ (official, vendor-measured); https://artificialanalysis.ai/models/step-5 (AA-measured index 40).
- Label vendor vs AA numbers on air. Do not claim open weights for Step 5 (API-first; Preview weights only).

## 6 · News 4/5 — Xing4.1-Preview on Ascend (3.5 min)

**Visual cue:** `s-seg-xing`. Left: HF model-card capture. Right: self-reported bench-table receipt.

**Segment talking points:**
- China Telecom AI; open weights Nov 23; Apache-2.0; HF + GitHub.
- 285B total / 17B active; native 1M context; agentic coding + long-horizon focus.
- Trained on 8,192 Ascend 910C chips with MindSpore; MLA + DSA from DeepSeek V3.2; SGLang/vLLM compatible.
- Self-reported table: MMLU-Pro 85.2 vs 87.83/88; GPQA-D 89.34 vs 93.91/91.88; SWE-Bench Pro V2 Hard51 74.5 vs 88.2/84.3; TB2.1 80.8 vs 87.6/88.2.
- Frame: silicon sovereignty — frontier-class on domestic chips, given away.

**Henry's talking points:**
- "The model is the announcement. The chips are the story."
- "Strong for an open Ascend build. Not frontier-top — and they published the gap themselves."
- "Export control built a silo. The silo just shipped open weights."

**Henry landing line:** "The gap is real. The gap is closing. And it's Apache-2.0."

**Andy fallback talk track:** See `speaker-notes.rev1.md` § s-seg-xing.

**Handoff cue:** "China Telecom wasn't the only one shipping weights this week."

**Sources / production notes:**
- Primary: https://huggingface.co/XingChen-AGI/Xing4.1-Preview (README table verbatim) + https://github.com/XingChen-AGI/Xing4.1-Preview.
- CAVEAT (mandatory on air): eval table is SELF-REPORTED by the vendor; comparison columns vendor-reported; no independent reproduction yet.

## 7 · News 5/5 — Open-weights week (3.5 min)

**Visual cue:** `s-seg-openw`. Left: trio receipt card. Right: LingSante story (reuses bench-facts receipt).

**Segment talking points:**
- Olmicro (Ai2, Dec 1): five fully open base models, 275M–2.7B, intermediate checkpoints + training code + evals.
- Clipstral (Mistral, Nov 30): 1.2B open-weight multimodal embeddings — images, video, multilingual text; Apache-2.0.
- LingSante (Ant, Nov 22–23): 3.1-flash 560B/25B, 1M context, MIT; air-VL 124B/5.5B; powers Afu (150M users, ~20M consults/day).
- InclusionMed launched with 29 institutions; flash #1 among open medical models (second overall behind GPT-6 Astra, per card).
- Research models, not medical devices — mandatory caveat.

**Henry's talking points:**
- "275 million to 560 billion, one week, all open."
- "Ai2 ships the checkpoints so you can study learning, not just use it."
- "Ant shipped the most-regulated vertical there is — medicine — and open-sourced it."

**Henry landing line:** "Whatever scale you needed, somebody open-sourced it this week."

**Andy fallback talk track:** See `speaker-notes.rev1.md` § s-seg-openw.

**Handoff cue:** "Which raises the question this episode keeps circling — video first."

**Sources / production notes:**
- Primary: https://allenai.org/blog/olmicro (2026-12-01); https://mistral.ai/news/mistral-multimodal-embed/ (2026-11-30); Business Wire Ant release (Nov 22) + HF inclusionAI cards (MIT verified in card frontmatter).
- Cut instruction: if long, LingSante detail compresses to the trio-card line.

## 8 · Signal From Outside — Latent Space Gemini 4 (4.0 min)

**Visual cue:** `s-signal-outside`. Poster + cue beats card. Manual open, NOT autoplay.

**Segment talking points:**
- Video: "How Gemini 4 Put Google DeepMind Back at the Frontier — Melvin Johnson & Omar Sanseviero" (Latent Space / AI Engineer CODE stage), published Dec 1, 28:59.
- Cue beats (measured chapters): 2:40 launch week · 4:09 what post-training owns · 9:38 grading like an engineering reviewer · 13:09 Kaggle and benchmark design · 18:27 Antigravity and model training · 25:22 FelonyBench.
- Play plan: 2:40 ~90s → 13:09 ~60s → talk track.
- Frame: practitioner context under story one — what launch week looked like inside Google; grading models like code review.

**Henry's talking points:**
- "The people who built it, the week it shipped — not a press release, a post-mortem in real time."
- "'Grading like an engineering reviewer' is the whole benchmark culture war in five words."

**Henry landing line:** "The launch told us the number. This tells us the philosophy."

**Andy fallback talk track:** See `speaker-notes.rev1.md` § s-signal-outside.

**Handoff cue:** "Hold that grading philosophy — it's about to become the hot take."

**Sources / production notes:**
- Verified: YouTube metadata pulled 2026-12-03 (id RxhG9QCs7bI; 28:59; uploaded 2026-12-01); chapters from the video's own chapter list.
- Caveats: practitioner commentary, insider framing — not an official DeepMind statement. Re-locate cues on open. Manual open only.

## 9 · Hot take — weights → watts (3.5 min)

**Visual cue:** `s-hot-take`. Receipt: the Gemini TTFA chart reused. Henry proposition, Andy counterweight.

**Segment talking points:**
- Proposition: when intelligence converges, the moat moves from weights to watts — seconds, cost-per-task, distribution, silicon.
- Evidence: Google headline = 0.39 s; Step 5 headline = tokens and dollars; open week = capability diffusing at every scale.
- Mind-changer: a double-digit AA-index jump that also wins live voice — convergence has a hole if someone clears the bar by a mile.

**Henry's talking points:**
- "Every launch this week led with economics. The benchmarks became table stakes."
- "The weights are free. The watts are not."

**Henry landing line:** "Latency is the new leaderboard."

**Andy fallback talk track:** See `speaker-notes.rev1.md` § s-hot-take.

**Handoff cue:** "Let's put the week in one breath — recap."

**Sources / production notes:** Receipt reuse is declared on-slide ("Same receipt as story one"). Do not add new claims here.

## 10 · Recap of the week (Andy-led, spoken once) (1.5 min)

**Visual cue:** `s-watch` is up; Andy recaps BEFORE the watch cards are read. **The recap happens exactly once.**

**Segment talking points (Andy):**
- Gemini 4 Live: 0.39 s to first audio; Live Translate under 2 s, 2,000+ voices.
- OpenAI: dots worldwide on Plus; Wallet with four card networks behind agent checkout.
- Step 5: AA index 40 vs 29, 53% fewer tokens, cost per task −36%.
- Xing4.1: 285B/17B open weights, trained on 8,192 Ascend 910C chips, Apache-2.0.
- Open week: Olmicro 275M–2.7B, Clipstral 1.2B Apache-2.0, LingSante 560B MIT.

**Andy landing line:** "That was the week: the weights got free, the answers got fast, and the bill got small."

**Henry fallback:** if Andy is offline, Henry reads the recap from `speaker-notes.rev1.md` § recap verbatim — still exactly once.

**Handoff cue:** "Two minutes on the sponsors, then where to follow."

## 11 · Sponsor — Heritage Telecom (2.0 min)

**Visual cue:** Heritage sponsor video, manual play; poster fallback.

**Segment talking points:** Carrier-side partner for teams that ship on connectivity.

**Henry's talking points:**
- "Thanks to Heritage Telecom — closing slot this week."
- "heritagetel.com."

**Henry landing line:** (none)

**Andy fallback talk track:** Also brought to you by Heritage Telecom — the carrier-side partner for teams whose products live on connectivity. Provisioning, failover, and support that answers. heritagetel.com.

**Handoff cue:** "Where to follow — and one to watch."

## 12 · Watch list + close (1.5 min)

**Visual cue:** `s-watch` — three watch cards, social row, Discord QR, tagline.

**Segment talking points:**
- Watch 1: does 0.39 s survive real networks/accents; Live Translate landing in Meet/Assistant.
- Watch 2: does Step 5's −36% cost hold under real developer workloads; open Step 5 ever?
- Watch 3: independent reproduction of Xing4.1's agentic rows; a second Ascend-trained frontier model before year-end.
- Follow: weeklyclaw.ai · YouTube · X · Discord QR.

**Henry's talking points:**
- "Next Friday: OpenAI's answer to the stopwatch week, and whatever ships between now and then."
- "weeklyclaw.ai/discord — the QR is right there."

**Henry landing line:** "Open weights had its week. Speed answered. See you next Friday."

**Sources / production notes:** Back next Friday: December 11 · 4 PM ET. Recap already delivered once in segment 10 — do NOT recap again here.

---

## Non-negotiables (build contract)

1. "What Happened This Week" segments are **Henry-led**; Andy carries fallback tracks in speaker notes.
2. The recap is delivered **exactly once**, Andy-led, segment 10 — never twice, never in the close.
3. Nothing public before Henry/Andy approval EXCEPT the standing-authorized website draft publication lane.
4. Vendor-vs-independent attribution is mandatory on every number: AA-measured vs vendor-published vs self-reported.
5. Xing4.1 eval rows are always labeled self-reported. LingSante is always labeled a research model, not a medical device.
6. SFO video is manual open, never autoplay; re-locate cue beats before air.
