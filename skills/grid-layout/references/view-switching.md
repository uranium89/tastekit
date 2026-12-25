# Switch between table and grid

Offer a switch when the tasks differ, such as comparing thresholds in a table and recognizing services by card. For width changes alone, try reflow first.

| Record attribute | Table | Card |
| --- | --- | --- |
| Identity | Row header or linked name | Heading or primary button |
| State | Labeled status column | Textual state beside or above the title |
| Key value | Aligned number with units | Prominent value with its label |
| Action | Named row action | Consistent footer action |

## Change presentation only

1. Use a labeled group of buttons with a persistent selected state or a native single-choice control. Maintain visible focus and an accessible name for icon-only options.
2. Derive both views from one ordered result set. Preserve query, filters, sort, page or cursor, selected IDs, and open record where supported. Keep sort available when a sortable column disappears.
3. Keep focus on the activated switch. If a resize replaces the focused element, use the record ID and action to find its equivalent. Render only the active view or hide the inactive one from interaction and assistive technology.
4. If pagination changes with density, anchor the new page to the first visible record. When returning from detail, restore the record in the active presentation. Scope saved preferences to the appropriate account or workspace.

**Check** — Find the second result for a service, switch to grid, and open it. Return and switch back to table. The query, order, and identity are unchanged. Tab should never reach a control in the hidden view.
