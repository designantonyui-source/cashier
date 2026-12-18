import type { Meta, StoryObj } from "@storybook/react-vite"
import { ReceiptSummary } from "@/App"
import { CircleAlert, Clock, History, IdCard } from "lucide-react"
import {
  CashierComplianceFooter,
  EmptyState,
  FormCard,
  InlineNotice,
  RedirectPanel,
  SecureTransactionNote,
  SelectionIndicator,
  SkeletonRows,
  StatusHeading,
  StatusToast,
  SummaryList,
  SummaryRow,
} from "@/components/cashier-ds/primitives"
import { StoryPage, StorySection, StorySpecimen } from "./story-layout"

const meta: Meta = {
  title: "Molecules/Feedback & Summaries",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Calm contextual feedback, status toasts, receipt summaries, empty states, and security/compliance footers.",
      },
    },
  },
}
export default meta
type Story = StoryObj

export const Notices: Story = {
  name: "Inline Notices",
  render: () => (
    <StoryPage>
      <StorySection
        title="Inline Notices"
        description="Calm inline contextual callouts across neutral, warning, and danger states."
      >
        <StorySpecimen className="grid max-w-md gap-4">
          <InlineNotice title="Fees are set by the payment provider">
            The amount you see on the review screen is the amount you pay.
          </InlineNotice>
          <InlineNotice title="Your bank may limit this payment" tone="neutral">
            BLIK limits are set by your bank. Check your limit or pay with Przelewy24.
          </InlineNotice>
          <InlineNotice title="Bank BLIK daily limit" tone="warning">
            Most Polish banks default to 1 000–3 000 PLN per day for BLIK.
          </InlineNotice>
          <InlineNotice title="This withdrawal can’t be canceled here" tone="danger">
            The bank transfer is already in transit and cannot be canceled from the cashier.
          </InlineNotice>
          <InlineNotice title="Fees are set by the payment provider" />
          <InlineNotice title="Your bank may limit this payment" tone="warning" />
          <InlineNotice tone="info" title="BLIK 1-Click active" icon={<SelectionIndicator selected />}>
            <p>Approve the prompt in your bank app — no code needed.</p>
            <button
              type="button"
              className="mt-2 inline-flex min-h-6 items-center justify-self-start rounded type-footnote font-semibold text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Use a 6-digit code instead
            </button>
          </InlineNotice>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

export const Toasts: Story = {
  name: "Status Toasts",
  render: () => (
    <StoryPage>
      <StorySection
        title="Status Toasts"
        description="Floating notifications lifted above the widget surface."
      >
        <StorySpecimen className="grid max-w-md gap-4">
          <StatusToast title="Withdrawal requested" description="250 PLN reserved. Available balance 450 PLN." />
          <StatusToast
            tone="warning"
            title="Payment pending"
            description="We’re waiting for confirmation from your bank."
          />
          <StatusToast
            tone="error"
            title="Payment declined"
            description="Nothing was charged. Try another method."
          />
          <StatusToast title="Withdrawal requested" />
          <StatusToast tone="warning" title="Payment pending" />
          <StatusToast tone="error" title="Payment declined" />
        </StorySpecimen>
      </StorySection>
    </StoryPage>
  ),
}

export const SummariesAndFooters: Story = {
  name: "Summary Lists & Disclosures",
  render: () => (
    <StoryPage>
      <StorySection
        title="Summary Lists & Disclosures"
        description="Key-value receipt tables, payment summary disclosure, and bottom compliance/security chrome."
      >
        <div className="grid max-w-md gap-4">
          <SummaryList>
            <SummaryRow label="You withdraw" value="250 PLN" />
            <SummaryRow label="Destination" value="Visa •••• 4242" />
            <SummaryRow label="Fee" value="0 PLN" />
            <SummaryRow label="Total deducted" value="250 PLN" emphasis />
          </SummaryList>
          <SecureTransactionNote />
          <SecureTransactionNote label="You’ll approve this in your bank app" />
          <CashierComplianceFooter />
          <SummaryList variant="receipt">
            <SummaryRow label="Method" value="BLIK" />
            <SummaryRow label="Fee" value="No fee" positive />
            <SummaryRow label="Total paid" value="250 PLN" emphasis />
          </SummaryList>
          <FormCard title="Card details">
            <SummaryList variant="bare">
              <SummaryRow label="Card" value="Visa •••• 4242" detail="Expires 08/29" />
              <SummaryRow label="Fee" value="0 PLN" detail="No fee for this method" />
            </SummaryList>
          </FormCard>
          <ReceiptSummary depositAmount={250} fee={0} currency="PLN" bonusAmount={100} />
          <ReceiptSummary depositAmount={250} fee={7.5} currency="PLN" />
          <ReceiptSummary depositAmount={250} fee={0} currency="PLN" />
          <CashierComplianceFooter surface="sheet" />
        </div>
      </StorySection>
    </StoryPage>
  ),
}

const emptyStateSpecimens = [
  {
    tone: "empty" as const,
    icon: <History className="size-14 text-primary" aria-hidden="true" />,
    title: "No transactions yet",
    description: "Your deposits and withdrawals will appear here.",
    detail: "Starts after your first deposit",
    action: "Choose a payment method",
  },
  {
    tone: "empty" as const,
    icon: <History className="size-14 text-primary" aria-hidden="true" />,
    title: "No transactions yet",
    description: "Your deposits and withdrawals will appear here.",
    detail: "Starts after your first deposit",
    action: undefined,
  },
  {
    tone: "pending" as const,
    icon: <Clock className="size-14 text-warning" aria-hidden="true" />,
    title: "Verification in review",
    description: "We’re checking your ID, PESEL, and Polish bank account.",
    detail: "Withdrawals unlock once you are approved",
    action: "Check status",
  },
  {
    tone: "pending" as const,
    icon: <Clock className="size-14 text-warning" aria-hidden="true" />,
    title: "Verification in review",
    description: "We’re checking your ID, PESEL, and Polish bank account.",
    detail: "Withdrawals unlock once you are approved",
    action: undefined,
  },
  {
    tone: "error" as const,
    icon: <CircleAlert className="size-14 text-danger" aria-hidden="true" />,
    title: "We couldn’t load your transactions",
    description: "Check your connection and try again.",
    detail: "No transactions were loaded",
    action: "Try again",
  },
  {
    tone: "error" as const,
    icon: <CircleAlert className="size-14 text-danger" aria-hidden="true" />,
    title: "We couldn’t load your transactions",
    description: "Check your connection and try again.",
    detail: "No transactions were loaded",
    action: undefined,
  },
  {
    tone: "empty" as const,
    icon: <IdCard className="size-14 text-primary" aria-hidden="true" />,
    title: "Verify your account to withdraw",
    description: "Polish regulations require a verified photo ID, PESEL, and your own Polish bank account (PL IBAN) before your first payout.",
    detail: undefined,
    action: undefined,
  },
  {
    tone: "empty" as const,
    icon: <History className="size-14 text-primary" aria-hidden="true" />,
    title: "Daily deposit limit reached",
    description: "Your responsible play limit resets in 7h 7m at midnight.",
    detail: undefined,
    action: "View responsible play limits",
  },
]

export const EmptyStates: Story = {
  name: "Empty States",
  render: () => (
    <StoryPage>
      <StorySection
        title="Empty States"
        description="Bare glyph empty states per tone (History / Clock / CircleAlert at 56px in primary/warning/danger), with detail line and optional primary action — the Figma Empty State set (Tone × Form × Action, incl. the KYC Required Context variant with IdCard glyph)."
      >
        <div className="grid max-w-3xl gap-6 lg:grid-cols-2">
          {emptyStateSpecimens.map((specimen) => (
            <StorySpecimen key={`${specimen.tone}-${specimen.action ?? "none"}`}>
              <EmptyState
                tone={specimen.tone}
                icon={specimen.icon}
                title={specimen.title}
                description={specimen.description}
                detail={specimen.detail}
                action={specimen.action}
                onAction={specimen.action ? () => {} : undefined}
              />
            </StorySpecimen>
          ))}
        </div>
      </StorySection>
    </StoryPage>
  ),
}

export const RedirectPanels: Story = {
  name: "Redirect Panels",
  render: () => (
    <StoryPage>
      <StorySection
        title="Redirect Panels"
        description="Minimal handoff interstitials for redirect-based flows (bank transfer, 3DS): spinner, title, and an optional one-line explanation."
      >
        <div className="grid max-w-md gap-4">
          <StorySpecimen>
            <RedirectPanel />
          </StorySpecimen>
          <StorySpecimen>
            <RedirectPanel title="Redirecting to your bank" description="" />
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
  ),
}

export const StatusHeadings: Story = {
  name: "Status Headings",
  render: () => (
    <StoryPage>
      <StorySection
        title="Status Headings"
        description="Ceremonial status heroes: tone badge + title, with optional emphasis and description lines (Full / TitleOnly / DescOnly) in default and compact sizes, across success, warning, error, and neutral tones."
      >
        <div className="grid max-w-md gap-4">
          <StorySpecimen>
            <StatusHeading tone="success" title="Deposit complete" emphasis="250 PLN" description="Added to your balance." />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="success" title="Deposit complete" />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="success" description="Added to your balance." />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="warning" compact title="Awaiting approval" emphasis="250 PLN" description="We’re waiting for your bank to confirm." />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="error" compact title="Deposit declined" />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="neutral" title="Deposit canceled" emphasis="250 PLN returned" description="The full amount went back to your account." />
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
  ),
}

export const LoadingSkeleton: Story = {
  name: "Loading Skeleton",
  render: () => (
    <StoryPage>
      <StorySection
        title="Loading Skeleton"
        description="Pulsing placeholder rows for list loading states (Figma Skeleton Rows): 60px surface-2 cards with a 12px gap. Decorative — callers own the role=&quot;status&quot; announcement; the pulse respects reduced-motion."
      >
        <div className="grid max-w-md gap-4">
          <StorySpecimen>
            <SkeletonRows rows={3} />
          </StorySpecimen>
          <StorySpecimen>
            <SkeletonRows rows={1} />
          </StorySpecimen>
          <StorySpecimen>
            <SkeletonRows rows={5} />
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
  ),
}
