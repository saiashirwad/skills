---
name: pr-brief
description: Brief a reviewer on one PR or branch, including its scope, evidence, risk, and recommended next step.
---

# PR brief

Give the reviewer a one-screen verdict on a single PR or branch. Link the PR and any working preview. Lead with what changes for people and the decision you recommend.

Verify the actual target branch, commit range, diff, and checks. For a stack, compare against the intended parent. Flag unrelated commits or a misleading base before quoting scope or recommending a merge.

Convey size and affected areas from the diff. Separate product changes from tests, docs, and generated churn. Show a small call path or before/after trace when it explains behavior better than prose.

State what you verified, the most consequential remaining risk, and what would resolve it. Distinguish suggested checks from observed results.
