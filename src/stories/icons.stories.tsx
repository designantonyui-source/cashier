import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  PaymentNeteller,
  PaymentPaysafecard,
  PaymentSepa,
  PaymentSkrill,
  PaymentTrustly,
} from "@tabler/payments-react"
import { AllIcons } from "@/components/cashier-ds/icons"
import {
  ApplePayMark,
  BankTransferMark,
  BlikMark,
  CardBadgeMark,
  GooglePayMark,
  MastercardMark,
  Przelewy24Mark,
  VisaMark,
  WalletBadgeMark,
} from "@/components/cashier-ds/payment-icons"
import { BonusIconCircle, PaymentChip } from "@/components/cashier-ds/primitives"
import { POLISH_BANKS } from "@/lib/bank-options"

const meta: Meta = {
  title: "Foundations/Icons & 3D Marks",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The complete cashier icon and brand-mark inventory: Lucide UI glyphs, bonus icon circles, 9 Polish bank SVG logos, and 46×28 PaymentChip marks.",
      },
    },
  },
}
export default meta
type Story = StoryObj

const categories = [...new Set(AllIcons.map((i) => i.category))]


// Per-logo plate sizes matching the 46×28 PaymentChip marks in the widget
// (see MethodMark in App.tsx and the size table in DESIGN-SYSTEM.md), so the
// inventory shows each wordmark at its real production optical weight.
const paymentBrandMarks = [
  { name: "BLIK", node: <BlikMark className="h-[14px] w-auto shrink-0" aria-hidden="true" /> },
  { name: "Przelewy24", node: <Przelewy24Mark className="h-[10px] w-auto shrink-0" aria-hidden="true" /> },
  { name: "Card", node: <CardBadgeMark /> },
  { name: "Visa", node: <VisaMark className="h-[11px] w-auto shrink-0" aria-hidden="true" /> },
  { name: "Mastercard", node: <MastercardMark className="h-[14px] w-auto shrink-0" aria-hidden="true" /> },
  { name: "Bank transfer", node: <BankTransferMark /> },
  { name: "Instant bank", node: <BankTransferMark instant /> },
  { name: "Wallet", node: <WalletBadgeMark /> },
  { name: "Apple Pay", node: <ApplePayMark className="h-[13px] w-auto shrink-0" aria-hidden="true" /> },
  { name: "Google Pay", node: <GooglePayMark className="h-[14px] w-auto shrink-0" aria-hidden="true" /> },
  { name: "Revolut", node: <img src="/payment-logos/revolut.svg" alt="" className="h-[17px] w-auto shrink-0" aria-hidden="true" /> },
  { name: "Trustly", node: <PaymentTrustly variant="light" size={27} className="shrink-0" aria-hidden="true" /> },
  { name: "Paysafecard", node: <PaymentPaysafecard variant="light" size={26} className="shrink-0" aria-hidden="true" /> },
  { name: "Skrill", node: <PaymentSkrill variant="light" size={28} className="shrink-0" aria-hidden="true" /> },
  { name: "Neteller", node: <PaymentNeteller variant="light" size={22} className="shrink-0" aria-hidden="true" /> },
  { name: "SEPA", node: <PaymentSepa variant="light" size={25} className="shrink-0" aria-hidden="true" /> },
] as const

const bonusIconCircleMarks = [
  { name: "Bonus · Lg Active", usage: "Bonus Offer hub / step 2", node: <BonusIconCircle tone="active" size="lg" /> },
  { name: "Bonus · Lg Muted", usage: "Opted-out offer", node: <BonusIconCircle tone="muted" size="lg" /> },
  { name: "Bonus · Md Active", usage: "Compact / mini / step 2 compact", node: <BonusIconCircle tone="active" size="md" /> },
  { name: "Bonus · Md Muted Zap", usage: "FlashBoost off", node: <BonusIconCircle tone="muted" icon="zap" size="md" /> },
  { name: "Bonus · Lock muted", usage: "Locked offer", node: <BonusIconCircle tone="muted" icon="lock" size="lg" /> },
  { name: "Bonus · Sparkles", usage: "Plus offer", node: <BonusIconCircle tone="active" icon="sparkles" size="lg" /> },
] as const

export const Inventory: Story = {
  name: "Icons & 3D Marks",
  render: () => (
    <div className="min-h-svh bg-background px-5 py-10 text-foreground">
      <div className="mx-auto grid w-full max-w-5xl gap-10">
        <div className="max-w-2xl">
          <h1 className="type-large-title font-bold">Icons & Brand Marks</h1>
          <p className="mt-1 type-subheadline text-muted-foreground">
            {AllIcons.length} UI glyphs across{" "}
            {categories.length} categories, {POLISH_BANKS.length} Polish bank SVG logos,{" "}
            {bonusIconCircleMarks.length} bonus icon circles, and {paymentBrandMarks.length} payment method chips.
          </p>
        </div>

        <section className="grid gap-4">
          <h2 className="type-caption-2 font-medium uppercase text-text-tertiary">
            Bonus icon circle — Reward Pill ({bonusIconCircleMarks.length})
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {bonusIconCircleMarks.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 rounded-card bg-surface-1 p-4 ring-1 ring-hairline"
              >
                {item.node}
                <div className="min-w-0">
                  <p className="truncate type-footnote font-medium">{item.name}</p>
                  <p className="type-caption-1 text-muted-foreground">{item.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="type-caption-2 font-medium uppercase text-text-tertiary">
            Polish banks ({POLISH_BANKS.length})
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {POLISH_BANKS.map((bank) => (
              <div
                key={bank.name}
                className="flex items-center gap-3 rounded-card bg-surface-1 p-4 ring-1 ring-hairline"
              >
                <PaymentChip className="px-1.5 py-1">
                  <img src={bank.iconSrc} alt="" className="max-h-full max-w-full object-contain" />
                </PaymentChip>
                <div className="min-w-0 flex-1">
                  <p className="truncate type-footnote font-medium">{bank.name}</p>
                  <p className="truncate type-caption-1 text-muted-foreground">{bank.subtitle}</p>
                </div>
                <span
                  className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-1 ring-black/10"
                  aria-hidden="true"
                >
                  <img src={bank.iconSrc} alt="" className="max-h-full max-w-full object-contain" />
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="type-caption-2 font-medium uppercase text-text-tertiary">
            Payment method chips ({paymentBrandMarks.length})
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {paymentBrandMarks.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 rounded-card bg-surface-1 p-4 ring-1 ring-hairline"
              >
                <PaymentChip>{item.node}</PaymentChip>
                <div className="min-w-0">
                  <p className="truncate type-footnote font-medium">{item.name}</p>
                  <p className="type-caption-1 text-muted-foreground">46×28 chip</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {categories.map((category) => (
          <section key={category} className="grid gap-4">
            <h2 className="type-caption-2 font-medium uppercase text-text-tertiary">
              {category}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {AllIcons.filter((i) => i.category === category).map(({ name, Icon }) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-card bg-surface-1 p-4 ring-1 ring-hairline"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-2 ring-1 ring-hairline">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate type-footnote font-medium">{name}</p>
                    <p className="type-caption-1 text-muted-foreground">size-5</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="grid gap-4">
          <h2 className="type-caption-2 font-medium uppercase text-text-tertiary">
            Size scale
          </h2>
          <div className="flex items-end gap-6 rounded-card bg-surface-1 p-5 ring-1 ring-hairline">
            {(["size-4", "size-5", "size-6", "size-8"] as const).map((size) => {
              const DemoIcon = AllIcons[0].Icon
              return (
                <div key={size} className="grid justify-items-center gap-2">
                  <span className="flex size-12 items-center justify-center rounded-full bg-surface-2 ring-1 ring-hairline">
                    <DemoIcon className={size} aria-hidden="true" />
                  </span>
                  <code className="type-caption-2 text-text-tertiary">{size}</code>
                </div>
              )
            })}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="type-caption-2 font-medium uppercase text-text-tertiary">
            Status tones
          </h2>
          <div className="flex flex-wrap gap-3">
            {(
              [
                { tone: "success", iconName: "Check", badge: "bg-success-solid text-white" },
                { tone: "warning", iconName: "Clock", badge: "bg-warning-solid text-white" },
                { tone: "danger", iconName: "X", badge: "bg-danger-solid text-white" },
                { tone: "neutral", iconName: "Clock", badge: "bg-neutral-solid text-white" },
              ] as const
            ).map(({ tone, iconName, badge }) => {
              const entry = AllIcons.find((i) => i.name === iconName)!
              return (
                <div key={tone} className="flex items-center gap-3 rounded-card bg-surface-1 p-4 ring-1 ring-hairline">
                  <span className={`flex size-10 items-center justify-center rounded-full ${badge}`}>
                    <entry.Icon className="size-5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="type-footnote font-medium capitalize">{tone}</span>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  ),
}
