import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { History } from "lucide-react"
import { BlikMark, CardSchemesMark } from "@/components/cashier-ds/payment-icons"
import {
  CashierHeader,
  HeaderBalanceSubtitle,
  IconButton,
  PaymentChip,
} from "@/components/cashier-ds/primitives"
import { StoryPage, StorySection } from "./story-layout"

const meta: Meta = {
  title: "Molecules/Widget Header",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Single source of truth for the cashier top bar across Home Hub, every deposit method (logo-only titleVisual with sr-only accessible text), and pushed sub-screens. One unified 64px height for every variant.",
      },
    },
  },
}
export default meta
type Story = StoryObj

function HeaderMatrix() {
  const [visible, setVisible] = useState(true)
  const balanceSubtitle = (
    <HeaderBalanceSubtitle
      value="700 PLN"
      visible={visible}
      onToggleVisible={() => setVisible((v) => !v)}
    />
  )
  // Withdrawal screens label the subtitle with the withdrawable amount
  // ("Available", as in the Figma header subtitle specimen) instead of the
  // raw balance — the header answers "how much can I withdraw here?".
  const availableSubtitle = (
    <HeaderBalanceSubtitle
      label="Available"
      value="700 PLN"
      visible={visible}
      onToggleVisible={() => setVisible((v) => !v)}
    />
  )
  const blikLogo = (
    <PaymentChip>
      <BlikMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
    </PaymentChip>
  )
  const historyLeading = (
    <IconButton label="Transaction history">
      <History className="size-5" aria-hidden="true" />
    </IconButton>
  )
  // Specimens sit at the sheet top as in the design: top corners follow the
  // sheet radius, bottom edge sharp with the header's own hairline divider.
  const frame = "overflow-hidden rounded-t-sheet border-x border-t border-hairline bg-surface-1"

  return (
    <StoryPage>
      <StorySection
        title="Widget Header"
        description="One 64px height for every header — logo or text title, with or without subtitle — so screens never shift. Patterns follow the widget: Home Hub (text title, history button, balance subtitle hidden until scroll, seamless at rest), deposit (brand logo above the balance; card uses the Visa/Mastercard chip), withdrawal (logo or “Withdraw to …” above the available-to-withdraw amount), History, and status screens (title only)."
      >
        <div className="grid max-w-md gap-4">
          <div className={frame}>
            <CashierHeader
              title="Cashier"
              leading={historyLeading}
              seamless
              subtitle={balanceSubtitle}
              subtitleHidden
              onClose={() => {}}
            />
          </div>
          <div className={frame}>
            <CashierHeader
              title="Cashier"
              leading={historyLeading}
              subtitle={balanceSubtitle}
              onClose={() => {}}
            />
          </div>
          <div className={frame}>
            <CashierHeader
              title="BLIK"
              titleVisual={blikLogo}
              subtitle={balanceSubtitle}
              onBack={() => {}}
              onClose={() => {}}
            />
          </div>
          <div className={frame}>
            <CashierHeader
              title="Card"
              titleVisual={
                <PaymentChip>
                  <CardSchemesMark />
                </PaymentChip>
              }
              subtitle={balanceSubtitle}
              onBack={() => {}}
              onClose={() => {}}
            />
          </div>
          <div className={frame}>
            <CashierHeader
              title="BLIK"
              titleVisual={blikLogo}
              subtitle={availableSubtitle}
              onBack={() => {}}
              onClose={() => {}}
            />
          </div>
          <div className={frame}>
            <CashierHeader
              title="Withdraw to •••• 4242"
              subtitle={availableSubtitle}
              onBack={() => {}}
              onClose={() => {}}
            />
          </div>
          <div className={frame}>
            <CashierHeader title="History" onBack={() => {}} onClose={() => {}} />
          </div>
          <div className={frame}>
            <CashierHeader title="Cashier" onClose={() => {}} />
          </div>
        </div>
      </StorySection>
    </StoryPage>
  )
}

export const AllHeaders: Story = {
  name: "Widget Header",
  render: () => <HeaderMatrix />,
}
