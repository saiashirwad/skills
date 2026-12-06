---
name: clean-slate-api
description: Audit a library's exported API surface for sunk-cost designs under a zero-caller assumption, starting from the core package.
disable-model-invocation: true
---

# Clean-Slate API

Audit a library's public **surface** for **sunk costs**: exported paradigms, primitives, and modules surviving because they were built first, received the most polish, or already wire into internals.

Operate under three standing premises:

- **Zero-caller:** Assume zero external callers and zero backwards-compatibility cost. Every export, flagship paradigm, and prior ADR is provisional; only the library's core goals must survive.
- **Ceiling comparison:** Judge every paradigm by its design **ceiling** at equal investment—what the alternative looks like when given the same first-class ergonomics, types, and polish the incumbent already has.
- **Core-first:** Audit the core package completely before companion packages or secondary modules, because core sunk costs drive downstream **cascades**.

## Process

### 1. Scope and goals

If the user named a package or area, scope to it; otherwise pick the core package first.

Extract the library's 3–5 **core goals**—what a caller is actually trying to accomplish—from the README, examples, tests, or user prompt. Phrase each goal purely as a caller outcome, independent of current API mechanisms.

_Done when:_ target package is scoped and every core goal is stated without naming current exports or paradigms.

### 2. Inventory the surface (before internals)

Read only the package's public **surface**: `package.json` `exports` and entry points, public barrel files, exported types, README examples, and representative caller code. Hold off on implementation files so existing effort never anchors judgment.

List every public entry point, flagship paradigm, and export group by role.

_Done when:_ every public export group and entry point in scope is accounted for.

### 3. Write zero-caller dream code

For each core goal from Step 1, write a concrete caller snippet—the simplest, most ergonomic, most composable API you would want to use if this library did not exist yet. Retain a current paradigm only if it genuinely wins on **ceiling**.

_Done when:_ every core goal has a grounded, clean-slate caller snippet.

### 4. Sunk-cost sweep

Diff the **surface** inventory (Step 2) against the dream code (Step 3). Examine every flagship paradigm and export group through these lenses:

- **Ceiling gap:** Incumbent looks superior only because it received the polish while the alternative was bolted on or left half-baked.
- **Half-committed duals:** Two overlapping APIs for one job, multiplying concepts and type surface instead of committing to the stronger one.
- **Cascades:** Secondary exports, options, wrappers, adapters, or companion modules that exist solely to patch or bridge a core sunk cost.
- **Implementation leakage:** Internal wiring, registries, contexts, or lifecycle hooks exposed publicly because of how the internals happened to be built.
- **Composability drag:** Rigid, monolithic, or magic abstractions blocking clean composition of smaller, sharper primitives.
- **Premature generalization:** Generics, plugin layers, or indirection built for hypothetical flexibility that tax the 90% case.

Inspect internal files *only now*, where needed to confirm whether a suspect export hides genuine domain complexity or is pure sunk-cost wiring, and to trace downstream **cascades** across sibling exports and packages.

_Done when:_ every flagship paradigm and export group from Step 2 has an explicit verdict (earns its keep on ceiling vs. flagged as sunk cost).

### 5. Present findings in chat

Output directly in chat, ranked by leverage (paradigm-level shifts first, export-level cuts second). Focus on structural sunk costs; skip minor naming or style nits unless they expose a conceptual split.

For each finding, show:

- **Current surface:** exact exports or paradigm involved.
- **Hidden assumption:** the silent constraint or polish bias keeping it alive.
- **Clean-slate alternative:** concrete before/after caller snippet demonstrating the **ceiling**.
- **Cascade:** every downstream export, option, or companion module that disappears or shrinks with this change.

Close with a **Top bet**—the single highest-leverage break to take first and why—then ask which findings the user wants to pursue, drill into, or turn into issues.

### 6. Follow-through (after the user picks)

- To stress-test trade-offs and edge cases on a chosen direction, read `~/.agents/skills/grilling/SKILL.md` and follow it.
- To explore radically different replacement interfaces for a chosen area, read `~/.agents/skills/codebase-design/SKILL.md` and follow its `DESIGN-IT-TWICE.md` parallel sub-agent pattern.
- Once core decisions settle, offer to run Steps 2–5 on the next companion package or subpath with the new core API as ground truth, catching any remaining **cascades**.
