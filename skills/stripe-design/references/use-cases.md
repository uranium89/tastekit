# Stripe · Why Delete disappears

## Documented product behavior

The [Stripe Dashboard invoicing guide](https://docs.stripe.com/invoicing/dashboard) describes creating an invoice, choosing a customer, adding line items, and selecting delivery or collection. Exiting the editor saves a draft. The [invoice lifecycle](https://docs.stripe.com/invoicing/overview) distinguishes draft, open, paid, void, and uncollectible states. Finalization constrains editing. An eligible standalone draft can be deleted. Voiding an unpaid invoice changes its status and preserves its record.

## Try a transition

Open [One-off invoices](../assets/invoices.html). The example models a subset of the lifecycle using local data. The review step, amounts and controls are tastekit choices. It never sends an invoice or processes a payment.

| User intent | tastekit adaptation | Design consequence |
| --- | --- | --- |
| Admin dashboard | Lists invoices by identity, state and amount. | Someone returning after an interruption can distinguish an unfinished draft from a collectible invoice. |
| Create item | Assigns a local ID and opens a draft. Back returns to the saved draft in the list. | Separate the start of work from the external commitment. |
| Edit item | Changing seats updates quantity × unit price. Invalid quantity blocks review. | Keep the object editable until its consequences can be verified. |
| Review and finalize | Names the customer, amount, and lock boundary. Keep editing returns to the same draft. | The primary action names the transition. Opening a preview commits nothing. |
| Remove a draft | Delete removes an eligible draft after confirmation. | Distinguish disposal of unfinished work from canceling an issued document. |
| Correct a finalized record | The example offers Void on an open invoice. The void record stays visible. Paid and void are read-only here. | Derive the next action from status and permissions. Check the host for other valid corrections. |
| Grid or table | Summary cards can group by state. Use aligned rows for reconciling individual amounts. | Preserve account, currency, period, and record IDs when drilling into a total. |

**Counterexample.** A person changes the title of a private note. Adding an invoice-style review step would impose a cost without protecting an external commitment. Use the product's ordinary edit model.

**Acceptance check.** Change draft #41 to four seats, leave, and reopen it. The amount is $48.00. Finalize it. Delete is unavailable. Cancel a void once, then confirm. The same ID is still present with a void status. A backend returning an uncertain outcome would require reconciliation before repeating the action.

## Refunds

[Stripe's refund workflow](https://docs.stripe.com/refunds) distinguishes canceling before completion from refunding a successful payment. Show the remaining refundable amount and prior attempts. Link to a pending refund's status before offering another submission.
