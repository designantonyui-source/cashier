import type { Meta, StoryObj } from "@storybook/react-vite"
import App from "@/App"
import { bankDepositTransaction } from "./cashier-fixtures"

const meta = {
  title: "Templates/Withdrawal/KYC",
  component: App,
  render: (args) => <App key={JSON.stringify(args)} {...args} />,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof App>
export default meta
type Story = StoryObj<typeof meta>

export const WithdrawalKycRequired: Story = {
  name: "Required",
  args: { initialMode: "withdrawal", kycStatus: "unverified", initialTransactions: [bankDepositTransaction] },
  parameters: {
    docs: {
      description: {
        story:
          "Entry gate for unverified Polish accounts. Clicking Complete verification launches the 3-step KYC checklist (Personal details & PESEL, Photo ID, Polish bank account).",
      },
    },
  },
}

export const WithdrawalKycChecklist: Story = {
  name: "Checklist",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "checklist",
    initialTransactions: [bankDepositTransaction],
  },
  parameters: {
    docs: {
      description: {
        story:
          "3-step KYC checklist modeled on Phantom iOS, Binance, and Zopa Bank: Personal details & PESEL, Photo ID (Polish ID card or Passport), and Polish bank account (PL IBAN).",
      },
    },
  },
}

export const WithdrawalKycPersonalStep: Story = {
  name: "Personal Step",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "personal",
    initialTransactions: [bankDepositTransaction],
  },
}

export const WithdrawalKycDocumentStep: Story = {
  name: "Document Step",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "document",
    initialTransactions: [bankDepositTransaction],
  },
}

export const WithdrawalKycBankStep: Story = {
  name: "Bank Step",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "bank",
    initialTransactions: [bankDepositTransaction],
  },
}

export const WithdrawalKycPending: Story = {
  name: "Pending Review",
  args: {
    initialMode: "withdrawal",
    kycStatus: "pending",
    initialKycStep: "submitted",
    initialTransactions: [bankDepositTransaction],
  },
  parameters: {
    docs: {
      description: {
        story: "Submitted KYC review status screen with Refresh status and Back to cashier actions.",
      },
    },
  },
}

export const WithdrawalKycRejected: Story = {
  name: "Action Needed",
  args: {
    initialMode: "withdrawal",
    kycStatus: "rejected",
    initialKycStep: "rejected",
    kycFailureReason: "document",
    initialKycData: {
      fullName: "Jan Kowalski",
      pesel: "12345671358",
      docType: "id-card",
      bankName: "mBank",
      iban: "PL61109010140000000000000000",
    },
    initialTransactions: [bankDepositTransaction],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Failed verification screen: the Photo ID needs fixing, the other submitted items stay in neutral text, and Retake ID photo jumps straight to the document step. Back returns to the withdrawal gate in its error state with a Fix verification action.",
      },
    },
  },
}

export const WithdrawalKycVerified: Story = {
  name: "Verified",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "verified",
    initialTransactions: [bankDepositTransaction],
  },
  parameters: {
    docs: {
      description: {
        story: "Completed KYC verification confirmation screen leading directly back into withdrawals.",
      },
    },
  },
}
