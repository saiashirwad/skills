---
name: dashboard
description: Build, save, or refresh an interactive T3 Code dashboard.
disable-model-invocation: true
---

**Revisit.** Look in `~/dashboards/` for the requested dashboard. Follow its README and refresh from source. Show the last successful update and flag stale data if refresh fails.

**Build.** Default to a temporary directory outside the project. Use the simplest tool for the data. DuckDB suits joins and aggregations across files. Embed only the data needed for filtering in self-contained HTML. Run controls locally in JavaScript. T3 inline frames can block localhost.

**Show.** Label units and data freshness. Check the default view and a changed filter against the source. Inspect `html_preview` at desktop and phone widths, then call `html_render` with the measured height.

**Save on request.** Keep the source and rebuild instructions in `~/dashboards/<name>/`. Verify one refresh command from outside the original project. Preserve timestamped observations when the source cannot reconstruct history. Keep the last complete snapshot if collection fails.

**Log.** After each use, append one JSON line to `~/dashboards/usage.jsonl` with the date, dashboard name, action (temporary, save, or revisit), task, source types, tools, visualizations, interactions, live computation needs, and friction or repeated work. Keep descriptions brief and omit private data, credentials, and token estimates.
