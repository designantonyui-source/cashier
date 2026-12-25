# Cashier — Multi-Rail Payments & Design System

An end-to-end payments cashier for the Polish regulated market (MF-licensed, PLN), designed and engineered as real React code — not static mockups. It covers the full lifecycle of a cashier surface: **deposits across local rails, payment outcomes and recovery, closed-loop withdrawals, PL IBAN KYC verification, and transaction history** — 67 interactive scenarios in total, every one addressable by URL.

The interface is built on a scoped, tokenized design system (`.cashier-ds` / `.cashier-paper`) with a white-label brand layer: the same components render three partner skins — NovaBet, VoltPlay, and ArenaBet — in dark and light modes, with zero component forks.

- **Live explorer:** https://casier-withdrawal-v3.vercel.app
- **Storybook:** https://casier-withdrawal-v3.vercel.app/storybook — 149 stories across 26 files, with accessibility checks

> **Integration note:** Balances, fees, limits, and payment states are simulated locally so every edge case can be inspected interactively. In production, method availability, quotes, limits, and payment credentials must be supplied by the payment service provider (PSP); all such data is isolated in typed fixtures so surfaces can be wired to live PSP responses without UI rewrites.

## Highlights

- **67 URL-shareable scenarios.** Every state — happy path and edge case alike — deep-links via query parameters (`?scenario=deposit-blik&theme=dark&width=560&os=ios`), so PMs, QA, and engineers review the exact screen from a single link. Viewer state (scenario, theme, viewport width, mobile OS) syncs to the URL and survives sharing.
- **Polish local rails, first-class.** BLIK (6-digit code and 1-Click), Przelewy24, Apple Pay on iOS, Google Pay on Android, Visa/Mastercard — with region-aware ordering, currency, and amounts (PL/PLN first in the Polish configuration).
- **Closed-loop AML & compliance flows.** Withdrawal eligibility is gated by KYC verification and own-name saved destinations in PL mode (region and prior deposit history in international mode). Pending withdrawals distinguish cancelable from locked states, bonus and wagering terms stay visible before payment, and a responsible-play sheet covers deposit limits, time-out, self-exclusion, and session reminders alongside 18+ / PCI-DSS trust cues.
- **Failure states as designed product.** Declines, expired BLIK codes, daily-limit hits, 3DS redirects, and provider-health blocks each get a dedicated outcome screen with a clear next step — conversion is saved in the edge cases.
- **White-label token architecture.** Three brands × dark/light = six complete skins driven by one `data-brand` custom-property layer (`src/styles/cashier-brands.css`) — palette, AA-safe button ink, typography, and corner-radius geometry change; components don't.
- **Embeddable widget.** `?embed=1` produces a clean, frameless widget for case studies and documentation, with optional featured-flow tabs (`&switcher=1`) or fully chrome-less capture (`&controls=0`).

## White-Label Brands

| Brand | Character | Typography (body / display) | Radii (sheet / card / control) |
| :--- | :--- | :--- | :--- |
| **NovaBet** (default) | Modern sportsbook, blue accent | Geist Variable / Geist Variable | 24px / 16px / 16px, pill actions |
| **VoltPlay** | Esports, acid lime with AA dark button ink | Space Grotesk / Chakra Petch | 28px / 20px / 20px, pill actions |
| **ArenaBet** | High-contrast stadium sportsbook, orange on obsidian | Barlow / Barlow Condensed | 2px throughout, sharp geometry |

Brand switching is available in the explorer, via `?brand=`, and in Storybook's toolbar — including a side-by-side specimen of all three skins in both themes (*Design System / White-Label Brands*).

## Design System

The cashier renders inside a scoped root (`.cashier-ds` for dark, `.cashier-paper` for light) so it can be dropped into any host application without leaking styles. Principles:

- **Semantic tokens, two layers.** Physical primitives (colour ramps, spacing, radius, type sizes) alias into semantic roles (`surface-1/2/3`, `text-primary/secondary/tertiary`, `radius-card`, …). Components consume roles only — re-skinning a brand never touches component code.
- **One numeric family.** Every digit string (balances, amounts, codes, IBAN, timers) renders in the brand's body face with `tabular-nums`; display faces are reserved for non-numeric headings.
- **Money is white.** Positive balances are never coloured green; semantic colour communicates state and direction only.
- **One filled action per surface**, reserved for the next committed step; the amount is the screen's visual hero.
- **Asset governance.** Interface icons use `lucide-react` at a consistent stroke weight; payment brand marks use verified official artwork (`@tabler/payments-react` and `public/payment-logos/`, see [ATTRIBUTION.md](public/payment-logos/ATTRIBUTION.md)) — never generic substitutes.
- **Accessibility built in.** WCAG AA contrast targets for all brand/mode combinations (including AA-safe ink on bright brand buttons), `@storybook/addon-a11y` checks across the component catalog, and full keyboard/ARIA semantics on controls.

The full specification lives in [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md); method-specific behaviour is documented in [BLIK-FLOW.md](BLIK-FLOW.md) and [CARD-FLOW.md](CARD-FLOW.md).

## Tech Stack

| Layer | Choice |
| :--- | :--- |
| Application | React 19, TypeScript, Vite 8 |
| Styling | Tailwind CSS v4, CSS custom-property tokens, Base UI / shadcn primitives |
| Documentation | Storybook 10 (`@storybook/addon-a11y`, `@storybook/addon-docs`) |
| Icons & payment marks | `lucide-react`, `@tabler/payments-react` |
| Deployment | Vercel (app + Storybook from one build) |

## Quick Start

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm storybook  # http://localhost:6006
```

### Verification & production build

```bash
pnpm typecheck       # tsc --noEmit
pnpm build           # tsc -b && vite build → dist/
pnpm build-storybook # → storybook-static/
```

On Vercel the build is `npm run build && npm run build-storybook -- -o dist/storybook` with output directory `dist`, so the Storybook lives at `/storybook` next to the app (`vercel.json`).

## URL Parameters

| Parameter | Values | Purpose |
| :--- | :--- | :--- |
| `scenario` | Any of the 67 scenario IDs (e.g. `home-all-elements`, `deposit-blik`, `blik-failed-funds`, `withdrawal-in-progress-both`, `kyc-checklist`) | Loads a specific state |
| `brand` | `novabet` \| `voltplay` \| `arenabet` | White-label skin (palette, button ink, typography, radii) |
| `theme` | `dark` \| `light` | Dark (`.cashier-ds`) or light (`.cashier-paper`) |
| `os` | `ios` \| `android` | Native wallet availability (Apple Pay vs. Google Pay) |
| `width` | `375` \| `560` | Preview container: mobile (`375px`) or modal (`560px`) |
| `embed` | `1` | Hides explorer chrome for portfolio/documentation embeds |
| `switcher` | `1` | Shows compact Featured scenario tabs inside embed mode |
| `controls` | `0` | Hides all chrome (frameless widget / screenshot capture) |

> **Embedding tip:** give the `<iframe>` `allow="clipboard-read; clipboard-write"` — otherwise the widget's *Paste BLIK code* and *Copy reference* actions are blocked by the browser's Permissions Policy and silently fail inside the embed.

## Architecture & Key Files

| Area | Path | Description |
| :--- | :--- | :--- |
| Scenario explorer | [`src/scenario-explorer.tsx`](src/scenario-explorer.tsx) | 67-state URL-shareable workbench: featured flows, brand/theme/OS/width controls, `?embed=1` mode |
| Cashier application | [`src/App.tsx`](src/App.tsx) | Deposit, withdrawal, KYC, and history orchestration |
| Design-system primitives | [`src/components/cashier-ds/`](src/components/cashier-ds/) | Scoped UI primitives, money formatting, QR rendering, payment icons, KYC and cash-withdrawal flows |
| Brand tokens | [`src/styles/cashier-brands.css`](src/styles/cashier-brands.css) | The `data-brand` layer: palette, typography, and radii per partner skin |
| Core tokens | [`src/styles/cashier-ds.css`](src/styles/cashier-ds.css) | Colour, type, spacing, and radius primitives + semantic aliases |
| Storybook stories | [`src/stories/`](src/stories/) | Foundations, atoms, molecules, organisms, payments, and screens — 149 stories in 26 files |
| Design-system spec | [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md) | Tokens, principles, copy rules, accessibility guidelines, flow mapping |
| Flow specs | [`BLIK-FLOW.md`](BLIK-FLOW.md), [`CARD-FLOW.md`](CARD-FLOW.md) | Method-specific UX and edge-case behaviour |

## Storybook

Storybook covers `Cashier/Design system`, `Cashier/Screens`, and `Payment components`, with a11y checks on every story. Two toolbar globals restyle every cashier story live:

| Global | Values | Effect |
| :--- | :--- | :--- |
| **Theme** | `dark` \| `light` | Switches `.cashier-ds` and `.cashier-paper` scoped themes |
| **Brand** | `novabet` \| `voltplay` \| `arenabet` | Reskins the story with the white-label token layer: palette, AA button ink, typography, and radius geometry |

*Design System / White-Label Brands* renders all three partner skins side by side in both themes.
