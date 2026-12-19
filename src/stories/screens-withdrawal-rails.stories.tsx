import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState, type ComponentProps } from "react"
import App from "@/App"
import { bankDepositTransaction, depositTransaction, withdrawalTransaction } from "./cashier-fixtures"

const meta = {
  title: "Templates/Withdrawal/Rails & Outcomes",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

function WithdrawalSupportStory(props: ComponentProps<typeof App>) {
  const [reference, setReference] = useState<string | null>(null)
  return (
    <>
      <div className={reference ? "hidden" : undefined}>
        <App
          {...props}
          onContactSupport={(context) =>
            setReference(context.kind === "fiat" ? context.transaction.reference : "Identity verification")
          }
        />
      </div>
      {reference && (
        <main className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-4 text-foreground">
          <h1>Support destination</h1>
          <p>{reference}</p>
          <button type="button" onClick={() => setReference(null)}>
            Back to cashier
          </button>
        </main>
      )}
    </>
  )
}

export const WithdrawalBank: Story = {
  name: "Bank Transfer",
  args: { initialMode: "withdrawal", initialMethod: "bank-transfer", initialTransactions: [bankDepositTransaction] },
  parameters: {
    docs: {
      description: {
        story:
          "Same-method payout: the bank used for the deposit is the saved destination. The destination is named before the amount.",
      },
    },
  },
}

export const WithdrawalCard: Story = {
  name: "Card",
  args: { initialMode: "withdrawal", initialMethod: "card", initialTransactions: [depositTransaction] },
}

export const WithdrawalSavedCard: Story = {
  name: "Saved Card",
  args: { initialMode: "withdrawal", initialMethod: "card", initialTransactions: [depositTransaction] },
  parameters: {
    docs: {
      description: {
        story:
          "Same-method payout: the card used for the deposit (Visa •••• 4242) is the saved destination. No CVC is collected for a payout.",
      },
    },
  },
}

export const WithdrawalExpressElixir: Story = {
  name: "Express Elixir",
  args: { initialMode: "withdrawal", initialMethod: "express-elixir", initialTransactions: [bankDepositTransaction] },
}

export const WithdrawalPending: Story = {
  name: "Pending",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "pending",
    initialTransactions: [depositTransaction, { ...withdrawalTransaction, status: "pending" as const }],
  },
  render: (args) => (
    <App
      {...args}
      onCheckCancelDeposit={async (transaction) => ({ ...transaction, cancelable: true, chargeState: "not_charged" })}
      onCancelDeposit={async () => {
        await new Promise((resolve) => setTimeout(resolve, 400))
        return true
      }}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Every withdrawal status screen carries the same footer — Back to cashier first, then Cancel withdrawal, then Contact support. A pending payout cancels for real here; a sent one reports that it can no longer be stopped.",
      },
    },
  },
}

export const WithdrawalSuccess: Story = {
  name: "Success",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "success",
    initialTransactions: [depositTransaction, withdrawalTransaction],
  },
}

export const WithdrawalFailed: Story = {
  name: "Failed",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "failed",
    initialTransactions: [depositTransaction, { ...withdrawalTransaction, status: "failed" as const }],
  },
}

export const WithdrawalCardDeclined: Story = {
  name: "Card Declined",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "failed",
    initialTransactions: [
      depositTransaction,
      { ...withdrawalTransaction, status: "failed" as const, declineReason: "card" as const },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "A declined card offers a different destination, not a retry of the same one.",
      },
    },
  },
}

export const WithdrawalProviderError: Story = {
  name: "Provider Error",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "failed",
    initialTransactions: [
      depositTransaction,
      { ...withdrawalTransaction, status: "failed" as const, declineReason: "provider" as const },
    ],
  },
  render: (args) => <WithdrawalSupportStory {...args} />,
  parameters: {
    docs: {
      description: {
        story: "A provider-side failure points to the illustrative support destination supplied by this story.",
      },
    },
  },
}
