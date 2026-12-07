---
name: clean-slate-architecture
description: Audit macro system topology, service/package boundaries, and infrastructure bets for sunk costs against a single-process baseline.
disable-model-invocation: true
---

# Clean-Slate Architecture

Audit a system's macro **topology** for **sunk costs**: processes, network/IPC boundaries, datastores, queues, plugin hosts, workspace packages, and stale ADRs surviving because they were erected early or feel load-bearing in code.

Operate under three standing premises:

- **Zero-sunk-cost, full-physics:** Treat existing services, packages, brokers, frameworks, custom runtimes, and prior ADRs as provisional during diagnosis. Preserve only evidenced **load-bearing** constraints (security/trust boundaries, blast-radius/OOM isolation, physical locality, compliance, measured bottlenecks).
- **Single-process baseline:** Start the clean-slate topology at 1 process + 1 boring datastore (or 1 client + 1 server + 1 store when physical client/server separation is required). Every extra box must defeat that baseline on a named hard constraint.
- **Strictly simpler ceiling:** Guard against **second-system** hubris—the clean-slate topology reduces processes, hops, stateful stores, and **innovation tokens** unless an evidenced constraint forces a split.

## Process

### 1. Scope, operational envelope, and core flows

Set scope (whole system or subsystem) and pin down the actual **operational envelope** from docs, configs, or the user: team size, current + 12-month load, deploy target, and evidenced **load-bearing** constraints (trust isolation, blast radius, physical locality, compliance).

Extract 3–5 core end-to-end flows phrased purely as system outcomes without naming current services, queues, stores, or frameworks.

_Done when:_ scope, **operational envelope**, and 3–5 core flows are stated without naming current infrastructure or boundaries.

### 2. Inventory the topology surface (before `src/`)

Read only macro boundary artifacts: deploy/process manifests (`Dockerfile*`, `docker-compose*`, K8s/Terraform/Fly/Vercel/CI), workspace and package manifests (`pnpm-workspace.yaml`, `package.json`, `Cargo.toml`, `go.mod`, etc.), `.env.example` / config schemas, wire/IPC/queue schemas, process entrypoints, `ARCHITECTURE.md`, and `docs/adr/*` (read as historical claims to test). Hold off on `src/` business logic so tidy boundary glue never anchors judgment.

Catalog every deployable/process, stateful datastore/cache/broker, cross-process/IPC protocol, internal workspace package, plugin/extension seam, and ADR in scope.

_Done when:_ every macro boundary, stateful store, internal package edge, extension seam, and ADR in scope is inventoried without reading business logic.

### 3. Draft the single-process baseline and hop traces

Before opening `src/`, build two concrete artifacts:

1. **Single-process baseline topology:** Compact ASCII diagram starting from 1 process + 1 boring store; every extra process, store, queue, or seam carries its justifying Step 1 **load-bearing** constraint tag.
2. **Critical-path hop traces:** For each Step 1 core flow, write a side-by-side current vs. baseline trace with exact counts: `[Processes, Net/IPC hops, Serializations, Stateful stores]`.

_Done when:_ the baseline diagram justifies every box against Step 1 constraints and every core flow has a counted current vs. baseline hop trace.

### 4. Sunk-cost sweep and Chesterton's Fence check

Diff Step 2 against Step 3 across macro smells:

- **Distributed monolith / broken architectural quantum:** Independently deployed processes coupled by sync RPC chains, shared tables, or lockstep deploys.
- **Hop tax / data shuttle:** Serializing or shuttling payloads across network, IPC, or object storage solely because a pipeline was sliced across processes.
- **Infra sprawl / excess innovation tokens:** Extra caches, brokers, or specialized datastores when one boring datastore fits the **operational envelope**.
- **Pinball choreography:** Event-driven pub/sub indirection hiding a synchronous, awaited workflow.
- **Speculative seams & plugin tax:** `n = 1` plugin hosts, micro-kernels, or multi-package ports/adapters paying serialization and versioning tax for one concrete implementation.
- **Inner-platform effect & stale custom runtimes:** In-house schedulers, workflow engines, RPC/IPC layers, or DSLs where standard platform primitives now suffice.
- **Accidental control plane & glue:** Pass-through gateways, BFFs, codegen pipelines, and local-dev orchestrators whose sole job is managing other unnecessary boundaries.
- **Inverse Conway & sediment:** Multi-team service/package splits maintained by a small team, or stalled migrations leaving dual paradigms permanently alive.

Inspect `src/`, git history, and retry/error-handling code *only now* for two checks on every proposed **collapse**:
1. **Chesterton's Fence:** Identify what failure mode, trust boundary, or physical limit breaks if this boundary collapses. When evidence is absent or ambiguous, classify it as **`unverified fence — confirm with owner`** rather than confirmed dead weight.
2. **Deletion cascade:** Enumerate every package, schema/codegen pipeline, retry/idempotency layer, broker/store, infra manifest, and local-dev service that vanishes with the collapse.

_Done when:_ every Step 2 macro boundary, store, seam, and ADR has an explicit verdict (`earns its keep`, `sunk cost`, or `unverified fence`), every proposed **collapse** has a **Chesterton's Fence** assessment, and every sunk cost maps its full **deletion cascade**.

### 5. Present findings (decision surface first)

Skip the preamble and present the **decision surface**, not the full forensic dossier. Keep the chat reply scannable (~1–2 screens): hold back file-by-file deletion cascades, ADR deep dives, and line-level citations from the initial message—put them in the HTML drawers below and unpack them in chat only when the user drills into a finding.

#### In chat (always)

1. **Topology `diff`:** One compact `diff` block showing what collapses (`-`), what replaces it (`+`), and what stays (unchanged lines with their Step 1 load-bearing constraint tag).
2. **Ranked scorecard table:** One row per finding, ranked by leverage (process, datastore, and protocol collapses first; package and layer collapses second). Skip file-level refactors inside surviving modules.
   - Columns: `# | Collapse | Impact (hop / store / box delta) | Door | Gate` (`Safe` or the concise `unverified fence` question; Door is `Two-way` or `One-way`).
3. **Earns its keep:** One compact line naming the verified boundaries not to collapse.
4. **Gating decisions & Top bet:** Surface the 1–3 `unverified fence` questions that actually branch the plan, state the single highest-leverage **Top bet** (plus the fallback if a gating constraint holds), and ask the user to answer the gates or pick a `#` to drill into or turn into issues.

#### HTML visual (automatic for 3+ findings or any branching gate)

Write one focused, self-contained HTML architecture teardown (e.g., `/tmp/clean-slate-<scope>.html` or a scratch path—do not dirty tracked repo files unless asked) with real system labels and counts from Steps 1–4:

- **Before vs. After topology map:** Side-by-side current vs. clean-slate diagram; when an `unverified fence` branches the plan, include a toggle between branches so the user can see which boxes disappear in each scenario.
- **Core-flow hop strips:** Visual before/after bars for `[Processes, Hops, Serializations, Stores]` on the highest-tax Step 1 flows.
- **Verdict cards with forensic drawers:** Compact cards for each finding and "Earns its keep", with the full forensic details (**Current topology**, **Hidden assumption / stale ADR**, **Chesterton's Fence check**, **Before/after hop trace**, **Deletion cascade**, **Door type**, and file links) tucked inside collapsed `<details>` drawers.
- Clean visual hierarchy, desktop + mobile layout, no external build step.

Display it immediately: if `html_preview` / `html_render` tools are available, render it inline (`html_preview`, then `html_render`); otherwise open it for the user (`open <path>`).

### 6. Follow-through (after the user picks)

- When the user asks to drill into a finding, unpack its full forensic card in chat: **Current topology**, **Hidden assumption / stale ADR**, **Chesterton's Fence check**, **Before/after hop trace**, **Deletion cascade**, and **Door type**.
- To stress-test failure modes, trust boundaries, and migration sequencing on a chosen **collapse**, read `~/.agents/skills/grilling/SKILL.md` and follow it.
- Once macro boundaries settle, suggest running `/improve-codebase-architecture` to deepen shallow modules inside the surviving topology.
