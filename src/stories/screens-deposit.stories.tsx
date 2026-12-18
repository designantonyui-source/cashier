import type { Meta, StoryObj } from "@storybook/react-vite"
import App, { VERIFIED_SAVED_CARDS } from "@/App"
import { reloadOffer, welcomeOffer } from "./cashier-fixtures"

const meta = {
  title: "Templates/Deposit/Methods",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

export const BlikDeposit: Story = {
  name: "BLIK",
  args: { initialMethod: "blik", initialBalance: 850 },
}

export const BlikDepositCodeFilledFtd: Story = {
  name: "BLIK — Code Filled (FTD)",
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
          "First deposit with a complete BLIK code: the floating-label field shows the grouped digits with a Clear action, the Deposit CTA is in its active solid state, and the summary breakdown reads “100% first deposit bonus”.",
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
  name: "Card",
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
  name: "Card — Verified (1-Tap)",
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
  name: "Card — New Card (FTD)",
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

export const CardDepositBlockUnsupported: Story = {
  name: "Card — Block (Unsupported)",
  args: { initialMethod: "card", initialCardBlock: "unsupported" },
  parameters: {
    docs: {
      description: {
        story:
          "Figma Card / Block — Unsupported: info notice under the amount (amount stays ready), Switch to BLIK action, saved-card CVV below, CTA disabled.",
      },
    },
  },
}

export const CardDepositBlockVelocity: Story = {
  name: "Card — Block (Velocity Cap)",
  args: { initialMethod: "card", initialCardBlock: "velocity" },
  parameters: {
    docs: {
      description: {
        story:
          "Figma Card / Block — Velocity Cap: daily card limit reached notice under the amount (amount stays ready), Switch to BLIK action, CTA disabled.",
      },
    },
  },
}

export const P24Deposit: Story = { name: "Przelewy24", args: { initialMethod: "p24" } }
export const TrustlyDeposit: Story = { name: "Trustly", args: { initialMethod: "trustly" } }
export const PaysafecardDeposit: Story = { name: "Paysafecard", args: { initialMethod: "paysafecard" } }
export const ApplePayDeposit: Story = { name: "Apple Pay", args: { initialMethod: "applepay" } }
export const GooglePayDeposit: Story = { name: "Google Pay", args: { initialMethod: "googlepay" } }
