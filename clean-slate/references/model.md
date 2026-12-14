# Model

State what must always be true. Try to construct a row, object, or event sequence that the current model accepts even though it violates that rule. Check which layer actually prevents it today. Show why the proposed representation rejects the same case.

Identify the authoritative fact and who can change it. Trace lifecycle transitions and guards where order matters. Derive read values from those facts and trace which duplicate writes or reconciliation paths disappear.

Distinguish recomputable values from historical snapshots, concurrency controls, and audit obligations. Test the cost of recomputation before dropping a cache. For live data, identify records that cannot be migrated unambiguously.
