# Selection and bulk actions

1. Label each checkbox with the record name. The [header checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) covers eligible rows on this page. Show a mixed state for partial selection. Opening details or moving focus leaves the selection unchanged.
2. Distinguish **Select 20 on this page** from **Select all 143 matching rules**. Tie selection to IDs or a query snapshot. Explain exclusions and whether new matches join. When filters change, announce a reset or disclose hidden selections and offer Clear.
3. Show the count and applicable commands without covering the focused row. For consequential actions, confirm the eligible count, blocked items and recovery policy.
4. Prevent conflicting submissions. Reconcile results by ID, including permission changes. Update totals for successes. Retain confirmed failures for retry. Check uncertain results separately and restore focus.

**Check** — Select 20 rules with two blocked. Offer to pause 18. If 17 succeed, report each group and retry only the one failed eligible rule.
