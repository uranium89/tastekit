# tastekit

Open-source interaction design skills for **Codex, Claude Code and OpenCode**. Use a product study to decide how an interaction should work, a workflow guide to implement it, or both together.

```sh
npx skills add uranium89/tastekit
```

Choose skills and agents in the [skills CLI](https://github.com/vercel-labs/skills). To try the examples offline, open [index.html](index.html) in a local checkout. The browser examples use fictional data and reset on reload.

## Five interaction studies

[![Editing, finalizing, and voiding an invoice](docs/previews/interactions.png)](index.html)

| Skill | Decision | Try it |
| --- | --- | --- |
| [stripe-design](skills/stripe-design/SKILL.md) | [When does Delete become Void?](skills/stripe-design/references/use-cases.md) | [Finalize a draft](skills/stripe-design/assets/invoices.html), then void it and find the same invoice ID. |
| [linear-design](skills/linear-design/SKILL.md) | [What survives an interruption?](skills/linear-design/references/use-cases.md) | [Start an issue](skills/linear-design/assets/drafts.html). Compare switching views with closing and saving a draft. |
| [apple-hig](skills/apple-hig/SKILL.md) | [Which changes does Cancel undo?](skills/apple-hig/references/use-cases.md) | [Change a preference and cancel an event edit](skills/apple-hig/assets/event.html). Inspect [native settings in SwiftUI](skills/apple-hig/assets/AlertSettings.swift). |
| [shopify-polaris](skills/shopify-polaris/SKILL.md) | [Can the merchant leave safely?](skills/shopify-polaris/references/use-cases.md) | [Edit a product](skills/shopify-polaris/assets/product.html), trigger a rejected save and try leaving. |
| [ibm-carbon](skills/ibm-carbon/SKILL.md) | [Which records does Retry affect?](skills/ibm-carbon/references/use-cases.md) | [Select failed imports](skills/ibm-carbon/assets/jobs.html). Retry twice and compare the selected jobs. |

Each study links to primary sources and distinguishes documented behavior from tastekit's adaptations. [DesignSystems.one](https://www.designsystems.one/design-systems) and its [Stripe breakdown](https://www.designsystems.one/design-systems/stripe-design) helped shape the topics.

## Three workflow guides

| Skill | Use it to decide |
| --- | --- |
| [admin-dashboard](skills/admin-dashboard/SKILL.md) | How do counts lead to filtered records? Which rows will a bulk action affect? |
| [item-management](skills/item-management/SKILL.md) | What gets saved, discarded or restored when creating, viewing, editing or deleting a record? |
| [grid-layout](skills/grid-layout/SKILL.md) | How many cards fit? What happens to order, selection and focus when switching views? |

Try all three in the [alert rules dashboard](skills/admin-dashboard/assets/dashboard.html). Filter to Paused, switch to Grid, activate a rule and check the remaining count and keyboard focus.

Example prompt for Codex

> Use $stripe-design and $item-management to design corrections to a published report. Keep the existing UI. Define what stays editable, how a correction is recorded and what readers see afterward.

## Install in a project

Run one command from the target project with Node.js 22.20+.

```sh
# From GitHub
npx skills add uranium89/tastekit --project --agent codex claude-code opencode --skill '*'

# From a neighboring local checkout
npx skills add ../tastekit --project --agent codex claude-code opencode --skill '*'
```

Select one or more skills with `--skill apple-hig` or `--skill stripe-design item-management` in place of `--skill '*'`. For a personal install, replace `--project` with `--global`.

For manual installation without Node.js, copy each complete skill folder into the appropriate directory. Codex and OpenCode can share a copy. The CLI normally links Claude Code to it. Use `--copy` where symlinks are unavailable.

| Agent | Project directory | Example prompt |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/` | `$apple-hig Review our iPad settings screen at the largest text size. Report issues without editing code.` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/` | `/linear-design Help me resume an unfinished issue after switching views.` |
| [OpenCode](https://opencode.ai/docs/skills/) | `.agents/skills/` or `.opencode/skills/` | `Use stripe-design to review actions available after invoice finalization.` |

[Contribute a study](CONTRIBUTING.md) · [Agent Skills format](https://agentskills.io/specification) · [MIT license](LICENSE)

tastekit is an independent community project. The companies discussed here do not sponsor or endorse it.
