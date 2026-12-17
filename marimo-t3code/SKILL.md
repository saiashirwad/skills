---
name: marimo-t3code
description: Build or refresh an interactive Marimo dashboard inside T3 Code.
disable-model-invocation: true
---

1. **Rebuild.** Reuse the project's notebook and build command. For a new dashboard, pin dependencies, expose the data in a named Marimo cell, and save one command that regenerates the HTML from source.
2. **Snapshot.** Run `_, defs = app.run()`. Embed only the data the controls need from `defs` as script-safe JSON in self-contained HTML. Run filters and sliders in JavaScript. Label the data range and units.
3. **Verify.** Check the default result and a changed control against Python. Inspect `html_preview` at desktop and phone widths. Fix clipping and console errors before calling `html_render` with the measured height.

**Live Python.** When a control needs Python on each change, run `marimo run notebook.py --headless --host 127.0.0.1` and link the verified local URL separately. Keep the inline snapshot usable offline. T3's renderer can block localhost iframes even when the app works in a browser.
