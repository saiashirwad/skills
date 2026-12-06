---
name: clean-copy
description: Cut interface copy that shouldn't exist — redundant captions, unasked reassurance, and bug scar tissue. Use when writing or reviewing any user-facing string (labels, hints, empty states, toasts, confirmations, button text), or when asked to clean up or tighten UI copy.
disable-model-invocation: true
---

# Cleaning copy

Most bad copy isn't badly written. It's copy that shouldn't be on the screen. Editing it for tone just makes the wrong thing read better. So the first question is never "how should this be phrased" — it's **should this exist**.

## The ladder

Walk each clause of a string down these in order. When a rung fires, cut that clause.

**1. Answering an unasked question?**
Is it addressing something the user would never have wondered about unprompted? If they wouldn't have thought to ask, you're not answering a question — you're planting one. Nobody opens an avatar cropper wondering whether the circle is a true circle. A caption reading *"The preview is rendered at the exact size used on your profile"* makes them wonder whether it might not be.

**2. Already on screen?**
A caption, helper, or toast earns its place only when the UI is meaningless without it. If the label, field, value, or visible state beside it already says the thing, the copy is noise. A field labelled "Retry limit" does not need *"How many times we retry"* beneath it. A bare "30" does need "seconds" beside it — that one stays.

**3. Scar tissue or hedging?**
The tell: copy that rules out a failure rather than describing a behaviour.

> Cancel upload
> *Always keeps the files already transferred — never wipes the folder like the old cancel did.*

That second clause exists because of a bug. The user doesn't know about the bug, doesn't share your memory of fixing it, and now has a worry they arrived without. **The fix for a fixed bug is the fix. Not a caption about the fix.** Same for copy defending a design decision, or hedging about something that simply works: *"this may look slow but it is not"*, *"don't worry if the count seems off for a moment"*.

**Cut the element if nothing is left.**
Don't preserve a hint just because there was a hint there — or fill an optional `hint` prop when writing new UI just because the component accepts one. Drop the prop or delete the explanatory `<p>`; don't shorten it to a stub.

## What survives

Copy stays when the user genuinely cannot act without it:

- A real consequence at the moment of choosing. Under a destructive button: *"Anything not yet synced is lost."* They need it before they click, and they can't infer it.
- A compatibility or scope fact they can't see. *"Works with keys issued after March; older keys need rotating first."* The checkbox alone doesn't tell them whether it applies to them.
- What a blank state means, plus the next step only if the UI doesn't already show a button for it. *"No projects yet. Run `init` in a repo to add one."*
- Units, scale, or format on a bare value.

Note the first example is one sentence. Had it continued *"— only use this when a sync is stuck"*, that half would go: it instructs the user on when they're allowed to press a button they can already see. Keep the consequence, cut the permission slip.

## Working style

- Read the string next to what's actually on screen around it — the label, the value, the button. Redundancy is invisible when you read the string alone.
- Cut whole clauses, not words. Tightening *"Leave this blank to use the default setting for your account"* into *"Leave blank for the default"* is a smaller win than noticing which half of a two-sentence hint is doing no work.
- When reviewing a batch, check every user-facing string in scope and report as `file:line` with the current string and either the rewrite or `cut` — and name the rung it failed. Leave passing copy untouched.
- If a string is load-bearing only in a rare state, move it into that state rather than keeping it permanently on the page.
