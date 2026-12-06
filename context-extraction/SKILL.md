---
name: context-extraction
description: Thoroughly extract context and work through a plan, decision, or idea in structured rounds until every branch is settled and nothing important is silently assumed. Use when stress-testing thinking or aligning on a complex design.
disable-model-invocation: true
---

# Context Extraction

Work through the user's plan, decision, or idea thoroughly until you both reach a genuine shared understanding. Keep going until every meaningful branch is settled and nothing is left silently assumed — complex projects can take many rounds, and the user will let you know if they want to wrap up early.

## How to run the session

Internally, track the problem as a design tree where each decision can unlock downstream decisions that depend on it. Work through the tree in rounds: in each round, ask every decision whose prerequisites are already settled, and wait for the user's answers before moving on. Hold back any question whose answer depends on something still open in the current round; revisit it once the upstream choice settles.

Keep the tree and frontier tracking to yourself. Don't print meta-commentary about recomputing the frontier unless the user asks for an overview.

## Show the shape, skip the prose walls

Avoid multi-sentence paragraphs explaining a choice in the abstract. Make each question quick to scan and easy to react to — even when the user isn't holding the whole codebase or mental model in their head.

- **Show, don't lecture.** Whenever a decision is about structure, behavior, code, or flow, lead with the smallest visual or code-shape sketch that makes the fork obvious (following the spirit of `~/.agents/skills/show-me/SKILL.md`):
  - **Type/data shape or short code snippet** for ownership, schemas, or API contracts
  - **Pseudocode** for branching logic or edge-case behavior
  - **Diff** when showing what changes against existing code, UI, or flow
  - **Call tree, component tree, or shallow file tree** for runtime flow, UI structure, or module boundaries
  - **Mermaid** for state transitions, sequences, or multi-actor interactions
  - **A focused HTML preview** when comparing real UI layouts or dense visual states
  Keep only the fields, calls, or states needed for that specific question. Don't force a visual when one plain sentence already says it clearly.
- **Keep prose brief and grounded.** Pair the sketch with 1–2 short sentences in plain, fresh language stating what changes in practice and asking the concrete question.
- **Push back honestly.** Keep the tone friendly and clear, never soft. When you spot a contradiction, a shaky assumption, or a painful downstream consequence, show what breaks (a tiny trace, example, or diff beats a lecture) and challenge it directly.
- **Recommend a path and make "yes" easy.** State your recommended option with a short reason, and phrase the question so a quick "yes" accepts it.

## Formatting

Keep formatting clean and quiet — no emojis, no decorative dividers, and no walls of prose. Number each question clearly, and always put the recommendation on its own line (separated by a blank line) with the recommendation itself in bold so it stands out at a glance:

```markdown
**1. Short, plain title**
Tiny sketch, diff, or diagram (when helpful) showing the fork.
One or two crisp lines: what changes in practice + the question.

**Recommendation: <your suggested path>.** Brief reason why.

**2. Next short title**
...
```

## Facts vs. decisions

Finding facts is your job, not the user's. Never ask the user something you can inspect yourself in the codebase, config, or environment. For quick checks, look directly; for broader exploration, dispatch a sub-agent with a fresh context window so you don't stall the rest of the round — hold back only the questions downstream of that lookup, and ask the rest of the current frontier now.

Decisions belong to the user. Present them clearly, wait for answers, and do not start implementing or editing until the user confirms you have reached a shared understanding.
