# Announcements and targets

- **Live regions** — Use `role="status"` (`aria-live="polite"`) for non-blocking results (saved, archived, count changed). Reserve `role="alert"` (`aria-live="assertive"`) for urgent errors, conflicts and blocked submissions.
- **Don't rely on color alone** — Pair status dots, error borders and active states with text labels, icons or semantic attributes (`aria-current`, `aria-invalid`, `aria-checked`).
- **Touch targets vs. fixed height** — Ensure interactive targets are comfortably tappable (~44×44 px / pt minimum on touch), while letting container rows grow vertically when text wraps or enlarges (Dynamic Type / 200% zoom).
- **Reduced motion** — Wrap non-essential transitions and animations in `@media (prefers-reduced-motion: reduce)` so state changes remain instant and legible.
