---
name: tastekit-mode
description: Automatically route UI and product requests to the right TasteKit UX rules, apply exit/recovery, validation, async-state and accessibility invariants, and verify the result before finishing.
license: MIT
---

# TasteKit mode

Say the UX goal, not the list of skills. This front-door router classifies the task, applies the matching interaction rules automatically, and checks non-negotiable UX invariants before returning.

## Auto-apply loop

1. **Classify the task** — Match the user's goal against [routing table](references/routing-table.md) to pick the right product-study pattern(s) and workflow guide(s). Do not activate on non-UI tasks (pure backend logic, data parsing, CLI-only utilities).
2. **Apply matching rules directly** — If companion skills (`$stripe-design`, `$shopify-polaris`, etc.) are installed, follow them; otherwise apply the compact rules directly from [routing table](references/routing-table.md) and [UX invariants](references/ux-invariants.md).
3. **Check invariants before finishing** — Verify exit/recovery survival, validation timing, async states, focus return targets, announcements, and semantic tokens from [UX invariants](references/ux-invariants.md).
4. **Report concisely** — Follow [output contract](references/output-contract.md) so the user sees which UX rules were applied, what was intentionally avoided, and any untested edge cases.

Read the guides inside this folder when executing each step:

- [Routing table](references/routing-table.md) — Intent-to-pattern map across all 9 product studies and 7 workflow guides, plus anti-triggers.
- [UX invariants](references/ux-invariants.md) — Non-negotiable checks for recovery, forms, async states, keyboard focus and tokens.
- [Output contract](references/output-contract.md) — Proof-of-work summary format without turning every answer into an essay.

Check that every UI change explicitly accounts for **failure/cancel survival**, **keyboard focus**, and **one observable check** before you declare it done.
