# Search and filters

- **Scope** — Name searchable fields. In alert rules, match name or service within the chosen state. Treat whitespace alone as an empty query. For multiselect filters, default to any option within a group and every active group across groups.
- **Feedback** — Separate global totals from filtered results. Keep the applied count visible when the filter panel closes. For staged edits show Apply and Cancel. For immediate filtering, [announce the result count](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) without moving focus.
- **Requests** — Ignore stale responses, including errors. Mark the previous list as updating while awaiting new results.
- **Return** — Preserve compatible filters and sort across scope changes, detail, edits, layout switches and Back. Put shareable, non-sensitive state in the route when supported.
- **Recovery** — Explain when a changed record leaves the results. Offer to remove one filter or reset all. Show first-use guidance only for an empty collection.

**Check** — Choose Paused, search for a service with no paused rules, then clear only the search. The paused subset returns. Clear all filters and reconcile the count with the workspace.
