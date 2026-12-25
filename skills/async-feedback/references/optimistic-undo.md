# Optimistic UI and Undo

Use optimistic updates only when:
1. The action is locally predictable and reversible (e.g., star, toggle, archive, reorder).
2. A server rejection can restore the exact prior record without losing unrelated edits made afterward.
3. The user gets an immediate, quiet confirmation (**Undo** snackbar or toggled state).

Never use optimistic UI for:
- Financial charges, refunds, or irreversible deletions.
- Actions gated by server-side contention (inventory reservation, unique slug claim) where rejection is common.

Prevent accidental duplicate requests: disable or debounce the active trigger while the request is in flight, or use idempotency keys when retrying.
