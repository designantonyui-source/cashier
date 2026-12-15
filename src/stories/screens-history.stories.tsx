import type { Meta, StoryObj } from "@storybook/react-vite"
import App from "@/App"
import { longTransactions } from "./cashier-fixtures"

const meta = {
  title: "Templates/Transaction History/List States",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Transaction history list states (standard, long, mixed, empty, failed/canceled/expired, loading, error) rendered through the full App shell.",
      },
    },
  },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

const atTime = (hour: number, minute: number) => {
  const date = new Date()
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

/* D0→D9 narrative fixture: header reconciles to 850 PLN on its own
   (initialBalance 0): settled deposits 250 + 500 + 300 = 1050, minus the
   locked pending withdrawal 200 = 850 — matching D0's balance and pending
   banner (1 pending withdrawal · 200 PLN), the Last used BLIK 250 tile and
   the Visa •••• 4242 500 quick deposit. */
export const TransactionHistory: Story = {
  name: "Standard",
  args: {
    initialBalance: 0,
    initialView: "transactions",
    initialTransactions: [
      { id: 1, reference: "TXN-4F82B1C9", createdAt: atTime(18, 20), expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "pending", cancelable: true },
      { id: 6, reference: "TXN-WD-CANCEL", createdAt: atTime(17, 45), method: "Standard Elixir", destination: "mBank", amount: 200, fee: 0, currency: "PLN", status: "pending", direction: "withdrawal", cancelable: true },
      { id: 2, reference: "TXN-38A91F02", createdAt: "2026-11-06T19:30:00Z", method: "BLIK", amount: 250, fee: 0, currency: "PLN", status: "success" },
      { id: 3, reference: "TXN-7B42D301", createdAt: "2026-11-05T14:20:00Z", method: "Card", destination: "Visa •••• 4242", amount: 500, fee: 0, currency: "PLN", status: "success" },
      { id: 4, reference: "TXN-9A10C678", createdAt: "2026-11-05T10:15:00Z", method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "failed" },
      { id: 5, reference: "TXN-4D37E2AB", createdAt: "2026-10-29T13:00:00Z", method: "Card", destination: "Visa •••• 4242", amount: 300, fee: 0, currency: "PLN", status: "success" },
    ],
  },
}

export const TransactionHistoryLong: Story = {
  name: "Long List",
  args: { initialBalance: 610, initialView: "transactions", initialTransactions: longTransactions },
}

export const MixedHistoryWithWithdrawal: Story = {
  name: "Mixed (Deposit & Withdrawal)",
  args: {
    initialBalance: 1309.5,
    initialView: "transactions",
    initialTransactions: [
      { id: 1, reference: "TXN-4F82B1C9", createdAt: new Date().toISOString(), method: "BLIK", amount: 100, fee: 0, currency: "PLN", status: "pending" },
      { id: 2, reference: "TXN-38A91F02", createdAt: "2026-11-06T14:30:00Z", method: "Card", destination: "Visa •••• 4242", amount: 250, fee: 7.5, currency: "PLN", status: "success", direction: "withdrawal" },
      { id: 3, reference: "TXN-7B42D301", createdAt: "2026-11-05T09:15:00Z", method: "Bank transfer", amount: 100, fee: 2, currency: "PLN", status: "success", direction: "withdrawal" },
    ],
  },
}

/* D9 scenario alignment: every history story passes initialBalance so the
   header reads the scenario balance (850 PLN; MixedHistoryWithWithdrawal
   950 PLN) instead of the raw fixture net (e.g. 5 069,99 PLN on
   TransactionHistory). Values = target - (settled deposits - settled/locked
   withdrawals incl. fees), per App's balance computation. */
export const EmptyTransactionHistory: Story = {
  name: "Empty",
  args: { initialBalance: 850, initialView: "transactions", initialTransactions: [] },
}

export const FailedCanceledExpired: Story = {
  name: "Failed, Canceled & Expired",
  args: {
    initialBalance: 850,
    initialView: "transactions",
    initialTransactions: [
      { id: 1, reference: "TXN-FAILED", createdAt: "2026-11-07T18:00:00Z", method: "Card", amount: 50, fee: null, currency: "PLN", status: "failed" },
      { id: 2, reference: "TXN-CANCELED", createdAt: "2026-11-06T18:00:00Z", method: "BLIK", amount: 60, fee: null, currency: "PLN", status: "canceled" },
      { id: 3, reference: "TXN-EXPIRED", createdAt: "2026-11-05T18:00:00Z", method: "Card", amount: 70, fee: null, currency: "PLN", status: "expired" },
    ],
  },
}

export const TransactionHistoryLoading: Story = {
  name: "Loading",
  args: { initialBalance: 850, initialView: "transactions", initialHistoryState: "loading" },
}

export const TransactionHistoryError: Story = {
  name: "Error",
  args: { initialBalance: 850, initialView: "transactions", initialHistoryState: "error" },
}
