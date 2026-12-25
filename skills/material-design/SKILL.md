---
name: material-design
description: Design or review Material 3 feedback patterns choosing between immediate Undo snackbars and pre-action confirmation dialogs for reversible vs. permanent actions.
license: MIT
---

# Material 3

Ask before acting only when the mistake cannot be cheaply reversed. Otherwise complete the action immediately and offer a brief, accessible Undo.

- **Reversible action** — Execute at once and show a snackbar naming what changed plus a single **Undo** action. Pause auto-dismiss on pointer hover or keyboard focus.
- **Permanent action** — Block behind a confirmation dialog naming the exact item and consequence before deleting anything.
- **One snackbar at a time** — Replace an older snackbar rather than stacking banners that obscure content or actions.

Consult [feedback rules and adaptations](references/use-cases.md) for timers, focus restoration and edge cases.

In the [inbox example](assets/inbox.html), **Archive** acts immediately with an Undo snackbar while **Delete forever** requires a confirmation dialog.
