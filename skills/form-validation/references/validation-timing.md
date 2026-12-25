# Validation timing

Choose the earliest moment where the user actually has enough context to be wrong.

| Moment | Best for | Avoid for |
| --- | --- | --- |
| Live (on input) | Remaining character counts, password rule checklists, typed confirmation match | Email format, phone numbers, required fields |
| On blur | Independent format checks after leaving a field | Interdependent fields (start date vs. end date) |
| On submit | Required fields, uniqueness, cross-field rules, server checks | Never skip client-accessible announcements |

- Clear an error as soon as the user fixes the value rather than making them resubmit just to see the red border disappear.
- Distinguish formatting hints (shown persistently under the label) from errors (shown only after an actual mistake).
- Never disable the Submit button solely to hide missing required fields on long forms—allow submit and show the exact gaps in an error summary.
