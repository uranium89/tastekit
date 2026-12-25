---
name: grid-layout
description: Design or review responsive UI grids, card collections, dashboard panels and table-to-grid switching. Use for sizing, reading order, overflow and focus across layouts.
license: MIT
---

# Grid layout

Choose a table for column comparison, cards for recognition or panels for related signals. Define whether moving a card changes a field such as status. If it does, provide an equivalent keyboard action.

- For [responsive tracks](references/responsive-grid.md), measure the container after navigation and padding. Derive the minimum width from real content. Check the first width where a column drops.
- For [switching views](references/view-switching.md), derive both layouts from the same ordered records. Preserve filters, selected IDs and the return target.

Keep source and reading order aligned. Use a semantic list with [CSS Grid](https://www.w3.org/TR/css-grid-2/) for ordinary cards. Reserve the [ARIA grid pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) for interactive cells with directional keyboard navigation.

Check [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) with a long title, increased text size, one result and a partial last row.
