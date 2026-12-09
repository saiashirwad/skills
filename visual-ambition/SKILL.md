---
name: visual-ambition
description: Invent genuinely new visual and interaction directions from the domain up, locking a direction through interactive in-context sketches rather than settling for generic templates or aesthetic reskins.
disable-model-invocation: true
---

# Visual Ambition

Escape statistical-median UI and invent a visual and interaction form that could only belong to this product. Most software settles before the first layout: it translates a domain straight into familiar widget nouns, then mistakes a fresh font or surface finish for ambition.

Operate under three standing premises:

- **Divergence before feasibility:** Keep the taste, layout, and implementation editor off while inventing. Separate **Concept space** (what the domain wants to look and feel like) from **Knowledge space** (how to render it); treat engineering difficulty as downstream homework, never an upstream filter.
- **Invention over reskinning:** Changing typography, palette, or surface material on a familiar layout skeleton is costume, not ambition. Invent the visual object, spatial structure, and interaction mechanic together.
- **Show, never pitch in prose:** Lock a visual direction through live, interactive HTML sketches over realistic host context—never bullet-point descriptions.

## Process

### 1. Scope and raw domain job

If the user named a surface or flow, scope to it; otherwise target the primary user-facing surface.

Extract the user's real job, the artifacts they are reading or manipulating, and the surrounding host context (what is already on screen when this surface appears) in plain domain language. If redesigning an existing product, inspect rendered screenshots or the live app first to see the baseline to beat; hold off on component trees, CSS, and implementation internals until Step 4 so existing widgets never anchor judgment.

_Done when:_ scope, host context, baseline (if any), and the raw domain job are stated without a single UI widget noun.

### 2. Double burn and vocabulary strip (editor off)

Suspend component libraries, CSS convenience, and layout conventions. Name and ban **two defaults** in one line each:

1. **Default #1 (statistical median):** the predictable SaaS, web, or OS utility layout for this job.
2. **Default #2 (aesthetic costume):** the prettier editorial, glass, or brutalist skin draped over the same layout skeleton.

For the rest of divergence, think strictly in domain physics—materials, spatial anchors, traces, tension, proximity, gestures, light—without reaching for UI widget nouns (*card, sidebar, modal, drawer, table, tab, toolbar, HUD, toast, badge, pill, form*).

_Done when:_ both defaults are explicitly named and banned, and the working vocabulary contains zero widget nouns.

### 3. Diverge into the tail (`p < 0.10`)

Pitch **4–5 structurally orthogonal directions** in 2–3 lines each. Tag every pitch with an estimated typicality probability `p` (how likely it is to be a first-shot default) and require at least **3 candidates in the tail (`p < 0.10`)**.

Spread candidates across genuinely different structural **paradigms** rather than styling variations (use as a compass, never as a fixed menu or motif bank):

- **Direct-manipulation artifact:** the data or artifact itself is the sole interactive surface; zero surrounding chrome or separate edit forms.
- **Domain-native graphic / notation:** draw a bespoke visual representation that directly answers the user's question and accepts direct edits.
- **Spatial field / landscape:** a continuous plane where proximity, scale, zoom, or topography carries meaning instead of pages, tabs, or windows.
- **Physical / scientific apparatus:** an instrument derived from the subject's own physics (tape transport, calipers, gauges, optical reticles, mechanical tension).
- **Instrumental lens:** bring a manipulable tool over the material rather than opening a mode, drawer, or settings screen.
- **Living / simulation surface:** state expressed continuously through motion, flow, acoustics, light, or procedural graphics.

When tail pitches still feel anchored to familiar apps, push them further with:

- **Bisociation:** collide the domain with a non-software discipline solving an analogous information problem (cartography, book marginalia, cinema editing, darkroom proofing, musical notation, watchmaking)—borrowing its *structural mechanic*, never superficial visual cosplay.
- **Oblique disruptor:** rewrite a flat candidate under one hard structural constraint (*zero rectangular containers anywhere*; *zero separate pages, modals, or drawers—one continuous morphing surface*; *zero standard form inputs—manipulate output directly*; *assume component libraries were never invented*).
- **Isolated contexts (flagship / greenfield):** when one brainstorm clusters around a single motif, dispatch 2–3 fresh subagents given only the Step 1 domain job and one assigned paradigm or constraint each, then collect the strongest directions.

_Done when:_ 4–5 pitches span orthogonal paradigms, at least 3 sit at `p < 0.10`, and none reuse the burned defaults or widget nouns.

### 4. Converge and ground in platform physics (editor on)

Turn the editor back on. Inspect the repo's real rendering and platform primitives *only now* (OS overlays, native layers, selection geometry, SVG/Canvas/WebGL/WebGPU, springs, custom hit-testing) to ground each candidate in what the stack can genuinely pull off.

Filter down to **2–3 surviving directions** (or 1 if the user asked to lock directly) using three gates:

- **Portability Test:** *Could you swap in a completely unrelated product's data and have this UI still make sense?* Reject portable containers; keep forms that break if transplanted.
- **Surprise × Inevitability:** Startling in half a second, self-evident in five (*"why wasn't it always built like this?"*). Cut novelty that slows comprehension or fights the user's job.
- **Vanishing cascade:** Enumerate every legacy screen, mode, drawer, HUD, or toast that disappears because the new visual medium absorbs it.

_Done when:_ 2–3 surviving directions pass the **Portability Test** and **Surprise × Inevitability**, each grounded in concrete platform primitives with its **vanishing cascade** listed.

### 5. Sketch interactively in context

Build **one self-contained, interactive HTML artifact** comparing the baseline (if redesigning) alongside the 2–3 surviving directions—rendered **over realistic host context** (real domain data, believable surrounding document or workspace, and live clickable or draggable signature interactions, never static wireframes).

Pair each direction with three concise readouts beneath the stage: **Core inversion**, **Platform fit**, and **What vanishes**.

Visually inspect the rendered artifact (checking alignment, legibility, contrast in light and dark schemes, and real interactive states) before presenting it. Display it inline when an inline HTML renderer is available, or open it locally in the browser, then ask which direction—or hybrid of mechanics—the user wants to lock.

_Done when:_ the interactive HTML comparison is visually verified and shown to the user.

### 6. Lock direction and hand off (after the user picks)

Capture a concise **Direction Lock** (in chat, or persisted for later implementation as a `DESIGN.md` / tracking issue paired with the winning self-contained interactive HTML reference so future sessions inspect real motion, proportion, and opacity rather than guessing from prose):

1. **The invented object & visual grammar:** spatial anchor, proportions, primary representation, and how key states transform in place.
2. **Signature mechanic & platform path:** the exact interaction physics, bespoke controls (never drifting back to generic buttons or native sliders), and the real rendering primitives that execute them.
3. **Anti-retreat guardrails:** the legacy popups, forms, drawers, or chrome that must stay gone when implementation gets non-trivial.

Suggest the fitting next step once locked:

- Stress-test interaction edge cases and failure modes → read `~/.agents/skills/grilling/SKILL.md` and follow it.
- Build throwaway in-app variants against real data → read `~/.agents/skills/prototype/SKILL.md` (`UI.md`) and follow it.
- Execute or trim the locked direction with optical craft and proportion → use `visual-restraint`.
- Cut redundant labels or hints once the surface takes shape → use `clean-copy`.
