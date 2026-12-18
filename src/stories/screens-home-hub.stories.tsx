import type { Meta, StoryObj } from "@storybook/react-vite"
import App from "@/App"
import { reloadOffer, welcomeOffer } from "./cashier-fixtures"

const meta = {
  title: "Templates/Home Hub",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

export const HomeHub: Story = { name: "Home Hub" }

export const AllElementsHome: Story = {
  name: "Home Hub (All Elements)",
  args: {
    bonusOffer: reloadOffer,
    initialBonusOptedIn: true,
    dailyDepositLimit: 1000,
    initialTransactions: [
      { id: 101, reference: "TXN-RECENT-1", createdAt: new Date().toISOString(), method: "BLIK", amount: 250, fee: 0, currency: "PLN", status: "success" },
      { id: 102, reference: "TXN-RECENT-2", createdAt: "2026-11-06T12:00:00Z", method: "Card", amount: 500, fee: 15, currency: "PLN", status: "success" },
      { id: 103, reference: "TXN-RECENT-3", createdAt: "2026-11-05T16:00:00Z", method: "Apple Pay", amount: 300, fee: 0, currency: "PLN", status: "success" },
      {
        id: 201,
        reference: "TXN-WD-CANCEL",
        createdAt: "2026-11-07T18:15:00Z",
        method: "Standard Elixir",
        destination: "mBank",
        amount: 200,
        fee: 0,
        currency: "PLN",
        status: "pending",
        direction: "withdrawal",
        cancelable: true,
      },
    ],
  },
}

export const RecentDeposits: Story = {
  name: "Recent Deposits",
  args: {
    initialTransactions: [
      { id: 11, reference: "TXN-RECENT-1", createdAt: "2026-11-07T18:00:00Z", method: "BLIK", amount: 75, fee: 0, currency: "PLN", status: "success" },
      { id: 12, reference: "TXN-RECENT-2", createdAt: "2026-11-06T12:00:00Z", method: "Card", amount: 50, fee: 1.5, currency: "PLN", status: "success" },
      { id: 14, reference: "TXN-RECENT-4", createdAt: "2026-11-05T16:00:00Z", method: "Bank transfer", amount: 100, fee: 2, currency: "PLN", status: "success" },
      { id: 13, reference: "TXN-RECENT-3", createdAt: "2026-11-05T09:00:00Z", method: "BLIK", amount: 20, fee: 0, currency: "PLN", status: "pending" },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Settled past deposits appear as expandable cards in a swipeable strip above the method list; the pending one is excluded from repeats. Tap a tile to open the quick deposit sheet: it starts collapsed (last sum + Edit), Edit expands the amount field and quick chips, and focusing the amount docks the keypad below the CTA (Figma Quick Deposit Sheet states).",
      },
    },
  },
}

export const WelcomeBonus: Story = {
  name: "Welcome Bonus (Off)",
  args: { bonusOffer: welcomeOffer, initialBonusOptedIn: false },
  parameters: {
    docs: {
      description: {
        story: "Welcome 100% up to 100 PLN. Starts switched off.",
      },
    },
  },
}

export const WelcomeBonusOptedIn: Story = {
  name: "Welcome Bonus (Opted In)",
  args: { bonusOffer: welcomeOffer, initialBonusOptedIn: true },
}

export const WelcomeBonusActive: Story = {
  name: "Welcome Bonus (Active)",
  args: {
    bonusOffer: welcomeOffer,
    initialBonusOptedIn: true,
    activeBonus: {
      offer: welcomeOffer,
      bonusAmount: 50,
      depositAmount: 50,
      contributed: 525,
      expiresAt: "in 12 days",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Active bonus shows wagering progress: requirement = bonus × 35.",
      },
    },
  },
}

export const ProviderHealth: Story = {
  name: "Provider Health",
  args: {
    providerIssues: {
      p24: { detail: "Bank delays right now", badge: "Slower" },
      card: { detail: "Daily cap reached", badge: "Paused" },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Degraded rails sink below healthy methods with neutral status badges: Przelewy24 “Slower” (Bank delays right now), Card “Paused” (Daily cap reached); healthy Paysafecard moves up.",
      },
    },
  },
}

export const DailyDepositLimitReached: Story = {
  name: "Daily Deposit Limit Reached",
  args: {
    dailyDepositLimit: 500,
    initialTransactions: [
      {
        id: 101,
        reference: "TXN-DAILY-2",
        createdAt: new Date().toISOString(),
        method: "BLIK",
        amount: 500,
        fee: 0,
        currency: "PLN",
        status: "success",
        direction: "deposit",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Home empty state when today’s daily deposit limit is fully used (Figma Screen=Home Hub / Daily Limit Reached): methods are replaced by the limit-reached EmptyState whose CTA opens the responsible play sheet.",
      },
    },
  },
}

export const DailyDepositLimit: Story = {
  name: "Daily Deposit Limit",
  args: {
    initialMethod: "blik",
    dailyDepositLimit: 500,
    initialTransactions: [
      {
        id: 101,
        reference: "TXN-DAILY-1",
        createdAt: new Date().toISOString(),
        method: "BLIK",
        amount: 450,
        fee: 0,
        currency: "PLN",
        status: "success",
        direction: "deposit",
      },
    ],
  },
}
