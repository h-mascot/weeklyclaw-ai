# EP41 — Henry’s discussion notes

December 18, 2026. Proposed host copy, not quotations from Henry’s prior posts.
Goal: builders leave with a better delegation decision, not a longer model shopping list.

## s-cold-open · 2 min
“An agent can have a badge, a budget and a model score. None of those tells you whether it fixed the right problem.”
Our running example: a spoken report about stalled invoices, a broken billing connector, a proposed patch and a need for fresh data. Follow identity, worker economics, routing, input quality and evidence. Keep the cold open short; Andy recaps once at the end.

## s-seg-agent · 4 min
Google is shipping organization-shaped agents: email, calendars and identity governance. The builder’s question is not whether to call one a coworker. It is what the account is allowed to do and how to turn it off.
Ask Andy whether a maintenance agent should have a separate identity. Separate read logs / propose change / open PR / deploy. Owning an account improves attribution; it cannot define all those permissions by itself.
Transition: “Which worker do we put behind that identity?”

## s-seg-efficiency · 4 min
Muse and DeepSeek are one economics story, not two model-launch stories. AA’s Dec8 Muse release analysis gives 41 at about eight cents/task and ~1.75× lower cost; the same analysis warns that the knowledge evaluation hallucination rate rose. DeepSeek V4.1 Flash 1214’s release card reports Terminal-Bench 4.1 61.1 versus 39.2 for October, with MIT weights.
These are differently scoped results. Do not claim a worker swap is safe from a general score. Price the completed job: inference + retries + review + recovery. Cheap is valuable when the task is bounded and its outcome is checkable.
AA changed its Intelligence Index on Dec18. Treat these as release snapshots, not today’s v5.1 standings. No expired free-window promotion.
Ask which workload Andy would move first and the rollback signal he would choose.
Transition: “For some calls, the best generation model is no generation model.”

## s-seg-decision · 3.5 min
Gemini Decision2 and open 8B Nemotron Decision show specialization for repeated choices. Attribute Google’s 79 and 120–170ms; AA reports Nemotron at 66 and 98ms under its own setup. Do not rank their speeds as if the test environments matched.
Discuss routing incidents to a worker, deciding escalation, ranking evidence. Use representative labeled cases, including ambiguity and adversarial inputs. Keep permission checks deterministic and independent: the routing output cannot approve its own side effects.
Ask where a text-generation call is doing a small classification job today.
Transition: “Choosing the right route does not help if the input was wrong.”

## s-seg-transcribe · 3 min
Cohere’s open speech release makes local or private deployment more practical: 450M Nano, Apache2, timestamps, auto language and clean/verbatim output. This is an interface story, not a dictation-app roundup.
A timestamp lets the system point back to what it heard. It does not prove the speaker, the intent or permission to restart a service. Keep original evidence, flag uncertain names/numbers and confirm material ambiguity.
Ask what happens when the incident says “don’t restart.” Avoid the unofficial Mac mini throughput claim.
Transition: “So what does ‘verified’ really mean?”

## s-seg-verify · 4 min
OpenAI published a Lean artifact for Beal’s conjecture; MIT’s Andrew Sutherland reports independent checks pass. Use that page as a concrete distinction between a generated artifact and an independently replayable check. The reported 925 modules/176,218 lines passed kernel replay; the page explicitly says the Lean proof differs from the accompanying paper.
Do not turn that into “the whole claim is settled.” The lesson is that verification has a scope. A proof checks a formal statement; a test checks asserted behaviors; an integration check checks a boundary. You still need the specification to match the user’s intended outcome.
Concrete analogy: billing tests may perfectly enforce the wrong rate. Ask what Andy’s equivalent of a kernel check is and what remains outside it.
Transition: “Does that contract change when the agent buys the tool?”

## s-sfo · react and discuss, no video
Andy introduces Latent Space’s Jan Čurn conversation. Published notes describe an agent paying for a Luma scraper and uncertain job cost. Do not narrate the entire source or recite its revenue/payment-protocol tables.
Our question: maintenance agent needs fresh data — build a scraper, rent a maintained one or ask a human? Discuss ownership cost, useful output, source trust and failure behavior.
Our proposed contract: approved providers, maximum spend/results, receipts, bounded retries and duplicate-charge handling. Do not attribute that complete feature list to Apify. Distinguish access credentials from authority to spend.
Land: acquiring a capability is still an action inside a bounded delegation.

## s-hot-take · 3.5 min with Andy
Proposed thesis: “Execution is becoming easier to acquire. Trusted delegation is not.” Explain the contract: identity, scope, budget, evidence, recovery.
Invite Andy’s real counterargument: capability still determines what work is possible, and control overhead must earn its keep. Receipts are necessary evidence, not sufficient proof of a good outcome.
Mind changer: end-to-end agents outperforming explicit workflows on representative tasks, with equal permission control, recovery and better full ownership economics. Avoid absolute predictions that models eliminate all harnesses.
Hand back for the final sponsor and Andy’s one recap. No new closing monologue.
