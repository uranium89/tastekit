---
name: form-validation
description: Design or review form validation timing, accessible error summaries, inline error messages, input preservation and multi-step check-your-answers flows.
license: MIT
---

# Form validation

Let people finish typing before flagging a mistake. When a submission fails, keep every entered value and show a clear path straight to each field that needs attention.

Read the guide for the step being changed.

- [Validation timing](references/validation-timing.md) — Choose between live, on-blur and on-submit checks without scolding mid-keystroke.
- [Error recovery](references/error-recovery.md) — Pair an accessible error summary with inline field messages linked by `aria-describedby`.
- [Multi-step flows](references/multi-step.md) — Preserve answers across steps and offer a review screen before final commitment.

Check that submitting an invalid form never wipes user input and moves focus predictably to the error summary or first invalid control.
