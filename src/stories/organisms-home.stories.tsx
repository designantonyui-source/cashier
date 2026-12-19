import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import {
  ExtendableStatusBar,
  HistoryRow,
  QuickDepositSection,
  WithdrawalTimeline,
  type Transaction,
} from "@/App"
import type { BonusOffer } from "@/components/bonus-offer"
import { PendingWithdrawalsBar } from "@/components/cashier-ds/primitives"
import { DepositTimeline } from "@/components/deposit-timeline"
import { StoryPage, StorySection } from "./story-layout"

const meta: Meta = {
  title: "Organisms/Home Hub Modules",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Home Hub & History organisms from the live widget: QuickDepositSection horizontal repeat strip, ExtendableStatusBar in-progress bar, PendingWithdrawalsBar entry, and expandable HistoryRow.",
      },
    },
  },
}
export default meta
type Story = StoryObj

const welcomeOffer: BonusOffer = {
  id: "welcome-100",
  title: "100% welcome bonus",
  kind: "welcome",
  matchPercent: 100,
  cap: 500,
  currency: "PLN",
  wageringMultiplier: 3,
  wageringBasis: "bonus",
  minDeposit: 50,
  maxBet: 200,
  maxCashout: null,
  expiryDays: 14,
  minOdds: "1.75+",
  availabilityNote: "Available on your first qualifying deposit of 50 PLN or more.",
  gameWeightsNote: "Applies to sports bets with min. odds 1.75.",
  excludedGamesNote: "Cashed-out and void bets do not count.",
}

const recentDeposits: Transaction[] = [
  { id: 101, reference: "TXN-RECENT-1", createdAt: new Date().toISOString(), method: "BLIK", amount: 250, fee: 0, currency: "PLN", status: "success" },
  { id: 102, reference: "TXN-RECENT-2", createdAt: "2026-11-06T12:00:00Z", method: "Card", destination: "Visa •••• 4242", amount: 500, fee: 0, currency: "PLN", status: "success" },
  { id: 103, reference: "TXN-RECENT-3", createdAt: "2026-11-05T16:00:00Z", method: "Przelewy24", amount: 500, fee: 0, currency: "PLN", status: "success" },
]

export const QuickDepositStrip: Story = {
  name: "Quick Deposit Strip",
  render: () => {
    const Demo = () => {
      const [selectedId, setSelectedId] = useState<number | null>(101)
      return (
        <StoryPage>
          <StorySection
            title="Quick Deposit Strip"
            description="Horizontal snap-scrolling recent deposit tiles with last-used tag and bonus reward pills."
          >
            <div className="max-w-md overflow-hidden rounded-card border border-hairline bg-surface-1 p-5">
              <QuickDepositSection
                recentDeposits={recentDeposits}
                region="PL"
                selectedId={selectedId}
                bonusOffer={welcomeOffer}
                bonusOptedIn
                onOpenAll={() => {}}
                onSelectRepeat={(txn) => setSelectedId(txn.id)}
              />
            </div>
          </StorySection>
        </StoryPage>
      )
    }
    return <Demo />
  },
}

export const InProgressBar: Story = {
  name: "In-Progress Status Bar",
  render: () => (
    <StoryPage>
      <StorySection
        title="In-Progress Status Bar"
        description="Collapsible ExtendableStatusBar used on Home Hub for active pending deposits and withdrawals. Every pending withdrawal carries Cancel withdrawal (the sheet reports when a payout can no longer be stopped); deposits show it only while cancelable."
      >
        <div className="grid max-w-md gap-4">
          <ExtendableStatusBar
            title="BLIK deposit"
            subtitle="Today, 18:20"
            amountText="250 PLN"
            statusLabel={<span className="type-caption-1 font-semibold text-warning-solid">Awaiting approval</span>}
            ringTone="warning"
            expanded
            cancelable
            direction="deposit"
            amountLabel="250 PLN"
            timeline={<DepositTimeline kind="fiat" status="pending" method="BLIK" />}
            onOpenFull={() => {}}
            onContactSupport={() => {}}
            onCheckCancel={async () => true}
            onCancel={async () => true}
          />
          <ExtendableStatusBar
            title="Withdrawal · mBank"
            subtitle="Today, 17:45"
            amountText="−200 PLN"
            statusLabel={<span className="type-caption-1 font-semibold text-warning-solid">In review</span>}
            ringTone="warning"
            cancelable
            direction="withdrawal"
            amountLabel="200 PLN"
            destinationLabel="mBank"
            timeline={<WithdrawalTimeline status="pending" flow="bank" cancelable destination="mBank" eta="1–2 business days" />}
            onContactSupport={() => {}}
            onCheckCancel={async () => true}
            onCancel={async () => true}
          />
          <ExtendableStatusBar
            title="Withdrawal · mBank"
            subtitle="Today, 17:45"
            amountText="−200 PLN"
            statusLabel={<span className="type-caption-1 font-semibold text-warning-solid">In review</span>}
            ringTone="warning"
            expanded
            cancelable
            direction="withdrawal"
            amountLabel="200 PLN"
            destinationLabel="mBank"
            timeline={<WithdrawalTimeline status="pending" flow="bank" cancelable destination="mBank" eta="1–2 business days" />}
            onContactSupport={() => {}}
            onCheckCancel={async () => true}
            onCancel={async () => true}
          />
          <ExtendableStatusBar
            title="Withdrawal · PKO BP"
            subtitle="Today, 17:45"
            amountText="−150 PLN"
            statusLabel={<span className="type-caption-1 font-semibold text-warning-solid">Processing</span>}
            ringTone="warning"
            expanded
            direction="withdrawal"
            amountLabel="150 PLN"
            destinationLabel="PKO BP"
            timeline={<WithdrawalTimeline status="pending" flow="bank" destination="PKO BP" eta="1–2 business days" />}
            onContactSupport={() => {}}
            onCheckCancel={async () => false}
            onCancel={async () => false}
          />
        </div>
      </StorySection>
    </StoryPage>
  ),
}

export const PendingWithdrawalsBarStory: Story = {
  name: "Pending Withdrawals Bar",
  render: () => (
    <StoryPage>
      <StorySection
        title="Pending Withdrawals Bar"
        description="Home Hub entry bar shown when withdrawals are pending (Figma Pending Withdrawals Bar, Count = One / Many): warning mini-badge, count + total caption row, and a View link that jumps to the Withdraw tab."
      >
        <div className="grid max-w-md gap-4">
          <PendingWithdrawalsBar count={1} totalLabel="250 PLN" onClick={() => {}} />
          <PendingWithdrawalsBar count={3} totalLabel="1 250 PLN" onClick={() => {}} />
        </div>
      </StorySection>
    </StoryPage>
  ),
}

export const ExpandableHistoryRows: Story = {
  name: "Expandable History Rows",
  render: () => {
    const Demo = () => {
      const [expandedId, setExpandedId] = useState<number | null>(1)
      const rows: Transaction[] = [
        { id: 1, reference: "TXN-4F82B1C9", createdAt: "2026-12-06T12:00:00Z", method: "BLIK", amount: 250, fee: 0, currency: "PLN", status: "pending", cancelable: true },
        { id: 2, reference: "TXN-38A91F02", createdAt: "2026-12-05T14:30:00Z", method: "Card", destination: "Visa •••• 4242", amount: 500, fee: 0, currency: "PLN", status: "success" },
        { id: 3, reference: "TXN-7B42D301", createdAt: "2026-12-04T09:15:00Z", method: "Card", amount: 150, fee: 0, currency: "PLN", status: "failed", declineReason: "funds", chargeState: "not_charged" },
      ]
      return (
        <StoryPage>
          <StorySection
            title="Expandable History Rows"
            description="Accordion rows showing status, signed amount, timeline details, and receipt reference."
          >
            <div className="grid max-w-md gap-2">
              {rows.map((txn) => (
                <HistoryRow
                  key={txn.id}
                  item={{ kind: "fiat", transaction: txn, createdAt: txn.createdAt }}
                  expanded={expandedId === txn.id}
                  onToggle={(open) => setExpandedId(open ? txn.id : null)}
                  onViewStatus={() => {}}
                  onContactSupport={() => {}}
                />
              ))}
            </div>
          </StorySection>
        </StoryPage>
      )
    }
    return <Demo />
  },
}
