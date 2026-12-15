import type { Meta, StoryObj } from "@storybook/react-vite"
import App, { VERIFIED_SAVED_CARDS } from "@/App"

const welcomeOffer = {
  id: "welcome-100",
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

const reloadOffer = {
  id: "reload-100",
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

const meta = {
  title: "Templates/Deposit",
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
export const BlikDeposit: Story = { args: { initialMethod: "blik", initialBalance: 850 } }
export const BlikDepositCodeFilledFtd: Story = {
  name: "BLIK Deposit — Code Filled (FTD)",
  args: {
    initialMethod: "blik",
    initialBlikCode: "428913",
    bonusOffer: welcomeOffer,
    initialBonusOptedIn: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "First deposit with a complete BLIK code: single formatted field shows “Code ready”, the Deposit CTA is in its active solid state, and the summary breakdown reads “100% first deposit bonus”.",
      },
    },
  },
}
/**
 * Returning D5 in the canonical journey: Home Hub (AllElementsHome) balance
 * 850 PLN + the same 100% reload bonus (up to 100 PLN) carries into Card
 * Deposit — never the first-deposit welcome offer. Amount 100 PLN, so the
 * pre-CTA summary reads "+100 PLN bonus applied".
 */
export const CardDeposit: Story = {
  args: {
    initialMethod: "card",
    initialBalance: 850,
    bonusOffer: reloadOffer,
    initialBonusOptedIn: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Returning player: 850 PLN balance, standard saved card asks for CVV / CVC, and the reload bonus from Home Hub continues here (100 PLN deposit → +100 PLN bonus).",
      },
    },
  },
}
export const CardDepositVerifiedCard: Story = {
  name: "Card Deposit — Verified Card (1-Tap)",
  args: {
    initialMethod: "card",
    initialBalance: 850,
    initialSavedCards: VERIFIED_SAVED_CARDS,
    bonusOffer: reloadOffer,
    initialBonusOptedIn: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Alternate state of the returning card deposit: a different saved card (Visa •••• 9120 · ING) already verified with the bank, so no CVV field — the note says the bank may still ask to confirm. Same 850 PLN balance and reload bonus as the standard returning screen.",
      },
    },
  },
}
export const CardDepositNewCardFtd: Story = {
  name: "Card Deposit — New Card (FTD)",
  args: {
    initialMethod: "card",
    initialSavedCards: [],
    bonusOffer: welcomeOffer,
    initialBonusOptedIn: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "First deposit with no saved cards: the card form asks for the full card details (number, expiry, CVV/CVC, name on card) with the save-card toggle below, and the welcome bonus applies to the first deposit.",
      },
    },
  },
}
export const P24Deposit: Story = { args: { initialMethod: "p24" } }
export const TrustlyDeposit: Story = { args: { initialMethod: "trustly" } }
export const PaysafecardDeposit: Story = { args: { initialMethod: "paysafecard" } }
export const ApplePayDeposit: Story = { args: { initialMethod: "applepay" } }
export const GooglePayDeposit: Story = { args: { initialMethod: "googlepay" } }
export const RecentDeposits: Story = {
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
          "Settled past deposits appear as expandable cards in a swipeable strip above the method list; the pending one is excluded from repeats.",
      },
    },
  },
}
export const WelcomeBonus: Story = {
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
  args: { bonusOffer: welcomeOffer, initialBonusOptedIn: true },
}
export const WelcomeBonusActive: Story = {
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
        story:
          "Active bonus shows wagering progress: requirement = bonus × 35.",
      },
    },
  },
}
export const DailyDepositLimit: Story = {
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
