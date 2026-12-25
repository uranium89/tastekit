# Create item

Place Create near the collection title or in a first-use empty state. A filtered empty result needs Clear filters. Respect permissions before offering creation.

Start with identity and scope. Order dependent choices by availability. Show units, constraints and any default that publishes, bills or sends a notification. When duplicating an item, clear identity and history and keep the new name editable.

## Example alert rule

| Field | Control and rule | Example feedback |
| --- | --- | --- |
| Rule name | Required text, trim whitespace. In this example names are unique in a workspace. | “A rule named API latency already exists. Choose a different name.” |
| Service | Select one available service. Preselect it if creation started from that service. | “Choose the service this rule monitors.” |
| Latency threshold | Whole milliseconds, with a visible unit and range | “Enter a whole number from 1 to 60000.” |
| Active | Explicit switch or checkbox with a description of the effect | “Active rules evaluate new requests.” |

## Submit and return

- Label the actions **Create rule** and **Cancel**. Preserve invalid entries and [associate corrections with fields](https://www.w3.org/WAI/tutorials/forms/notifications/). Focus the first error or a linked summary. Clear errors when corrected.
- Show progress and block repeat submits. Attach a rejected name to its field. For a timeout, check whether creation succeeded before retrying.
- On confirmation, refresh counts, announce the name and reveal the new record. If filters hide it, explain why and offer a path to it without silently changing filters.
- Close an untouched form immediately. For meaningful work offer **Keep editing** and **Discard draft**. Reset item-specific fields before another creation.

**Check** — In Paused, submit a blank name, correct it and create an active rule. One rule is added, the paused view stays scoped and the new rule is findable.
