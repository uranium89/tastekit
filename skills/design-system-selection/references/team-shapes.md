# Team shapes and recommendations

Adapt your design system architecture to how the team ships today, not to a famous company's org chart. Adapted from [designsystems.one/design-systems/which-one](https://www.designsystems.one/design-systems/which-one).

## Five operating scenarios

| Team shape / scenario | Recommended foundation | Avoid | Core tradeoff |
| --- | --- | --- | --- |
| **Solo or pre-PMF startup** (1–5 people, single surface) | Code-owned UI registry (`shadcn/ui` + Tailwind CSS) | Building from scratch or adopting heavy enterprise libraries (e.g., MUI, Carbon) | Speed over governance. Components live in your repo as editable code so UI can change weekly without fighting library overrides. |
| **Mid-size SaaS** (10–100 engineers, growing product) | `shadcn` + custom semantic token layer + Polaris-shaped interaction patterns | Adopting massive enterprise systems (Polaris, Carbon) wholesale | Flexibility with structure. Keeps component ownership local while introducing consistent tokens and proven workflow patterns. |
| **Enterprise portfolio** (100+ engineers, multi-platform) | Custom design system on a Carbon-shaped architecture | Raw `shadcn` as the core platform foundation or rigid single-brand ecosystem lock-in | Scale and governance. Demands strict API contracts, semantic versioning and dedicated system stewardship across teams. |
| **Multi-brand platform** (multiple brands, shared engine) | Atomic/semantic tokens + headless primitives (Radix, React Aria) + per-brand themes | Forking heavy base frameworks (MUI, Chakra, Carbon) per brand | Theme isolation. Decouples visual brand tokens from accessible behavior so themes swap without duplicating component code. |
| **Marketing-only surface** | Lightweight brand kit (typography, color, spacing, layout grids) with no component library | Forcing a product-system shape onto creative campaigns | Creative freedom. Keeps editorial storytelling and campaign velocity unblocked by app-UI abstractions. |

## Migration triggers

Revisit the foundation when an observable pain repeats across sprints, not simply because headcount grew.

- **Pre-PMF → Mid-size SaaS:** Three or more features repeat the same spacing, color or form-error overrides. Introduce a semantic token layer and shared interaction contracts before adding more components.
- **Mid-size SaaS → Enterprise portfolio:** Multiple apps or platforms (web, iOS, Android) drift on accessibility or release cadence and need versioned packages, deprecation policies and a dedicated maintainer rotation.
- **Single-brand → Multi-brand:** A second customer-facing brand requires distinct typography, color and density without duplicating business logic or accessibility behavior. Extract brand-agnostic headless primitives and swap themes via tokens.
- **Marketing vs. Product split:** Designers routinely break component APIs to build launch pages. Separate the brand kit from the product component library so neither slows the other down.

## Counterexamples

- Adopting a full enterprise library in a 3-person MVP creates upgrade drag and visual homogenization while the product is still changing daily.
- Using copy-pasted components across 15 independent enterprise teams without a versioned contract leads to diverging keyboard and accessibility behavior.
