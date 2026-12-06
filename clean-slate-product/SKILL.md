---
name: clean-slate-product
description: Audit a product's screens, flows, and conceptual model for sunk-cost UX, compensating chrome, and local-maximum IA.
disable-model-invocation: true
---

# Clean-Slate Product

Audit a product's user-facing **surface** for **sunk costs**: screens, modes, settings, navigation tabs, and conceptual nouns surviving because they were built first, received **local maximum** polish, or mirror the **implementation model**.

Operate under three standing premises:

- **Zero-legacy during diagnosis:** Assume zero obligation to past screens, tabs, or product nouns while finding the **ceiling**—while honoring **Jakob's Law** conventions and preserving every real user job. Note habituation and rollout risk only in findings.
- **Ceiling comparison:** Compare conceptual models at equal craft, escaping **local maximum** polish on an awkward existing flow.
- **Core loop first:** Audit the primary workspace and core user jobs before onboarding, settings, admin, or secondary views, because core model flaws drive downstream **compensating** chrome.

## Process

### 1. Scope and core user jobs

If the user named a workflow or product area, scope to it; otherwise start with the **core loop**.

Extract the 3–5 core user jobs from the README, product docs, or user prompt—phrased purely as user outcomes without naming current screens, tabs, or product nouns. Note whether the product is pre-launch or shipped with live users.

_Done when:_ scope is set, launch stage is noted, and every core user job is stated without naming current screens or product nouns.

### 2. Inventory the product surface (before internals)

Inspect the rendered experience first when a live app or preview is available—walking the core jobs across empty, populated, mid-edit, and error states. When auditing a static repo, read only route manifests, navigation definitions, user-facing copy/CTAs, settings definitions, and E2E user flows. Hold off on DB schemas, API contracts, state stores, and component internals so the **implementation model** never anchors judgment.

Catalog every **place** (screens, tabs, modals, drawers), user-facing **concept** (nouns), **mode/setting**, and **compensating** chrome (onboarding tours, hotspots, explanatory tooltips, helper banners, manual sync/save controls).

_Done when:_ every place, user-facing concept, mode/setting, and compensating chrome element in scope is cataloged.

### 3. Draft the clean-slate dream

Before reading code internals, design the zero-excise target using structural artifacts (zero visual styling or CSS):

1. **Dream Concept Map:** Table of `Concept | Single Purpose | Core Actions | Key Relationships`, enforcing 1 concept = 1 purpose.
2. **Dream Breadboards:** One text **breadboard** (`[Place] → (Affordance) → [Next Place / Immediate State Change]`) per core job, covering day-2 usage, errors, and undo/recovery—not just the happy path.

_Done when:_ every Step 1 job has a concrete **breadboard** backed by the **Dream Concept Map**.

### 4. Sunk-cost sweep and Tesler check

Diff the Step 2 surface inventory against the Step 3 dream across these lenses:

- **Concept overloading & redundancy:** One noun carrying unrelated jobs (e.g., grouping + permissions), or two overlapping nouns splitting one job (e.g., Projects + Workspaces).
- **Implementation model leakage:** DB tables exposed as top-level nav tabs, 40-field edit forms erasing user intent, or internal org structure mirrored as taxonomy.
- **Compensating cascades:** Onboarding checklists, pulsing tours, helper banners, or tooltips explaining counterintuitive behavior (treat an explanatory tooltip as a bug report against the core model).
- **Non-decision settings vs. escape hatches:** Settings deferring unresolved default decisions vs. genuine subjective preferences or deliberate power-user **escape hatches**.
- **Mode errors & excise:** Hidden persistent states (View vs. Edit, silent filters, global switchers) replaceable by direct manipulation or **quasimodes**, plus navigation **excise**, modal-in-modal chains, and unnecessary wizards/Save buttons.
- **Object integrity:** One noun's state and actions scattered across unrelated routes, or distinct concepts rendered identically.

Resolve every ambiguity in the concept model, default, or direct manipulation; reject additive tooltips, tours, confirmation dialogs, or setting toggles as fixes.

Inspect code internals (schemas, stores, APIs) *only now* to distinguish irreducible domain complexity from **implementation model** leakage and trace downstream **cascades**.

Run the **Tesler Conservation Check** on every proposed removal: classify where its complexity goes as *(a) eliminated* (pure excise / dead job), *(b) absorbed by the system* (smart default, inference, direct manipulation, auto-save), or *(c) preserved via progressive disclosure / escape hatch*. Reject any cut that leaves users guessing, breaks **Jakob's Law** conventions, or drops an active user job.

_Done when:_ every Step 2 concept, place, mode/setting, and compensating element has an explicit verdict, and every proposed cut passes the **Tesler Conservation Check**.

### 5. Present findings in chat

Output directly in chat, ranked by leverage (conceptual model and IA shifts first, screen/mode/setting cuts second). Focus on structural UX sunk costs; omit pixel, spacing, or copy nits unless they expose a conceptual split.

For each finding, show:

- **Current surface:** exact places, concepts, modes, or settings involved.
- **Hidden assumption / smell:** the **implementation model** leak, **local maximum** bias, or unresolved decision keeping it alive.
- **Dream breadboard & excise diff:** before/after **breadboard** with exact counts of places visited, mode switches, and user decisions.
- **Tesler check:** where removed complexity goes and proof no active job is dropped.
- **Cascade:** every screen, setting, onboarding step, tooltip, or modal that disappears with this change.
- **Habituation / rollout note** *(shipped products only)*: muscle-memory impact and safe transition path.

Close with a **Top bet**—the single highest-leverage structural change to take first and why—then ask which findings the user wants to pursue, drill into, or turn into issues.

### 6. Follow-through (after the user picks)

- To stress-test edge cases, power-user jobs, and trade-offs on a chosen direction, read `~/.agents/skills/grilling/SKILL.md` and follow it.
- To sanity-check whether a new conceptual model or interaction flow feels right in practice, read `~/.agents/skills/prototype/SKILL.md` and follow it.
- Once the **core loop** settles, offer to run Steps 2–5 on secondary surfaces (onboarding, settings, admin) to prune remaining **cascades**.
