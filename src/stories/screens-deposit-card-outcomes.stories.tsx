import type { Meta, StoryObj } from "@storybook/react-vite"
import App from "@/App"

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

const meta = {
  title: "Templates/Deposit/Card Outcomes",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  args: { initialBalance: 850 },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

export const CardAwaitingConfirmation: Story = {
  name: "Awaiting Confirmation",
  args: { initialMethod: "card", initialStatus: "pending" },
}

export const CardSuccessful: Story = {
  name: "Success (Returning)",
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
  name: "Failed",
  args: { initialMethod: "card", initialStatus: "failed" },
}

export const CardHardDecline: Story = {
  name: "Hard Decline",
  args: { initialMethod: "card", initialStatus: "failed", initialDeclineReason: "card", initialChargeState: "not_charged" },
}

export const CardDelayed: Story = {
  name: "Delayed",
  args: { initialMethod: "card", initialStatus: "pending", initialDelayed: true },
}

export const CardUnknown: Story = {
  name: "Unknown (Checking)",
  args: { initialMethod: "card", initialStatus: "unknown" },
}

export const CardFailedCharged: Story = {
  name: "Failed — Charged",
  args: { initialMethod: "card", initialStatus: "failed", initialDeclineReason: "technical", initialChargeState: "charged" },
}
