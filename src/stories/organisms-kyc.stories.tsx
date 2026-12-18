import type { Meta, StoryObj } from "@storybook/react-vite"
import { KycVerificationFlow } from "@/components/cashier-ds/kyc-verification-flow"
import { CashierSurface } from "@/components/cashier-ds/primitives"

const meta: Meta = {
  title: "Organisms/KYC Verification",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Polish identity verification flow (Checklist -> Personal Details -> Document Upload -> Bank Account -> Submitted / Failed -> Verified) embedded inside CashierSurface.",
      },
    },
  },
}
export default meta
type Story = StoryObj

export const Checklist: Story = {
  render: () => (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow
          initialStep="checklist"
          onBack={() => {}}
          onClose={() => {}}
          onSubmit={() => {}}
          onComplete={() => {}}
        />
      </CashierSurface>
    </div>
  ),
}

export const PersonalDetails: Story = {
  name: "Personal Details Form",
  render: () => (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow
          initialStep="personal"
          initialData={{ fullName: "Jan Kowalski", pesel: "44051401358" }}
          onBack={() => {}}
          onClose={() => {}}
          onSubmit={() => {}}
          onComplete={() => {}}
        />
      </CashierSurface>
    </div>
  ),
}

export const ChecklistInProgress: Story = {
  name: "Checklist (Personal Done)",
  render: () => (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow
          initialStep="checklist"
          initialData={{ fullName: "Jan Kowalski", pesel: "44051401358" }}
          onBack={() => {}}
          onClose={() => {}}
          onSubmit={() => {}}
          onComplete={() => {}}
        />
      </CashierSurface>
    </div>
  ),
}

export const DocumentUpload: Story = {
  name: "Document Upload",
  render: () => (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow
          initialStep="document"
          onBack={() => {}}
          onClose={() => {}}
          onSubmit={() => {}}
          onComplete={() => {}}
        />
      </CashierSurface>
    </div>
  ),
}

export const DocumentUploadMobywatel: Story = {
  name: "Document Upload (mObywatel)",
  render: () => (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow
          initialStep="document"
          initialData={{ docType: "mobywatel" }}
          onBack={() => {}}
          onClose={() => {}}
          onSubmit={() => {}}
          onComplete={() => {}}
        />
      </CashierSurface>
    </div>
  ),
}

export const BankAccount: Story = {
  name: "Bank Account Form",
  render: () => (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow
          initialStep="bank"
          onBack={() => {}}
          onClose={() => {}}
          onSubmit={() => {}}
          onComplete={() => {}}
        />
      </CashierSurface>
    </div>
  ),
}

export const Submitted: Story = {
  name: "Submitted / In Review",
  render: () => (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow
          initialStep="submitted"
          initialData={{
            fullName: "Jan Kowalski",
            pesel: "12345671358",
            docType: "id-card",
            bankName: "mBank",
            iban: "PL61109010140000000000000000",
          }}
          onBack={() => {}}
          onClose={() => {}}
          onSubmit={() => {}}
          onComplete={() => {}}
        />
      </CashierSurface>
    </div>
  ),
}

export const Rejected: Story = {
  name: "Failed / Action Needed",
  render: () => (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow
          initialStep="rejected"
          failureReason="document"
          initialData={{
            fullName: "Jan Kowalski",
            pesel: "12345671358",
            docType: "id-card",
            bankName: "mBank",
            iban: "PL61109010140000000000000000",
          }}
          onBack={() => {}}
          onClose={() => {}}
          onSubmit={() => {}}
          onComplete={() => {}}
          onContactSupport={() => {}}
        />
      </CashierSurface>
    </div>
  ),
}

export const Verified: Story = {
  name: "Verified (Success)",
  render: () => (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow
          initialStep="verified"
          initialData={{
            fullName: "Jan Kowalski",
            pesel: "12345671358",
            docType: "id-card",
            bankName: "mBank",
            iban: "PL61109010140000000000000000",
          }}
          onBack={() => {}}
          onClose={() => {}}
          onSubmit={() => {}}
          onComplete={() => {}}
        />
      </CashierSurface>
    </div>
  ),
}
