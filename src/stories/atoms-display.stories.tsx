import type { Meta, StoryObj } from "@storybook/react-vite"
import { BlikMark, MastercardMark, Przelewy24Mark, VisaMark } from "@/components/cashier-ds/payment-icons"
import { CopyReference, MethodCircleMark, MethodMark, methods as cashierMethods } from "@/App"
import { blikCopy } from "@/blik-copy"
import {
  AmountDisplay,
  BonusIconCircle,
  MetaBadge,
  MethodRow,
  MiniStatusBadge,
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
          <div className="flex flex-wrap items-center gap-6">
            <MiniStatusBadge tone="success" />
            <MiniStatusBadge tone="warning" />
            <MiniStatusBadge tone="error" />
            <MiniStatusBadge tone="neutral" />
            <span className="type-caption-1 text-muted-foreground">Mini Status Badge · 24px</span>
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
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">MoneyText — sizes × tone × decimal</p>
          <MoneyText value="1 250,50 PLN" size="display" />
          <MoneyText value="1 250,50 PLN" size="hero" muted />
          <MoneyText value="1 250,50 PLN" size="hero" quietDecimals={false} />
          <MoneyText value="250,50 PLN" size="card" />
          <MoneyText value="250,50 PLN" size="card" quietDecimals />
          <MoneyText value="100 PLN" size="inline" muted />
        </StorySpecimen>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">AmountDisplay — container × subline × tone</p>
          <AmountDisplay value="250 PLN" label="Deposit amount" />
          <AmountDisplay value="250 PLN" label="Deposit amount" subline="You pay 257,50 PLN incl. fee" />
          <AmountDisplay value="250 PLN" muted label="Deposit amount" />
          <AmountDisplay
            value="250 PLN"
            label="Deposit amount"
            input={<input aria-label="Amount" className="absolute inset-0 h-full w-full opacity-0" value="250" onChange={() => {}} />}
          />
        </StorySpecimen>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">Copy reference — block form (click to copy)</p>
          <CopyReference reference="TXN-4F82B1C9" copy={blikCopy["en-GB"]} />
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

const allMarkIds = ["blik", "p24", "trustly", "paysafecard", "applepay", "googlepay", "revolut", "skrill", "neteller", "card", "bank-transfer", "express-elixir", "sepa"]
const circleMethods = allMarkIds
  .map((id) => cashierMethods.fiat.find((m) => m.id === id)!)
  .filter(Boolean)
const allMarkMethods = circleMethods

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
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">All payment chip marks (Figma Payment Chip set)</p>
          <div className="flex flex-wrap gap-3">
            {allMarkMethods.map((method) => (
              <MethodMark key={method.id} method={method} />
            ))}
          </div>
        </StorySpecimen>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">PM Circle Preview — 28px overlapping stack (Selector Field unselected previews)</p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center" aria-hidden="true">
              <span className="flex size-7 items-center justify-center rounded-full border border-hairline bg-white p-1">
                <BlikMark className="h-[10px] w-auto shrink-0" />
              </span>
              <span className="-ml-2 flex size-7 items-center justify-center rounded-full border border-hairline bg-white p-1">
                <Przelewy24Mark className="h-[9px] w-auto shrink-0" />
              </span>
              <span className="-ml-2 flex size-7 items-center justify-center rounded-full border border-hairline bg-white p-1">
                <MethodCircleMark method={circleMethods.find((m) => m.id === "trustly")!} />
              </span>
              <span className="-ml-2 flex size-7 items-center justify-center rounded-full border border-hairline bg-white type-caption-2 font-medium text-muted-foreground">
                +5
              </span>
            </span>
            <span className="type-caption-1 text-muted-foreground">Mark = Blik / Przelewy24 / Trustly / More</span>
          </div>
        </StorySpecimen>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">Bonus Icon Circle — reward disc (Figma Bonus Icon Circle)</p>
          <div className="flex flex-wrap items-center gap-4">
            <BonusIconCircle tone="active" size="lg" />
            <BonusIconCircle tone="muted" size="lg" />
            <BonusIconCircle tone="active" size="md" />
            <BonusIconCircle tone="muted" icon="zap" size="md" />
            <BonusIconCircle tone="muted" icon="lock" size="lg" />
            <BonusIconCircle tone="active" icon="sparkles" size="lg" />
          </div>
        </StorySpecimen>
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
        description="Trailing meta pill on payment method rows: bonus-eligible methods show no trailing badge, Default (grey) = a deposit with this method earns no bonus, Info (blue) = informational count such as saved cards. (The former green Active “Bonus” pill is retired.)"
      >
        <StorySpecimen className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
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
