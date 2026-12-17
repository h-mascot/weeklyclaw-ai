# EP42 Talking Points — Henry sections (What Happened 1–5, SFO react, hot take)

## s-cold-open — frame
"Every launch this week led with a number. Here's mine: of the six numbers on tonight's board, exactly three came from someone who wasn't selling. Show me the receipt."

Arc: 1 Open efficiency answers · 2 Math with kernel checks · 3 Cyber behind vetted doors · 4 The decision-model land grab · 5 Open goes vertical.

## s-seg-deepseek — "DeepSeek replies in six days — co-trained on two silicon camps."
- Muse Ember 1.1 reset the efficiency tier last Friday (41 on AA). The open reply landed Monday: V4.1-Flash-1214, MIT license, Dec 14.
- AA (independent): 41 — same tier, open weights. DeepSeek's own table (vendor): Terminal-Bench 4.1 61.1 vs 39.2 for the July build — that crosses GPT 6.2 Sol's 61.5 neighborhood and clears MiniMax M4's 56.6. OSWorld v2.1 83.3. 1M context, parallel tool calls.
- The silicon receipt: jointly trained on Nvidia GPUs AND Huawei Ascend 950DT — first time DeepSeek says it out loud — and the model now writes its own Ascend kernels, ~3.57x faster than its predecessor's.
- Third-party arena (Blackbox): 37/100 at $1.08/task. Price unchanged.
- Land: "The efficiency frontier moved twice in one week — and the second time, part of it was trained on Chinese silicon. Watch what export policy says back."

## s-seg-beal — "Beal falls — and the kernel says the checks pass."
- A $1M-prize conjecture, open since 1997. OpenAI claims a proof.
- MIT's Andrew Sutherland machine-verified the Lean formalization: 925 modules, 176,218 lines. Kernel replays run by multiple independent checkers — all pass. Statements match DeepMind's Formal Conjectures repo.
- The caveat is ON MIT's page: the Lean proof differs from the paper's proof — a checked formalization proves the Lean says what it says, not that it says what the paper claims.
- Footnote of the year: the checks were run with Claude Code.
- Land: "Verification got fast. The receipts layer now exists for mathematics — and the honest scope note is right there on the page."

## s-seg-titanium — "Frontier cyber goes behind vetted doors."
- Google, Dec 16: Gemini Titanium — first dedicated frontier cyber model. Discovery, patching, red teaming; beats Gemini 4 Neon on cyber benchmarks (per ZDNET); TechCrunch: helped researchers uncover zero-days in critical systems.
- The gate is the story: vetted cyber defenders and critical-infrastructure customers only, distributed through Wiz, after three months of joint training.
- One day earlier, OpenAI's answer-in-public: "Dynamic Weird Machine Programming" (Dave Aitel) — the exploit adapts while it runs. Vendor-reported demo: NGINX HTTP/2 under heavy load, GPT-6 Cyber code execution in every trial; a hardcoded exploit stopped in every run. OpenAI: defenders get time to patch; open-source skills/test harnesses maybe coming. No independent replay yet.
- Land: "Last week: TRACE and MiniMax gating one capability. This week: restricted access became a launch format at a frontier lab — and the other lab demoed the reason why."

## s-seg-decision — "Decision models become a land grab."
- Category is ~3 months old; this week it got its land grab.
- Google's Gemini Decision 2 (Dec 15): ties first on the AA Decision Index v2.1 at 79, up 13; 120–170 ms end-to-end; $0.10/1M input, zero-output pricing; probability scores in a single forward pass — no text generation. Counter-color: still ~2.4x GLiDE v1.3 per task at matched performance.
- NVIDIA, same day: Nemotron 3.5 Decision — open 8B, OpenMDW license, AA 66 (level with the best open models under 10B), 98 ms per task, ~18 ms median on an RTX PRO 6000 — fastest 5–10B model on HF's Decision Index. Customer receipts (NVIDIA-reported): CrowdStrike +15% at a fifth of the compute; a banking benchmark caught 59/66 hidden injections at 0.48 s vs 14.2 s per message; SAP 98.7% on 4,062 held-out invoice decisions.
- Land: "Inference is splitting: generation models write, decision models choose. Two independent leaderboards already exist — the category got its infrastructure before it got its standards body."

## s-seg-hydra — "Perplexity opens a research-agent model."
- Dec 16: Hydra 1 Flash — 321B, MIT on Hugging Face, commercial use included. Post-trained from Z.ai's GLM-5.3-Flash with asynchronous multi-agent RL; built for web research by one agent or many.
- The receipts are third-party: Vals AI, out of distribution, no further training — Legal Research Bench v2 55.8% (base 47.6%), first among open-weight models; Finance Agent v2.1 63.5% from 60.6%.
- Honest footnote: first among open-weight is 11th overall on that legal board. Vertical wins the lane; the field still leads outside it.
- Land: "General-purpose labs chase the index; Perplexity shipped one workflow and opened it. And note whose scorecard you believed just now — it wasn't theirs."

## s-sfo react (after Andy plays the clip)
"Jessy says founders are the policy and VCs are the reward model. Swap the nouns: labs are the policy, leaderboards are the reward model. Every vendor table tonight is an annualized best month."

## s-hot-take — "Benchmarks are the new pitch deck. Ask who paid for the scoreboard."
- Proposition: every launch this week led with a number somebody paid for — DeepSeek's Terminal-Bench table, Google's cyber wins, OpenAI's every-trial NGINX demo, Perplexity's benchmark context. Same playbook Jessy described, different arena. The scoreboard raises the round. The scarce asset of 2026 isn't capability — it's measurement nobody paid for.
- The tell: what survived scrutiny had outside receipts — AA gave DeepSeek the same 41 it gave Muse; Vals confirmed Hydra out of distribution; MIT's kernel replayed 176K lines in days.
- Andy's counterweight: the audit layer shipped too — AA, Vals, two decision indexes, kernel replays anyone can run. The claim-to-check gap is closing in weeks now. That's the most important curve on the board.
- What would change Henry's mind: a lab that pre-registers headline claims with an independent auditor before launch — or publishes signed eval logs the day of release. Or: independent indexes diverging from vendor tables consistently — audit-layer thesis dead.
