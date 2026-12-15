import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  PaymentStatusPanel,
  methods as cashierMethods,
  type Transaction,
} from '@/App'
import { RedirectPanel } from '@/components/cashier-ds/primitives'

const meta: Meta = {
  title: 'Organisms/Payment Status Screens',
  parameters: {
    docs: {
      description: {
        component:
          'PaymentStatusPanel states (pending, success, failed) and redirect interstitials (bank/P24, card 3DS) from the live widget.',
      },
    },
  },
}
export default meta
type Story = StoryObj

const blikMethod = cashierMethods.fiat.find((method) => method.id === 'blik')!

const statusTransaction: Transaction = {
  id: 1,
  reference: 'TXN-4F82B1C9',
  createdAt: '2026-11-07T18:00:00Z',
  method: 'BLIK',
  amount: 50,
  fee: 0,
  currency: 'PLN',
  status: 'pending',
}

export const Pending: Story = {
  name: 'Pending',
  render: () => (
    <div className="max-w-xl">
      <PaymentStatusPanel
        status="pending"
        method={blikMethod}
        amount={statusTransaction.amount}
        currency={statusTransaction.currency}
        transaction={statusTransaction}
        onChooseAnother={() => {}}
      />
    </div>
  ),
}

export const Redirect: Story = {
  name: 'Redirect (Bank / P24)',
  render: () => (
    <div className="grid min-h-[calc(100svh-3rem)] place-items-center">
      <div className="w-full max-w-xl">
        <RedirectPanel />
      </div>
    </div>
  ),
}

export const Redirect3ds: Story = {
  name: 'Redirect (Card 3DS)',
  render: () => (
    <div className="grid min-h-[calc(100svh-3rem)] place-items-center">
      <div className="w-full max-w-xl">
        <RedirectPanel
          title="Opening 3D Secure"
          description="Verify with your bank — we'll bring you right back."
        />
      </div>
    </div>
  ),
}

export const Success: Story = {
  name: 'Success',
  render: () => (
    <div className="max-w-xl">
      <PaymentStatusPanel
        status="success"
        method={blikMethod}
        amount={statusTransaction.amount}
        currency={statusTransaction.currency}
        transaction={{ ...statusTransaction, status: 'success' }}
        showActions={false}
        onChooseAnother={() => {}}
      />
    </div>
  ),
}

export const Failed: Story = {
  name: 'Failed',
  render: () => (
    <div className="max-w-xl">
      <PaymentStatusPanel
        status="failed"
        method={blikMethod}
        amount={statusTransaction.amount}
        currency={statusTransaction.currency}
        transaction={{ ...statusTransaction, status: 'failed', chargeState: 'not_charged' }}
        showActions={false}
        onChooseAnother={() => {}}
      />
    </div>
  ),
}
