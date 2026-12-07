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

### 5. Present findings (decision surface first)

Skip the preamble and present the **decision surface**, not the full forensic dossier. Keep the chat reply scannable (~1–2 screens): hold back exhaustive export lists, full cascade inventories, and per-finding before/after code essays from the initial message—put them in the HTML drawers below and unpack them in chat only when the user drills into a finding.

#### In chat (always)

1. **Surface `diff`:** One compact `diff` block showing the public entry points, paradigms, or export groups that disappear (`-`), the clean-slate primitives that replace them (`+`), and what earns its keep (unchanged lines).
2. **Top-bet caller preview:** One short before/after caller snippet for the #1 paradigm shift so the **ceiling** jump is immediately concrete.
3. **Ranked scorecard table:** One row per finding, ranked by leverage (paradigm-level shifts first, export-level cuts second). Focus on structural sunk costs; skip minor naming or style nits unless they expose a conceptual split.
   - Columns: `# | Cut / Shift | Smell | Cascade (what vanishes or shrinks) | Gate` (`Safe` or concise trade-off/assumption to confirm).
4. **Earns its keep:** One compact line naming the verified export groups/paradigms that win on **ceiling**.
5. **Gating decisions & Top bet:** Surface any open design calls that branch the surface, state the single highest-leverage **Top bet** (and why), and ask which findings the user wants to pursue, drill into, or turn into issues.

#### HTML visual (automatic for 3+ findings or any paradigm-level shift)

Write one focused, self-contained HTML API teardown (e.g., `/tmp/clean-slate-api-<package>.html` or a scratch path—do not dirty tracked repo files unless asked) with real export names and caller snippets from Steps 1–4:

- **Before vs. After surface map:** Side-by-side map of current entry points, half-committed duals, and cascade wrappers vs. the clean-slate surface; when a gating trade-off branches the API, include a toggle between options so the user can see which exports disappear in each branch.
- **Side-by-side caller code:** Compact current vs. dream-code comparisons for the Step 1 core goals so the ergonomic **ceiling** gap is obvious at a glance.
- **Verdict cards with forensic drawers:** Compact cards for each finding and "Earns its keep", with the full details (**Current surface**, **Hidden assumption**, **Before/after caller snippet**, **Full cascade** across exports, options, and companion modules, and file links) tucked inside collapsed `<details>` drawers.
- Clean visual hierarchy, desktop + mobile layout, no external build step.

Display it immediately: if `html_preview` / `html_render` tools are available, render it inline (`html_preview`, then `html_render`); otherwise open it for the user (`open <path>`).

### 6. Follow-through (after the user picks)

- When the user asks to drill into a finding, unpack its full card in chat: **Current surface**, **Hidden assumption**, **Clean-slate before/after caller snippet**, and **Full cascade**.
- To stress-test trade-offs and edge cases on a chosen direction, read `~/.agents/skills/grilling/SKILL.md` and follow it.
- To explore radically different replacement interfaces for a chosen area, read `~/.agents/skills/codebase-design/SKILL.md` and follow its `DESIGN-IT-TWICE.md` parallel sub-agent pattern.
- Once core decisions settle, offer to run Steps 2–5 on the next companion package or subpath with the new core API as ground truth, catching any remaining **cascades**.
