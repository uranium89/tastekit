# Delete item

| Operation | Label and behavior |
| --- | --- |
| Remove an association | **Remove from team**. Explain what remains accessible elsewhere. |
| Reversible archive | **Archive rule**. Show where to restore it. An immediate action with Undo works when restoration is reliable. |
| Permanent deletion | **Delete rule**. Identify the record, affected dependencies, and loss of access. Use a review step with a safe initial focus. |
| Blocked deletion | Explain the dependency or permission and provide the available resolution, such as transferring ownership. |

Separate destructive actions from Save. Reserve typed confirmation for especially costly or ambiguous targets. Give any recovery deadline and restore path.

## Confirmation example

> **Delete “Gateway slow requests”?**
>
> This stops future evaluations for this rule. Existing incident history stays available. This action cannot be undone.
>
> **Cancel** · **Delete rule**

Verify the consequences before using this copy. For [irreversible changes](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html), focus Cancel. Escape cancels before commitment. Prevent repeat submission and explain whether an in-flight action can still be stopped.

## After the decision

- **Cancel** returns to the original item and restores focus. The item and counts remain unchanged.
- **Success** removes the confirmed ID, updates totals, and announces the outcome. Prefer the next visible record, then its predecessor. If the current page empties, use the preceding valid page. If no results remain, offer clear filters or a relevant first-use action.
- **Failure** leaves the item available with an explanation. Reconcile an unknown result before offering another destructive request. On a bulk operation, name the scope and separate successes, failures, and blocked items.

**Check** — With two similarly named rules, cancel deletion of the second. Reopen it and confirm. Only that ID disappears, its neighbor is usable by keyboard, and no other rule changes.
