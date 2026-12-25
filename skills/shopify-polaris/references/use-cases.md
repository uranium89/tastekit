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
