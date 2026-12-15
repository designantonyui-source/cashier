import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState, type ComponentProps } from "react"
import App, { type SupportContext } from "@/App"

function SupportDestinationStory(props: ComponentProps<typeof App>) {
  const [context, setContext] = useState<SupportContext | null>(null)
  return (
    <>
      <div className={context ? "hidden" : undefined}>
        <App {...props} onContactSupport={setContext} />
      </div>
      {context && (
        <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4 text-foreground">
          <div className="grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-5">
            <h1 className="type-headline font-semibold">Support destination</h1>
            <p className="type-footnote text-muted-foreground">
              {context.transaction.method} · {context.transaction.reference}
            </p>
            <button
              type="button"
              className="min-h-11 rounded-md border border-border px-4 type-footnote"
              onClick={() => setContext(null)}
            >
              Back to cashier
            </button>
          </div>
        </main>
      )}
    </>
  )
}

const meta = {
  title: "Templates/Deposit Outcomes",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  args: { initialBalance: 850 },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

export const BlikAwaitingConfirmation: Story = {
  args: { initialMethod: "blik", initialStatus: "pending", initialChargeState: "not_charged" },
  parameters: {
    docs: {
      description: {
        story: "Fixture supplies a not-charged state. A real integration must obtain this from the payment provider.",
      },
    },
  },
}
export const BlikDelayed: Story = {
  args: {
    initialMethod: "blik",
    initialStatus: "pending",
    initialDelayed: true,
    initialChargeState: "not_charged",
  },
  render: (args) => (
    <App
      {...args}
      onCheckCancelDeposit={async (transaction) => transaction}
      onCancelDeposit={async () => {
        await new Promise((resolve) => setTimeout(resolve, 300))
        return true
      }}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Delayed BLIK payment that is still cancellable: offers Cancel and View transaction; Back to game remains the exit.",
      },
    },
  },
}
export const BlikDelayedWithSupport: Story = {
  args: { initialMethod: "blik", initialStatus: "pending", initialDelayed: true },
  render: (args) => <SupportDestinationStory {...args} />,
  parameters: {
    docs: {
      description: {
        story: "Contact support opens a Storybook destination with this transaction reference.",
      },
    },
  },
}
export const BlikCancellation: Story = {
  args: { initialMethod: "blik", initialStatus: "pending", initialChargeState: "not_charged" },
  render: (args) => (
    <App
      {...args}
      onCheckCancelDeposit={async (transaction) => transaction}
      onCancelDeposit={async () => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        return true
      }}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "A simulated status check allows cancellation; a simulated provider confirms it.",
      },
    },
  },
}
export const BlikCancellationRejected: Story = {
  args: { initialMethod: "blik", initialStatus: "pending", initialChargeState: "not_charged" },
  render: (args) => (
    <App
      {...args}
      onCheckCancelDeposit={async (transaction) => transaction}
      onCancelDeposit={async () => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        return false
      }}
    />
  ),
}
export const BlikCancellationUnavailable: Story = {
  args: { initialMethod: "blik", initialStatus: "pending", initialChargeState: "not_charged" },
  render: (args) => (
    <App
      {...args}
      onCheckCancelDeposit={async (transaction) => ({ ...transaction, cancelable: false })}
      onCancelDeposit={async () => false}
    />
  ),
}
export const BlikConfirmedDuringCancellationCheck: Story = {
  args: { initialMethod: "blik", initialStatus: "pending", initialChargeState: "not_charged" },
  render: (args) => (
    <App
      {...args}
      onCheckCancelDeposit={async (transaction) => ({
        ...transaction,
        status: "success",
        chargeState: "charged",
        cancelable: false,
      })}
      onCancelDeposit={async () => false}
    />
  ),
}
export const BlikSuccessful: Story = {
  args: {
    initialMethod: "blik",
    initialStatus: "success",
    initialTransactions: [
      { id: 1, reference: "TXN-4F82B1C9", createdAt: new Date().toISOString(), method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "success", chargeState: "charged", bonusAwarded: 100, bonusLabel: "Bonus", oneClickSaved: true },
    ],
  },
}
export const BlikFailed: Story = {
  args: { initialMethod: "blik", initialChargeState: "not_charged", initialStatus: "failed", initialDeclineReason: "bank" },
}
export const BlikFailedBank: Story = {
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "failed",
    initialDeclineReason: "bank",
  },
}
export const BlikFailedFunds: Story = {
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "failed",
    initialDeclineReason: "funds",
  },
}
export const BlikExpired: Story = {
  args: { initialMethod: "blik", initialChargeState: "not_charged", initialStatus: "expired" },
}
export const BlikCanceled: Story = {
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "canceled",
  },
}
export const BlikUnknown: Story = {
  args: { initialMethod: "blik", initialStatus: "unknown" },
}
export const CardAwaitingConfirmation: Story = {
  args: { initialMethod: "card", initialStatus: "pending" },
}
const returningReloadOffer = {
  id: "returning-reload-100",
  title: "100% reload bonus",
  kind: "reload" as const,
  matchPercent: 100,
  cap: 100,
  currency: "PLN" as const,
  wageringMultiplier: 35,
  wageringBasis: "bonus" as const,
  minDeposit: 100,
  maxBet: 5,
  maxCashout: 500,
  expiryDays: 30,
}

export const CardSuccessful: Story = {
  name: "Card Success (Returning)",
  args: {
    initialMethod: "card",
    initialStatus: "success",
    initialBalance: 850,
    bonusOffer: returningReloadOffer,
    initialBonusOptedIn: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Returning D7: the 100 PLN deposit lands on the 850 PLN Home Hub balance, so the header reads 950 PLN — and the +100 PLN reload bonus shows in the details tab (bonus funds, not cash balance).",
      },
    },
  },
}
export const CardFailed: Story = {
  args: { initialMethod: "card", initialStatus: "failed" },
}
