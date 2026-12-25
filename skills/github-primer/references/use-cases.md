# GitHub Primer · How hard should an irreversible action be?

## Documented product behavior

[GitHub Primer](https://primer.style/) is built for high-stakes developer operations. In GitHub's [repository settings and danger zone](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-repository-settings), irreversible actions such as deleting a repository are visually grouped apart from ordinary settings and require explicit typed confirmation matching the full repository name. Archiving a repository makes it read-only while preserving issues, pull requests and history, and remains reversible.

## Try risk tiers

Open [Repository settings](../assets/repository.html). Toggle visibility, archive and unarchive the repository, then open **Delete repository**. Entering a partial name or trailing space keeps the final button disabled. Only `acme/docs-site` enables permanent deletion. The example runs locally with fictional counts and never touches a real repository.

## State and action matrix

| State | Allowed actions | Locked actions | Recovery path |
| --- | --- | --- | --- |
| Active | Change visibility, Archive, Delete (typed confirm) | Unarchive | Visibility and Archive reverse in place |
| Archived | Unarchive, Delete (typed confirm) | Change visibility (read-only settings) | Unarchive restores write access and history |
| Deleted (simulated) | View summary confirmation | All settings and mutations | None in this flow; state explicitly that history is gone |

## Focus and accessibility contract

- Put **Cancel** first in focus order and focus it (or the confirmation input when typing is required, with clear `aria-describedby` explaining why the button is disabled).
- Announce archived/unarchived state changes via `role="status"` (`aria-live="polite"`).
- Closing the dialog with `Escape` or **Cancel** restores focus to the exact trigger button that opened it and clears the typed string.
- Never rely on red color alone; pair danger styling with an explicit consequence sentence and distinct verb label.

## Microcopy and token intent

- Name the exact target and blast radius: *"Delete `acme/docs-site` and its 14 branches and 38 open issues"*, never *"Are you sure?"*.
- Button verbs match the outcome: **Archive repository**, **Unarchive repository**, **Delete this repository**.
- Semantic intent mapping: `surface.danger` / `border.danger` for the isolated danger zone, `text.muted` for read-only archive notices, `action.danger` disabled until exact string match.

**Counterexample.** Requiring a typed confirmation to remove an empty draft note trains users to copy-paste blindly and weakens the friction where permanent loss actually exists. Use Undo or a single confirmation there instead.

## Adopt the system vs. borrow the pattern

- **Adopt Primer directly** when shipping developer tools or extensions intended to sit cleanly inside GitHub's visual ecosystem.
- **Only borrow the risk-tier pattern** (Archive vs. typed-confirm Danger Zone with blast-radius copy) on top of your own token layer for general SaaS and ops products. Pair with `$design-system-selection` when choosing your base component stack.
