# Atlassian Design · Should this edit happen inline or in a modal?

## Documented product behavior

The [Atlassian Design System](https://atlassian.design/) emphasizes collaborative work-item editing. Its [Inline Edit component](https://atlassian.design/components/inline-edit/usage/) separates a compact **read view** from an **edit view** with explicit confirm and cancel controls. It recommends inline editing for single, independent fields (summary, estimate, assignee) and a modal or full form when fields depend on each other or carry significant risk.

## Try inline edit and conflict recovery

Open [Ticket inline edit](../assets/ticket.html). Click or press Enter on the title to edit, press `Escape` to revert, or enter an empty title to verify inline validation keeps edit mode open. Toggle **Simulate concurrent update**, edit the title and click **Save**: a conflict banner compares both versions and waits for an explicit choice (**Keep my edit** or **Load latest**).

## State and action matrix

| State | Allowed actions | Locked actions | Recovery path |
| --- | --- | --- | --- |
| Read view | Activate field to edit (if permitted) | Save / Cancel | Shows last confirmed value |
| Edit view | Edit input, Save (`Enter`), Cancel (`Escape`) | Concurrent field overwrite | Cancel reverts to read view without network write |
| Validation error | Fix input, Cancel | Commit invalid value | Keeps edit view open with draft intact and `aria-invalid="true"` |
| Version conflict | Keep my edit, Load latest | Silent last-write-wins | Displays both values side by side before choosing |

## Focus and accessibility contract

- The read view trigger must be a real `<button>` with an accessible label (e.g., *"Edit Summary"*).
- Entering edit view focuses the input; canceling (`Escape` or Cancel button) restores focus to the read view button for that exact field.
- Attach inline validation errors with `aria-describedby` and announce conflicts via `role="alert"`.
- Maintain a clear pointer alternative for every keyboard action (`Save` and `Cancel` buttons remain visible).

## Microcopy and token intent

- Validation explains how to fix the field: *"Summary cannot be empty"*, not *"Invalid input"*.
- Conflict copy names both sources: *"Another edit changed this field to … Your draft is still here."*
- Semantic intent mapping: `surface.raised` for active edit field, `border.focus` for edit mode, `border.danger` for invalid or conflicted state.

**Counterexample.** Splitting a dependent billing address or multi-field workflow rule into five separate inline edits creates half-saved invalid states. Group interdependent fields behind a single Save.

## Adopt the system vs. borrow the pattern

- **Adopt Atlassian Design packages** when building Jira/Confluence Marketplace apps that must match Atlassian's host UI.
- **Only borrow the inline-edit and stale-conflict contract** for independent collaborative products; build the markup on code-owned or headless primitives with your own tokens (`$design-system-selection`).
