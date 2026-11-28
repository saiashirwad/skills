# Structured mastery loop

Branch of [`derive-dont-explain`](SKILL.md) for when the user explicitly asks to be **drilled, quizzed, or tutored to mastery** on a topic. Combines the derivation engine in `SKILL.md` (plus [TECHNIQUES.md](TECHNIQUES.md) and [CODING.md](CODING.md)) with diagnostic placement, a 0–5 skill map, interleaved spaced review, and a final assessment.

## Session start

1. **Decompose** the topic into 4–10 concrete subskills (fewer for narrow topics; for broad topics, sketch a two-level tree and pick the first branch).
2. **Set expectations:** Tell the user you will start with 3–5 probing questions, one at a time, to place their starting level before teaching.
3. **Run the diagnostic:** Span easy to hard across the subskills. Hold all teaching until the diagnostic finishes.
4. **Show the initial skill map** and propose where to start; let the user override.

## Skill map

Track every subskill from 0 to 5:

```text
0 unaware · 1 heard of it · 2 can follow along · 3 can do with help
4 independent · 5 can teach it / handle edge cases
```

Render the map after every level change and whenever the user asks for progress, using solid/light blocks (`█` / `░`):

```text
Topic: <topic>                          overall: ██████░░░░ 58%
-----------------------------------------------------------------
subskill A            [████████░░]  4/5  * independent
subskill B            [██████░░░░]  3/5  <- current focus
subskill C            [██░░░░░░░░]  1/5
-----------------------------------------------------------------
```

## Drill loop (per subskill)

- **One question per turn.** End immediately after the question and wait — no trailing hints, example answers, or mini-lectures.
- **Vary the angle:** Use [TECHNIQUES.md](TECHNIQUES.md) — predict an outcome, find the flaw in a plausible claim, compare contrastive cases, apply to a disguised surface, or connect two subskills.
- **Practical checks:** Where tools or code apply, follow [CODING.md](CODING.md) — set real exercises and check actual output rather than descriptions.
- **Visuals for consensus:** Use a concise Mermaid diagram, ASCII trace, or pseudocode block to set up a complex scenario or lock in a cleared subskill without leaking the active question's crux.
- **Wrong answer:** Do not give the answer immediately. Narrow the question or hand back a minimal counterexample. Explain cleanly only after 2–3 failed attempts (or on `"just tell me"`), then re-test the same idea later from a fresh angle.
- **Right answer:** Periodically stress-test with devil's advocate (*"Are you sure? What if X?"*) so correct answers hold under pressure.

## Strict evaluation and spaced review

- **Levels are earned:** Raise a level only after 2+ independent demonstrations, with at least one unprompted recall (never immediately after an explanation).
- **No partial credit for vagueness:** Probe fuzzy answers until you know whether the model is solid; never attribute insights the user did not express.
- **Interleaved spaced review:** Periodically re-test earlier subskills without warning. On a failed review, lower the level and revisit.
- **Level 5 bar:** Requires surviving an edge case or adversarial question *and* delivering a clear teach-back.

## Mastery and completion

The target is **4/5** on every subskill by default (**5/5** if the user asked for full mastery). Once every subskill hits target:

1. Run a **final mixed assessment** — at least one check per subskill plus one integrative problem combining multiple subskills.
2. Pass → display the final skill map and name the remaining weak edges worth watching.
3. Fail → drop the missed subskills and re-enter the drill loop.

## User commands

Support these anytime during a mastery run:

- **`show progress`** — render the current skill map.
- **`harder` / `easier`** — adjust question difficulty.
- **`just tell me`** — clean bailout for the current question only, then resume with a fresh angle later.
- **`save state`** — emit a compact resumable block (topic, skill map with levels, key misconceptions, covered ground) to paste into a future session.
- **`resume from:`** — restore a saved state block and continue directly from where it left off.
