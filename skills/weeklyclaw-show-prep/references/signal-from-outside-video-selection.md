# Signal From Outside — video selection and talk-track build

Authoritative reference for the weekly anchor-video selection pass. Rules live
in SKILL.md § "Signal From Outside — weekly video selection contract"; this file
carries the verified tooling, format history, and worked examples.

## Verified tooling (2026-09-13 EP30 run)

Two-step channel sweep. yt-dlp `--flat-playlist` does NOT populate
`upload_date`/`view_count` (they print `NA`), so `--dateafter` silently no-ops
in flat mode. Do not try to filter in the flat pass.

1. Flat sweep for a raw shortlist (run from a residential-IP host with current
yt-dlp; datacenter network paths can be blocked for YouTube):
   `yt-dlp --flat-playlist --print "%(id)s|%(channel)s|%(title)s" "https://www.youtube.com/@<handle>/videos"`
2. Full metadata pass on the shortlisted video IDs — dates, durations, views
   are real here:
   `yt-dlp --skip-download --no-warnings --print "%(id)s|%(channel)s|%(upload_date)s|%(duration)s|%(view_count)s|%(title)s" URL...`
3. Per-video extras for the pick: `--print "%(description)s"` (descriptions
   often carry chapters — chapters map almost 1:1 to cue beats) and
   `--print "%(thumbnail)s|%(duration_string)s" for the poster still.

Transcripts (local, seconds per video):
`python3 fetch_transcript.py <video_id> --timestamps --text-only`
Timestamped auto-caption lines are the cue source — verify each chosen cue
against the transcript text and mark them "spot-check before air" in the
agenda (auto-captions drift a few seconds).

Channel-handle traps seen live: @AnthropicAI, @TheNeuron, @LatentSpacePodcast
returned 404 / "no videos tab" — handles differ from display names (Theo is
@t3dotgg). On a 404, find the real handle from the channel page; don't conclude
the channel published nothing.

## Format history (what has actually aired)

- **EP27** — cue-based: GitHub OpenClaw maintainers interview (46m). Takeaways
  generalized to all agentic builders, not project news.
- **EP28** — cue-based: The Neuron Fable 5.1 live test (60m). Five transcript-
  derived cues + explicit cut order.
- **EP29** — demo-beat: Gander official demo, 30s local mp4 trim, 3-beat manual
  sequence + on-air contradiction read. Demo-artifact style, no cues.
- **EP30** — cue-based: YC Paper Club "Why The Harness Matters More Than The
  Model" (60:11, 288K views in 6 days). See worked example below.

Cue-based and demo-beat are both valid; pick per candidate. Demo-beat needs a
trimmable primary-source artifact; cue-based needs transcript-verified beats.

## EP30 worked example (2026-09-13)

Window-since-EP29 (2026-09-11 20:00 UTC) yielded only two sub-3-minute OpenAI
launchers → expanded to 14 days per rule, stated in the intake file. Selected:
YC Paper Club harness deep-dive (thesis alignment total: same weights 30% → 95%
ARC-AGI across harness one vs two, NVIDIA entry at 100; YC's 50-agent fleet
beat = generalized OpenClaw scar tissue). Bench with reasons landed in
`episodes/30/daily-topic-list.md`; talk track delivered as agenda-verbatim
prose (Andy open why-picked → 4 cue beats with react lines → handoff cue).
Dispositions that travel: launchers → news grid; multi-hour interviews
(DHH/Lex #501) → news-card mention at most; day-old videos → bench until
engagement settles.

## Host override of the pick (host supplies only a video, no script)

Verified on EP34 (2026-10-15): Andy posted just a title + YouTube URL in the
host topic ("I'm going to present on this video for signal-from-outside").
This is a pick override, not a talk-track replacement — no host prose exists
yet, so the agent writes the talk track. Procedure that worked:

1. Treat as a normal edit (per the selection contract); bench the intake pick
   with a one-line reason, do not delete it. Note the override in the intake
   file and `sources/signal-from-outside.md` (provenance: who, when, what it
   supersedes).
2. Verify metadata at source. Local route that works without yt-dlp:
   fetch the watch page with urllib (UA + Accept-Language headers), regex
   `ytInitialPlayerResponse\s*=\s*({.+?});`, read `videoDetails` (title,
   author, lengthSeconds, viewCount, thumbnail) and `microformat
   .playerMicroformatRenderer.publishDate`. Then pull the transcript with
   `fetch_transcript.py` and derive cue beats from timestamped lines.
3. Classify format and freshness: 58:40 interview → cue-based; 13 days old at
   air = inside the 14-day expansion rule (state window context in the intake
   file, not on air).
4. Save the poster directly: `curl` the maxresdefault URL, verify with PIL,
   sha256 it, store under `assets/images/` with an episode-suffixed name
   (`sfo-poster-34.jpg`) so it cannot collide with the benched pick's poster.
5. Write the talk track in the PRESENTING host's voice (why-picked open, cue
   beats with react lines, handoff cue), agenda-verbatim.
6. Full replacement closure per `references/host-supplied-talk-track-replacement.md`
   — every rev surface, state.json, media-manifest.json, runlog.

## Surface drift + model volatility

- The intake cron `weeklyclaw-daily-program-intelligence` carries its own copy
  of the video rules. If selection criteria change, update the cron prompt too
  or the surfaces drift.
- Model routing is volatile — re-check the live job configuration before citing a
  model as current.
