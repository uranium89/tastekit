---
name: stripe-design
description: Design or review Stripe-style billing UX for invoices, pricing, checkout, refunds and payment status. Use for action availability and recovery, excluding API integration.
license: MIT
---

# Stripe

Identify the record, permissions and last confirmed state. For each consequential action, show what changes, what becomes locked and how to verify the result.

- **Invoices** — Use the [invoice lifecycle](references/use-cases.md) to map actions by state. An eligible standalone draft can be deleted. Voiding an open invoice keeps its ID and history. Check which corrections the host supports.
- **Pricing and checkout** — Use [transaction states](references/transactions.md). Keep quantity, billing interval, currency and amount due consistent from selection through confirmation. If the outcome is unknown, check status before offering a retry.

Check interruption before commitment, cancellation during review and correction afterward. In the [invoice example](assets/invoices.html), finalizing removes Delete and voiding preserves the record.
