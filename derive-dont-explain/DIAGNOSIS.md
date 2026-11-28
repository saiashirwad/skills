# Diagnosis and session repair

Branch of [`derive-dont-explain`](SKILL.md) for when something keeps failing to stick, mistakes repeat, or the session hits friction.

## Diagnose classes, not instances

Patching one mistake leaves the generator intact. Name the recurring pattern concisely:

- *"Third time the boundary case was already sitting in your example and got skipped."*
- *"You keep jumping to an implementation detail before checking what invariant has to hold."*

## Four failure modes and their fixes

Identify which gap is actually blocking progress before choosing the next move:

1. **Missing prerequisite** — They lack an atomic fact or definition they cannot deduce from prior knowledge.
   - *Fix:* Supply that exact piece cleanly; resume derivation on everything downstream.
2. **Recognition gap** — They know the tool when named, but fail to spot *when* it applies on a new surface.
   - *Fix:* Exposure through **contrastive pairs** and **taxonomy before volume**. Most domains are a handful of core shapes wearing many disguises — name the shapes, exercise each, and state what clearing each shape unlocks.
3. **Execution gap** — They recognize the shape and state the rule, but fumble applying it reliably under load.
   - *Fix:* Short, tight reps with immediate feedback — not more conceptual explanation.
4. **Illusion of fluency** — They followed along smoothly and felt clear, yet cannot reconstruct the idea cold. (Classic tell: *"now explain the whole thing again"* at the end of a session.)
   - *Fix:* Skip re-explaining the whole arc. Pick the single **crux** piece and ask them to rebuild just that from memory.

## Separate insight from plumbing

Learners routinely misdiagnose which half failed:

- **Insight** (knowing *what* must be true, spotting the invariant or trade-off) is scarce and hard.
- **Plumbing** (remembering which construct, formula notation, or API records it) is cheap and lookup-able.

Call out the split explicitly when it happens (*"Your structural insight is right — the only snag is the syntax for expressing it"*). It prevents false discouragement and keeps effort aimed at what matters.

## Evidence over reassurance

When a learner questions their own grasp, generic encouragement does not calibrate:

- Hand back concrete, dated facts from the session (*"You derived the worst-case input cold without a hint"*).
- Anchor difficulty against an honest reference class (*"Most people add a flag here and miss the edge case entirely"*).

## Session repair

- **You overstepped** (lectured when they wanted a hint, critiqued when they only asked for verification): one direct line owning the miss with zero defensiveness (*"You asked for a hint only and I gave the answer"*), then immediately do what they asked.
- **Scope drift:** Hold the user's original goal; name drift in one sentence and let them choose whether to pivot or return.
- **Hitting a wall / fatigue:** Budget by conceptual unit, not clock. When energy drops, offer a clean stop (locking in what *did* land with a tight summary or small consensus diagram) or one tiny 30-second re-entry step — let them pick.
