import type { Meta, StoryObj } from "@storybook/react-vite"
import { MoneyText } from "@/components/cashier-ds/primitives"
import { StoryPage, StorySection, StorySpecimen } from "./story-layout"

const meta: Meta = {
  title: "Foundations/Design Tokens",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Visual foundations of the cashier system: color & surface ladder, Geist Variable optical typography scale, 4px spacing & radii rhythm, elevation shadows, and motion tokens.",
      },
    },
  },
}
export default meta
type Story = StoryObj

type ColourRole = {
  name: string
  token: string
  dark: string
  light: string
  note: string
}

const colourRoles: ColourRole[] = [
  { name: "Canvas", token: "background", dark: "#0A0A14", light: "#FFFFFF", note: "Widget canvas" },
  { name: "Surface 1", token: "surface-1", dark: "#14141F", light: "#FFFFFF", note: "Sheets, notices, plate surfaces" },
  { name: "Surface 2", token: "surface-2", dark: "#1E1E2E", light: "#F4F7FA", note: "Cards, method rows" },
  { name: "Surface 3", token: "surface-3", dark: "#2A2A3E", light: "#E9EFF5", note: "Hover, pressed, nested fills" },
  { name: "Well", token: "well", dark: "rgb(255 255 255 / 0.05)", light: "rgb(24 24 27 / 0.05)", note: "Inset controls inside cards (translucent ink overlay in both themes)" },
  { name: "Primary ink", token: "foreground", dark: "#F4F4F5", light: "#18181B", note: "Copy, titles, money" },
  { name: "Secondary ink", token: "muted-foreground", dark: "#A1A1AA", light: "#71717A", note: "Helpers, section labels, subtitles" },
  { name: "Tertiary ink", token: "text-tertiary", dark: "#71717A", light: "#A1A1AA", note: "Chevrons, hints, placeholders" },
  { name: "Money secondary", token: "money-secondary", dark: "#A1A1AA", light: "#C6C9CC", note: "Hero decimals & currency · display-only" },
  { name: "Primary action", token: "primary", dark: "#006EFF", light: "#006EFF", note: "Solid CTA fill, rings, links" },
  { name: "Primary pressed", token: "accent-pressed", dark: "#0053D6", light: "#0053D6", note: "Hover/active fill (dark hover #3385FF)" },
  { name: "Blue ink on tints", token: "primary-text", dark: "#7CB8FF", light: "#0053D6", note: "AA-safe blue text on blue tints" },
  { name: "Success ink", token: "success", dark: "#34D399", light: "#16A34A", note: "Completed, credited, fee-free text" },
  { name: "Success solid", token: "success-solid", dark: "#10B981", light: "#16A34A", note: "Completed status badges & dots (white glyph)" },
  { name: "Warning ink", token: "warning", dark: "#FBBF24", light: "#F97316", note: "Pending, delayed text" },
  { name: "Warning solid", token: "warning-solid", dark: "#F97316", light: "#F97316", note: "Pending badges & timeline clock (white glyph)" },
  { name: "Danger ink", token: "danger", dark: "#FB7185", light: "#E11D48", note: "Failed, declined text (AA+)" },
  { name: "Danger solid", token: "danger-solid", dark: "#F43F5E", light: "#F43F5E", note: "Failed badges & timeline X (white glyph)" },
  { name: "Neutral solid", token: "neutral-solid", dark: "#6B7280", light: "#64748B", note: "Canceled / expired badges & dots (white glyph)" },
]

function Swatch({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex h-12 items-end justify-between rounded-control border border-hairline px-2 pb-1">
        <span
          aria-hidden="true"
          className="h-7 w-7 rounded-[6px] border border-hairline-strong"
          style={{ backgroundColor: value }}
        />
      </div>
      <p className="mt-1.5 type-caption-2 text-text-tertiary">
        {label} · <span className="font-medium text-muted-foreground">{value}</span>
      </p>
    </div>
  )
}

export const Colour: Story = {
  name: "Color & Surfaces",
  render: () => (
    <StoryPage>
      <StorySection
        title="Color & Surfaces"
        description="Two themes, one token set: a navy-black OLED canvas and a white paper canvas, three quiet surfaces each, a unified zinc ink ladder, and one solid blue #006EFF action."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {colourRoles.map((role) => (
            <div key={role.token + role.name} className="rounded-card border border-hairline bg-surface-1 p-4">
              <div className="flex gap-3">
                <Swatch label="Dark" value={role.dark} />
                <Swatch label="Light" value={role.light} />
              </div>
              <p className="mt-2 type-subheadline font-semibold">{role.name}</p>
              <p className="type-footnote text-muted-foreground">{role.note}</p>
              <code className="type-caption-1 text-text-tertiary">{role.token}</code>
            </div>
          ))}
        </div>
        <StorySpecimen className="grid gap-3">
          <p className="type-subheadline font-semibold">Hairlines &amp; wells</p>
          <div className="rounded-card bg-surface-2 p-4">
            <div className="border-b border-hairline pb-3 type-footnote text-muted-foreground">
              hairline · dark: 8% violet-white · light: 6% zinc ink · default separation
            </div>
            <div className="border-b border-hairline-strong pb-3 pt-3 type-footnote text-muted-foreground">
              hairline-strong · dark: 14% · light: 14% · emphasized markers (timeline dots)
            </div>
            <div className="mt-3 flex h-11 items-center rounded-control bg-well px-3 type-footnote text-muted-foreground">
              well · inset control fill at rest (dark: 5% white · light: 5% ink)
            </div>
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

export const Typography: Story = {
  render: () => (
    <StoryPage>
      <StorySection
        title="Typography"
        description="One iOS HIG scale, ten semantic roles over raw primitives. Geist Variable carries the interface and money amounts; IBM Plex Mono with slashed zeros carries transaction IDs, IBANs, and PESEL numbers. Weight and colour come from utilities at the call site — sizes never do."
      >
        <StorySpecimen className="grid gap-3">
          <p className="type-subheadline font-semibold">The ladder</p>
          <div className="grid gap-1.5">
            {[
              ["34", "type-large-title", "34px / 41px / -0.02em · 700", "Hero balance (850 PLN), amount display"],
              ["28", "type-title-1", "28px / 34px / -0.02em · 700", "Amount keypad digits"],
              ["22", "type-title-2", "22px / 28px / -0.01em · 700", "Money input values, result heroes, code fields"],
              ["20", "type-title-3", "20px / 25px / -0.01em · 600", "Screen & sheet titles"],
              ["17", "type-headline", "17px / 22px / -0.01em · 600", "Navigation titles (Cashier, BLIK deposit, History)"],
              ["16", "type-callout", "16px / 21px / 0em · 600 / 500", "Primary CTAs, input values, primary card titles"],
              ["15", "type-subheadline", "15px / 20px / 0em · 600 / 400", "Segmented controls, secondary titles, Total to pay"],
              ["13", "type-footnote", "13px / 18px / 0em · 600 / 500 / 400", "Section headers, field labels, quick chips, summary rows"],
              ["12", "type-caption-1", "12px / 16px / 0em · 600 / 500 / 400", "Helpers, limits, badges, timestamps, compliance links"],
              ["11", "type-caption-2", "11px / 13px / +0.005em · 500 / 600", "Floating input labels, navbar sub-balance, 18+ pill"],
            ].map(([rung, iosName, values, where]) => (
              <div
                key={rung}
                className="grid grid-cols-[2.75rem_1fr] items-baseline gap-x-3 gap-y-0.5 border-b border-hairline pb-1.5 last:border-b-0 sm:grid-cols-[3rem_10rem_1fr]"
              >
                <code className="type-footnote font-semibold text-primary-text tabular-nums">{rung}px</code>
                <span className="type-footnote text-muted-foreground max-sm:hidden">{iosName}</span>
                <span className="type-caption-1 text-text-tertiary">
                  <span className="text-muted-foreground sm:hidden">{iosName} · </span>
                  {values} · <span className="text-muted-foreground">{where}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mt-1 type-caption-1 text-text-tertiary">
            Off-scale text exists only in the wallet lockups (Apple Pay 17px, Google Pay 16px), which follow brand-issuer artwork. MoneyText decimal/currency parts sit on whole-number money aliases.
          </p>
        </StorySpecimen>
        <StorySpecimen className="grid gap-7">
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Large Title (.type-large-title) · Geist Variable · 34px / 41px / -0.02em · 700
            </p>
            <MoneyText value="850,50 PLN" size="hero" />
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Title 2 (.type-title-2) · Geist Variable · 22px / 28px / -0.01em · 700
            </p>
            <p className="type-title-2 font-numeric font-bold tabular-nums">+100 PLN deposit</p>
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Title 1 (.type-title-1) · Geist Variable · 28px / 34px / -0.02em · 700
            </p>
            <p className="type-title-1 font-numeric font-bold tabular-nums">7</p>
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Title 3 (.type-title-3) · Geist Variable · 20px / 25px / -0.01em · 600
            </p>
            <p className="type-title-3 font-semibold">Responsible play</p>
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Headline (.type-headline) · Geist Variable · 17px / 22px / -0.01em · 600
            </p>
            <p className="type-headline font-semibold">Cashier</p>
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Callout (.type-callout) · Geist Variable · 16px / 21px / 0em · 500
            </p>
            <p className="type-callout font-medium">Deposit 100 PLN</p>
            <p className="type-callout mt-0.5 font-numeric font-medium tabular-nums">428 913</p>
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Subheadline (.type-subheadline) · Geist Variable · 15px / 20px / 0em · 600 / 400
            </p>
            <p className="type-subheadline font-semibold">Deposit</p>
            <p className="type-subheadline mt-0.5 font-normal text-muted-foreground">
              Add funds with a card or bank transfer. Your balance updates as soon as the payment is confirmed.
            </p>
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Footnote (.type-footnote) · Geist Variable · 13px / 18px / 0em · 500
            </p>
            <p data-section-label className="type-footnote font-medium text-muted-foreground">Quick deposit</p>
            <p className="type-footnote mt-0.5 font-normal text-muted-foreground">Pay via bank app · Last used · Instant · No fee</p>
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Caption 1 (.type-caption-1) · Geist Variable · 12px / 16px / 0em · 400
            </p>
            <p className="type-caption-1 max-w-md font-normal text-muted-foreground tabular-nums">
              Min 100 PLN · Max 10 000 PLN · Valid 2 min
            </p>
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Caption 2 (.type-caption-2) · Geist Variable · 11px / 13px / +0.005em · 500
            </p>
            <p className="type-caption-2 font-medium text-muted-foreground">Deposit amount</p>
            <p className="type-caption-2 mt-0.5 font-semibold text-text-tertiary">18+</p>
          </div>
          <div>
            <p className="type-caption-1 mb-2 text-muted-foreground font-normal">
              Numeric Data (.type-numeric) · font/numeric (type/sans) · 12px / 16px / 0em · tabular
            </p>
            <p className="type-numeric text-foreground">
              TXN-4F82B1C9 · PL61 1140 2004 0000 3002 0135 5387
            </p>
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

export const SpaceAndShape: Story = {
  name: "Space & Shape",
  render: () => (
    <StoryPage>
      <StorySection
        title="Space & Shape"
        description="A 4px base and a concentric radius ladder (24 / 16 / 8 / 6px, full for actions). Surfaces are flat: lightness and hairlines create hierarchy, not shadows."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <StorySpecimen className="grid gap-4">
            <p className="type-subheadline font-semibold">Spacing</p>
            {[4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64].map((space) => (
              <div key={space} className="flex items-center gap-4">
                <span className="w-8 text-right type-footnote text-muted-foreground">{space}</span>
                <div
                  className="h-2 rounded-full bg-primary"
                  style={{ width: `${space * 2}px` }}
                />
                <span className="type-footnote text-muted-foreground">{space}px</span>
              </div>
            ))}
          </StorySpecimen>
          <StorySpecimen className="grid gap-4">
            <p className="type-subheadline font-semibold">Radii</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <div className="h-20 rounded-control bg-surface-2" />
                <p className="type-footnote text-muted-foreground">Control · 16px</p>
              </div>
              <div className="grid gap-2">
                <div className="h-20 rounded-card bg-surface-2" />
                <p className="type-footnote text-muted-foreground">Card · 16px</p>
              </div>
              <div className="grid gap-2">
                <div className="h-20 rounded-sheet bg-surface-2" />
                <p className="type-footnote text-muted-foreground">Sheet · 24px</p>
              </div>
              <div className="grid gap-2">
                <div className="flex h-20 items-center justify-center gap-2">
                  <span className="flex h-9 items-center rounded-chip bg-surface-2 px-3 type-footnote text-muted-foreground">
                    Chip · 8px
                  </span>
                  <span className="flex h-6 items-center rounded-badge bg-surface-2 px-2 type-caption-2 text-muted-foreground">
                    Badge · 6px
                  </span>
                </div>
                <p className="type-footnote text-muted-foreground">Chip &amp; badge · nested steps</p>
              </div>
              <div className="grid gap-2">
                <div className="h-20 rounded-full bg-surface-2" />
                <p className="type-footnote text-muted-foreground">Action · full</p>
              </div>
            </div>
            <div className="rounded-card bg-surface-2 p-4 type-footnote text-muted-foreground">
              No elevation on cards or buttons. Sheets use a scrim and a top shadow; toasts use a
              soft shadow so they lift off the canvas.
            </div>
          </StorySpecimen>
          <StorySpecimen className="grid gap-4">
            <p className="type-subheadline font-semibold">Elevation Ladder</p>
            <div className="grid gap-2">
              <div className="flex h-16 items-center justify-center rounded-card bg-surface-2 shadow-[var(--toast-shadow)]">
                <p className="type-footnote text-muted-foreground">toast · floating status notifications</p>
              </div>
              <code className="type-caption-1 text-text-tertiary">--toast-shadow</code>
            </div>
            <div className="grid gap-2">
              <div className="flex h-16 items-center justify-center rounded-card bg-surface-2 shadow-[var(--shadow-popover)]">
                <p className="type-footnote text-muted-foreground">popover · floating menus &amp; limits</p>
              </div>
              <code className="type-caption-1 text-text-tertiary">--shadow-popover</code>
            </div>
            <div className="grid gap-2">
              <div className="flex h-14 items-center justify-center rounded-t-sheet bg-surface-1 shadow-[var(--shadow-sheet)]">
                <p className="type-footnote text-muted-foreground">sheet · bottom sheet lifting off the canvas</p>
              </div>
              <code className="type-caption-1 text-text-tertiary">--shadow-sheet</code>
            </div>
            <div className="grid gap-2">
              <div className="flex h-14 items-center justify-center rounded-t-sheet bg-surface-1 shadow-[var(--shadow-scrim)]">
                <p className="type-footnote text-muted-foreground">scrim · sticky footer / sheet edge</p>
              </div>
              <code className="type-caption-1 text-text-tertiary">--shadow-scrim</code>
            </div>
          </StorySpecimen>
          <StorySpecimen className="grid gap-4">
            <p className="type-subheadline font-semibold">Motion &amp; Layout Rules</p>
            <div className="grid gap-2">
              <div className="flex h-16 items-center justify-center rounded-card bg-surface-2 transition-transform duration-150 active:scale-[0.985]">
                <p className="type-footnote text-muted-foreground">control · active:scale-[0.985] (press me)</p>
              </div>
              <div className="flex h-16 items-center justify-center rounded-card bg-surface-2 transition-transform duration-150 active:scale-[0.99]">
                <p className="type-footnote text-muted-foreground">row / card · active:scale-[0.99] (press me)</p>
              </div>
            </div>
            <div className="rounded-card bg-surface-2 p-4 type-footnote text-muted-foreground">
              16px screen gutters, 16px card padding, 24px sheet corners, 36px icon buttons, 50px primary CTAs.
              Colour transitions run 150ms; sheet entrances 300ms; toasts 200ms.
            </div>
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
  ),
}
