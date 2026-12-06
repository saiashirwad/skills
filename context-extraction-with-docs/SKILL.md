---
name: context-extraction-with-docs
description: Thoroughly extract context and work through a plan or design in rounds while capturing settled terminology in GLOSSARY.md and key decisions in ADRs.
disable-model-invocation: true
---

# Context Extraction with Docs

Read `~/.agents/skills/context-extraction/SKILL.md` and `~/.agents/skills/domain-modeling/SKILL.md`, and follow both.

Keep the same clear, context-rich, emoji-free style throughout the session:

- When you spot overloaded terms, glossary conflicts, or a mismatch with how the codebase currently works, weave it naturally into the round's questions with a concrete example rather than interrupting mid-thought.
- Update `GLOSSARY.md` as concepts genuinely settle, and offer ADRs sparingly when a decision clears all three bars in `domain-modeling` (hard to reverse, surprising without context, and a real trade-off).
