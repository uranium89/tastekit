# Architecture tradeoffs

A design system choice locks in where component code lives, who owns breaking changes, and how painful theming becomes two years later.

## Ownership models compared

| Model | Examples | Where markup lives | Strength | Failure mode |
| --- | --- | --- | --- | --- |
| **Code-owned registry** | `shadcn/ui` + Tailwind | Inside your repository | Zero version lock; trivial to tailor markup and tokens | Drifts across multiple repos without shared packages or review |
| **Headless primitives** | Radix UI, React Aria | Behavior in package; markup and styling in your repo | Accessible keyboard/focus mechanics with full visual freedom | Requires your team to design and maintain styling and visual consistency |
| **Framework-shaped package** | MUI, Chakra, Carbon, Polaris | Inside `node_modules` | Fast consistency for teams matching the library's exact domain and look | Heavy overrides when your brand diverges; expensive migrations later |

## The token layer trap

Most mid-market teams regret adopting a famous enterprise system wholesale because **brand opinions are baked into component internals**:

- Spacing rhythm, border radii, elevation curves and typography scales assume the parent company's product density.
- Teams spend more time writing CSS overrides and wrapper components than they would have spent styling headless primitives on a small token set.
- **Rule of thumb:** Borrow the *interaction pattern* (save bar, leave guard, batch retry, inline edit conflict) while keeping your own semantic token layer and component ownership.

## Three-tier token structure

Keep visual decisions separate from component logic with three minimal layers:

1. **Primitive tokens** — Raw palette, scale and type values (`color.slate.900`, `space.4`). Never consumed directly inside product views.
2. **Semantic tokens** — Role-based intent (`surface.canvas`, `text.muted`, `border.focus`, `status.critical`). Themes and dark mode swap at this layer.
3. **Component tokens** — Optional overrides scoped to specific components (`button.primary.bg`) only when a semantic token cannot express the contract cleanly.

## Multi-brand rule

Never fork a framework-shaped library to support a second brand. Instead:

- Share **one** set of accessible headless behaviors and layout primitives.
- Map each brand to its own semantic token file (color, radius, font, density).
- Run contrast and keyboard-focus checks against every brand theme before shipping.
