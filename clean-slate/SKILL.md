---
name: clean-slate
description: Reconsider an existing design from scratch when the user wants to challenge sunk costs. Follow a problem across product, API, data model, architecture, or other boundaries.
disable-model-invocation: true
---

# Clean Slate

**If we were building this today, knowing everything we've learned, what would we build?**

Preserve the problems we're solving and the constraints we've discovered. Treat every existing solution as provisional.

Start with the outcome in the user's terms. Learn from real examples of use before studying the machinery behind them. Sketch a concrete alternative while setting aside compatibility, migration effort, and effort already spent. Compare approaches at equal investment. Give the challenger the same care and polish the current design enjoys.

Use the relevant guides as needed. Follow a symptom into another layer when that might change the recommendation. For other domains, choose a concrete test that would expose a meaningful difference between the designs.

- [Product](references/product.md) — Can someone still do the whole job?
- [API](references/api.md) — What would callers actually write?
- [Model](references/model.md) — What can the system claim that cannot be true?
- [Architecture](references/architecture.md) — Which boundaries earn their cost?

Investigate why the designs differ. Look for the strongest evidence against the alternative in real usage, failures, tests, and prior decisions. Restore constraints that still hold. Say what would settle any important uncertainty. Keeping the existing design is a valid conclusion.

Trace the consequences of changing the earliest decision that explains the problem. Which downstream work disappears, which moves elsewhere, and what new burden does the alternative introduce? Verify dependencies before counting anything as removable.

Lead with the change worth making and show the same real case before and after. Explain what should survive. Separate the destination from the cost and risk of getting there. A hypothetical clean slate grants no permission to break contracts or discard data.

Use the [HTML comparison guide](references/comparison.md) when seeing the alternatives together would clarify the decision or the user asks for a teardown. A short diff can settle a simple case.
