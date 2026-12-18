import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { DirectionTabs, SegmentedTabs } from "@/App"
import { CashierSurface, FormCard, MethodTrigger, SheetPickerField } from "@/components/cashier-ds/primitives"
import { POLISH_BANKS, toBankPickerOptions } from "@/lib/bank-options"
import { StoryPage, StorySection } from "./story-layout"

const meta: Meta = {
  title: "Molecules/Navigation & Pickers",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Navigation switchers and selector fields used in the cashier: DirectionTabs, SegmentedTabs, and SheetPickerField.",
      },
    },
  },
}
export default meta
type Story = StoryObj

const polishBankOptions = toBankPickerOptions([
  ...POLISH_BANKS.map((bank) => bank.name),
  "Other bank",
])

function SegmentedTabsSpecimen({ size, variant, label }: { size: "md" | "sm"; variant: "primary" | "neutral"; label: string }) {
  const [value, setValue] = useState<"deposit" | "withdrawal">("deposit")
  return (
    <div className="grid gap-1.5">
      <SegmentedTabs
        value={value}
        size={size}
        variant={variant}
        ariaLabel={label}
        options={[
          { value: "deposit", label: "Deposit" },
          { value: "withdrawal", label: "Withdraw" },
        ]}
        onChange={setValue}
      />
      <p className="type-caption-1 text-muted-foreground">{label}</p>
    </div>
  )
}

function DirectionExample() {
  const [mode, setMode] = useState<"deposit" | "withdrawal">("deposit")
  const [tab, setTab] = useState<"status" | "details">("status")
  return (
    <StoryPage>
      <StorySection
        title="Navigation & In-Card Tabs"
        description="DirectionTabs (Home Hub) and SegmentedTabs (Transaction Status / Details)."
      >
        <div className="grid max-w-md gap-5">
          <DirectionTabs mode={mode} onChange={setMode} />
          <div className="rounded-card bg-surface-2 p-4">
            <SegmentedTabs
              value={tab}
              size="sm"
              variant="neutral"
              ariaLabel="Transaction views"
              options={[
                { value: "status", label: "Status" },
                { value: "details", label: "Details" },
              ]}
              onChange={setTab}
              className="w-full"
            />
          </div>
          <div className="grid gap-4">
            <SegmentedTabsSpecimen size="md" variant="primary" label="Md · Primary" />
            <SegmentedTabsSpecimen size="md" variant="neutral" label="Md · Neutral" />
            <SegmentedTabsSpecimen size="sm" variant="primary" label="Sm · Primary" />
            <SegmentedTabsSpecimen size="sm" variant="neutral" label="Sm · Neutral" />
          </div>
          <div className="grid gap-1.5">
            <div className="rounded-card ring-1 ring-hairline">
              <MethodTrigger name="mBank" onClick={() => {}} />
            </div>
            <p className="type-caption-1 text-muted-foreground">Method trigger</p>
          </div>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const Direction: Story = {
  name: "Direction & Segmented Tabs",
  render: () => <DirectionExample />,
}

function BankSheetPickerExample() {
  const [bank, setBank] = useState("")
  return (
    <StoryPage>
      <StorySection
        title="Sheet Picker Field"
        description="Tap to open the selector sheet inside the widget surface (shows overlapping bank icons when empty)."
      >
        <CashierSurface className="h-[520px] max-w-md">
          <div className="grid gap-3 p-5">
            <SheetPickerField
              id="story-bank-picker"
              label="Bank"
              sheetTitle="Choose your bank"
              placeholder="Choose your bank"
              value={bank}
              options={polishBankOptions}
              onChange={setBank}
            />
          </div>
        </CashierSurface>
        <div className="grid max-w-md gap-4">
          <div className="grid gap-1.5">
            <SheetPickerField
              id="story-bank-selected"
              label="Bank"
              sheetTitle="Choose your bank"
              placeholder="Choose your bank"
              value={polishBankOptions[0].value}
              options={polishBankOptions}
              onChange={() => {}}
            />
            <p className="type-caption-1 text-muted-foreground">Selected</p>
          </div>
          <div className="grid gap-1.5">
            <SheetPickerField
              id="story-bank-error"
              label="Bank"
              sheetTitle="Choose your bank"
              placeholder="Choose your bank"
              value=""
              options={polishBankOptions}
              onChange={() => {}}
              error
              hint="Choose your bank."
            />
            <p className="type-caption-1 text-muted-foreground">Error</p>
          </div>
          <div className="grid gap-1.5">
            <SheetPickerField
              id="story-bank-selected-hint"
              label="Bank"
              sheetTitle="Choose your bank"
              placeholder="Choose your bank"
              value={polishBankOptions[0].value}
              options={polishBankOptions}
              onChange={() => {}}
              hint="You’ll continue to Przelewy24 to confirm your payment."
            />
            <p className="type-caption-1 text-muted-foreground">Selected with hint</p>
          </div>
          <div className="grid gap-2">
            <h3 data-section-label className="type-footnote font-medium text-muted-foreground">Bank</h3>
            <FormCard>
              <SheetPickerField
                id="story-bank-card"
                label="Bank"
                hideLabel
                sheetTitle="Choose your bank"
                placeholder="Choose your bank"
                value=""
                options={polishBankOptions}
                onChange={() => {}}
                surface="card"
                borderless
              />
            </FormCard>
            <p className="type-caption-1 text-muted-foreground">Surface=Card inside a form card (flat, borderless; section label outside the box per Figma)</p>
          </div>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const BankSheetPicker: Story = {
  render: () => <BankSheetPickerExample />,
}
