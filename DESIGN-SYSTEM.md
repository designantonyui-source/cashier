# Cashier design system — “Cash” direction

> This document records the original reference system and its standalone withdrawal flow. For current widget screens and states, use `Cashier/Screens` in Storybook and `src/App.tsx`. The widget is a Polish MF-regulated fiat cashier (BLIK, Przelewy24, Apple Pay, Google Pay, Cards, Express/Standard Elixir & PL IBAN KYC).

A dark cashier system for adding and withdrawing cash, derived from Phantom iOS’s **Adding funds** flow. It is implemented in the existing React/Storybook app and scoped to `.cashier-ds`, so the current cashier can migrate deliberately rather than all at once.

- **Source flow:** Phantom iOS “Adding funds” on Mobbin, 10 screens, used as the visual reference.
- **Storybook:** `Cashier/Design system`, starting at `cashier-design-system--colour`.
- **Reference harness:** [`src/components/cashier-ds/withdraw-cash-flow.tsx`](src/components/cashier-ds/withdraw-cash-flow.tsx).
- **Screenshots:** produced from the Storybook stories.

---

## 1. What this system is — and is not

**It is** the visual and interaction layer for cash deposits and withdrawals: a balance hub, an amount keypad, a payment-method sheet, a review receipt, an in-place processing state, and an in-context success toast. It includes reusable primitives and a runnable withdrawal flow.

**It is not** a live payment integration. Fees, processing time, limits, and the success result are illustrative reference behavior. Production must replace them with provider values and provider state.

**Polish regulated fiat scope.** The live cashier supports regulated PLN fiat rails only: BLIK, Przelewy24, Apple Pay, Google Pay, Cards, Express Elixir, Standard Elixir, and PL IBAN KYC verification.

---

## 2. What the reference actually does

| Screen | Phantom pattern | What the system keeps |
| --- | --- | --- |
| 01 Home | One lavender **Add Funds** action on a true-black canvas | One filled action per surface; a quiet balance card as context |
| 02 Add Funds sheet | Two stacked choice cards, each with an icon, outcome title, and plain-language subtitle | Choice fork as `OptionCard layout="stacked"`; peers, not tabs |
| 03 Amount, empty | A large, muted `$0`; method trigger; quick amounts; keypad | Serif amount display, muted zero, 3-column keypad, quick amounts |
| 04 Amount, filled | Amount turns white; **Review** appears in place; quick amounts remain | Amount is the screen; Review stays anchored above the keypad |
| 05 Method sheet | Bottom sheet over the live amount context; selected method gets a lavender dot | `CashierSheet` + `MethodGroup`; scrim, grabber, selected state |
| 06 Method selected | Sheet closes; trigger updates to the chosen method | Selection commits and closes; focus returns to the trigger |
| 07 Review | Receipt-like summary: Add, Delivery, Payment + fee, **Confirm** | Amount remains visible; fee is a first-class row; total is explicit |
| 08 Processing | **Loading …** in place; no navigation to a dead-end screen | `ActionButton loading` keeps the label meaningful and blocks repeat submission |
| 09 Success | Returns home with a **Funding submitted** toast | In-context `StatusToast`; balance and activity update behind it |
| 10 Funded home | Updated cash balance on the home surface | Balance card + recent activity; the toast is not the only record |

### Adopted
True-black canvas, quiet charcoal surfaces, electric blue as the single action colour, a high-contrast serif money display, generous spacing, bottom sheets, and success that returns to context.

### Adapted
Cashier language (“Add cash”, “Cash balance”, “Cash deposit”), USD/en-US reference data, card/bank transfer as the methods, a dedicated fee row, and a review screen that can be reached with a back action.

### Guarded against
- No implementation labels in widget copy (“demo”, “prototype”, and similar).
- No hidden fees, fake balances, or success state without a corresponding activity row.
- No provider jargon on high-level entry cards.
- No dead-end success screen.

---

## 3. Design principles

1. **The amount is the screen.** The number gets the display face, the largest type, and the most space. Everything else is support.
2. **One filled action per surface.** Lavender is reserved for the next committed step. Secondary actions are surfaces, ghost buttons, or text.
3. **Hierarchy comes from lightness, not shadows or borders.** Every card is a flat `bg-surface-2` fill — the same single card system everywhere. Only floating layers (sheets, toasts, popovers) lift with a shadow.
4. **One outline per surface.** The card is the only stroke. Inside it, controls are fills (`well`, `well-strong` when focused) separated by hairlines — a field never draws its own border, and a bordered field is never nested in a card. The amount is the exception: it is set as type, not boxed, and its label turns `primary` on focus. Wells are translucent ink overlays in both themes (white over dark, black over light), never flat surface hexes: a flat well equal to a surface colour renders pills and chip tracks with no visible fill on that surface, which is exactly the bug the translucent tokens prevent.
5. **Money is white.** Green and red communicate state and direction, never decoration. A balance is not “green” just because it is positive.
6. **Keep the context.** Sheets sit over the amount screen; success returns to the balance with a toast. Users should never lose their place.
7. **Fees before commitment.** The review shows the fee, what it is added to, and the total. Production must not defer a known fee to the provider page.
8. **Outcome-first copy.** “Add cash”, “You receive”, “Total to pay”, “Cash added” — describe what happens, not the machinery.
9. **Accessible by default.** Real buttons, a real input behind the amount display, focus management, visible focus, reduced-motion support, and status announcements.
10. **Tokens are the only colors in chrome.** UI surfaces, text, accents, and glows come from the token set — tints are alpha of a token (`color-mix` on `--primary`, `--success`, `--danger`, `--warning`), never a new hex. Exactly two sanctioned exceptions: official payment brand marks (Apple Pay, Google Pay, Visa, Mastercard, BLIK) keep their mandated colors, and the illustration layer (`payment-icons.tsx` glass marks, bonus art) carries its own full-color palette. Anything else hardcoded is a bug.

---

## 4. Tokens

Tokens live in [`src/styles/cashier-ds.css`](src/styles/cashier-ds.css). Actual values are declared under `.cashier-ds`; the Tailwind theme aliases are declared with `@theme inline`. Outside a `.cashier-ds` subtree, the cashier tokens are intentionally not applied.

### Colour

| Token | Value | Use |
| --- | --- | --- |
| `background` | `#0A0A14` | App and widget canvas |
| `foreground` | `#F7F7F8` | Primary copy, money, icons |
| `surface-1` | `#14141F` | Sheets, notices, input plates inside cards |
| `surface-2` | `#1E1E2E` | Every flat card, method rows, toasts |
| `surface-3` | `#2A2A3E` | Hover and pressed surfaces |
| `well` | `rgb(255 255 255 / 0.05)` | Editable controls inside a card: fields, quick amounts, saved-card rows — replaces a border |
| `well-strong` | `rgb(255 255 255 / 0.08)` | Well hover and focus |
| `primary` | `#006EFF` | Selection ring, active accent |
| `primary-foreground` | `#FFFFFF` | Text and icons on blue |
| `button-bg-primary` | `#006EFF` | Filled CTA (solid brand blue; white ink 4.49:1) |
| `accent-soft` | `rgb(0 110 255 / 0.14)` | Selected quick amount |
| `hairline` | `rgb(255 255 255 / 0.08)` | Default separation |
| `hairline-strong` | `rgb(255 255 255 / 0.14)` | Emphasized markers (timeline dots) |
| `muted-foreground` | `#A1A1AA` | Secondary labels and support copy |
| `text-tertiary` | `#71717A` | Chevrons, hints, non-essential glyphs |
| `money-secondary` | `#A1A1AA` | Hero money decimals + currency, hidden-balance dots (display-only) |
| `success` | `#30D158` | Completed, credited |
| `warning` | `#FF9F0A` | Pending, delayed |
| `danger` | `#FF453A` | Failed, declined, destructive |
| `ring` | `#006EFF` | Keyboard focus |
| `accent-ring` | `blue/500 @20%` (paper) · `@25%` (dark) | Focus-ring tint (Figma `accent/ring`) |
| `bg-scrim` | `rgb(0 0 0 / 0.18)` (paper) · `rgb(0 0 0 / 0.36)` (dark) | Modal sheet scrim (Figma `bg/scrim`) |
| `status-info` / `status-info-surface` | `blue/600` on `blue/500 @9%` (paper) · `blue/300` on `@14%` (dark) | Info notices (Figma `status/info*`) |
| `bonus/*` (7) | `color-mix` of `primary`/`foreground`/`surface-2` per scope | Bonus card/badge/footer/terms/progress accents (Figma `bonus/*`) |

**Paper variant (`.cashier-paper`).** The same components re-skinned on a white
canvas, with every gray a light cool-blue gray anchored on `#F4F7FA` (hue 210):
cards `#F4F7FA`, hover/pressed `#E9EFF5`, wells
`rgb(24 24 27 / 0.05)`/`rgb(24 24 27 / 0.09)`, secondary buttons `#EFF3F7`, hero money secondary `#C6C9CC`. Primary is blue `#006EFF`, used as the solid CTA fill
(white on blue 4.49:1) with `#0053D6` (blue/600) for blue text on blue tints, CTA hover/active, and `--accent-hover` in paper (dark scope keeps blue/400 `#3385FF` as its lighter hover). Status
tokens are the light-safe pair: green `#077B53` (5.29:1), orange `#AD5000`
(5.35:1), red `#CC2E24` (5.27:1) — same roles, all AA on white. Hairlines
become ink at 6%/14%. Preview it in any `Cashier/*` Storybook story with the
toolbar's "Cashier theme" toggle (`dark` default / `paper`).

**Colour primitives (corrected scales).** Semantic scope tokens alias physical primitives (`--zinc-*`, `--blue-*`, `--orange-*`, `--lime-*`, `--sage-*`, `--olive-*`, `--fog-*` in `cashier-ds.css`, 1:1 with Figma `Primitives`): `zinc/450` was renamed `zinc/300` (#C6C9CC was lighter than zinc/400 — it is the hero `money-secondary` step); `sage/400`/`sage/500` values were swapped so 400 (#9CA896) is lighter than 500 (#87967D); `olive/90` was consolidated into `olive/75` (#EDF2E6); `fog` was normalized ascending (#F5F5F7 → #F3F3F5 → #F0F0F3 → #E9E9EE → #E4E4E9 across 50→300). Rendered colours did not change — only step numbers and aliases did (see `FIGMA-SYNC-MIGRATION.md`).

**ArenaBet primary-button contrast (WCAG AA fix).** White on ArenaBet `orange/500` (#FF5500) measures **3.21:1** and fails AA for 15–16px button text. ArenaBet instead carries **`zinc/950` ink (#111113) on orange/500 in both themes — 5.88:1, AA pass** — the same pattern VoltPlay uses (`lime/1000` ink on `lime/400`). The vivid brand fill stays; only the ink changed (`--button-text-primary` and `--primary-foreground` in the ArenaBet blocks).

**`accent.default` vs `button.primary-bg`.** These are different roles that coincide in NovaBet (blue/500) and ArenaBet (orange/500) but intentionally differ in VoltPlay Day (`accent.default` = lime/700, `button.primary-bg` = lime/400): `accent.default` is the interactive *ink* color — links, rings, selected borders on a surface — so on light surfaces it steps down until it passes AA on white; `button.primary-bg` is the filled CTA *surface* carrying dark `lime/1000` ink, which passes AA on the bright fill. Never substitute one for the other.

**Surface usage rule.** `bg.surface-1/2/3` (`--surface-1/2/3`, `bg-surface-*`) are the cashier's own ladder — sheets/notices (1), every card (2), hover/pressed (3) — and are what cashier components and screens use. The shadcn bridge tokens `bg.canvas` (`--background`), `bg.card` (`--card`), `bg.popover` (`--popover`) exist only so stock shadcn primitives render inside the scope (note `bg.card` aliases surface-1 in dark and surface-2 in paper, per Figma `bg/card`); never author cashier surfaces with them, and never mix both systems on one element.

Contrast, measured against the canvas unless noted:

| Pair | Ratio | Notes |
| --- | --- | --- |
| Foreground on canvas | 19.61:1 | AAA |
| Secondary text on canvas | 7.52:1 | AAA |
| Tertiary text on canvas | 5.08:1 | AA |
| Primary on canvas | 4.42:1 | AA (UI and large text) |
| White on primary | 4.49:1 | AA for large text; the solid `#006EFF` fill is the chosen brand blue |
| Success on canvas | 9.74:1 | AAA |
| Danger on canvas | 5.78:1 | AA |
| Secondary text on surface 2 | 6.22:1 | AA |
| Tertiary on surface 2 | 4.21:1 | **Do not use for body copy**; chevrons and non-text only |
| Money secondary on canvas | 1.66:1 | **Display-only**: 34px hero decimals, currency, placeholder zero, hidden dots; never body copy |

### Typography

The cashier renders in the **platform system font** — SF Pro on Apple platforms via `-apple-system` / `BlinkMacSystemFont`, Segoe UI on Windows, Roboto on Android — with no webfont download for the base widget: the typeface is the one iOS itself uses, so the letterforms match Apple's rendering exactly and nothing loads from a CDN. Brand skins keep their own white-label faces (NovaBet Geist Variable, VoltPlay Chakra Petch + Space Grotesk, ArenaBet Barlow Condensed + Barlow) layered via the brand font aliases below; the system stack is the fallback under each. There is exactly **one numeric family** — `type/sans` via the `font-numeric` token (Figma `font/numeric`, aliasing `font/body` in every brand): every digit string (balances, amounts, quick chips, keypad digits, BLIK/card codes, IBAN, PESEL, timers, dates, percentages, transaction IDs) renders in it with `tabular-nums`, and no numeric text ever uses `font-display` or `font-mono`. (The `IBM Plex Mono` family and `--font-mono` token stay defined for compatibility, but no cashier surface binds them any more.) All text renders with `-webkit-font-smoothing: antialiased`.

**Two-layer token architecture.** Typography is strict 2-layer, mirrored 1:1 between Figma Variables (`Typography Primitives` + the `Theme` collection's semantic roles) and code (`src/styles/cashier-ds.css`): **Layer 1 — Typography Primitives** holds only physical, domain-agnostic values (whole numbers only, no `money-*`, no `card-*`, no fractions); **Layer 2 — Semantic Typography** (in Figma: the `font/*` variables inside the single `Theme` collection) holds roles that alias Layer 1 and nothing else. Eight `@utility` role classes from the previous scale remain the component-facing API, joined by `type-title-1`, `type-title-3`, and the MoneyText part utilities. A semantic utility never carries a raw number — every size/line/tracking is a `var(--size-*)` / `var(--line-*)` / `var(--tracking-*)` reference. There are no arbitrary `text-[…px]` sizes, no `text-sm`/`text-base` drift, no fractional sizes, and no inline `fontSize` styles anywhere in `src/` (exceptions: wallet lockups and SVG icon artwork, below).

##### Layer 1 — Typography Primitives

| Group | Tokens (CSS var ↔ Figma variable) | Values |
| --- | --- | --- |
| `size` | `--size-11` … `--size-34` (`size/11` … `size/34`) | `11, 12, 13, 15, 16, 17, 20, 22, 28, 34` — sorted ascending, whole px only. (`42`/`56` audited unused across `src/` and removed; no component may reintroduce them without a screen that renders them.) |
| `line` | `--line-13` … `--line-41` (`line/13` … `line/41`) | `13, 16, 18, 20, 21, 22, 25, 28, 34, 41` — one whole-number line-height per size, iOS HIG rhythm |
| `tracking` | `--tracking-tighter/tight/normal/wide` (`tracking/tighter` …) | `-0.02em` (display, 34px+) · `-0.01em` (headings, 17–22px) · `0em` (body/UI, incl. every input value) · `+0.01em` (micro-labels, 11px, uppercase) — exactly 4 tokens (the former `tracking/code` was retired with the BLIK exception) |
| `weight` | `--weight-400/500/600/700` (`weight/400` …) | `400, 500, 600, 700` |
| `family` | `--family-geist/space-grotesk/chakra-petch/barlow/barlow-condensed/mono` (`family/…`) | The six physical stacks, defined **once**. No duplicate Font Family definition exists in code; brand/semantic aliases below point here. (`--font-mono` theme token = `var(--family-mono)` is retained for compatibility but binds no numeric text — numbers use `font/numeric` → body.) |

##### Layer 2 — Semantic Typography

Role utilities own size / line-height / tracking by aliasing Layer 1 only; weight always comes from a `font-*` utility at the call site, colour from the semantic ink tokens below.

| Semantic role | Alias (size / line / tracking) | Weight | Strict UI roles |
| --- | --- | --- | --- |
| `type-large-title` | `size/34 / line/41 / tighter` | `700` | Hero balance (`850 PLN`), amount display |
| `type-title-1` | `size/28 / line/34 / tighter` | `700` | Amount-keypad digits |
| `type-title-2` | `size/22 / line/28 / tight` | `700` | Money input values (`100`), result heroes (`+100 PLN deposit`) |
| `type-title-3` | `size/20 / line/25 / tight` | `600` | Screen & sheet titles (`Responsible play`, `Manage cards`) |
| `type-headline` | `size/17 / line/22 / tight` | `600` | Navigation titles (`Cashier`, `BLIK deposit`, `History`) |
| `type-callout` | `size/16 / line/21 / normal` | `600` / `500` | Primary CTAs (`Deposit 100 PLN`), text input values (card number, name), primary card titles (`BLIK`, `250 PLN`) |
| `type-subheadline` | `size/15 / line/20 / normal` | `600` / `400` | Segmented controls (`Deposit / Withdraw`), secondary card titles, secondary CTAs, `Total to pay` row |
| `type-footnote` | `size/13 / line/18 / normal` | `600` / `500` / `400` | Section headers, external field labels, row subtitles, quick chips, summary rows |
| `type-caption-1` | `size/12 / line/16 / normal` | `600` / `500` / `400` | Helpers, limits, badges, timestamps, compliance links |
| `type-caption-2` | `size/11 / line/13 / wide` | `500` / `600` | Floating micro-labels, navbar sub-balance, `18+` pill |
| `type-numeric` | `size/12 / line/16 / normal` + numeric family (`font/numeric`) | `400` / `500` | Transaction IDs, IBANs, PESEL (caption-1 rung, tabular — the one numeric face; replaces the retired `type-mono`) |

**Money part aliases** (`MoneyText` anatomy — whole-number rungs replacing the former fractional em scalings):

| Alias | → Primitive | Used for |
| --- | --- | --- |
| `type-money-fraction-sm` (`money.fraction.sm`) | `size/11 / line/13` | Quiet decimals at card/inline/title2 sizes |
| `type-money-currency-card` (`money.currency.card`) | `size/13 / line/18` | Currency code at card size |
| `type-money-currency-inline` (`money.currency.inline`) | `size/13 / line/18` | Currency code at inline/title2 sizes |
| `type-money-currency-xl` (`money.currency.xl`) | `size/28 / line/34 / tighter` | Currency code at display/hero (large-title) sizes |

`money.fraction.xl` (the former XL fraction at the removed largest display size) is deleted: display/hero decimals stay full-size in `money-secondary`, and no 42/56 rung exists to scale from.

**Brand font aliases** — semantic `font.body` / `font.display` / `font.numeric` (CSS: `--brand-font-body/display`, consumed by the `--font-sans`/`--font-display` theme tokens; `--font-numeric` = `var(--brand-font-body, …)` and Figma `font/numeric` alias `font/body` in every mode) alias `family` primitives per brand skin, never raw stacks. `font.mono` is retired for numbers (the variable/token remain defined, unbound):

| Brand (`data-brand`) | `font.body` | `font.display` | `font.numeric` (= `font.body`) |
| --- | --- | --- | --- |
| NovaBet (default) | `family/geist` | `family/geist` | `family/geist` |
| VoltPlay | `family/space-grotesk` | `family/chakra-petch` | `family/space-grotesk` |
| ArenaBet | `family/barlow` | `family/barlow-condensed` | `family/barlow` |

A future white-label skin is one `[data-brand]` block aliasing the same six `family` primitives — no new stacks, no component forks. (Code brands are exactly NovaBet, VoltPlay, ArenaBet.)

**Numeric rule (single family).** Every number renders in the one numeric family — `font-numeric` (i.e. `type/sans` per brand) with `tabular-nums` — mandatory on every balance, currency input, quick chip, keypad digit, timer/countdown, masked card number, BLIK/OTP code, IBAN/PESEL, history amount, and transaction ID. Applied at the token/component level (`MoneyText` every size, `CurrencyAmountField`, `QuickAmounts`, `AmountKeypad`, `CodeInput`, numeric `FloatingInput` call sites, `type-numeric` for reference strings), never per-screen. `font-display` serves non-numeric headings only (ArenaBet's title-2 display override explicitly yields to `.font-numeric`); `font-mono`/`type-mono` are retired for numbers. There is one rule for every input value — BLIK included: Callout size (Figma `Body / Callout Medium`, 16px/500, normal tracking, tabular for digits). `tracking/code` and the `Code / Input` style were retired once the BLIK field joined the standard inputs (both deleted after a zero-usage rescan), and cardholder names render in normal title case as typed (`Ada Nowak`, never forced uppercase). Figma mirror: `font/numeric` (Theme collection, `VariableID:496:2255`) aliases `font/body` in all three brand modes; the numeric text styles (`Display / Hero Balance`, `Heading / Title 1`, `Heading / Title 2`, `Code / Mono`) bind it, as does every unstyled numeric text node — a file-wide rescan shows zero numeric texts resolving to `font/display`/`font/mono` (the only unbound numeric strings left are documentation sheet titles and the 5px CVC glyph artwork). Figma cannot set OpenType `tnum` via the API (`openTypeFeatures` is read-only on text nodes and styles), so tabular figures in Figma rely on the brand faces themselves; code enforces `tabular-nums`.

**Hierarchy rules.** (1) An optional/secondary toggle title (`Save BLIK 1-Click`: footnote semibold) is never larger or heavier than the primary input values above it (BLIK code: callout medium). (2) Helper text is never darker or larger than its parent label — helpers are caption-1 muted, always at least one rung and one ink level below the label they serve. (3) Body copy never goes semibold; `600` is reserved for headline, title-3, active segmented labels, secondary/emphasis titles, and field labels. Documented weight exception: every `ActionButton` label is `500` at its size rung (hierarchy from fill and colour, never weight) — so `md` buttons are subheadline-sized medium and `sm` buttons footnote-sized medium.

#### Text colour hierarchy (4 levels)

Every brand skin and both themes speak the same four ink levels — colour utilities are semantic tokens, never raw hex in chrome:

1. **Primary (`text-foreground`)** — titles, amounts, entered user input values (`100`, `428 913`), active states. User-entered data is *never* brand blue.
2. **Secondary (`text-muted-foreground`)** — section headers, field labels, row subtitles, helper copy, inactive tabs, reset actions (`Clear`).
3. **Tertiary (`text-text-tertiary`)** — placeholders (`000 000`), the hero currency unit (`PLN` beside `850`, via `money-secondary`), legal/security footer text (`PCI-DSS Secured`), chevrons and hints.
4. **Semantic accents, strictly purposeful** — brand accent (`text-primary` / `text-primary-text`) for clickable links and actions only (`Paste`, `View`, active CTAs/chips); success emerald for bonuses (`+100 PLN`), positive feedback (`✓ Code ready`, `Free`); warning amber for pending statuses and timers (including the bonus countdown pill); danger red for validation errors and failed transactions. Passive count badges (`3 saved cards`) are neutral surface/muted, not brand blue.

Unified zinc ink palette (light `.cashier-paper`): primary `#18181B`, secondary & section labels `#71717A`, tertiary captions & muted decimals `#A1A1AA` (dark `.cashier-ds`: `#F4F4F5` / `#A1A1AA` / `#71717A`). Hero money secondary — the 34px decimals beside a hero value, plus hidden-balance dots and the empty amount placeholder — uses the cool hue-210 gray `#C6C9CC` on paper (`#A1A1AA` on dark): display-only, ~1.7:1, never for body copy. (The hero currency code now sits on the `money.currency.xl` alias at size/28 in the same gray.)

**Form-field text roles (D1 / D1b / D7).** Identical across all brand skins and both themes: external field labels are footnote semibold `text-muted-foreground`, always left-aligned (`BLIK code`, `Card details`, the `Save BLIK 1-Click` toggle title — no optional toggle ever reads louder than the value it names); the floating label inside a text field rests at footnote size and floats to caption-2 medium on focus/filled (turning primary on focus); helpers and limits are caption-1 muted (`Min 100 PLN · Max 10 000 PLN` under the amount field — never pitch black, never darker than their label); completed-field feedback is caption-1 medium in the success token (`✓ Code ready`, one short line, never repeating instructions that already live under the CTA). In Error, the floating label turns `status/danger` on every field kind — the counterpart of the accent label on Focus — and the Picker trigger floats its label on focus/open exactly like a text field, so an empty focused select and an empty focused input read identically.

Money surfaces use `<MoneyText />`: whole digits carry full contrast; `display`/`hero` (large-title) decimals run full-size in `money-secondary` and the currency code on `money.currency.xl` (size/28, semibold, money-secondary); `title2` is the BalanceCard/status rung; `card` money sits at callout and `inline` at subheadline (both semibold tabular), with currency on `money.currency.card`/`inline` (size/13) and quiet decimals on `money.fraction.sm` (size/11) — all whole-number aliases, no em scaling. Every size binds the single `font-numeric` family (never `font-display`). Withdrawals use the true typographic minus sign (`−`, `U+2212`). Brand skins map `money-secondary` into their own gray family — VoltPlay/ArenaBet set it to their muted (dark) and tertiary (paper) grays; NovaBet keeps the base value.

**Figma sync status.** The Figma file (`Cashier-v4`) mirrors this architecture: `Typography Primitives` now holds only whole-number sizes (11–34, no 42/56, no fractional `money-*`), the ten `line/*` primitives, `weight/400–700`, and `family/*` stacks; brand fonts live in the single `Theme` collection as `font/display|body|mono|numeric` aliases per brand mode (the former `Semantic Typography` and `Shape` collections were merged into `Theme` — see `FIGMA-SYNC-MIGRATION.md` §36; one mode switch now drives colour, radius and font together). Two platform constraints remain, by design: (1) Figma letter-spacing variables are px-per-role, so the nine role tracking variables bound to text styles (`tracking/headline`, `tracking/body`, `tracking/none`, …) stay — the canonical em scale above is the code source of truth, and every domain tracking variable (`tracking/money-*`, `express-*`, `currency-*`, …) was deleted as unbound; colour/spacing/radius follow-up sync is tracked step-by-step in `FIGMA-SYNC-MIGRATION.md`; (2) Figma variable panel order is creation order and cannot be re-sorted via API, so `size/16`/`size/28` sit at the end of the list despite the ascending values. Input consolidation + numeric unification (Dec 2026): `01 · Input` is one universal `Input` set (Text · Text Grouped · Money Field · Picker, plus the 5-state BLIK Code row) — 20 legacy variants deleted only after their screen instances were swapped to canonical components (Money Plain → Money Field on the Withdrawal screens; Code/Code Card → BLIK Code inside the BLIK Code Form organism), and the grouped-card specimen block removed: `font/numeric` created (now `VariableID:496:2255` in Theme, aliasing `font/body` per brand mode) and bound on the numeric text styles (`Display / Hero Balance`, `Heading / Title 1`, `Heading / Title 2`, `Code / Mono`); the one Title-2 heading (`Verify your account to withdraw`) keeps the display face via a detached style + `font/display` binding. Follow-up: every input value incl. BLIK unified to `Body / Callout Medium` (16px/500/normal tracking); the `Code / Input` style and `tracking/code` variable were deleted at zero usage. See `FIGMA-SYNC-MIGRATION.md` §12 + §15.

**Sanctioned exceptions (complete list).** (1) SVG artwork text (the `123` on the CVC card glyph in `payment-icons.tsx`). (2) `ActionButton` labels at weight 500 on every size rung (above) — the Figma `Button` set text styles are Semibold, a documented diff: hierarchy comes from fill and colour, never weight. (3) Generic shadcn `ui/tabs` triggers at footnote — the cashier's own segmented controls are subheadline. Anything else off-scale is a bug. (`ExpressPayButton` carried an exception here until the Figma `Express Pay Button` set unified both providers on Callout Semibold — see `FIGMA-SYNC-MIGRATION.md` §116.)

Money uses `Intl.NumberFormat` with `currencyDisplay: "narrowSymbol"`, except PLN which always uses `"code"` so entry and receipt share one affix (`10 PLN`, `10,50 PLN`). Whole amounts never pad `,00` anywhere — entry, review, receipts, and balances all drop cents on whole values (`250 PLN`) and show them only when they exist (`250,50 PLN`).

### Space and shape

- **4px spacing grid** (Tailwind `--spacing: 0.25rem`): use integer steps (`4 / 8 / 12 / 16 / 20 / 24px`) — zero arbitrary `14px` or half-step card paddings. The one sanctioned half-step is `10px` (`mt-2.5`), reserved for the deposit proximity pairs below (limits helper → quick chips, CTA → trust line).
  - Screen horizontal gutters: `16px` (`px-4`).
  - Between major sections (Hero ↔ Pending withdrawals ↔ Bonus ↔ Recent deposits ↔ Methods): `20px` (`gap-5`).
  - Section label → content (all sections, including horizontal strips): `8px` (`gap-2`).
  - Stacked sibling cards / chips / actions: `8px` (`gap-2`).
  - Standard card padding: `16px` (`p-4`) for panels/receipts/notices; `16px × 12px` (`px-4 py-3`) for compact interactive rows (`MethodRow`, `ExtendableStatusBar`, `WelcomeBonusOffer`, `StatusToast`).
  - **Deposit proximity scale (D1 / D1b / D7):** tightly bound pairs sit at `4px` (toggle title → subtitle, `mt-1`), `8px` (field label → input, input → status/helper and the limits helper line, `mt-2`/`gap-2`) and `10px` (limits helper → quick chips, CTA → lock trust line, `mt-2.5`); the hairline inside the joined amount + code card carries symmetrical `16px` on both halves (`p-4` above and below the divider); sibling cards sit `12px` apart (`gap-3`); the sticky summary → CTA gap is `12px` (`mb-3`).
- **Unified concentric radius ladder** (`src/styles/cashier-ds.css`):
  - `--radius-sheet`: `24px` (`rounded-sheet` / `rounded-t-sheet`) — desktop widget shell & bottom sheets.
  - `--radius-card`: `16px` (`rounded-card`) — every card, grouped list, notice, receipt, and form panel (inner concentric border: `calc(var(--radius-card) - 1px)`).
  - `--radius-control`: `12px` (`rounded-control`) — inputs, sheet pickers, OTP code cells, keypad keys, limit banners, nested progress boxes.
  - `--radius-chip`: `8px` (`rounded-chip`) — express brand pill boxes (`40 × 28px` and `48 × 40px`), square checkboxes. The main-widget brand chip is the 46 × 28px full-round `PaymentChip`.
  - `--radius-badge`: `6px` (`rounded-badge`) — `18+` compliance badge and micro tags.
  - `rounded-full` — primary/secondary pill buttons, segmented tabs, quick-amount chips, switches, status pills.
- Sheet: top corners `24px`, maximum height 86% of the widget.
- **One card system.** Every card, panel, grouped list, notice, receipt, empty state, and status row is the same thing: a flat `bg-surface-2` fill (light `#F4F7FA` (cool blue-tinted gray) on the white canvas; dark `#1E1E2E` on `#0A0A14`) with `rounded-card` — never a border, ring, or shadow. Hover states lighten the fill (`hover:bg-surface-3` or its translucent variant), they never lift. Deliberate exceptions, and only these: the dashed “add destination” ghost button (dashed border signals *add*), and semantic fills that replace neutral gray (`bg-warning-surface`, `bg-danger-surface`, success-tinted upload panels).
- **Where borders still live:** standalone controls on the canvas (icon buttons, inputs, segmented triggers, logo chips needing a white plate) and floating layers. Inside a filled card, controls are defined by fill contrast alone: white `bg-surface-1` buttons/chips in light, `bg-surface-3` in dark — no shadow, no ring. Inputs are wells (`bg-well`) on the canvas and `bg-surface-1` inside filled cards.
- Depth: no elevation on cards, rows, chips, or buttons at rest — in either theme. Every shadow in the widget reads one theme-scoped elevation token and appears only on floating layers — no ad-hoc values:
  - `--toast-shadow` — floating toasts.
  - `--shadow-popover` — popovers and floating menus.
  - `--shadow-sheet` — bottom sheets lifting off the canvas.
  - `--shadow-scrim` — content raising above a bottom sheet or scrim, and the sticky header bar once scrolled.
  - `--shadow-soft` / `--shadow-medium` — reserved for brand overrides and legacy floating contexts; never on in-canvas cards.

#### Height scale

Every control height is a multiple of the 4px base; one rung per role. Nothing sits between rungs.

| Height | Role | Used by |
| --- | --- | --- |
| 4px | Atom | sheet grabber |
| 32px | Small control | method icon wells (there is no 32px text field — the text-field rung is 56px) |
| 36px | Compact chip | quick-amount chips, preset chips, `ActionButton sm`, paired sheet actions, balance pill action |
| 44px | Standard control | icon buttons, header actions, history close, method row mark, `ActionButton md`, direction tabs (segmented) |
| 50px | Primary CTA | `ActionButton lg`, ExpressPay buttons, full-width primary CTAs |
| 56px | Primary control | text fields, the single BLIK code field, selects, triggers, keypad keys (delete included) |
| 64px | Chrome | widget header |

- Buttons follow the iOS capsule ladder: a 50px primary CTA with a 16px medium (`500`) label (callout), 44px standard actions with 15px labels (subheadline), and 36px compact chips with 13px labels (footnote). Every action button is a capsule (radius = half its height); rect radii belong to cards, list rows, and keys only.
- Primary controls (fields, selects, triggers, keypad keys) share one 56px height — values at callout (16px), money values at title-2 (22px) — a field never looks small next to a total.
- Icon-only buttons are 44px (`size-11`); compact chips sit at 36px.
- Brand payment marks: every mark sits in the shared 44 × 28px full-round `PaymentChip` (white in Day, `surface-3` in Night — Figma token `bg/payment-chip`). The six Polish rails (BLIK, Apple Pay, Google Pay, Visa, Mastercard, Przelewy24) are **clean inline SVGs** (`payment-icons.tsx`, geometry from @tabler/payments-react): monochrome wordmark parts use `currentColor` (ink in Day, white in Night), Visa is `#1434CB` in Day / white in Night (Figma `logo/visa`), and fixed accents stay brand-true (BLIK gradient dot, Google 4-colour G, Mastercard circles `#EB001B/#F79E1B/#FF5F00`, P24 red `#D13239`). Heights are **per logo**, tuned to ~14px tall inside the chip: blik 14, applepay 13, googlepay 13, visa 11, mastercard 14, p24 12 (Revolut is a wordmark file at 17px tall, `dark:invert`; Trustly/Paysafecard/Skrill/Neteller/Sepa remain Tabler plates, dual-rendered light/dark). Compact 28px circle marks scale these at ~2/3; the express `MethodLogoPill` maps its plate sizes to inline heights by glyph fraction. Header logos render **bare** (no chip) at 20–22px in a 64px header (`py-3`, 4px gap to the subtitle). Keep in sync with `MethodMark` / `MethodCircleMark` in `src/App.tsx` and `MethodLogoPill` in `src/components/express-cashier-copy.tsx`.

**Field system — one shell, four kinds.** Every field in the widget is composed on `FieldShell` ([`field-shell.tsx`](src/components/cashier-ds/field-shell.tsx)): kinds own only their value anatomy, the shell owns the label row, box chrome, focus ring, and error treatment. Kinds: **Text** (`FloatingInput` — floating label; its `grouped` mode is borderless inside a card that owns the surface/hairlines, with an inset focus ring), **Money** (`CurrencyAmountField` — the Text kind with a currency suffix: floating label inside the box, left-aligned 22px value, currency code at the right edge), **Code** (`CodeInput` — grouped digits with Paste/Clear inside the box), **Picker** (`SheetPickerField` — a button trigger in the same box). There is no standalone generic/small input: a field that needs new chrome changes the shell, not a new component. (`AmountDisplay` is a read-only money display with an invisible keypad overlay, not a field, and stays separate.) The Figma `01 · Input` sheet mirrors this as one universal `Input` set (Text · Text Grouped · Money Field · Picker · BLIK Code): BLIK digits are Callout Medium at one size in all five states (Empty / Focus / Ready / Error / Disabled — never a size jump between typing and filled), the same rule as every other input, and Error is the same white `bg/surface-1` fill + danger border + danger floating label on every kind (never a tinted fill). The centred Money Plain amount and the grey standalone BLIK column were deleted — amounts are always the left-aligned Money Field, BLIK always the white card field. **Trailing slot:** `FloatingInput` accepts a `trailing` node pinned at the field's right edge (reserving `pr-12`); the Figma `Input` mirrors it as the `Show Trailing` + `Trailing` instance-swap slot on Text/Text Grouped (Picker chevron, Money PLN suffix and BLIK Paste/Clear are baked kind anatomy in the same position) — trailing icons are swapped inside the field, never glued on outside it (see `FIGMA-SYNC-MIGRATION.md` §41).

### Motion

- Colour and transform transitions: 150ms.
- Sheet entrance: 300ms slide-up; toast: 200ms fade/slide.
- Press feedback, exactly two values: `active:scale-[0.99]` for full-width rows and cards, `active:scale-[0.985]` for controls (buttons, chips, tabs). Nothing else.
- Loading uses a spinner plus the text label; the spinner is not the only signal.
- Under `prefers-reduced-motion: reduce`, animations and transitions collapse to 0.01ms and smooth scrolling is disabled. The spinner stops; the “Processing…” label remains.

---

## 5. Components

Primitives live in [`src/components/cashier-ds/primitives.tsx`](src/components/cashier-ds/primitives.tsx) and [`src/components/cashier-ds/field-shell.tsx`](src/components/cashier-ds/field-shell.tsx), with the Text and Code field kinds in [`src/components/ui/floating-input.tsx`](src/components/ui/floating-input.tsx) and [`src/components/ui/code-input.tsx`](src/components/ui/code-input.tsx). Each component is a small, typed React function; there is no hidden provider or context requirement.

| Component | Responsibility | Key behavior / notes |
| --- | --- | --- |
| `CashierShell` | Full-page reference wrapper | Applies `.cashier-ds`, centres the surface, full-bleed on mobile |
| `CashierSurface` | The bounded widget | 400px max width, 32px radius on desktop, label for the region |
| `CashierHeader` | Screen chrome | Optional back/close plus leading/trailing slots; 44px action slot; truncating title; close stays trailing whenever a back, leading or trailing action exists, otherwise leading. Method identity in the title is never microscopic: BLIK screens carry the full-size brand mark as the title visual (screen-reader title stays "BLIK"); other methods pair the name with a full-size chip mark, never the old 0.62-scaled 20px badge |
| `IconButton` | Small circular action | 44px target, accessible label, focus ring |
| `ActionButton` | The committed action | `primary`, `secondary`, `ghost`, `danger` (+ `support`); `lg`/`md`/`sm`; loading state; `leadingIcon`/`trailingIcon` slots sized 20/18/16px by size with 8/8/6px gaps, centered — mirrored in Figma as `Show Leading/Trailing Icon` + INSTANCE_SWAP slots on every Button variant |
| `AmountDisplay` | Money display | `aria-live="polite"`; optional invisible input overlay; muted zero |
| `AmountKeypad` | Digits, decimal, delete | 3-column grid; 56px targets with 28px digits (type-title-1); real buttons |
| `FieldShell` / `fieldBoxClassName` | Shared field chrome | The one label row and box recipe (radius, ground, hairline, the single `ring-[3px] ring-ring/20` focus ring, the single error treatment) plus named height tokens (`text` 56px, `grouped` 54px). Every field kind composes on it — new field chrome lands here, never as a new component |
| `CodeInput` | BLIK / OTP code entry (Code kind) | One single formatted field (56px, `rounded-control`, `16px` medium tabular digits (type-callout) grouped `3 + 3` as `428 913` — the same value rule as every other input), with a real input capturing keys, paste and SMS autofill (`one-time-code`, `maxLength` 7); state stays a plain digit string and only the display is grouped, so typing, backspace (including at the group space, which deletes the digit on the caret side of it) and space-containing pastes round-trip without losing focus or caret position, and never auto-submit on the last digit. Field label left (footnote semibold, muted), validity/ready status right on the same row (`Valid 2 min` muted → `✓ Code ready` emerald); `Paste` / `Clear` are plain text buttons with no background at the shared link spec (13px medium — `Paste` in primary text, `Clear` muted, identical type to the card `Change` link), sitting inside the right edge of the field; focus shows the primary border + ring, error turns both danger |
| `FloatingInput` | Text kind | Floating label (rests inside the box, floats on focus/filled; accent on focus, danger in error); standalone 56px shell box, or `grouped` borderless 54px rows inside a grouped card with an inset focus ring |
| `CardFields` | New-card entry (first deposit, or “Pay with a new card”) | “Card details” section label above one grouped card of `grouped` Text rows — card number / expiry + CVV/CVC / name on card — split by hairlines; brand mark (filled) or scan camera (empty) trails the number field, the CVV hint trails CVC, and no “Use saved card” link renders when no saved card exists. The save-card toggle sits below the card. Mirrored in Figma as the New Card Form organism (`Fill=Empty` / `Fill=Filled`) |
| `CurrencyAmountField` | Money kind (Money Field) | Text kind + currency suffix (56px, floating label inside the box, left-aligned 22px bold value (type-title-2), currency code pinned right); amount limits on the helper line under the field |
| `SheetPickerField` | Picker kind | Button trigger in the same shell box (56px); opens the option sheet; empty + focused/open floats the label like a text field (accent, danger in error) |
| `QuickAmounts` | Preset amounts | `aria-pressed`; soft-blue selected state; never a second filled action |
| `OptionCard` | Entry choice fork | `row` for compact lists, `stacked` for the entry sheet |
| `BalanceCard` | Balance context | Optional pill action (used by the general “Add funds” pattern) |
| `MethodTrigger` | Opens the method sheet | Chrome-free row: method name + chevron |
| `MethodGroup` | Radio group for methods | Arrow keys move focus; Home/End jump; Enter/Space select |
| `MethodRow` | A payment method | `role="radio"`, `aria-checked`, selected dot, 44px icon |
| `CashierSheet` | Bottom sheet | `role="dialog"`, `aria-modal`; focus moves in; Tab is trapped; Escape closes; focus returns |
| `SummaryList` / `SummaryRow` | Review receipt | Semantic `dl`; label/value rows; optional detail and emphasis |
| `StatusToast` | In-context status | `role="status"` or `alert`; success/warning/error tones |
| `InlineNotice` | Persistent explanation | Neutral/warning/danger; for fees, network warnings, or state |
| `EmptyState` | Quiet zero-data state | Says what will appear; optional next action |

The interactive flow in [`withdraw-cash-flow.tsx`](src/components/cashier-ds/withdraw-cash-flow.tsx) composes these primitives into the withdrawal path: hub → destination → amount → review → processing → home-with-toast, with the method sheet layered over amount and review. Deposits live in the widget (`src/App.tsx`) on the same primitives.

### Money helpers

[`money.ts`](src/components/cashier-ds/money.ts) contains:

- `formatMoney(value, currency, locale, options)` for display values.
- `formatAmountInput(raw, symbol)` for the live amount display.
- `sanitizeAmountInput(value)` for typed input.
- `parseAmount(raw)` for numeric state.

The withdrawal flow is fixed to PLN/pl-PL. Before shipping another locale, replace the hard-coded `currency` and `locale` in `WithdrawCashFlow` and check decimal separators, grouping, and the currency’s minor-unit rules.

---

## 6. Patterns

### 6.1 Cash hub

**Structure:** screen title, balance card, one full-width **Add cash** action, “Recent activity” section, empty or populated deposit list.

**Rules:**
- The balance is the context, not the hero. The action is the hero.
- The empty activity state says what will appear here; it does not invent a transaction.
- Once a deposit succeeds, add a real activity row with direction, method, and amount.
- The success toast is temporary; the activity row is the durable record.

### 6.2 General “Add funds” fork

**Structure:** a balance card with an **Add funds** pill opens a sheet titled “Add funds”. The sheet has two stacked `OptionCard`s:

- **Add cash** — “Use BLIK, card, or bank transfer…”
- **Withdraw cash** — “Send funds to your verified Polish bank account…”

**Rules:**
- Two choices maximum at this level.
- Peer actions share equal visual weight.
- Each subtitle says where the money comes from or goes.
- Do not show provider jargon here.
- Closing the sheet returns to the balance, not a blank state.

This is the pattern shown in `EntryPattern`. The live deposit flow in `src/App.tsx` is cash-specific; the fork remains a composition pattern rather than a required step.

### 6.3 Amount entry

**Structure:** close/back header, centered serif amount, method trigger, quick amounts, **Review**, keypad.

**Rules:**
- Zero is muted; a valid amount is white.
- Review is disabled until the amount is within provider limits. Reference: `$1` minimum, `$5,000` maximum.
- Maximum two decimals. The keypad prevents a third fraction digit and ignores further digits after nine characters.
- Quick amounts are a shortcut, not a mode; editing the amount clears the selected state unless it still matches.
- BLIK code entry is one single formatted field (`428 913`), never segmented pill cells, and never auto-submits on the sixth digit — the player reviews the amount and the `Save BLIK 1-Click` toggle first, then taps Deposit. The header row carries `Valid 2 min` (muted) in the empty/partial state and `✓ Code ready` (emerald) once complete; `Paste`/`Clear` live inside the field's right edge.
- The amount block is vertically centred in the space above the controls so the number does not sit stranded under the header.
- Tapping the amount focuses a real, transparent input with `inputMode="decimal"`; keyboard users can type, paste, or use the keypad.
- The amount is announced politely. The error is linked with `aria-describedby` and announced with `role="alert"`.

### 6.4 Method sheet

**Structure:** scrim, grabber, 20px title (type-title-3), 44px close, radio rows.

**Rules:**
- The sheet opens over the amount screen; the dimmed amount remains visible as context.
- The selected method gets an blue dot and a subtle blue ring; unselected rows get a chevron.
- Arrow keys move focus within the group; Home/End jump to the ends; Enter/Space commits and closes.
- Escape and the scrim close the sheet; focus returns to the trigger.
- No “Apply” button. A method selection is a single-choice action; adding a second confirmation would be redundant.
- Keep method descriptions factual (“Visa or Mastercard”, “Instant bank transfer”) and free of unverified speed or approval promises.

### 6.5 Review

**Structure:** back/close header, amount display, receipt rows, **Confirm** anchored at the bottom.

**Rules:**
- Show **You receive**, **Payment method**, **Fee**, and **Total to pay**.
- The fee belongs next to the method that incurred it; never reveal a known fee only on the provider page.
- Use the same currency and precision as the amount screen. The reference shows decimals on review only when the amount has them.
- Confirm is the only filled action. Back is chrome; close is a chrome action.
- If the amount is invalid or the method is unavailable, keep the user on the amount screen and explain why.

### 6.6 Processing

**Structure:** the same review screen, with Confirm replaced by a disabled, in-place **Processing…** button and spinner.

**Rules:**
- Do not navigate to a spinner-only screen; keep the amount and receipt visible.
- Disable repeat submission and the close/back actions while the request is in flight.
- Announce busy state with `aria-busy`; keep the visible label meaningful.
- When the request resolves, either return to the hub with a success toast or keep the user in context with a pending/failed notice that states whether anything was charged.

### 6.7 Success

**Structure:** return to the cash hub; show a success toast at the top; update the balance and recent activity.

**Copy:** “Cash added” / “Your new balance is $250.50.” The activity row reads “Cash deposit”, “Today · Bank transfer”, “+$250.50”.

**Rules:**
- The toast is not the only confirmation. The balance and activity row must reflect the result.
- Do not show a success state if the provider has only accepted the request; use “Payment pending” with a clear next step.
- Auto-dismiss is a convenience, not a guarantee. If the result is important, keep a durable record in activity.
- Do not animate the balance count-up. The final value should be legible immediately.

### 6.8 Empty and error states

- **Empty:** say what will appear and keep the next action within reach. Never fill the space with a fake value.
- **Inline error:** explain the specific problem and whether money moved. Use `InlineNotice` or the amount error; use `role="alert"` for errors.
- **Toast:** use for transient confirmation, not for errors that require a decision.
- **Disabled:** `ActionButton` uses a reduced-opacity state and removes pointer events. Do not rely on colour alone; the label and context explain why the action is unavailable.

### 6.9 Withdrawal flow

**Structure:** the withdrawal hub shows the available balance and a single **Withdraw cash** action. The amount screen shows the available balance as the limit; the method sheet offers bank transfer and card; the review shows **You withdraw**, **Destination**, **Fee**, and **Total deducted**; success returns to the hub with a toast and deducts the amount plus fee.

**Rules:**
- The balance is the hard limit; the user cannot withdraw more than `balance - fee`.
- The fee is always shown before Confirm and is added to the total deducted.
- The destination is a verified Polish bank account (PL IBAN) or saved card.
- Success reduces the balance by `amount + fee` and leaves a durable activity row.
- Failed, canceled, and expired states state that nothing was deducted.
- **Pending withdrawal actions (always 2 buttons):** every pending withdrawal — whether **In review** or **Processing**, in the Withdraw hub (`Pending withdrawals`), Transaction History, or Withdrawal Status screen — always shows both **Cancel withdrawal** and **Contact support**. Tapping **Cancel withdrawal** runs the live check in the confirmation sheet and reports when the payout has already been sent and can no longer be stopped.

---

## 7. Content rules

### Interface copy

- **Outcome-first:** “Add cash”, “Cash balance”, “You receive”, “Payment method”, “Fee”, “Total to pay”, “Cash added”.
- **One pay disclosure:** deposit CTA labels carry the amount; a centered line above the CTA renders only when it adds information the label doesn't — `You pay {total} · Fee {fee}` when a rail charges a fee, and the `+{bonus}` chip when a bonus is active. At zero fee with no bonus, nothing renders above the CTA: "No fee" is already stated on the method row and the limit line. The rule is identical in the main flow (all methods) and the repeat sheet. The repeat sheet opens collapsed (Figma `Quick Deposit Sheet` State=Collapsed): a last-amount summary row (label + amount + Edit ghost button, no quick chips, no limits line), then the method-confirmation zone. Edit expands the amount zone to the always-editable Money Field + limits helper + quick chips (same pattern as the main flow); focusing the amount docks `AmountKeypad` below the footer CTA (State=Editing), focusing the confirmation zone returns to Expanded. The sheet header is mark-only: the brand mark on its white 56×34 plate centred (no name text, no glow — mirroring the Figma Cashier Header seamless anatomy); the method name stays the dialog's accessible title. In the repeat sheet the bonus segment uses the same emerald success token as the main-flow summary (never the blue link colour).
- **Form text roles:** external field labels are footnote semibold muted-foreground, left-aligned (`BLIK code`, `Card details`, the `Save BLIK 1-Click` toggle title alike — no label ever outranks the value it names); floating labels inside inputs rest at footnote size and float to caption-2 medium (`Deposit amount`, `Card number`); helpers and limits are caption-1 muted (never pitch black, never darker or larger than their parent label); completed-field feedback is caption-1 medium emerald (`✓ Code ready`, with no repeated approval instructions). Section headings outside forms are footnote medium muted (`data-section-label`, the ArenaBet brand hook).
- **Hints state constraints, not balances.** The deposit amount limits sit on the helper line directly under the amount field at helper size (`Min 100 PLN · Max 10 000 PLN`, max already clamped by any remaining daily budget) — stated once, at the field they constrain, not repeated in the label row; errors replace that line under the field at `8px`. Responsible-play budget state — remaining out of total, reset at midnight — never renders inline; it lives one tap away behind the ⓘ popover on that same helper line and in Responsible play.
- **Money Field amount input.** In every amount zone (deposit, repeat, withdrawal) the amount is the Money Field input — never a hand-built centred box: the Text-kind 56px shell box carries its label as a floating label inside the box (footnote at rest, caption-2 once floated), a left-aligned 22px bold tabular value (type-title-2), and the currency code pinned to the right edge. Field → limits helper line is `8px`; helper line → quick chips is `10px`. The limits helper line under the field states `Min … · Max …` (see hint rule above) and errors replace it.
- **Sticky payment summary.** The collapsed `Payment summary` row is pinned in the sticky sheet footer directly above the CTA (`12px` gap, then `10px` to the lock trust line), never in the scroll body: left label at helper size; the right group carries the optional emerald `+{bonus} bonus` segment and the bold tabular total together, then the up chevron. Expanding grows the breakdown **upward above the summary row** so the CTA stays anchored under the thumb, and the chevron flips down. The row hides itself entirely when `fee === 0 && bonusAmount === 0` — a bare total would only duplicate the CTA label. In the breakdown, a first deposit (welcome offer, or a zero balance) labels its bonus row `{match}% first deposit bonus`, never the reload title; reload offers keep their own title for returning players.
- **Compact status screens.** The payment-status screen answers three things at a glance — state, amount, what happens next — and nothing else. EVERY state — pending, success, unknown, failed, canceled, expired — uses the same Cash App/Monzo/MoonPay amount-led hero, so the screen never changes anatomy between good and bad news: the 40px tone badge and the amount at the 22px Title-2 rung form the mark — the single bold head, the money stays visible whatever the news — followed by one tight caption block: one short muted subheadline line (the action / next-step line) and, one rung below it, at most one caption-1 fact (live BLIK countdown, "Approve in your banking app", the green success fact, "Nothing was charged.", "Insufficient funds.", "Don't pay again.", an arrival ETA) — supporting facts always sit on the caption-1 rung, never the same 15px as the action line, so the action line reads as the head of the block and the facts as footnotes to it. There is no emphasis line and no hero paragraph — hero copy is one short fact at most, every hero line is full-width centered (never a narrower max-width wrapper mixed in), and recovery instructions live in the footer buttons, the timeline, and the caption-1 footnote (the "nothing has been charged yet — we'll keep checking" reassurance sits there, MoonPay-style), never stacked in the hero. When a failed payment was charged, the charged warning is the InlineNotice above the card, not hero copy. Below the hero, one MoonPay-style transaction card (`TransactionTabsCard`) replaces the old stacked timeline + receipt cards: it opens straight onto a full-width sm segmented pill pair in its neutral variant (ink active pill on the well track — never primary blue, which carries no status meaning; the track spans the card's content area, MoonPay-style — never a narrow floating island) — **Status** carries the live timeline, **Details** carries the bare receipt rows. No card header line: the timeline already says which step we're on and the hero already says what to do next, so a "Step 2 of 3: Confirm in bank app" title would duplicate both. Status is selected by default, and a live BLIK countdown replaces the `Expires` receipt row. The footer never carries a full-width CTA on pending screens — cancel and Contact support render as centred ghost sm actions. Withdrawal status screens carry the SAME footer pair on every state — Cancel first (primary sm), Contact support second (ghost sm) — instead of state-specific primary/secondary actions; the cancel sheet itself reports when a transfer has already been sent and can't be stopped, so the button never promises more than the check allows. Deposit pending keeps the centred ghost pair (danger-tinted cancel), and non-pending deposits keep their contextual primary (Try again / Choose another method / Back to game). The status palette follows the **one-accent-per-screen** rule: exactly one accent color appears, always matching the hero badge's tone — orange on pending (badge + live timeline dot), green on success (badge only), red on failed (badge + the failed step's x). Timeline connectors are neutral hairlines, completed steps are neutral surface-3 checks (the glyph says "done", color doesn't have to), the card carries no tone ring, the tab pair is neutral ink, and destructive red is reserved for the cancel action alone.
- **One control height per role (field tokens):** text fields, selects, triggers, and keypad keys are 56px tall with callout (16px) values — money values at title-2 (22px) — a field never looks small next to a total; the single BLIK code field uses the same 56px text rung as the amount field above it in the joined deposit card — no special-case deposit height — and borderless grouped card rows are 54px. Heights are named once in `fieldHeights` (`text` / `grouped`), never re-literalised per component. Buttons follow the iOS capsule ladder: 50px primary CTA (`ActionButton lg`, ExpressPay), 44px standard actions, 36px compact chips.
- **Plain language:** “Use a card or bank transfer”, not “Initiate a fiat on-ramp”.
- **No implementation labels:** do not put “demo”, “prototype”, “mock”, or similar words in the widget.
- **No unavailable-address copy:** never show “No deposit address available” or tell the user a QR/address is unavailable.
- **Prototype data:** the prototype may show an illustrative address and QR. Production must replace them with real provider data and must not present nonfunctional data as usable.
- **No unsupported promises:** do not promise instant approval, zero fees, or guaranteed arrival unless the provider contract guarantees it.

### Money copy

- Label the outcome, not the mechanism: “You receive” and “Total to pay” beat “Debit amount” and “Gross”.
- Receipts are label + value only; fee detail lines add a second row and bloat the card.
- Match the precision across amount, fee, and total.
- Use the currency's narrow symbol in UI and the full code in provider/debug contexts — except PLN, which uses the code everywhere (`10 PLN`, `10,50 PLN`) so entry and receipt never mix `zł` and `PLN`.
- Do not use a negative sign for a deposit in the activity list; use a positive amount and a deposit icon/direction.

### Status vocabulary

| State | Use | Copy pattern |
| --- | --- | --- |
| Success | Provider confirms the credit | “Cash added” + new balance |
| Pending | Request accepted, credit not final | “Payment pending” + what happens next |
| Delayed | Provider or bank is slow | “Still processing” + expected next step |
| Failed | Declined or errored | “Payment declined” + whether anything was charged |
| Unavailable | Method/rail not offered | Explain the alternative; do not silently hide the method |

---

## 8. Accessibility

### Semantics

- The widget is a labelled `section`; screen titles are `h1`; section headings are `h2`.
- The amount display is `aria-live="polite"` and `aria-atomic="true"`.
- The visible number is backed by a real input with a label, hint, and error association. The input is transparent but focusable and typeable.
- Quick amounts use `aria-pressed`; methods use `role="radio"` and `aria-checked` inside a labelled `radiogroup`.
- The sheet is a labelled `role="dialog"` with `aria-modal="true"`.
- Toasts use `role="status"` with polite announcement; error toasts use `role="alert"` with assertive announcement.
- Decorative icons are `aria-hidden`; icon-only buttons have accessible names.

### Keyboard

- Every action is a native button; no clickable `div`s.
- Amount input: type digits and a decimal separator; keypad buttons are focusable and labelled.
- Method group: Arrow keys move focus, Home/End jump, Enter/Space select and close.
- Sheet: focus moves into the dialog on open; Tab cycles inside; Escape closes; focus returns to the trigger.
- Visible focus: 2px blue ring with a 2px offset on controls; the amount wrapper uses a focus-within ring.
- Touch targets: 44px icon buttons and close; 56px keypad keys. Compact chips are 36px high.

### Motion and contrast

- Reduced motion is handled at the `.cashier-ds` scope.
- The primary action, body text, secondary text, success, and danger all meet AA or better on the canvas.
- `text-tertiary` on `surface-2` is 4.21:1; keep it to chevrons, separators, and non-essential glyphs. Use `muted-foreground` for any supporting sentence.
- Do not use colour as the only signal for selection or status; pair it with a dot, icon, label, or text.

### Integration notes

- The reference sheet traps Tab and marks itself `aria-modal`, but the background is not made `inert`/`aria-hidden` by the primitive. In a full application, make the background inert while the sheet is open so screen-reader virtual navigation cannot escape it.
- The success toast auto-dismisses after five seconds. For critical outcomes, keep the activity row and consider a persistent status surface.
- Test with a keyboard only, VoiceOver/NVDA, 200% zoom, and reduced motion. Test long method names and large amounts before shipping.

---

## 9. Implementation and adoption

### File map

| Path | Purpose |
| --- | --- |
| `src/styles/cashier-ds.css` | Tokens, theme scope, reduced-motion overrides |
| `src/components/cashier-ds/primitives.tsx` | Reusable primitives |
| `src/components/cashier-ds/withdraw-cash-flow.tsx` | Interactive withdrawal flow |
| `src/components/cashier-ds/money.ts` | Money formatting and input helpers |
| `src/stories/design-system.stories.tsx` | Storybook documentation and specimens |
| `src/index.css` | Loads IBM Plex Mono + the design-system stylesheet |
| `.storybook/preview.tsx` | Applies `.cashier-ds` to all `Cashier/*` stories; full-bleed for Screens and Design system, padded for docs stories |

### Scoping

The theme is intentionally scoped:

```tsx
import { CashierShell } from "@/components/cashier-ds/primitives"
import { WithdrawCashFlow } from "@/components/cashier-ds/withdraw-cash-flow"

<CashierShell>
  <WithdrawCashFlow />
</CashierShell>
```

`CashierShell` applies `.cashier-ds`. To migrate an existing screen, wrap only that subtree; do not move the token declarations into `:root` until every consumer is ready, because they override core shadcn variables such as `--background`, `--primary`, and `--ring`.

In Storybook, all `Cashier/*` stories already render inside `.cashier-ds` via the preview decorator. That means Foundations, Controls, Payment components, Screens, and Deposit progress inherit the black canvas, blue action, and serif money tokens without rebuilding their layout. `Cashier/Screens` and `Cashier/Design system` are full-bleed; the docs stories keep a padded canvas.

The live cashier in `src/App.tsx` is built with the same primitives: `CashierSurface` shell, `CashierHeader`, `MethodGroup` + `MethodRow` selection, `CurrencyAmountField` + `QuickAmounts`, `SummaryList` receipts, `StatusToast` status, and `ActionButton` primary actions. Transaction history uses DS cards with a direction icon whose color follows the status (green = completed, yellow = pending, red = failed, gray = canceled/expired) and a two-column row: method + status pill on the left, amount + right-aligned date on the right. Failed and canceled/expired amounts are struck through; failed amounts are red, canceled/expired amounts are muted. Overline month headers, filter chips. An expanded row shows only what the header doesn't: a flat `StatusToast` banner for states needing guidance (`Payment pending`, `Checking payment`, `Payment failed`) — rendered one surface lighter (`surface-3`) with no shadow, since it sits inside the card rather than floating over the canvas — a one-line muted fee fact (`Fee PLN 7.50 · Total PLN 257.50`) wherever a fee applies, the Transaction ID, and actions (`View full receipt` / `Contact support`). The expanded trigger squares its bottom corners so header meets body on a clean hairline with no notch. Terminal states get no banner; the header badge is the illustration. Hairlines separate header, body, and reference — never borders or inner shadows, per the reference. Full amounts receipt and timeline live only on the dedicated Review and payment-status screens. `EmptyState` covers empty states — no blue text links. Pending deposits with `expiresAt` show a live mm:ss countdown in the expanded row and flip to `expired` on their own when the deadline passes; while pending, the status screen carries the deadline inside its transaction card — as an `Expires` receipt row, or as the hero's live countdown line for BLIK (which replaces the row instead of duplicating it) — and the collapsed row surfaces `Expires m:ss` next to the status pill so urgency is visible before expanding. The filter chip for failed/canceled/expired reads **Failed** — and failed rows with `chargeState: "not_charged"` clarify `(nothing charged)`. Cancelable pending deposits open the cancel sheet straight from the expanded row (`View full receipt` opens the full timeline).

### Provider integration points

1. Replace `demoMin`/`demoMax`/`demoFeeRates`, `currency`, and `locale` in `App.tsx` and `WithdrawCashFlow` with provider/config values.
2. Replace the `setTimeout` in the processing effect with the provider request. Keep the user on the review screen while it is pending.
3. Map provider states to success, pending, delayed, failed, and unavailable. Do not infer success from an HTTP 200.
4. Keep the fee and total calculation server-authoritative. The client values are for preview; the provider’s final amount wins, and any mismatch needs an explicit state.
5. Add analytics at the same boundaries as the visible states: method sheet opened, method selected, review shown, confirm submitted, result received. Do not log full PAN, IBAN, or other sensitive values.

### Storybook

Stories are under `Cashier/Design system`:

- `Colour`, `Typography`, `Space and Shape`, `Actions`
- `Amount Entry`, `Choice Cards`, `Payment Methods`, `Sheet`
- `Review`, `Feedback`, `Empty States`
- `Entry Pattern`, `Withdrawal Flow`

The withdrawal flow story is the fastest way to exercise the complete withdrawal path. The static Storybook build is produced by `pnpm build-storybook`.

---

## 10. Verification

Run:

```bash
pnpm typecheck
pnpm exec eslint src/components/cashier-ds src/stories/design-system.stories.tsx
pnpm build
pnpm build-storybook
```

At the time of writing:

- `pnpm typecheck` passes.
- `pnpm build` passes.
- `pnpm build-storybook` passes.
- ESLint passes on `src/components/cashier-ds` and `src/stories/design-system.stories.tsx`.
- Repository-wide `npm run lint` passed on 18 November 2026.

Browser interaction checks performed against the withdrawal flow:

- Keyboard amount entry and decimal handling.
- Comma sanitisation.
- Method sheet focus entry, Tab trap, Escape close, and focus return.
- Arrow-key method focus and Enter selection.
- Successful cash flow through processing and back to the hub with a toast and activity row.
- Reduced-motion rendering.
- Storybook static build served locally for screenshot capture.

---

## 11. Known limitations and open work

- **Reference access:** the exact supplied Mobbin flow URL redirected to login in the in-app browser. The analysis used the closest authenticated Mobbin “Adding funds” result (`87368582-67da-4ae7-9f20-73b85432f14f`, 10 screens) as the visual source of record.
- **Fees and timing are illustrative.** The card fee (3%), bank fee (2%), min/max, and 1.1s processing delay are reference values, not production policy.
- **Withdrawal flow uses PLN/pl-PL.** Currency and locale are fixed in that harness. Locale-aware minor units, decimal separators, and RTL layouts are not implemented.
- **Widget integration:** `src/App.tsx` uses cashier design-system primitives. The standalone withdrawal flow runs on the same primitives.
- **No backend and no persistence.** Balances and activity reset on reload.
- **No committed end-to-end suite.** The interaction checks above were run against the local Storybook build; there is no Playwright project checked into the repository.
- **Sheet background isolation:** Tab is trapped, but background content is not inert for screen-reader virtual navigation. Add `inert`/`aria-hidden` at integration time.
- **Focus ring on the hidden amount input:** the ring is intentionally visible for keyboard focus, but it is visually prominent around the large number. Keep it for accessibility unless a user-tested alternative provides an equally clear focus indicator.
- **Validation:** rerun lint and build checks after changes.
- **Visual regression:** screenshots are captured manually; there is no automated image-diff gate.

---

## 12. QA checklist for a new cashier screen

- [ ] Is there exactly one filled blue action?
- [ ] Is the amount the largest element, and is money white?
- [ ] Does the amount input work by keyboard, keypad, and paste?
- [ ] Are min/max and decimal rules visible when violated?
- [ ] Is the fee shown before Confirm, with its effect on the total?
- [ ] Does the method sheet move focus in, trap Tab, close on Escape, and return focus?
- [ ] Can every interactive element be reached and operated by keyboard?
- [ ] Does the sheet background become inert in the host app?
- [ ] Are success, pending, delayed, failed, and unavailable states distinguishable without colour alone?
- [ ] Does success leave a durable balance/activity record, not just a toast?
- [ ] Are simulated balances, fees, limits, or transactions clearly separated from production data? In production they must come from the PSP.
- [ ] Is any implementation label (“demo”, “prototype”, “mock”) visible in the widget? Remove it.
- [ ] Does the screen survive long names, large amounts, zero items, and non-Latin text?
- [ ] Does it respect reduced motion and 200% zoom?
- [ ] Do the tokens stay inside `.cashier-ds` until the migration is deliberate?

---

## 13. Skin accents — Aave-inspired (default skin)

Applied on top of the core system and scoped to the default / NovaBet skin (`[data-brand="novabet"]` or unbranded `.cashier-ds`); VoltPlay and ArenaBet keep their solid brand fills.

- **Plain ink money.** All money digits render in the plain foreground ink (`text-foreground`) in every size, theme, and brand — no gradients or tinted strokes. Only the quiet parts step back in colour: decimals + currency on heroes use `money-secondary`, receipts keep the tertiary tint.
- **Solid CTA, no shadow.** Primary actions (`ActionButton primary`, the balance pill action, ExpressPay buttons) sit on a solid `--button-bg-primary` fill (`#006EFF`, no gradient) with no shadow or glow — flat at rest in both themes, per the no-elevation rule. Hover and active use `--button-bg-primary-hover` (`#0053D6`); disabled keeps the solid fill and fades the whole button to 45% opacity (iOS disabled convention — never a gray pill). White ink on the fill is 4.49:1, AA for large text. A CTA carries one action label only — never embedded data chips (amounts, balances, fees); those live in the pay-disclosure line or the receipt. Every button label — primary, secondary, support, ghost, danger, chips, and pills — renders at weight `500`; hierarchy is carried by fill and colour, never by weight. Labels sit on the type rungs (callout `-0.01em` at 16px, subheadline `-0.005em` at 15px, footnote `0em` at 13px), matching Apple's negative-tracking convention for text sizes.
- **White support trigger.** `SupportButton` with the secondary hierarchy renders pure white with a hairline ring in the light theme, so it stands out on gray card and expanded-row surfaces; the dark theme keeps the standard secondary fill and ring.
