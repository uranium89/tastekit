# Native navigation and accessibility

Keep the selected ID separate from search and filters. Derive detail from the ID so resizing preserves both.

| Platform | Interaction | Verify |
| --- | --- | --- |
| iPhone | Use a navigation stack for detail and tabs for frequent peer destinations. | Back and swipe restore the same list position. Each tab keeps its own history. |
| iPad | Use a [sidebar](https://developer.apple.com/design/human-interface-guidelines/sidebars) and detail when space allows. Support empty selection and collapse to one column. | Resize during an edit and reveal the keyboard. Check the current field and actions remain reachable. |
| Mac | Provide toolbar and menu commands, standard shortcuts and a Settings scene where appropriate. | All actions work without touch. Shortcuts respect text entry. Return never defaults to destructive action. |

Use [SwiftUI navigation](https://developer.apple.com/documentation/swiftui/navigation) where supported or the app's existing UIKit controller.

## Check the native controls

- Use semantic [text styles](https://developer.apple.com/design/human-interface-guidelines/typography). Test long translations, right-to-left layout and accessibility sizes. Stack trailing values below labels when needed.
- For iPhone and iPad, aim for 44 × 44 pt touch areas without overlapping neighbors. Read the VoiceOver label, value and role. Check [accessibility settings](https://developer.apple.com/design/human-interface-guidelines/accessibility) for increased contrast and reduced motion.
- In the [SwiftUI sample](../assets/AlertSettings.swift), compare both previews and reopen the screen after changing priority. A local preference cannot confirm system authorization. Explain denied delivery at the point of choice if the app also sends notifications.
