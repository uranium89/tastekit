---
name: apple-hig
description: Design or review native iOS, iPadOS and macOS interactions using Apple HIG. Use for navigation, sheet dismissal, SwiftUI settings, Dynamic Type and VoiceOver.
license: MIT
---

# Apple HIG

Choose the control by what should survive an exit. Check the app's navigation model and deployment target first.

- **Destination** — Push a detail or select a split-view column. Back restores the same filter, selection and position.
- **Preference** — Apply an independent toggle or picker immediately. Keep its value outside any editor draft.
- **Task** — Edit a working copy in a sheet. Confirm writes once. Cancel and swipe follow the same discard policy. On failure, retain input and keep the sheet open.

Use [task examples](references/use-cases.md) for collections, forms and destructive actions. For device changes or accessibility, use [platform checks](references/platforms.md) and the [SwiftUI settings sample](assets/AlertSettings.swift).

Verify native gestures, large text and VoiceOver on the target platform. The [web study](assets/event.html) illustrates how the weekend preference survives a canceled event edit.
