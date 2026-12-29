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

const colourGroups: { title: string; roles: ColourRole[] }[] = [
  {
    title: "Surfaces",
    roles: [
      { name: "Canvas", token: "background", dark: "#0A0A14", light: "#FFFFFF", note: "Widget canvas" },
      { name: "Surface 1", token: "surface-1", dark: "#14141F", light: "#FFFFFF", note: "Sheets, notices, plate surfaces" },
      { name: "Surface 2", token: "surface-2", dark: "#1E1E2E", light: "#F4F7FA", note: "Cards, method rows" },
      { name: "Surface 3", token: "surface-3", dark: "#2A2A3E", light: "#E9EFF5", note: "Hover, pressed, nested fills" },
      { name: "Payment chip bg", token: "bg/payment-chip", dark: "#FFFFFF", light: "#FFFFFF", note: "46×28 brand plate (white in both themes)" },
    ],
  },
  {
    title: "Ink",
    roles: [
      { name: "Primary ink", token: "foreground", dark: "#F4F4F5", light: "#18181B", note: "Copy, titles, money" },
      { name: "Secondary ink", token: "muted-foreground", dark: "#A1A1AA", light: "#71717A", note: "Helpers, section labels, subtitles" },
      { name: "Tertiary ink", token: "text-tertiary", dark: "#71717A", light: "#A1A1AA", note: "Chevrons, hints, placeholders" },
      { name: "Money secondary", token: "money-secondary", dark: "#A1A1AA", light: "#C6C9CC", note: "Hero decimals & currency · display-only" },
    ],
  },
  {
    title: "Action",
    roles: [
      { name: "Primary action", token: "primary", dark: "#006EFF", light: "#006EFF", note: "Solid CTA fill, rings, links" },
      { name: "Primary pressed", token: "accent-pressed", dark: "#0053D6", light: "#0053D6", note: "Hover/active fill (dark hover #3385FF)" },
      { name: "Blue ink on tints", token: "primary-text", dark: "#7CB8FF", light: "#0053D6", note: "AA-safe blue text on blue tints" },
      { name: "Accent soft", token: "accent-soft", dark: "rgb(0 110 255 / 0.18)", light: "rgb(0 110 255 / 0.12)", note: "Selected fills & tints" },
    ],
  },
  {
    title: "Status",
    roles: [
      { name: "Success ink", token: "success", dark: "#34D399", light: "#16A34A", note: "Completed, credited, fee-free text" },
      { name: "Success solid", token: "success-solid", dark: "#10B981", light: "#16A34A", note: "Completed status badges & dots (white glyph)" },
      { name: "Success surface", token: "success-surface", dark: "rgb(52 211 153 / 0.14)", light: "rgb(22 163 74 / 0.12)", note: "Earned badge fills" },
      { name: "Warning ink", token: "warning", dark: "#FBBF24", light: "#F97316", note: "Pending, delayed text" },
      { name: "Warning solid", token: "warning-solid", dark: "#F97316", light: "#F97316", note: "Pending badges & timeline clock (white glyph)" },
      { name: "Warning surface", token: "warning-surface", dark: "rgb(251 191 36 / 0.14)", light: "rgb(249 115 22 / 0.12)", note: "Pending fills" },
      { name: "Danger ink", token: "danger", dark: "#FB7185", light: "#E11D48", note: "Failed, declined text (AA+)" },
      { name: "Danger solid", token: "danger-solid", dark: "#F43F5E", light: "#F43F5E", note: "Failed badges & timeline X (white glyph)" },
      { name: "Danger surface", token: "danger-surface", dark: "rgb(244 63 94 / 0.15)", light: "rgb(244 63 94 / 0.11)", note: "Failed fills" },
      { name: "Info ink", token: "status-info", dark: "#7CB8FF", light: "#0053D6", note: "Informational text & icons" },
      { name: "Info surface", token: "status-info-surface", dark: "rgb(0 110 255 / 0.14)", light: "rgb(0 110 255 / 0.09)", note: "Info notice fills" },
      { name: "Neutral solid", token: "neutral-solid", dark: "#6B7280", light: "#64748B", note: "Canceled / expired badges & dots (white glyph)" },
    ],
  },
  {
    title: "Hairlines & wells",
    roles: [
      { name: "Well", token: "well", dark: "rgb(255 255 255 / 0.05)", light: "rgb(24 24 27 / 0.05)", note: "Inset controls inside cards (translucent ink overlay in both themes)" },
      { name: "Well strong", token: "well-strong", dark: "rgb(255 255 255 / 0.08)", light: "rgb(24 24 27 / 0.09)", note: "Pressed/inset strong fills" },
      { name: "Hairline", token: "hairline", dark: "rgb(180 180 255 / 0.08)", light: "rgb(24 24 27 / 0.06)", note: "Default borders & dividers" },
      { name: "Hairline strong", token: "hairline-strong", dark: "rgb(180 180 255 / 0.14)", light: "rgb(24 24 27 / 0.14)", note: "Emphasized borders, input outline" },
      { name: "Scrim", token: "bg-scrim", dark: "rgb(0 0 0 / 0.36)", light: "rgb(0 0 0 / 0.18)", note: "Sheet backdrop" },
    ],
  },
  {
    title: "Bonus",
    roles: [
      { name: "Bonus card bg", token: "bonus-card-bg", dark: "rgb(0 110 255 / 0.14)", light: "rgb(0 110 255 / 0.07)", note: "Enabled bonus card fill" },
      { name: "Bonus badge bg", token: "bonus-badge-bg", dark: "rgb(0 110 255 / 0.14)", light: "rgb(0 110 255 / 0.14)", note: "Cap badge tint (step 2)" },
      { name: "Bonus footer text", token: "bonus-footer-text", dark: "rgb(244 244 245 / 0.8)", light: "#0053D6", note: "Meta line when enabled" },
      { name: "Bonus footer border", token: "bonus-footer-border", dark: "rgb(180 180 255 / 0.12)", light: "rgb(0 110 255 / 0.12)", note: "Meta footer divider when enabled" },
      { name: "Bonus terms bg", token: "bonus-terms-bg", dark: "rgb(30 30 46 / 0.5)", light: "rgb(244 247 250 / 0.5)", note: "Expanded terms panel" },
      { name: "Bonus progress track", token: "bonus-progress-track", dark: "rgb(255 255 255 / 0.15)", light: "#FFFFFF", note: "Wagering progress track" },
    ],
  },
]

const primitiveScales: { name: string; shades: [string, string][] }[] = [
  { name: "navy", shades: [["950", "#0A0A14"], ["900", "#14141F"], ["850", "#1E1E2E"], ["800", "#2A2A3E"]] },
  { name: "graphite", shades: [["900", "#232436"], ["850", "#242538"], ["800", "#2E3047"]] },
  { name: "zinc", shades: [["50", "#F4F4F5"], ["300", "#C6C9CC"], ["350", "#B4B4BD"], ["400", "#A1A1AA"], ["500", "#71717A"], ["550", "#52525B"], ["900", "#18181B"], ["950", "#111113"]] },
  { name: "mist", shades: [["50", "#F4F7FA"], ["75", "#EFF3F7"], ["100", "#E9EFF5"]] },
  { name: "blue", shades: [["300", "#7CB8FF"], ["400", "#3385FF"], ["500", "#006EFF"], ["600", "#0053D6"]] },
  { name: "emerald", shades: [["400", "#34D399"], ["500", "#10B981"], ["600", "#0B8756"]] },
  { name: "green", shades: [["400", "#00F078"], ["450", "#00E676"], ["500", "#00D964"], ["600", "#009E4F"], ["700", "#16A34A"]] },
  { name: "amber", shades: [["400", "#FBBF24"]] },
  { name: "flame", shades: [["500", "#F97316"]] },
  { name: "orange", shades: [["400", "#FF7A2E"], ["425", "#FF6E24"], ["450", "#FF6A1A"], ["500", "#FF5500"], ["550", "#FF3D00"], ["600", "#E64800"], ["650", "#D94100"], ["700", "#C93B00"]] },
  { name: "rose", shades: [["400", "#FB7185"], ["500", "#F43F5E"], ["600", "#E11D48"]] },
  { name: "gray / slate", shades: [["gray 500", "#6B7280"], ["slate 500", "#64748B"]] },
  { name: "lime", shades: [["300", "#BEF264"], ["400", "#A3E635"], ["500", "#84CC16"], ["600", "#65A30D"], ["700", "#4D7C0F"], ["800", "#3F6212"], ["900", "#365314"], ["1000", "#090D04"]] },
  { name: "moss", shades: [["750", "#293425"], ["800", "#252E22"], ["850", "#1F271C"], ["880", "#1C221A"], ["900", "#1A2018"], ["950", "#121611"], ["1000", "#090B08"]] },
  { name: "sage", shades: [["50", "#F4F7F2"], ["100", "#ECF3E8"], ["400", "#9CA896"], ["500", "#87967D"], ["600", "#6B7866"], ["700", "#526149"]] },
  { name: "olive", shades: [["50", "#F1F5EC"], ["75", "#EDF2E6"], ["200", "#E3EBD9"], ["250", "#E1EAD6"], ["950", "#11160D"]] },
  { name: "offwhite", shades: [["50", "#FAFAFA"]] },
  { name: "obsidian", shades: [["750", "#303037"], ["800", "#2A2A30"], ["850", "#242429"], ["890", "#1F1F23"], ["900", "#1E1E22"], ["950", "#161619"], ["1000", "#0D0D0F"]] },
  { name: "fog", shades: [["50", "#F5F5F7"], ["75", "#F3F3F5"], ["100", "#F0F0F3"], ["200", "#E9E9EE"], ["300", "#E4E4E9"]] },
  { name: "white", shades: [["1000", "#FFFFFF"]] },
]

const brandTokenRows: { brand: string; mode: string; tokens: [string, string][] }[] = [
  { brand: "NovaBet", mode: "Day", tokens: [["Canvas", "#FFFFFF"], ["Card", "#F4F7FA"], ["Surface 2", "#F4F7FA"], ["Surface 3", "#E9EFF5"], ["Primary", "#006EFF"], ["Primary ink", "#0053D6"], ["Button bg", "#006EFF"], ["Success ink", "#16A34A"], ["Success solid", "#16A34A"]] },
  { brand: "NovaBet", mode: "Night", tokens: [["Canvas", "#0A0A14"], ["Card", "#14141F"], ["Surface 2", "#1E1E2E"], ["Surface 3", "#2A2A3E"], ["Primary", "#006EFF"], ["Primary ink", "#7CB8FF"], ["Button bg", "#006EFF"], ["Success ink", "#34D399"], ["Success solid", "#10B981"]] },
  { brand: "VoltPlay", mode: "Day", tokens: [["Canvas", "#FAFAFA"], ["Card", "#FFFFFF"], ["Surface 2", "#F1F5EC"], ["Surface 3", "#E3EBD9"], ["Primary", "#4D7C0F"], ["Primary ink", "#3F6212"], ["Button bg", "#A3E635"], ["Success ink", "#16A34A"], ["Success solid", "#16A34A"]] },
  { brand: "VoltPlay", mode: "Night", tokens: [["Canvas", "#090B08"], ["Card", "#121611"], ["Surface 2", "#1A2018"], ["Surface 3", "#252E22"], ["Primary", "#A3E635"], ["Primary ink", "#BEF264"], ["Button bg", "#A3E635"], ["Success ink", "#34D399"], ["Success solid", "#10B981"]] },
  { brand: "ArenaBet", mode: "Day", tokens: [["Canvas", "#FFFFFF"], ["Card", "#FFFFFF"], ["Surface 2", "#F5F5F7"], ["Surface 3", "#E9E9EE"], ["Primary", "#FF5500"], ["Primary ink", "#D94100"], ["Button bg", "#FF5500"], ["Success ink", "#009E4F"], ["Success solid", "#00D964"]] },
  { brand: "ArenaBet", mode: "Night", tokens: [["Canvas", "#0D0D0F"], ["Card", "#161619"], ["Surface 2", "#1F1F23"], ["Surface 3", "#2A2A30"], ["Primary", "#FF5500"], ["Primary ink", "#FF7A2E"], ["Button bg", "#FF5500"], ["Success ink", "#00F078"], ["Success solid", "#00E676"]] },
]

function ColourValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <span className="w-10 shrink-0 type-caption-2 font-medium uppercase text-text-tertiary sm:hidden">
        {label}
      </span>
      {/* Translucent values composite over Surface 2 so alpha roles stay legible. */}
      <span
        aria-hidden="true"
        className="relative h-7 w-11 shrink-0 overflow-hidden rounded-md border border-hairline-strong bg-surface-2"
      >
        <span className="absolute inset-0" style={{ backgroundColor: value }} />
      </span>
      <code className="truncate type-footnote tabular-nums text-muted-foreground">{value}</code>
    </div>
  )
}

function ColourRow({ role }: { role: ColourRole }) {
  return (
    <div className="grid gap-x-4 gap-y-1.5 border-b border-hairline py-2.5 last:border-b-0 sm:grid-cols-[12rem_11.5rem_11.5rem_1fr] sm:items-center sm:gap-y-0">
      <div className="min-w-0">
        <p className="type-footnote font-semibold">{role.name}</p>
        <code className="type-caption-2 text-text-tertiary">{role.token}</code>
      </div>
      <ColourValue label="Night" value={role.dark} />
      <ColourValue label="Day" value={role.light} />
      <p className="type-footnote text-muted-foreground">{role.note}</p>
    </div>
  )
}

export const Colour: Story = {
  name: "Color & Surfaces",
  render: () => (
    <StoryPage>
      <StorySection
        title="Color & Surfaces"
        description="Two themes, one token set: a dark canvas and a light paper canvas, three quiet surfaces each, a unified ink ladder, and one primary brand action."
      >
        <StorySpecimen className="grid gap-6 overflow-x-auto">
          <div className="min-w-[38rem]">
            <div className="hidden grid-cols-[12rem_11.5rem_11.5rem_1fr] gap-x-4 border-b border-hairline pb-2 type-caption-2 font-medium uppercase tracking-[0.06em] text-text-tertiary sm:grid">
              <span>Token</span>
              <span>Night</span>
              <span>Day</span>
              <span>Usage</span>
            </div>
            {colourGroups.map((group) => (
              <div key={group.title} className="grid gap-0.5 pt-5 first:pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="type-caption-2 font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    {group.title}
                  </p>
                  <span className="type-caption-2 tabular-nums text-text-tertiary">
                    {group.roles.length} tokens
                  </span>
                </div>
                {group.roles.map((role) => (
                  <ColourRow key={role.token} role={role} />
                ))}
              </div>
            ))}
          </div>
        </StorySpecimen>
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
      <StorySection
        title="Color Primitives"
        description="Opaque primitive scales from the Figma Primitives collection (values identical in code CSS). Alpha ramps (ink/white/blue/brand tints at 4–96%) live in the same collection and are consumed through the semantic tokens above."
      >
        <StorySpecimen className="grid gap-5">
          {primitiveScales.map((scale) => (
            <div key={scale.name} className="grid gap-1.5">
              <p className="type-caption-2 font-medium uppercase text-text-tertiary">
                {scale.name}
                <span className="normal-case tabular-nums"> · {scale.shades.length} {scale.shades.length === 1 ? "shade" : "shades"}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {scale.shades.map(([step, hex]) => (
                  <div key={step} className="grid w-16 gap-1">
                    <span
                      aria-hidden="true"
                      className="h-10 w-16 rounded-lg border border-hairline-strong"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="type-caption-2 font-semibold text-muted-foreground">{step}</span>
                    <span className="-mt-0.5 type-caption-2 tabular-nums text-text-tertiary">{hex}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </StorySpecimen>
      </StorySection>
      <StorySection
        title="Brand Tokens"
        description="Resolved Figma Theme values per brand × Day/Night (NovaBet is the default swatch set above; VoltPlay and ArenaBet override surfaces, accent, and success ramps)."
      >
        <StorySpecimen className="grid gap-5">
          {brandTokenRows.map((row) => (
            <div key={`${row.brand}-${row.mode}`} className="grid gap-1.5">
              <p className="type-caption-2 font-medium uppercase text-text-tertiary">
                {row.brand} · {row.mode}
              </p>
              <div className="flex flex-wrap gap-2">
                {row.tokens.map(([name, hex]) => (
                  <div key={name} className="grid w-16 gap-1">
                    <span
                      aria-hidden="true"
                      className="h-10 w-16 rounded-lg border border-hairline-strong"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="type-caption-2 font-semibold leading-tight text-muted-foreground">{name}</span>
                    <span className="-mt-0.5 type-caption-2 tabular-nums text-text-tertiary">{hex}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

const figmaTextStyles = [
  { name: "Display / Hero Balance", size: 34, line: 41, tracking: -0.7, weight: 700 },
  { name: "Heading / Title 1", size: 28, line: 34, tracking: -0.56, weight: 700 },
  { name: "Heading / Title 2", size: 22, line: 28, tracking: -0.3, weight: 700 },
  { name: "Heading / Title 3", size: 20, line: 25, tracking: -0.2, weight: 600 },
  { name: "Heading / Nav Title", size: 17, line: 22, tracking: -0.2, weight: 600 },
  { name: "Body / Callout Regular", size: 16, line: 21, tracking: 0, weight: 400 },
  { name: "Body / Callout Medium", size: 16, line: 21, tracking: 0, weight: 500 },
  { name: "Body / Callout Semibold", size: 16, line: 21, tracking: 0, weight: 600 },
  { name: "Body / Subheadline Regular", size: 15, line: 20, tracking: 0, weight: 400 },
  { name: "Body / Subheadline Semibold", size: 15, line: 20, tracking: -0.1, weight: 600 },
  { name: "Label / Footnote Regular", size: 13, line: 18, tracking: 0, weight: 400 },
  { name: "Label / Footnote Semibold", size: 13, line: 18, tracking: 0, weight: 600 },
  { name: "Caption / Caption 1 Regular", size: 12, line: 16, tracking: 0, weight: 400 },
  { name: "Caption / Caption 1 Semibold", size: 12, line: 16, tracking: 0, weight: 600 },
  { name: "Caption / Caption 2 Medium", size: 11, line: 13, tracking: 0.2, weight: 500 },
  { name: "Code / Mono", size: 12, line: 16, tracking: 0.1, weight: 500 },
] as const

const typeLadder = [
  { rung: "34", utility: "type-large-title", display: "Large Title", spec: "34/41 · -0.02em · 700", usage: "Hero balance (850 PLN), amount display" },
  { rung: "28", utility: "type-title-1", display: "Title 1", spec: "28/34 · -0.02em · 700", usage: "Amount keypad digits" },
  { rung: "22", utility: "type-title-2", display: "Title 2", spec: "22/28 · -0.01em · 700", usage: "Money input values, result heroes, code fields" },
  { rung: "20", utility: "type-title-3", display: "Title 3", spec: "20/25 · -0.01em · 600", usage: "Screen & sheet titles" },
  { rung: "17", utility: "type-headline", display: "Headline", spec: "17/22 · -0.01em · 600", usage: "Navigation titles (Cashier, BLIK deposit, History)" },
  { rung: "16", utility: "type-callout", display: "Callout", spec: "16/21 · 0em · 600 / 500", usage: "Primary CTAs, input values, primary card titles" },
  { rung: "15", utility: "type-subheadline", display: "Subheadline", spec: "15/20 · 0em · 600 / 400", usage: "Segmented controls, secondary titles, Total to pay" },
  { rung: "13", utility: "type-footnote", display: "Footnote", spec: "13/18 · 0em · 600 / 500 / 400", usage: "Section headers, field labels, quick chips, summary rows" },
  { rung: "12", utility: "type-caption-1", display: "Caption 1", spec: "12/16 · 0em · 600 / 500 / 400", usage: "Helpers, limits, badges, timestamps, compliance links" },
  { rung: "11", utility: "type-caption-2", display: "Caption 2", spec: "11/13 · +0.005em · 500 / 600", usage: "Floating input labels, navbar sub-balance, 18+ pill" },
] as const

const typeSpecimens = [
  {
    utility: "type-large-title", display: "Large Title", sizeLine: "34px / 41px", trackingWeight: "-0.02em · 700", family: "Geist Variable",
    sample: <MoneyText value="850,50 PLN" size="hero" />,
  },
  {
    utility: "type-title-1", display: "Title 1", sizeLine: "28px / 34px", trackingWeight: "-0.02em · 700", family: "Geist Variable",
    sample: <p className="type-title-1 font-numeric font-bold tabular-nums">7</p>,
  },
  {
    utility: "type-title-2", display: "Title 2", sizeLine: "22px / 28px", trackingWeight: "-0.01em · 700", family: "Geist Variable",
    sample: <p className="type-title-2 font-numeric font-bold tabular-nums">+100 PLN deposit</p>,
  },
  {
    utility: "type-title-3", display: "Title 3", sizeLine: "20px / 25px", trackingWeight: "-0.01em · 600", family: "Geist Variable",
    sample: <p className="type-title-3 font-semibold">Responsible play</p>,
  },
  {
    utility: "type-headline", display: "Headline", sizeLine: "17px / 22px", trackingWeight: "-0.01em · 600", family: "Geist Variable",
    sample: <p className="type-headline font-semibold">Cashier</p>,
  },
  {
    utility: "type-callout", display: "Callout", sizeLine: "16px / 21px", trackingWeight: "0em · 500", family: "Geist Variable",
    sample: (
      <>
        <p className="type-callout font-medium">Deposit 100 PLN</p>
        <p className="type-callout mt-0.5 font-numeric font-medium tabular-nums">428 913</p>
      </>
    ),
  },
  {
    utility: "type-subheadline", display: "Subheadline", sizeLine: "15px / 20px", trackingWeight: "0em · 600 / 400", family: "Geist Variable",
    sample: (
      <>
        <p className="type-subheadline font-semibold">Deposit</p>
        <p className="type-subheadline mt-0.5 font-normal text-muted-foreground">
          Add funds with a card or bank transfer. Your balance updates as soon as the payment is confirmed.
        </p>
      </>
    ),
  },
  {
    utility: "type-footnote", display: "Footnote", sizeLine: "13px / 18px", trackingWeight: "0em · 500", family: "Geist Variable",
    sample: (
      <>
        <p data-section-label className="type-footnote font-medium text-muted-foreground">Quick deposit</p>
        <p className="type-footnote mt-0.5 font-normal text-muted-foreground">Pay via bank app · Last used · Instant · No fee</p>
      </>
    ),
  },
  {
    utility: "type-caption-1", display: "Caption 1", sizeLine: "12px / 16px", trackingWeight: "0em · 400", family: "Geist Variable",
    sample: (
      <p className="type-caption-1 max-w-md font-normal text-muted-foreground tabular-nums">
        Min 100 PLN · Max 10 000 PLN · Valid 2 min
      </p>
    ),
  },
  {
    utility: "type-caption-2", display: "Caption 2", sizeLine: "11px / 13px", trackingWeight: "+0.005em · 500", family: "Geist Variable",
    sample: (
      <>
        <p className="type-caption-2 font-medium text-muted-foreground">Deposit amount</p>
        <p className="type-caption-2 mt-0.5 font-semibold text-text-tertiary">18+</p>
      </>
    ),
  },
  {
    utility: "type-numeric", display: "Numeric Data", sizeLine: "12px / 16px", trackingWeight: "0em · tabular", family: "IBM Plex Mono",
    sample: (
      <p className="type-numeric text-foreground">
        TXN-4F82B1C9 · PL61 1140 2004 0000 3002 0135 5387
      </p>
    ),
  },
] as const

export const Typography: Story = {
  render: () => (
    <StoryPage>
      <StorySection
        title="Typography"
        description="One iOS HIG scale, ten semantic roles over raw primitives. Geist Variable carries the interface and money amounts; IBM Plex Mono with slashed zeros carries transaction IDs, IBANs, and PESEL numbers. Weight and colour come from utilities at the call site — sizes never do."
      >
        <StorySpecimen className="overflow-x-auto">
          <div className="min-w-[36rem]">
            <div className="hidden grid-cols-[3.5rem_11rem_12.5rem_1fr] gap-x-4 border-b border-hairline pb-2 type-caption-2 font-medium uppercase tracking-[0.06em] text-text-tertiary sm:grid">
              <span>Size</span>
              <span>Utility</span>
              <span>Spec</span>
              <span>Usage</span>
            </div>
            {typeLadder.map((row) => (
              <div
                key={row.rung}
                className="grid gap-x-4 gap-y-0.5 border-b border-hairline py-2 last:border-b-0 sm:grid-cols-[3.5rem_11rem_12.5rem_1fr] sm:items-baseline"
              >
                <code className="type-footnote font-semibold tabular-nums text-primary-text">{row.rung}px</code>
                <span className="type-footnote font-medium">
                  {row.utility}
                  <span className="block type-caption-2 font-normal text-text-tertiary">{row.display}</span>
                </span>
                <span className="type-footnote tabular-nums text-muted-foreground">{row.spec}</span>
                <span className="type-footnote text-muted-foreground">{row.usage}</span>
              </div>
            ))}
            <p className="mt-3 border-t border-hairline pt-3 type-caption-1 text-text-tertiary">
              Off-scale text exists only in the wallet lockups (Apple Pay 17px, Google Pay 16px), which follow brand-issuer artwork. MoneyText decimal/currency parts sit on whole-number money aliases.
            </p>
          </div>
        </StorySpecimen>
        <StorySpecimen className="overflow-x-auto">
          <div className="min-w-[34rem]">
            <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-2">
              <p className="type-caption-2 font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Specimens
              </p>
              <span className="type-caption-2 tabular-nums text-text-tertiary">
                10 Geist roles · 1 numeric
              </span>
            </div>
            {typeSpecimens.map((specimen) => (
              <div
                key={specimen.utility}
                className="grid gap-1.5 border-b border-hairline py-4 last:border-b-0 sm:grid-cols-[13rem_1fr] sm:items-center sm:gap-x-6"
              >
                <div className="min-w-0">
                  <p className="type-footnote font-semibold">{specimen.utility}</p>
                  <p className="type-caption-2 tabular-nums text-text-tertiary">
                    {specimen.sizeLine} · {specimen.trackingWeight}
                  </p>
                  <p className="type-caption-2 text-text-tertiary">
                    {specimen.family} · {specimen.display}
                  </p>
                </div>
                <div className="min-w-0">{specimen.sample}</div>
              </div>
            ))}
          </div>
        </StorySpecimen>
      </StorySection>
      <StorySection
        title="Figma Text Styles"
        description="Every local text style in the Figma file with its exact size/line/tracking/weight. Code type utilities map 1:1 (tracking is em-based in code, px in Figma styles)."
      >
        <StorySpecimen className="overflow-x-auto">
          <div className="min-w-[34rem]">
            <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-2">
              <p className="type-caption-2 font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Local text styles
              </p>
              <span className="type-caption-2 tabular-nums text-text-tertiary">
                {figmaTextStyles.length} styles
              </span>
            </div>
            {figmaTextStyles.map((style) => (
              <div key={style.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-hairline py-2 last:border-b-0">
                <p
                  className="min-w-0 truncate"
                  style={{
                    fontFamily: "'Geist Variable', sans-serif",
                    fontSize: style.size,
                    lineHeight: `${style.line}px`,
                    letterSpacing: `${style.tracking}px`,
                    fontWeight: style.weight,
                  }}
                >
                  Aa 250 PLN
                </p>
                <code className="whitespace-nowrap text-right type-caption-2 tabular-nums text-text-tertiary">
                  {style.name} · {style.size}/{style.line} · {style.tracking}px · {style.weight}
                </code>
              </div>
            ))}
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
        <StorySpecimen>
          <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-2">
            <p className="type-caption-2 font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Spacing
            </p>
            <span className="type-caption-2 tabular-nums text-text-tertiary">17 steps · 4px base</span>
          </div>
          {(
            [
              [2], [4], [6], [8], [10], [12],
              [16, "Screen gutter · card padding"],
              [20], [24, "Sheet corner"],
              [28], [32], [36], [40],
              [44, "Icon button"],
              [48],
              [56, "Field & selector height"],
              [64],
            ] as [number, string?][]
          ).map(([space, usage]) => (
            <div
              key={space}
              className="flex flex-wrap items-center gap-x-4 gap-y-0.5 border-b border-hairline py-2 last:border-b-0"
            >
              <span className="w-12 shrink-0 type-footnote font-semibold tabular-nums">{space}px</span>
              <span
                aria-hidden="true"
                className="h-2 shrink-0 rounded-full bg-primary"
                style={{ width: `${space * 2}px` }}
              />
              {usage ? <span className="type-footnote text-muted-foreground">{usage}</span> : null}
            </div>
          ))}
        </StorySpecimen>
        <StorySpecimen className="grid gap-4">
          <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-2">
            <p className="type-caption-2 font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Radii
            </p>
            <span className="type-caption-2 tabular-nums text-text-tertiary">
              Concentric ladder · 24 / 16 / 8 / 6 / full
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(
              [
                ["Control", "16px", "rounded-control"],
                ["Card", "16px", "rounded-card"],
                ["Sheet", "24px", "rounded-sheet"],
                ["Action", "Full", "rounded-full"],
                ["Chip", "8px", "rounded-chip"],
                ["Badge", "6px", "rounded-badge"],
                ["VoltPlay card", "20px", "rounded-[20px]", "Sheet 28 · chip 10 · badge pill"],
                ["ArenaBet", "2px", "rounded-[2px]", "Everywhere"],
              ] as [string, string, string, string?][]
            ).map(([name, px, radius, note]) => (
              <div key={name} className="grid content-start gap-1.5">
                <span aria-hidden="true" className={`h-16 w-full border border-hairline-strong bg-surface-2 ${radius}`} />
                <p className="type-footnote font-semibold">{name}</p>
                <p className="-mt-1 type-caption-2 tabular-nums text-text-tertiary">{px}</p>
                {note ? <p className="-mt-1 type-caption-2 text-muted-foreground">{note}</p> : null}
              </div>
            ))}
          </div>
          <p className="border-t border-hairline pt-3 type-footnote text-muted-foreground">
            No elevation on cards or buttons. Sheets use a scrim and a top shadow; toasts use a
            soft shadow so they lift off the canvas.
          </p>
        </StorySpecimen>
        <StorySpecimen className="grid gap-6">
          <div>
            <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-2">
              <p className="type-caption-2 font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Elevation
              </p>
              <span className="type-caption-2 tabular-nums text-text-tertiary">4 shadows</span>
            </div>
            {(
              [
                ["Toast", "--toast-shadow", "Floating status notifications", "shadow-[var(--toast-shadow)] rounded-card"],
                ["Popover", "--shadow-popover", "Floating menus & limits", "shadow-[var(--shadow-popover)] rounded-card"],
                ["Sheet", "--shadow-sheet", "Bottom sheet lifting off the canvas", "shadow-[var(--shadow-sheet)] rounded-t-sheet"],
                ["Scrim", "--shadow-scrim", "Sticky footer / sheet edge", "shadow-[var(--shadow-scrim)] rounded-t-sheet"],
              ] as [string, string, string, string][]
            ).map(([name, token, usage, boxClass]) => (
              <div
                key={token}
                className="grid items-center gap-3 border-b border-hairline py-3 last:border-b-0 sm:grid-cols-[13rem_1fr]"
              >
                <div className="min-w-0">
                  <p className="type-footnote font-semibold">{name}</p>
                  <code className="type-caption-2 text-text-tertiary">{token}</code>
                  <p className="type-caption-1 text-muted-foreground">{usage}</p>
                </div>
                <span
                  aria-hidden="true"
                  className={`h-12 w-full border border-hairline bg-surface-2 sm:w-80 sm:justify-self-end ${boxClass}`}
                />
              </div>
            ))}
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-2">
              <p className="type-caption-2 font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Motion
              </p>
              <span className="type-caption-2 tabular-nums text-text-tertiary">
                Colour 150ms · sheets 300ms · toasts 200ms
              </span>
            </div>
            {(
              [
                ["Control", "active:scale-[0.985]", "rounded-control", "active:scale-[0.985]"],
                ["Row / card", "active:scale-[0.99]", "rounded-card", "active:scale-[0.99]"],
              ] as [string, string, string, string][]
            ).map(([name, spec, radius, activeClass]) => (
              <div
                key={name}
                className="grid items-center gap-3 border-b border-hairline py-3 last:border-b-0 sm:grid-cols-[13rem_1fr]"
              >
                <div className="min-w-0">
                  <p className="type-footnote font-semibold">{name}</p>
                  <code className="type-caption-2 text-text-tertiary">{spec}</code>
                  <p className="type-caption-1 text-muted-foreground">Press me</p>
                </div>
                <span
                  className={`flex h-12 w-full cursor-pointer items-center justify-center bg-surface-2 type-footnote text-muted-foreground transition-transform duration-150 sm:w-80 sm:justify-self-end ${radius} ${activeClass}`}
                >
                  Press me
                </span>
              </div>
            ))}
          </div>
          <p className="border-t border-hairline pt-3 type-footnote text-muted-foreground">
            16px screen gutters, 16px card padding, 24px sheet corners, 36px icon buttons, 50px primary CTAs.
            Colour transitions run 150ms; sheet entrances 300ms; toasts 200ms.
          </p>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}
