---
name: vercel-geist
description: Design or review Vercel Geist-style async deployment lists, in-flight build progression, cancellation and instant production rollback UX. Exclude hosting CLI and API setup.
license: MIT
---

# Vercel Geist

Separate **what is live right now** from **what is currently building**. Keep history intact so recovery does not depend on rebuilding under pressure.

- **Queued or Building** — Offer **Cancel** while work is in flight. Keep the live production deployment clearly marked and untouched.
- **Error or Canceled** — Preserve diagnostic output and offer **Redeploy**. Never promote a failed build to production.
- **Ready (previous)** — Offer **Rollback to this** without requiring a new build. State which deployment becomes live and which one moves off production.

Consult [deployment states and adaptations](references/use-cases.md) for status matrices, focus contracts and microcopy.

In the [deployments example](assets/deployments.html), canceling stops only the active build and rollback switches live traffic to the previous ready deployment.
