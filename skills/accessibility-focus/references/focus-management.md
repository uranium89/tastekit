# Focus management

- **Opening a modal dialog** — Move focus to the first interactive control (or **Cancel** for destructive confirmations) and trap `Tab` inside the dialog. Prefer native `<dialog>` with `showModal()`.
- **Closing a modal or popover** — Restore focus to the exact trigger element that opened it.
- **When the focused item disappears** (archived, deleted, or filtered out):
  1. Focus the next surviving item in the same list.
  2. Otherwise focus the previous surviving item.
  3. Otherwise focus the empty-state heading (`tabindex="-1"`) or **Clear filters** control.
- **Never dump focus to `<body>`** silently after an action.
