import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronLeft, History, Info, Plus, X } from "lucide-react"
import {
  ActionButton,
  ExpressPayButton,
  IconButton,
  LinkButton,
  SupportButton,
} from "@/components/cashier-ds/primitives"
import { StoryPage, StorySection, StorySpecimen } from "./story-layout"

const meta: Meta = {
  title: "Atoms/Actions",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Smallest interactive action primitives: ActionButton across variants (primary, secondary, ghost, danger) and sizes (lg 17px, md 15px, sm 13px), SupportButton, ExpressPayButton, and circular IconButton.",
      },
    },
  },
}
export default meta
type Story = StoryObj

export const ButtonVariants: Story = {
  name: "Button Variants",
  render: () => (
    <StoryPage>
      <StorySection
        title="Action Buttons"
        description="One primary brand action per screen, backed by a unified 17px / 15px / 13px (lg / md / sm) type scale. Secondary uses a tonal fill, Support uses an outline ring, and Ghost stays borderless until hover."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <StorySpecimen className="grid content-start gap-3">
            <p className="type-caption-1 font-medium text-muted-foreground">Full-width stack</p>
            <ActionButton>Deposit 250 PLN</ActionButton>
            <ActionButton variant="secondary">Choose another method</ActionButton>
            <ActionButton variant="danger">Cancel deposit</ActionButton>
          </StorySpecimen>
          <StorySpecimen className="grid content-start gap-3">
            <p className="type-caption-1 font-medium text-muted-foreground">States &amp; inline actions</p>
            <ActionButton loading loadingLabel="Processing…">
              Confirm
            </ActionButton>
            <ActionButton disabled>Review</ActionButton>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <ActionButton variant="support" size="sm" fullWidth={false}>
                Need help
              </ActionButton>
              <ActionButton variant="ghost" size="sm" fullWidth={false}>
                Edit
              </ActionButton>
            </div>
          </StorySpecimen>
        </div>
        <StorySpecimen className="grid gap-4">
          <p className="type-footnote font-medium text-muted-foreground">Variant × size matrix</p>
          <div className="grid gap-3">
            {(
              [
                ["primary", "Primary"],
                ["secondary", "Secondary"],
                ["support", "Support"],
                ["ghost", "Ghost"],
                ["danger", "Danger"],
              ] as const
            ).map(([variant, label]) => (
              <div key={variant} className="flex flex-wrap items-center gap-2.5">
                <span className="w-20 type-caption-1 font-medium text-muted-foreground">{label}</span>
                <ActionButton variant={variant} fullWidth={false}>
                  Large
                </ActionButton>
                <ActionButton variant={variant} size="md" fullWidth={false}>
                  Medium
                </ActionButton>
                <ActionButton variant={variant} size="sm" fullWidth={false}>
                  Small
                </ActionButton>
                <ActionButton variant={variant} size="sm" disabled fullWidth={false}>
                  Disabled
                </ActionButton>
              </div>
            ))}
          </div>
          <div className="grid gap-2 border-t border-hairline pt-4">
            <p className="type-footnote font-medium text-muted-foreground">
              Stacked footer actions (secondary lg paired with ghost lg at equal height)
            </p>
            <ActionButton variant="secondary" leadingIcon={<Plus className="size-5" aria-hidden="true" />}>
              Pay with a new card
            </ActionButton>
            <ActionButton variant="ghost">Manage cards</ActionButton>
          </div>
        </StorySpecimen>
        <StorySpecimen className="flex flex-wrap items-center gap-3">
          <p className="w-full type-footnote font-medium text-muted-foreground">SupportButton</p>
          <SupportButton variant="secondary" size="lg" fullWidth={false} />
          <SupportButton size="md" fullWidth={false} />
          <SupportButton size="sm" fullWidth={false} />
          <SupportButton variant="ghost" size="sm" fullWidth={false} />
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

export const ExpressPayButtons: Story = {
  name: "Express Pay Buttons",
  render: () => (
    <StoryPage>
      <StorySection
        title="Express Pay Buttons"
        description="Official Apple Pay / Google Pay express checkout buttons (Figma Express Pay Button: Provider × State, Callout Semibold label, 320px specimen — fluid w-full in the app)."
      >
        <StorySpecimen className="grid w-fit max-w-full gap-3">
          <div className="grid w-[320px] max-w-full gap-3">
            <ExpressPayButton provider="applepay" />
            <ExpressPayButton provider="googlepay" />
            <ExpressPayButton provider="applepay" disabled />
            <ExpressPayButton provider="googlepay" disabled />
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

export const IconButtons: Story = {
  name: "Icon Buttons",
  render: () => (
    <StoryPage>
      <StorySection
        title="Circular Icon Buttons"
        description="Fixed 36×36 circular controls used in CashierHeader and CashierSheet chrome."
      >
        <StorySpecimen className="flex flex-wrap items-center gap-4">
          <IconButton label="Back">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </IconButton>
          <IconButton label="History">
            <History className="size-[15px]" aria-hidden="true" />
          </IconButton>
          <IconButton label="Close">
            <X className="size-[15px]" aria-hidden="true" />
          </IconButton>
          <IconButton label="Info">
            <Info className="size-4" aria-hidden="true" />
          </IconButton>
          <IconButton label="Back (disabled)" disabled>
            <ChevronLeft className="size-5" aria-hidden="true" />
          </IconButton>
          <IconButton label="Close (disabled)" disabled>
            <X className="size-[15px]" aria-hidden="true" />
          </IconButton>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

export const LinkButtons: Story = {
  name: "Link Buttons",
  render: () => (
    <StoryPage>
      <StorySection
        title="Link Buttons"
        description="Inline text links with a trailing chevron (Figma Link Button): Accent/Ink tones × Sm/Md sizes × Right/Down directions, plus disabled."
      >
        <StorySpecimen className="flex flex-wrap items-center gap-5">
          <LinkButton tone="accent" size="sm">
            Change
          </LinkButton>
          <LinkButton tone="accent" size="md">Change</LinkButton>
          <LinkButton tone="ink" size="sm">Terms</LinkButton>
          <LinkButton tone="ink" size="md" direction="down">
            Terms
          </LinkButton>
          <LinkButton tone="ink" size="sm" direction="down" rotated>
            Terms
          </LinkButton>
          <LinkButton tone="accent" size="sm" disabled>
            Change
          </LinkButton>
          <LinkButton tone="ink" size="md" direction="down" disabled>
            Terms
          </LinkButton>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}
