# Data table and pagination

## Identify a row

Lead with a meaningful name and a stable ID when names collide. Keep fields needed for comparison, label units and align numbers. Distinguish missing values from zero. Separate the primary link, checkbox and menu. Name repeated actions by record, such as **Edit gateway rule**.

On the web, provide a caption or accessible name and appropriate row and column headers. Use [sortable header buttons](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/) with `aria-sort` on the active header.

## Preserve position

1. Apply scope, search, filters and sort before pagination. Sort numbers and dates by value. Break ties with a stable key.
2. Reset the page or cursor after a query change. Show “21–40 of 83” for known totals, available directions for cursor-only results.
3. Restore the query, page and scroll position on return. Clamp to the last valid page after deletion. Keep focus stable on refresh.
4. At narrow widths, stack secondary values. For essential side-by-side comparison, contain scrolling in a labeled, keyboard-accessible region and keep row identity visible.

**Check** — Sort 1000, 80 and 120 ms in ascending order. Expect 80, 120, 1000. Filter from page three to one match, open it and return to page one of the filtered results.
