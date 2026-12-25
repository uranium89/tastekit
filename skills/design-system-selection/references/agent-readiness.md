# AI agent readiness checklist

Modern design systems are consumed by both humans and coding agents (Codex, Claude Code, Cursor, v0). Adapted from the AI-readiness signals tracked on [designsystems.one](https://www.designsystems.one/).

## Five readiness signals

| Signal | What to provide | Why it prevents agent drift |
| --- | --- | --- |
| **Structured tokens (W3C / DTCG)** | Machine-readable JSON tokens separating primitive, semantic and component layers | Agents pick `status.critical` instead of inventing hex codes like `#dc2626` |
| **Machine-readable docs (`llms.txt`)** | Concise Markdown index listing approved components, props, variants and anti-patterns | Agents stop hallucinating deprecated props or non-existent wrappers |
| **Component registry / local source** | Editable source files or a registry manifest the agent can inspect directly | Agents read real props and markup instead of guessing library internals |
| **MCP server or CLI lookup** | Queryable component specs, token values and usage examples | Keeps context fresh without pasting an entire design-system site into every prompt |
| **Design-to-code mapping** | Figma Code Connect (or equivalent component map) linking design names to code exports | Prevents mismatched names between specs, mocks and production imports |

## Minimum viable setup by team stage

- **Solo / Pre-PMF:** Keep components local (`shadcn/ui`) and document a short token map plus 5–10 banned patterns in your repo instructions.
- **Mid-size SaaS:** Publish semantic tokens in DTCG-compatible JSON, maintain a concise `llms.txt` or skill guide covering your top 15 components, and include one canonical example per interaction pattern.
- **Enterprise / Multi-brand:** Expose versioned docs/specs via MCP or CLI, link design files via Code Connect, and validate PRs automatically against raw hex/pixel regressions and contrast thresholds.

## Review check

Before calling a design system "agent-ready", test one prompt without naming internal files:

- Can the agent select the right component and semantic token on the first pass?
- Does it state what it avoided (for example, why it did not invent a custom modal or hardcode colors)?
- Can you verify the generated UI against an existing contract (keyboard behavior, states, contrast)?
