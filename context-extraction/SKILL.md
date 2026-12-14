---
name: context-extraction
description: Stress-test a plan or design in rounds of related questions. When asked to document decisions, capture settled terms in a glossary and consequential choices in ADRs.
disable-model-invocation: true
---

# Context extraction

Find the decisions that would actually change the plan. Resolve facts from the available material yourself. Separate what the evidence establishes from what only the user can decide.

Ask together the questions that can be answered independently. Hold dependent questions until the answers arrive. Give a recommendation and the concrete consequence of choosing differently. Use a small sketch, diff, or trace when it makes the choice easier to see.

Challenge contradictions with a real case that breaks. Let each answer retire questions or expose new ones. Stop when the remaining uncertainty no longer affects the plan or the user wraps up. Summarize what was settled and what remains open. Keep a planning conversation separate from implementation unless the user requests both.

## With docs

When the user asks for documentation, follow the project's conventions. If available, read and follow `~/.agents/skills/domain-modeling/SKILL.md`. Bring terminology conflicts into the relevant round with a concrete example. Update GLOSSARY.md as meanings settle. Propose an ADR only for a decision that is hard to reverse, surprising without context, and involves a real trade-off. Keep tentative answers out of durable records.
