# Output contract

Keep the UX report short, concrete and verifiable—modeled on proof-of-work rather than long essays.

When finishing a task in `tastekit-mode`, include:

1. **Rules applied** — 1–3 bullet lines naming the routed pattern(s) (e.g., `$shopify-polaris` dirty save bar + `$form-validation` error summary).
2. **Avoided / tradeoffs** — One line noting any anti-pattern intentionally skipped (e.g., avoided blocking dialog for reversible Archive; avoided silent last-write-wins).
3. **Observable check** — One concrete interaction the user (or browser test) can verify immediately (e.g., *"Edit title, trigger failed save, verify typed text survives and focus moves to the error summary."*).
4. **Untested / open assumptions** — Any state, viewport or backend behavior not yet verified.

If the user asks for a review only (no edits), do not modify files—report the findings in the same four compact lines.
