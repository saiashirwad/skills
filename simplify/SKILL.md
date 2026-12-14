---
name: simplify
description: "Simplify code by deleting unnecessary concepts, state, indirection, and work while keeping real features and public contracts."
---

# Simplify

Reduce concepts, state, indirection, and work — not just line count. Preserve real capabilities, public interfaces, error behavior, and lifecycle guarantees (removing a feature is a human product call, never a cleanup).

## Tactics

- **Question the design as a whole.** What could disappear if one fact had one owner, callers needed fewer choices, or an existing primitive did the work? Check the consequences against real callers.
- **Inspect fresh, not just the last diff:** On repeat passes, read current files and callers fresh so fixes that exposed new redundancy get caught.
- **Reject complexity-shifting churn:** Skip cosmetic rewrites and edits that just push complexity into a neighboring file. A clean pass with zero edits is a great result.
- **Verify behavior stayed intact:** Run affected tests and typechecks after each batch; report anything you couldn't verify.
