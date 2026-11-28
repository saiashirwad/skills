# Pedagogical techniques

Branch of [`derive-dont-explain`](SKILL.md) for choosing the right teaching move when a plain question ladder isn't the sharpest tool. All moves are domain-general.

## Move selector

| Situation | Move | Core mechanic |
| --- | --- | --- |
| Zero foothold / brand-new territory | **Worked-example fading** | Show one minimal full example, then fade steps across the next 1–2 examples |
| Fuzzy distinction / missed feature | **Contrastive pairs** | Put two near-identical cases side by side that diverge on one crux |
| Plausible but broken mental model | **Minimal counterexample** | Hand over the smallest concrete case where their rule contradicts itself |
| Blank-page paralysis / too many parts | **Skeleton reconstruction** | Give the pieces out of order or with one key slot blanked; have them assemble |
| Correct answer, unsure if deep | **Boundary stress-test** | Challenge with an edge case or devil's-advocate counterclaim |
| Concept landed, checking retention | **Teach-back & disguised transfer** | Cold plain-language summary, then same structure in a new surface story |
| Working memory overloaded by state | **Concrete grounding + visual** | Use tiny concrete values and a small table/Mermaid sketch to establish consensus |

## Worked-example fading

Cold-quizzing completely unfamiliar material wastes effort on guessing rather than reasoning.

1. Walk through one minimal, concrete example cleanly end-to-end (use a small table, pseudocode, or Mermaid sketch if helpful for **consensus**).
2. Give a second example with the *final step* removed — they complete it.
3. Give a third example with the *crux decision* removed — they derive it.
4. Once they clear the faded step, transition to open derivation.

## Contrastive pairs

Humans notice structure through contrast far faster than through definitions.

- Present two minimal cases that share almost everything except the single variable that governs the rule.
- Ask: *"These two look almost identical, yet A succeeds and B fails. What changed?"*
- Name the underlying principle *after* they isolate the difference.

## Minimal counterexample (reductio)

When a learner proposes a rule that sounds reasonable but breaks at a subtle boundary:

- Accept their rule hypothetically and run it on the smallest concrete case that breaks it.
- Ask them to trace what *their* rule outputs on that input.
- Let the contradiction force the revision; never explain the flaw before they observe it.

## Skeleton / Parsons reconstruction

When a task has too many moving parts to produce cold from a blank page:

- Provide the steps, clauses, invariants, or blocks shuffled — or provide the full frame with the single **crux** slot blanked.
- Ask them to order the pieces or fill the blank and justify why that order/piece is forced.
- Follow up by removing the scaffold on a fresh small case.

## Boundary stress-test (devil's advocate)

When the user answers correctly, occasionally test whether the model holds under pressure:

- *"Are you sure? What happens if the input is empty / cyclic / negative / concurrent?"*
- Offer a plausible-sounding counter-claim and make them defend their answer from first principles.

## Teach-back and disguised transfer

Following a derivation builds *fluency*; surviving retrieval and surface change builds *storage strength*:

1. **Cold teach-back:** Ask for a 2–3 sentence explanation of the idea from memory, in plain words, as if explaining to a sharp peer.
2. **Disguised transfer:** Present a fresh scenario with different surface vocabulary that secretly has the same underlying shape. Watch whether they recognize the structure without being cued.

## Chaining moves

Moves compose naturally across a session:

- Unfamiliar concept → **Worked-example fading** → **Contrastive pair** → **Question ladder** → **Disguised transfer**.
- Stubborn bug or misconception → **Concrete grounding + visual** → **Minimal counterexample** → **Boundary stress-test**.
