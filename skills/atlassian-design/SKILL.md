---
name: atlassian-design
description: Design or review Atlassian-style inline editing, read/edit view transitions and optimistic version conflict resolution for collaborative work items.
license: MIT
---

# Atlassian Design

Use inline editing when a single independent value changes in context. Use a modal or dedicated editor when several fields must be validated and saved together.

- **Read view to edit view** — Show an obvious edit affordance on hover and keyboard focus. Keep the saved value visible until the user commits.
- **Explicit keyboard contract** — `Enter` confirms a single-line field, `Escape` reverts without saving, and validation failure keeps edit mode open with the typed input intact.
- **Stale version conflict** — If another collaborator updated the record while editing, never silently overwrite. Offer **Keep my edit** or **Load latest** and show both values.

Consult [inline edit rules and adaptations](references/use-cases.md) for conflict handling, focus contracts and microcopy.

In the [ticket example](assets/ticket.html), `Escape` reverts an inline edit and a simulated conflict requires an explicit choice before overwriting.
