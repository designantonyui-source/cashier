import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import {
  CurrencyAmountField,
  QuickAmounts,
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
          "One field system with four kinds on a shared FieldShell box: Text (FloatingInput), Money (CurrencyAmountField), Code (single formatted CodeInput), and Picker (SheetPickerField). Kinds own only their value anatomy; FieldShell owns the label row, box chrome, focus ring, and error treatment. Also shown: QuickAmounts pills, Switch, and SelectionIndicator.",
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
              label="Account number (IBAN)"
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
              label="BLIK code"
              surface="card"
              value={code}
              onChange={setCode}
            />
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
  return (
    <StoryPage>
      <StorySection
        title="Selection Controls"
        description="Switch and SelectionIndicator primitives used inside ToggleCard, BonusOffer, and MethodRow."
      >
        <StorySpecimen className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Switch checked={switchOn} onCheckedChange={setSwitchOn} aria-label="Toggle switch" />
            <span className="type-caption-1 text-muted-foreground font-normal">Switch</span>
          </div>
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
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  )
}

export const SelectionPrimitives: Story = {
  name: "Switch & Selection Indicator",
  render: () => <SelectionSpecimen />,
}
