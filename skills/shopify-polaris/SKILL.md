---
name: shopify-polaris
description: Design or review Shopify Polaris merchant forms, product indexes, save bars and navigation with unsaved changes. Exclude store operations and API setup.
license: MIT
---

# Shopify Polaris

Compare the merchant's draft with the last confirmed version of the same resource. Give the form a single owner for save and navigation decisions.

- Show one reachable save bar while the values differ. Reverting all fields hides it.
- On Save, update the baseline only after confirmation. Keep rejected values editable. Discard restores the entire baseline.
- Before leaving with changes, let the merchant keep editing or discard. Reuse the host's navigation guard to avoid double prompts.

Read [Shopify guidance and catalog decisions](references/use-cases.md) for resource lists, publication and removal. Verify Back after a failed save and after a successful one in the host. The [local editor](assets/product.html) simulates rejection for “Linen tote”.
