# Weekly Claw #40 — Henry Section (rev4 · UNVALIDATED)

Henry-led segments: cold open, all five "What Happened This Week" stories, hot take, close. Sources inline; every number carries its attribution class (AA-measured / vendor-published / announcement-grade).

## The frame (cold open)

This week ran two races. Race one: open weights shipping a new generation — Alibaba's Qwen4-35B-A3B (35B/3B active, 1M context, Apache-2.0, day-0 llama.cpp and vLLM) and MiniMax's M4 announcement (2.74T/66B, 1M context, open weights promised within weeks, built for Huawei Ascend and T-Head silicon). Race two: the closed labs competing on seconds and dollars — Google at 0.39 s to first audio, StepFun at 53% fewer tokens for a doubled index score, OpenAI putting a four-network wallet behind agent checkout. The episode thesis: **the moat moved from weights to watts.**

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

## Story 4 — Qwen4-35B-A3B (3.5 min)

**Facts (HF model card + vLLM day-0 post, released Dec 4, Apache-2.0):**
- First open model of the Qwen4 generation; multimodal (vision encoder + LM), MoE: 35B total / 3B active, 256 experts (8 routed + 1 shared), + 20B n-gram embedding, + 2B MTP.
- Hybrid attention — Gated DeltaNet (linear) + Qwen Sparse Attention; native 1M context.
- Day-0: Transformers, vLLM, SGLang, llama.cpp, MLX; BF16 / FP8 / GGUF checkpoints.
- vLLM day-0 (vLLM team-published): 514 tok/s single-stream FP8 on one B300; full 1M context on a single GPU.
- Vendor chart (Alibaba's Frontier List comparison): wins AutomationBench-AA 57.9 vs 55.9, DeepSWE v1.1 61.8 vs 58.7, HealthBench Professional 47.4 vs 34.8 (vs Qwen3.8-Flash-Next); ties Chartography 27.8; trails on Terminal Bench 4.1 (21.2 vs 24.2), FrontierCode-AA 2.0 (16.1 vs 27.1), AA-Briefcase Elo (1486 vs 1567), APEX Agents v1.1 (59.0 vs 61.0).

**Henry's beats:** ten-times-smaller frame → million-context-on-one-GPU → they published their own losses.
**Landing:** "Qwen4 is the generation that ships. This is the one that runs."
**Mandatory label:** "Vendor-published chart — Alibaba's own comparison."

## Story 5 — MiniMax M4 (3.5 min)

**Facts (minimax.io announcement + GitHub repo + technical report, Dec 3):**
- 2.74T total / 66B active; natively multimodal MoE; 1M context. MiniMax's claim: "the most intelligent model we have ever trained."
- MSA2 (MiniMax Sparse Attention 2) + MFlashKV: runtime KV cache offloaded to SSD, easing HBM limits without compromising latency.
- Trained on Huawei Ascend 950DT and T-Head Zhenwu clusters; claim: on 950DT, higher throughput and lower latency than many smaller open-weight models on GB300.
- Weights NOT yet released — repo: "We will release the weights soon"; blog: open weights in the coming weeks after safety evals. API + coding subscription plans today.

**Henry's beats:** biggest-number-of-the-week → KV-on-SSD engineering → hold-them-to-the-date.
**Landing:** "M4 isn't a model yet. It's a promise with a date."
**Mandatory label:** "Announcement-grade — weights not yet released; no independent benchmarks."

## Hot take — "Latency is the new leaderboard" (3.5 min)

**Proposition:** When intelligence converges, the moat moves from weights to watts — seconds, cost-per-task, distribution, silicon. Evidence: every launch this week led with economics (0.39 s; tokens-and-dollars; a production Qwen4 at 35B).
**Counterweight (Andy):** the pace is the signal — a production Qwen4 and a 2.74T promise in the same week; the margin lives in silicon and seconds.
**What would change my mind:** a double-digit AA-index jump that also wins live voice — convergence has a hole if someone clears the bar by a mile.
**Landing:** "Latency is the new leaderboard."

## Close

Watch list (0.39-in-the-wild / Step 5 under load / M4's weights clock) → Discord QR → **"Open weights had its week. Speed answered. See you next Friday."** Back December 11, 4 PM ET. Recap already done once (segment 10) — do not repeat.
