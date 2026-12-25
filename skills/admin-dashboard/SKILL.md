---
name: admin-dashboard
description: Design or review admin dashboards and back-office workflows from a metric to the underlying records, including tables, search, filters, pagination and bulk actions.
license: MIT
---

# Admin dashboard

Start with the operator's first decision. Keep only metrics that change what happens next. For each actionable count, specify its scope, freshness, permissions and matching records.

Read the guide for the step being changed.

- [Overview](references/overview.md) — Define the metric and keep independent sections usable when a request fails.
- [Search and filters](references/search-filters.md) — Separate workspace totals from filtered results. Preserve the query on return.
- [Data table](references/data-table.md) — Sort before paging. Keep each action tied to a stable ID.
- [Bulk actions](references/bulk-actions.md) — State whether the command affects this page or all matches. Reconcile partial success.

Verify that a record leaving the filter updates both the count and the focus target. In the [sample dashboard](assets/dashboard.html), activating one of two paused rules leaves the other focused.
