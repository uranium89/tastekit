---
name: ibm-carbon
description: Design or review IBM Carbon data tables with expandable rows, selection, batch actions and partial failure. Use when commands switch between one record and a selected set.
license: MIT
---

# IBM Carbon

Describe which commands are available at each step.

1. **Browse** — Expand a row for inspection without selecting it.
2. **Select** — Show a batch bar with the count, disable conflicting row actions and expose partial selection on the header checkbox. Distinguish page, explicit IDs and all matches. Cancel clears selection without changing records.
3. **Execute** — Confirm the eligible count and disclose blocked rows. Reconcile by ID. Keep confirmed failures available for retry and check unknown outcomes first.

See [Carbon guidance and adaptations](references/use-cases.md) for collection and record actions. Check that a second retry excludes accepted jobs. In [Failed imports](assets/jobs.html), only Catalog should remain selected.
