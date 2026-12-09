---
name: explainer
description: Create short, narrated DOM explainer videos with Gemini TTS, Pele diagrams, and Shiki code highlighting, and render them inline in T3 Code.
---

# Explainer Videos

Write one TypeScript file using the audio-driven beat DSL, compile it with `explainer` (`~/.local/bin/explainer`), and render it inline via `html_preview` → `html_render`.

## Workflow

1. Write a script (e.g. `/tmp/explainer.ts`) importing from `/Users/texoport/.agents/skills/explainer/index.ts`.
2. **Director pass (`--grid`, instant, 0 TTS calls):**
   ```sh
   explainer /tmp/explainer.ts --grid
   ```
   Inspect `/tmp/explainer.grid.html` with `html_preview` before spending TTS quota:
   - **Squint test:** Does one clear hero own each frame? Cut competing boxes or clutter.
   - **Thumb-over-the-headline:** If the visual already proves the point, cut the redundant caption.
   - **Rhythm & fit:** No clipping, no 3 bullet slides in a row, and every spoken step highlights what it's talking about.
3. **Compile narrated player** (auto-loads `GEMINI_API_KEY`, caches in `~/.cache/explainer/`, logs progress to `stderr`, auto-falls back across Gemini TTS models if one hits its daily quota):
   ```sh
   explainer /tmp/explainer.ts
   ```
4. Call `html_preview({ path: outPath })`, then `html_render({ path: outPath, title, height: contentHeight })`.

## API

```ts
import {
  video, beat, pause,
  title, text, bullets, code, diagram, callout, image,
} from "/Users/texoport/.agents/skills/explainer/index.ts";

export default video(
  {
    title: "Topic",
    voice: "Charon", // Charon | Fenrir | Orus | Puck | Kore | Zephyr | Sulafat
    style: "Warm, friendly, clear British English narrator",
    // Optional: model (default "gemini-3.8-flash-lite-tts"), concurrency (default 3)
  },
  [
    beat({
      say: "Single spoken line.",          // or [line0, pause(0.4), line1]
      pause: 0.3,                          // optional trailing pause (seconds)
      show: title("Heading", "Subtitle"),  // or (step) => Block when say is an array
    }),
  ],
);
```

### Visual Blocks (one per slide)
- `title(heading, sub?)` — centered editorial hero.
- `text(content, { muted?, size?: "sm" | "md" | "lg" })` — short anchor question or statement.
- `bullets(items, { title?, reveal?: step, active?: step })` — borderless list with accented active-item spotlight.
- `code(source, { lang?, title?, focus? })` — Shiki dual light/dark highlighting. `focus`: line (`4`), range (`[2, 5]`), or string (`"1-3, 7"`).
- `diagram(mermaidSource, { caption?, focus? })` — Pele diagram (auto-themed). `focus` spotlights node ID(s) (`"CACHE"` or `["A", "B"]`).
- `callout(label, value, { sub?, tone?: "accent" | "success" | "warning" })` — big number or short takeaway (keep `value` ≤4 words).
- `image(pathOrUrl | { prompt }, { alt?, caption? })` — local `.svg`/`.png`/`.webp` (auto-inlined, `max-height: 240px`), URL, or Gemini image gen.

## Taste, Clarity & Pacing (ADHD-Friendly, `$show-me` Style)

- **Strictly one block per slide:** Never put two things on screen at once (no side-by-side splits, no stacked blocks). Show the diagram on one beat, the code on the next, and step through each with `focus` or `active`.
- **One concrete event beats a feature list:** Show one real example or before/after state change instead of listing 5 abstract capabilities. Concrete example first, abstract name second.
- **Plain English, low jargon:** Talk like a sharp teammate at a whiteboard, not a textbook. Translate jargon immediately (*"a content hash — basically a fingerprint of the line"*). Use short engaging questions (*"So what happens when a slide changes?"*).
- **Ban AI-slop slogans:** No marketing banners, hollow cheerleading, or closing clichés (*"The Future of X"*). End with a concrete 1-sentence takeaway or real metric.
- **`$show-me` visuals:** Prefer 3–5 node flows, tiny pseudocode (≤8 lines, ≤52 chars wide), call trees, and `diff` blocks over raw production code.
- **Spotlight the active point:** On every multi-step beat, advance `bullets({ reveal: step, active: step })`, `diagram(flow, { focus: nodeId })`, or `code(src, { focus })` so the eyes stay locked to the voice.
- **Answer first, stay tight:** Beat 1 delivers the punchline in <10s. Keep total script to **≤8–10 spoken segments (45–90s)** so it compiles in one fast pass within Gemini's 10-RPM limit.
