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

### 5. Present findings in chat

Output directly in chat, ranked by leverage (process, datastore, and protocol collapses first; package and layer collapses second). Focus on macro structural bets; skip file-level refactors inside surviving modules.

For each finding, show:

- **Current topology:** exact processes, stores, protocols, packages, or seams involved.
- **Hidden assumption / stale ADR:** the past scale, team split, or platform limit keeping it alive.
- **Chesterton's Fence check:** verified safe to collapse, or flagged `unverified fence` with the exact question to confirm.
- **Clean-slate baseline & hop delta:** before/after trace with exact `[Processes, Hops, Serializations, Stores]` reduction.
- **Deletion cascade:** every downstream package, glue layer, infra config, and local-dev dependency that disappears.
- **Door type:** `two-way door` (collapse directly) vs. `one-way / stateful door` (needs strangler-fig or inflection-point migration).

Close with a **Top bet**—the single highest-leverage **collapse** to tackle first and why—then ask which findings the user wants to pursue, drill into, or turn into issues.

### 6. Follow-through (after the user picks)

- To stress-test failure modes, trust boundaries, and migration sequencing on a chosen **collapse**, read `~/.agents/skills/grilling/SKILL.md` and follow it.
- Once macro boundaries settle, suggest running `/improve-codebase-architecture` to deepen shallow modules inside the surviving topology.
