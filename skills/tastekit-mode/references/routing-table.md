# Intent-to-UX routing table

Match the user's goal to the primary decision below. Apply **one** recovery/exit model per flow, plus any relevant cross-cutting guides. If companion TasteKit skills are installed, consult them by name; otherwise use the rule column directly.

## Product interaction patterns

| User goal / trigger | Skill | Core rule to auto-apply |
| --- | --- | --- |
| Draft vs. issued/audited records, billing, invoices, plan totals | `$stripe-design` | Delete uncommitted drafts freely; preserve issued/audited records via Void/Retain with identical ID and history. Keep pricing math identical across summary and CTA. |
| Interruption, switching views mid-creation, keyboard triage | `$linear-design` | Distinguish temporary in-memory resumption from closing to a Drafts queue. Keep active query/filter when a row disappears and move focus to the neighbor or empty state. |
| Native iOS/iPadOS/macOS settings, sheets, Dynamic Type | `$apple-hig` | Cancel discards only the bounded sheet task; unrelated live preferences stay applied. Never clip translated labels at large text sizes; keep hit area distinct from fixed row height. |
| Multi-field resource form with server baseline, dirty edits | `$shopify-polaris` | Track one baseline vs. working copy. Show a single save bar when dirty, block silent navigation, and keep rejected edits editable. |
| Multi-row selection, bulk commands, partial retry | `$ibm-carbon` | Enter batch mode with explicit count and `indeterminate` header checkbox; disable competing row actions; exclude succeeded IDs from retry. |
| Dangerous/irreversible repo or workspace actions | `$github-primer` | Separate reversible Archive from permanent Delete. Require exact typed match and state blast radius before enabling confirm. |
| Reversible local actions (archive, mute) vs. permanent delete | `$material-design` | Execute reversible actions immediately with an Undo snackbar (pause auto-dismiss on hover/focus, never stack). Reserve blocking dialogs for irreversible loss. |
| Inline single-field edit, collaborative work items | `$atlassian-design` | Keep read and edit views distinct. `Enter` saves, `Escape` reverts, invalid input stays in edit mode. Never silently overwrite stale versions—show both and ask. |
| Long-running builds, deploys, jobs with live traffic | `$vercel-geist` | Keep the live production state visible and rollback-ready while a build is in flight. Offer Cancel only on queued/building jobs. |

## Cross-cutting workflow rules

| User goal / trigger | Skill | Core rule to auto-apply |
| --- | --- | --- |
| Dashboard metrics, filters, sorting, bulk scope | `$admin-dashboard` | Every count links to its exact filtered subset. Bulk actions state scope and exact count before committing. |
| Create, detail, edit, rename, delete lifecycle | `$item-management` | Invalid submits keep drafts. Renaming inside a filtered list must handle items leaving the view. Deletion names the exact target. |
| Responsive card grids, list/grid switching | `$grid-layout` | Size tracks to available panel width (`min` card width + gap). Preserve sort, selection and focus across view switches. |
| Form validation, errors, multi-step review | `$form-validation` | Validate on blur/submit (not mid-keystroke scolding). Preserve all input on error, pair inline messages via `aria-describedby`, and link an error summary. |
| Loading, empty, partial, error, unknown outcomes | `$async-feedback` | Distinguish empty vs. filtered-empty. Never mask unknown outcomes as success; verify status before retry. |
| Keyboard focus, modals, live regions, touch targets | `$accessibility-focus` | Trap focus inside modals, return focus to trigger (or surviving neighbor) on close/delete, announce updates via `aria-live="polite"` / `role="alert"`. |
| Choosing UI library, tokens, multi-brand, AI-readiness | `$design-system-selection` | Match foundation to team shape (`shadcn`/Tailwind for small teams, custom token layer for mid-size, Carbon-shaped for enterprise, headless + atomic tokens for multi-brand). |

## Anti-triggers (do not auto-apply)

Skip UX rules and work normally on requests that have no UI or interaction surface—such as date parsing, webhook retries, SQL queries, API serialization, or pure build-config edits.
