---
name: github-primer
description: Design or review GitHub Primer-style danger zones, risk-tiered confirmations and irreversible repository or workspace actions. Exclude Git CLI and GitHub API operations.
license: MIT
---

# GitHub Primer

Match confirmation friction to the blast radius and reversibility of the action. Never make every destructive button equally easy—or equally tedious.

- **Reversible change** — Visibility, labels or status can use a single clear confirmation naming the new state.
- **High-impact reversible** — Archive or suspend stops activity while keeping history intact. Explain how to restore it later.
- **Irreversible removal** — Require an exact typed match of the target's identifier before enabling the commit button. Disclose dependent resources that will also disappear.

Consult [risk tiers and adaptations](references/use-cases.md) for state rules, focus contracts and microcopy.

In the [repository settings example](assets/repository.html), Archive stays recoverable while Delete unlocks only when `acme/docs-site` matches exactly.
