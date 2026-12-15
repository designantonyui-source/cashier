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
  { name: "Well strong", token: "well-strong", dark: "rgb(255 255 255 / 0.08)", light: "rgb(24 24 27 / 0.09)", note: "Pressed/inset strong fills" },
  { name: "Hairline", token: "hairline", dark: "rgb(180 180 255 / 0.08)", light: "rgb(24 24 27 / 0.06)", note: "Default borders & dividers" },
  { name: "Hairline strong", token: "hairline-strong", dark: "rgb(180 180 255 / 0.14)", light: "rgb(24 24 27 / 0.14)", note: "Emphasized borders, input outline" },
  { name: "Accent soft", token: "accent-soft", dark: "rgb(0 110 255 / 0.18)", light: "rgb(0 110 255 / 0.12)", note: "Selected fills & tints" },
  { name: "Success surface", token: "success-surface", dark: "rgb(52 211 153 / 0.14)", light: "rgb(22 163 74 / 0.12)", note: "Earned badge fills" },
  { name: "Warning surface", token: "warning-surface", dark: "rgb(251 191 36 / 0.14)", light: "rgb(249 115 22 / 0.12)", note: "Pending fills" },
  { name: "Danger surface", token: "danger-surface", dark: "rgb(244 63 94 / 0.15)", light: "rgb(244 63 94 / 0.11)", note: "Failed fills" },
  { name: "Info ink", token: "status-info", dark: "#7CB8FF", light: "#0053D6", note: "Informational text & icons" },
  { name: "Info surface", token: "status-info-surface", dark: "rgb(0 110 255 / 0.14)", light: "rgb(0 110 255 / 0.09)", note: "Info notice fills" },
  { name: "Scrim", token: "bg-scrim", dark: "rgb(0 0 0 / 0.36)", light: "rgb(0 0 0 / 0.18)", note: "Sheet backdrop" },
  { name: "Payment chip bg", token: "bg/payment-chip", dark: "#2A2A3E", light: "#FFFFFF", note: "46×28 brand plate" },
  { name: "Bonus card bg", token: "bonus-card-bg", dark: "rgb(0 110 255 / 0.14)", light: "rgb(0 110 255 / 0.07)", note: "Enabled bonus card fill" },
  { name: "Bonus badge bg", token: "bonus-badge-bg", dark: "rgb(0 110 255 / 0.14)", light: "rgb(0 110 255 / 0.14)", note: "Cap badge tint (step 2)" },
  { name: "Bonus footer text", token: "bonus-footer-text", dark: "rgb(244 244 245 / 0.8)", light: "#0053D6", note: "Meta line when enabled" },
  { name: "Bonus footer border", token: "bonus-footer-border", dark: "rgb(180 180 255 / 0.12)", light: "rgb(0 110 255 / 0.12)", note: "Meta footer divider when enabled" },
  { name: "Bonus terms bg", token: "bonus-terms-bg", dark: "rgb(30 30 46 / 0.5)", light: "rgb(244 247 250 / 0.5)", note: "Expanded terms panel" },
  { name: "Bonus progress track", token: "bonus-progress-track", dark: "rgb(255 255 255 / 0.15)", light: "#FFFFFF", note: "Wagering progress track" },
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
      <StorySection
        title="Colour Primitives"
        description="Opaque primitive scales from the Figma Primitives collection (values identical in code CSS). Alpha ramps (ink/white/blue/brand tints at 4–96%) live in the same collection and are consumed through the semantic tokens above."
      >
        <StorySpecimen className="grid gap-5">
          {primitiveScales.map((scale) => (
            <div key={scale.name} className="grid gap-1.5">
              <p className="type-caption-2 font-medium uppercase text-text-tertiary">{scale.name}</p>
              <div className="flex flex-wrap gap-2">
                {scale.shades.map(([step, hex]) => (
                  <div key={step} className="grid gap-1">
                    <span
                      aria-hidden="true"
                      className="h-9 w-14 rounded-[6px] border border-hairline-strong"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="type-caption-2 text-text-tertiary">
                      {step} · <span className="font-medium text-muted-foreground">{hex}</span>
                    </span>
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
                  <div key={name} className="grid gap-1">
                    <span
                      aria-hidden="true"
                      className="h-9 w-14 rounded-[6px] border border-hairline-strong"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="type-caption-2 text-text-tertiary">
                      {name}
                      <br />
                      <span className="font-medium text-muted-foreground">{hex}</span>
                    </span>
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
      <StorySection
        title="Figma Text Styles"
        description="Every local text style in the Figma file with its exact size/line/tracking/weight. Code type utilities map 1:1 (tracking is em-based in code, px in Figma styles)."
      >
        <StorySpecimen className="grid gap-3">
          {figmaTextStyles.map((style) => (
            <div key={style.name} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-hairline pb-2 last:border-b-0 last:pb-0">
              <p
                className="min-w-0 flex-1 truncate"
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
              <code className="type-caption-1 text-text-tertiary">
                {style.name} · {style.size}/{style.line} · {style.tracking}px · {style.weight}
              </code>
            </div>
          ))}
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
            {[2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64].map((space) => (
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
              <div className="grid gap-2">
                <div className="h-20 rounded-[20px] bg-surface-2" />
                <p className="type-footnote text-muted-foreground">VoltPlay card · 20px (sheet 28, chip 10, badge pill)</p>
              </div>
              <div className="grid gap-2">
                <div className="h-20 rounded-[2px] bg-surface-2" />
                <p className="type-footnote text-muted-foreground">ArenaBet · 2px everywhere</p>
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
