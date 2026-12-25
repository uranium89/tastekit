# Vercel Geist · What can the user do while a job is in flight?

## Documented product behavior

The [Vercel Geist Design System](https://vercel.com/geist/introduction) prioritizes high-contrast operational clarity for developer pipelines. Vercel's [deployment documentation](https://vercel.com/docs/deployments/overview) distinguishes `Queued`, `Building`, `Ready`, `Error` and `Canceled` states, keeps historical deployments inspectable, and allows [instant rollback](https://vercel.com/docs/instant-rollback) to a previously ready production deployment without rebuilding.

## Try lifecycle transitions

Open [Deployments](../assets/deployments.html). Start a new build to watch it enter `Building`. Cancel it while in flight and confirm the currently **Live** production deployment never changes. Choose **Rollback** on an earlier `Ready` deployment and confirm the Live badge moves to that exact ID while retaining full history.

## State and action matrix

| State | Allowed actions | Locked actions | Recovery path |
| --- | --- | --- | --- |
| Live (Production) | Inspect | Rollback to self, Cancel | Roll back to a different `Ready` deployment |
| Building / Queued | Cancel build, Inspect status | Promote, Rollback to self | Live production remains unaffected |
| Ready (Previous) | Rollback to this, Inspect | Cancel | Instant traffic switch without rebuild |
| Error / Canceled | Inspect error summary, Retry build | Promote to Live | Fix cause and start a new deployment ID |

## Focus and accessibility contract

- Use `role="status"` (`aria-live="polite"`) to announce transitions such as *"Deployment dpl_104 canceled"* or *"Live production moved to dpl_101"*.
- Do not rely on dot color alone; pair every status dot with an explicit text label (`Live`, `Building`, `Ready`, `Canceled`, `Error`).
- When a rollback confirmation or cancel completes, keep focus on the affected deployment card action so keyboard operators stay oriented.

## Microcopy and token intent

- Name both deployment IDs on rollback: *"Switch live production from `dpl_102` to `dpl_101`."*
- Keep build actions concrete: **Start build**, **Cancel build**, **Rollback to this**.
- Semantic intent mapping: `status.live` for active production, `status.pending` for building/queued, `status.error` for failed builds, `text.muted` for canceled history.

**Counterexample.** Hiding the current live version behind a full-screen spinner during a new build leaves operators blind during an outage and makes rollback unreachable.

## Adopt the system vs. borrow the pattern

- **Adopt Geist conventions closely** when building developer platforms or high-contrast observability dashboards that benefit from monochrome operational clarity.
- **Only borrow the non-blocking pipeline state machine** (live stays visible, cancel in-flight only, instant rollback to ready IDs) when your product uses a distinct brand or marketing identity. See `$design-system-selection` for separating product foundations from brand kits.
