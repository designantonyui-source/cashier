import type { Meta, StoryObj } from "@storybook/react-vite"
import App from "@/App"

const meta = {
  title: "Templates/Transaction History/Detail Views",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Transaction detail views for failed, canceled, and pending-withdrawal transactions in the full App shell.",
      },
    },
  },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

export const FailedDepositDetails: Story = {
  name: "Failed Deposit",
  args: {
    initialBalance: 600,
    initialView: "transactions",
    initialDetailTransaction: 1,
    initialTransactions: [
      { id: 1, reference: "TXN-7B42D301", createdAt: "2026-11-07T18:00:00Z", method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "failed", chargeState: "not_charged", declineReason: "funds" },
      { id: 2, reference: "TXN-38A91F02", createdAt: "2026-11-06T14:30:00Z", method: "Card", amount: 250, fee: 7.5, currency: "PLN", status: "success" },
    ],
  },
}

export const CanceledDepositDetails: Story = {
  name: "Canceled Deposit",
  args: {
    initialBalance: 850,
    initialView: "transactions",
    initialDetailTransaction: 1,
    initialTransactions: [
      { id: 1, reference: "TXN-CANCELED", createdAt: "2026-11-07T18:00:00Z", method: "BLIK", amount: 60, fee: null, currency: "PLN", status: "canceled", chargeState: "not_charged" },
      { id: 2, reference: "TXN-EXPIRED", createdAt: "2026-11-06T18:00:00Z", method: "Card", amount: 70, fee: null, currency: "PLN", status: "expired" },
    ],
  },
}

export const PendingWithdrawalDetails: Story = {
  name: "Pending Withdrawal",
  args: {
    initialBalance: 1360,
    initialView: "transactions",
    initialDetailTransaction: 1,
    initialTransactions: [
      { id: 1, reference: "TXN-WD-PENDING", createdAt: "2026-11-07T18:00:00Z", method: "Bank transfer", amount: 500, fee: 10, currency: "PLN", status: "pending", direction: "withdrawal", eta: "1–2 business days" },
      { id: 2, reference: "TXN-WD-FAILED", createdAt: "2026-11-05T09:15:00Z", method: "Card", amount: 100, fee: 2, currency: "PLN", status: "failed", direction: "withdrawal" },
    ],
  },
}
