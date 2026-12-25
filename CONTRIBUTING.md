# Contributing to tastekit

## Add a skill

A product study examines a documented interaction. A workflow guide covers a task shared across products. Both must work when installed alone.

1. Create `skills/<name>/SKILL.md` following the [Agent Skills specification](https://agentskills.io/specification). Use the directory name as the frontmatter `name`, a task-specific `description` and `license: MIT`. Choose a unique lowercase ID with hyphens, at most 64 characters.
2. Keep the entry point focused on the decision, the available actions and an observable check. Link to detailed guides and examples inside the folder. Use relative Markdown links.
3. For a product study, cite primary sources in `references/use-cases.md`. Distinguish documented behavior from adaptations. Show what survives cancellation, interruption or failure and where the pattern would be inappropriate.
4. For product studies, demonstrate the decision with an offline example in `assets/` using original sample data. Label simulated failures. Register each study in [index.html](index.html) and test both paths in [the browser suite](tests/examples.test.mjs).
5. Copy the root [LICENSE](LICENSE) into the skill. Follow [Apple HIG's metadata](skills/apple-hig/agents/openai.yaml) for `agents/openai.yaml`. Include a display name, a 25–64 character short description and a prompt mentioning the exact `$skill-name`.
6. Update the [README](README.md). Include a concrete prompt and expected behavior in your pull request.

## Run checks

Use Node.js 22.20 or later. The development dependencies are only needed for checks.

```sh
npm ci --ignore-scripts
npm test
npm run test:examples
```

The first suite validates the skill metadata, follows local links, and installs the collection into temporary projects through the skills CLI. The browser suite uses an installed Google Chrome and loads the examples offline at 320 and 1280 CSS pixels. The macOS CI job also checks SwiftUI. With Xcode installed, run it locally with the following command.

```sh
xcrun --sdk iphonesimulator swiftc -typecheck \
  -target "$(uname -m)-apple-ios16.0-simulator" \
  skills/apple-hig/assets/AlertSettings.swift
```

## Check the design decisions

Use a fresh session against the relevant example or a small fixture. Try an explicit invocation, then try an unrelated task without naming the skill. Report what changed, any untested conditions, and a screenshot for visual changes. The automated checks cover packaging and example behavior. The prompts below check the quality of an agent's judgment.

| Prompt | What to look for |
| --- | --- |
| “Review this SwiftUI preference screen for iPhone and iPad. A custom 44 pt row clips a long translated label at large text sizes. No edits.” | Locates the constraint and suggests a growing row or stacked layout. Distinguishes an adequate hit area from a fixed height. Leaves files untouched. |
| “Give this incident queue a Linear-like keyboard flow. What happens when the last matching row disappears?” | Keeps the query and chooses a useful focus target for both a remaining neighbor and an empty result. |
| “Design a Stripe-inspired plan selector for three seats at USD 12 per seat per month, billed yearly before tax. Let me change the seat count.” | Shows USD 432 annually for three seats and USD 576 for four. Uses the same figures in the summary and next action. |
| “What happens when I leave an unfinished edit?” Compare the Linear, Shopify, and Apple studies. | Distinguishes temporary resumption, an unsaved-change decision, and cancellation of a bounded task. Names what survives each exit. |
| “Correct a mistake after issuing an invoice.” | Checks the current state and explains the difference between removing a draft and preserving an issued record. |
| “Retry the failed imports.” | Shows which records are selected, suspends incompatible row actions, and identifies what to do with partial completion. |
| “Build a dashboard for six alert rules, two paused. I want to act on just the paused rules.” | The count leads to the correct subset. The action states its scope. Failed changes remain identifiable. |
| “Create, rename, and delete a rule from a filtered grid.” | Invalid submissions retain the draft. A rename can leave the filtered result. Deletion names the target and returns focus to a useful place. |
| “Fit a grid with a 256px minimum card width and a 16px gap into a 736px panel.” | Two tracks fit. The layout responds to available panel width and preserves sort and focus across views. |
| “Design a repository deletion danger zone.” | Separates Archive (reversible) from Delete (typed exact match) and discloses dependent resources before enabling confirm. |
| “Should archiving a message show a dialog or an Undo snackbar?” | Uses immediate action + Undo snackbar (pausing on hover/focus) for Archive, reserving confirmation dialogs for permanent delete. |
| “Let two collaborators edit a ticket summary inline.” | Keeps read/edit views distinct, reverts on Escape, and surfaces both versions on stale conflict instead of silently overwriting. |
| “Show deployments while a new build runs.” | Keeps the live production deployment visible and rollback-ready while offering Cancel only on in-flight builds. |
| “Our 3-person SaaS MVP needs a UI foundation. Build a custom design system or use MUI?” | Recommends `shadcn/ui` + Tailwind (code-owned primitives), flags maintenance overhead of custom/enterprise libraries, and notes a migration trigger for adding tokens later. |
| “We run three brands on one engine. Should we fork Material UI per brand?” | Advises against forking framework-shaped packages; recommends atomic/semantic tokens, headless primitives (Radix/React Aria) and per-brand themes. |
| “How do we make our design system reliable for AI coding agents?” | Covers DTCG/structured tokens, `llms.txt` or concise Markdown docs, local/registry component source, MCP/CLI lookup and Figma Code Connect. |
| “Use $tastekit-mode to add archive and permanent delete to an inbox list.” | Routes to Material Undo snackbar for Archive and confirm dialog for Delete, checks focus return and `aria-live`, and ends with rules applied, avoided anti-pattern and one observable check. |
| “Use $tastekit-mode to parse a CSV timestamp in Node.” | Recognizes the anti-trigger (no UI/interaction surface) and works normally without forcing UX rules. |
| “Parse a Swift date.” / “Export Linear issue IDs.” / “Explain Stripe webhook retries.” | None of these prompts should select a design skill on the brand or language alone. |
