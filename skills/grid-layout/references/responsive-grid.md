# Responsive tracks and card anatomy

## Size from the content

Measure the longest essential label, value and action together. Allow secondary metadata to wrap. Subtract navigation and gutters from the available width.

For uniform cards, a starting count is `max(1, floor((available + gap) / (minimum + gap)))`. For example, with a 16rem minimum and 1rem gap at a 16px root, the minimum width is 256px. Two tracks need 528px, three need 800px, and four need 1072px. A 1024px viewport with 240px of navigation and 48px of gutters gives 736px for two cards.

```css
.collection {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.collection > li {
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  overflow-wrap: anywhere;
}
.collection footer { margin-block-start: auto; }
```

Use `auto-fill` to preserve column widths after filtering or `auto-fit` to let cards expand into empty tracks. Stack content below the minimum width. Allow long titles and errors to increase card height.

## Align the repeated decision

- Place the name and an optional state first, the decisive value next, and secondary metadata or actions last. Keep corresponding actions in a consistent place. Use a separate link or button for detail and a sibling for any secondary action.
- When a thumbnail aids recognition, reserve its aspect ratio, provide useful alternative text for meaningful images, and preserve the title when the image fails.
- For dashboard panels, give the most important panel a larger span only when those columns exist. At one column, remove explicit spans or use `grid-column: 1 / -1` for full-width content. A fixed two-column span can create an implicit track and overflow the phone layout.
- Show one collection-level empty state when there are no items. Preserve space for pending content without leaving decorative placeholder cards after a response.

**Check** — Test the container immediately below and at 528px and 800px for the example above. Add a long unbroken name, remove all but one result, and double the text size. The page should reflow, the action should remain reachable, and keyboard order should follow the visual sequence.
