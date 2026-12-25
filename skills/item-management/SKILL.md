---
name: item-management
description: Design or review CRUD interactions for individual records, including creation, detail views, editing, validation, draft recovery, archiving and deletion. Exclude backend-only work.
license: MIT
---

# Item management

Identify the object, allowed actions and moment a change becomes durable. Name the object in commands. Choose the relevant flow.

- [Create](references/create-item.md) — Explain consequential defaults, prevent duplicate submissions and reveal the saved item even if a filter excludes it.
- [View](references/item-detail.md) — Bind detail to the selected ID and restore the originating view on return.
- [Edit](references/edit-item.md) — Choose autosave or explicit Save. Define what survives dismissal, conflicts and rejection.
- [Delete](references/delete-item.md) — Distinguish removing an association, archiving and permanent deletion. Offer only supported recovery.

Edit a single independent value inline. Use a [modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) for a short isolated task, a panel for comparison or a route for complex work.

Trace success, cancellation and failure. Check the saved value, visible feedback and next keyboard target after each exit.
