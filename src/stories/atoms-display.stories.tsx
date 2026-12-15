import type { Meta, StoryObj } from "@storybook/react-vite"
import { BlikMark, MastercardMark, Przelewy24Mark, VisaMark } from "@/components/cashier-ds/payment-icons"
import { CopyReference, MethodCircleMark, methods as cashierMethods } from "@/App"
import { blikCopy } from "@/blik-copy"
import {
  AmountDisplay,
  MetaBadge,
  MethodRow,
  MoneyText,
  PaymentChip,
  RewardPill,
  StatusBadge,
} from "@/components/cashier-ds/primitives"
import { StoryPage, StorySection, StorySpecimen } from "./story-layout"

const meta: Meta = {
  title: "Atoms/Badges & Display",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Atomic visual display indicators used in the cashier: status pills, solid hero status badges, MoneyText numerals, RewardPill, CopyReference, and brand marks.",
      },
    },
  },
}
export default meta
type Story = StoryObj

export const StatusBadges: Story = {
  name: "Status Hero Badges",
  render: () => (
    <StoryPage>
      <StorySection
        title="Status Hero & Compact Badges"
        description="Rounded solid-fill hero status glyphs used inside PaymentStatusPanel, timeline milestones, and confirmation sheets."
      >
        <StorySpecimen className="grid gap-6">
          <div className="flex flex-wrap items-center gap-6">
            <StatusBadge tone="warning" />
            <StatusBadge tone="success" />
            <StatusBadge tone="error" />
            <StatusBadge tone="neutral" />
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <StatusBadge compact tone="warning" />
            <StatusBadge compact tone="success" />
            <StatusBadge compact tone="error" />
            <StatusBadge compact tone="neutral" />
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

export const MoneyAndRewards: Story = {
  name: "Money, Copy & Reward Pills",
  render: () => (
    <StoryPage>
      <StorySection
        title="Money Display, Reward Pills & Reference Copy"
        description="Tabular lining numerals, reward pills, and monospace TXN reference copy buttons."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <StorySpecimen className="grid gap-4">
            <MoneyText value="1 250,50 PLN" size="display" />
            <MoneyText value="700,50 PLN" size="hero" />
            <AmountDisplay value="250 PLN" label="Withdrawal amount" />
          </StorySpecimen>
          <StorySpecimen className="grid content-start gap-4">
            <div className="flex flex-wrap gap-3">
              <RewardPill label="+100 PLN" />
              <RewardPill label="+500 PLN" />
            </div>
            <CopyReference inline reference="TXN-4F82B1C9" copy={blikCopy["en-GB"]} />
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
  ),
}

const circleMethods = ["blik", "card", "applepay", "p24", "trustly"]
  .map((id) => cashierMethods.fiat.find((m) => m.id === id)!)
  .filter(Boolean)

export const PaymentChips: Story = {
  name: "Payment Brand Chips & Circle Marks",
  render: () => (
    <StoryPage>
      <StorySection
        title="PaymentChips & Circle Marks"
        description="46×28 PaymentChips (used in method rows & headers) and 28px MethodCircleMarks."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <StorySpecimen className="flex flex-wrap items-center gap-3">
            <PaymentChip>
              <BlikMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
            </PaymentChip>
            <PaymentChip>
              <VisaMark className="h-[11px] w-auto shrink-0" aria-hidden="true" />
            </PaymentChip>
            <PaymentChip>
              <MastercardMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
            </PaymentChip>
            <PaymentChip>
              <Przelewy24Mark className="h-[10px] w-auto shrink-0" aria-hidden="true" />
            </PaymentChip>
          </StorySpecimen>
          <StorySpecimen className="flex flex-wrap items-center gap-3">
            {circleMethods.map((method) => (
              <MethodCircleMark key={method.id} method={method} />
            ))}
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
  ),
}

export const MetaBadges: Story = {
  name: "Meta Badge",
  render: () => (
    <StoryPage>
      <StorySection
        title="Meta Badge"
        description="Trailing bonus indicator on payment method rows: Active (green) = a bonus is available on this method, Default (grey) = a deposit with this method earns no bonus, Info (blue) = informational count such as saved cards."
      >
        <StorySpecimen className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <MetaBadge tone="active" />
            <MetaBadge tone="default" />
            <MetaBadge tone="info" />
          </div>
          <div className="grid gap-2">
            <MethodRow
              variant="navigate"
              icon={
                <PaymentChip>
                  <BlikMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="BLIK"
              description="Pay via bank app"
              badge={<MetaBadge tone="active" />}
            />
            <MethodRow
              variant="navigate"
              icon={
                <PaymentChip>
                  <VisaMark className="h-[11px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="Card"
              description="Visa •••• 4242"
              badge={<MetaBadge tone="info" label="2 saved cards" />}
            />
            <MethodRow
              variant="navigate"
              icon={
                <PaymentChip>
                  <Przelewy24Mark className="h-[10px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="Paysafecard"
              description="Prepaid voucher"
              badge={<MetaBadge tone="default" />}
            />
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}
