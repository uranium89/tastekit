# Keyboard contracts

- **Scope single-letter shortcuts** (`e`, `d`, `j`, `k`) to non-editable containers. Never intercept them while focus is inside `<input>`, `<textarea>`, `<select>`, or `contenteditable`.
- **Topmost surface owns `Escape`** — Close the popover before the dialog, and the dialog before exiting the page.
- **Roving tabindex for dense lists/grids** — Keep the container a single Tab stop and move between items with arrow keys when appropriate.
- **Always expose visible controls** for keyboard shortcuts so pointer and touch users have parity.
- **Preserve OS and browser shortcuts** (copy, undo, refresh, zoom, tab switching).
