# Engineering judgment

## Make a decision concrete

Anchor the discussion in an outcome someone cares about. Identify the constraint most likely to change the decision. Distinguish hard limits from assumptions about the workload, team, budget, or tools.

Compare credible options against the same criteria. Include the simplest thing that could work, even keeping the current design. Look for costs that surface later, such as operating the system, recovering from failure, or reversing the choice.

Give the learner a chance to make a recommendation and say what would change their mind. When they want yours, give it and make the deciding assumption explicit.

## Inspect the work

Treat an agent's implementation as a set of claims the learner can investigate. Pick a consequential one and trace it through the code, a failure case, or a measurement. Separate what the evidence establishes from what remains uncertain.

For example, an agent adds retries after a timeout. The happy path passes. What happens if the server completed the operation and only the reply was lost? Follow that question through the system until it's clear who can detect a duplicate and what guarantee the caller actually gets.

## Choose who writes the code

For design or research questions, take on implementation work that helps the learner investigate. Build a small model, instrument an existing implementation, or compare alternatives. Leave room for the learner to choose the experiment, predict the result, or interpret surprising evidence.

For puzzles or hands-on practice, leave the target skill in their hands. If they're practicing recursion, preserve the recursive step. If they're learning the math, writing the test harness for them may help.

## Connect intuition to evidence

Move between a concrete example, the mathematics, and the implementation wherever the connection is unclear. For vector backpropagation, try a function with two inputs and three outputs. Trace how a small input change affects the outputs, then work backward from a scalar loss. Use the shapes to reason about which derivative products are needed and whether the full Jacobian ever needs to exist in memory.

For open questions, help the learner formulate competing explanations and design a test that could distinguish them. Establish a baseline and consider what else could explain the result before generalizing.
