# Apple HIG · What does Cancel undo?

## Documented guidance

Apple describes [sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) as temporary tasks. [Settings](https://developer.apple.com/design/human-interface-guidelines/settings) govern preferences. [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) and [action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets) address consequential decisions and alternatives. [Collections](https://developer.apple.com/design/human-interface-guidelines/collections) support visual browsing.

## Try two independent changes

In the [event editor](../assets/event.html), toggle weekends, edit the location, then cancel and discard. The weekend preference survives. The original location remains. Reopen and confirm a new location. Only the event changes. The [SwiftUI sample](../assets/AlertSettings.swift) shows immediate settings stored locally.

## Apply the guidance to alert rules

These examples are tastekit adaptations.

| Task | Interaction | Check |
| --- | --- | --- |
| Admin dashboard | Filter the same list with All, Active or Paused. Put New in the toolbar and attach search to the collection. | VoiceOver announces the scope and count. Returning from detail keeps the query. |
| Create | Give the sheet a local draft, a titled `Form`, a service picker, a threshold with units and an activation toggle. Use cancellation and confirmation toolbar placements. | Create saves once. Keep errors reachable above the keyboard. Cancel or swipe on a changed draft offers Keep editing or Discard. |
| Inspect | Push detail on iPhone. Show the selected ID in a split view when room permits. | After a resize, the same rule remains selected. If it becomes unavailable, remove stale actions and keep a way back. |
| Edit | Bind an independent preference directly. Stage related fields together until Done. | Cancel leaves the saved rule intact. A failed save preserves the draft for correction. |
| Delete | Name the rule and use the destructive role. Give swipe actions an accessible alternative. Confirm permanent loss. Offer Undo only for reversible changes. | Focus moves to a surviving neighbor or a useful empty state. |
| Grid layout | Use an adaptive collection or `LazyVGrid` for recognizable objects. Use a list for comparing text. | At large text sizes reduce columns, let rows grow and retain the visible anchor. |

## State and action matrix

| Scope | Allowed actions | Locked actions | Recovery path |
| --- | --- | --- | --- |
| Preference toggle/picker | Apply immediately | Bundling into sheet Cancel | Toggle back directly in Settings |
| Clean sheet draft | Edit fields, Cancel/Swipe (closes immediately) | Discard prompt when nothing changed | Original saved value untouched |
| Dirty sheet draft | Keep editing, Discard changes, Done | Silent swipe-to-dismiss losing edits | Keep editing returns to exact typed values |
| Failed save | Fix field, Retry Done | Dismissing sheet and dropping draft | Retain input above the keyboard |

## Focus and accessibility contract

- Give interactive controls at least a 44×44 pt hit area while letting rows expand vertically for Dynamic Type.
- Announce filtered collection counts and sheet dismissal results to VoiceOver.
- Provide explicit button alternatives for every swipe action and gesture.

## Microcopy and token intent

- Use platform-native verbs: **Cancel** / **Done** for sheets, **Keep editing** / **Discard changes** for dirty dismissal confirmations.
- Semantic intent mapping: `surface.sheet` for bounded tasks, `action.destructive` for permanent loss, `text.secondary` for independent setting descriptions.
