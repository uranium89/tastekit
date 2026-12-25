---
name: async-feedback
description: Design or review asynchronous UI states including loading, empty, partial failure, error recovery, optimistic updates, Undo and unknown outcomes.
license: MIT
---

# Async feedback

Every asynchronous view needs more than a happy path and a spinner. State clearly what is happening, what already succeeded, and what the user can safely do next.

Read the guide for the transition being designed.

- [State matrix](references/state-matrix.md) — Cover first-use empty, no-results empty, loading, partial, error and unknown outcomes.
- [Optimistic UI and Undo](references/optimistic-undo.md) — Know when it is safe to update before confirmation and how to roll back cleanly.
- [Long-running work](references/long-running.md) — Match feedback to duration and keep existing context usable while jobs run.

Verify that an unknown outcome checks current status before inviting a duplicate submission.
