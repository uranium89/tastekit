# Non-negotiable UX invariants

Run this short gate on every UI task routed through `tastekit-mode`. If an item does not apply, note why rather than silently skipping it.

## 1. Recovery and exit survival

- **Name what survives** cancellation, closing, navigation, or failure (nothing, draft, baseline, or issued history).
- **Match friction to risk:** Undo snackbar for fast reversible actions; single confirm dialog for bounded loss; exact typed match for permanent, high-blast-radius deletion.
- **Never discard user input** on a failed validation or rejected server save.

## 2. State completeness

- Handle all applicable states: **Empty** (first use), **Filtered empty** (with clear-filter action), **Loading**, **Partial failure** (exclude already-succeeded IDs on retry), **Error** (actionable recovery copy), and **Unknown outcome** (check status before retrying).
- Never hide an active live/production view behind a full-screen spinner during a background job.

## 3. Forms and validation

- Let users finish typing before flagging errors (`on-blur` or `on-submit`).
- Attach inline messages with `aria-describedby` and mark invalid inputs `aria-invalid="true"`.
- On failed submit, move focus to the error summary or first invalid field.

## 4. Keyboard, focus and announcements

- Every action available by pointer works by keyboard (`Enter`, `Escape`, `Tab`, `Space`).
- Close/Cancel returns focus to the triggering control; Delete/Archive moves focus to the next surviving item, previous item, or empty-state heading.
- Status updates use `role="status"` (`aria-live="polite"`); urgent errors and conflicts use `role="alert"`.
- Never rely on color alone—pair status dots/badges with text labels.

## 5. Tokens and microcopy

- Use semantic role tokens (`surface.*`, `text.*`, `border.*`, `status.*`, `action.*`) instead of raw hardcoded colors when a token system exists.
- Buttons name the exact verb and target (e.g., **Retry 2 selected**, **Delete `acme/docs-site`**), never vague labels like **Submit** or **Are you sure?**.
