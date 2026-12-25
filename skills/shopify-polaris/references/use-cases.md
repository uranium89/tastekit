# Shopify · The merchant changes products before saving

## Documented behavior

Shopify's [Save Bar API](https://shopify.dev/docs/api/app-home/latest/apis/user-interface-and-interactions/save-bar-api) provides automatic form tracking or programmatic control for custom state. Choose one owner per form. Its leave-confirmation mechanism lets an embedded app check for unsaved changes before navigating. The [Polaris table](https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/table) adapts structured records to a list on small screens.

## Apply to a catalog

| Task | tastekit adaptation | Reason |
| --- | --- | --- |
| Admin dashboard | Link a count of unpublished products to the matching filtered index. | Merchants need the next product to work on. |
| Create | Distinguish creating a draft product from making it visible. Explain the scope of any publication action. | A newly saved resource and a customer-visible listing can be different states. |
| Inspect | Put title, variant identity, and visibility close together. | Similar products can have different publication and inventory rules. |
| Edit | Keep a saved baseline and a working copy. Show one save bar while different. | Avoid several competing controls for one resource. |
| Delete | If pending work exists, clarify whether it will be lost. Name the exact product or variant and verified effects on its listings. | Discarding edits and removing a product have different effects. |
| Grid or table | Keep title, state and main action in the compact list. Use an image grid when recognizing variants is the task. | The mobile layout should preserve the merchant's decision. |

## Test the boundary

Open [the local editor](../assets/product.html). Change the title to “Linen tote”, change visibility and try Save. The deliberate sample rejection leaves both fields intact. Choose Products and keep editing. Discard and verify both fields reset. Now save a different name and leave without another prompt.

The example uses an in-memory baseline, a simulated name conflict and an in-app navigation button. Those are teaching choices. A host app may support duplicate titles. For independent instant preferences, a page-wide save decision can introduce unnecessary work.

## State and action matrix

| State | Allowed actions | Locked actions | Recovery path |
| --- | --- | --- | --- |
| Clean (draft == baseline) | Edit fields, Navigate freely | Save bar hidden | No leave prompt needed |
| Dirty (draft != baseline) | Save, Discard, Leave (prompts) | Silent navigation losing edits | Keep editing or Discard to baseline |
| Save rejected | Edit fields, Save again, Discard, Leave (prompts) | Clearing rejected input | Draft stays editable with alert message |
| Saved | Navigate freely | Save bar hidden | Baseline advances to confirmed version |

## Focus and accessibility contract

- Keep the save bar reachable by keyboard and screen readers without trapping focus away from the form.
- Announce save rejection via `role="alert"` and move focus to the error summary or rejected field.
- Return focus to the **Back** / navigation trigger if the merchant chooses **Keep editing**.

## Microcopy and token intent

- Keep save-bar controls short and paired: **Save** / **Discard**; leave modal uses **Keep editing** / **Discard**.
- Semantic intent mapping: `surface.subdued` for saved baseline context, `status.critical` for rejected save banner, `action.primary` for **Save**.

## Adopt the system vs. borrow the pattern

- **Adopt Polaris directly** when building inside Shopify's app ecosystem where matching merchant admin chrome is an explicit requirement.
- **Only borrow Polaris-shaped patterns** (dirty-state save bar, leave guard, resource index) for mid-size SaaS teams (10–100 engineers) building their own product brand on local components and semantic tokens. Use `$design-system-selection` before pulling Polaris into a non-Shopify codebase.
