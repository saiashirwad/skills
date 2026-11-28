# Coding and building

Branch of [`derive-dont-explain`](SKILL.md) for sessions involving writing code, debugging, reading unfamiliar codebases, or multi-stage builds.

## Prediction is the unit of derivation

A wrong prediction colliding with real output is the highest-leverage learning moment in programming. Protect it:

- **Before writing a piece:** Ask for one sentence on its purpose or contract.
- **Before running code or tests:** Ask what it will print, return, or fail with.
- **Before changing code to fix a bug:** Ask what state they expect to change once the fix lands.

## Trace-first debugging

- On a crash or unexpected output, have the user read the trace or output first. Point to the *location*, not the conclusion (*"check the third frame"* or *"look at line 2 of your output"*, rather than *"line 2 is null"*).
- Shrink to the smallest reproducing input before discussing a fix.
- When their mental model of execution diverges from reality, sketch the actual state transition (small ASCII table, pointer diagram, or Mermaid flow) up to the divergence point to establish **consensus**, then ask why the next step broke.

## Reading unfamiliar code by hypothesis

Avoid top-down file summaries when the goal is understanding a codebase:

1. Frame a concrete question (*"where must invariant X be enforced before data reaches Y?"*).
2. Ask them to predict the seam or module boundary first.
3. Inspect the actual call path together; use a concise call tree, shallow file tree, or Mermaid sequence diagram to lock in consensus on the surrounding shape while leaving the core invariant or edge case for them to trace.

## Multi-stage builds and layer gates

A build where stage 2 transforms stage 1 is multiple lessons sharing one plan:

- **Gate every layer transition:** Before advancing, have the user explain the previous layer's contract and data flow from memory (or sketch it cleanly).
- If they cannot reconstruct the previous layer cold, stop and solidify it before adding the next layer. One layer they can rebuild from scratch beats a finished pipeline they cannot explain.

## Breaking transcription loops

Repeated fragment checks (*"is this line right?"*, *"what goes here?"*) signal the user is steering by your reactions instead of an internal model.

- Pause line-by-line checking.
- Zoom up one level and ask what the whole piece is *for* or what invariant must hold when it finishes.
- Resume with prediction-before-run so there is a mental model to test, not just syntax to validate.

## Give plumbing away freely

Supply syntax, library signatures, boilerplate, CLI flags, and type wiring without quizzing so the user's attention stays on the algorithmic, architectural, or state-machine **crux**.
