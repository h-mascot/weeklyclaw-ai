# Weekly Claw #40 — Show Agenda (rev2 · UNVALIDATED)

**Episode:** 40 — "Open weights had its week. Speed answered."
**Show date:** Friday, December 4, 2026 · 4:00 PM ET (21:00 UTC)
**Hosts:** Henry Mascot (@HiM) · Andy (@AndyML)
**Target runtime:** ~34.5 min content · **Hard stop:** 45 minutes
**Build path:** direct-hermes; rev2 = host-directed story swap (Henry, Telegram 14:10 ET Dec 4): slides 7–8 contents replaced with Qwen4-35B-A3B and MiniMax M4
**Deck:** `revs/deck.rev2.html` (13 slides) · **Speaker notes:** `speaker-notes.rev2.md`
**Research window:** Nov 20 → Dec 4, 2026 (EP39 aired Nov 20; Nov 27 episode skipped — five-day gap window used)

## Episode thesis

Two races ran at once this week. The open-weights community had its biggest seven days of the fall: Alibaba shipped Qwen4-35B-A3B — the first open model of the Qwen4 generation, 35B total / 3B active, native 1M context, Apache-2.0, day-0 in llama.cpp and vLLM at 514 tok/s single-stream on one B300; and MiniMax announced M4 — 2.74T total / 66B active, natively multimodal, 1M context, open weights promised within weeks, built for Huawei Ascend and T-Head silicon. Meanwhile the closed labs stopped competing on benchmarks and started competing on seconds and dollars: Google led a flagship launch with a latency number — 0.39 seconds to first audio — plus a live translator at under two seconds; StepFun's whole victory lap is "same capability, 53% fewer tokens, 36% cheaper per task"; and OpenAI gave every Plus subscriber a proactive dot with a Wallet built on four card networks behind it. The throughline for the episode: **when intelligence converges, the moat moves from weights to watts — latency, cost-per-task, distribution, and the silicon underneath.**

## Segment map (build reference)

| # | Segment | Minutes | Cumulative |
|---|---|---|---|
| 1 | Cold open | 2.5 | 0:00–2:30 |
| 2 | Sponsor · The Herald Labs | 1.5 | 2:30–4:00 |
| 3 | News 1/5 · Gemini 4 Live + Live Translate | 4.0 | 4:00–8:00 |
| 4 | News 2/5 · Dots worldwide + ChatGPT Wallet | 3.5 | 8:00–11:30 |
| 5 | News 3/5 · Step 5 efficiency frontier | 3.5 | 11:30–15:00 |
| 6 | News 4/5 · Qwen4-35B-A3B | 3.5 | 15:00–18:30 |
| 7 | News 5/5 · MiniMax M4 | 3.5 | 18:30–22:00 |
| 8 | Signal From Outside · Latent Space Gemini 4 (manual, 2 beats) | 4.0 | 22:00–26:00 |
| 9 | Hot take · weights → watts | 3.5 | 26:00–29:30 |
| 10 | Recap of the week (Andy-led, spoken once) | 1.5 | 29:30–31:00 |
| 11 | Sponsor · Heritage Telecom | 2.0 | 31:00–33:00 |
| 12 | Watch list + close | 1.5 | 33:00–34:30 |

Break-glass: if running long at the 29:30 mark, cut News 5/5 story B (M4 GitHub/report detail) to one line and drop the second SFO play beat to 30 seconds. Never cut the vendor-chart label on Qwen4 or the sources caveat block.

---

## 1 · Cold open (2.5 min)

**Visual cue:** Title → cold open slide. Five arc steps, five hooks. Henry opens, reads the frame, hits the numbers, hands off.

**Segment talking points:**
- Frame: two races in one week — open weights shipping a new generation, closed labs competing on seconds and dollars.
- Gemini 4 Live: 0.39 s to first audio, 3x faster than 3.8 Live; Live Translate under 2 s, 2,000+ voices.
- OpenAI: dots worldwide on Plus; Wallet with Amex/Chase/Mastercard/Visa.
- Step 5: AA index 40 vs 29 on 53% fewer tokens.
- Qwen4-35B-A3B: 35B/3B active, 1M context, Apache-2.0, 514 tok/s on one B300.
- MiniMax M4: 2.74T/66B active, 1M context, open weights within weeks.

**Henry's talking points:**
- "Google launched a model this week and led with a stopwatch."
- "StepFun's victory lap wasn't a benchmark — it was the bill."
- "And in the same seven days, Alibaba shipped a production Qwen4 and MiniMax promised 2.74 trillion."
- "The weights are free. The watts are not."

**Henry landing line:** "Open weights had its week. Speed answered."

**Andy fallback talk track:** It is the first Friday of December, and the AI week that just ended ran two races at once. Google launched Gemini 4 Live and led with a stopwatch — 0.39 seconds to first audio, three times faster than its last live model, plus a translator that keeps up with speech in under two seconds. OpenAI put dots in every Plus account on earth and built a wallet with Amex, Chase, Mastercard and Visa behind agent checkout. StepFun's new Step 5 doubled its intelligence index score while burning half the tokens. And open weights had its biggest week of the fall — Alibaba shipped the first open Qwen4, thirty-five billion parameters with a million-token context that runs on a single GPU, and MiniMax announced M4, two-point-seven-four trillion parameters with open weights promised within weeks. Five stories, one video, thirty-five minutes. Stay with us.

**Handoff cue:** "First — The Herald Labs."

**Sources / production notes:**
- Primary: blog.google Gemini 4 Live + Live Translate (dated Dec 2, 2026); openai.com dots post; stepfun.com/step-5/; huggingface.co/Qwen/Qwen4-35B-A3B; blog.vllm.ai day-0 post; minimax.io/blog/m4; github.com/MiniMax-AI/MiniMax-M4.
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

**Andy fallback talk track:** See `speaker-notes.rev2.md` § s-seg-gemini (complete track).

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

**Andy fallback talk track:** See `speaker-notes.rev2.md` § s-seg-dots.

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

**Andy fallback talk track:** See `speaker-notes.rev2.md` § s-seg-step5.

**Handoff cue:** "Cheaper intelligence needs efficient weights — which brings us to Alibaba's Qwen4."

**Sources / production notes:**
- Primary: https://www.stepfun.com/step-5/ (official, vendor-measured); https://artificialanalysis.ai/models/step-5 (AA-measured index 40).
- Label vendor vs AA numbers on air. Do not claim open weights for Step 5 (API-first; Preview weights only).

## 6 · News 4/5 — Qwen4-35B-A3B (3.5 min)

**Visual cue:** `s-seg-qwen`. Left: HF model-card capture. Right: Alibaba's Frontier List bench chart (vendor-published).

**Segment talking points:**
- Alibaba; first open model of the Qwen4 generation; released Dec 4; Apache-2.0; HF + day-0 in Transformers, vLLM, SGLang, llama.cpp, MLX.
- 35B total / 3B active MoE (256 experts, 8 routed + 1 shared) + 20B n-gram embedding + 2B MTP; vision encoder; hybrid linear + sparse attention; native 1M context.
- vLLM day-0: 514 tok/s single-stream FP8 on one B300; full 1M context on a single GPU; BF16/FP8/GGUF checkpoints.
- Vendor chart vs Qwen3.8-Flash-Next / Qwen3.8-27B / Inkling2 Mini: wins AutomationBench-AA (57.9 vs 55.9), DeepSWE v1.1 (61.8 vs 58.7), HealthBench Professional (47.4 vs 34.8); ties Chartography; trails on Terminal Bench 4.1, FrontierCode-AA 2.0, AA-Briefcase Elo, APEX Agents v1.1.
- Frame: frontier-adjacent capability at a tenth of the serving footprint — the generation that ships.

**Henry's talking points:**
- "Thirty-five billion total, three billion active — and it argues with models ten times its size."
- "A million tokens of context on a single GPU. The spec sheet, not the press release."
- "It wins the agentic benches and loses the coding benches — and they published the chart anyway."

**Henry landing line:** "Qwen4 is the generation that ships. This is the one that runs."

**Andy fallback talk track:** See `speaker-notes.rev2.md` § s-seg-qwen.

**Handoff cue:** "And the biggest number of the week isn't a release — it's a promise."

**Sources / production notes:**
- Primary: https://huggingface.co/Qwen/Qwen4-35B-A3B (model card, verified Dec 4); https://blog.vllm.ai/2026/12/04/qwen4-35b-a3b/ (day-0, verified Dec 4); https://www.qwencloud.com/models/qwen4-35b-a3b.
- CAVEAT (mandatory on air): the Frontier List chart is Alibaba's own comparison — vendor-published; label it every time.

## 7 · News 5/5 — MiniMax M4 (3.5 min)

**Visual cue:** `s-seg-minimax`. Left: minimax.io announcement capture. Right: GitHub repo capture.

**Segment talking points:**
- MiniMax; announced Dec 3; "the most intelligent model we have ever trained"; API-first with coding subscription plans.
- 2.74T total / 66B active; natively multimodal MoE; 1M context.
- Engineering: MSA2 sparse attention + MFlashKV — KV cache offloaded to SSD at runtime, easing HBM limits.
- Hardware: trained on Huawei Ascend 950DT and T-Head Zhenwu clusters; claim: on 950DT, higher throughput and lower latency than many smaller open-weight models on GB300.
- Weights: not yet released — repo says "We will release the weights soon"; blog promises open weights in the coming weeks after safety evals.
- Frame: frontier scale on domestic silicon — and a dated promise to hold them to.

**Henry's talking points:**
- "Two-point-seven-four trillion parameters — and the pitch is the hardware bill."
- "KV cache on SSDs: the constraint moved from memory to bandwidth, and they designed around it."
- "API today, weights 'soon.' Hold them to the date."

**Henry landing line:** "M4 isn't a model yet. It's a promise with a date."

**Andy fallback talk track:** See `speaker-notes.rev2.md` § s-seg-minimax.

**Handoff cue:** "Which raises the question this episode keeps circling — video first."

**Sources / production notes:**
- Primary: https://www.minimax.io/blog/m4 (verified Dec 4); https://github.com/MiniMax-AI/MiniMax-M4 (verified Dec 4, README + technical report PDF).
- CAVEAT (mandatory on air): announcement-grade — weights not yet released, no independent benchmarks at airtime; the GB300 comparison is MiniMax's own claim.
- Cut instruction: if long, the M4 GitHub/report detail compresses to the repo line.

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

**Andy fallback talk track:** See `speaker-notes.rev2.md` § s-signal-outside.

**Handoff cue:** "Hold that grading philosophy — it's about to become the hot take."

**Sources / production notes:**
- Verified: YouTube metadata pulled 2026-12-03 (id RxhG9QCs7bI; 28:59; uploaded 2026-12-01); chapters from the video's own chapter list.
- Caveats: practitioner commentary, insider framing — not an official DeepMind statement. Re-locate cues on open. Manual open only.

## 9 · Hot take — weights → watts (3.5 min)

**Visual cue:** `s-hot-take`. Receipt: the Gemini TTFA chart reused. Henry proposition, Andy counterweight.

**Segment talking points:**
- Proposition: when intelligence converges, the moat moves from weights to watts — seconds, cost-per-task, distribution, silicon.
- Evidence: Google headline = 0.39 s; Step 5 headline = tokens and dollars; open week = Qwen4 arriving in production.
- Mind-changer: a double-digit AA-index jump that also wins live voice — convergence has a hole if someone clears the bar by a mile.

**Henry's talking points:**
- "Every launch this week led with economics. The benchmarks became table stakes."
- "The weights are free. The watts are not."

**Henry landing line:** "Latency is the new leaderboard."

**Andy fallback talk track:** See `speaker-notes.rev2.md` § s-hot-take.

**Handoff cue:** "Let's put the week in one breath — recap."

**Sources / production notes:** Receipt reuse is declared on-slide ("Same receipt as story one"). Do not add new claims here.

## 10 · Recap of the week (Andy-led, spoken once) (1.5 min)

**Visual cue:** `s-watch` is up; Andy recaps BEFORE the watch cards are read. **The recap happens exactly once.**

**Segment talking points (Andy):**
- Gemini 4 Live: 0.39 s to first audio; Live Translate under 2 s, 2,000+ voices.
- OpenAI: dots worldwide on Plus; Wallet with four card networks behind agent checkout.
- Step 5: AA index 40 vs 29, 53% fewer tokens, cost per task −36%.
- Qwen4-35B-A3B: 35B/3B active, 1M context, Apache-2.0 — 514 tok/s on one B300.
- MiniMax M4: 2.74T/66B active, 1M context — open weights promised within weeks.

**Andy landing line:** "That was the week: the weights got free, the answers got fast, and the bill got small."

**Henry fallback:** if Andy is offline, Henry reads the recap from `speaker-notes.rev2.md` § recap verbatim — still exactly once.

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
- Watch 3: M4's weights clock — checkpoint date, license, and what hardware 2.74T actually runs on.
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
4. Vendor-vs-independent attribution is mandatory on every number: AA-measured vs vendor-published vs announcement-grade.
5. Qwen4's Frontier List chart is always labeled vendor-published (Alibaba's own comparison). MiniMax M4 claims are announcement-grade — weights not yet released, no independent benchmarks at airtime.
6. SFO video is manual open, never autoplay; re-locate cue beats before air.
