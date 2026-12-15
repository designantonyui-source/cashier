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
              {context.kind === "fiat"
                ? `${context.transaction.method} · ${context.transaction.reference}`
                : "Identity verification"}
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
  title: "Templates/Deposit/BLIK Outcomes",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  args: { initialBalance: 850 },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

export const BlikAwaitingConfirmation: Story = {
  name: "Awaiting Confirmation",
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
  name: "Delayed",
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
  name: "Delayed (With Support)",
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
  name: "Cancellation",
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
  name: "Cancellation Rejected",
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
  name: "Cancellation Unavailable",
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
  name: "Confirmed During Cancellation Check",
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
  name: "Successful",
  args: {
    initialMethod: "blik",
    initialStatus: "success",
    initialTransactions: [
      { id: 1, reference: "TXN-4F82B1C9", createdAt: new Date().toISOString(), method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "success", chargeState: "charged", bonusAwarded: 100, bonusLabel: "Bonus", oneClickSaved: true },
    ],
  },
}

export const BlikFailed: Story = {
  name: "Failed",
  args: { initialMethod: "blik", initialChargeState: "not_charged", initialStatus: "failed", initialDeclineReason: "bank" },
}

export const BlikFailedBank: Story = {
  name: "Failed (Bank)",
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "failed",
    initialDeclineReason: "bank",
  },
}

export const BlikFailedFunds: Story = {
  name: "Failed (Funds)",
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "failed",
    initialDeclineReason: "funds",
  },
}

export const BlikExpired: Story = {
  name: "Expired",
  args: { initialMethod: "blik", initialChargeState: "not_charged", initialStatus: "expired" },
}

export const BlikCanceled: Story = {
  name: "Canceled",
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "canceled",
  },
}

export const BlikUnknown: Story = {
  name: "Unknown",
  args: { initialMethod: "blik", initialStatus: "unknown" },
}
