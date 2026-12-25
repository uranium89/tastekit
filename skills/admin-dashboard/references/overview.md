# Dashboard overview and states

| Operator question | Show first | Next step |
| --- | --- | --- |
| Which alerts are paused? | Current paused count with a clear workspace scope | Open the same set of paused rules |
| Did failures increase? | Failure rate, denominator, period, and comparison of equal duration | Inspect the interval and affected services |
| What should I handle next? | Queue ordered by urgency and age | Open the first eligible task |

Define each metric. Count a paused rule once regardless of incident volume. Omit percentage changes without a valid baseline. Give charts a short takeaway and access to individual values.

Keep the key signal and its action together. On narrow screens wrap controls and place secondary analysis below the records. Preserve source order.

## Model incomplete data

| State | Display | Next action |
| --- | --- | --- |
| First load | Stable headings and progress in the pending region | Keep independent navigation usable |
| No records yet | Explain what the first record enables | Offer creation to eligible users |
| No matches | Retain the query and filters | Clear or revise them |
| Partial failure | Label the affected metric unavailable and keep valid sections visible | Retry the failed section |
| Refresh failed | Preserve last known values with their time and a stale indication | Retry refresh |
| Access restricted | Use only authorized aggregates and actions | Offer the real access path, when one exists |

Distinguish a measured zero from an unavailable result. When changing workspaces, clear data from the old scope before displaying the new one.

**Check** — Four active and two paused rules total six. Paused opens two records before text filtering. If the summary fails, the table remains usable.

See W3C's [guidance on complex images and charts](https://www.w3.org/WAI/tutorials/images/complex/) and [status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
