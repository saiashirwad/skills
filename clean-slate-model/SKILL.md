---
name: clean-slate-model
description: Audit a data model or state shape for sunk-cost schemas, representable illegal states, and sync cascades under a zero-legacy premise.
disable-model-invocation: true
---

# Clean-Slate Model

Audit a persisted schema or application state shape for **sunk costs**: early tables, columns, flags, or store slices surviving because migrations, ORMs, or sync glue already wrap them.

Operate under three standing premises:

- **Zero-legacy during diagnosis:** Assume zero migration cost and zero legacy data while finding the design **ceiling**. Assess migration gravity only after the target model is clear.
- **Ceiling comparison:** Judge alternative models at equal index, view, and selector polish—never a wrapped incumbent against an unoptimized challenger.
- **System of record first:** Audit core entities, canonical schemas, and root stores before read models, caches, wire DTOs, or view-layer UI state.

## Process

### 1. Scope and domain truth

If the user named a schema, domain area, or store, scope to it; otherwise start with the **system of record**.

Extract the domain's essential facts, invariants, and lifecycles from docs, README, UI flows, or tests—phrased purely as domain truth without naming current tables, columns, or store slices. Note whether the target is ephemeral/pre-v1 state or live persisted data.

_Done when:_ scope is set, persistence gravity is noted, and every core fact, invariant, and lifecycle is stated without naming current schema artifacts.

### 2. Inventory the data surface (before internals)

Read only declarative shape definitions—SQL DDL, ORM schema files, Protobuf/JSON Schema/Zod definitions, state/event types, file format specs—and their *enforced* constraints (`PK`, `FK`, `UNIQUE`, `CHECK`, `NOT NULL`, discriminated unions). Hold off on migration history, ORM wrappers, indexes/caches, and imperative sync code so historical effort never anchors judgment.

List every table, collection, file format, or root state slice in scope along with its enforced constraints.

_Done when:_ every entity and root state slice in scope is inventoried with its actual enforced constraints.

### 3. Draft the 3-part clean-slate model

Before opening internals, express the ideal model covering every Step 1 fact, invariant, and lifecycle in the repo's native idiom:

1. **Minimal essential-fact model:** Only irreducible facts, immutable point-in-time **snapshots**, identities, and **consistency boundaries**—zero stored **derived state** and zero UI/accidental fields.
2. **State-transition table:** For every stateful entity or slice, list `Current State × Event → Next State | Guard | Facts Recorded`.
3. **Derivation map:** Write every read or UI value omitted from the essential model as a pure view, query, or selector over the essential model.

_Done when:_ all three artifacts cover every Step 1 fact, invariant, and lifecycle.

### 4. Sunk-cost sweep and counterexamples

Diff the Step 2 inventory against the Step 3 clean-slate model:

- **Counterexample test:** For each existing table, schema, or state slice, try to construct a concrete, schema-valid row or JSON object that violates a domain invariant. Every constructible **counterexample** proves a structural gap; verify the clean-slate model makes it **unrepresentable**.
- **State classification:** Tag each field, table, or slice as **essential fact**, **snapshot** (immutable point-in-time truth like `price_at_purchase`), **concurrency physics** (`version`, `idempotency_key`, `outbox`), **derived/cache**, or **UI/accidental**. Demote or delete every **derived** and **UI/accidental** item inside the **system of record**; preserve **snapshots** and **concurrency physics**.
- **Smell lenses:**
  - **Boolean blindness:** Multiple independent flags (`is_*`) modeling a lifecycle, inflating states and erasing provenance.
  - **Bag of nullables:** Wide product types with phase-specific nullable columns instead of mutually exclusive sum/subtype shapes.
  - **Stored derived state & dual writes:** Recomputable values stored as mutable peer state, or the same fact written imperatively to two stores.
  - **Soft-delete contamination:** `deleted_at` on mainline tables breaking native FKs/`UNIQUE` and polluting every query (prefer hard delete + archive/audit table or explicit lifecycle state).
  - **Escape-hatch schemas:** Polymorphic `(parent_type, parent_id)`, EAV tables, delimited lists, or `metadata JSONB` acting as an unvalidated shadow schema for core fields.
  - **Complected concepts & impedance leakage:** Independent concepts tangled in one mutable entity, UI wizard steps stored in core tables, or normalized SQL join shapes leaked into UI state.
  - **Half-committed schema duals:** Old columns living beside replacement tables or an event log coexisting with direct `UPDATE` backdoors.

Inspect internals *only now* for two checks: (1) grep **sync cascades** (`useEffect` syncs, DB triggers, reconciler jobs, defensive null/phase guards, `deleted_at IS NULL` scopes) that vanish under the clean-slate shape, and (2) verify **Chesterton's Fence** via migrations, callers, and tests before flagging any awkward column or constraint for deletion (confirming it is neither a **snapshot**, **concurrency physics**, nor compliance/external contract).

_Done when:_ every Step 2 entity and slice has an explicit verdict (`keep`, `reshape`, `demote`, `delete`), a concrete **counterexample** where flawed, a traced **sync cascade**, and a **Chesterton's Fence** check.

### 5. Present findings in chat

Output directly in chat, ranked by leverage (root entity/lifecycle reshapes first, field/slice demotions second). Focus on structural model flaws; skip cosmetic column-type or naming nits unless they expose a conceptual split.

For each finding, show:

- **Current surface:** exact tables, schemas, or state slices involved.
- **Counterexample / hidden assumption:** the concrete invalid state allowed today (or sync/polish bias keeping it alive).
- **Clean-slate model:** concise before/after schema or types plus pure derivation.
- **Sync cascade:** exact downstream sync hooks, guards, triggers, or reconcilers that disappear.
- **Chesterton's Fence & migration gravity:** what was verified safe to drop, and execution path (`direct replace`, `backfill`, or `expand-and-contract`).

Close with a **Top bet**—the single highest-leverage model change to tackle first and why—then ask which findings the user wants to pursue, drill into, or turn into issues.

### 6. Follow-through (after the user picks)

- To stress-test invariants, transitions, and migration edge cases on a chosen direction, read `~/.agents/skills/grilling/SKILL.md` and follow it.
- To explore radically different state or interface shapes for a chosen boundary, read `~/.agents/skills/codebase-design/SKILL.md` and follow its `DESIGN-IT-TWICE.md` parallel sub-agent pattern.
- Once the **system of record** settles, offer to run Steps 2–5 on downstream wire DTOs, read models, and client stores to prune remaining **cascades**.
