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

### 5. Present findings (decision surface first)

Skip the preamble and present the **decision surface**, not the full forensic dossier. Keep the chat reply scannable (~1–2 screens): hold back per-finding breadboard essays, exhaustive screen/tooltip cascades, and detailed rollout notes from the initial message—put them in the HTML drawers below and unpack them in chat only when the user drills into a finding.

#### In chat (always)

1. **IA & concept `diff`:** One compact `diff` block showing dropped or merged places, concepts, modes, settings, and compensating chrome (`-`), clean-slate concepts/places (`+`), and surviving surfaces (unchanged lines).
2. **Top-bet breadboard diff:** One short before/after **breadboard** for the #1 core job showing the exact reduction in places visited, mode switches, and user decisions.
3. **Ranked scorecard table:** One row per finding, ranked by leverage (conceptual model and IA shifts first, screen/mode/setting cuts second). Focus on structural UX sunk costs; omit pixel, spacing, or copy nits unless they expose a conceptual split.
   - Columns: `# | Cut / Shift | Excise Delta | Tesler (where complexity goes) | Gate / Rollout` (`Eliminated`, `Absorbed`, or `Progressive disclosure`, plus any open product call or habituation note).
4. **Earns its keep:** One compact line naming verified concepts, places, and deliberate **escape hatches** not to cut.
5. **Gating decisions & Top bet:** Surface any open product calls or habituation trade-offs that branch the IA, state the single highest-leverage **Top bet** (and why), and ask which findings the user wants to pursue, drill into, or turn into issues.

#### HTML visual (automatic for 3+ findings or any conceptual-model / IA shift)

Write one focused, self-contained HTML product teardown (e.g., `/tmp/clean-slate-product-<scope>.html` or a scratch path—do not dirty tracked repo files unless asked) with real screen, concept, and action names from Steps 1–4:

- **Before vs. After concept & place map:** Side-by-side map of current screens, tabs, modes, and compensating chrome vs. the 1-concept-1-purpose **Dream Concept Map**; when an open product decision branches the IA, include a toggle between options.
- **Core-job breadboard strips:** Visual before/after flow strips comparing places visited, mode switches, and user decisions for each Step 1 job.
- **Verdict cards with forensic drawers:** Compact cards for each finding and "Earns its keep", with the full details (**Current surface**, **Hidden assumption / smell**, **Before/after breadboard**, **Tesler Conservation Check**, **Full cascade** of screens, settings, onboarding steps, tooltips, or modals, **Habituation / rollout note**, and route/file links) tucked inside collapsed `<details>` drawers.
- Clean visual hierarchy, desktop + mobile layout, no external build step.

Display it immediately: if `html_preview` / `html_render` tools are available, render it inline (`html_preview`, then `html_render`); otherwise open it for the user (`open <path>`).

### 6. Follow-through (after the user picks)

- When the user asks to drill into a finding, unpack its full card in chat: **Current surface**, **Hidden assumption / smell**, **Dream breadboard & excise diff**, **Tesler check**, **Cascade**, and **Habituation / rollout note** *(shipped products only)*.
- To stress-test edge cases, power-user jobs, and trade-offs on a chosen direction, read `~/.agents/skills/grilling/SKILL.md` and follow it.
- To sanity-check whether a new conceptual model or interaction flow feels right in practice, read `~/.agents/skills/prototype/SKILL.md` and follow it.
- Once the **core loop** settles, offer to run Steps 2–5 on secondary surfaces (onboarding, settings, admin) to prune remaining **cascades**.
