# Architecture

Trace a real operation from input to durable outcome. Start with one process and one store where feasible. Add boundaries back for evidenced needs such as trust isolation, locality, failure containment, or measured load. Treat forecasts as assumptions.

Compare the same operation across both designs. Count crossings, serialization, and writes where they matter. Follow a partial failure through retries and recovery. A shorter path that loses durability or expands the impact of a failure can be worse.

Check deploy manifests and operational evidence against the original reasons for each split. Identify what can actually be retired and what other workloads still depend on it.
