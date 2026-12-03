# Weekly Claw #40 — Henry Section (rev1 · UNVALIDATED)

Henry-led segments: cold open, all five "What Happened This Week" stories, hot take, close. Sources inline; every number carries its attribution class (AA-measured / vendor-published / self-reported).

## The frame (cold open)

This week ran two races. Race one: open weights at every scale — China Telecom's Xing4.1 (285B/17B, Ascend 910C, Apache-2.0), Ant's LingSante medical family (560B, MIT), Mistral's Clipstral embeddings (1.2B, Apache-2.0), Ai2's Olmicro suite (275M–2.7B with checkpoints). Race two: the closed labs competing on seconds and dollars — Google at 0.39 s to first audio, StepFun at 53% fewer tokens for a doubled index score, OpenAI putting a four-network wallet behind agent checkout. The episode thesis: **the moat moved from weights to watts.**

## Story 1 — Gemini 4 Live + Live Translate (4.0 min)

**Facts (Google-published, blog.google, Dec 2, 2026):**
- 0.39 s initial latency to first audio; >3x faster than Gemini 3.8 Live (>1 s).
- Optional high thinking level for multi-step reasoning.
- Launch chart: TTFA vs Deepgram, ElevenLabs, Phonic, OpenAI realtime APIs (Big Bench Audio, lower is better).
- Live Translate: <2 s initial translation latency (from >3 s); 2,000+ voices; proactive video; intelligent eyewear.

**Henry's beats:** stopwatch-not-eval frame → translator beats → "every latency number just became an eval."
**Landing:** "The eval era didn't end. It got demoted."

## Story 2 — Dots worldwide + ChatGPT Wallet (3.5 min)

**Facts (OpenAI-published, openai.com, this week):**
- Dots on ChatGPT Plus worldwide; EEA/UK/Switzerland expansion.
- Wallet: Amex + Chase + Mastercard + Visa partnership; Plus & Pro, US.
- User approves every purchase; card details hidden from dot and business.

**Henry's beats:** four networks ≠ demos → approval model → default install base for proactive agents.
**Landing:** "Checkout was the last permission slip. It's signed."

## Story 3 — Step 5 (3.5 min)

**Facts (StepFun-published Nov 30; AA index AA-measured):**
- AA Intelligence Index 40 vs 29 (Preview); AA: "below average in intelligence, but well priced."
- 53% fewer output tokens per task; weighted cost per task −36%.
- Terminal-Bench 4.1: 44.4% vs 33.8% (−63% tokens; $8.69 → $5.30 per task, −39%).
- FrontierCode-AA 2.0: 25.1% vs 11.6%.
- API-first; NOT open weights.

**Henry's beats:** launch-line-is-the-news → TB 4.1 numbers → price-curve frame.
**Landing:** "The frontier isn't a point anymore. It's a price curve."

## Story 4 — Xing4.1-Preview (3.5 min)

**Facts (HF model card + GitHub, self-reported evals, open-sourced Nov 23, Apache-2.0):**
- China Telecom AI; 285B total / 17B active; native 1M context; agentic coding + long-horizon focus.
- 8,192 Ascend 910C chips + MindSpore; MLA + DSA from DeepSeek V3.2; SGLang/vLLM compatible.
- Self-reported: MMLU-Pro 85.2 (vs 87.83 / 88); GPQA-D 89.34 (vs 93.91 / 91.88); SWE-Bench Pro V2 Hard51 74.5 (vs 88.2 / 84.3); TB2.1 80.8 (vs 87.6 / 88.2).

**Henry's beats:** chips-are-the-story → published-their-own-gap → silicon sovereignty, given away.
**Landing:** "The gap is real. The gap is closing. And it's Apache-2.0."
**Mandatory label:** "Self-reported. No independent reproduction yet."

## Story 5 — Open-weights week (3.5 min)

**Facts (Ai2 Dec 1; Mistral Nov 30; Ant Nov 22–23):**
- Olmicro: five fully open base models, 275M–2.7B, intermediate checkpoints + training code + evals.
- Clipstral: 1.2B open-weight multimodal embeddings (images, video, multilingual text), Apache-2.0.
- LingSante-3.1-flash: 560B/25B, 1M context, MIT; air-VL 124B/5.5B; Afu = 150M users, ~20M consults/day; InclusionMed (29 institutions) #1 open medical (2nd overall behind GPT-6 Astra, per card).

**Henry's beats:** every-scale frame → Ai2 checkpoints → Ant shipped the regulated vertical.
**Landing:** "Whatever scale you needed, somebody open-sourced it this week."
**Mandatory label:** "Research models, not medical devices."

## Hot take — "Latency is the new leaderboard" (3.5 min)

**Proposition:** When intelligence converges, the moat moves from weights to watts — seconds, cost-per-task, distribution, silicon. Evidence: every launch this week led with economics (0.39 s; tokens-and-dollars; free weights at four scales).
**Counterweight (Andy):** the spread itself is the signal; capability diffuses; the margin lives in silicon and seconds.
**What would change my mind:** a double-digit AA-index jump that also wins live voice — convergence has a hole if someone clears the bar by a mile.
**Landing:** "Latency is the new leaderboard."

## Close

Watch list (0.39-in-the-wild / Step 5 under load / Ascend follow-through) → Discord QR → **"Open weights had its week. Speed answered. See you next Friday."** Back December 11, 4 PM ET. Recap already done once (segment 10) — do not repeat.
