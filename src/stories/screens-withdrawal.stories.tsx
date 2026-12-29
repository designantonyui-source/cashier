import type { Meta, StoryObj } from "@storybook/react-vite"
import App from "@/App"
import { CashierSurface } from "@/components/cashier-ds/primitives"
import { WithdrawCashFlow } from "@/components/cashier-ds/withdraw-cash-flow"
import { bankDepositTransaction, depositTransaction, withdrawalTransaction } from "./cashier-fixtures"
import { StoryPage, StorySection } from "./story-layout"

const meta = {
  title: "Templates/Withdrawal/Overview & States",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

export const WithdrawalHome: Story = {
  name: "Home",
  args: { initialMode: "withdrawal", initialTransactions: [depositTransaction] },
  parameters: {
    docs: {
      description: {
        story:
          "The method list names the arrival time and the fee per rail. Fees and arrival times are illustrative values.",
      },
    },
  },
}

export const WithdrawalHomeInProgress: Story = {
  name: "Home (In Progress)",
  args: {
    initialMode: "withdrawal",
    initialTransactions: [
      { ...bankDepositTransaction, amount: 500 },
      {
        ...withdrawalTransaction,
        id: 10,
        method: "Standard Elixir",
        destination: "mBank",
        amount: 250,
        fee: 0,
        status: "pending" as const,
        cancelable: true,
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Withdraw Home showing an active pending withdrawal in the In progress bar (collapsed by default; tap Details to inspect steps, reference, Full receipt, Cancel, or Support).",
      },
    },
  },
}

export const WithdrawalZero: Story = {
  name: "Zero Balance",
  args: { initialMode: "withdrawal", initialTransactions: [] },
}

export const WithdrawalLowBalance: Story = {
  name: "Low Balance",
  args: {
    initialMode: "withdrawal",
    initialMethod: "bank-transfer",
    initialTransactions: [{ ...bankDepositTransaction, amount: 10 }],
  },
}

export const WithdrawalWithActiveBonus: Story = {
  name: "With Active Bonus",
  args: {
    initialMode: "withdrawal",
    initialTransactions: [{ ...bankDepositTransaction, amount: 300 }],
    activeBonus: {
      offer: {
        id: "welcome-100",
        matchPercent: 100,
        cap: 100,
        currency: "PLN",
        wageringMultiplier: 35,
        wageringBasis: "bonus",
        minDeposit: 100,
        maxBet: 5,
        maxCashout: 500,
        expiryDays: 30,
      },
      bonusAmount: 100,
      depositAmount: 100,
      contributed: 1200,
      expiresAt: "2026-12-20T23:59:59Z",
    },
  },
}

export const WithdrawalFlow: Story = {
  name: "Embedded Matrix (Default)",
  render: () => (
    <StoryPage>
      <StorySection
        title="Withdrawal States"
        description="Destination → Amount → Review side-by-side inside embedded cashier surfaces."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <CashierSurface className="h-[720px] w-full max-w-[360px]">
            <WithdrawCashFlow initialScreen="destination" />
          </CashierSurface>
          <CashierSurface className="h-[720px] w-full max-w-[360px]">
            <WithdrawCashFlow initialScreen="amount" initialAmount="250" />
          </CashierSurface>
          <CashierSurface className="h-[720px] w-full max-w-[360px]">
            <WithdrawCashFlow initialScreen="review" initialAmount="250" />
          </CashierSurface>
        </div>
      </StorySection>
    </StoryPage>
  ),
}

export const WithdrawalSavedCardMatrix: Story = {
  name: "Embedded Matrix (Saved Card)",
  render: () => (
    <StoryPage>
      <StorySection
        title="Withdrawal to Saved Card"
        description="Same-method payout with Visa •••• 4242 pre-selected."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <CashierSurface className="h-[720px] w-full max-w-[360px]">
            <WithdrawCashFlow
              variant="embedded"
              balance={250}
              minimum={100}
              initialScreen="destination"
              initialDestinationId="card-4242"
            />
          </CashierSurface>
          <CashierSurface className="h-[720px] w-full max-w-[360px]">
            <WithdrawCashFlow
              variant="embedded"
              balance={250}
              minimum={100}
              initialScreen="amount"
              initialAmount="100"
              initialDestinationId="card-4242"
            />
          </CashierSurface>
          <CashierSurface className="h-[720px] w-full max-w-[360px]">
            <WithdrawCashFlow
              variant="embedded"
              balance={250}
              minimum={100}
              initialScreen="review"
              initialAmount="100"
              initialDestinationId="card-4242"
            />
          </CashierSurface>
        </div>
      </StorySection>
    </StoryPage>
  ),
}
