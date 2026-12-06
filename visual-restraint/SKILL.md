---
name: visual-restraint
description: Apply visual restraint and craft when designing, building, or trimming any visual artifact — UI, charts, diagrams, slides, and SVGs.
disable-model-invocation: true
---

# Visual restraint

Most visual clutter comes from trying to look designed — adding containers, borders, badges, colors, icons, and motion before the underlying structure works. Restraint is not sparseness or a monochrome house style; it is **proportion**: every visible mark earns its place for the job and **register**.

## Workflow

Match user involvement to how open the direction is — ask only for taste calls, never for mechanical craft (scales, radii, `tabular-nums`, states):

- **New artifact or major redesign (register is open):**
  1. **Lock direction first — then stop.** Output a 3-line brief (`Register`, `Focal point`, `Deliberately left out`) and wait for a quick go-ahead or nudge. If two genuinely different directions exist, sketch A vs. B in one line each (or a minimal preview) rather than asking open-ended questions. Skip this pause only when the user already set the direction or asked to go straight to building.
  2. **Build one restrained pass, inspect the render, and show it.** Omit ornamental scaffolding (unasked eyebrow labels, competing primary actions, decorative glows, invented metric tiles) at the source. Inspect the rendered result — desktop and narrow widths when applicable — fix wrapping, alignment, and spacing flaws you see, then let the user steer by gut reaction (surface at most 1–2 genuine taste trade-offs).
- **Edit inside an existing surface (register is fixed):** Skip the upfront pause — inherit the host's tokens, density, and quietness, inspect the rendered change, and show it.
- **Review or trimming:** Inspect the rendered artifact next to its source, walk every visible region down the **subtraction ladder**, and present a short ranked cut list (`location` → excess chrome → quieter replacement) grouped into **clear cuts** and **taste calls**. Leave passing regions untouched, and wait for approval before editing unless the user explicitly asked to trim directly.

## 1. Match the register

- **Editing an existing artifact:** Inherit the host's tokens, density, type scale, and quietness. Blend into the surrounding surface rather than elevating one new component into a louder aesthetic.
- **Building from scratch:** Match the domain's real density and warmth (a dense workspace, an editorial page, a technical diagram, and a slide deck have different floors). Fix a small type scale and spacing rhythm before styling details.

## 2. The subtraction ladder

Apply Tufte's **smallest effective difference**. When building, climb only as high as clarity requires; when trimming, walk *down* until clarity breaks, then step back up one rung:

1. **Proximity and whitespace** — tighter spacing inside a group, clearly wider spacing between groups. Align elements to shared rails so the eye scans cleanly without dividing lines.
2. **Typography and tone** — carry hierarchy with weight (`400–600`), disciplined size steps, and muted secondary ink (emphasize by de-emphasizing surrounding metadata). Hold prose to a readable measure (`45–75ch`), left-align scannable text, tighten line-height on large headings, and use `tabular-nums` on aligned or updating numbers.
3. **Surface shift** — a subtle neutral fill change when spacing and type alone blur distinct regions.
4. **Stroke, elevation, or hue** — hairline borders, soft layered shadows, or accent color only when a boundary, floating layer, or state genuinely needs it. Keep containers flat rather than nesting bordered boxes inside bordered boxes.

## 3. Grayscale-first, functional color

Hierarchy must read clearly with color removed. Establish layout, contrast, and focal point in quiet, slightly tinted neutrals (softened dark/light extremes over harsh `#000` on `#fff`), then spend hue only where it carries meaning: the single primary action or focal point, active/selected states, semantic status, or data encoding.

## 4. Craft by medium

- **Interactive UI:** Tie motion inversely to **frequency** — keep high-frequency paths (tabs, command palettes, keyboard navigation, dense list switches) instant (`0ms`), and reserve brief, purposeful transitions (`opacity`/`transform` only) for spatial continuity or rare moments. Style complete, quiet states (`hover`, `focus-visible`, `active`, `disabled`, `empty`, `loading`). Use one consistent vector icon set rather than raw emojis as chrome, align asymmetrically weighted shapes **optically**, and keep nested corners concentric (`outer radius = inner radius + padding`).
- **Charts and data:** Maximize **data-ink** — give contrast to the data, quiet or drop gridlines and chrome, label directly when clean, and highlight the key series against muted peers.
- **Diagrams, slides, and SVGs:** One clear takeaway per frame. Group with alignment and generous negative space rather than boxing every cluster; keep connectors direct and labels concise.

## 5. Preserve affordance (avoid overcorrection)

Restraint makes decoding faster, never harder. Stripping interactive cues until controls look like static text, flattening contrast below legibility, or forcing a stark monospace/brutalist look onto ordinary software replaces loud clutter with quiet friction. Keep clickable things clearly clickable and primary actions unmistakable.
