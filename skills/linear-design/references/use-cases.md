# Linear · What happens when work gets interrupted?

## Documented product behavior

Linear's [issue guide](https://linear.app/docs/creating-issues) describes two paths. Navigating away during creation keeps temporary work on the current client and restores it on the next create. Explicitly closing the composer offers to save a draft accessible from Drafts. The guide also separates the highlighted issue from the selected set, allows inline editing, and exposes commands through more than one input method.

The [Inbox](https://linear.app/docs/inbox) supports moving through items while taking actions. [Board layout](https://linear.app/docs/board-layout) offers another presentation of a view. The [deletion and archive guide](https://linear.app/docs/delete-archive-issues) explains undo, restoration from recently deleted issues, and the limits of recovery.

## Try an interruption

Open [Issue drafts](../assets/drafts.html). Type “Investigate slow checkout”, choose My issues, then New issue. The title returns without a saved draft in the sidebar. Press Escape, choose Save draft and reopen from Drafts. The demo keeps a single draft in memory. It illustrates routing, without simulating cross-device storage or retention.

## Adapt the workflow

| Situation | Interaction to adapt | Check |
| --- | --- | --- |
| Admin dashboard | Start from a saved view and a queue of decisions. Put common filters, grouping and display controls near the list. | After the third action the operator still knows which view is active. |
| Create item | Use a composer over the current context. Distinguish temporary interruption, intentional saving, and explicit discard. | Navigating away does not create a real issue. Reopening never silently replaces unfinished text. |
| Inspect or select | Arrow keys move focus within the list. Selection marks a separate set. Offer a visible way to perform keyboard commands by pointer. | Opening a record does not silently add it to a bulk change. |
| Edit item | Change one property inline. Use a larger editor when several properties must agree. Restore position by record ID after reordering. | Standard text-editing keys still work inside fields. A failed update retains the proposed value. |
| Delete item | For a recoverable removal, preserve a route to Undo or a recently deleted collection. Archive retains a different meaning. | Undo restores the correct ID. If recovery is unsupported, make the permanent consequence explicit first. |
| Grid layout | A board column can represent status or owner. If moving a card changes a property, expose that change through a menu too. | Switching list and board keeps the query. Moving a card updates the corresponding field in both views. |

## Check keyboard triage

1. Select two items and focus a third. **Assign 2 issues** must affect the selected IDs even when invoked by shortcut. Use one handler for keyboard, menu and pointer. Disclose hidden selections after a filter change.
2. Scope arrows and single-letter commands to the queue. Preserve text editing, modifier shortcuts and menu navigation. Escape closes the topmost surface. Restore focus to its trigger.
3. Resolve the last matching row. Keep the query and focus **Clear filters**. On a rejected update, restore only the affected record, preserving subsequent changes.

On the web, use a [disclosure button](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) for inline detail. Follow the [dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) for a modal.

**Limit.** Resuming a draft must never replay a submission.

## State and action matrix

| State | Allowed actions | Locked actions | Recovery path |
| --- | --- | --- | --- |
| Composing (navigated away) | Switch views, Resume composer | Added to live queue | Temporary input returns on next create |
| Deliberately closed | Save draft, Keep writing, Discard | Silent queue creation | Saved draft appears in Drafts |
| Queued / Triaging | Focus, Select, Edit inline, Archive/Delete | Single-letter keys while typing | Undo or recently deleted (where supported) |

## Focus and accessibility contract

- Keep highlighted focus, open detail and bulk-selected IDs separate.
- After an item leaves the active view, focus the next surviving row, then the previous row, then **Clear filters**.
- `Escape` closes only the topmost surface (menu before dialog before page exit) and restores focus to its trigger.

## Microcopy and token intent

- Name each close choice explicitly: **Save draft**, **Keep writing**, **Discard**.
- Semantic intent mapping: `surface.overlay` for composer, `border.focus` for keyboard-active row, `surface.selected` for multi-select set, `text.muted` for saved draft counts.
