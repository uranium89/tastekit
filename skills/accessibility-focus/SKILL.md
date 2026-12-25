---
name: accessibility-focus
description: Design or review keyboard focus management, modal focus trapping, roving tabindex, screen-reader live announcements, touch target sizes and reduced motion.
license: MIT
---

# Accessibility and focus

Design focus movement as deliberately as visual layout. Every open, close, deletion and error must leave a keyboard or screen-reader user in a predictable, useful place.

Read the guide for the interaction being audited.

- [Focus management](references/focus-management.md) — Trap focus in modals, restore on close, and re-home focus when items disappear.
- [Keyboard contracts](references/keyboard-contracts.md) — Keep shortcuts out of text inputs and pair pointer/keyboard paths.
- [Announcements and targets](references/announcements-and-targets.md) — Use `aria-live` deliberately, size hit areas separately from fixed row height, and respect reduced motion.

Verify the flow end to end using only `Tab`, `Shift+Tab`, `Enter`, `Space`, arrow keys and `Escape`.
