# IBM Carbon · One command, several records

## Documented behavior

The [Carbon data table guidelines](https://carbondesignsystem.com/components/data-table/usage/) describe selectable and expandable rows. The header checkbox can indicate a subset. Entering batch mode exposes commands at the table level and disables individual row menus and actions. This makes a change in command scope visible before execution.

## Apply to an operations console

| Task | tastekit adaptation | Failure to check |
| --- | --- | --- |
| Admin dashboard | Open the failed imports table from the failed-job count. Preserve the scope while expanding diagnostics. | A status count includes jobs outside the visible workspace. |
| Create | Put a single new import in the browse toolbar. Keep its scope independent from selected rows. | New import inherits the selected set as targets by accident. |
| View | Let expansion reveal errors without selecting the job. | Reading details changes the batch count. |
| Edit | Keep row actions available in browse mode. Expose only applicable group actions after selection. | A row edit and batch update compete over a single record. |
| Delete | Show the affected count and any blocked rows before committing. Reconcile outcomes by stable ID. | Retrying failures also resubmits successful deletions. |
| Grid layout | Prefer a table for comparison. If a compact card layout is needed, retain explicit checkboxes, the count and the same selection model. | A layout change silently clears or expands the selection. |

## Test partial recovery

In [Failed imports](../assets/jobs.html), select one row and inspect the mixed checkbox and disabled row commands. Select all and retry. Two jobs queue. Catalog remains selected because the first attempt failed. Retry only Catalog. No eligible jobs should remain.

The controlled failure, retry policy and job data are local teaching choices. A provider with uncertain outcomes needs a status check before retry. For a collection used only for browsing, omit selection mode until a real multi-record task exists.

## State and action matrix

| Mode | Allowed actions | Locked actions | Recovery path |
| --- | --- | --- | --- |
| Browse | Expand row details, Single-row Retry | Batch command bar hidden | Selecting any row enters Batch mode |
| Batch (1+ selected) | Batch Retry, Select all/none, Cancel | Individual row actions disabled | Cancel clears selection without changing data |
| Partial completion | Retry remaining failed IDs | Resubmitting already-queued IDs | Only confirmed failures remain selected |

## Focus and accessibility contract

- Expose mixed selection with the native `indeterminate` property on the header checkbox.
- Announce batch selection counts and partial-failure summaries via `role="status"` (`aria-live="polite"`).
- When Cancel exits batch mode, keep keyboard focus on a sensible control (e.g., the first row checkbox or toolbar trigger).

## Microcopy and token intent

- State the exact count and scope in the batch bar: **Retry 2 selected** (or **1 failed job remains selected**).
- Semantic intent mapping: `surface.selected` for active batch bar, `status.error` for failed rows, `text.disabled` for suspended row actions during batch mode.

## Adopt the system vs. borrow the pattern

- **Adopt a Carbon-shaped architecture** when you have an enterprise portfolio (100+ engineers, multiple platforms or strict governance, versioning and accessibility contracts).
- **Only borrow the batch/partial-retry pattern** for solo startups or mid-size SaaS teams using `shadcn/ui` or headless primitives with their own semantic tokens. Avoid adopting Carbon wholesale just to get a data table. Use `$design-system-selection` to weigh the organizational cost.
