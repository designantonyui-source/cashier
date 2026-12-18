import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { CardFields } from "@/App"
import {
  AmountKeypad,
  Checkbox,
  CurrencyAmountField,
  FormCard,
  QuickAmounts,
  Radio,
  SelectionIndicator,
  Switch,
} from "@/components/cashier-ds/primitives"
import { CodeInput } from "@/components/ui/code-input"
import { FloatingInput } from "@/components/ui/floating-input"
import { StoryPage, StorySection, StorySpecimen } from "./story-layout"

const meta: Meta = {
  title: "Atoms/Inputs & Controls",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "One field system with four kinds on a shared FieldShell box: Text (FloatingInput, clear-X when filled), Money (CurrencyAmountField), Code (floating-label CodeInput with Paste/Clear and an Input Hint row), and Picker (SheetPickerField). Kinds own only their value anatomy; FieldShell owns the label row, box chrome, focus ring, and error treatment. Also shown: QuickAmounts pills, Switch, and SelectionIndicator.",
      },
    },
  },
}
export default meta
type Story = StoryObj

function BareInputsSpecimen() {
  const [amount, setAmount] = useState("100")
  const [iban, setIban] = useState("PL61 1090 1014 0000")
  const [code, setCode] = useState("428")
  const [preset, setPreset] = useState<number | null>(100)

  return (
    <StoryPage>
      <StorySection
        title="Field System — Kinds"
        description="Text, Money, and Code kinds on the shared FieldShell box, without card wrappers — composed into Molecules such as AmountPicker and Payment Forms. Heights are shell tokens (text 56px, grouped 54px); the focus ring and error treatment are defined once in fieldBoxClassName."
      >
        <div className="grid max-w-md gap-5">
          <StorySpecimen className="grid gap-4">
            <CurrencyAmountField
              id="atom-amount"
              label="Deposit amount"
              value={amount}
              currency="PLN"
              onChange={setAmount}
            />
            <QuickAmounts
              amounts={[100, 250, 500]}
              value={preset}
              surface="card"
              onSelect={setPreset}
            />
          </StorySpecimen>
          <StorySpecimen className="grid gap-3">
            <FloatingInput
              id="atom-iban"
              label="Account number"
              value={iban}
              onChange={(e) => setIban(e.target.value)}
            />
            <FloatingInput
              id="atom-error"
              label="CVV / CVC (error)"
              value=""
              error
              onChange={() => {}}
            />
          </StorySpecimen>
          <StorySpecimen>
            <CodeInput
              id="atom-blik-code"
              label="6-digit BLIK code"
              surface="card"
              variant="floating"
              value={code}
              onChange={setCode}
            />
          </StorySpecimen>
          <StorySpecimen className="grid gap-3">
            <p className="type-footnote font-medium text-muted-foreground">Grouped fields (Text Grouped kind)</p>
            <FormCard>
              {/* Grouped fields drop their own box — the parent owns the surface and hairlines (joined box, as in CardFields).
                  First/last fields carry the box corner radii so the focused inset ring isn't clipped square. */}
              <div className="overflow-hidden rounded-card bg-surface-1">
                <div className="border-b border-hairline dark:border-hairline">
                  <FloatingInput
                    id="atom-grouped-number"
                    grouped
                    label="Card number"
                    value="4242 4242 4242 4242"
                    inputClassName="rounded-t-[calc(var(--radius-control)-1px)] rounded-b-none"
                    onChange={() => {}}
                  />
                </div>
                <FloatingInput
                  id="atom-grouped-name"
                  grouped
                  label="Name on card"
                  value="Jan Kowalski"
                  inputClassName="rounded-t-none rounded-b-[calc(var(--radius-control)-1px)]"
                  onChange={() => {}}
                />
              </div>
            </FormCard>
          </StorySpecimen>
          <StorySpecimen className="grid gap-3">
            <p className="type-footnote font-medium text-muted-foreground">States — error & disabled</p>
            <CurrencyAmountField id="atom-amount-error" label="Deposit amount" value="50" currency="PLN" error onChange={() => {}} />
            <CurrencyAmountField id="atom-amount-disabled" label="Deposit amount" value="250" currency="PLN" disabled onChange={() => {}} />
            <FloatingInput id="atom-text-disabled" label="Account number" value="PL61 1090 1014 0000" disabled onChange={() => {}} />
            <QuickAmounts amounts={[100, 250, 500]} value={null} surface="default" onSelect={() => {}} />
          </StorySpecimen>
          <StorySpecimen className="grid gap-3">
            <p className="type-footnote font-medium text-muted-foreground">Amount keypad</p>
            <div className="max-w-xs">
              <AmountKeypad onDigit={() => {}} onDecimal={() => {}} onBackspace={() => {}} decimalLabel="," />
            </div>
            <div className="max-w-xs opacity-60">
              <AmountKeypad disabled onDigit={() => {}} onDecimal={() => {}} onBackspace={() => {}} decimalLabel="," />
            </div>
          </StorySpecimen>
          <StorySpecimen className="grid gap-3">
            <p className="type-footnote font-medium text-muted-foreground">Code states — floating BLIK field (Figma Input · BLIK Code)</p>
            <CodeInput id="atom-code-empty" label="6-digit BLIK code" surface="card" variant="floating" value="" onChange={() => {}} />
            <CodeInput id="atom-code-partial" label="6-digit BLIK code" surface="card" variant="floating" value="428" onChange={() => {}} />
            <CodeInput id="atom-code-full" label="6-digit BLIK code" surface="card" variant="floating" value="428913" onChange={() => {}} />
            <CodeInput id="atom-code-error" label="6-digit BLIK code" surface="card" variant="floating" value="42" error hint="Enter the 6-digit code." onChange={() => {}} />
            <CodeInput id="atom-code-disabled" label="6-digit BLIK code" surface="card" variant="floating" value="428" disabled onChange={() => {}} />
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const BareInputs: Story = {
  name: "Inputs & Quick Pills",
  render: () => <BareInputsSpecimen />,
}

function SelectionSpecimen() {
  const [switchOn, setSwitchOn] = useState(true)
  const [selected, setSelected] = useState(true)
  const [checked, setChecked] = useState(true)
  const [radio, setRadio] = useState<"a" | "b">("a")
  return (
    <StoryPage>
      <StorySection
        title="Selection Controls"
        description="Switch, Checkbox, Radio, and SelectionIndicator primitives (checked/unchecked × disabled) used inside ToggleCard, BonusOffer, and MethodRow."
      >
        <StorySpecimen className="grid gap-5">
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-2">
              <Switch checked={switchOn} onCheckedChange={setSwitchOn} aria-label="Toggle switch" />
              <span className="type-caption-1 text-muted-foreground font-normal">Switch on</span>
            </span>
            <span className="flex items-center gap-2">
              <Switch checked={false} onCheckedChange={() => {}} aria-label="Toggle switch off" />
              <span className="type-caption-1 text-muted-foreground font-normal">Switch off</span>
            </span>
            <span className="flex items-center gap-2">
              <Switch checked disabled aria-label="Toggle switch disabled" />
              <span className="type-caption-1 text-muted-foreground font-normal">Switch disabled</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-2">
              <Checkbox checked={checked} onCheckedChange={setChecked} aria-label="Checkbox" />
              <span className="type-caption-1 text-muted-foreground font-normal">Checkbox on</span>
            </span>
            <span className="flex items-center gap-2">
              <Checkbox checked={false} onCheckedChange={() => {}} aria-label="Checkbox off" />
              <span className="type-caption-1 text-muted-foreground font-normal">Checkbox off</span>
            </span>
            <span className="flex items-center gap-2">
              <Checkbox checked disabled aria-label="Checkbox disabled" />
              <span className="type-caption-1 text-muted-foreground font-normal">On · disabled</span>
            </span>
            <span className="flex items-center gap-2">
              <Checkbox checked={false} disabled aria-label="Checkbox off disabled" />
              <span className="type-caption-1 text-muted-foreground font-normal">Off · disabled</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-2">
              <Radio name="story-radio" checked={radio === "a"} onCheckedChange={() => setRadio("a")} aria-label="Radio A" />
              <span className="type-caption-1 text-muted-foreground font-normal">Radio selected</span>
            </span>
            <span className="flex items-center gap-2">
              <Radio name="story-radio" checked={radio === "b"} onCheckedChange={() => setRadio("b")} aria-label="Radio B" />
              <span className="type-caption-1 text-muted-foreground font-normal">Radio unselected</span>
            </span>
            <span className="flex items-center gap-2">
              <Radio name="story-radio-disabled" checked={false} disabled aria-label="Radio disabled" />
              <span className="type-caption-1 text-muted-foreground font-normal">Radio disabled</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setSelected((v) => !v)}
              className="flex items-center gap-2"
            >
              <SelectionIndicator selected={selected} />
              <span className="type-caption-1 text-muted-foreground font-normal">
                Selection indicator ({selected ? "selected" : "unselected"})
              </span>
            </button>
            <span className="flex items-center gap-2">
              <SelectionIndicator shape="square" selected />
              <span className="type-caption-1 text-muted-foreground font-normal">Square selected</span>
            </span>
            <span className="flex items-center gap-2">
              <SelectionIndicator shape="square" />
              <span className="type-caption-1 text-muted-foreground font-normal">Square unselected</span>
            </span>
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  )
}

export const SelectionPrimitives: Story = {
  name: "Switch & Selection Indicator",
  render: () => <SelectionSpecimen />,
}

function NewCardFormSpecimen() {
  const [details, setDetails] = useState({ number: "4242 4242 4242 4242", expiry: "08/29", cvc: "123", holder: "Jan Kowalski" })
  const [badDetails, setBadDetails] = useState({ number: "4242", expiry: "13/99", cvc: "12", holder: "" })
  return (
    <StoryPage>
      <StorySection
        title="New Card Form"
        description="Grouped card fields in a FormCard (Figma New Card Form: Fill × State). The attempted specimen shows field-level errors."
      >
        <div className="grid max-w-md gap-4">
          <FormCard>
            <CardFields
              details={details}
              attempted={false}
              canUseSavedCard
              onUseSavedCard={() => {}}
              onChange={(field, value) => setDetails((current) => ({ ...current, [field]: value }))}
            />
          </FormCard>
          <FormCard>
            <CardFields
              details={badDetails}
              attempted
              canUseSavedCard
              onUseSavedCard={() => {}}
              onChange={(field, value) => setBadDetails((current) => ({ ...current, [field]: value }))}
            />
          </FormCard>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const NewCardForm: Story = {
  name: "New Card Form",
  render: () => <NewCardFormSpecimen />,
}
