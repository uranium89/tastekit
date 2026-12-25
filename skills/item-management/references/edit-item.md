# Edit item

Load the saved version for the selected ID before enabling edits. Keep a separate draft. Never substitute create defaults for missing data.

| Model | Interaction | Recovery |
| --- | --- | --- |
| Explicit save | For related fields, keep edits local until **Save changes**. Indicate when there is nothing to save. | **Cancel** restores the original values. Guard dismissal when the draft differs from the saved version. |
| Autosave | For independent reversible changes, communicate saving, saved, and unsaved states. | Retain failed values and provide a retry. Label the exit **Close** when prior changes are already durable. |

Keep changes tied to ID through renaming and reordering. A reverted draft is clean. Explain locked fields separately from loading states.

## Failure and exit

Apply one policy to Cancel, Escape, Back, outside dismissal and switching records. Default to **Keep editing** when changes would be lost. Preserve the draft on failure. For a version conflict, compare affected fields with the latest saved values. Offer review or explicit reload with a warning before discarding work.

Refresh affected rows, details and counts from the confirmed result. Preserve the query and sort. Find moved rows by ID. If the item leaves the results, announce it and focus a neighbor or empty-state action.

**Check** — Change a rule threshold from 450 to 800 ms. Escape and keep editing. The form still reads 800 while the list shows 450. Discard and reopen to see 450. Save a change that moves the rule out of the current filter and verify the new count and focus.
