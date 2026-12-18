import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { CreditCard, IdCard, Landmark, User } from "lucide-react"
import { PaymentPaysafecard } from "@tabler/payments-react"
import { KycStepRow } from "@/components/cashier-ds/kyc-verification-flow"
import { BlikMark, VisaMark } from "@/components/cashier-ds/payment-icons"
import {
  AmountPicker,
  BlikOneClickActiveCard,
  DEFAULT_SAVED_CARDS,
  SavedCardSection,
  VERIFIED_SAVED_CARDS,
} from "@/App"
import {
  AddDestinationRow,
  FormCard,
  MetaBadge,
  NoteCard,
  MethodGroup,
  MethodRow,
  PaymentChip,
  RailFallbackStrip,
  ResponsiblePlayLimitList,
  ToggleCard,
} from "@/components/cashier-ds/primitives"
import { FloatingInput } from "@/components/ui/floating-input"
import { StoryPage, StorySection } from "./story-layout"

const meta: Meta = {
  title: "Molecules/Cards & Rows",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Real molecular modules used inside the cashier widget: AmountPicker, SavedCardSection, BlikOneClickActiveCard, ToggleCard, FormCard, MethodRow, and KYC progress/step rows.",
      },
    },
  },
}
export default meta
type Story = StoryObj

function AmountPickerExample() {
  const [depositAmount, setDepositAmount] = useState("100")
  const [withdrawAmount, setWithdrawAmount] = useState("250")
  const parsedDeposit = Number(depositAmount)
  const depositError =
    depositAmount && (!Number.isFinite(parsedDeposit) || parsedDeposit < 100 || parsedDeposit > 750)
      ? "Enter between 100 PLN and 750 PLN."
      : null

  return (
    <StoryPage>
      <StorySection
        title="AmountPicker"
        description="The actual widget AmountPicker used in both Deposit and Withdrawal forms (amount input + valid quick presets + limits hint)."
      >
        <div className="grid max-w-md gap-4">
          <FormCard>
            <AmountPicker
              amount={depositAmount}
              currency="PLN"
              error={depositError}
              direction="deposit"
              minAmount={100}
              maxAmount={750}
              onChange={setDepositAmount}
            />
          </FormCard>
          <FormCard>
            <AmountPicker
              amount={withdrawAmount}
              currency="PLN"
              error={null}
              direction="withdrawal"
              minAmount={100}
              maxAmount={700}
              feeAwareMax={700}
              onChange={setWithdrawAmount}
            />
          </FormCard>
          <FormCard>
            <AmountPicker
              amount="100"
              currency="PLN"
              error="Exceeds your daily deposit limit (50 PLN left)."
              direction="deposit"
              minAmount={100}
              maxAmount={10000}
              onChange={() => {}}
            />
          </FormCard>
          <FormCard>
            <AmountPicker
              amount="250"
              currency="PLN"
              error="Amount plus fee exceeds your available balance."
              direction="withdrawal"
              minAmount={100}
              maxAmount={700}
              feeAwareMax={700}
              onChange={() => {}}
            />
          </FormCard>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const AmountPickers: Story = {
  name: "Amount Picker (Deposit & Withdrawal)",
  render: () => <AmountPickerExample />,
}

function SavedAndOneClickExample() {
  const [cvc, setCvc] = useState("")
  const [useCode, setUseCode] = useState(false)
  return (
    <StoryPage>
      <StorySection
        title="Saved Instrument Molecules"
        description="SavedCardSection standard state (CVV check & switcher), verified-card alternate state (no CVV field — the bank may still ask to confirm), and the BLIK 1-Click active state rendered as an InlineNotice (Info) with a SelectionIndicator."
      >
        <div className="grid max-w-md gap-4">
          <SavedCardSection
            card={DEFAULT_SAVED_CARDS[0]}
            cvc={cvc}
            attempted={false}
            onCvcChange={setCvc}
            onChangeCard={() => {}}
          />
          <SavedCardSection
            card={VERIFIED_SAVED_CARDS[0]}
            cvc=""
            attempted={false}
            onCvcChange={() => {}}
            onChangeCard={() => {}}
          />
          <BlikOneClickActiveCard
            onUseCodeInstead={() => setUseCode((v) => !v)}
          />
          {useCode ? (
            <p className="type-caption-1 px-0.5 text-muted-foreground font-normal">
              Switched to 6-digit code entry in widget.
            </p>
          ) : null}
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const SavedInstruments: Story = {
  name: "Saved Card & BLIK 1-Click",
  render: () => <SavedAndOneClickExample />,
}

function ToggleCardsExample() {
  const [saveCard, setSaveCard] = useState(false)
  const [saveBlik, setSaveBlik] = useState(true)
  return (
    <StoryPage>
      <StorySection
        title="ToggleCard"
        description="Single source of truth for preference switch cards (footnote semibold label + caption-1 muted description)."
      >
        <div className="grid max-w-md gap-3">
          <ToggleCard
            id="mol-save-card"
            label="Save card for later"
            description="Faster deposits next time. No need to re-enter card details."
            checked={saveCard}
            onCheckedChange={setSaveCard}
          />
          <ToggleCard
            id="mol-save-blik"
            label="Save BLIK 1-Click"
            description="One tap next time. Your bank confirms."
            checked={saveBlik}
            onCheckedChange={setSaveBlik}
          />
          <ToggleCard
            id="mol-save-limit"
            label="Save card for later"
            description="10 saved cards limit reached. Remove a card in Saved cards to save this one."
            checked={false}
            disabled
          />
          <ToggleCard
            id="mol-card-nodesc"
            label="Save card for later"
            checked={false}
            onCheckedChange={() => {}}
          />
          <FormCard>
            <ToggleCard
              id="mol-inline-on"
              variant="inline"
              label="Save BLIK 1-Click"
              description="One tap next time. Your bank confirms."
              checked
              onCheckedChange={() => {}}
            />
            <ToggleCard
              id="mol-inline-off"
              variant="inline"
              label="Save card for later"
              checked={false}
              onCheckedChange={() => {}}
            />
          </FormCard>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const ToggleCards: Story = {
  name: "Toggle Cards",
  render: () => <ToggleCardsExample />,
}

function MethodRowsExample() {
  const [selected, setSelected] = useState<"card" | "bank">("card")
  return (
    <StoryPage>
      <StorySection
        title="Method Rows"
        description="Home Hub navigation rows (variant='navigate' with chevron) and Sheet selection rows (variant='select' with checkmark ring)."
      >
        <div className="grid max-w-md gap-5">
          <div className="grid gap-2">
            <p data-section-label className="type-footnote font-medium text-muted-foreground">Home Hub (navigate)</p>
            <MethodRow
              variant="navigate"
              icon={
                <PaymentChip>
                  <BlikMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="BLIK"
              description="Instant · No fee"
              onClick={() => {}}
            />
            <MethodRow
              variant="navigate"
              icon={
                <PaymentChip>
                  <VisaMark className="h-[11px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="Card"
              description="Visa •••• 4242 · Instant"
              onClick={() => {}}
            />
            <MethodRow
              variant="navigate"
              icon={
                <PaymentChip>
                  <VisaMark className="h-[11px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="Card"
              description="Visa •••• 4242"
              badge={<MetaBadge tone="info" label="2 saved cards" />}
              onClick={() => {}}
            />
            <MethodRow
              variant="navigate"
              icon={
                <PaymentChip>
                  <PaymentPaysafecard variant="light" size={26} className="shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="Paysafecard"
              description="Prepaid voucher"
              badge={<MetaBadge tone="default" />}
              onClick={() => {}}
            />
            <MethodRow
              variant="navigate"
              disabled
              icon={
                <PaymentChip>
                  <BlikMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="BLIK"
              description="Instant · No fee"
              onClick={() => {}}
            />
          </div>
          <MethodGroup label="Picker Sheet (select)">
            <MethodRow
              icon={
                <PaymentChip>
                  <CreditCard className="size-5 text-foreground" aria-hidden="true" />
                </PaymentChip>
              }
              title="Card"
              description="Visa or Mastercard"
              selected={selected === "card"}
              onClick={() => setSelected("card")}
            />
            <MethodRow
              icon={
                <PaymentChip>
                  <Landmark className="size-5 text-foreground" aria-hidden="true" />
                </PaymentChip>
              }
              title="Bank transfer"
              description="Instant bank transfer"
              selected={selected === "bank"}
              onClick={() => setSelected("bank")}
            />
            <MethodRow
              disabled
              icon={
                <PaymentChip>
                  <CreditCard className="size-5 text-foreground" aria-hidden="true" />
                </PaymentChip>
              }
              title="Card"
              description="Unavailable for this currency"
              onClick={() => {}}
            />
          </MethodGroup>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const MethodRows: Story = {
  name: "Method Rows",
  render: () => <MethodRowsExample />,
}

function FormCardsExample() {
  // Real grouped fields in their joined box (parent owns surface + hairlines),
  // matching CardFields — a bare placeholder reads as an empty shell. First/last
  // fields carry the box corner radii so the focused inset ring isn't clipped square.
  const groupedFields = (idPrefix: string) => (
    <div className="overflow-hidden rounded-card bg-surface-1">
      <div className="border-b border-hairline dark:border-hairline">
        <FloatingInput
          id={`${idPrefix}-number`}
          grouped
          label="Card number"
          value="4242 4242 4242 4242"
          inputClassName="rounded-t-[calc(var(--radius-control)-1px)] rounded-b-none"
          onChange={() => {}}
        />
      </div>
      <FloatingInput
        id={`${idPrefix}-name`}
        grouped
        label="Name on card"
        value="Jan Kowalski"
        inputClassName="rounded-t-none rounded-b-[calc(var(--radius-control)-1px)]"
        onChange={() => {}}
      />
    </div>
  )
  return (
    <StoryPage>
      <StorySection
        title="Form Card"
        description="Surface-2 card shell (16px padding, 12px gaps): optional section title with a right-aligned action (Title=True), title only, or no header row (Title=False)."
      >
        <div className="grid max-w-md gap-4">
          <FormCard
            title="Card details"
            action={
              <button type="button" className="type-footnote font-semibold text-primary-text">
                Use saved card
              </button>
            }
          >
            {groupedFields("mol-formcard-titled")}
          </FormCard>
          <FormCard title="Card details">{groupedFields("mol-formcard-titleonly")}</FormCard>
          <FormCard>{groupedFields("mol-formcard-bare")}</FormCard>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const FormCards: Story = {
  name: "Form Cards",
  render: () => <FormCardsExample />,
}

function KycMoleculesExample() {
  return (
    <StoryPage>
      <StorySection
        title="KYC Step Rows"
        description="Tappable verification step rows with completion status circles (Figma KYC Step Row)."
      >
        <div className="grid max-w-md gap-2">
          <KycStepRow done icon={User} title="Personal details & PESEL" subtitle="Legal name and 11-digit PESEL" onClick={() => {}} />
          <KycStepRow done icon={IdCard} title="Photo ID" subtitle="Polish ID, mObywatel, or passport" onClick={() => {}} />
          <KycStepRow done={false} icon={Landmark} title="Polish bank account" subtitle="Your own PL IBAN for payouts" onClick={() => {}} />
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const KycMolecules: Story = {
  name: "KYC Flow Steps",
  render: () => <KycMoleculesExample />,
}

function ListsAndNotesExample() {
  return (
    <StoryPage>
      <StorySection
        title="Lists & Notes"
        description="Responsible-play limit rows (wired into the Responsible play sheet when limits are set), the rail fallback strip shown after a decline, the add-destination row, and the quiet note card (Figma molecules 20/21/25/26). RailFallbackStrip and NoteCard remain documented ahead of the flows that will use them."
      >
        <div className="grid max-w-md gap-4">
          <ResponsiblePlayLimitList
            items={[
              { label: "Daily deposit limit", resetNote: "Resets in 8h 42m at midnight", remaining: "0 PLN", limit: "500 PLN", empty: true },
              { label: "Weekly deposit limit", resetNote: "Resets in 4d 8h on Monday", remaining: "1 500 PLN", limit: "2 000 PLN" },
              { label: "Monthly deposit limit", resetNote: "Resets in 22d on the 1st", remaining: "4 500 PLN", limit: "5 000 PLN" },
            ]}
          />
          <RailFallbackStrip title="Pay 250 PLN another way" description="Your card payment was declined.">
            <MethodRow
              variant="navigate"
              icon={
                <PaymentChip>
                  <BlikMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="BLIK"
              description="Pay with your bank app"
              onClick={() => {}}
            />
            <MethodRow
              variant="navigate"
              icon={
                <PaymentChip>
                  <VisaMark className="h-[11px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>
              }
              title="Apple Pay"
              description="Express pay"
              onClick={() => {}}
            />
          </RailFallbackStrip>
          <AddDestinationRow title="Add a new account" hint="Account must be in your name" onClick={() => {}} />
          <NoteCard>You’ll continue to Paysafecard to complete your payment.</NoteCard>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const ListsAndNotes: Story = {
  name: "Lists & Notes",
  render: () => <ListsAndNotesExample />,
}
