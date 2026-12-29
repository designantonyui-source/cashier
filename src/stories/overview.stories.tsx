import type { Meta, StoryObj } from "@storybook/react-vite"
import { StoryPage, StorySection, StorySpecimen } from "./story-layout"

const meta: Meta = {
  title: "Overview",
  parameters: {
    layout: "fullscreen",
    fullBleed: true,
    controls: { disable: true },
    options: { showPanel: false },
  },
}
export default meta
type Story = StoryObj

const LAYERS = [
  {
    layer: "Foundations",
    summary: "Color roles, brand primitives, typography scale, spacing, radii, and payment/bank icons.",
  },
  {
    layer: "Atoms",
    summary: "Action buttons, express pay triggers, inline links, icon buttons, badges, inputs, and switches.",
  },
  {
    layer: "Molecules",
    summary: "Widget headers, amount pickers, saved instruments, toggle cards, method rows, notices, and summaries.",
  },
  {
    layer: "Organisms",
    summary: "Bonus offers, bottom sheets, deposit timeline, status tabs, payment forms, and KYC steps.",
  },
  {
    layer: "Templates",
    summary: "Complete deposit, withdrawal, KYC, and transaction history flows across edge cases and error states.",
  },
]

const BRANDS = [
  { name: "NovaBet", style: "Consumer fintech, rounded pills, light & dark" },
  { name: "ArenaBet", style: "Sharp 2px corners, condensed uppercase headers" },
  { name: "VoltPlay", style: "High-contrast esports dark mode, lime accent" },
]

export const Introduction: Story = {
  name: "Introduction",
  render: () => (
    <StoryPage>
      <StorySection
        title="Multi-Rail Cashier System"
        description="White-label payment component library powering 3 brands and 2 themes from a single token layer with zero component forks. Use the toolbar above to switch Theme (Light / Dark) and Brand (NovaBet / VoltPlay / ArenaBet)."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {BRANDS.map((brand) => (
            <StorySpecimen key={brand.name} className="grid gap-1.5">
              <div className="type-headline font-semibold text-foreground">{brand.name}</div>
              <p className="type-footnote text-muted-foreground">{brand.style}</p>
            </StorySpecimen>
          ))}
        </div>

        <StorySpecimen className="grid gap-0 divide-y divide-hairline p-0">
          {LAYERS.map((item) => (
            <div key={item.layer} className="grid gap-1 px-5 py-4 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-4">
              <span className="type-subheadline font-semibold text-foreground">{item.layer}</span>
              <span className="type-footnote text-muted-foreground">{item.summary}</span>
            </div>
          ))}
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}
