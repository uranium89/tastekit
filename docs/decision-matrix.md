# UX decision matrix

Use this quick reference to match a product situation to the right TasteKit skill and interaction pattern.

## Choosing the right recovery or exit model

| Pattern | When to use | What survives? | Primary study |
| --- | --- | --- | --- |
| **Delete draft** | Uncommitted work with no external side effects | Nothing (removed after confirm) | [stripe-design](../skills/stripe-design/SKILL.md) |
| **Void / Retain** | Issued or audited records that must stay in history | Record ID, amount and status history | [stripe-design](../skills/stripe-design/SKILL.md) |
| **Temporary draft** | Switching views mid-creation to look something up | Unsubmitted input on the client | [linear-design](../skills/linear-design/SKILL.md) |
| **Save draft on close** | Deliberately exiting before ready to submit | Draft stored in Drafts queue | [linear-design](../skills/linear-design/SKILL.md) |
| **Cancel sheet** | Bounded task separate from live preferences | Unrelated preferences stay applied | [apple-hig](../skills/apple-hig/SKILL.md) |
| **Save bar + leave guard** | Multi-field resource form with a server baseline | Rejected edits stay editable | [shopify-polaris](../skills/shopify-polaris/SKILL.md) |
| **Batch partial retry** | Multi-row command where some records succeed | Accepted IDs excluded from retry | [ibm-carbon](../skills/ibm-carbon/SKILL.md) |
| **Archive vs. typed confirm** | High-impact reversible vs. permanent loss | Archive keeps history; Delete clears it | [github-primer](../skills/github-primer/SKILL.md) |
| **Undo snackbar** | Fast, local, reversible actions (archive, mute) | Restores exact item and position | [material-design](../skills/material-design/SKILL.md) |
| **Inline edit + conflict** | Single independent field edited collaboratively | Both remote and local drafts shown | [atlassian-design](../skills/atlassian-design/SKILL.md) |
| **Cancel build / Rollback** | Long-running async pipelines with live traffic | Live production stays untouched | [vercel-geist](../skills/vercel-geist/SKILL.md) |

## Cross-cutting workflow guides

| Need | Skill |
| --- | --- |
| Dashboard metrics, filters, table sorting & bulk scope | [admin-dashboard](../skills/admin-dashboard/SKILL.md) |
| Record creation, detail, editing & deletion lifecycle | [item-management](../skills/item-management/SKILL.md) |
| Responsive card grids, sorting & list/grid switching | [grid-layout](../skills/grid-layout/SKILL.md) |
| Validation timing, error summaries & multi-step reviews | [form-validation](../skills/form-validation/SKILL.md) |
| Empty/loading/partial/error/unknown states & optimistic UI | [async-feedback](../skills/async-feedback/SKILL.md) |
| Focus traps, roving tabindex, `aria-live` & touch targets | [accessibility-focus](../skills/accessibility-focus/SKILL.md) |

Reference inspiration: [DesignSystems.one](https://www.designsystems.one/design-systems).
