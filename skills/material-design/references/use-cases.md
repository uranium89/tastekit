# Material 3 · Ask before acting, or act and offer Undo?

## Documented product behavior

[Material Design 3](https://m3.material.io/) distinguishes lightweight [snackbars](https://m3.material.io/components/snackbar/overview) from blocking [dialogs](https://m3.material.io/components/dialogs/overview). Snackbars give brief, single-line feedback after a process finishes and may expose a single text action such as **Undo**. They should never interrupt flow when the action can be safely reversed, and they must never stack. Dialogs interrupt the user to confirm critical or irreversible decisions before execution.

## Try both paths

Open [Inbox](../assets/inbox.html). Choose **Archive** on a message: the row leaves the list immediately, focus moves to the next surviving row (or empty state), and a snackbar appears with **Undo**. Hover or focus the snackbar to pause the timer, then click **Undo** to restore the exact message. Next choose **Delete forever**: a confirmation dialog blocks deletion until confirmed.

## State and action matrix

| Action type | Feedback pattern | Timer / dismissal | Recovery path |
| --- | --- | --- | --- |
| Reversible local change (Archive, Mute) | Immediate update + Snackbar with **Undo** | Auto-dismiss (paused on hover/focus) | **Undo** restores the exact ID and position |
| Consecutive reversible action | Replace current snackbar with latest action | Timer resets for the new message | Latest action is undoable; archive view retains earlier ones |
| Irreversible deletion (Delete forever) | Pre-action Dialog naming item | Explicit **Cancel** or **Delete** only | None after confirm |

## Focus and accessibility contract

- Use `role="status"` (`aria-live="polite"`) for the snackbar container so screen readers announce the completed action without stealing focus.
- Never auto-move focus into a snackbar; users who want Undo must be able to reach it via Tab or shortcut while auto-dismiss pauses on focus-within.
- After archiving a row, move focus to the next row, then the previous row, then the **Restore all** / empty state heading.
- Inside the Delete dialog, default focus to **Cancel** and restore focus to the trigger button if canceled.

## Microcopy and token intent

- Snackbar message states outcome first: *"Archived 'Q3 launch notes'"*, paired with a single verb: **Undo**.
- Do not put **Cancel** or secondary links inside a snackbar; keep dialogs for two-choice decisions.
- Semantic intent mapping: `surface.inverse` / `text.inverse` for snackbar contrast, `action.accent` for **Undo**, `action.danger` for irreversible dialog confirm.

**Counterexample.** Using an Undo snackbar to mask a server-side wire transfer or permanent account deletion gives users a false sense of safety once the timer vanishes or the tab closes.

## Adopt the system vs. borrow the pattern

- **Adopt Material directly** when targeting native Android or products deliberately aligned with Material 3's visual language.
- **Only borrow the Undo snackbar vs. blocking dialog contract** when building custom-branded web SaaS or multi-brand platforms. Framework-shaped Material implementations (e.g., MUI) carry heavy style-override and lock-in costs when your brand diverges; see `$design-system-selection` for headless alternatives.
