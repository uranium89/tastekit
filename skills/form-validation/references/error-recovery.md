# Error recovery

When a form fails validation or is rejected by the server:

1. **Preserve every input** — Never reset the form or wipe sensitive non-secret fields on failure.
2. **Error summary at top** — Render a focusable summary (`role="alert"` or focused heading with `tabindex="-1"`) listing every problem in field order. Each item links directly to the matching input ID.
3. **Inline field message** — Set `aria-invalid="true"` on each invalid control and connect its message via `aria-describedby`.
4. **Actionable wording** — State what to change: *"Enter an amount between 1 and 100"*, not *"Invalid value"*.
5. **Reconcile server errors** — Map API field errors onto the same inline slots. Show unmapped errors in the top summary with a retry option when safe.
