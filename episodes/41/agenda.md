# Weekly Claw #41 — Delegate the work. Keep the receipts.

Friday, December 18, 2026 · 4:00 PM ET · 34.5-minute target · hard stop 45.
Replaces the skipped December 11 episode 41. Draws selectively from the original 41 and premature 42 drafts, covering December 7–18. This is not episode 42 and not a ten-story catch-up.

## Format and roles
- Audience: builders using AI agents to build and maintain systems, agentic or otherwise.
- Andy welcomes, reads sponsors, introduces the outside discussion, counters the hot take and gives the only recap.
- Henry frames the show and leads all five news discussions. New argument wording is proposed host copy, not a quotation attributed to Henry.
- External videos are reading/discussion references. No playback, clip cue, screen-share detour or video handoff. Play each sponsor spot manually on its own slide.
- Sponsor order follows the actual episode number: Heritage Telecom first; The Herald Labs last. No skipped-week rotation.

## 1 · s-title — Welcome · Andy · 1 minute · 00:00–01:00
- Say: “We skipped last week, so this is episode 41. We’ve pulled the strongest material from two weeks into one builder-focused show.”
- Frame: “What can you delegate now, and what evidence do you need before trusting the result?”
- Promise five stories, one outside discussion, one practical experiment. Welcome both sponsors.
- Handoff: “Henry, where does the new stack actually change our work?”

## 2 · s-cold-open — The delegation stack · Henry · 2 minutes · 01:00–03:00
- Open: “An agent can have an email address, a cheap worker model and a tool budget. None of that tells you whether it fixed the right problem.”
- Use one running example: a spoken report about stalled invoices leads a maintenance agent to a failing billing connector, a proposed patch and a need for fresh external data.
- Map tonight’s arc: identity → worker economics → routing → speech input → evidence.
- Do not read out five detailed headline summaries here. Reserve the single recap for Andy at the close.

## 3 · s-sponsor-heritage — Heritage Telecom · Andy · 1.5 minutes · 03:00–04:30
- Play the 15-second Heritage Telecom spot about backup connectivity. Direct viewers to heritagetel.com.

## 4 · s-seg-agent — An identity is not a permission slip · Henry · 4 minutes · 04:30–08:30
- What happened: Google’s December 9 Workspace agent/minis announcement includes managed identities, email/calendars and Cloud Identity/Microsoft Entra ID governance.
- Why builders care: a separate identity enables attribution and revocation. It does not grant blanket authority to change systems.
- Ask Andy: “Would you give your maintenance agent its own account, or keep letting it borrow yours?”
- Concrete distinction: reading logs, drafting a patch, opening a PR and deploying the patch are different permissions.
- Land: connect identity to scoped authority and a revocation path.
- Transition: “Now that it has a badge, what worker do you put behind it?”

## 5 · s-seg-efficiency — Cheaper workers, not cheaper mistakes · Henry · 4 minutes · 08:30–12:30
- Combine original 41’s Muse story with draft 42’s DeepSeek story; do not give each a separate model-tour segment.
- AA December 8 release analysis: Muse Ember 1.1 scored 41 and about $0.08/task, ~1.75× cheaper than its predecessor. It also had a higher hallucination rate on AA’s knowledge evaluation. That caveat is part of the story.
- DeepSeek V4.1 Flash 1214 December 14 model card: open weights, MIT; vendor Terminal-Bench 4.1 61.1 versus 39.2 for the October predecessor. Those figures are not a Weekly Claw reproduction.
- Ask: “Which repeated task would you move to the cheaper worker first, and what would make you move it back?”
- Answer in workflow terms: completed-job cost includes retries, human review, recovery and failure rate. Do not equate same index score with interchangeable agents.
- Date warning: AA published an Index v5.1 update December 18. Old release figures are historical snapshots, not current rankings or directly comparable to the new version. The expired Muse free window is not a current offer.
- Transition: “Some expensive calls should not be generation calls at all.”

## 6 · s-seg-decision — A router is not an authorizer · Henry · 3.5 minutes · 12:30–16:00
- Google reports Gemini Decision 2 at AA Decision Index 79 and 120–170 ms latency. AA December 15 analysis gives open 8B Nemotron 3.5 Decision 66 and 98 ms/task.
- Attribute each number; the latency setups are different. Do not imply a controlled head-to-head speed test or that open weights guarantee low deployment cost.
- Builder uses: ticket classification, worker selection, evidence ranking, escalation. Evaluate on labeled examples and failure costs from your workflow.
- Ask: “Where are you paying a text model to make a repeated small choice?”
- Land: probabilistic routing cannot replace a hard permission boundary. Uncertain or unfamiliar cases need an escalation route.
- Transition: “And a perfect router cannot repair an incident report it misheard.”

## 7 · s-seg-transcribe — Better ears need an evidence trail · Henry · 3 minutes · 16:00–19:00
- Cohere December 7 release: Transcribe 2 and 450M Nano; Apache-2.0; word timestamps, language detection, verbatim/clean modes.
- Translate to the running example: audio → timestamped transcript → structured incident → proposed action.
- Ask: “What if it hears ‘restart’ where you said ‘don’t restart’?”
- Keep source spans for numbers, names and hostnames; confirm consequential ambiguity. Transcription is not speaker identification, correct intent or action authority.
- Cut the unofficial Mac mini speed anecdote. No universal accuracy claim from a headline WER score.
- Transition: “This is the same problem as generated code: which part did we actually check?”

## 8 · s-seg-verify — Checks pass is a scoped claim · Henry · 4 minutes · 19:00–23:00
- OpenAI published a Lean artifact for Beal’s conjecture. MIT’s Andrew Sutherland reports successful independent kernel replays (the combined Beal/Fermat build is 925 modules / 176,218 lines), and explicitly says the Lean proof differs from the paper’s proof.
- Keep the story on verification; do not announce an unqualified resolution or independent acceptance of every mathematical claim.
- Ask: “What is your system’s equivalent of a kernel check — and what would it still not prove?”
- Builder translation: write the intended behavior, independently check the artifact and inspect the integration boundary. Tests for the wrong billing rule can pass while the customer gets the wrong invoice.
- Neither a benchmark nor a proof of one formal statement proves a deployed user workflow.
- Transition: “What if the artifact is a tool the agent bought rather than code it wrote?”

## 9 · s-sfo — Should your agent buy the integration? · Andy → Henry · 4 minutes · 23:00–27:00
- Discussion reference: Latent Space, swyx × Jan Čurn, “The State of Agentic Commerce,” December 8. Published show notes describe an agent paying for a Luma scraper and unknown job cost. Discuss it; do not play the video.
- Andy setup, ~30 seconds: “We use agents to build and maintain systems. What happens when they can buy the tools and data they need instead of building every connector?”
- Henry, ~60 seconds: the interesting boundary is build vs rent, not consumer shopping or the founder’s revenue story.
- Andy/ Henry, ~2 minutes: the agent fixing our connector needs fresh data. Choose build, buy or ask; name the decision criterion. Consider maintenance burden, data provenance, reliability and total job cost.
- Builder proposal, not a claimed Apify feature list: allowlisted provider, bounded results/spend, receipts, timeout/retry behavior and duplicate-charge protection. API credentials do not themselves authorize purchases.
- Land, ~30 seconds: “Let it acquire a capability only inside a contract you can explain and revoke.”
- Source: https://latent.space/p/apify . The original video is in the source notes; no timestamp is an on-air cue.

## 10 · s-hot-take — Trusted delegation is the scarce resource · Henry + Andy · 3.5 minutes · 27:00–30:30
- Proposed Henry thesis: execution is getting easier to buy; durable value moves toward the contract around it — identity, scope, budget, evidence and recovery.
- Andy counter: capability still sets the ceiling. A correct-looking receipt for a wrong patch is not success. Measure outcomes and controls together.
- Disagreement to explore: how much workflow logic should live in a replaceable model, and how much must remain explicit in the system?
- Mind changer: a representative workload where end-to-end agents deliver better verified outcomes, equal controls and lower total ownership cost than the explicit workflow. Conversely, a control layer that costs more than the failure it prevents needs pruning.
- Do not put these new words in Henry’s mouth as a previously published opinion.

## 11 · s-sponsor-herald — The Herald Labs · Andy · 1.5 minutes · 30:30–32:00
- Existing sponsor spot/read; heraldlab.si. Keep media unchanged.

## 12 · s-watch — One experiment + THE recap · Andy · 2.5 minutes · 32:00–34:30
- Experiment: choose one maintenance workflow; write its permission boundary; compare workers on completed jobs; add one independent check and an action receipt; test failure and revocation.
- Brief watchlist, not new stories: whether restricted cyber models become usable defensive workflows; whether specialist research-model gains transfer to your own corpus.
- Give the only recap: identity, economics, routing, speech and verification. Same running example, not another headline tour.
- Close: “Delegate the work. Keep the receipts.” Invite builders to share the workflow they would trust next: weeklyclaw.ai/discord.
- Do not promise a December 25 show or another unconfirmed date. The next airdate is not confirmed by this edit.

## 13 · s-sources — Reading list / QR · leave-up · no extra timed segment
- Links remain available for viewers. Release-date measurements are not current leaderboard claims. No benchmark was rerun by Weekly Claw.

## Producer pacing and fallback
- Checkpoints: news begins 04:30; third story 12:30; outside discussion 23:00; hot take 27:00; closing recap 32:00.
- If two minutes late: one question per story, trim outside discussion to 3 minutes and hot take to 2.5. Preserve both sponsors, source caveats and Andy’s close.
- If badly late: cut decision-model numerical comparisons, keep its practical routing point; do not compensate by rushing the verification caveat.
- Local entry points: deck.html, agenda/index.html, host-cheat-sheet/index.html. Arrows/space, dots, Home/End, touch and F fullscreen retained. No outside-source video playback.
- Status: reviewable local revision. Not pushed, deployed, published or accepted by hosts.
