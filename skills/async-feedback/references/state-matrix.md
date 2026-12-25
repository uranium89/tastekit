# State matrix

| State | What to show | Primary action | Avoid |
| --- | --- | --- | --- |
| First-use empty | What belongs here and why it helps | Create first item / import | Showing "No results found" before any data exists |
| No-results empty | Echo the active query or filter | Clear filters | Deleting the search term automatically |
| Loading | Layout-preserving skeleton or calm inline label | Keep navigation usable | Full-page blank screen that jumps on load |
| Partial success | Exact succeeded vs. failed IDs | Retry failed only | Retrying items already accepted |
| Retryable error | What failed + preserve user draft | Retry / dismiss | Generic "Something went wrong" |
| Unknown outcome | Connection interrupted / timeout warning | Check status first | Blindly re-submitting a payment or mutation |

Keep independent sections usable when one request fails—one broken metric card should not block the records table.
